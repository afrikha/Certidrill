/**
 * The e-mails planned by an exam date (lib/exam-dates), composed when their
 * time comes from what the database says then. An e-mail is skipped (null)
 * when it no longer applies: e-mails stopped, date changed or removed, exam
 * day passed (or, for the e-mail after the exam, not passed yet); for the
 * "not booked yet" e-mails, a date given or another answer since. Each carries
 * a one-click unsubscribe link and the List-Unsubscribe headers (RFC 8058).
 */
import type { EmailOutbox, PrismaClient } from "@prisma/client";
import { getAccess } from "@/lib/access";
import { getOffers, onlineOffer } from "@/lib/access/offers";
import { priceFor } from "@/lib/billing/prices";
import { isCurrency } from "@/lib/billing/zone";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { dateToDay, daysBetween, parisDay } from "@/lib/exam-dates/days";
import { EXAM_DATE_KINDS, FOLLOWUP_KIND, followUpToken, notBookedNumber, prepNumber, UNSUBSCRIBE_PURPOSE } from "@/lib/exam-dates";
import { chaptersToReview, finishedMocks, lastMockReport, type MockReport } from "@/lib/exam-dates/report";
import { examFactsOf } from "@/lib/certification-data";
import { signToken } from "@/lib/security/signed-token";
import {
  breakdownMessage,
  finalCheckMessage,
  followUpMessage,
  notBookedFirstMessage,
  notBookedSecondMessage,
  weakestMessage,
  type NotBookedContext,
  type SeriesContext,
  type WeakestDomain,
} from "./exam-prep-messages";
import type { Mail } from "./outbox";

/** First try and 3 more, spaced (spec B5), then "failed" in the back-office. */
export const EXAM_DATE_MAX_ATTEMPTS = 4;
export const EXAM_DATE_BACKOFF_MINUTES = [15, 60, 240] as const;

export const isExamDateKind = (kind: string): boolean => (EXAM_DATE_KINDS as readonly string[]).includes(kind);

type Row = EmailOutbox & { user: { email: string; locale: string } };

const EXAM_SELECT = {
  id: true,
  userId: true,
  status: true,
  examDate: true,
  emailsOptIn: true,
  optInLocale: true,
  currency: true,
  notBookedAt: true,
  certification: { select: { id: true, code: true, active: true } },
} as const;

type Exam = NonNullable<Awaited<ReturnType<typeof findExam>>>;

const findExam = (db: PrismaClient, id: string) => db.examDate.findUnique({ where: { id }, select: EXAM_SELECT });

/** The language of the interface when the answer was given, else the account's. */
const localeOf = (exam: Exam, row: Row): Locale => [exam.optInLocale, row.user.locale].find((l): l is Locale => !!l && isLocale(l)) ?? "en";

/** The one-click unsubscribe link of an e-mail and its List-Unsubscribe headers (RFC 8058). */
function unsubscribeOf(exam: Exam, row: Row, link: (path: string) => string) {
  const token = encodeURIComponent(signToken(UNSUBSCRIBE_PURPOSE, `${exam.id}:${row.kind}`));
  return {
    url: link(`/email/unsubscribe?t=${token}`),
    headers: { "List-Unsubscribe": "<" + link("/api/exam-dates/unsubscribe?t=" + token) + ">", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}

export async function composeExamDateEmail(db: PrismaClient, row: Row, payload: Record<string, unknown>, link: (path: string) => string, now: Date): Promise<Mail | null> {
  if (!row.examDateId) return null;
  const exam = await findExam(db, row.examDateId);
  if (!exam?.emailsOptIn || !exam.certification.active) return null;
  if (notBookedNumber(row.kind)) return composeNotBooked(db, row, exam, payload, link, now);
  if (exam.status !== "scheduled" || !exam.examDate) return null;
  const examDate = dateToDay(exam.examDate);
  // Planned for another date: the e-mails of the new one were planned when it was given.
  if (payload.examDate !== examDate) return null;
  const daysLeft = daysBetween(parisDay(now), examDate);
  const followUp = row.kind === FOLLOWUP_KIND;
  if (followUp ? daysLeft >= 0 : daysLeft < 1) return null;

  const locale = localeOf(exam, row);
  const code = exam.certification.code;
  const { url: unsubscribeUrl, headers } = unsubscribeOf(exam, row, link);
  const context: SeriesContext = {
    locale,
    certification: code,
    examDate,
    daysLeft,
    unsubscribeUrl,
    offer: followUp ? null : await offerLine(db, { userId: exam.userId, certificationId: exam.certification.id, code, currency: exam.currency, now }, link),
  };
  if (followUp) {
    const token = encodeURIComponent(followUpToken(exam.id, examDate));
    const answer = (r: string) => link(`/email/exam-result?t=${token}&r=${r}`);
    const message = followUpMessage(context, { passed: answer("passed"), failed: answer("failed"), notTaken: answer("not_taken") });
    return { to: row.user.email, kind: row.kind, message, link: answer("passed"), headers };
  }
  const prep = await composePrep(db, { exam, kind: row.kind, condensed: payload.condensed === true, context, locale }, link);
  return prep && { to: row.user.email, kind: row.kind, ...prep, headers };
}

/** E-mails 1 to 3: the message and its main link, from the last finished mock exam (e-mail 2 needs one). */
async function composePrep(
  db: PrismaClient,
  { exam, kind, condensed, context, locale }: { exam: Exam; kind: string; condensed: boolean; context: SeriesContext; locale: Locale },
  link: (path: string) => string,
): Promise<Pick<Mail, "message" | "link"> | null> {
  const { code, id: certificationId } = exam.certification;
  const startUrl = link(`/dashboard?certification=${encodeURIComponent(code)}#new-exam`);
  const report = await lastMockReport(db, { userId: exam.userId, certificationId, locale });
  const correctionUrl = report ? link(`/results/${report.attemptId}/review`) : startUrl;
  const n = prepNumber(kind);
  if (n === 1) {
    const weakest = condensed && report ? await weakestDomain(db, report, certificationId, code, locale, link) : null;
    const mock = report && { scaledScore: report.scaledScore, maxScore: report.maxScore, passScore: report.passScore, domains: report.domains, correctionUrl };
    return { message: breakdownMessage(context, mock, weakest, startUrl), link: report ? correctionUrl : startUrl };
  }
  if (n === 2) {
    // Nothing to say without a finished mock exam.
    if (!report) return null;
    const weakest = await weakestDomain(db, report, certificationId, code, locale, link);
    return { message: weakestMessage(context, { maxScore: report.maxScore, passScore: report.passScore, correctionUrl }, weakest), link: weakest.chapters[0]?.url ?? correctionUrl };
  }
  const weakest = report?.domains[0] ? { domain: report.domains[0], maxScore: report.maxScore } : null;
  return { message: finalCheckMessage(context, weakest, startUrl), link: startUrl };
}

/**
 * N1 and N2 (spec B6): only while the answer is still the "not booked yet"
 * that planned them. The passing score and the booking page come from the
 * referential only: without them, no comparison and no booking link.
 */
async function composeNotBooked(db: PrismaClient, row: Row, exam: Exam, payload: Record<string, unknown>, link: (path: string) => string, now: Date): Promise<Mail | null> {
  if (exam.status !== "not_booked" || !exam.notBookedAt || payload.since !== exam.notBookedAt.toISOString()) return null;
  const locale = localeOf(exam, row);
  const code = exam.certification.code;
  const certificationId = exam.certification.id;
  const { url: unsubscribeUrl, headers } = unsubscribeOf(exam, row, link);
  const facts = examFactsOf(code);
  const context: NotBookedContext = {
    locale,
    certification: code,
    unsubscribeUrl,
    offer: await offerLine(db, { userId: exam.userId, certificationId, code, currency: exam.currency, now }, link),
    passingScore: facts?.passingScore ?? null,
    booking: facts?.booking ? { url: facts.booking.url, provider: facts.deliveredBy } : null,
    dateUrl: link(`/dashboard?certification=${encodeURIComponent(code)}#exam-date`),
    startUrl: link(`/dashboard?certification=${encodeURIComponent(code)}#new-exam`),
  };
  const free = await lastMockReport(db, { userId: exam.userId, certificationId, locale, first: true });
  if (notBookedNumber(row.kind) === 1) {
    const message = notBookedFirstMessage(context, free);
    return { to: row.user.email, kind: row.kind, message, link: free ? (context.booking?.url ?? context.dateUrl) : context.startUrl, headers };
  }
  const last = free && (await lastMockReport(db, { userId: exam.userId, certificationId, locale }));
  const several = !!free && (await finishedMocks(db, { userId: exam.userId, certificationId })) > 1;
  const message = notBookedSecondMessage(context, last ? { last, first: several ? free : null } : null);
  return { to: row.user.email, kind: row.kind, message, link: last ? context.dateUrl : context.startUrl, headers };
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
