/**
 * The public page of a certification (/en/certifications/az-104): what search
 * engines and visitors learn about it before signing up, read in the database
 * at request time. Only an active certification has a page, in every language
 * of the site: the page of an exam offered in English only says so in
 * French, its domain and chapter titles translated (lib/certification-data).
 * Only what a candidate can really use is counted (published chapters, the
 * statuses an exam draws from).
 */
import type { PrismaClient } from "@prisma/client";
import { QuestionType } from "@prisma/client";
import { examStatuses } from "@/lib/exam/bank-query";
import { examBank } from "@/lib/questions/usage";
import { structureSchema } from "@/lib/content/schema";
import { isLocale, locales, pick, type ContentText, type Locale } from "@/lib/i18n/config";
import { pageTitle } from "@/lib/certification-data";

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
  const questions = await db.question.count({ where: examBank({ certificationId: row.id, status: { in: examStatuses() } }) });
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
  };
}

/** The active certifications and the languages of their pages (all of the site's), for the sitemap. */
export async function certificationPages(db: PrismaClient): Promise<{ code: string; languages: Locale[] }[]> {
  const rows = await db.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { code: true, languages: true } });
  return rows.filter((r) => pageLanguages(r.languages).length > 0).map((r) => ({ code: r.code, languages: [...locales] }));
}
