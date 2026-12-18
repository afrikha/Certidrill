/**
 * Exam session (spec §5): server-side clock, one-way sections, locking,
 * autosave, submission and expiry. The server is the source of truth for
 * time, locks and scoring; the browser only mirrors it.
 *
 * Every function takes the Prisma client and the current time so it can be
 * tested deterministically.
 */
import { randomUUID } from "node:crypto";
import { Prisma, type PrismaClient, type QuestionType } from "@prisma/client";
import { pick, type Locale, isLocale, defaultLocale } from "@/lib/i18n/config";
import { renderMarkdown, renderInline } from "@/lib/markdown";
import { presentQuestion } from "@/lib/questions/present";
import { buildOptionOrder, type OptionOrder } from "@/lib/questions/order";
import { parseResponse } from "@/lib/questions/schema";
import type { PublicQuestion } from "@/lib/questions/public";
import type { BlueprintStructure } from "@/lib/content/schema";
import { assertCanTakeExam, getAccess } from "@/lib/access";
import { logEvent } from "@/lib/log";
import { assembleExam } from "./assembler";
import { discoveryExam, savedDiscovery } from "./discovery";
import { loadAssemblyBank, loadAssemblyBlueprint, loadHistory } from "./bank-query";
import { createRng } from "./random";
import { scoreExam, scoreItem, scoringRules } from "./scoring";
import { exerciseTypes, isExerciseType, type ExerciseQuestion, type Grading } from "@/lib/exercises/grade";
import { gradeOnServer } from "@/lib/exercises/server";

/** Writes arriving up to this long after the deadline are still accepted (network latency). */
export const DEADLINE_GRACE_MS = 5_000;

export type SessionErrorCode =
  | "not_found"
  | "inactive_certification"
  | "empty_bank"
  | "not_started"
  | "already_started"
  | "finished"
  | "expired"
  | "locked"
  | "not_current_section"
  | "final_answer"
  | "out_of_order"
  | "invalid_response"
  | "last_section"
  | "flag_not_allowed"
  | "rate_limited";

const STATUS: Record<SessionErrorCode, number> = {
  not_found: 404,
  inactive_certification: 404,
  empty_bank: 409,
  not_started: 409,
  already_started: 409,
  finished: 409,
  expired: 409,
  locked: 409,
  not_current_section: 409,
  final_answer: 409,
  out_of_order: 409,
  invalid_response: 400,
  last_section: 400,
  flag_not_allowed: 400,
  rate_limited: 429,
};

export class SessionError extends Error {
  readonly status: number;
  constructor(readonly code: SessionErrorCode, message?: string) {
    super(message ?? code);
    this.name = "SessionError";
    this.status = STATUS[code];
  }
}

// ------------------------------------------------------------------ create & start

export interface CreateAttemptResult {
  attemptId: string;
  /** True when an in-progress attempt already existed and is returned instead. */
  resumed: boolean;
  shortfall: number;
}

export async function createAttempt(
  db: PrismaClient,
  { userId, certificationCode, locale, now = new Date(), seed = randomUUID() }: { userId: string; certificationCode: string; locale: Locale; now?: Date; seed?: string },
): Promise<CreateAttemptResult> {
  const certification = await db.certification.findUnique({ where: { code: certificationCode } });
  if (!certification?.active) throw new SessionError("inactive_certification");

  await expireOverdue(db, userId, now);
  const existing = await db.attempt.findFirst({ where: { userId, certificationId: certification.id, status: "in_progress" } });
  if (existing) return { attemptId: existing.id, resumed: true, shortfall: 0 };
  // Free quota and rights (offers): checked again when the clock starts.
  await assertCanTakeExam(db, { userId, certificationId: certification.id, now });

  const { row: blueprintRow, blueprint } = await loadAssemblyBlueprint(db, certification.id);
  // Free level: the discovery exam of the certification, the same for every account (lib/exam/discovery.ts).
  const free = (await getAccess(db, userId, certification.id, now)).level === "free";
  const bank = await loadAssemblyBank(db, certification.id);
  const savedRow = free ? await db.discoveryExam.findUnique({ where: { certificationId: certification.id } }) : null;
  const discovery = free ? discoveryExam({ certificationId: certification.id, blueprintId: blueprintRow.id, blueprint, bank, saved: savedDiscovery(savedRow) }) : null;
  const exam = discovery?.exam ?? assembleExam({ blueprint, bank, history: await loadHistory(db, userId, certification.id), seed });
  const questionIds = exam.sections.flatMap((s) => s.questionIds);
  if (questionIds.length === 0) throw new SessionError("empty_bank");

  const questions = await db.question.findMany({ where: { id: { in: questionIds } }, select: { id: true, type: true, body: true, shuffle: true } });
  const byId = new Map(questions.map((q) => [q.id, q]));

  try {
    const attempt = await db.$transaction(async (tx) => {
      const attempt = await tx.attempt.create({
        data: { userId, certificationId: certification.id, blueprintId: blueprintRow.id, mode: "exam", locale, seed, createdAt: now },
      });
      if (discovery?.changed) {
        // Drawn again (first free exam, or a question left the bank): kept for the next free users.
        // Written only over the row read: a draw made from an older read does not replace a newer one
        // (two free exams started at once draw the same exam anyway: same saved exam, same seed).
        // Whatever is kept, each free exam checks it against the bank of the moment (stillInBank).
        const saved = { blueprintId: blueprintRow.id, sections: exam.sections as unknown as Prisma.InputJsonValue, targetTotal: exam.targetTotal, shortfall: exam.shortfall };
        if (savedRow) await tx.discoveryExam.updateMany({ where: { certificationId: certification.id, updatedAt: savedRow.updatedAt }, data: saved });
        else await tx.discoveryExam.createMany({ data: [{ certificationId: certification.id, ...saved }], skipDuplicates: true });
      }
      let order = 0;
      for (const [i, section] of exam.sections.entries()) {
        const created = await tx.attemptSection.create({ // NOSONAR: in one transaction, each section before its items (FK)
          data: {
            attemptId: attempt.id,
            order: i + 1,
            kind: section.kind,
            caseStudyId: section.kind === "case_study" ? section.caseStudyId : null,
            seriesId: section.kind === "series" ? section.seriesId : null,
          },
        });
        await tx.attemptItem.createMany({ // NOSONAR: in one transaction, after its section (FK)
          data: section.questionIds.map((questionId) => {
            const q = byId.get(questionId)!;
            order += 1;
            return {
              attemptId: attempt.id,
              sectionId: created.id,
              questionId,
              order,
              optionOrder: buildOptionOrder(q.type, q.body, q.shuffle, createRng(`${seed}:${questionId}`)) as Prisma.InputJsonValue,
            };
          }),
        });
      }
      return attempt;
    });
    logEvent("exam.created", { attemptId: attempt.id, userId, certification: certificationCode, questions: questionIds.length, shortfall: exam.shortfall, reused: exam.reused, discovery: free });
    return { attemptId: attempt.id, resumed: false, shortfall: exam.shortfall };
  } catch (err) {
    // Concurrent creation: the partial unique index allows one in-progress attempt.
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      const again = await db.attempt.findFirst({ where: { userId, certificationId: certification.id, status: "in_progress" } });
      if (again) return { attemptId: again.id, resumed: true, shortfall: 0 };
    }
    throw err;
  }
}

/** Starts the clock (the "Start" button of the welcome screen). */
export async function startAttempt(db: PrismaClient, { attemptId, userId, now = new Date() }: { attemptId: string; userId: string; now?: Date }) {
  const attempt = await ownedAttempt(db, attemptId, userId);
  if (attempt.status !== "in_progress") throw new SessionError("finished");
  if (attempt.startedAt) return attempt; // idempotent: a double click does not restart the clock
  // The access may have changed since the exam was created (quota used elsewhere, Pass ended).
  await assertCanTakeExam(db, { userId, certificationId: attempt.certificationId, attemptId: attempt.id, now });
  const deadlineAt = new Date(now.getTime() + attempt.blueprint.durationMin * 60_000);
  const updated = await db.attempt.updateMany({ where: { id: attempt.id, startedAt: null }, data: { startedAt: now, deadlineAt } });
  if (updated.count) logEvent("exam.started", { attemptId, userId, deadlineAt: deadlineAt.toISOString() });
  return db.attempt.findUniqueOrThrow({ where: { id: attempt.id } });
}

// ------------------------------------------------------------------ read

export interface CaseStudyView {
  titleHtml: string;
  tabs: { key: string; titleHtml: string; html: string }[];
}

export interface AttemptSectionView {
  id: string;
  order: number;
  kind: "case_study" | "series" | "main";
  locked: boolean;
  caseStudy?: CaseStudyView;
  seriesStemHtml?: string;
  itemIds: string[];
}

export interface AttemptItemView {
  id: string;
  order: number;
  sectionId: string;
  question: PublicQuestion;
  /** A case-study question of the main section (placement interleaved): its case study, in AttemptView.caseStudies. */
  caseStudyId?: string;
  response: unknown;
  flagged: boolean;
  answered: boolean;
}

export interface AttemptView {
  id: string;
  status: "not_started" | "in_progress" | "submitted" | "expired";
  locale: Locale;
  /** languages: those of the official exam; without the attempt's locale, its content is in English (docs/SPECS-AWS.md §3.7). */
  certification: { code: string; title: string; languages: string[]; format: string };
  durationMin: number;
  totalQuestions: number;
  /** Blueprint range, to tell the candidate when the bank is still too small. */
  questionRange: { min: number; max: number };
  sectionKinds: ("case_study" | "series" | "main")[];
  /** Case studies whose questions are mixed with the others (placement interleaved). */
  interleavedCaseStudies: number;
  startedAt: string | null;
  deadlineAt: string | null;
  serverNow: string;
  remainingMs: number | null;
  warningsMin: number[];
  currentSectionId: string | null;
  /** Empty until the exam has started: questions are not revealed before the clock runs. */
  sections: AttemptSectionView[];
  items: AttemptItemView[];
  /** The case studies of the interleaved questions, by id. */
  caseStudies: Record<string, CaseStudyView>;
}

type CaseStudyRow = { title: unknown; tabs: unknown };

async function caseStudyView(cs: CaseStudyRow, locale: Locale): Promise<CaseStudyView> {
  return {
    titleHtml: await renderInline(pick(cs.title as { en: string; fr: string }, locale)),
    tabs: await Promise.all(
      (cs.tabs as { key: string; title: { en: string; fr: string }; body: { en: string; fr: string } }[]).map(async (t) => ({
        key: t.key,
        titleHtml: await renderInline(pick(t.title, locale)),
        html: await renderMarkdown(pick(t.body, locale)),
      })),
    ),
  };
}

/**
 * The state of an attempt for its owner, WITHOUT answers or explanations.
 * Expires the attempt first if its deadline has passed.
 */
export async function getAttemptView(db: PrismaClient, { attemptId, userId, now = new Date() }: { attemptId: string; userId: string; now?: Date }): Promise<AttemptView> {
  await finalizeIfExpired(db, attemptId, userId, now);
  const attempt = await db.attempt.findFirst({
    where: { id: attemptId, userId },
    include: {
      certification: true,
      blueprint: true,
      sections: { orderBy: { order: "asc" }, include: { caseStudy: true, series: true } },
      items: { orderBy: { order: "asc" }, include: { question: { include: { caseStudy: true } }, section: { select: { kind: true } } } },
    },
  });
  if (!attempt) throw new SessionError("not_found");
  const locale: Locale = isLocale(attempt.locale) ? attempt.locale : defaultLocale;
  const started = attempt.startedAt !== null;
  const status = attempt.status === "in_progress" && !started ? "not_started" : attempt.status;
  const structure = attempt.blueprint.structure as BlueprintStructure;

  const view: AttemptView = {
    id: attempt.id,
    status,
    locale,
    certification: { code: attempt.certification.code, title: attempt.certification.title, languages: attempt.certification.languages, format: attempt.certification.format },
    durationMin: attempt.blueprint.durationMin,
    totalQuestions: attempt.items.length,
    questionRange: { min: attempt.blueprint.minQuestions, max: attempt.blueprint.maxQuestions },
    sectionKinds: attempt.sections.map((s) => s.kind),
    interleavedCaseStudies: 0,
    startedAt: attempt.startedAt?.toISOString() ?? null,
    deadlineAt: attempt.deadlineAt?.toISOString() ?? null,
    serverNow: now.toISOString(),
    remainingMs: attempt.deadlineAt && attempt.status === "in_progress" ? Math.max(0, attempt.deadlineAt.getTime() - now.getTime()) : null,
    warningsMin: structure.warningsMin ?? [],
    currentSectionId: attempt.status === "in_progress" ? (attempt.sections.find((s) => !s.lockedAt)?.id ?? null) : null,
    sections: [],
    items: [],
    caseStudies: {},
  };
  const interleaved = new Map(attempt.items.flatMap((i) => (i.section.kind === "main" && i.question.caseStudy ? [[i.question.caseStudy.id, i.question.caseStudy] as const] : [])));
  view.interleavedCaseStudies = interleaved.size;
  if (status !== "in_progress") return view; // before start: no questions; after: see the results page
  const rules = scoringRules(attempt.blueprint.scoring);

  view.sections = await Promise.all(
    attempt.sections.map(async (s) => ({
      id: s.id,
      order: s.order,
      kind: s.kind,
      locked: s.lockedAt !== null,
      itemIds: attempt.items.filter((i) => i.sectionId === s.id).map((i) => i.id),
      caseStudy: s.caseStudy ? await caseStudyView(s.caseStudy, locale) : undefined,
      seriesStemHtml: s.series ? await renderMarkdown(pick(s.series.stem as { en: string; fr: string }, locale)) : undefined,
    })),
  );
  view.items = await Promise.all(
    attempt.items.map(async (i) => ({
      id: i.id,
      order: i.order,
      sectionId: i.sectionId,
      question: await presentQuestion(i.question, locale, i.optionOrder as OptionOrder, rules),
      ...(i.section.kind === "main" && i.question.caseStudyId ? { caseStudyId: i.question.caseStudyId } : {}),
      response: i.response,
      flagged: i.flagged,
      answered: i.answeredAt !== null,
    })),
  );
  view.caseStudies = Object.fromEntries(await Promise.all([...interleaved].map(async ([id, cs]) => [id, await caseStudyView(cs, locale)] as const)));
  return view;
}

// ------------------------------------------------------------------ write

async function ownedAttempt(db: PrismaClient, attemptId: string, userId: string) {
  // A missing attempt and someone else's attempt are indistinguishable.
  const attempt = await db.attempt.findFirst({ where: { id: attemptId, userId }, include: { blueprint: true } });
  if (!attempt) throw new SessionError("not_found");
  return attempt;
}

/** Loads an attempt for a write: owned, started, not finished, not past its deadline. */
async function writableAttempt(db: PrismaClient, attemptId: string, userId: string, now: Date) {
  const attempt = await ownedAttempt(db, attemptId, userId);
  if (attempt.status !== "in_progress") throw new SessionError("finished");
  if (!attempt.startedAt || !attempt.deadlineAt) throw new SessionError("not_started");
  if (now.getTime() > attempt.deadlineAt.getTime() + DEADLINE_GRACE_MS) {
    await submitAttempt(db, { attemptId, userId, now, reason: "expired" });
    throw new SessionError("expired");
  }
  const sections = await db.attemptSection.findMany({ where: { attemptId }, orderBy: { order: "asc" } });
  const current = sections.find((s) => !s.lockedAt) ?? null;
  return { attempt, sections, current };
}

type ItemWithSection = Prisma.AttemptItemGetPayload<{ include: { question: { select: { type: true } }; section: true } }>;

/** The response part of an item update (null clears it). Series are one-way and answered in order. */
async function responseUpdate(db: PrismaClient, item: ItemWithSection, response: unknown, now: Date): Promise<Prisma.AttemptItemUpdateInput> {
  let data: Prisma.AttemptItemUpdateInput;
  if (response === null) {
    data = { response: Prisma.DbNull, answeredAt: null };
  } else {
    const parsed = parseResponse(item.question.type as QuestionType, response);
    if (!parsed.success) throw new SessionError("invalid_response");
    data = { response: parsed.data as Prisma.InputJsonValue, answeredAt: now };
  }
  if (item.section.kind === "series") {
    // One-way series: every answer is final, and questions are answered in order.
    if (item.answeredAt) throw new SessionError("final_answer");
    if (response === null) throw new SessionError("invalid_response");
    const earlierUnanswered = await db.attemptItem.count({ where: { sectionId: item.sectionId, order: { lt: item.order }, answeredAt: null } });
    if (earlierUnanswered > 0) throw new SessionError("out_of_order");
  }
  return data;
}

export async function saveItem(
  db: PrismaClient,
  { attemptId, itemId, userId, response, flagged, now = new Date() }: { attemptId: string; itemId: string; userId: string; response?: unknown; flagged?: boolean; now?: Date },
) {
  const { current } = await writableAttempt(db, attemptId, userId, now);
  const item = await db.attemptItem.findFirst({ where: { id: itemId, attemptId }, include: { question: { select: { type: true } }, section: true } });
  if (!item) throw new SessionError("not_found");
  if (item.section.lockedAt) throw new SessionError("locked");
  if (item.sectionId !== current?.id) throw new SessionError("not_current_section");

  const data: Prisma.AttemptItemUpdateInput = response === undefined ? {} : await responseUpdate(db, item, response, now);
  if (flagged !== undefined) {
    // Only main-section questions can be marked for review (as the exam UI shows).
    if (item.section.kind !== "main") throw new SessionError("flag_not_allowed");
    data.flagged = flagged;
  }
  if (Object.keys(data).length === 0) return item;

  const updated = await db.$transaction(async (tx) => {
    // Shared lock on the attempt: a submission (FOR UPDATE) either scores
    // after this write, or has closed the attempt and this write is refused.
    if ((await lockAttempt(tx, attemptId, "share")) !== "in_progress") throw new SessionError("finished");
    // Guard against a concurrent section lock: only update while the section is still open.
    return tx.attemptItem.updateMany({
      where: { id: item.id, section: { lockedAt: null }, ...(item.section.kind === "series" && response !== undefined ? { answeredAt: null } : {}) },
      data: data as Prisma.AttemptItemUpdateManyMutationInput,
    });
  });
  if (updated.count === 0) throw new SessionError(item.section.kind === "series" ? "final_answer" : "locked");
  return db.attemptItem.findUniqueOrThrow({ where: { id: item.id } });
}

/**
 * Leaves the current section: it can never be modified again. The last
 * section is not locked this way: the exam is submitted instead.
 */
export async function lockSection(db: PrismaClient, { attemptId, sectionId, userId, now = new Date() }: { attemptId: string; sectionId: string; userId: string; now?: Date }) {
  const { sections, current } = await writableAttempt(db, attemptId, userId, now);
  const section = sections.find((s) => s.id === sectionId);
  if (!section) throw new SessionError("not_found");
  if (section.lockedAt) return section; // idempotent
  if (section.id === sections.at(-1)?.id) throw new SessionError("last_section");
  if (section.id !== current?.id) throw new SessionError("not_current_section");
  const locked = await db.$transaction(async (tx) => {
    // Same invariant as saveItem: no change to a closed attempt.
    if ((await lockAttempt(tx, attemptId, "share")) !== "in_progress") throw new SessionError("finished");
    return tx.attemptSection.update({ where: { id: section.id }, data: { lockedAt: now } });
  });
  logEvent("exam.section_locked", { attemptId, userId, sectionId, kind: section.kind });
  return locked;
}

/** Row lock on the attempt inside a transaction; returns its status. */
async function lockAttempt(tx: Prisma.TransactionClient, attemptId: string, mode: "share" | "update") {
  const rows =
    mode === "update"
      ? await tx.$queryRaw<{ status: string }[]>`SELECT "status"::text FROM "attempt" WHERE "id" = ${attemptId} FOR UPDATE`
      : await tx.$queryRaw<{ status: string }[]>`SELECT "status"::text FROM "attempt" WHERE "id" = ${attemptId} FOR SHARE`;
  return rows[0]?.status;
}

/** Scores every item and closes the attempt (final submission or expiry). */
export async function submitAttempt(
  db: PrismaClient,
  { attemptId, userId, now = new Date(), reason = "submitted" }: { attemptId: string; userId: string; now?: Date; reason?: "submitted" | "expired" },
) {
  const attempt = await ownedAttempt(db, attemptId, userId);
  if (attempt.status !== "in_progress") return attempt; // idempotent
  if (!attempt.startedAt) throw new SessionError("not_started");

  // A submission that arrives after the deadline and its grace period is an
  // expiry: closed at the deadline, so the time used never exceeds the duration.
  if (attempt.deadlineAt && now.getTime() > attempt.deadlineAt.getTime() + DEADLINE_GRACE_MS) reason = "expired";
  // Never later than the deadline: a submission during the grace period stays
  // "submitted" but is dated at the deadline.
  const submittedAt = attempt.deadlineAt && attempt.deadlineAt < now ? attempt.deadlineAt : now;

  // Practical exercises are checked first, outside the transaction (kubectl takes up to seconds).
  const gradings = await gradeExercises(db, attemptId);

  const result = await db.$transaction(async (tx) => {
    // Exclusive lock on the attempt: no answer can be saved between the
    // scoring below and the closing (saveItem takes a shared lock), and only
    // one closer wins (double click, timer and expiry racing).
    if ((await lockAttempt(tx, attemptId, "update")) !== "in_progress") return null;
    const items = await tx.attemptItem.findMany({ where: { attemptId }, include: { question: { select: { type: true, body: true, answer: true } } } });
    const rules = scoringRules(attempt.blueprint.scoring);
    const scores = [];
    for (const i of items) {
      // An answer saved after the checks above (in the grace period) is checked again here.
      let grading: Grading | null = null;
      if (isExerciseType(i.question.type) && i.response !== null) {
        const done = gradings.get(i.id);
        grading = done && done.key === JSON.stringify(i.response) ? done.grading : await gradeOnServer(i.question as ExerciseQuestion, i.response); // NOSONAR: rare, sequential on purpose
      }
      scores.push({ id: i.id, grading, ...scoreItem(i.question, i.response, rules, grading) });
    }
    const total = scoreExam(scores, attempt.blueprint);
    await tx.attempt.update({ where: { id: attemptId }, data: { status: reason, submittedAt, scaledScore: total.scaledScore, passed: total.passed } });
    for (const s of scores) {
      // NOSONAR: one interactive transaction (single connection)
      await tx.attemptItem.update({ where: { id: s.id }, data: { pointsEarned: s.earned, pointsMax: s.max, ...(s.grading && { grading: s.grading as Prisma.InputJsonValue }) } });
    }
    await tx.attemptSection.updateMany({ where: { attemptId, lockedAt: null }, data: { lockedAt: submittedAt } });
    return total;
  }, { maxWait: 10_000, timeout: 30_000 }); // up to ~75 item updates (SAP-C03): leave room on a slow or busy database
  if (result) logEvent(reason === "expired" ? "exam.expired" : "exam.submitted", { attemptId, userId, scaledScore: result.scaledScore, passed: result.passed });
  return db.attempt.findUniqueOrThrow({ where: { id: attemptId } });
}

/** Checks the answered practical exercises of an attempt (by item id, with the response checked). */
async function gradeExercises(db: PrismaClient, attemptId: string): Promise<Map<string, { key: string; grading: Grading }>> {
  const items = await db.attemptItem.findMany({
    where: { attemptId, response: { not: Prisma.DbNull }, question: { type: { in: [...exerciseTypes] } } },
    select: { id: true, response: true, question: { select: { type: true, body: true, answer: true } } },
  });
  const out = new Map<string, { key: string; grading: Grading }>();
  // At most KUBECTL_LIMITS.maxConcurrent kubectl runs at once (the others wait their turn).
  await Promise.all(
    items.map(async (i) => {
      out.set(i.id, { key: JSON.stringify(i.response), grading: await gradeOnServer(i.question as ExerciseQuestion, i.response) });
    }),
  );
  return out;
}

/** Closes the attempt as expired if its deadline (plus grace) has passed. */
export async function finalizeIfExpired(db: PrismaClient, attemptId: string, userId: string, now = new Date()) {
  const attempt = await db.attempt.findFirst({ where: { id: attemptId, userId }, select: { status: true, deadlineAt: true } });
  if (attempt?.status === "in_progress" && attempt.deadlineAt && now.getTime() > attempt.deadlineAt.getTime() + DEADLINE_GRACE_MS) {
    await submitAttempt(db, { attemptId, userId, now, reason: "expired" });
  }
}

/** Expires every overdue attempt of a user (called before listing or creating attempts). */
export async function expireOverdue(db: PrismaClient, userId: string, now = new Date()) {
  const overdue = await db.attempt.findMany({
    where: { userId, status: "in_progress", deadlineAt: { lt: new Date(now.getTime() - DEADLINE_GRACE_MS) } },
    select: { id: true },
  });
  // One attempt per certification at most; closed one after the other, stopping
  // at the first error, as before.
  for (const a of overdue) {
    await submitAttempt(db, { attemptId: a.id, userId, now, reason: "expired" }); // NOSONAR: sequential on purpose (stop at the first failure)
  }
}
