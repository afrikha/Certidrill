/**
 * What the home page says about the content, counted in the database at
 * request time: only active certifications, and only what a candidate can
 * really use (the statuses an exam draws from, published chapters and
 * quizzes, published blog posts). A count of 0 hides its figure: the page
 * never announces content that is not there.
 */
import type { PrismaClient } from "@prisma/client";
import { examStatuses } from "@/lib/exam/bank-query";
import { examBank, quizQuestions } from "@/lib/questions/usage";
import { groupByVendor, type Vendor } from "@/lib/vendors";

export interface LandingCertification {
  id: string;
  code: string;
  title: string;
  vendor: string;
  languages: string[];
  format: string;
  freeAccess: boolean;
  /** The current blueprint: the format of the real exam. */
  exam: { durationMin: number; minQuestions: number; maxQuestions: number; passScore: number; maxScore: number; domains: number } | null;
  /** Published chapters of its course. */
  chapters: number;
  /** Exam questions of its bank. */
  questions: number;
}

export interface LandingVendor {
  vendor: Vendor;
  certifications: LandingCertification[];
  /** Exam questions of its certifications. */
  questions: number;
  /** Practical exercises (kubectl commands, YAML manifests). */
  exercises: number;
  caseStudies: number;
  chapters: number;
}

export interface LandingFacts {
  certifications: LandingCertification[];
  vendors: LandingVendor[];
  totals: { questions: number; exercises: number; caseStudies: number; chapters: number; quizzes: number };
}

const EXERCISE_TYPES = ["command", "manifest"] as const;

/** Sums the rows of a groupBy by certification id. */
function byCertification(rows: { certificationId: string; _count: { _all: number } }[]): Map<string, number> {
  return new Map(rows.map((r) => [r.certificationId, r._count._all]));
}

export async function landingFacts(db: PrismaClient): Promise<LandingFacts> {
  const rows = await db.certification.findMany({
    where: { active: true },
    orderBy: { code: "asc" },
    select: {
      id: true, code: true, title: true, vendor: true, languages: true, format: true, freeAccess: true,
      blueprints: { where: { current: true }, take: 1, select: { durationMin: true, minQuestions: true, maxQuestions: true, passScore: true, maxScore: true, _count: { select: { domains: true } } } },
    },
  });
  const ids = rows.map((r) => r.id);
  const statuses = examStatuses();
  const onActive = { certificationId: { in: ids } };
  const [questions, exercises, caseStudies, chapters, quizChapters] = await Promise.all([
    db.question.groupBy({ by: ["certificationId"], where: examBank({ ...onActive, status: { in: statuses } }), _count: { _all: true } }),
    db.question.groupBy({ by: ["certificationId"], where: examBank({ ...onActive, status: { in: statuses }, type: { in: [...EXERCISE_TYPES] } }), _count: { _all: true } }),
    db.caseStudy.groupBy({ by: ["certificationId"], where: { ...onActive, status: { in: statuses } }, _count: { _all: true } }),
    db.courseChapter.groupBy({ by: ["certificationId"], where: { ...onActive, status: "published" }, _count: { _all: true } }),
    // A quiz is the published questions of a published chapter.
    db.question.groupBy({ by: ["chapterId"], where: quizQuestions({ ...onActive, status: "published", chapter: { status: "published" } }), _count: { _all: true } }),
  ]);
  const counts = { questions: byCertification(questions), exercises: byCertification(exercises), caseStudies: byCertification(caseStudies), chapters: byCertification(chapters) };
  const certifications: LandingCertification[] = rows.map(({ blueprints, ...c }) => {
    const bp = blueprints[0];
    return {
      ...c,
      exam: bp ? { durationMin: bp.durationMin, minQuestions: bp.minQuestions, maxQuestions: bp.maxQuestions, passScore: bp.passScore, maxScore: bp.maxScore, domains: bp._count.domains } : null,
      chapters: counts.chapters.get(c.id) ?? 0,
      questions: counts.questions.get(c.id) ?? 0,
    };
  });
  const sum = (map: Map<string, number>, of: readonly LandingCertification[]) => of.reduce((n, c) => n + (map.get(c.id) ?? 0), 0);
  const vendors = groupByVendor(certifications).map((g) => ({
    vendor: g.vendor,
    certifications: g.certifications,
    questions: sum(counts.questions, g.certifications),
    exercises: sum(counts.exercises, g.certifications),
    caseStudies: sum(counts.caseStudies, g.certifications),
    chapters: sum(counts.chapters, g.certifications),
  }));
  return {
    certifications,
    vendors,
    totals: {
      questions: sum(counts.questions, certifications),
      exercises: sum(counts.exercises, certifications),
      caseStudies: sum(counts.caseStudies, certifications),
      chapters: sum(counts.chapters, certifications),
      quizzes: quizChapters.filter((q) => q.chapterId !== null).length,
    },
  };
}
