/**
 * The back-office page of exam dates (spec « date d'examen » D): totals only,
 * never a user. Which certifications have exams coming, how the preparation
 * e-mails went, and the answers to the e-mail of the day after the exam.
 */
import type { PrismaClient } from "@prisma/client";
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
}

export interface ExamDateStats {
  certifications: CertificationTotals[];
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

export async function examDateStats(db: PrismaClient, { now = new Date(), certification }: { now?: Date; certification?: string | null } = {}): Promise<ExamDateStats> {
  const today = parisDay(now);
  const [rows, emails, optOuts] = await Promise.all([
    db.examDate.findMany({
      where: { certification: { active: true } },
      select: { status: true, examDate: true, emailsOptIn: true, followUpAnswer: true, certification: { select: { code: true } } },
    }),
    db.emailOutbox.groupBy({ by: ["kind", "status"], where: { kind: { in: [...EXAM_DATE_KINDS] } }, _count: { _all: true } }),
    db.examDate.groupBy({ by: ["optOutVia"], where: { optOutAt: { not: null } }, _count: { _all: true } }),
  ]);

  const byCode = new Map<string, CertificationTotals>();
  const upcoming: string[] = [];
  for (const r of rows) {
    const code = r.certification.code;
    const t = byCode.get(code) ?? { code, dates: 0, optIn: 0, within: { 7: 0, 30: 0, 90: 0 }, notBooked: 0, declined: 0, passed: 0, failed: 0, notTaken: 0 };
    if (r.examDate) t.dates += 1;
    if (r.emailsOptIn) t.optIn += 1;
    if (r.status === "not_booked") t.notBooked += 1;
    if (r.status === "declined") t.declined += 1;
    if (r.followUpAnswer === "passed") t.passed += 1;
    if (r.followUpAnswer === "failed") t.failed += 1;
    if (r.followUpAnswer === "not_taken") t.notTaken += 1;
    if (r.status === "scheduled" && r.examDate) {
      const day = dateToDay(r.examDate);
      const left = daysBetween(today, day);
      for (const h of HORIZONS) if (left >= 0 && left < h) t.within[h] += 1;
      if (left >= 0 && (!certification || certification === code)) upcoming.push(day);
    }
    byCode.set(code, t);
  }

  const first = weekStart(today);
  const weeks = Array.from({ length: WEEKS }, (_, i) => ({ start: addDays(first, 7 * i), count: 0 }));
  for (const day of upcoming) {
    const i = Math.floor(daysBetween(first, day) / 7);
    if (i < WEEKS) weeks[i]!.count += 1;
  }

  const count = (kind: string, status: string) => emails.find((e) => e.kind === kind && e.status === status)?._count._all ?? 0;
  const unsubscribes = (via: string) => optOuts.find((o) => o.optOutVia === via)?._count._all ?? 0;
  return {
    certifications: [...byCode.values()].sort((a, b) => b.within[90] - a.within[90] || b.dates - a.dates || a.code.localeCompare(b.code)),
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
