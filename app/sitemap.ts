import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { sitemapPosts } from "@/lib/blog";
import { certificationPages } from "@/lib/certification-page";
import { locales, type Locale } from "@/lib/i18n/config";
import { BLOG_PATH, blogPostPath, certificationPath, languageAlternates, localizedPath, type PublicPath } from "@/lib/i18n/routing";
import { logError } from "@/lib/log";
import { publicPages, publicPagesModifiedAt, siteUrl } from "@/lib/seo";

// AUTH_URL is read when serving, not when building the image.
export const dynamic = "force-dynamic";

/** The published blog posts; none without the database: the rest of the sitemap still answers. */
async function blogPosts() {
  try {
    return await sitemapPosts(prisma);
  } catch (err) {
    logError("seo.sitemap", err);
    return [];
  }
}

/** The pages of the active certifications; none without the database. */
async function certifications() {
  try {
    return await certificationPages(prisma);
  } catch (err) {
    logError("seo.sitemap", err);
    return [];
  }
}

/**
 * Every public page in every language, each listing its translations
 * (hreflang); the blog list in each language that has a post, and each post
 * in the languages it is written in; each active certification in every
 * language of the site (an exam in English only has a French page too).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  if (!base) return [];
  const absolute = (path: string) => new URL(path, base).href;
  const alternates = (path: PublicPath, offered?: readonly Locale[]) => ({
    languages: Object.fromEntries(Object.entries(languageAlternates(path, offered)).map(([l, u]) => [l, absolute(u)])),
  });
  const [lastModified, posts, certs] = await Promise.all([publicPagesModifiedAt(), blogPosts(), certifications()]);
  const pages: MetadataRoute.Sitemap = publicPages().map(({ path, url }) => ({
    url: absolute(url),
    ...(lastModified && { lastModified }),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
    alternates: alternates(path),
  }));
  const withPosts = locales.filter((l) => posts.some((p) => p.languages.includes(l)));
  const lists: MetadataRoute.Sitemap = withPosts.map((locale) => ({
    url: absolute(localizedPath(locale, BLOG_PATH)),
    // The list changes with the last change of one of its posts.
    lastModified: new Date(Math.max(...posts.filter((p) => p.languages.includes(locale)).map((p) => p.updatedAt.getTime()))),
    changeFrequency: "weekly",
    priority: 0.6,
    alternates: alternates(BLOG_PATH, withPosts),
  }));
  const articles: MetadataRoute.Sitemap = posts.flatMap((post) =>
    post.languages.map((locale) => ({
      url: absolute(localizedPath(locale, blogPostPath(post.slug))),
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: alternates(blogPostPath(post.slug), post.languages),
    })),
  );
  const certificationEntries: MetadataRoute.Sitemap = certs.flatMap((c) =>
    c.languages.map((locale) => ({
      url: absolute(localizedPath(locale, certificationPath(c.code))),
      // The last change of its content (blueprint, published course), else that of the public pages.
      ...((c.lastModified ?? lastModified) && { lastModified: c.lastModified ?? lastModified }),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: alternates(certificationPath(c.code), c.languages),
    })),
  );
  return [...pages, ...certificationEntries, ...lists, ...articles];
}
