/**
 * The public page of a certification (/en/certifications/az-104): what search
 * engines and visitors learn about it before signing up, read in the database
 * at request time. Only an active certification has a page, in every language
 * of the site: the page of an exam offered in English only says so in
 * French, its domain and chapter titles translated (lib/certification-data).
 * Only what a candidate can really use is counted (published chapters, the
 * statuses an exam draws from).
 */
import { Prisma, type PrismaClient } from "@prisma/client";
import { QuestionType } from "@prisma/client";
import { examStatuses } from "@/lib/exam/bank-query";
import { examBank } from "@/lib/questions/usage";
import { structureSchema } from "@/lib/content/schema";
import { isLocale, locales, pick, type ContentText, type Locale } from "@/lib/i18n/config";
import { examFactsOf, pageTitle, relatedCodes } from "@/lib/certification-data";
import { publishedPosts } from "@/lib/blog";

/** The formats an exam can draw (QuestionType) and the case studies, in the order the page lists them. */
export const EXAM_FORMATS = [...Object.values(QuestionType), "case_study"] as const;
export type ExamFormat = (typeof EXAM_FORMATS)[number];

export interface CertificationPageData {
  id: string;
  code: string;
  title: string;
  vendor: string;
  /** The languages its exam (questions, course) is offered in, among the site's. */
  examLanguages: Locale[];
  /** The languages of the page: every language of the site. */
  languages: Locale[];
  format: string;
  exam: {
    version: string;
    durationMin: number;
    minQuestions: number;
    maxQuestions: number;
    passScore: number;
    maxScore: number;
    /** The formats its exams draw, in EXAM_FORMATS order. */
    formats: ExamFormat[];
    domains: { code: string; title: string; weightMin: number; weightMax: number }[];
  } | null;
  /** The published chapters of its course, by module. */
  course: { module: string; chapters: { code: string; title: string; minutes: number; free: boolean }[] }[];
  /** Exam questions an exam can draw. */
  questions: number;
  /** 3 or 4 active certifications to link to (related.json first, then the same vendor). */
  related: { code: string; title: string }[];
  /** The certifications recommended beforehand (exam-facts.json) that have a page. */
  prerequisites: { code: string; title: string }[];
  /** The latest blog posts about it, in the language of the page. */
  articles: { slug: string; title: string; description: string }[];
}

/** At least this many related certifications when the vendor has them, at most RELATED_MAX. */
export const RELATED_MIN = 3;
export const RELATED_MAX = 4;
const ARTICLES_MAX = 4;

/**
 * The related certifications of a page: those of related.json that are
 * active, in its order, completed with other active certifications of the
 * same vendor (by code) up to RELATED_MIN; RELATED_MAX at most.
 */
export function pickRelated(code: string, vendor: string, active: readonly { code: string; title: string; vendor: string }[], wanted: readonly string[] = relatedCodes(code)) {
  const byCode = new Map(active.map((c) => [c.code, c]));
  const picked = wanted.map((c) => byCode.get(c)).filter((c): c is (typeof active)[number] => !!c && c.code !== code);
  for (const c of active) {
    if (picked.length >= RELATED_MIN) break;
    if (c.vendor === vendor && c.code !== code && !picked.includes(c)) picked.push(c);
  }
  return picked.slice(0, RELATED_MAX).map(({ code: c, title }) => ({ code: c, title }));
}

/** A Json field { en, fr } (or a plain string) in a language. */
function localized(value: unknown, locale: Locale): string {
  if (typeof value === "string") return value;
  return value && typeof value === "object" ? pick(value as ContentText, locale) : "";
}

/** Whether a section of blueprint.structure can appear in an exam (its count can be above 0). */
function hasSection(structure: unknown, section: "caseStudies" | "series"): boolean {
  const parsed = structureSchema.shape[section].safeParse((structure as Record<string, unknown> | null)?.[section]);
  return parsed.success && parsed.data.count.max > 0;
}

/** The formats an exam of this blueprint draws: the types of typeMix that can appear, the series and case studies of its structure. */
export function examFormats(typeMix: unknown, structure: unknown): ExamFormat[] {
  const mix = (typeMix && typeof typeMix === "object" ? typeMix : {}) as Record<string, { max?: unknown } | undefined>;
  const drawn = new Set<string>(Object.entries(mix).filter(([, share]) => typeof share?.max === "number" && share.max > 0).map(([type]) => type));
  if (hasSection(structure, "series")) drawn.add("series_yesno");
  if (hasSection(structure, "caseStudies")) drawn.add("case_study");
  return EXAM_FORMATS.filter((f) => drawn.has(f));
}

/** The languages of the page of a certification: those of its exam that the site has. */
export function pageLanguages(languages: readonly string[]): Locale[] {
  return languages.filter(isLocale);
}

/** The page of an active certification, its texts in `locale`; null for an unknown or inactive one, or one offered in no language of the site. */
export async function certificationPage(db: PrismaClient, code: string, locale: Locale): Promise<CertificationPageData | null> {
  const row = await db.certification.findUnique({
    where: { code },
    select: {
      id: true, code: true, title: true, vendor: true, languages: true, format: true, active: true,
      blueprints: {
        where: { current: true },
        take: 1,
        select: {
          version: true, durationMin: true, minQuestions: true, maxQuestions: true, passScore: true, maxScore: true, typeMix: true, structure: true,
          domains: { orderBy: { order: "asc" }, select: { code: true, title: true, weightMin: true, weightMax: true } },
        },
      },
      courseModules: {
        orderBy: { order: "asc" },
        select: { code: true, title: true, chapters: { where: { status: "published" }, orderBy: { order: "asc" }, select: { code: true, title: true, minutes: true, free: true } } },
      },
    },
  });
  if (!row?.active) return null;
  const languages = pageLanguages(row.languages);
  // No language of the site: no page (it would redirect to itself).
  if (languages.length === 0) return null;
  // The texts of a certification offered in English only are in English, but the page's titles are translated.
  const textLocale: Locale = languages.includes(locale) ? locale : "en";
  const title = (kind: "domains" | "modules" | "chapters", key: string, value: unknown) => pageTitle(row.code, kind, key, locale, languages, localized(value, textLocale));
  const [questions, active, posts] = await Promise.all([
    db.question.count({ where: examBank({ certificationId: row.id, status: { in: examStatuses() } }) }),
    db.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { code: true, title: true, vendor: true } }),
    publishedPosts(db, locale, { certification: row.code }),
  ]);
  const bp = row.blueprints[0];
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    vendor: row.vendor,
    examLanguages: languages,
    languages: [...locales],
    format: row.format,
    exam: bp
      ? {
          version: bp.version,
          durationMin: bp.durationMin,
          minQuestions: bp.minQuestions,
          maxQuestions: bp.maxQuestions,
          passScore: bp.passScore,
          maxScore: bp.maxScore,
          formats: examFormats(bp.typeMix, bp.structure),
          domains: bp.domains.map((d) => ({ code: d.code, title: title("domains", d.code, d.title), weightMin: d.weightMin, weightMax: d.weightMax })),
        }
      : null,
    course: row.courseModules
      .filter((m) => m.chapters.length > 0)
      .map((m) => ({ module: title("modules", m.code, m.title), chapters: m.chapters.map((c) => ({ code: c.code, title: title("chapters", c.code, c.title), minutes: c.minutes, free: c.free })) })),
    questions,
    related: pickRelated(row.code, row.vendor, active),
    prerequisites: (examFactsOf(row.code)?.prerequisiteCertifications ?? []).flatMap((c) => active.filter((a) => a.code === c && c !== row.code).map(({ code: k, title: n }) => ({ code: k, title: n }))),
    articles: posts.posts.slice(0, ARTICLES_MAX).map((p) => ({ slug: p.slug, title: p.title, description: p.description })),
  };
}

/**
 * The last change of the content of each active certification: its current
 * blueprint, its published chapters and their sections (contentUpdatedAt,
 * moved by the seed only when the text changes). Questions are left out: the
 * seed rewrites them all at each deployment, so their updatedAt says nothing.
 */
async function contentModifiedAt(db: PrismaClient): Promise<Map<string, Date>> {
  const rows = await db.$queryRaw<{ code: string; at: Date | null }[]>(Prisma.sql`
    SELECT c.code, GREATEST(
      (SELECT max(b."createdAt") FROM blueprint b WHERE b."certificationId" = c.id AND b.current),
      (SELECT max(ch."contentUpdatedAt") FROM course_chapter ch WHERE ch."certificationId" = c.id AND ch.status = 'published'),
      (SELECT max(s."contentUpdatedAt") FROM course_section s JOIN course_chapter ch ON ch.id = s."chapterId" WHERE ch."certificationId" = c.id AND ch.status = 'published')
    ) AS at
    FROM certification c WHERE c.active`);
  return new Map(rows.filter((r) => r.at).map((r) => [r.code, r.at!]));
}

/** The active certifications, the languages of their pages (all of the site's) and their last change, for the sitemap. */
export async function certificationPages(db: PrismaClient): Promise<{ code: string; languages: Locale[]; lastModified: Date | null }[]> {
  const [rows, modified] = await Promise.all([
    db.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { code: true, languages: true } }),
    contentModifiedAt(db),
  ]);
  return rows.filter((r) => pageLanguages(r.languages).length > 0).map((r) => ({ code: r.code, languages: [...locales], lastModified: modified.get(r.code) ?? null }));
}
