import type { Metadata } from "next";
import Link from "next/link";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { hasPublishedPosts, publishedPosts } from "@/lib/blog";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n/config";
import { BLOG_PATH, blogPostPath, localizedPath } from "@/lib/i18n/routing";
import { publicPageMetadata } from "@/lib/seo";
import { activeCertifications, CertificationChip } from "./blog-parts";

// Posts are published from the back-office: read at each request, never at build time.
export const dynamic = "force-dynamic";

type Search = { certification?: string | string[]; page?: string | string[] };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const pageNumber = (v: string | undefined) => (v && /^[1-9]\d{0,3}$/.test(v) ? Number(v) : 1);
const certificationOf = (v: string | undefined) => (v && /^[a-z0-9-]{1,32}$/.test(v) ? v : undefined);

async function pageLocale(): Promise<Locale> {
  const locale = await getLocale();
  return isLocale(locale) ? locale : defaultLocale;
}

export async function generateMetadata({ searchParams }: Readonly<{ searchParams: Promise<Search> }>): Promise<Metadata> {
  const [locale, t, tSeo, sp] = await Promise.all([pageLocale(), getTranslations("blog"), getTranslations("seo"), searchParams]);
  // hreflang: the languages that have a post to read.
  const offered = (await Promise.all(locales.map(async (l) => ((await hasPublishedPosts(prisma, l)) ? [l] : [])))).flat();
  const meta = publicPageMetadata({ locale, path: BLOG_PATH, title: t("metaTitle"), description: t("metaDescription"), imageAlt: tSeo("shareImageAlt"), languages: offered.length ? offered : [locale] });
  // A filtered or later page: followed, not indexed (the first page is).
  const filtered = !!certificationOf(one(sp.certification)) || pageNumber(one(sp.page)) > 1;
  return filtered ? { ...meta, robots: { index: false, follow: true } } : meta;
}

/** The blog: posts in the page's language, newest first, of one certification with ?certification=. */
export default async function BlogPage({ searchParams }: Readonly<{ searchParams: Promise<Search> }>) {
  const [locale, t, format, sp] = await Promise.all([pageLocale(), getTranslations("blog"), getFormatter(), searchParams]);
  const certification = certificationOf(one(sp.certification));
  const page = pageNumber(one(sp.page));
  const { posts, pages, total } = await publishedPosts(prisma, locale, { certification, page });
  const chips = new Map((await activeCertifications([...new Set(posts.flatMap((p) => p.certifications))])).map((c) => [c.code, c]));
  const [filter] = certification ? await activeCertifications([certification]) : [];
  const base = localizedPath(locale, BLOG_PATH);
  const href = (n: number) => {
    const q = new URLSearchParams({ ...(certification && { certification }), ...(n > 1 && { page: String(n) }) }).toString();
    return q ? `${base}?${q}` : base;
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("intro")}</p>
        {certification && (
          <p className="mt-4 text-sm" data-testid="blog-filter">
            {t("filteredBy", { certification: filter?.title ?? certification.toUpperCase() })}{" "}
            <Link href={base} className="text-primary underline">{t("allPosts")}</Link>
          </p>
        )}
      </header>

      {total === 0 ? (
        <p className="mt-12 text-muted-foreground" data-testid="blog-empty">{t("empty")}</p>
      ) : (
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-xl border border-border bg-background p-6 shadow-sm shadow-slate-900/5" data-testid="blog-card">
              <p className="text-xs text-muted-foreground">
                <time dateTime={p.publishedAt.toISOString()}>{format.dateTime(p.publishedAt, { dateStyle: "long" })}</time>
              </p>
              <h2 className="mt-2 text-xl font-semibold text-balance">
                <Link href={localizedPath(locale, blogPostPath(p.slug))} className="hover:text-primary">{p.title}</Link>
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
              {p.certifications.some((c) => chips.has(c)) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.certifications.flatMap((c) => chips.get(c) ?? []).map((c) => <CertificationChip key={c.code} locale={locale} {...c} />)}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label={t("pagination")} className="mt-10 flex items-center justify-between text-sm">
          {page > 1 ? <Link href={href(page - 1)} rel="prev" className="text-primary underline">← {t("newer")}</Link> : <span />}
          <span className="text-muted-foreground">{t("pageOf", { page, pages })}</span>
          {page < pages ? <Link href={href(page + 1)} rel="next" className="text-primary underline">{t("older")} →</Link> : <span />}
        </nav>
      )}
    </div>
  );
}
