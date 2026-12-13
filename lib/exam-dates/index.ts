/**
 * The date of the real exam (spec « date d'examen » A, B3, B4, B6, C): asked
 * at the end of mock exams and on the dashboard, one per user and
 * certification. With the box ticked, a date plans the preparation e-mails,
 * and "not booked yet" the two e-mails N1 and N2 (./schedule.ts), in the
 * e-mail queue (email_outbox, rows linked to the exam date): a new answer
 * cancels those not sent yet and plans again; the e-mails already sent are
 * not sent again. When an e-mail's time comes it is checked
 * again (lib/email/exam-prep.ts): stopped, moved or past, it is skipped.
 */
import type { ExamDateSource, ExamDateStatus, Prisma, PrismaClient } from "@prisma/client";
import { addDays, addMonths, dateToDay, dayToDate, isDay, parisDay, parisTime } from "./days";
import { planEmails, planNotBookedEmails, type NotBookedNumber, type PrepNumber } from "./schedule";
import { readToken, signToken } from "@/lib/security/signed-token";
import type { FollowUpAnswer } from "./answers";

type Db = PrismaClient | Prisma.TransactionClient;

/** The latest exam date accepted, in months from today. */
export const EXAM_DATE_MAX_MONTHS = 12;
/** Hour (Paris) of the e-mails that do not go at once. */
export const SEND_HOUR = 9;
export const PREP_KINDS = ["exam_prep_1", "exam_prep_2", "exam_prep_3"] as const;
export const FOLLOWUP_KIND = "exam_followup";
/** Days after the exam during which the links of the e-mail of the day after still answer (owner's choice, 13/12/2026). */
export const FOLLOWUP_LINK_DAYS = 30;
/** A date left without an answer this many days after the exam gets the status unknown_result: the links of the e-mail of the day after no longer answer then. */
export const UNKNOWN_RESULT_DAYS = FOLLOWUP_LINK_DAYS;
/** The "not booked yet" e-mails N1 and N2 (spec B6). */
export const NOT_BOOKED_KINDS = ["exam_nb_1", "exam_nb_2"] as const;
/** E-mail 1 is not sent when N1 went within these days: the series starts with the next one (spec B3). */
export const NOT_BOOKED_RECENT_DAYS = 3;
export const EXAM_DATE_KINDS = [...PREP_KINDS, FOLLOWUP_KIND, ...NOT_BOOKED_KINDS] as const;
/** Purposes of the signed links (lib/security/signed-token.ts). */
export const UNSUBSCRIBE_PURPOSE = "exam-date-unsubscribe";
export const RESULT_PURPOSE = "exam-date-result";
export { FOLLOWUP_ANSWERS, type FollowUpAnswer } from "./answers";

export const prepKind = (n: PrepNumber) => PREP_KINDS[n - 1]!;
export const prepNumber = (kind: string): PrepNumber | null => {
  const i = (PREP_KINDS as readonly string[]).indexOf(kind);
  return i < 0 ? null : ((i + 1) as PrepNumber);
};
export const notBookedKind = (n: NotBookedNumber) => NOT_BOOKED_KINDS[n - 1]!;
export const notBookedNumber = (kind: string): NotBookedNumber | null => {
  const i = (NOT_BOOKED_KINDS as readonly string[]).indexOf(kind);
  return i < 0 ? null : ((i + 1) as NotBookedNumber);
};

/** The days the date field accepts: from tomorrow to twelve months ahead (Paris). */
export function dateBounds(now: Date): { today: string; min: string; max: string } {
  const today = parisDay(now);
  return { today, min: addDays(today, 1), max: addMonths(today, EXAM_DATE_MAX_MONTHS) };
}

export type ExamDateChoice = { status: "scheduled"; date: string } | { status: "not_booked" } | { status: "declined" };

export type ExamDateErrorCode = "unknown_certification" | "invalid_date" | "date_out_of_range" | "missing_date";
export class ExamDateError extends Error {
  constructor(public readonly code: ExamDateErrorCode) {
    super(code);
  }
}

export interface SaveExamDateInput {
  userId: string;
  certificationCode: string;
  choice: ExamDateChoice;
  /** The box "Send me these preparation emails" (with a date, or "not booked yet"). */
  optIn: boolean;
  /** Language of the interface, and the text of the box as shown: the proof of consent. */
  locale: string;
  consentText: string;
  /** Currency of the prices shown to the user (the offer line of the e-mails). */
  currency: string;
  source: ExamDateSource;
  now?: Date;
}

export interface SaveExamDateResult {
  status: ExamDateStatus;
  examDate: string | null;
  emails: boolean;
  /** E-mails planned, the first one included when it goes at once. */
  planned: number;
  sendsNow: boolean;
}

/** The consent fields of an answer. */
type Consent = Pick<Prisma.ExamDateUncheckedCreateInput, "emailsOptIn" | "optInAt" | "optInLocale" | "optInText" | "optOutAt" | "optOutVia">;

type Before = { status: ExamDateStatus; emailsOptIn: boolean; notBookedAt: Date | null; bookedAt: Date | null } | null;

/**
 * The stretch of "not booked yet" (spec B6, D): a new one begins on "not
 * booked yet" after another answer, or after a date given since the last
 * one; a date given right after it (no other answer between) ends it with
 * bookedAt: only that counts as "not booked, then booked" in the back-office.
 */
function notBookedStretch(choice: ExamDateChoice["status"], before: Before, now: Date): Pick<Prisma.ExamDateUncheckedCreateInput, "notBookedAt" | "bookedAt"> & { renewed: boolean } {
  if (choice === "not_booked") {
    const renewed = before?.status !== "not_booked" || !before.notBookedAt || !!before.bookedAt;
    return renewed ? { notBookedAt: now, bookedAt: null, renewed } : { renewed };
  }
  if (choice === "scheduled" && before?.status === "not_booked" && before.notBookedAt && !before.bookedAt) return { bookedAt: now, renewed: false };
  return { renewed: false };
}

/** Records the user's answer, cancels the e-mails not sent yet and plans them again. */
export async function saveExamDate(db: PrismaClient, input: SaveExamDateInput): Promise<SaveExamDateResult> {
  const now = input.now ?? new Date();
  const { choice } = input;
  if (choice.status === "scheduled") {
    if (!choice.date) throw new ExamDateError("missing_date");
    if (!isDay(choice.date)) throw new ExamDateError("invalid_date");
    const { min, max } = dateBounds(now);
    if (choice.date < min || choice.date > max) throw new ExamDateError("date_out_of_range");
  }
  const certification = await db.certification.findFirst({ where: { code: input.certificationCode, active: true }, select: { id: true } });
  if (!certification) throw new ExamDateError("unknown_certification");
  const emails = choice.status !== "declined" && input.optIn;
  const examDate = choice.status === "scheduled" ? choice.date : null;

  return db.$transaction(async (tx) => {
    const key = { userId_certificationId: { userId: input.userId, certificationId: certification.id } };
    const before = await tx.examDate.findUnique({ where: key, select: { status: true, emailsOptIn: true, notBookedAt: true, bookedAt: true } });
    // Ticked: the proof of consent. Unticked after a consent: when and how it was withdrawn.
    let consent: Consent = { emailsOptIn: false };
    if (emails) consent = { emailsOptIn: true, optInAt: now, optInLocale: input.locale, optInText: input.consentText, optOutAt: null, optOutVia: null };
    else if (before?.emailsOptIn) consent = { emailsOptIn: false, optOutAt: now, optOutVia: "form" };
    const { renewed, ...stretch } = notBookedStretch(choice.status, before, now);
    const data = { status: choice.status, examDate: examDate ? dayToDate(examDate) : null, currency: input.currency, source: input.source, ...consent, ...stretch };
    // The upsert (INSERT … ON CONFLICT DO UPDATE) locks the row until the commit: two answers sent at the
    // same moment run one after the other, and the second cancels what the first planned. Keep it before
    // cancelPending and planFor (test "two answers sent at the same moment").
    const row = await tx.examDate.upsert({ where: key, create: { ...key.userId_certificationId, ...data }, update: data, select: { id: true, notBookedAt: true } });
    await cancelPending(tx, [row.id]);
    let planned: { now: boolean }[] = [];
    if (emails && examDate) planned = await planFor(tx, { examDateId: row.id, userId: input.userId, examDate, now });
    else if (emails && row.notBookedAt) {
      // A new stretch, or the box ticked only now: N1 counts from today; otherwise from the start of the stretch.
      const start = renewed || !before?.emailsOptIn ? parisDay(now) : parisDay(row.notBookedAt);
      planned = await planNotBooked(tx, { examDateId: row.id, userId: input.userId, since: row.notBookedAt, start, now });
    }
    return { status: choice.status, examDate, emails, planned: planned.length, sendsNow: planned.some((p) => p.now) };
  });
}

/** Cancels the e-mails not sent yet of these exam dates (a worker sending one right now still sends it). */
export async function cancelPending(db: Db, examDateIds: string[]): Promise<number> {
  if (examDateIds.length === 0) return 0;
  const { count } = await db.emailOutbox.updateMany({
    where: { examDateId: { in: examDateIds }, status: "pending" },
    data: { status: "skipped", lastError: "cancelled", lockedUntil: null },
  });
  return count;
}

/** Queues the e-mails still to send for an exam date (the one after the exam included), given those already sent. */
async function planFor(db: Db, { examDateId, userId, examDate, now }: { examDateId: string; userId: string; examDate: string; now: Date }) {
  // Only the e-mails sent for an exam still to come count: after a past exam (not this time, not taken
  // yet), a new date starts a new series, the e-mail of the day after included.
  const today = parisDay(now);
  const sentRows = (await db.emailOutbox.findMany({ where: { examDateId, status: "sent" }, select: { kind: true, sentAt: true, payload: true } })).filter((r) => {
    const day = (r.payload as { examDate?: unknown } | null)?.examDate;
    return typeof day === "string" && day >= today;
  });
  const sent: Partial<Record<PrepNumber, string>> = {};
  for (const r of sentRows) {
    const n = prepNumber(r.kind);
    if (n && r.sentAt) sent[n] = parisDay(r.sentAt);
  }
  // Booked just after N1 (spec B3): N1 already gave the scores by domain, e-mail 1 is not sent again.
  const recentN1 = await db.emailOutbox.findFirst({
    where: { examDateId, kind: notBookedKind(1), status: "sent", sentAt: { gte: new Date(now.getTime() - NOT_BOOKED_RECENT_DAYS * 86_400_000) } },
    orderBy: { sentAt: "desc" },
    select: { sentAt: true },
  });
  if (!sent[1] && recentN1?.sentAt) sent[1] = parisDay(recentN1.sentAt);
  const plan = planEmails({ today, examDate, sent });
  // Unique per answer: an answer given again plans its own rows.
  const version = now.getTime();
  const rows: Prisma.EmailOutboxCreateManyInput[] = plan.map((e) => ({
    userId,
    examDateId,
    kind: prepKind(e.number),
    payload: { examDate, condensed: e.condensed },
    dedupeKey: `${prepKind(e.number)}:${examDateId}:${version}`,
    sendAfter: e.now ? now : parisTime(e.day, SEND_HOUR),
  }));
  if (!sentRows.some((r) => r.kind === FOLLOWUP_KIND)) {
    rows.push({ userId, examDateId, kind: FOLLOWUP_KIND, payload: { examDate }, dedupeKey: `${FOLLOWUP_KIND}:${examDateId}:${version}`, sendAfter: parisTime(addDays(examDate, 1), SEND_HOUR) });
  }
  await db.emailOutbox.createMany({ data: rows, skipDuplicates: true });
  return plan;
}

/**
 * Queues the "not booked yet" e-mails still to send (spec B6) for the stretch
 * begun at `since`: those already sent for it are not sent again.
 */
async function planNotBooked(db: Db, { examDateId, userId, since, start, now }: { examDateId: string; userId: string; since: Date; start: string; now: Date }) {
  const stretch = since.toISOString();
  const sentRows = await db.emailOutbox.findMany({ where: { examDateId, kind: { in: [...NOT_BOOKED_KINDS] }, status: "sent" }, select: { kind: true, sentAt: true, payload: true } });
  const sent: Partial<Record<NotBookedNumber, string>> = {};
  for (const r of sentRows) {
    const n = notBookedNumber(r.kind);
    if (n && r.sentAt && (r.payload as { since?: unknown } | null)?.since === stretch) sent[n] = parisDay(r.sentAt);
  }
  const plan = planNotBookedEmails({ today: parisDay(now), start, sent });
  const version = now.getTime();
  await db.emailOutbox.createMany({
    data: plan.map((e) => ({
      userId,
      examDateId,
      kind: notBookedKind(e.number),
      payload: { since: stretch },
      dedupeKey: `${notBookedKind(e.number)}:${examDateId}:${version}`,
      sendAfter: parisTime(e.day, SEND_HOUR),
    })),
    skipDuplicates: true,
  });
  return plan.map(() => ({ now: false }));
}

/**
 * Stops the e-mails of an exam date (its unsubscribe link: `via` is the kind
 * of the e-mail), or of all the user's exam dates. Immediate: the e-mails
 * already planned are cancelled, and one sent meanwhile is checked again.
 */
export async function stopEmails(db: PrismaClient, { examDateId, all, via, now = new Date() }: { examDateId: string; all: boolean; via: string; now?: Date }): Promise<{ certifications: string[] } | null> {
  return db.$transaction(async (tx) => {
    const one = await tx.examDate.findUnique({ where: { id: examDateId }, select: { userId: true } });
    if (!one) return null;
    const rows = await tx.examDate.findMany({
      where: all ? { userId: one.userId } : { id: examDateId },
      select: { id: true, emailsOptIn: true, certification: { select: { code: true } } },
    });
    const stopping = rows.filter((r) => r.emailsOptIn).map((r) => r.id);
    if (stopping.length > 0) await tx.examDate.updateMany({ where: { id: { in: stopping } }, data: { emailsOptIn: false, optOutAt: now, optOutVia: all ? "all" : via } });
    await cancelPending(tx, rows.map((r) => r.id));
    // Only the certifications whose e-mails this click stopped (none on a second click).
    return { certifications: rows.filter((r) => r.emailsOptIn).map((r) => r.certification.code) };
  });
}

/**
 * The link of the e-mail sent the day after the exam carries the exam day it
 * was sent for: once the date has changed (a new date, "not taken yet"), an
 * old e-mail or a forwarded link no longer changes anything.
 */
export function followUpToken(examDateId: string, examDate: string): string {
  return signToken(RESULT_PURPOSE, `${examDateId}:${examDate}`);
}

/**
 * The exam date a follow-up link may answer: its signature is valid, the
 * date it was sent for is still the user's date, that day is past, and by no
 * more than FOLLOWUP_LINK_DAYS days. Null otherwise.
 */
export async function followUpTarget(db: PrismaClient, token: string | null | undefined, now = new Date()): Promise<{ examDateId: string; certification: string } | null> {
  const value = readToken(RESULT_PURPOSE, token);
  const sep = value?.lastIndexOf(":") ?? -1;
  if (!value || sep < 0) return null;
  const examDateId = value.slice(0, sep);
  const day = value.slice(sep + 1);
  const row = await db.examDate.findUnique({ where: { id: examDateId }, select: { examDate: true, certification: { select: { code: true } } } });
  const today = parisDay(now);
  if (!row?.examDate || dateToDay(row.examDate) !== day || day >= today || today > addDays(day, FOLLOWUP_LINK_DAYS)) return null;
  return { examDateId, certification: row.certification.code };
}

/**
 * The answer to the e-mail of the day after the exam (spec C): passed or
 * failed is kept as the status (a later click on the same e-mail corrects
 * it); "not taken yet" goes back to not booked (the date is removed, to be
 * given again on the dashboard, and the link stops working). Only totals are
 * shown (admin), never an individual answer.
 */
export async function recordFollowUp(db: PrismaClient, { token, answer, now = new Date() }: { token: string | null | undefined; answer: FollowUpAnswer; now?: Date }) {
  const target = await followUpTarget(db, token, now);
  if (!target) return null;
  const status: ExamDateStatus = answer === "not_taken" ? "not_booked" : answer;
  await db.$transaction(async (tx) => {
    await tx.examDate.update({ where: { id: target.examDateId }, data: { status, followUpAnswer: answer, followUpAt: now, ...(answer === "not_taken" && { examDate: null }) } });
    await cancelPending(tx, [target.examDateId]);
  });
  return { certification: target.certification, status };
}

/**
 * A past exam whose e-mail of the day after got no answer within
 * UNKNOWN_RESULT_DAYS days: the result is unknown (counted apart in the
 * back-office; the dashboard asks for the date again). Run hourly by the
 * e-mail worker. Returns how many dates changed.
 */
export async function markUnknownResults(db: PrismaClient, now = new Date()): Promise<number> {
  const before = dayToDate(addDays(parisDay(now), -UNKNOWN_RESULT_DAYS));
  const { count } = await db.examDate.updateMany({ where: { status: "scheduled", examDate: { lt: before } }, data: { status: "unknown_result" } });
  return count;
}

export interface UserExamDate {
  certification: string;
  status: ExamDateStatus;
  examDate: string | null;
  emails: boolean;
}

/** The user's answers, by certification code. */
export async function examDatesOf(db: PrismaClient, userId: string): Promise<Map<string, UserExamDate>> {
  const rows = await db.examDate.findMany({ where: { userId }, select: { status: true, examDate: true, emailsOptIn: true, certification: { select: { code: true } } } });
  return new Map(
    rows.map((r) => [r.certification.code, { certification: r.certification.code, status: r.status, examDate: r.examDate ? dateToDay(r.examDate) : null, emails: r.emailsOptIn }]),
  );
}

/**
 * Whether the end of a mock exam asks for the date: not when a date is set
 * (then "Exam on {date} · Change"), nor after "I'd rather not say" or a pass.
 */
export function askAtExamEnd(answer: UserExamDate | undefined): "ask" | "scheduled" | "hidden" {
  if (!answer) return "ask";
  if (answer.status === "scheduled" && answer.examDate) return "scheduled";
  if (answer.status === "declined" || answer.status === "passed") return "hidden";
  return "ask";
}
