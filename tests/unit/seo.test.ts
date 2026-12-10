import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const h = vi.hoisted(() => ({
  codes: [] as string[],
  /** The languages of a certification's exam, by code (default: both). */
  languages: {} as Record<string, string[]>,
  headers: new Headers(),
  planAt: null as Date | null,
  examAt: null as Date | null,
  dbDown: false,
  posts: [] as { slug: string; languages: string[]; updatedAt: Date }[],
  /** The last change of each certification's content, by code (contentModifiedAt). */
  modified: {} as Record<string, Date>,
}));
vi.mock("@/lib/db", () => ({
  prisma: {
    certification: {
      findMany: async () => {
        if (h.dbDown) throw new Error("Can't reach database server");
        return h.codes.map((code) => ({ code, languages: h.languages[code] ?? ["en", "fr"] }));
      },
    },
    plan: {
      aggregate: async () => {
        if (h.dbDown) throw new Error("Can't reach database server");
        return { _max: { createdAt: h.planAt } };
      },
    },
    blueprint: { aggregate: async () => ({ _max: { createdAt: h.examAt } }) },
    $queryRaw: async () => Object.entries(h.modified).map(([code, at]) => ({ code, at })),
    blogPost: {
      findMany: async () => {
        if (h.dbDown) throw new Error("Can't reach database server");
        return h.posts;
      },
    },
  },
}));
vi.mock("next/headers", () => ({ headers: async () => h.headers }));

import { certificationPath, isPublicPath, keptQuery, languageAlternates, localizedPath, parseLocalizedPath, preferredLocale } from "@/lib/i18n/routing";
import { currentPublicPage } from "@/lib/i18n/public-page";
import { MAX_TITLE_CODES, activeCodes, jsonLd, titleCodes, publicPageMetadata, publicPages, publicPagesModifiedAt, siteUrl } from "@/lib/seo";
import { config, proxy } from "@/proxy";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

afterEach(() => vi.unstubAllEnvs());

const req = (path: string, headers: Record<string, string> = {}) => new NextRequest(new URL(path, "https://certidrill.com"), { headers });

describe("localized public addresses", () => {
  it("maps a public page to one address per language and back", () => {
    expect(localizedPath("fr", "/")).toBe("/fr");
    expect(localizedPath("en", "/pricing")).toBe("/en/pricing");
    expect(parseLocalizedPath("/fr")).toEqual({ locale: "fr", path: "/" });
    expect(parseLocalizedPath("/fr/")).toEqual({ locale: "fr", path: "/" });
    expect(parseLocalizedPath("/en/pricing")).toEqual({ locale: "en", path: "/pricing" });
    for (const other of ["/", "/pricing", "/de", "/de/pricing", "/fr/dashboard", "/fr/pricing/x", "/login"]) expect(parseLocalizedPath(other)).toBeNull();
  });

  it("picks the cookie, else the first supported Accept-Language, else English", () => {
    expect(preferredLocale("fr", "en-US")).toBe("fr");
    // French only when it is the visitor's own language: German first, then French, is English.
    expect(preferredLocale("de", "de-DE,fr;q=0.8,en;q=0.5")).toBe("en");
    expect(preferredLocale(undefined, "de-DE,fr;q=0.8,en;q=0.5")).toBe("en");
    expect(preferredLocale(undefined, "en;q=0.5,fr-FR;q=0.9")).toBe("fr");
    expect(preferredLocale(undefined, "fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7")).toBe("fr");
    expect(preferredLocale(undefined, "*,fr;q=0.5")).toBe("fr");
    expect(preferredLocale(undefined, "fr;q=0,de")).toBe("en");
    expect(preferredLocale(undefined, "en-US,en;q=0.9,fr;q=0.8")).toBe("en");
    expect(preferredLocale(undefined, "FR-ca")).toBe("fr");
    expect(preferredLocale(undefined, null)).toBe("en");
    expect(preferredLocale(undefined, "ja,zh")).toBe("en");
  });

  it("keeps, through a language change, only the known parameters with a code for value", () => {
    const from = (query: string) => {
      const params = new URLSearchParams(query);
      return keptQuery((n) => params.get(n));
    };
    expect(from("certification=az-104&utm_source=x")).toBe("?certification=az-104");
    for (const bad of ["", "certification=", "certification=a%20b", "certification=%3Cscript%3E", `certification=${"a".repeat(33)}`, "other=az-104"]) expect(from(bad), bad).toBe("");
    expect(keptQuery(() => 42)).toBe("");
  });

  it("lists every language of a page, x-default being English", () => {
    expect(languageAlternates("/pricing")).toEqual({ en: "/en/pricing", fr: "/fr/pricing", "x-default": "/en/pricing" });
  });

  it("covers in the proxy matcher exactly the public pages, the blog and the certifications, bare and prefixed", () => {
    const pages = publicPages().map((p) => p.url);
    const blog = ["/blog", "/blog/:slug", "/en/blog", "/en/blog/:slug", "/fr/blog", "/fr/blog/:slug"];
    const certifications = ["/certifications/:code", "/en/certifications/:code", "/fr/certifications/:code"];
    expect([...config.matcher].sort()).toEqual([...pages, "/", "/pricing", "/certifications", "/business", ...blog, ...certifications].sort());
  });

  it("maps the page of a certification to one address per language, checking the code", () => {
    expect(certificationPath("az-104")).toBe("/certifications/az-104");
    expect(parseLocalizedPath("/fr/certifications/az-104")).toEqual({ locale: "fr", path: "/certifications/az-104" });
    expect(parseLocalizedPath("/en/certifications/gcp-pca")).toEqual({ locale: "en", path: "/certifications/gcp-pca" });
    expect(localizedPath("en", certificationPath("cka"))).toBe("/en/certifications/cka");
    expect(isPublicPath("/certifications")).toBe(true);
    expect(parseLocalizedPath("/fr/certifications")).toEqual({ locale: "fr", path: "/certifications" });
    for (const bad of ["/fr/certifications/", "/fr/certifications/AZ-104", "/fr/certifications/az_104", "/fr/certifications/az-104/x", "/fr/certifications/-az", `/fr/certifications/${"a".repeat(33)}`]) {
      expect(parseLocalizedPath(bad), bad).toBeNull();
    }
    expect(languageAlternates(certificationPath("cka"), ["en"])).toEqual({ en: "/en/certifications/cka", "x-default": "/en/certifications/cka" });
  });

  it("maps the blog list and its posts to one address per language, checking the slug", () => {
    expect(parseLocalizedPath("/fr/blog")).toEqual({ locale: "fr", path: "/blog" });
    expect(parseLocalizedPath("/en/blog/az-104-exam-tips")).toEqual({ locale: "en", path: "/blog/az-104-exam-tips" });
    expect(localizedPath("fr", "/blog/az-104-exam-tips")).toBe("/fr/blog/az-104-exam-tips");
    for (const bad of ["/fr/blog/", "/fr/blog/A-B", "/fr/blog/a--b", "/fr/blog/-a", "/fr/blog/a/b", "/fr/blog/a_b", `/fr/blog/${"a".repeat(81)}`]) expect(parseLocalizedPath(bad), bad).toBeNull();
  });

  it("lists only the languages a post exists in, x-default being English, else the first one", () => {
    expect(languageAlternates("/blog/x", ["fr"])).toEqual({ fr: "/fr/blog/x", "x-default": "/fr/blog/x" });
    expect(languageAlternates("/blog/x", ["fr", "en"])).toEqual({ en: "/en/blog/x", fr: "/fr/blog/x", "x-default": "/en/blog/x" });
    expect(languageAlternates("/blog/x", [])).toEqual({});
  });
});

describe("proxy", () => {
  it("redirects a bare public page to the visitor's language, query kept, without caching across visitors", () => {
    const res = proxy(req("/pricing?certification=az-104", { "accept-language": "fr-FR,fr;q=0.9" }));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("https://certidrill.com/fr/pricing?certification=az-104");
    expect(res.headers.get("vary")).toBe("Cookie, Accept-Language");
    const fromCookie = proxy(req("/", { "accept-language": "fr", cookie: "NEXT_LOCALE=en" }));
    expect(fromCookie.headers.get("location")).toBe("https://certidrill.com/en");
    // The last public page opened in this session comes before the choice.
    const fromPage = proxy(req("/", { cookie: "NEXT_LOCALE=en; NEXT_LOCALE_PAGE=fr" }));
    expect(fromPage.headers.get("location")).toBe("https://certidrill.com/fr");
  });

  it("serves a prefixed page from the bare one, tells it the language, and makes the cookie follow", () => {
    const res = proxy(req("/fr/pricing?certification=az-104", { "x-certidrill-path": "/forged" }));
    expect(res.headers.get("x-middleware-rewrite")).toBe("https://certidrill.com/pricing?certification=az-104");
    // Request headers passed upstream, the client's own value replaced.
    expect(res.headers.get("x-middleware-request-x-certidrill-locale")).toBe("fr");
    expect(res.headers.get("x-middleware-request-x-certidrill-path")).toBe("/pricing");
    // The parameters a language change keeps, checked.
    expect(res.headers.get("x-middleware-request-x-certidrill-query")).toBe("?certification=az-104");
    const cookie = res.cookies.get("NEXT_LOCALE_PAGE");
    expect(cookie).toMatchObject({ value: "fr", httpOnly: true, sameSite: "lax", path: "/" });
    // A session cookie: opening an address is not a choice.
    expect(cookie?.maxAge).toBeUndefined();
    expect(cookie?.expires).toBeUndefined();
    expect(res.cookies.get("NEXT_LOCALE")).toBeUndefined();

    // Already in that language (chosen, or from an earlier page): nothing set.
    for (const jar of ["NEXT_LOCALE=fr", "NEXT_LOCALE=en; NEXT_LOCALE_PAGE=fr"]) {
      const same = proxy(req("/fr", { cookie: jar }));
      expect(same.headers.get("x-middleware-rewrite")).toBe("https://certidrill.com/");
      expect(same.cookies.getAll()).toEqual([]);
    }
  });

  it("never replaces the language the visitor chose", () => {
    const res = proxy(req("/en/pricing", { cookie: "NEXT_LOCALE=fr" }));
    expect(res.cookies.get("NEXT_LOCALE")).toBeUndefined();
    expect(res.cookies.get("NEXT_LOCALE_PAGE")?.value).toBe("en");
  });

  it("leaves the language as it is for a page only prefetched by a link (the back-office's View in EN / FR)", () => {
    const res = proxy(req("/en/blog/az-104-exam-tips", { cookie: "NEXT_LOCALE_PAGE=fr", "next-router-prefetch": "1" }));
    expect(res.headers.get("x-middleware-rewrite")).toBe("https://certidrill.com/blog/az-104-exam-tips");
    expect(res.cookies.getAll()).toEqual([]);
  });

  it("serves the blog in a language and redirects a bare blog address to the visitor's", () => {
    const post = proxy(req("/fr/blog/az-104-exam-tips"));
    expect(post.headers.get("x-middleware-rewrite")).toBe("https://certidrill.com/blog/az-104-exam-tips");
    expect(post.headers.get("x-middleware-request-x-certidrill-locale")).toBe("fr");
    expect(post.headers.get("x-middleware-request-x-certidrill-path")).toBe("/blog/az-104-exam-tips");
    const bare = proxy(req("/blog/az-104-exam-tips", { "accept-language": "fr" }));
    expect(bare.status).toBe(307);
    expect(bare.headers.get("location")).toBe("https://certidrill.com/fr/blog/az-104-exam-tips");
    expect(proxy(req("/blog?page=2", { "accept-language": "en" })).headers.get("location")).toBe("https://certidrill.com/en/blog?page=2");
    // Not a slug: let through, to the page's own "not found".
    expect(proxy(req("/blog/Not_A_Slug")).headers.get("x-middleware-next")).toBe("1");
  });

  it("serves the page of a certification in a language and redirects a bare one to the visitor's", () => {
    const page = proxy(req("/fr/certifications/az-104"));
    expect(page.headers.get("x-middleware-rewrite")).toBe("https://certidrill.com/certifications/az-104");
    expect(page.headers.get("x-middleware-request-x-certidrill-path")).toBe("/certifications/az-104");
    const bare = proxy(req("/certifications/az-104", { "accept-language": "fr" }));
    expect(bare.status).toBe(307);
    expect(bare.headers.get("location")).toBe("https://certidrill.com/fr/certifications/az-104");
    // Not a code: let through, to the page's own "not found".
    expect(proxy(req("/certifications/AZ_104")).headers.get("x-middleware-next")).toBe("1");
  });

  it("lets any other address through", () => {
    const res = proxy(req("/login"));
    expect(res.headers.get("x-middleware-next")).toBe("1");
    expect(res.headers.get("location")).toBeNull();
  });
});

describe("metadata", () => {
  it("knows the public page being rendered only from both proxy headers, checked", async () => {
    h.headers = new Headers({ "x-certidrill-locale": "fr", "x-certidrill-path": "/pricing" });
    expect(await currentPublicPage()).toEqual({ locale: "fr", path: "/pricing", query: "" });
    // The query is checked again: outside the proxy, the client may send it.
    h.headers = new Headers({ "x-certidrill-locale": "fr", "x-certidrill-path": "/pricing", "x-certidrill-query": "?certification=az-104&x=%3C" });
    expect(await currentPublicPage()).toEqual({ locale: "fr", path: "/pricing", query: "?certification=az-104" });
    h.headers = new Headers({ "x-certidrill-locale": "fr", "x-certidrill-path": "/dashboard" });
    expect(await currentPublicPage()).toBeNull();
    h.headers = new Headers({ "x-certidrill-path": "/" });
    expect(await currentPublicPage()).toBeNull();
  });

  it("names the active certifications in titles, or none", async () => {
    h.codes = ["az-104", "az-305"];
    expect(await activeCodes()).toBe("AZ-104 · AZ-305");
    h.codes = [];
    expect(await activeCodes()).toBe("none");
  });

  it("names the vendors rather than every code beyond a few certifications", () => {
    expect(MAX_TITLE_CODES).toBe(3);
    expect(titleCodes([])).toBe("none");
    expect(titleCodes(["az-104", "az-305", "cka"])).toBe("AZ-104 · AZ-305 · CKA");
    expect(titleCodes(["az-104", "az-305", "cka", "ckad"])).toBe("many");
  });

  it("gives a public page its canonical address, its translations and its cards", () => {
    const m = publicPageMetadata({ locale: "fr", path: "/pricing", title: "Tarifs", description: "D", imageAlt: "Certidrill — examens blancs" });
    expect(m.alternates).toEqual({ canonical: "/fr/pricing", languages: { en: "/en/pricing", fr: "/fr/pricing", "x-default": "/en/pricing" } });
    expect(m.openGraph).toMatchObject({ url: "/fr/pricing", locale: "fr_FR", alternateLocale: ["en_US"], siteName: "Certidrill", title: "Tarifs" });
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: "Tarifs" });
    // The image described in the page's language.
    expect(m.openGraph?.images).toEqual([{ url: "/opengraph-image", width: 1200, height: 630, alt: "Certidrill — examens blancs" }]);
    expect(m.twitter?.images).toEqual(m.openGraph?.images);
  });

  it("reads the site address from AUTH_URL, ignoring a missing or invalid one", () => {
    expect(siteUrl("https://certidrill.com")?.origin).toBe("https://certidrill.com");
    expect(siteUrl("")).toBeNull();
    expect(siteUrl("not a url")).toBeNull();
  });

  it("escapes < in JSON-LD so a value cannot close the script element", () => {
    expect(jsonLd({ name: "</script><script>alert(1)</script>" })).not.toContain("<");
    expect(JSON.parse(jsonLd({ name: "a<b" }))).toEqual({ name: "a<b" });
  });
});

describe("robots.txt and sitemap.xml", () => {
  it("keeps the private areas out of crawling and points at the sitemap", () => {
    vi.stubEnv("AUTH_URL", "https://certidrill.com");
    const r = robots();
    expect(r.sitemap).toBe("https://certidrill.com/sitemap.xml");
    const rules = Array.isArray(r.rules) ? r.rules[0]! : r.rules;
    expect(rules.allow).toBe("/");
    for (const p of ["/api/", "/admin", "/dashboard", "/account", "/exam/", "/results/"]) expect(rules.disallow).toContain(p);
    vi.stubEnv("AUTH_URL", "");
    expect(robots().sitemap).toBeUndefined();
  });

  it("lists every public page in every language with absolute hreflang links", async () => {
    vi.stubEnv("AUTH_URL", "https://certidrill.com");
    vi.stubEnv("CERTIDRILL_BUILT_AT", "2026-11-14T10:00:00.000Z");
    h.planAt = null;
    const entries = await sitemap();
    expect(entries.map((e) => e.url)).toEqual(["https://certidrill.com/en", "https://certidrill.com/fr", "https://certidrill.com/en/pricing", "https://certidrill.com/fr/pricing", "https://certidrill.com/en/certifications", "https://certidrill.com/fr/certifications", "https://certidrill.com/en/business", "https://certidrill.com/fr/business"]);
    expect(entries[1]!.alternates?.languages).toEqual({ en: "https://certidrill.com/en", fr: "https://certidrill.com/fr", "x-default": "https://certidrill.com/en" });
    expect(entries.every((e) => (e.lastModified as Date).toISOString() === "2026-11-14T10:00:00.000Z")).toBe(true);
    vi.stubEnv("AUTH_URL", "");
    expect(await sitemap()).toEqual([]);
  });

  it("adds the blog list of each language that has a post, and each post in its own languages", async () => {
    vi.stubEnv("AUTH_URL", "https://certidrill.com");
    vi.stubEnv("CERTIDRILL_BUILT_AT", "2026-11-14T10:00:00.000Z");
    h.posts = [
      { slug: "az-104-tips", languages: ["en", "fr"], updatedAt: new Date("2026-11-20T00:00:00Z") },
      { slug: "cka-only-en", languages: ["en"], updatedAt: new Date("2026-11-25T00:00:00Z") },
    ];
    try {
      const entries = await sitemap();
      const blog = entries.filter((e) => e.url.includes("/blog"));
      expect(blog.map((e) => e.url)).toEqual([
        "https://certidrill.com/en/blog",
        "https://certidrill.com/fr/blog",
        "https://certidrill.com/en/blog/az-104-tips",
        "https://certidrill.com/fr/blog/az-104-tips",
        "https://certidrill.com/en/blog/cka-only-en",
      ]);
      // Each list dated by the last change of its posts; a post by its own.
      expect(blog.map((e) => (e.lastModified as Date).toISOString().slice(0, 10))).toEqual(["2026-11-25", "2026-11-20", "2026-11-20", "2026-11-20", "2026-11-25"]);
      expect(blog[4]!.alternates?.languages).toEqual({ en: "https://certidrill.com/en/blog/cka-only-en", "x-default": "https://certidrill.com/en/blog/cka-only-en" });
      expect(blog[2]!.alternates?.languages).toEqual({ en: "https://certidrill.com/en/blog/az-104-tips", fr: "https://certidrill.com/fr/blog/az-104-tips", "x-default": "https://certidrill.com/en/blog/az-104-tips" });
      // Without the database, the pages without the blog: the sitemap still answers.
      h.dbDown = true;
      const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
      try {
        expect((await sitemap()).map((e) => e.url)).toEqual(["https://certidrill.com/en", "https://certidrill.com/fr", "https://certidrill.com/en/pricing", "https://certidrill.com/fr/pricing", "https://certidrill.com/en/certifications", "https://certidrill.com/fr/certifications", "https://certidrill.com/en/business", "https://certidrill.com/fr/business"]);
      } finally {
        h.dbDown = false;
        quiet.mockRestore();
      }
    } finally {
      h.posts = [];
    }
  });

  it("adds the page of each active certification in every language, its exam's languages or not", async () => {
    vi.stubEnv("AUTH_URL", "https://certidrill.com");
    vi.stubEnv("CERTIDRILL_BUILT_AT", "2026-11-14T10:00:00.000Z");
    h.codes = ["az-104", "cka"];
    h.languages = { cka: ["en"] };
    try {
      const certifications = (await sitemap()).filter((e) => e.url.includes("/certifications/"));
      expect(certifications.map((e) => e.url)).toEqual([
        "https://certidrill.com/en/certifications/az-104",
        "https://certidrill.com/fr/certifications/az-104",
        "https://certidrill.com/en/certifications/cka",
        "https://certidrill.com/fr/certifications/cka",
      ]);
      expect(certifications[1]!.alternates?.languages).toEqual({
        en: "https://certidrill.com/en/certifications/az-104",
        fr: "https://certidrill.com/fr/certifications/az-104",
        "x-default": "https://certidrill.com/en/certifications/az-104",
      });
      // An exam in English only: a French page too, saying so.
      expect(certifications[3]!.alternates?.languages).toEqual({ en: "https://certidrill.com/en/certifications/cka", fr: "https://certidrill.com/fr/certifications/cka", "x-default": "https://certidrill.com/en/certifications/cka" });
      // Without a known change of its content, that of the public pages; else its own.
      expect((certifications[2]!.lastModified as Date).toISOString()).toBe("2026-11-14T10:00:00.000Z");
      h.modified = { "az-104": new Date("2026-12-01T08:00:00Z") };
      const dated = (await sitemap()).filter((e) => e.url.includes("/certifications/az-104"));
      expect(dated.map((e) => (e.lastModified as Date).toISOString())).toEqual(["2026-12-01T08:00:00.000Z", "2026-12-01T08:00:00.000Z"]);
    } finally {
      h.codes = [];
      h.languages = {};
      h.modified = {};
    }
  });

  it("gives a blog post its own languages and an article card with its dates", () => {
    const m = publicPageMetadata({
      locale: "fr",
      path: "/blog/az-104-tips",
      title: "Conseils",
      description: "D",
      imageAlt: "A",
      languages: ["fr"],
      article: { publishedAt: new Date("2026-11-20T08:00:00Z"), updatedAt: new Date("2026-11-21T08:00:00Z") },
    });
    expect(m.alternates).toEqual({ canonical: "/fr/blog/az-104-tips", languages: { fr: "/fr/blog/az-104-tips", "x-default": "/fr/blog/az-104-tips" } });
    expect(m.openGraph).toMatchObject({ type: "article", alternateLocale: [], publishedTime: "2026-11-20T08:00:00.000Z", modifiedTime: "2026-11-21T08:00:00.000Z" });
  });

  it("dates the public pages from the last version built or the last price added", async () => {
    h.planAt = new Date("2026-12-01T00:00:00Z");
    expect(await publicPagesModifiedAt("2026-11-14T10:00:00Z")).toEqual(new Date("2026-12-01T00:00:00Z"));
    expect(await publicPagesModifiedAt("2027-01-01T00:00:00Z")).toEqual(new Date("2027-01-01T00:00:00Z"));
    expect(await publicPagesModifiedAt("not a date")).toEqual(new Date("2026-12-01T00:00:00Z"));
    // A certification put on offer (a new current blueprint), whatever its vendor.
    h.examAt = new Date("2026-12-15T00:00:00Z");
    expect(await publicPagesModifiedAt("2026-11-14T10:00:00Z")).toEqual(new Date("2026-12-15T00:00:00Z"));
    h.examAt = null;
    // Without the database, the build date: the sitemap still answers.
    h.dbDown = true;
    const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      expect(await publicPagesModifiedAt("2026-11-14T10:00:00Z")).toEqual(new Date("2026-11-14T10:00:00Z"));
      expect(quiet).toHaveBeenCalledOnce();
    } finally {
      h.dbDown = false;
      quiet.mockRestore();
    }
    h.planAt = null;
    expect(await publicPagesModifiedAt(undefined)).toBeUndefined();
    vi.stubEnv("AUTH_URL", "https://certidrill.com");
    vi.stubEnv("CERTIDRILL_BUILT_AT", "");
    expect((await sitemap())[0]).not.toHaveProperty("lastModified");
  });
});
