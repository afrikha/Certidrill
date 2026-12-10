/**
 * Editable data about the certifications that is not exam content, kept out
 * of content/ (the exam repository):
 * - fr-titles.json: French titles of the domains, modules and chapters of an
 *   exam offered in English only, for its French public page;
 * - exam-facts.json: facts about the real exam (price, test provider,
 *   validity, renewal, prerequisites), only as a source states them, with the
 *   date they were checked: a value missing here is not shown;
 * - related.json: the related certifications a page links to.
 */
import frTitles from "./fr-titles.json";
import examFacts from "./exam-facts.json";
import related from "./related.json";
import type { Locale } from "@/lib/i18n/config";

type Titles = Partial<Record<"domains" | "modules" | "chapters", Record<string, string>>>;
const FR_TITLES: Record<string, Titles> = frTitles;

/**
 * The title of a domain, module or chapter in the language of the page: the
 * one of the content when the exam is offered in that language, else, on a
 * French page, the French title of fr-titles.json (else the English one).
 */
export function pageTitle(code: string, kind: keyof Titles, key: string, locale: Locale, examLocales: readonly string[], contentTitle: string): string {
  if (locale === "en" || examLocales.includes(locale)) return contentTitle;
  return FR_TITLES[code]?.[kind]?.[key] ?? contentTitle;
}

export interface ExamFacts {
  price: { amount: number; currency: string } | null;
  deliveredBy: string | null;
  validityMonths: number | null;
  renewal: { en: string; fr: string } | null;
  prerequisites: { en: string; fr: string } | null;
  prerequisiteCertifications: string[];
  lastChecked: string | null;
  sources: string[];
}

const FACTS: Record<string, ExamFacts> = examFacts;

/** The facts known about the real exam of a certification (all null when none). */
export function examFactsOf(code: string): ExamFacts | null {
  return FACTS[code] ?? null;
}

/** The fields of ExamFacts a page can show, in the order of the check report. */
export const EXAM_FACT_FIELDS = ["price", "deliveredBy", "validityMonths", "renewal", "prerequisites"] as const;

const RELATED: Record<string, string[]> = related.related;

/** The certifications a page links to as related, in the order of related.json. */
export function relatedCodes(code: string): string[] {
  return RELATED[code] ?? [];
}
