import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { publishedPost } from "@/lib/blog";
import { courseHtml } from "@/lib/course/render";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { BLOG_PATH, blogPostPath, certificationPath, localizedPath } from "@/lib/i18n/routing";
import { SHARE_IMAGE } from "@/lib/share-image";
import { SITE_NAME, jsonLd, publicPageMetadata, siteUrl } from "@/lib/seo";
import { embedUrl, videoPlayers, youTubeThumbnailUrl } from "@/lib/youtube";
import { buttonClasses } from "@/components/ui/button";
import { CodeCopy } from "@/components/course/code-copy";
import { VideoPlayers } from "@/components/blog/video-players";
import { activeCertifications, CertificationChip } from "../blog-parts";

// Posts are published from the back-office: read at each request, never at build time.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

async function pageLocale(): Promise<Locale> {
  const locale = await getLocale();
  return isLocale(locale) ? locale : defaultLocale;
}

/** The post, once per request (metadata and page). */
const load = cache(async (slug: string, locale: Locale) => publishedPost(prisma, slug, locale));

export async function generateMetadata({ params }: Readonly<Params>): Promise<Metadata> {
  const [{ slug }, locale, tSeo] = await Promise.all([params, pageLocale(), getTranslations("seo")]);
  const found = await load(slug, locale);
  if (!found.post) return {};
  const { post } = found;
  return publicPageMetadata({
    locale,
    path: blogPostPath(slug),
    title: post.title,
    description: post.description,
    imageAlt: tSeo("shareImageAlt"),
    languages: post.languages,
    article: { publishedAt: post.publishedAt, updatedAt: post.updatedAt },
  });
}

/**
 * schema.org: the post, its publisher (the site, no person named), where it
 * sits, and its YouTube videos: each named by its link (the post's title for a
 * bare address), described and dated by the post, with its player's address.
 */
function structuredData(locale: Locale, post: { slug: string; title: string; description: string; publishedAt: Date; updatedAt: Date }, blogName: string, videos: { id: string; name: string }[]) {
  const base = siteUrl();
  const url = (path: string) => (base ? new URL(path, base).href : path);
  const organization = `${base?.origin ?? ""}/#organization`;
  const page = url(localizedPath(locale, blogPostPath(post.slug)));
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": organization, name: SITE_NAME, ...(base && { url: base.origin }) },
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        inLanguage: locale,
        datePublished: post.publishedAt.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        mainEntityOfPage: page,
        url: page,
        image: url(SHARE_IMAGE.url),
        author: { "@id": organization },
        publisher: { "@id": organization },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: url(localizedPath(locale, "/")) },
          { "@type": "ListItem", position: 2, name: blogName, item: url(localizedPath(locale, BLOG_PATH)) },
          { "@type": "ListItem", position: 3, name: post.title, item: page },
        ],
      },
      ...videos.map(({ id, name }) => ({
        "@type": "VideoObject",
        name,
        description: post.description,
        thumbnailUrl: youTubeThumbnailUrl(id),
        uploadDate: post.publishedAt.toISOString(),
        embedUrl: embedUrl(id),
      })),
    ],
  };
}

/**
 * A blog post in the page's language. Not written in it: the post in a
 * language it has (the language switcher may lead here); unknown or not yet
 * published: not found.
 */
export default async function BlogPostPage({ params }: Readonly<Params>) {
  const [{ slug }, locale] = await Promise.all([params, pageLocale()]);
  const found = await load(slug, locale);
  if (!found.post) {
    const [other] = found.languages;
    if (other) redirect(localizedPath(other, blogPostPath(slug)));
    notFound();
  }
  const { post } = found;
  const [t, tCourse, format, chips] = await Promise.all([getTranslations("blog"), getTranslations("course"), getFormatter(), activeCertifications(post.certifications)]);
  // Rendered as the course is (links, tables, code with a copy button), with YouTube players, cached by version.
  const html = await courseHtml({ key: `blog:${post.slug}`, contentHash: post.updatedAt.toISOString(), markdown: post.body }, locale, {
    table: tCourse("table"),
    copy: tCourse("copy"),
    video: { play: (title) => t("videoPlay", { title }), fallback: t("videoFallback"), notice: t("videoNotice") },
  });
  const updated = post.updatedAt.getTime() - post.publishedAt.getTime() > 24 * 3600 * 1000;
  // A video given by its address alone is named after the post.
  const videos = videoPlayers(html).map(({ id, title, named }) => ({ id, name: named ? title : post.title }));

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData(locale, post, t("title"), videos)) }} />
      <nav aria-label={t("breadcrumb")} className="text-sm">
        <Link href={localizedPath(locale, BLOG_PATH)} className="text-primary underline">← {t("allPosts")}</Link>
      </nav>
      <header className="mt-6">
        <h1 className="text-4xl font-bold tracking-tight text-balance">{post.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          <time dateTime={post.publishedAt.toISOString()}>{t("publishedOn", { date: format.dateTime(post.publishedAt, { dateStyle: "long" }) })}</time>
          {updated && (
            <>
              {" · "}
              <time dateTime={post.updatedAt.toISOString()}>{t("updatedOn", { date: format.dateTime(post.updatedAt, { dateStyle: "long" }) })}</time>
            </>
          )}
        </p>
        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2" aria-label={t("certifications")}>
            {chips.map((c) => <CertificationChip key={c.code} locale={locale} {...c} />)}
          </div>
        )}
      </header>
      <div className="prose-q prose-course prose-blog mt-10" data-testid="blog-body" dangerouslySetInnerHTML={{ __html: html }} />
      {chips.length > 0 && (
        <aside className="mt-16 rounded-xl border border-blue-200 bg-blue-50/60 p-6" data-testid="post-certifications">
          <h2 className="text-lg font-semibold">{chips.length > 1 ? t("relatedTitlePlural") : t("relatedTitle")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("relatedText")}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {chips.map((c) => (
              <li key={c.code}>
                <Link href={localizedPath(locale, certificationPath(c.code))} className="block rounded-lg border border-border bg-background p-3 transition-colors hover:border-primary">
                  <span className="font-mono text-sm font-semibold text-primary">{c.code.toUpperCase()}</span>
                  <span className="mt-0.5 block text-sm">{c.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <aside className="mt-16 rounded-xl border border-border bg-muted/40 p-6">
        <h2 className="text-lg font-semibold">{t("ctaTitle")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("ctaText")}</p>
        <Link href={localizedPath(locale, "/pricing")} className={buttonClasses("primary", "mt-4 inline-flex px-4 py-2")}>{t("ctaButton")}</Link>
      </aside>
      <CodeCopy copied={tCourse("copied")} />
      <VideoPlayers />
    </article>
  );
}
