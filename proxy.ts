import { NextResponse, type NextRequest } from "next/server";
import { PAGE_LOCALE_COOKIE, cookieLocale, localeCookieOptions } from "@/lib/i18n/cookie";
import { LOCALE_HEADER, PATH_HEADER, QUERY_HEADER, isPublicPath, keptQuery, localizedPath, parseLocalizedPath, preferredLocale } from "@/lib/i18n/routing";

/**
 * Public pages have one address per language (lib/i18n/routing.ts), so search
 * engines index each language and the hreflang links can point at them.
 *
 * - /fr/pricing is served by the /pricing page, told its language, path and
 *   the query a language change keeps through request headers (read by
 *   i18n/request.ts and the locale switcher).
 *   A session cookie (PAGE_LOCALE_COOKIE) records that language, so the pages
 *   reached from there (sign-in, the application) stay in the language being
 *   read; the language the visitor chose is left as it is (lib/i18n/cookie.ts).
 * - /pricing is redirected (307: it depends on the visitor) to the visitor's
 *   language, the query kept.
 * - The blog likewise: /fr/blog/<slug> is served by /blog/<slug>, and the
 *   page of a certification: /fr/certifications/az-104.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const localized = parseLocalizedPath(pathname);

  if (!localized) {
    if (!isPublicPath(pathname)) return NextResponse.next();
    const locale = preferredLocale(cookieLocale((n) => request.cookies.get(n)?.value), request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = localizedPath(locale, pathname);
    url.search = search;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Cookie, Accept-Language");
    return response;
  }

  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, localized.locale);
  headers.set(PATH_HEADER, localized.path);
  headers.set(QUERY_HEADER, keptQuery((n) => request.nextUrl.searchParams.get(n)));
  const url = request.nextUrl.clone();
  url.pathname = localized.path;
  const response = NextResponse.rewrite(url, { request: { headers } });
  // A page prefetched by a link is not a page read: the language stays. A full prefetch of a dynamic page
  // carries no such header, hence prefetch={false} on the back-office links to public pages.
  const prefetch = request.headers.has("next-router-prefetch");
  if (!prefetch && cookieLocale((n) => request.cookies.get(n)?.value) !== localized.locale) {
    response.cookies.set(PAGE_LOCALE_COOKIE, localized.locale, localeCookieOptions({ chosen: false }));
  }
  return response;
}

export const config = {
  // Static list (read at build time): PUBLIC_PATHS, the blog and the certifications, bare and under each locale.
  matcher: [
    "/", "/pricing", "/certifications", "/business", "/blog", "/blog/:slug", "/certifications/:code",
    "/en", "/en/pricing", "/en/certifications", "/en/business", "/en/blog", "/en/blog/:slug", "/en/certifications/:code",
    "/fr", "/fr/pricing", "/fr/certifications", "/fr/business", "/fr/blog", "/fr/blog/:slug", "/fr/certifications/:code",
  ],
};
