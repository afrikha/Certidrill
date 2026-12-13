/**
 * What the preparation e-mails say, read from the database when they are
 * sent: the scores by domain of the user's last finished mock exam, the
 * domain weights of the blueprint, and the chapters that cover the questions
 * missed in the weakest domain. Never a question's text (spec B1).
 */
import type { Prisma, PrismaClient } from "@prisma/client";
import { pick, type Locale } from "@/lib/i18n/config";
import { breakdownBy } from "@/lib/exam/scoring";
import { QUIZ_RULES } from "@/lib/course/quiz-rules";
import { QUIZ_USAGE } from "@/lib/questions/usage";

type L = { en: string; fr: string };

export interface DomainScore {
  code: string;
  title: string;
  /** On the blueprint scale, like the score report. */
  score: number;
  /** Official weight of the domain in the exam, as a share (0.2 = 20 %), as stored on the blueprint. */
  weightMin: number;
  weightMax: number;
}

export interface MockReport {
  attemptId: string;
  scaledScore: number;
  maxScore: number;
  passScore: number;
  /** Weakest first; ties in blueprint order. */
  domains: DomainScore[];
  /** Codes of the objectives of the questions missed, by domain. */
  missed: Map<string, Map<string, number>>;
}

const FINISHED = { mode: "exam", status: { in: ["submitted", "expired"] } } satisfies Prisma.AttemptWhereInput;

/**
 * The user's last finished mock exam of a certification (not a quiz), or
 * null; with `first`, the first one (spec B6): the free mock exam for a user
 * without full access then; an attempt does not record which access it was
 * taken with.
 */
export async function lastMockReport(
  db: PrismaClient,
  { userId, certificationId, locale, first = false }: { userId: string; certificationId: string; locale: Locale; first?: boolean },
): Promise<MockReport | null> {
  const order = first ? "asc" : "desc";
  const last = await db.attempt.findFirst({
    where: { userId, certificationId, ...FINISHED },
    orderBy: [{ submittedAt: order }, { id: order }],
    select: {
      id: true,
      scaledScore: true,
      blueprint: { select: { maxScore: true, passScore: true, domains: { select: { code: true, order: true, title: true, weightMin: true, weightMax: true } } } },
      items: { select: { pointsEarned: true, pointsMax: true, question: { select: { objective: { select: { code: true, domain: { select: { code: true } } } } } } } },
    },
  });
  if (!last || last.items.length === 0) return null;
  const { maxScore, passScore } = last.blueprint;
  const items = last.items.map((i) => ({ earned: i.pointsEarned ?? 0, max: i.pointsMax ?? 0, domain: i.question.objective.domain.code, objective: i.question.objective.code }));
  const missed = new Map<string, Map<string, number>>();
  for (const i of items) {
    if (i.earned >= i.max) continue;
    const byObjective = missed.get(i.domain) ?? new Map<string, number>();
    byObjective.set(i.objective, (byObjective.get(i.objective) ?? 0) + 1);
    missed.set(i.domain, byObjective);
  }
  const info = new Map(last.blueprint.domains.map((d) => [d.code, d]));
  const domains = breakdownBy(items, (i) => i.domain, maxScore)
    .map((b) => {
      const d = info.get(b.key);
      return { domain: { code: b.key, title: d ? pick(d.title as L, locale) : b.key, score: b.scaledScore, weightMin: d?.weightMin ?? 0, weightMax: d?.weightMax ?? 0 }, order: d?.order ?? 0 };
    })
    .sort((a, b) => a.domain.score - b.domain.score || a.order - b.order)
    .map((d) => d.domain);
  return { attemptId: last.id, scaledScore: last.scaledScore ?? 0, maxScore, passScore, domains, missed };
}

/** How many mock exams of a certification the user has finished. */
export function finishedMocks(db: PrismaClient, { userId, certificationId }: { userId: string; certificationId: string }): Promise<number> {
  return db.attempt.count({ where: { userId, certificationId, ...FINISHED } });
}

export interface ChapterToReview {
  code: string;
  title: string;
  /** The chapter's quiz can be taken (ten published questions). */
  quiz: boolean;
}

/**
 * The `limit` published chapters whose sections cover the most questions
 * missed in a domain; ties in course order.
 */
export async function chaptersToReview(
  db: PrismaClient,
  { certificationId, missed, locale, limit = 3 }: { certificationId: string; missed: ReadonlyMap<string, number>; locale: Locale; limit?: number },
): Promise<ChapterToReview[]> {
  if (missed.size === 0) return [];
  const sections = await db.courseSection.findMany({
    where: { chapter: { certificationId, status: "published" }, objectives: { some: { code: { in: [...missed.keys()] } } } },
    select: { objectives: { select: { code: true } }, chapter: { select: { id: true, code: true, order: true, title: true } } },
  });
  const weight = new Map<string, { chapter: (typeof sections)[number]["chapter"]; questions: Set<string> }>();
  for (const s of sections) {
    const entry = weight.get(s.chapter.id) ?? { chapter: s.chapter, questions: new Set<string>() };
    // A chapter counts each objective missed once, however many of its sections cover it.
    for (const o of s.objectives) if (missed.has(o.code)) entry.questions.add(o.code);
    weight.set(s.chapter.id, entry);
  }
  const score = (e: { questions: Set<string> }) => [...e.questions].reduce((n, code) => n + (missed.get(code) ?? 0), 0);
  const top = [...weight.values()].sort((a, b) => score(b) - score(a) || a.chapter.order - b.chapter.order).slice(0, limit);
  const quizzes = await db.question.groupBy({
    by: ["chapterId", "status"],
    where: { usage: QUIZ_USAGE, chapterId: { in: top.map((e) => e.chapter.id) } },
    _count: { _all: true },
  });
  const takeable = (chapterId: string) => {
    const rows = quizzes.filter((q) => q.chapterId === chapterId);
    const published = rows.find((q) => q.status === "published")?._count._all ?? 0;
    // As lib/course/quiz.ts: exactly the quiz's questions, all published.
    return published === QUIZ_RULES.length && rows.every((q) => q.status === "published");
  };
  return top.map((e) => ({ code: e.chapter.code, title: pick(e.chapter.title as L, locale), quiz: takeable(e.chapter.id) }));
}
