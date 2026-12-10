import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { CERTIFICATIONS_PATH, certificationPath, localizedPath } from "@/lib/i18n/routing";
import { landingFacts } from "@/lib/landing";
import { SITE_NAME, jsonLd, publicPageMetadata, siteUrl } from "@/lib/seo";
import { EnglishOnlyBadge } from "@/components/english-only";
import { PerformanceBadge } from "@/components/performance";

// Read in the database at each request: the catalogue changes without a new build.
export const dynamic = "force-dynamic";

async function pageLocale(): Promise<Locale> {
  const locale = await getLocale();
  return isLocale(locale) ? locale : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t, tSeo] = await Promise.all([pageLocale(), getTranslations("certificationsHub"), getTranslations("seo")]);
  return publicPageMetadata({ locale, path: CERTIFICATIONS_PATH, title: t("metaTitle"), description: t("metaDescription"), imageAlt: tSeo("shareImageAlt") });
}

/** An absolute URL of the site (the path alone when its address is unknown). */
function absolute(path: string) {
  const base = siteUrl();
  return base ? new URL(path, base).href : path;
}

/**
 * Every active certification, grouped by vendor: its code, its name, the size
 * of its question bank and a link to its page. The whole list is in the HTML
 * (no filter): it is the page search engines reach every certification from.
 */
export default async function CertificationsHub() {
  const [locale, t, tPage, facts] = await Promise.all([pageLocale(), getTranslations("certificationsHub"), getTranslations("certificationPage"), landingFacts(prisma)]);
  const homePath = localizedPath(locale, "/");
  const hubPath = localizedPath(locale, CERTIFICATIONS_PATH);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: tPage("home"), item: absolute(homePath) },
          { "@type": "ListItem", position: 2, name: tPage("hub"), item: absolute(hubPath) },
        ],
      },
      {
        "@type": "ItemList",
        name: t("h1"),
        itemListElement: facts.certifications.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.code.toUpperCase()}: ${c.title}`, url: absolute(localizedPath(locale, certificationPath(c.code))) })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-5xl px-4 py-16" data-testid="certifications-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <nav aria-label={tPage("breadcrumb")} className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href={homePath} className="text-primary hover:underline">{tPage("home")}</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page">{tPage("hub")}</li>
        </ol>
      </nav>
      <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{t("h1")}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground text-pretty">{t("intro", { count: facts.certifications.length, site: SITE_NAME })}</p>

      {facts.vendors.map((g) => (
        <section key={g.vendor.key} aria-labelledby={`vendor-${g.vendor.key}`} className="mt-12" data-testid="hub-vendor">
          <h2 id={`vendor-${g.vendor.key}`} className="text-2xl font-bold tracking-tight">{g.vendor.name}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {g.certifications.map((c) => (
              <li key={c.id} className="relative flex items-start gap-3 rounded-xl border border-border bg-background p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 font-mono text-xs font-bold text-blue-800 ring-1 ring-blue-200">{c.code.toUpperCase()}</span>
                <span className="min-w-0 text-sm leading-snug">
                  {/* The whole card is the link. */}
                  <Link href={localizedPath(locale, certificationPath(c.code))} className="font-medium after:absolute after:inset-0 after:rounded-xl hover:text-primary">{c.title}</Link>
                  <EnglishOnlyBadge languages={c.languages} />
                  <PerformanceBadge format={c.format} />
                  {c.questions > 0 && <span className="mt-1 block text-xs text-muted-foreground">{t("questions", { count: c.questions })}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
