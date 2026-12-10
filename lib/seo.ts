import type { Metadata } from "next";
import { cache } from "react";
import { prisma } from "@/lib/db";
import { logError } from "@/lib/log";
import { locales, type Locale } from "@/lib/i18n/config";
import { SHARE_IMAGE } from "@/lib/share-image";
import { OG_LOCALE, PUBLIC_PATHS, languageAlternates, localizedPath, type PublicPath } from "@/lib/i18n/routing";

export const SITE_NAME = "Certidrill";

/** The public address of the site (AUTH_URL, as for the links in e-mails), or null when not configured. */
export function siteUrl(base = process.env.AUTH_URL): URL | null {
  if (!base) return null;
  try {
    return new URL(base);
  } catch {
    return null;
  }
}

/** Beyond this many active certifications, titles name their vendors rather than every code. */
export const MAX_TITLE_CODES = 3;

/**
 * The value of {codes} in the seo messages: "AZ-104" (or "AZ-104 · AZ-305"),
 * "none" without an active certification, "many" beyond MAX_TITLE_CODES (a
 * title listing them all would be cut by search engines; each has its own page).
 */
export function titleCodes(codes: readonly string[]): string {
  if (codes.length === 0) return "none";
  return codes.length > MAX_TITLE_CODES ? "many" : codes.map((c) => c.toUpperCase()).join(" · ");
}

/** titleCodes of the active certifications. */
export const activeCodes = cache(async (): Promise<string> => {
  const rows = await prisma.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { code: true } });
  return titleCodes(rows.map((c) => c.code));
});

/**
 * Metadata of a public page: its canonical address, the hreflang links to the
 * same page in every language, and the Open Graph and X (Twitter) cards. The
 * image is named here, its text in the page's language: an openGraph object
 * set by a page replaces the one that app/opengraph-image.tsx adds at the root.
 */
export function publicPageMetadata({ locale, path, title, description, imageAlt, languages = locales, article }: {
  locale: Locale;
  path: PublicPath;
  /** Completed by the root layout's template (" · Certidrill"), unless absolute. */
  title: string | { absolute: string };
  description: string;
  imageAlt: string;
  /** The languages the page exists in (a blog post may have only some). */
  languages?: readonly Locale[];
  /** A blog post: an Open Graph article, with its dates. */
  article?: { publishedAt: Date; updatedAt: Date };
}): Metadata {
  const url = localizedPath(locale, path);
  const image = { ...SHARE_IMAGE, alt: imageAlt };
  const shareTitle = typeof title === "string" ? title : title.absolute;
  const common = {
    siteName: SITE_NAME,
    url,
    title: shareTitle,
    description,
    locale: OG_LOCALE[locale],
    alternateLocale: locales.filter((l) => l !== locale && languages.includes(l)).map((l) => OG_LOCALE[l]),
    images: [image],
  };
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path, languages) },
    openGraph: article
      ? { ...common, type: "article", publishedTime: article.publishedAt.toISOString(), modifiedTime: article.updatedAt.toISOString() }
      : { ...common, type: "website" },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}

/**
 * When the public pages last changed: their text comes with a new version of
 * the site (CERTIDRILL_BUILT_AT, set by next.config.ts), their prices with a
 * new plan (a price is never edited: a new tariff is a new plan), their
 * catalogue with a new blueprint of an active certification (of any vendor).
 * The latest, or undefined when none is known. Without the database, the build
 * date alone: the sitemap still answers.
 */
export async function publicPagesModifiedAt(builtAt = process.env.CERTIDRILL_BUILT_AT): Promise<Date | undefined> {
  const built = builtAt ? new Date(builtAt) : null;
  let newestPlan: Date | null = null;
  let newestExam: Date | null = null;
  try {
    // A new plan (prices), or a new exam blueprint of a certification on offer (whatever its vendor: codes, format, documentation named).
    [newestPlan, newestExam] = await Promise.all([
      prisma.plan.aggregate({ _max: { createdAt: true } }).then((r) => r._max.createdAt),
      prisma.blueprint.aggregate({ where: { current: true, certification: { active: true } }, _max: { createdAt: true } }).then((r) => r._max.createdAt),
    ]);
  } catch (err) {
    logError("seo.sitemap", err);
  }
  const dates = [built, newestPlan, newestExam].filter((d): d is Date => d !== null && !Number.isNaN(d.getTime()));
  return dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : undefined;
}

/** Pages kept out of search results (sign-in, the application, the admin): not indexed, links not followed. */
export const NO_INDEX: Metadata = { robots: { index: false, follow: false } };

/** Every public page in every language, for the sitemap. */
export function publicPages(): { path: PublicPath; locale: Locale; url: string }[] {
  return PUBLIC_PATHS.flatMap((path) => locales.map((locale) => ({ path, locale, url: localizedPath(locale, path) })));
}

/** A JSON-LD script body: `<` escaped so that no value can close the script element. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll("<", String.raw`\u003c`);
}
