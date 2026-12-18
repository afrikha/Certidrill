/**
 * The advice and offers e-mails (lib/conversion), composed when their time
 * comes from what the database says then. Skipped (null) when they no longer
 * apply: objection, no notice shown, full access, preparation e-mails
 * running for the certification (they carry the offer already), mock exam
 * started (R0), no finished mock exam (R1 to R4). Delayed ({ waitUntil })
 * when another e-mail of the series went less than three days ago, or four in
 * thirty days. Each carries a one-click unsubscribe link and the
 * List-Unsubscribe headers (RFC 8058).
 */
import type { EmailOutbox, PrismaClient } from "@prisma/client";
import { getAccess, getAccessSummary } from "@/lib/access";
import { getOffers, onlineOffer } from "@/lib/access/offers";
import { priceFor } from "@/lib/billing/prices";
import { CURRENCIES, isCurrency, type Currency } from "@/lib/billing/zone";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/config";
import { examFactsOf } from "@/lib/certification-data";
import { examBank } from "@/lib/questions/usage";
import { examStatuses } from "@/lib/exam/bank-query";
import { chaptersToReview, finishedMocks, lastMockReport } from "@/lib/exam-dates/report";
import { dateToDay, parisDay } from "@/lib/exam-dates/days";
import { signToken } from "@/lib/security/signed-token";
import { CONVERSION_KINDS, needsConsent, OFFERS_UNSUBSCRIBE_PURPOSE, waitUntil, type ConversionKind } from "@/lib/conversion";
import { activationAnyMessage, activationMessage, contentsMessage, lastMessage, planMessage, reportMessage, winbackMessage, type ConversionContext, type OfferPrice } from "./conversion-messages";
import type { Mail } from "./outbox";

type Row = EmailOutbox & { userId: string; user: { email: string; locale: string } };
type L = { en: string; fr: string };
export type Composed = Mail | null | { waitUntil: Date };

type Certification = { id: string; code: string; title: string; vendor: string };

/** The link of a button: counted, then on to the page (app/email/go). */
export function trackedPath(kind: ConversionKind, code: string | null): string {
  const params = new URLSearchParams({ k: kind, ...(code ? { c: code } : {}) });
  return `/email/go?${params.toString()}`;
}

/** Where a counted link leads. */
export function destination(kind: ConversionKind, code: string | null): string {
  if (!code) return "/dashboard";
  const c = encodeURIComponent(code);
  return kind === "conv_r0" ? `/dashboard?certification=${c}#new-exam` : `/offer?certification=${c}`;
}

function unsubscribeOf(row: Row, link: (path: string) => string) {
  const token = encodeURIComponent(signToken(OFFERS_UNSUBSCRIBE_PURPOSE, row.userId));
  return {
    url: link(`/email/offers?t=${token}`),
    headers: { "List-Unsubscribe": "<" + link("/api/offers/unsubscribe?t=" + token) + ">", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}

/** The currency of the user's payments, else of the prices seen with an exam date; null when unknown. */
async function knownCurrency(db: PrismaClient, userId: string): Promise<Currency | null> {
  const payment = await db.payment.findFirst({ where: { customer: { userId }, status: "paid" }, orderBy: { createdAt: "desc" }, select: { chargedCurrency: true, currency: true } });
  const fromPayment = payment?.chargedCurrency ?? payment?.currency;
  if (isCurrency(fromPayment)) return fromPayment;
  const examDate = await db.examDate.findFirst({ where: { userId }, orderBy: { updatedAt: "desc" }, select: { currency: true } });
  return isCurrency(examDate?.currency) ? examDate.currency : null;
}

/** The price of the offer sold online for this certification: in the user's currency, else in each. */
async function offerPrice(db: PrismaClient, userId: string, certificationId: string): Promise<OfferPrice | null> {
  const known = await knownCurrency(db, userId);
  const offer = onlineOffer(await getOffers(db, known ?? "eur"));
  if (!offer) return null;
  const plan = await db.plan.findUnique({ where: { code: offer.code } });
  if (!plan) return null;
  const amounts: OfferPrice["amounts"] = [];
  for (const zone of known ? [known] : CURRENCIES) {
    const price = await priceFor(db, plan, certificationId, zone); // NOSONAR: one or two currencies
    if (!amounts.some((a) => a.currency === price.currency)) amounts.push({ cents: price.amountCents, currency: price.currency });
  }
  return { period: plan.kind === "monthly" ? "month" : "days", days: plan.durationDays, amounts };
}

export async function composeConversion(db: PrismaClient, row: Row, link: (path: string) => string, now: Date): Promise<Composed> {
  const kind = row.kind as ConversionKind;
  const user = await db.user.findUnique({ where: { id: row.userId }, select: { offersNoticeAt: true, offersConsentAt: true, offersOptOutAt: true } });
  if (!user || user.offersOptOutAt) return null;
  // R1 to R4 with consent only; R0 and the winback e-mail once the notice was shown (lib/conversion).
  if (needsConsent(kind) ? !user.offersConsentAt : !user.offersNoticeAt) return null;
  const payload = (row.payload ?? {}) as Record<string, unknown>;
  const certificationId = typeof payload.certificationId === "string" ? payload.certificationId : null;
  const found = certificationId ? await db.certification.findUnique({ where: { id: certificationId }, select: { id: true, code: true, title: true, vendor: true, active: true } }) : null;
  const certification = found?.active ? found : null;
  if (certificationId && !certification) return null;
  if (kind === "conv_r0" && (await db.attempt.count({ where: { userId: row.userId, mode: "exam" } })) > 0) return null;
  if (certification && (await stillOffered(db, row.userId, certification.id, now)) === false) return null;
  // R0 without a certification: not for an account with full access to any certification (a Pass, a business access).
  if (!certification && (await getAccessSummary(db, row.userId, now)).some((a) => a.level === "full")) return null;

  const sent = await db.emailOutbox.findMany({
    where: { userId: row.userId, kind: { in: [...CONVERSION_KINDS] }, status: "sent", sentAt: { not: null } },
    orderBy: { sentAt: "desc" },
    take: 4,
    select: { sentAt: true },
  });
  const wait = waitUntil(sent.map((s) => s.sentAt!), now);
  if (wait) return { waitUntil: wait };

  const locale: Locale = isLocale(row.user.locale) ? row.user.locale : "en";
  const { url: unsubscribeUrl, headers } = unsubscribeOf(row, link);
  const url = link(trackedPath(kind, certification?.code ?? null));
  const mail = (message: Mail["message"]): Mail => ({ to: row.user.email, kind: row.kind, message, link: url, headers });
  if (!certification) return kind === "conv_r0" ? mail(activationAnyMessage({ locale, unsubscribeUrl, url })) : null;
  const context: ConversionContext = { locale, certification: certification.code, title: certification.title, unsubscribeUrl, url };
  const message = await messageOf(db, { kind, row, certification, context, link, now });
  return message && mail(message);
}

/** Not for a user with full access, nor while the preparation e-mails of the certification run (they carry the offer). */
async function stillOffered(db: PrismaClient, userId: string, certificationId: string, now: Date): Promise<boolean> {
  if ((await getAccess(db, userId, certificationId, now)).level === "full") return false;
  const prep = await db.examDate.count({ where: { userId, certificationId, emailsOptIn: true, status: { in: ["scheduled", "not_booked"] } } });
  return prep === 0;
}

async function messageOf(
  db: PrismaClient,
  { kind, row, certification, context, link, now }: { kind: ConversionKind; row: Row; certification: Certification; context: ConversionContext; link: (path: string) => string; now: Date },
): Promise<Mail["message"] | null> {
  const locale: Locale = isLocale(context.locale) ? context.locale : "en";
  const userId = row.userId;
  if (kind === "conv_r0") {
    const blueprint = await db.blueprint.findFirst({ where: { certificationId: certification.id, current: true }, select: { minQuestions: true, maxQuestions: true, durationMin: true } });
    return blueprint && activationMessage(context, blueprint);
  }
  const price = await offerPrice(db, userId, certification.id);
  if (!price) return null;
  if (kind === "conv_winback") {
    const mocks = await finishedMocks(db, { userId, certificationId: certification.id });
    const first = mocks > 0 ? await lastMockReport(db, { userId, certificationId: certification.id, locale, first: true }) : null;
    const last = mocks > 1 ? await lastMockReport(db, { userId, certificationId: certification.id, locale }) : first;
    const progress = first && last ? { mocks, first: first.scaledScore, last: last.scaledScore, maxScore: last.maxScore } : null;
    const date = await db.examDate.findUnique({ where: { userId_certificationId: { userId, certificationId: certification.id } }, select: { status: true, examDate: true } });
    const day = date?.status === "scheduled" && date.examDate ? dateToDay(date.examDate) : null;
    return winbackMessage(context, progress, day && day >= parisDay(now) ? day : null, price);
  }
  // R1 to R4: about the first mock exam (the free one, for a user without full access).
  const report = await lastMockReport(db, { userId, certificationId: certification.id, locale, first: true });
  if (!report) return null;
  const bank = await db.question.count({ where: examBank({ certificationId: certification.id, status: { in: examStatuses() } }) });
  if (kind === "conv_r1") {
    const items = await db.attemptItem.findMany({ where: { attemptId: report.attemptId }, select: { pointsEarned: true, pointsMax: true } });
    const locked = items.filter((i) => (i.pointsMax ?? 0) > 0 && (i.pointsEarned ?? 0) >= (i.pointsMax ?? 0)).length;
    return reportMessage(context, { scaledScore: report.scaledScore, maxScore: report.maxScore, domains: report.domains, locked }, bank, price);
  }
  if (kind === "conv_r2") {
    const domain = report.domains[0];
    if (!domain) return null;
    const objectives = await db.objective.findMany({
      where: { domain: { code: domain.code, blueprint: { certificationId: certification.id, current: true } } },
      orderBy: { order: "asc" },
      select: { title: true },
    });
    const chapters = await chaptersToReview(db, { certificationId: certification.id, missed: report.missed.get(domain.code) ?? new Map(), locale });
    return planMessage(context, {
      domain,
      maxScore: report.maxScore,
      objectives: objectives.map((o) => pick(o.title as L, locale)),
      chapters: chapters.map((c) => ({ title: c.title, url: link(`/course/${certification.code}/${c.code}`) })),
    });
  }
  if (kind === "conv_r3") {
    const chapters = await db.courseChapter.count({ where: { certificationId: certification.id, status: "published" } });
    return contentsMessage(context, { bank, chapters }, price);
  }
  const passing = examFactsOf(certification.code)?.passingScore ?? null;
  return lastMessage(context, { scaledScore: report.scaledScore, maxScore: report.maxScore }, passing && { score: passing, vendor: certification.vendor });
}
