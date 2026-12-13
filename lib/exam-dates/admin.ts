/**
 * The back-office page of exam dates (spec « date d'examen » D): totals only,
 * never a user, counted by the database. Which certifications have exams
 * coming, how the preparation e-mails went (N1 and N2 included), the answers
 * to the e-mail of the day after the exam, the "not booked yet" that gave a
 * date later, and the mock exams finished without an answer.
 */
import { Prisma, type PrismaClient } from "@prisma/client";
import { addDays, dateToDay, dayToDate, daysBetween, parisDay } from "./days";
import { EXAM_DATE_KINDS } from "@/lib/exam-dates";

export const HORIZONS = [7, 30, 90] as const;
/** Weeks shown in the table of exams to come. */
export const WEEKS = 12;

export interface CertificationTotals {
  code: string;
  dates: number;
  optIn: number;
  /** Exams to come within 7, 30 and 90 days (today included). */
  within: Record<(typeof HORIZONS)[number], number>;
  notBooked: number;
  declined: number;
  passed: number;
  failed: number;
  notTaken: number;
  /** Past exams without an answer to the e-mail of the day after (unknown_result). */
  unknown: number;
  /** Gave a date after "not booked yet" (spec B6, D), and the median days between the two (null without one). */
  bookedAfterNotBooked: number;
  medianDaysToBook: number | null;
  /**
   * Users who finished a mock exam of the certification (for a user without
   * full access, the first one is the free mock exam), and among them those who never answered the exam
   * date question: no exam_dates row (spec A3, the « no answer » segment).
   */
  freeMocks: number;
  noAnswer: number;
}

export interface ExamDateStats {
  certifications: CertificationTotals[];
  /** Every certification: dates given after "not booked yet", and the median days between the two. */
  booked: { count: number; medianDays: number | null };
  /** Exams to come by week (Monday first), for one certification or all. */
  weeks: { start: string; count: number }[];
  /** By e-mail of the series: sent, failed, waiting, cancelled, and the unsubscribes made from its link. */
  emails: { kind: string; sent: number; failed: number; pending: number; skipped: number; unsubscribes: number }[];
  /** Unsubscribes from the "all certifications" choice and from the dashboard box. */
  otherUnsubscribes: { all: number; form: number };
}

/** The Monday of a day's week. */
export function weekStart(day: string): string {
  const weekday = (dayToDate(day).getUTCDay() + 6) % 7;
  return addDays(day, -weekday);
}

type Totals = Omit<CertificationTotals, "within" | "freeMocks" | "noAnswer" | "medianDaysToBook"> & { w7: number; w30: number; w90: number; medianSeconds: number | null };

const DAY_SECONDS = 86_400;
/** A median delay in days, one decimal. */
const days = (seconds: number | null) => (seconds === null ? null : Math.round((seconds / DAY_SECONDS) * 10) / 10);

/** Totals by certification, counted by the database (never the rows themselves). */
function totalsByCertification(db: PrismaClient, today: string) {
  const day = (offset: number) => Prisma.sql`${addDays(today, offset)}::date`;
  return db.$queryRaw<Totals[]>(Prisma.sql`
    SELECT c."code",
      count(*) FILTER (WHERE e."examDate" IS NOT NULL)::int AS "dates",
      count(*) FILTER (WHERE e."emailsOptIn")::int AS "optIn",
      count(*) FILTER (WHERE e."status" = 'scheduled' AND e."examDate" >= ${day(0)} AND e."examDate" < ${day(7)})::int AS "w7",
      count(*) FILTER (WHERE e."status" = 'scheduled' AND e."examDate" >= ${day(0)} AND e."examDate" < ${day(30)})::int AS "w30",
      count(*) FILTER (WHERE e."status" = 'scheduled' AND e."examDate" >= ${day(0)} AND e."examDate" < ${day(90)})::int AS "w90",
      count(*) FILTER (WHERE e."status" = 'not_booked')::int AS "notBooked",
      count(*) FILTER (WHERE e."status" = 'declined')::int AS "declined",
      count(*) FILTER (WHERE e."followUpAnswer" = 'passed')::int AS "passed",
      count(*) FILTER (WHERE e."followUpAnswer" = 'failed')::int AS "failed",
      count(*) FILTER (WHERE e."followUpAnswer" = 'not_taken')::int AS "notTaken",
      count(*) FILTER (WHERE e."status" = 'unknown_result')::int AS "unknown",
      count(e."bookedAt")::int AS "bookedAfterNotBooked",
      percentile_cont(0.5) WITHIN GROUP (ORDER BY extract(epoch FROM e."bookedAt" - e."notBookedAt")) AS "medianSeconds"
    FROM "exam_dates" e JOIN "certification" c ON c."id" = e."certificationId"
    WHERE c."active"
    GROUP BY c."code"`);
}

/** Users with a finished mock exam, and those of them without an answer, by certification. */
function mocksByCertification(db: PrismaClient) {
  return db.$queryRaw<{ code: string; freeMocks: number; noAnswer: number }[]>(Prisma.sql`
    SELECT c."code",
      count(DISTINCT a."userId")::int AS "freeMocks",
      count(DISTINCT a."userId") FILTER (WHERE e."id" IS NULL)::int AS "noAnswer"
    FROM "attempt" a
    JOIN "certification" c ON c."id" = a."certificationId"
    LEFT JOIN "exam_dates" e ON e."userId" = a."userId" AND e."certificationId" = a."certificationId"
    WHERE c."active" AND a."mode" = 'exam' AND a."status" IN ('submitted', 'expired')
    GROUP BY c."code"`);
}

export async function examDateStats(db: PrismaClient, { now = new Date(), certification }: { now?: Date; certification?: string | null } = {}): Promise<ExamDateStats> {
  const today = parisDay(now);
  const first = weekStart(today);
  const [totals, mocks, booked, upcoming, emails, optOuts] = await Promise.all([
    totalsByCertification(db, today),
    mocksByCertification(db),
    db.$queryRaw<{ count: number; medianSeconds: number | null }[]>(Prisma.sql`
      SELECT count(e."bookedAt")::int AS "count", percentile_cont(0.5) WITHIN GROUP (ORDER BY extract(epoch FROM e."bookedAt" - e."notBookedAt")) AS "medianSeconds"
      FROM "exam_dates" e JOIN "certification" c ON c."id" = e."certificationId" WHERE c."active"`),
    db.examDate.groupBy({
      by: ["examDate"],
      where: {
        status: "scheduled",
        examDate: { gte: dayToDate(today), lt: dayToDate(addDays(first, 7 * WEEKS)) },
        certification: { active: true, ...(certification && { code: certification }) },
      },
      _count: { _all: true },
    }),
    db.emailOutbox.groupBy({ by: ["kind", "status"], where: { kind: { in: [...EXAM_DATE_KINDS] } }, _count: { _all: true } }),
    db.examDate.groupBy({ by: ["optOutVia"], where: { optOutAt: { not: null } }, _count: { _all: true } }),
  ]);

  const empty = (code: string): CertificationTotals => ({
    code, dates: 0, optIn: 0, within: { 7: 0, 30: 0, 90: 0 }, notBooked: 0, declined: 0, passed: 0, failed: 0, notTaken: 0, unknown: 0,
    bookedAfterNotBooked: 0, medianDaysToBook: null, freeMocks: 0, noAnswer: 0,
  });
  const byCode = new Map<string, CertificationTotals>();
  for (const { w7, w30, w90, medianSeconds, ...t } of totals) byCode.set(t.code, { ...empty(t.code), ...t, within: { 7: w7, 30: w30, 90: w90 }, medianDaysToBook: days(medianSeconds) });
  for (const m of mocks) byCode.set(m.code, { ...(byCode.get(m.code) ?? empty(m.code)), freeMocks: m.freeMocks, noAnswer: m.noAnswer });

  const weeks = Array.from({ length: WEEKS }, (_, i) => ({ start: addDays(first, 7 * i), count: 0 }));
  for (const u of upcoming) {
    if (u.examDate) weeks[Math.floor(daysBetween(first, dateToDay(u.examDate)) / 7)]!.count += u._count._all;
  }

  const count = (kind: string, status: string) => emails.find((e) => e.kind === kind && e.status === status)?._count._all ?? 0;
  const unsubscribes = (via: string) => optOuts.find((o) => o.optOutVia === via)?._count._all ?? 0;
  return {
    certifications: [...byCode.values()].sort((a, b) => b.within[90] - a.within[90] || b.dates - a.dates || b.freeMocks - a.freeMocks || a.code.localeCompare(b.code)),
    booked: { count: booked[0]?.count ?? 0, medianDays: days(booked[0]?.medianSeconds ?? null) },
    weeks,
    emails: EXAM_DATE_KINDS.map((kind) => ({
      kind,
      sent: count(kind, "sent"),
      failed: count(kind, "failed"),
      pending: count(kind, "pending"),
      skipped: count(kind, "skipped"),
      unsubscribes: unsubscribes(kind),
    })),
    otherUnsubscribes: { all: unsubscribes("all"), form: unsubscribes("form") },
  };
}

/** Exams to come within 30 days, every certification (admin home card). */
export function upcomingCount(db: PrismaClient, now = new Date()): Promise<number> {
  const today = parisDay(now);
  return db.examDate.count({ where: { status: "scheduled", examDate: { gte: dayToDate(today), lt: dayToDate(addDays(today, 30)) }, certification: { active: true } } });
}
