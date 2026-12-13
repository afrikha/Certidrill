/**
 * The e-mails planned by an exam date (lib/exam-dates), composed when their
 * time comes from what the database says then. An e-mail is skipped (null)
 * when it no longer applies: e-mails stopped, date changed or removed, exam
 * day passed (or, for the e-mail after the exam, not passed yet). Each carries
 * a one-click unsubscribe link and the List-Unsubscribe headers (RFC 8058).
 */
import type { EmailOutbox, PrismaClient } from "@prisma/client";
import { getAccess } from "@/lib/access";
import { getOffers, onlineOffer } from "@/lib/access/offers";
import { priceFor } from "@/lib/billing/prices";
import { isCurrency } from "@/lib/billing/zone";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { dateToDay, daysBetween, parisDay } from "@/lib/exam-dates/days";
import { EXAM_DATE_KINDS, FOLLOWUP_KIND, followUpToken, prepNumber, UNSUBSCRIBE_PURPOSE } from "@/lib/exam-dates";
import { chaptersToReview, lastMockReport, type MockReport } from "@/lib/exam-dates/report";
import { signToken } from "@/lib/security/signed-token";
import { breakdownMessage, finalCheckMessage, followUpMessage, weakestMessage, type SeriesContext, type WeakestDomain } from "./exam-prep-messages";
import type { Mail } from "./outbox";

/** First try and 3 more, spaced (spec B5), then "failed" in the back-office. */
export const EXAM_DATE_MAX_ATTEMPTS = 4;
export const EXAM_DATE_BACKOFF_MINUTES = [15, 60, 240] as const;

export const isExamDateKind = (kind: string): boolean => (EXAM_DATE_KINDS as readonly string[]).includes(kind);

type Row = EmailOutbox & { user: { email: string; locale: string } };

export async function composeExamDateEmail(db: PrismaClient, row: Row, payload: Record<string, unknown>, link: (path: string) => string, now: Date): Promise<Mail | null> {
  if (!row.examDateId) return null;
  const exam = await db.examDate.findUnique({
    where: { id: row.examDateId },
    select: { id: true, userId: true, status: true, examDate: true, emailsOptIn: true, optInLocale: true, currency: true, certification: { select: { id: true, code: true, active: true } } },
  });
  if (!exam?.emailsOptIn || exam.status !== "scheduled" || !exam.examDate || !exam.certification.active) return null;
  const examDate = dateToDay(exam.examDate);
  // Planned for another date: the e-mails of the new one were planned when it was given.
  if (payload.examDate !== examDate) return null;
  const daysLeft = daysBetween(parisDay(now), examDate);
  const followUp = row.kind === FOLLOWUP_KIND;
  if (followUp ? daysLeft >= 0 : daysLeft < 1) return null;

  // The language of the interface when the date was given, else the account's.
  const locale: Locale = [exam.optInLocale, row.user.locale].find((l): l is Locale => !!l && isLocale(l)) ?? "en";
  const code = exam.certification.code;
  const unsubscribe = signToken(UNSUBSCRIBE_PURPOSE, `${exam.id}:${row.kind}`);
  const context: SeriesContext = {
    locale,
    certification: code,
    examDate,
    daysLeft,
    unsubscribeUrl: link(`/email/unsubscribe?t=${encodeURIComponent(unsubscribe)}`),
    offer: followUp ? null : await offerLine(db, { userId: exam.userId, certificationId: exam.certification.id, code, currency: exam.currency, now }, link),
  };
  const headers = {
    "List-Unsubscribe": "<" + link("/api/exam-dates/unsubscribe?t=" + encodeURIComponent(unsubscribe)) + ">",
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
  const startUrl = link(`/dashboard?certification=${encodeURIComponent(code)}#new-exam`);

  if (followUp) {
    const token = encodeURIComponent(followUpToken(exam.id, examDate));
    const answer = (r: string) => link(`/email/exam-result?t=${token}&r=${r}`);
    const message = followUpMessage(context, { passed: answer("passed"), failed: answer("failed"), notTaken: answer("not_taken") });
    return { to: row.user.email, kind: row.kind, message, link: answer("passed"), headers };
  }

  const n = prepNumber(row.kind)!;
  const report = await lastMockReport(db, { userId: exam.userId, certificationId: exam.certification.id, locale });
  const correctionUrl = report ? link(`/results/${report.attemptId}/review`) : startUrl;
  if (n === 1) {
    const condensed = payload.condensed === true && report ? await weakestDomain(db, report, exam.certification.id, code, locale, link) : null;
    const mock = report && { scaledScore: report.scaledScore, maxScore: report.maxScore, passScore: report.passScore, domains: report.domains, correctionUrl };
    return { to: row.user.email, kind: row.kind, message: breakdownMessage(context, mock, condensed, startUrl), link: report ? correctionUrl : startUrl, headers };
  }
  if (n === 2) {
    // Nothing to say without a finished mock exam.
    if (!report) return null;
    const weakest = await weakestDomain(db, report, exam.certification.id, code, locale, link);
    const message = weakestMessage(context, { maxScore: report.maxScore, passScore: report.passScore, correctionUrl }, weakest);
    return { to: row.user.email, kind: row.kind, message, link: weakest.chapters[0]?.url ?? correctionUrl, headers };
  }
  const weakest = report?.domains[0] ? { domain: report.domains[0], maxScore: report.maxScore } : null;
  return { to: row.user.email, kind: row.kind, message: finalCheckMessage(context, weakest, startUrl), link: startUrl, headers };
}

/** The weakest domain of a mock exam and the three chapters that cover the questions missed in it. */
async function weakestDomain(db: PrismaClient, report: MockReport, certificationId: string, code: string, locale: Locale, link: (path: string) => string): Promise<WeakestDomain> {
  const domain = report.domains[0]!;
  const chapters = await chaptersToReview(db, { certificationId, missed: report.missed.get(domain.code) ?? new Map(), locale });
  return {
    domain,
    chapters: chapters.map((c) => ({
      title: c.title,
      url: link(`/course/${code}/${c.code}`),
      quizUrl: c.quiz ? link(`/course/${code}/${c.code}/quiz`) : null,
    })),
  };
}

/**
 * The offer line: for a user without full access to the certification, the
 * price of the offer sold online (/pricing), in the currency of the prices
 * shown when the date was given. Nothing for a subscriber (spec B1).
 */
async function offerLine(
  db: PrismaClient,
  { userId, certificationId, code, currency, now }: { userId: string; certificationId: string; code: string; currency: string; now: Date },
  link: (path: string) => string,
): Promise<SeriesContext["offer"]> {
  if ((await getAccess(db, userId, certificationId, now)).level === "full") return null;
  const zone = isCurrency(currency) ? currency : "eur";
  const offer = onlineOffer(await getOffers(db, zone));
  if (!offer) return null;
  const plan = await db.plan.findUnique({ where: { code: offer.code } });
  if (!plan) return null;
  const price = await priceFor(db, plan, certificationId, zone);
  return {
    amountCents: price.amountCents,
    currency: price.currency,
    period: plan.kind === "monthly" ? "month" : "days",
    days: plan.durationDays,
    url: link(`/offer?certification=${encodeURIComponent(code)}`),
  };
}
