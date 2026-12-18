/**
 * Transactional e-mails go through a queue (email_outbox) with retry
 * (specs des offres §7): an SMTP failure never loses an e-mail nor fails the
 * webhook that queued it. Rows are queued in the transaction of the event
 * that causes them, then sent by the worker (./worker.ts).
 *
 * Reminders are queued at purchase time for the Pass end date. When their
 * time comes they are checked again against the current access: a Pass
 * extended, revoked or replaced meanwhile skips them.
 */
import type { EmailOutbox, Prisma, PrismaClient } from "@prisma/client";
import { getAccess } from "@/lib/access";
import { send, type EmailMessage } from "@/lib/auth/email";
import { logError } from "@/lib/log";
import { renewalDate } from "@/lib/billing/renewal";
import { expiredMessage, purchaseMessage, reminderMessage, subscriptionMessage } from "./billing";
import { adminNotifyAddress, billingNoticeMessage, noticeToReview, signupNoticeMessage, type BillingNotice } from "./admin";
import { composeQuoteEmail } from "./quote";
import { composeExamDateEmail, isExamDateKind, EXAM_DATE_MAX_ATTEMPTS, EXAM_DATE_BACKOFF_MINUTES } from "./exam-prep";
import { composeConversion } from "./conversion";
import { isConversionKind, type ConversionKind } from "@/lib/conversion";

type Db = PrismaClient | Prisma.TransactionClient;

export type EmailKind =
  | "purchase"
  | "pass_reminder"
  | "pass_expired"
  | "signup_notice"
  | "billing_notice"
  | "quote_notice"
  | "quote_ack"
  | "exam_prep_1"
  | "exam_prep_2"
  | "exam_prep_3"
  | "exam_followup"
  | "exam_nb_1"
  | "exam_nb_2"
  | ConversionKind;

/** The reminder goes this many days before a Pass ends. */
export const REMINDER_DAYS = 7;
/** Tries before giving up on an e-mail. */
export const MAX_ATTEMPTS = 8;
/** Wait before the next try, by number of failed tries (then the last value). */
const BACKOFF_MINUTES = [1, 5, 15, 60, 180, 360, 720];
/** A worker holds the rows it took this long: enough to send them. */
const LOCK_MINUTES = 5;
const DAY_MS = 86_400_000;

/** Queues the e-mails of a purchased Pass: confirmation now, reminder, expiry notice. */
export async function enqueuePassEmails(
  db: Db,
  { userId, paymentId, certificationId, expiresAt, now }: { userId: string; paymentId: string; certificationId: string; expiresAt: Date; now: Date },
) {
  const end = expiresAt.toISOString();
  const pass = { certificationId, expiresAt: end };
  const remindAt = new Date(expiresAt.getTime() - REMINDER_DAYS * DAY_MS);
  const rows: Prisma.EmailOutboxCreateManyInput[] = [
    { userId, kind: "purchase", payload: { paymentId }, dedupeKey: `purchase:${paymentId}`, sendAfter: now },
    { userId, kind: "pass_expired", payload: pass, dedupeKey: `pass_expired:${userId}:${certificationId}:${end}`, sendAfter: expiresAt },
  ];
  if (remindAt > now) rows.push({ userId, kind: "pass_reminder", payload: pass, dedupeKey: `pass_reminder:${userId}:${certificationId}:${end}`, sendAfter: remindAt });
  await db.emailOutbox.createMany({ data: rows, skipDuplicates: true });
}

/**
 * Queues the confirmation of a monthly subscription (its first month paid):
 * no reminder nor expiry notice, as it renews until cancelled.
 */
export async function enqueueSubscriptionEmail(db: Db, { userId, paymentId, now }: { userId: string; paymentId: string; now: Date }) {
  await db.emailOutbox.createMany({ data: [{ userId, kind: "purchase", payload: { paymentId }, dedupeKey: `purchase:${paymentId}`, sendAfter: now }], skipDuplicates: true });
}

/**
 * Queues the owner's notice of a new account (row of the new user), in the
 * transaction that creates it. Nothing is queued without ADMIN_NOTIFY_EMAIL.
 */
export async function enqueueSignupNotice(db: Db, { userId, now }: { userId: string; now: Date }) {
  if (!adminNotifyAddress()) return;
  await db.emailOutbox.createMany({ data: [{ userId, kind: "signup_notice", payload: {}, dedupeKey: `signup_notice:${userId}`, sendAfter: now }], skipDuplicates: true });
}

/** What a payment event notice is about: payment rows (a purchase, a refund…) or a subscription (cancelled, ended…). */
export type BillingNoticeRef = { paymentIds: string[]; outcome?: string } | { subscriptionId: string };

/**
 * Queues the owner's notice of a payment event (lib/billing/webhook.ts), in
 * the transaction of the Stripe event, on the buyer's row: an account deleted
 * meanwhile takes its notices with it. `key` names the event, so that the same
 * event reported again queues nothing more. Nothing without ADMIN_NOTIFY_EMAIL,
 * nor for a payment whose account was already deleted (no user).
 */
export async function enqueueBillingNotice(db: Db, { userId, notice, ref, key, now }: { userId: string | null; notice: BillingNotice; ref: BillingNoticeRef; key: string; now: Date }) {
  if (!userId || !adminNotifyAddress()) return;
  await db.emailOutbox.createMany({
    data: [{ userId, kind: "billing_notice", payload: { notice, ...ref }, dedupeKey: `billing_notice:${notice}:${key}`, sendAfter: now }],
    skipDuplicates: true,
  });
}

export interface Mail {
  to: string;
  kind: string;
  message: EmailMessage;
  /** The link of the e-mail (written to the log instead when there is no SMTP, like sign-in links). */
  link: string;
  /** Extra headers (List-Unsubscribe). */
  headers?: Record<string, string>;
}
export type Sender = (mail: Mail) => Promise<void>;

const smtpSender: Sender = ({ to, message, link, kind, headers }) => send({ to, message, link, kind, headers });

/** Tries before giving up, and wait before the next one, by kind: the preparation e-mails try 3 more times, then show as failed in the back-office. */
function retryPolicy(kind: string): { max: number; backoff: readonly number[] } {
  return isExamDateKind(kind) ? { max: EXAM_DATE_MAX_ATTEMPTS, backoff: EXAM_DATE_BACKOFF_MINUTES } : { max: MAX_ATTEMPTS, backoff: BACKOFF_MINUTES };
}

export interface DrainResult {
  sent: number;
  skipped: number;
  retried: number;
  failed: number;
  /** Put back for later (lib/email/conversion.ts). */
  delayed: number;
}

/**
 * Sends the e-mails that are due. Rows are taken with SKIP LOCKED and held
 * for a few minutes, so two workers never send the same e-mail at once.
 */
export async function drainOutbox(
  db: PrismaClient,
  { now = new Date(), sender = smtpSender, base = process.env.AUTH_URL, limit = 20 }: { now?: Date; sender?: Sender; base?: string; limit?: number } = {},
): Promise<DrainResult> {
  const lockedUntil = new Date(now.getTime() + LOCK_MINUTES * 60_000);
  const taken = await db.$queryRaw<{ id: string; sendAfter: Date }[]>`
    UPDATE "email_outbox" SET "lockedUntil" = ${lockedUntil}
    WHERE "id" IN (
      SELECT "id" FROM "email_outbox"
      WHERE "status" = 'pending' AND "sendAfter" <= ${now} AND ("lockedUntil" IS NULL OR "lockedUntil" <= ${now})
      ORDER BY "sendAfter" LIMIT ${limit}
      FOR UPDATE SKIP LOCKED)
    RETURNING "id", "sendAfter"`;
  // RETURNING keeps no order: the oldest first.
  taken.sort((a, b) => a.sendAfter.getTime() - b.sendAfter.getTime());
  const result: DrainResult = { sent: 0, skipped: 0, retried: 0, failed: 0, delayed: 0 };
  // A slow mail server must not outlast the lock: the rows not reached by
  // then are left to the next run, rather than taken by another worker
  // while this one sends them.
  const stopAt = Date.now() + (LOCK_MINUTES - 1) * 60_000;
  for (const { id } of taken) {
    if (Date.now() > stopAt) break;
    result[await deliver(db, id, { now, sender, base })] += 1;
  }
  return result;
}

/**
 * At least once: an e-mail sent whose row could not be marked sent (database
 * down, process stopped) goes again once its lock expires. A rare duplicate
 * is harmless for these e-mails; a lost one would not be.
 */
async function deliver(db: PrismaClient, id: string, { now, sender, base }: { now: Date; sender: Sender; base?: string }): Promise<keyof DrainResult> {
  const row = await db.emailOutbox.findUniqueOrThrow({ where: { id }, include: { user: { select: { email: true, locale: true } } } });
  let mail: Mail | null;
  try {
    if (!base) throw new Error("AUTH_URL is not configured");
    const composed = await compose(db, row, base, now);
    if (composed && "waitUntil" in composed) {
      // Not yet (the advice and offers e-mails keep their spacing): back in the queue for then.
      await db.emailOutbox.update({ where: { id }, data: { sendAfter: composed.waitUntil, lockedUntil: null } });
      return "delayed";
    }
    mail = composed;
    if (mail) await sender(mail);
  } catch (err) {
    const attempts = row.attempts + 1;
    const policy = retryPolicy(row.kind);
    const failed = attempts >= policy.max;
    const wait = policy.backoff[Math.min(attempts, policy.backoff.length) - 1]!;
    await db.emailOutbox.update({
      where: { id },
      data: {
        attempts,
        lockedUntil: null,
        // Errors from send() never contain the SMTP credentials.
        lastError: (err instanceof Error ? err.message : String(err)).slice(0, 500),
        ...(failed ? { status: "failed" } : { sendAfter: new Date(now.getTime() + wait * 60_000) }),
      },
    });
    logError("email.failed", err, { id, kind: row.kind, attempts, gaveUp: failed });
    return failed ? "failed" : "retried";
  }
  await db.emailOutbox.update({
    where: { id },
    data: mail ? { status: "sent", sentAt: now, attempts: row.attempts + 1, lockedUntil: null } : { status: "skipped", lockedUntil: null },
  });
  return mail ? "sent" : "skipped";
}

type UserRow = EmailOutbox & { userId: string; user: { email: string; locale: string } };

/** The e-mail of a row, null when it is no longer relevant, or when it may go (an advice and offers e-mail). */
async function compose(db: PrismaClient, row: EmailOutbox & { user: { email: string; locale: string } | null }, base: string, now: Date): Promise<Mail | null | { waitUntil: Date }> {
  const link = (path: string) => new URL(path, base).toString();
  // About a quote request, without an account (lib/business/quotes.ts).
  if (row.kind === "quote_notice" || row.kind === "quote_ack") return composeQuoteEmail(db, row, link);
  if (!row.userId || !row.user) throw new Error(`${row.kind} e-mail without an account`);
  if (isConversionKind(row.kind)) return composeConversion(db, { ...row, userId: row.userId, user: row.user }, link, now);
  return composeForUser(db, { ...row, userId: row.userId, user: row.user }, link, now);
}

async function composeForUser(db: PrismaClient, row: UserRow, link: (path: string) => string, now: Date): Promise<Mail | null> {
  const { email: to, locale } = row.user;
  const payload = (row.payload ?? {}) as Record<string, unknown>;
  if (row.kind === "purchase") return composePurchase(db, { to, locale, paymentId: String(payload.paymentId) }, link);
  if (row.kind === "signup_notice") return composeSignupNotice(db, row, link);
  if (row.kind === "billing_notice") return composeBillingNotice(db, row, payload, link);
  if (isExamDateKind(row.kind)) return composeExamDateEmail(db, row, payload, link, now);
  if (row.kind !== "pass_reminder" && row.kind !== "pass_expired") throw new Error(`unknown e-mail kind: ${row.kind}`);

  const certificationId = String(payload.certificationId);
  const expiresAt = new Date(String(payload.expiresAt));
  const certification = await db.certification.findUnique({ where: { id: certificationId }, select: { code: true, format: true } });
  if (!certification || Number.isNaN(expiresAt.getTime())) return null;
  const access = await getAccess(db, row.userId, certificationId, now);
  const url = link("/pricing");
  if (row.kind === "pass_reminder") {
    // Still the Pass that ends on that date: not extended, revoked or ended.
    if (access.source !== "pass" || access.expiresAt?.getTime() !== expiresAt.getTime() || now >= expiresAt) return null;
    const days = Math.max(1, Math.ceil((expiresAt.getTime() - now.getTime()) / DAY_MS));
    return { to, kind: row.kind, message: reminderMessage({ locale, certification: certification.code, format: certification.format, expiresAt, days, url }), link: url };
  }
  // Expired: no access since (no new Pass), and the Pass ended on its own (not revoked).
  if (access.level === "full") return null;
  const ended = await db.entitlement.count({ where: { userId: row.userId, certificationId, revokedAt: null, expiresAt } });
  if (ended === 0) return null;
  return { to, kind: row.kind, message: expiredMessage({ locale, certification: certification.code, expiresAt, url }), link: url };
}

/** The confirmation of a purchase, with the waiver ticked; null once refunded or revoked. */
async function composePurchase(db: PrismaClient, { to, locale, paymentId }: { to: string; locale: string; paymentId: string }, link: (path: string) => string): Promise<Mail | null> {
  const payment = await db.payment.findUnique({
    where: { id: paymentId },
    select: {
      status: true,
      amountCents: true,
      currency: true,
      chargedCents: true,
      chargedCurrency: true,
      waiverAcceptedAt: true,
      waiverText: true,
      termsVersion: true,
      certification: { select: { code: true, format: true } },
      entitlement: { select: { expiresAt: true, revokedAt: true } },
      plan: { select: { kind: true } },
    },
  });
  // Refunded or revoked before the e-mail left: no confirmation.
  if (payment?.status !== "paid" || !payment.entitlement || payment.entitlement.revokedAt) return null;
  const url = link("/account/billing");
  // What Stripe charged, in its currency, as on /account/billing; the plan's price before that is known.
  const charged = payment.chargedCents === null ? { amountCents: payment.amountCents, currency: payment.currency } : { amountCents: payment.chargedCents, currency: payment.chargedCurrency ?? payment.currency };
  // Payments made before the waiver box (offers lot C) have none to restate.
  const waiver =
    payment.waiverAcceptedAt && payment.waiverText && payment.termsVersion
      ? { acceptedAt: payment.waiverAcceptedAt, text: payment.waiverText, termsVersion: payment.termsVersion, termsUrl: link("/terms") }
      : null;
  const details = { locale, certification: payment.certification.code, format: payment.certification.format, ...charged, url, waiver };
  const message =
    payment.plan.kind === "monthly"
      ? subscriptionMessage({ ...details, renewsAt: renewalDate(payment.entitlement.expiresAt) })
      : purchaseMessage({ ...details, expiresAt: payment.entitlement.expiresAt });
  return { to, kind: "purchase", message, link: url };
}

/**
 * The owner's notice of a new account, in the language of the owner's own
 * account when the address has one (French otherwise); null once the address
 * is removed from the configuration.
 */
async function composeSignupNotice(db: PrismaClient, row: UserRow, link: (path: string) => string): Promise<Mail | null> {
  const to = adminNotifyAddress();
  if (!to) return null;
  const owner = await db.user.findUnique({ where: { email: to.toLowerCase() }, select: { locale: true } });
  const url = link(`/admin/users/${row.userId}`);
  const message = signupNoticeMessage({ locale: owner?.locale ?? "fr", email: row.user.email, userLocale: row.user.locale, createdAt: row.createdAt, url });
  return { to, kind: row.kind, message, link: url };
}

/** What a payment notice is about, read when it is sent. */
interface NoticeSubject {
  kind: string;
  certifications: string[];
  amount: { cents: number; currency: string } | null;
  date: Date | null;
}

/** Payments of a notice: their certifications and what Stripe charged in all (one currency), or null once gone. */
async function noticePayments(db: PrismaClient, ids: string[]): Promise<NoticeSubject | null> {
  const payments = await db.payment.findMany({
    where: { id: { in: ids } },
    orderBy: { id: "asc" },
    select: { amountCents: true, currency: true, chargedCents: true, chargedCurrency: true, plan: { select: { kind: true } }, certification: { select: { code: true } } },
  });
  if (payments.length === 0) return null;
  // What Stripe charged, as on /account/billing; the price asked before that is known.
  const charged = payments.map((p) => (p.chargedCents === null ? { cents: p.amountCents, currency: p.currency } : { cents: p.chargedCents, currency: p.chargedCurrency ?? p.currency }));
  const currency = charged[0]!.currency.toLowerCase();
  return {
    kind: payments[0]!.plan.kind,
    certifications: payments.map((p) => p.certification.code),
    // One amount for one currency only (always the case for one purchase).
    amount: charged.every((c) => c.currency.toLowerCase() === currency) ? { cents: charged.reduce((n, c) => n + c.cents, 0), currency } : null,
    date: null,
  };
}

/** The subscription of a notice and the date that matters (end of access, or next renewal), or null once gone. */
async function noticeSubscription(db: PrismaClient, id: string, notice: BillingNotice): Promise<NoticeSubject | null> {
  const subscription = await db.subscription.findUnique({
    where: { id },
    select: { currentPeriodEnd: true, endedAt: true, plan: { select: { kind: true } }, certification: { select: { code: true } } },
  });
  if (!subscription) return null;
  return {
    kind: subscription.plan.kind,
    certifications: [subscription.certification.code],
    amount: null,
    date: notice === "ended" ? subscription.endedAt : subscription.currentPeriodEnd,
  };
}

/**
 * The owner's notice of a payment event, as it was when queued: the payments
 * or the subscription it is about, read now (amounts charged, end of access).
 * Same language rule as the sign-up notice; null once the address is removed
 * from the configuration, or the rows it is about are gone.
 */
async function composeBillingNotice(
  db: PrismaClient,
  row: EmailOutbox & { user: { email: string; locale: string } },
  payload: Record<string, unknown>,
  link: (path: string) => string,
): Promise<Mail | null> {
  const to = adminNotifyAddress();
  if (!to) return null;
  const notice = String(payload.notice) as BillingNotice;
  let about: NoticeSubject | null = null;
  if (Array.isArray(payload.paymentIds)) about = await noticePayments(db, payload.paymentIds.map(String));
  else if (typeof payload.subscriptionId === "string") about = await noticeSubscription(db, payload.subscriptionId, notice);
  if (!about) return null;
  const owner = await db.user.findUnique({ where: { email: to.toLowerCase() }, select: { locale: true } });
  const url = link(noticeToReview(notice) ? "/admin/billing" : `/admin/users/${row.userId}`);
  const outcome = typeof payload.outcome === "string" ? payload.outcome : undefined;
  const message = billingNoticeMessage({ locale: owner?.locale ?? "fr", notice, email: row.user.email, ...about, outcome, url });
  return { to, kind: row.kind, message, link: url };
}
