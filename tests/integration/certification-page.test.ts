import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadCertification } from "@/lib/content/loader";
import { loadBank } from "@/lib/content/bank";
import { loadCourse } from "@/lib/content/course";
import { seedBank, seedCourse, seedReferential } from "@/lib/content/seed";
import { certificationPage, certificationPages } from "@/lib/certification-page";
import { publishSampleBank } from "./sample-bank";

/**
 * The public page of a certification, read in the database on the real
 * az-104 content (English and French) and kcna (English only, scored in
 * percent): only an active certification has one, in the languages of its
 * exam; only published chapters and the questions an exam draws are counted.
 */
const db = new PrismaClient();
let sample = 0;

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "course_progress","course_section","course_chapter","course_module","attempt_item","attempt_section","attempt","quiz_attempt","question_report","question","case_study","question_series","objective","domain","blueprint","certification" CASCADE',
  );
  const az104 = await loadCertification(path.resolve(__dirname, "../../content/az-104"));
  await seedReferential(db, az104);
  await seedBank(db, az104, await loadBank(az104));
  sample = await publishSampleBank(db);
  await seedCourse(db, az104, await loadCourse(az104));
  await seedReferential(db, await loadCertification(path.resolve(__dirname, "../../content/kcna")));
  await db.certification.updateMany({ data: { active: true } });
}, 240_000);
afterAll(() => db.$disconnect());

describe("certificationPage", () => {
  it("reads the exam, its domains and weights in the page's language", async () => {
    const page = await certificationPage(db, "az-104", "fr");
    expect(page).toMatchObject({ code: "az-104", title: "Microsoft Azure Administrator", vendor: "Microsoft", examLanguages: ["en", "fr"], languages: ["en", "fr"] });
    expect(page!.exam).toMatchObject({ durationMin: 100, minQuestions: 45, maxQuestions: 58, passScore: 700, maxScore: 1000 });
    expect(page!.exam!.formats).toEqual(["single", "multi", "yesno_statements", "dropdown", "dragdrop", "ordering", "hotarea", "series_yesno", "case_study"]);
    expect(page!.exam!.domains[0]).toEqual({ code: "identities", title: "Gérer les identités et la gouvernance Azure", weightMin: 0.2, weightMax: 0.25 });
    expect((await certificationPage(db, "az-104", "en"))!.exam!.domains[0]!.title).toBe("Manage Azure identities and governance");
    // The questions an exam can draw: the published sample bank, not the drafts.
    expect(page!.questions).toBe(sample);
  });

  it("lists only the published chapters, by module", async () => {
    expect((await certificationPage(db, "az-104", "en"))!.course).toEqual([]);
    const chapter = await db.courseChapter.findFirstOrThrow({ where: { certification: { code: "az-104" } }, orderBy: { order: "asc" } });
    await db.courseChapter.update({ where: { id: chapter.id }, data: { status: "published" } });
    const { course } = (await certificationPage(db, "az-104", "en"))!;
    expect(course).toHaveLength(1);
    expect(course[0]!.chapters).toEqual([{ code: chapter.code, title: (chapter.title as { en: string }).en, minutes: chapter.minutes, free: chapter.free }]);
  });

  it("gives an exam offered in English only a French page too, its titles translated (lib/certification-data)", async () => {
    const page = await certificationPage(db, "kcna", "fr");
    expect(page!.examLanguages).toEqual(["en"]);
    expect(page!.languages).toEqual(["en", "fr"]);
    expect(page!.exam).toMatchObject({ passScore: 75, maxScore: 100 });
    expect(page!.exam!.domains.map((d) => d.title)).toContain("Fondamentaux de Kubernetes");
    expect(page!.questions).toBe(0);
    // In English, the titles of its content.
    const en = await certificationPage(db, "kcna", "en");
    expect(en!.exam!.domains.map((d) => d.title)).not.toContain("Fondamentaux de Kubernetes");
    expect(en!.exam!.domains.every((d) => /^[A-Z][a-z]/.test(d.title))).toBe(true);
  });

  it("has no page for an unknown or inactive certification", async () => {
    expect(await certificationPage(db, "nope", "en")).toBeNull();
    await db.certification.update({ where: { code: "kcna" }, data: { active: false } });
    try {
      expect(await certificationPage(db, "kcna", "en")).toBeNull();
      expect(await certificationPages(db)).toEqual([{ code: "az-104", languages: ["en", "fr"] }]);
    } finally {
      await db.certification.update({ where: { code: "kcna" }, data: { active: true } });
    }
    expect(await certificationPages(db)).toEqual([{ code: "az-104", languages: ["en", "fr"] }, { code: "kcna", languages: ["en", "fr"] }]);
  });

  it("has no page for a certification offered in no language of the site", async () => {
    await db.certification.update({ where: { code: "kcna" }, data: { languages: ["de"] } });
    try {
      expect(await certificationPage(db, "kcna", "en")).toBeNull();
      expect((await certificationPages(db)).map((p) => p.code)).toEqual(["az-104"]);
    } finally {
      await db.certification.update({ where: { code: "kcna" }, data: { languages: ["en"] } });
    }
  });
});
