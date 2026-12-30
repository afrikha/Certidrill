/**
 * Editable data about the certifications that is not exam content, kept out
 * of content/ (the exam repository):
 * - fr-titles.json: French titles of the domains, modules and chapters of an
 *   exam offered in English only, for its French public page;
 * - exam-facts.json: facts about the real exam (price, test provider,
 *   passing score, booking page, validity, renewal, prerequisites), only as
 *   an official source states them, with the date they were checked: a value
 *   missing here is not shown, never guessed;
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

/** Each with the official page it was read on and the day it was checked (the record's own date covers the other facts). */
interface Checked {
  source: string;
  lastChecked: string;
}

export interface PassingScore extends Checked {
  value: number;
  max: number;
  unit: "points" | "percent";
}

export interface Booking extends Checked {
  url: string;
}

export interface ExamFacts {
  price: { amount: number; currency: string } | null;
  deliveredBy: string | null;
  /**
   * The passing score of the real exam as the vendor publishes it: `value`
   * out of `max` points, or `value` % (unit "percent", max 100). Null when
   * the vendor does not publish it: the e-mails then compare nothing.
   */
  passingScore: PassingScore | null;
  /** The official page where the exam is booked: the one the vendor's own "Schedule exam" button opens. */
  booking: Booking | null;
  validityMonths: number | null;
  renewal: { en: string; fr: string } | null;
  prerequisites: { en: string; fr: string } | null;
  prerequisiteCertifications: string[];
  lastChecked: string | null;
  sources: string[];
}

const FACTS = examFacts as Record<string, ExamFacts>;

/** The facts known about the real exam of a certification (all null when none). */
export function examFactsOf(code: string): ExamFacts | null {
  return FACTS[code] ?? null;
}

/** The fields of ExamFacts a page or an e-mail can show, in the order of the check report. */
export const EXAM_FACT_FIELDS = ["price", "deliveredBy", "passingScore", "booking", "validityMonths", "renewal", "prerequisites"] as const;

/** How the public page of a certification describes an exam whose vendor's outline is not the one Certidrill follows word for word. */
export interface PageNotes {
  /**
   * The exam is offered in several languages while Certidrill prepares it in
   * English only: "with-french" when the vendor lists French, "other" when
   * French is not confirmed. Null: the exam is not offered in French.
   */
  moreLanguages: "with-french" | "other" | null;
  /** The domains: the vendor's titles and weights, the vendor's weights under our titles, or our own weights. */
  domains: "official" | "reworded" | "own";
  /** The questions follow Certidrill's own outline, from public sources, not the vendor's study guide. */
  ownOutline: boolean;
}

const OFFICIAL_NOTES: PageNotes = { moreLanguages: null, domains: "official", ownOutline: false };

/**
 * Languages: isaca.org (CISA, CISM) and pmi.org (PMP) list French, checked on
 * 2026-12-30; Snowflake lists other languages for COF-C03, French unconfirmed.
 */
const PAGE_NOTES: Record<string, PageNotes> = {
  cisa: { moreLanguages: "with-french", domains: "reworded", ownOutline: true },
  cism: { moreLanguages: "with-french", domains: "reworded", ownOutline: true },
  pmp: { moreLanguages: "with-french", domains: "reworded", ownOutline: true },
  "snowpro-core": { moreLanguages: "other", domains: "reworded", ownOutline: true },
  "gh-200": { ...OFFICIAL_NOTES, domains: "reworded" },
  "gh-900": { ...OFFICIAL_NOTES, domains: "reworded" },
  "psm-i": { ...OFFICIAL_NOTES, domains: "own" },
  "terraform-004": { ...OFFICIAL_NOTES, domains: "own" },
};

/** The notes of a certification's page; by default its exam follows the vendor's study guide. */
export function pageNotesOf(code: string): PageNotes {
  return PAGE_NOTES[code] ?? OFFICIAL_NOTES;
}

const RELATED: Record<string, string[]> = related.related;

/** The certifications a page links to as related, in the order of related.json. */
export function relatedCodes(code: string): string[] {
  return RELATED[code] ?? [];
}
