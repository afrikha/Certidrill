import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * The public pages that search engines index, each served under one prefix per
 * language: /en, /fr, /en/pricing, /fr/pricing. The proxy (proxy.ts) rewrites
 * a prefixed address to the page itself and tells it the language through
 * LOCALE_HEADER; an address without prefix is redirected to the visitor's
 * language. The rest of the site (sign-in, the application, the admin) keeps a
 * single address and its language comes from the cookies (lib/i18n/cookie.ts).
 */
export const PUBLIC_PATHS = ["/", "/pricing", "/certifications", "/business"] as const;
/** The business offer (formule Entreprise): quote requests. */
export const BUSINESS_PATH = "/business";
/**
 * The blog (lib/blog.ts) is public too: its list, /en/blog, and each post,
 * /en/blog/<slug>, whose slug is lowercase words joined by hyphens.
 */
export const BLOG_PATH = "/blog";
/**
 * The list of the certifications, /en/certifications (in PUBLIC_PATHS), and
 * the page of each active one (lib/certification-page.ts):
 * /en/certifications/az-104, in every language of the site.
 */
export const CERTIFICATIONS_PATH = "/certifications";
export type PublicPath = (typeof PUBLIC_PATHS)[number] | typeof BLOG_PATH | `${typeof BLOG_PATH}/${string}` | `${typeof CERTIFICATIONS_PATH}/${string}`;

export const BLOG_SLUG_MAX = 80;
const BLOG_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isBlogSlug(value: unknown): value is string {
  return typeof value === "string" && value.length <= BLOG_SLUG_MAX && BLOG_SLUG.test(value);
}

/** The path of a blog post: blogPostPath("az-104-tips") is "/blog/az-104-tips". */
export const blogPostPath = (slug: string): PublicPath => `${BLOG_PATH}/${slug}`;

/** A certification code as it appears in an address: "az-104", "gcp-pca". */
const CERTIFICATION_CODE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isCertificationCode(value: unknown): value is string {
  return typeof value === "string" && value.length <= 32 && CERTIFICATION_CODE.test(value);
}

/** The path of a certification's page: certificationPath("az-104") is "/certifications/az-104". */
export const certificationPath = (code: string): PublicPath => `${CERTIFICATIONS_PATH}/${code}`;

/** Set by the proxy on a prefixed public page: its language, then its path without prefix. */
export const LOCALE_HEADER = "x-certidrill-locale";
export const PATH_HEADER = "x-certidrill-path";
/** Set by the proxy with the page's query parameters that a language change keeps (keptQuery). */
export const QUERY_HEADER = "x-certidrill-query";

/**
 * The query parameters of a public page kept when the visitor changes its
 * language (/fr/pricing?certification=az-104 → /en/pricing?certification=az-104),
 * each checked: a short code, nothing else. `get` reads a parameter from a
 * URL, a header or a form. Returns "" or "?name=value…".
 */
const KEPT_PARAMS = ["certification"] as const;
const KEPT_VALUE = /^[a-z0-9-]{1,32}$/i;

export function keptQuery(get: (name: string) => unknown): string {
  const params = new URLSearchParams();
  for (const name of KEPT_PARAMS) {
    const value = get(name);
    if (typeof value === "string" && KEPT_VALUE.test(value)) params.set(name, value);
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

export function isPublicPath(value: unknown): value is PublicPath {
  if (typeof value !== "string") return false;
  if ((PUBLIC_PATHS as readonly string[]).includes(value) || value === BLOG_PATH) return true;
  if (value.startsWith(`${CERTIFICATIONS_PATH}/`)) return isCertificationCode(value.slice(CERTIFICATIONS_PATH.length + 1));
  return value.startsWith(`${BLOG_PATH}/`) && isBlogSlug(value.slice(BLOG_PATH.length + 1));
}

/** The address of a public page in one language: localizedPath("fr", "/") is "/fr". */
export function localizedPath(locale: Locale, path: PublicPath): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** "/fr/pricing" → { locale: "fr", path: "/pricing" }; null for any other address. */
export function parseLocalizedPath(pathname: string): { locale: Locale; path: PublicPath } | null {
  const [, first, ...rest] = pathname.split("/");
  if (!isLocale(first)) return null;
  const path = rest.length === 0 || (rest.length === 1 && rest[0] === "") ? "/" : `/${rest.join("/")}`;
  return isPublicPath(path) ? { locale: first, path } : null;
}

/**
 * The visitor's own language, from Accept-Language: the tag the browser
 * prefers most (highest q, the first one on a tie), reduced to its language
 * ("fr-CA" → "fr"). Null without one.
 */
export function primaryLanguage(acceptLanguage: string | null | undefined): string | null {
  let best: { tag: string; q: number } | null = null;
  for (const part of (acceptLanguage ?? "").split(",")) {
    const [range, ...params] = part.split(";").map((s) => s.trim());
    const tag = range?.split("-")[0]?.toLowerCase();
    if (!tag || tag === "*" || !/^[a-z]{2,3}$/.test(tag)) continue;
    const qParam = params.find((p) => p.toLowerCase().startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    if (!Number.isFinite(q) || q <= 0) continue;
    if (!best || q > best.q) best = { tag, q };
  }
  return best?.tag ?? null;
}

/**
 * The visitor's language: the language from the cookies (lib/i18n/cookie.ts),
 * else French when it is the language the browser prefers, else English. The
 * site is in English for the whole world: a visitor whose own language is
 * German, even if French comes second, reads it in English.
 */
export function preferredLocale(cookie: string | undefined, acceptLanguage: string | null | undefined): Locale {
  if (isLocale(cookie)) return cookie;
  const language = primaryLanguage(acceptLanguage);
  return isLocale(language) ? language : defaultLocale;
}

/**
 * Language → address of a public page, for hreflang links and the sitemap.
 * x-default is the English page, else the first language offered: a blog post
 * may exist in some languages only (`offered`).
 */
export function languageAlternates(path: PublicPath, offered: readonly Locale[] = locales): Partial<Record<Locale | "x-default", string>> {
  const available = locales.filter((l) => offered.includes(l));
  const entries = available.map((l) => [l, localizedPath(l, path)] as const);
  const fallback = available.includes(defaultLocale) ? defaultLocale : available[0];
  return { ...Object.fromEntries(entries), ...(fallback && { "x-default": localizedPath(fallback, path) }) };
}

/** Open Graph locale tags (language_TERRITORY). */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };
