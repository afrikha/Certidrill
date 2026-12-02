import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadCertification } from "@/lib/content/loader";
import { loadBank } from "@/lib/content/bank";
import { seedBank, seedReferential } from "@/lib/content/seed";
import { landingFacts } from "@/lib/landing";

/**
 * The figures of the home page, counted in the database on the real gcp-pca
 * content: only an active certification counts, and only the questions and
 * case studies an exam can draw from (published, outside the test runs that
 * include drafts); the blueprint gives the format of the exam.
 */
const db = new PrismaClient();
const CODE = "gcp-pca";

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "attempt_item","attempt_section","attempt","quiz_attempt","question_report","question","case_study","question_series","objective","domain","blueprint","course_section","course_chapter","course_module","certification" CASCADE',
  );
  const content = await loadCertification(path.resolve(__dirname, "../../content", CODE));
  await seedReferential(db, content);
  await seedBank(db, content, await loadBank(content));
}, 240_000);
afterAll(() => db.$disconnect());

describe("landingFacts", () => {
  it("counts nothing for an inactive certification", async () => {
    await db.certification.update({ where: { code: CODE }, data: { active: false } });
    const facts = await landingFacts(db);
    expect(facts.certifications).toEqual([]);
    expect(facts.vendors).toEqual([]);
    expect(facts.totals).toEqual({ questions: 0, exercises: 0, caseStudies: 0, chapters: 0, quizzes: 0 });
  });

  it("counts the published exam questions and case studies of an active certification, with its exam format", async () => {
    await db.certification.update({ where: { code: CODE }, data: { active: true } });
    await db.question.updateMany({ data: { status: "published" } });
    await db.caseStudy.updateMany({ data: { status: "published" } });
    // One question back to draft: no longer counted.
    const draft = await db.question.findFirstOrThrow({ where: { usage: "exam" } });
    await db.question.update({ where: { id: draft.id }, data: { status: "draft" } });
    const expected = await db.question.count({ where: { usage: "exam", status: "published", certification: { code: CODE } } });
    const caseStudies = await db.caseStudy.count({ where: { status: "published", certification: { code: CODE } } });
    expect(caseStudies).toBeGreaterThan(0);

    const facts = await landingFacts(db);
    expect(facts.certifications.map((c) => c.code)).toEqual([CODE]);
    expect(facts.totals.questions).toBe(expected);
    expect(facts.totals.caseStudies).toBe(caseStudies);
    expect(facts.totals.exercises).toBe(0);
    expect(facts.vendors.map((v) => [v.vendor.key, v.questions, v.caseStudies])).toEqual([["google", expected, caseStudies]]);
    const blueprint = await db.blueprint.findFirstOrThrow({ where: { current: true, certification: { code: CODE } } });
    expect(facts.certifications[0]!.exam).toMatchObject({ durationMin: blueprint.durationMin, minQuestions: blueprint.minQuestions, maxQuestions: blueprint.maxQuestions });
  });
});
