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
    'TRUNCATE "course_progress","course_section","course_chapter","course_module","attempt_item","attempt_section","attempt","quiz_attempt","question_report","question","case_study","question_series","objective","domain","blueprint","certification","blog_post" CASCADE',
  );
  const az104 = await loadCertification(path.resolve(__dirname, "../../content/az-104"));
  await seedReferential(db, az104);
  await seedBank(db, az104, await loadBank(az104));
  sample = await publishSampleBank(db);
  await seedCourse(db, az104, await loadCourse(az104));
  await seedReferential(db, await loadCertification(path.resolve(__dirname, "../../content/kcna")));
  await seedReferential(db, await loadCertification(path.resolve(__dirname, "../../content/az-305")));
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
      expect((await certificationPages(db)).map((p) => p.code)).toEqual(["az-104", "az-305"]);
    } finally {
      await db.certification.update({ where: { code: "kcna" }, data: { active: true } });
    }
    expect((await certificationPages(db)).map(({ code, languages }) => ({ code, languages }))).toEqual([{ code: "az-104", languages: ["en", "fr"] }, { code: "az-305", languages: ["en", "fr"] }, { code: "kcna", languages: ["en", "fr"] }]);
  });

  it("has no page for a certification offered in no language of the site", async () => {
    await db.certification.update({ where: { code: "kcna" }, data: { languages: ["de"] } });
    try {
      expect(await certificationPage(db, "kcna", "en")).toBeNull();
      expect((await certificationPages(db)).map((p) => p.code)).toEqual(["az-104", "az-305"]);
    } finally {
      await db.certification.update({ where: { code: "kcna" }, data: { languages: ["en"] } });
    }
  });

  it("links to the related certifications that are active, and to the prerequisites that have a page", async () => {
    // related.json: az-900, az-305, az-700, az-400; only az-305 is active here, and the vendor has no other.
    expect((await certificationPage(db, "az-104", "en"))!.related).toEqual([{ code: "az-305", title: "Designing Microsoft Azure Infrastructure Solutions" }]);
    const az305 = (await certificationPage(db, "az-305", "fr"))!;
    expect(az305.related.map((r) => r.code)).toEqual(["az-104"]);
    expect(az305.prerequisites).toEqual([{ code: "az-104", title: "Microsoft Azure Administrator" }]);
    // Another vendor's certification is never added.
    expect((await certificationPage(db, "kcna", "en"))!.related).toEqual([]);
    await db.certification.update({ where: { code: "az-104" }, data: { active: false } });
    try {
      expect((await certificationPage(db, "az-305", "en"))!.prerequisites).toEqual([]);
    } finally {
      await db.certification.update({ where: { code: "az-104" }, data: { active: true } });
    }
  });

  it("lists the published posts about it in the language of the page, newest first", async () => {
    const post = (slug: string, days: number, extra: object = {}) => ({
      slug,
      title: { en: `Post ${slug}` },
      description: { en: `About ${slug}` },
      body: { en: "Text" },
      languages: ["en"],
      status: "published" as const,
      publishedAt: new Date(Date.now() - days * 86_400_000),
      certifications: ["az-104"],
      ...extra,
    });
    await db.blogPost.createMany({
      data: [
        post("older", 3),
        post("newer", 1),
        post("other-cert", 1, { certifications: ["kcna"] }),
        post("draft", 1, { status: "draft" }),
        post("future", -2),
      ],
    });
    const en = (await certificationPage(db, "az-104", "en"))!;
    expect(en.articles).toEqual([
      { slug: "newer", title: "Post newer", description: "About newer" },
      { slug: "older", title: "Post older", description: "About older" },
    ]);
    expect((await certificationPage(db, "az-104", "fr"))!.articles).toEqual([]);
  });

  it("dates each page with the last change of its content: blueprint, published chapters and sections", async () => {
    const at = async (code: string) => (await certificationPages(db)).find((p) => p.code === code)!.lastModified;
    const blueprint = await db.blueprint.findFirstOrThrow({ where: { certification: { code: "kcna" }, current: true } });
    expect(await at("kcna")).toEqual(blueprint.createdAt);
    const chapter = await db.courseChapter.findFirstOrThrow({ where: { certification: { code: "az-104" }, status: "published" } });
    const later = new Date(Date.now() + 60_000);
    await db.courseChapter.update({ where: { id: chapter.id }, data: { contentUpdatedAt: later } });
    expect(await at("az-104")).toEqual(later);
    const section = await db.courseSection.findFirstOrThrow({ where: { chapterId: chapter.id } });
    const latest = new Date(Date.now() + 120_000);
    await db.courseSection.update({ where: { id: section.id }, data: { contentUpdatedAt: latest } });
    expect(await at("az-104")).toEqual(latest);
    // A draft chapter does not count.
    await db.courseChapter.update({ where: { id: chapter.id }, data: { status: "draft" } });
    expect(await at("az-104")).toEqual((await db.blueprint.findFirstOrThrow({ where: { certification: { code: "az-104" }, current: true } })).createdAt);
  });
});
