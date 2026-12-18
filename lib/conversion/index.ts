/**
 * Advice and offers e-mails (decisions of 2026-12-18): a short series for
 * free users, to take the full access of the certification they prepare.
 * Two legal bases (option B, chosen by the owner after review):
 * - R0 (the free mock exam not started yet) and the winback e-mail (after a
 *   purchase): unless the account objected, once shown the notice at sign-up
 *   (legitimate interest; "soft opt-in" of article L. 34-5 of the Code des
 *   postes et des communications électroniques for the winback e-mail);
 * - R1 to R4 (the offer to free accounts): only with the consent given by the
 *   unticked box of the sign-up form or of the account page.
 * An objection (link of any of them, account page) stops them all.
 *
 *   conv_r0       2 days after sign-up, if no mock exam was started;
 *   conv_r1…r4    1, 4, 7 and 14 days after the first finished mock exam of a
 *                 certification (R2 at day 4 rather than 3: three days at
 *                 least between two of these e-mails);
 *   conv_winback  the day after a Pass or a subscription ended.
 * All at 9 a.m., Paris time. planConversionEmails() queues them (hourly pass
 * of the e-mail worker); lib/email/conversion.ts checks each one again when
 * its time comes: objection, full access, preparation e-mails, at most one
 * every 3 days and 4 in 30 days (a later one waits).
 */
import type { Prisma, PrismaClient } from "@prisma/client";
import { addDays, parisDay, parisTime } from "@/lib/exam-dates/days";
import { SEND_HOUR } from "@/lib/exam-dates";

type Db = PrismaClient | Prisma.TransactionClient;

export const CONVERSION_KINDS = ["conv_r0", "conv_r1", "conv_r2", "conv_r3", "conv_r4", "conv_winback"] as const;
export type ConversionKind = (typeof CONVERSION_KINDS)[number];
export const isConversionKind = (kind: string): kind is ConversionKind => (CONVERSION_KINDS as readonly string[]).includes(kind);

/** Days after sign-up of the e-mail R0. */
export const ACTIVATION_DAYS = 2;
/** Days after the first finished mock exam of each e-mail of the series. */
export const MOCK_DAYS = { conv_r1: 1, conv_r2: 4, conv_r3: 7, conv_r4: 14 } as const;
/** Days after the end of the full access of the winback e-mail. */
export const WINBACK_DAYS = 1;
/** At least this many days between two of these e-mails… */
export const MIN_GAP_DAYS = 3;
/** …and at most this many in MONTH_DAYS days. */
export const MONTH_CAP = 4;
export const MONTH_DAYS = 30;
/**
 * Only events this recent are planned: a planner that was stopped for a while
 * does not mail old sign-ups or exams, and accounts made before these e-mails
 * existed never get them (they were not shown the notice anyway).
 */
export const PLAN_WINDOW_DAYS = 2;
/** Purpose of the signed unsubscribe links (lib/security/signed-token.ts). */
export const OFFERS_UNSUBSCRIBE_PURPOSE = "offers-unsubscribe";
/** Where an objection was made. */
export const OPT_OUT_VIA = ["signup", "email", "account"] as const;
export type OptOutVia = (typeof OPT_OUT_VIA)[number];

const DAY_MS = 86_400_000;

/** Accounts that may get R0 and the winback e-mail: shown the notice, no objection. */
export const RECIPIENT: Prisma.UserWhereInput = { offersNoticeAt: { not: null }, offersOptOutAt: null };
/** The e-mails sent only with consent: R1 to R4. */
export const CONSENT_KINDS: readonly ConversionKind[] = ["conv_r1", "conv_r2", "conv_r3", "conv_r4"];
export const needsConsent = (kind: ConversionKind) => CONSENT_KINDS.includes(kind);
/** Accounts that may get R1 to R4: consent given, no objection since. */
export const CONSENTED: Prisma.UserWhereInput = { offersConsentAt: { not: null }, offersOptOutAt: null };
/** Where a consent was given. */
export const CONSENT_VIA = ["signup", "account"] as const;
export type ConsentVia = (typeof CONSENT_VIA)[number];

/** 9 a.m. (Paris) `days` days after the Paris day of `at`. */
export const sendDay = (at: Date, days: number) => parisTime(addDays(parisDay(at), days), SEND_HOUR);

/** The Pass sources that a user bought (not a business or administrator grant). */
const BOUGHT = ["purchase", "pack_code", "extension"] as const;

/** Queues the e-mails of recent sign-ups, first mock exams and ended accesses; returns how many were new. */
export async function planConversionEmails(db: PrismaClient, now = new Date()): Promise<number> {
  const since = new Date(now.getTime() - PLAN_WINDOW_DAYS * DAY_MS);
  const rows: Prisma.EmailOutboxCreateManyInput[] = [];

  const signups = await db.user.findMany({ where: { ...RECIPIENT, createdAt: { gte: since, lte: now } }, select: { id: true, createdAt: true, targetCertificationId: true } });
  for (const u of signups) {
    rows.push({ userId: u.id, kind: "conv_r0", payload: { certificationId: u.targetCertificationId }, dedupeKey: `conv_r0:${u.id}`, sendAfter: sendDay(u.createdAt, ACTIVATION_DAYS) });
  }

  // The first finished mock exam of each (user, certification), when it is recent.
  const firsts = await db.attempt.groupBy({
    by: ["userId", "certificationId"],
    where: { mode: "exam", status: { in: ["submitted", "expired"] }, submittedAt: { not: null }, user: CONSENTED },
    _min: { submittedAt: true },
    having: { submittedAt: { _min: { gte: since, lte: now } } },
  });
  for (const f of firsts) {
    const finished = f._min.submittedAt!;
    for (const [kind, days] of Object.entries(MOCK_DAYS)) {
      rows.push({ userId: f.userId, kind, payload: { certificationId: f.certificationId }, dedupeKey: `${kind}:${f.userId}:${f.certificationId}`, sendAfter: sendDay(finished, days) });
    }
  }

  const passes = await db.entitlement.findMany({
    where: { source: { in: [...BOUGHT] }, revokedAt: null, expiresAt: { gte: since, lte: now }, user: RECIPIENT },
    select: { userId: true, certificationId: true, expiresAt: true },
  });
  const subscriptions = await db.subscription.findMany({
    where: { endedAt: { gte: since, lte: now }, user: RECIPIENT },
    select: { userId: true, certificationId: true, endedAt: true },
  });
  const ended = [
    ...passes.map((p) => ({ userId: p.userId, certificationId: p.certificationId, at: p.expiresAt })),
    ...subscriptions.flatMap((s) => (s.userId && s.endedAt ? [{ userId: s.userId, certificationId: s.certificationId, at: s.endedAt }] : [])),
  ];
  for (const e of ended) {
    // One per certification and day: a Pass and a subscription ending together give one e-mail.
    const day = parisDay(e.at);
    rows.push({
      userId: e.userId,
      kind: "conv_winback",
      payload: { certificationId: e.certificationId, endedAt: e.at.toISOString() },
      dedupeKey: `conv_winback:${e.userId}:${e.certificationId}:${day}`,
      sendAfter: sendDay(e.at, WINBACK_DAYS),
    });
  }

  if (rows.length === 0) return 0;
  const { count } = await db.emailOutbox.createMany({ data: rows, skipDuplicates: true });
  return count;
}

/**
 * When an e-mail of the series may go, given the ones already sent: at 9 a.m.
 * (Paris) three days after the day of the last one, and once fewer than
 * MONTH_CAP were sent in the last MONTH_DAYS days. Counted in days, not hours,
 * so that an e-mail sent at 9:01 does not push the next one to a fourth day.
 * Null when it may go now.
 */
export function waitUntil(sentAt: readonly Date[], now: Date): Date | null {
  const sorted = [...sentAt].sort((a, b) => b.getTime() - a.getTime());
  const limits: number[] = [];
  if (sorted[0]) limits.push(sendDay(sorted[0], MIN_GAP_DAYS).getTime());
  if (sorted.length >= MONTH_CAP) limits.push(sendDay(sorted[MONTH_CAP - 1]!, MONTH_DAYS).getTime());
  const until = Math.max(0, ...limits);
  return until <= now.getTime() ? null : new Date(until);
}

/** Stops these e-mails for an account: the objection, and the e-mails still queued. */
export async function objectToOffers(db: PrismaClient, { userId, via, now = new Date() }: { userId: string; via: OptOutVia; now?: Date }): Promise<boolean> {
  return db.$transaction(async (tx) => {
    const { count } = await tx.user.updateMany({ where: { id: userId, offersOptOutAt: null }, data: { offersOptOutAt: now, offersOptOutVia: via } });
    await cancelConversionEmails(tx, userId);
    return count > 0;
  });
}

/**
 * The box of the account page, ticked: the consent to R1 to R4, and the
 * objection withdrawn. A consent given before and still standing is kept as
 * the record; after an objection, a new one is recorded. For an account never
 * shown the notice (made before, or by an administrator), the box is the
 * notice too.
 */
export async function acceptOffers(db: Db, { userId, locale, text, now = new Date() }: { userId: string; locale: string; text: string; now?: Date }): Promise<void> {
  const user = await db.user.findUnique({ where: { id: userId }, select: { offersNoticeAt: true, offersConsentAt: true, offersOptOutAt: true } });
  if (!user) return;
  const consentStands = user.offersConsentAt && !user.offersOptOutAt;
  await db.user.update({
    where: { id: userId },
    data: {
      offersOptOutAt: null,
      offersOptOutVia: null,
      ...(user.offersNoticeAt ? {} : { offersNoticeAt: now, offersNoticeLocale: locale, offersNoticeText: text }),
      ...(consentStands ? {} : { offersConsentAt: now, offersConsentText: text, offersConsentVia: "account" }),
    },
  });
}

export async function cancelConversionEmails(db: Db, userId: string): Promise<number> {
  const { count } = await db.emailOutbox.updateMany({
    where: { userId, kind: { in: [...CONVERSION_KINDS] }, status: "pending" },
    data: { status: "skipped", lastError: "cancelled", lockedUntil: null },
  });
  return count;
}

/** Counts a click on a link of these e-mails, for the totals of the back-office (never who clicked). */
export async function countClick(db: PrismaClient, kind: ConversionKind, now = new Date()): Promise<void> {
  const day = new Date(`${parisDay(now)}T00:00:00Z`);
  await db.$executeRaw`INSERT INTO "email_click_count" ("kind", "day", "clicks") VALUES (${kind}, ${day}, 1)
    ON CONFLICT ("kind", "day") DO UPDATE SET "clicks" = "email_click_count"."clicks" + 1`;
}
