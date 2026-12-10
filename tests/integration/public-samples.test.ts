import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadCertification } from "@/lib/content/loader";
import { loadBank } from "@/lib/content/bank";
import { seedBank, seedReferential } from "@/lib/content/seed";
import { loadAssemblyBank } from "@/lib/exam/bank-query";
import { selectPublicSamples } from "@/lib/public-samples";
import { publicSamples } from "@/lib/public-samples-view";
import { publishSampleBank } from "./sample-bank";

/**
 * The sample questions of the public pages on the real az-104 bank, all of it
 * published: five standalone questions over three domains or more, never
 * drawn in an exam, chosen once (the same on every run), replaced when one can
 * no longer appear, and never at the cost of complete exams.
 */
const db = new PrismaClient();
let certificationId = "";

async function publishAll() {
  await db.question.updateMany({ data: { status: "published" } });
  await db.caseStudy.updateMany({ data: { status: "published" } });
  await db.questionSeries.updateMany({ data: { status: "published" } });
}

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "attempt_item","attempt_section","attempt","quiz_attempt","question_report","question","case_study","question_series","objective","domain","blueprint","certification" CASCADE',
  );
  const az104 = await loadCertification(path.resolve(__dirname, "../../content/az-104"));
  await seedReferential(db, az104);
  await seedBank(db, az104, await loadBank(az104));
  await db.certification.updateMany({ data: { active: true } });
  certificationId = (await db.certification.findUniqueOrThrow({ where: { code: "az-104" } })).id;
  await publishAll();
}, 240_000);
afterAll(() => db.$disconnect());

describe("public sample questions", () => {
  it("chooses five standalone questions over three domains or more and two types or more, then keeps them", async () => {
    const first = await selectPublicSamples(db, "az-104");
    expect(first).toMatchObject({ outcome: "selected", reduced: false, bankOk: true });
    expect(first.samples).toHaveLength(5);
    expect(new Set(first.samples.map((s) => s.domain)).size).toBeGreaterThanOrEqual(3);
    expect(new Set(first.samples.map((s) => s.type)).size).toBeGreaterThanOrEqual(2);
    const rows = await db.question.findMany({ where: { publicSample: true }, orderBy: { publicSampleOrder: "asc" } });
    expect(rows.map((q) => [q.id, q.publicSampleOrder])).toEqual(first.samples.map((s) => [s.id, s.order]));
    expect(rows.every((q) => !q.caseStudyId && !q.seriesId)).toBe(true);

    expect(await selectPublicSamples(db, "az-104")).toMatchObject({ outcome: "kept", samples: first.samples });
    // Chosen again on request: the same choice, the order being stable.
    expect(await selectPublicSamples(db, "az-104", { force: true })).toMatchObject({ outcome: "kept", samples: first.samples });
  });

  it("never draws a sample in an exam", async () => {
    const bank = await loadAssemblyBank(db, certificationId);
    const drawable = new Set(bank.questions.map((q) => q.id));
    const samples = await db.question.findMany({ where: { publicSample: true }, select: { id: true } });
    expect(samples).toHaveLength(5);
    expect(samples.some((q) => drawable.has(q.id))).toBe(false);
  });

  it("shows the samples with their correction in the page's language, and hides one that can no longer appear", async () => {
    const fr = await publicSamples(db, { id: certificationId, languages: ["en", "fr"] }, "fr");
    expect(fr).toHaveLength(5);
    expect(fr[0]).toMatchObject({ order: 1, locale: "fr" });
    expect(fr[0]!.question.stemHtml.length).toBeGreaterThan(20);
    expect(fr[0]!.correction.explanationHtml.length).toBeGreaterThan(20);
    expect(fr[0]!.correction.correctAnswer.length).toBeGreaterThan(0);
    // An exam offered in English only: the question in English under a French page.
    expect((await publicSamples(db, { id: certificationId, languages: ["en"] }, "fr"))[0]!.locale).toBe("en");

    const reported = fr[2]!.id;
    await db.question.update({ where: { id: reported }, data: { status: "needs_review" } });
    expect((await publicSamples(db, { id: certificationId, languages: ["en", "fr"] }, "en")).map((s) => s.id)).not.toContain(reported);
    // The next run replaces it and keeps the four others.
    const again = await selectPublicSamples(db, "az-104");
    expect(again.outcome).toBe("selected");
    expect(again.samples.map((s) => s.id)).not.toContain(reported);
    expect(again.samples.map((s) => s.id)).toEqual(expect.arrayContaining(fr.filter((s) => s.id !== reported).map((s) => s.id)));
    expect(await db.question.count({ where: { publicSample: true } })).toBe(5);
  });

  it("takes nothing from a bank already short of complete exams", async () => {
    await publishSampleBank(db);
    const short = await selectPublicSamples(db, "az-104", { force: true });
    expect(short).toMatchObject({ outcome: "none", samples: [], bankOk: false });
    expect(await db.question.count({ where: { publicSample: true } })).toBe(0);
    await publishAll();
  });
});
