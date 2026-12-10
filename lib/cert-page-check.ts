/**
 * The quality check of a public certification page (spec A7), on its HTML as
 * served: status, a single H1, the title and meta description, the sample
 * questions with their correction in the initial HTML, valid structured data,
 * hreflang links and links to other certification pages. Used by
 * tools/check-cert-pages.ts, which also checks that the hreflang links are
 * reciprocal (it needs every page for that) and writes the report.
 */
import { checkStructuredData } from "@/lib/structured-data-check";
import { TITLE_MAX, DESCRIPTION_MAX, DESCRIPTION_MIN } from "@/lib/certification-meta";
import { SAMPLE_COUNT, SAMPLE_FALLBACK } from "@/lib/public-samples";

/** At least this many links to other certification pages (related, prerequisites). */
export const MIN_CERTIFICATION_LINKS = 3;
const CERT_PATH = /^\/(en|fr)\/certifications\/([a-z0-9-]+)\/?$/;

export interface PageCheck {
  path: string;
  code: string;
  locale: string;
  status: number;
  title: string;
  description: string;
  samples: number;
  corrections: number;
  certificationLinks: string[];
  /** hreflang → path, as the page declares them. */
  alternates: Record<string, string>;
  /** Blocking problems: the page fails the check. */
  errors: string[];
  /** To look at, without failing the page (a description outside 140–160 characters). */
  warnings: string[];
}

/** The path of an address, relative or absolute ("https://certidrill.com/fr/x" → "/fr/x"). */
export function pathOf(href: string): string {
  try {
    return new URL(href, "https://x").pathname;
  } catch {
    return href;
  }
}

/** Checks one page; `doc` is its parsed HTML (null when it did not answer 200). */
export function checkCertificationPage(path: string, status: number, doc: Document | null): PageCheck {
  const [, locale = "", code = ""] = CERT_PATH.exec(path) ?? [];
  const result: PageCheck = { path, code, locale, status, title: "", description: "", samples: 0, corrections: 0, certificationLinks: [], alternates: {}, errors: [], warnings: [] };
  if (status !== 200 || !doc) {
    result.errors.push(`status ${status}`);
    return result;
  }
  const { errors, warnings } = result;

  const h1 = doc.querySelectorAll("h1").length;
  if (h1 !== 1) errors.push(`${h1} H1`);

  result.title = doc.querySelector("head title")?.textContent?.trim() ?? "";
  if (!result.title) errors.push("no title");
  else if (result.title.length > TITLE_MAX) errors.push(`title of ${result.title.length} characters (> ${TITLE_MAX})`);

  result.description = doc.querySelector('head meta[name="description"]')?.getAttribute("content")?.trim() ?? "";
  if (!result.description) errors.push("no meta description");
  else if (result.description.length < DESCRIPTION_MIN || result.description.length > DESCRIPTION_MAX) warnings.push(`meta description of ${result.description.length} characters (${DESCRIPTION_MIN}–${DESCRIPTION_MAX})`);

  result.samples = doc.querySelectorAll('[data-testid="public-sample"]').length;
  result.corrections = [...doc.querySelectorAll('[data-testid="public-sample-correction"]')].filter((c) => (c.textContent ?? "").trim().length > 0).length;
  if (result.samples !== SAMPLE_COUNT && result.samples !== SAMPLE_FALLBACK) errors.push(`${result.samples} sample questions (${SAMPLE_COUNT}, or ${SAMPLE_FALLBACK} when reduced)`);
  else if (result.samples === SAMPLE_FALLBACK) warnings.push(`${SAMPLE_FALLBACK} sample questions (reduced)`);
  if (result.corrections !== result.samples) errors.push(`${result.corrections} corrections in the HTML for ${result.samples} sample questions`);

  const scripts = [...doc.querySelectorAll('script[type="application/ld+json"]')];
  if (scripts.length === 0) errors.push("no JSON-LD");
  // A Course only for a page that shows its course (published chapters).
  const expected = doc.querySelector('[data-testid="certification-course"]') ? ["BreadcrumbList", "FAQPage", "Course"] : ["BreadcrumbList", "FAQPage"];
  for (const script of scripts) {
    try {
      for (const p of checkStructuredData(JSON.parse(script.textContent ?? ""), expected)) errors.push(`JSON-LD: ${p}`);
    } catch {
      errors.push("JSON-LD: not valid JSON");
    }
  }

  for (const link of doc.querySelectorAll('head link[rel="alternate"][hreflang]')) {
    result.alternates[link.getAttribute("hreflang") ?? ""] = pathOf(link.getAttribute("href") ?? "");
  }
  for (const lang of ["en", "fr", "x-default"]) if (!result.alternates[lang]) errors.push(`no hreflang ${lang}`);
  if (result.alternates[locale] && result.alternates[locale] !== path) errors.push(`hreflang ${locale} is ${result.alternates[locale]}, not the page itself`);

  const linked = new Set<string>();
  for (const a of doc.querySelectorAll("main a[href], article a[href]")) {
    const m = CERT_PATH.exec(pathOf(a.getAttribute("href") ?? ""));
    if (m && m[2] !== code) linked.add(m[2]!);
  }
  result.certificationLinks = [...linked].sort((a, b) => a.localeCompare(b));
  if (linked.size < MIN_CERTIFICATION_LINKS) errors.push(`${linked.size} links to other certification pages (at least ${MIN_CERTIFICATION_LINKS})`);
  return result;
}

/** Adds to each page the hreflang links that the page they point to does not return. */
export function checkReciprocity(pages: readonly PageCheck[]): void {
  const byPath = new Map(pages.map((p) => [p.path, p]));
  for (const page of pages) {
    for (const [lang, target] of Object.entries(page.alternates)) {
      if (lang === "x-default" || target === page.path) continue;
      const other = byPath.get(target);
      if (!other) page.errors.push(`hreflang ${lang} → ${target}, not checked (not in the sitemap)`);
      else if (other.status === 200 && other.alternates[page.locale] !== page.path) page.errors.push(`hreflang ${lang} → ${target}, which does not link back`);
    }
  }
}
