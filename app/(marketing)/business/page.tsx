import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { BUSINESS_PATH, isCertificationCode } from "@/lib/i18n/routing";
import { COUNTRY_CODES, QUOTE_MESSAGE_MAX } from "@/lib/business/quotes";
import { publicPageMetadata } from "@/lib/seo";
import { groupByVendor } from "@/lib/vendors";
import { QuoteForm } from "@/components/business/quote-form";
import { Icon } from "@/components/icon";
import { buttonClasses } from "@/components/ui/button";

// The list of certifications is read in the database at each request.
export const dynamic = "force-dynamic";

async function pageLocale(): Promise<Locale> {
  const locale = await getLocale();
  return isLocale(locale) ? locale : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t, tSeo] = await Promise.all([pageLocale(), getTranslations("business"), getTranslations("seo")]);
  return publicPageMetadata({ locale, path: BUSINESS_PATH, title: t("metaTitle"), description: t("metaDescription"), imageAlt: tSeo("shareImageAlt") });
}

const STEPS = [1, 2, 3] as const;
const INCLUDED = [1, 2, 3, 4, 5] as const;
const FAQ = ["Invoice", "AddPeople", "AddCerts", "End"] as const;

/**
 * The business offer (formule Entreprise): full access for a team, on a
 * quote, paid by invoice. It promises only what exists: no manager dashboard
 * yet. The quote form posts to lib/actions/business.ts.
 */
export default async function BusinessPage({ searchParams }: Readonly<{ searchParams: Promise<{ certification?: string | string[] }> }>) {
  const [locale, t, sp] = await Promise.all([pageLocale(), getTranslations("business"), searchParams]);
  const certifications = await prisma.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { code: true, title: true, vendor: true } });
  const groups = groupByVendor(certifications.map((c) => ({ ...c, vendor: c.vendor ?? "" }))).map((g) => ({
    vendor: g.vendor.name,
    certifications: g.certifications.map(({ code, title }) => ({ code, title })),
  }));
  const names = new Intl.DisplayNames([locale], { type: "region" });
  const countries = COUNTRY_CODES.map((code) => ({ code, name: names.of(code) ?? code })).sort((a, b) => a.name.localeCompare(b.name, locale));
  // Opened from a certification's page ("Training a team?"): that certification is ticked.
  const wanted = typeof sp.certification === "string" && isCertificationCode(sp.certification) ? sp.certification : null;
  const preselected = wanted && certifications.some((c) => c.code === wanted) ? wanted : null;

  return (
    <article className="mx-auto max-w-5xl px-4 py-16" data-testid="business-page">
      <header className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">{t("eyebrow")}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{t("h1")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground text-pretty">{t("intro")}</p>
          <p className="mt-3 max-w-2xl text-muted-foreground text-pretty">{t("introAccess")}</p>
          <a href="#quote" className={buttonClasses("primary", "mt-6 inline-flex px-5 py-3")}>
            {t("cta")}
            <Icon name="arrow" className="size-4" />
          </a>
        </div>
        <aside className="rounded-2xl border border-border bg-muted/40 p-6" aria-labelledby="included">
          <h2 id="included" className="text-lg font-semibold">{t("includedTitle")}</h2>
          <ul className="mt-4 space-y-2">
            {INCLUDED.map((i) => (
              <li key={i} className="flex gap-2 text-sm">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success" />
                {t(`included${i}`)}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-2xl font-bold">{t("price")}</p>
        </aside>
      </header>

      <section aria-labelledby="how" className="mt-16">
        <h2 id="how" className="text-2xl font-bold tracking-tight">{t("howTitle")}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s} className="rounded-xl border border-border p-5">
              <span aria-hidden className="inline-flex size-8 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{s}</span>
              <h3 className="mt-3 font-semibold">{t(`step${s}Title`)}</h3>
              <p className="mt-1 text-sm text-muted-foreground text-pretty">{t(`step${s}`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="quote" aria-labelledby="quote-title" className="mt-16 scroll-mt-20 rounded-2xl border border-border p-6 sm:p-8">
        <h2 id="quote-title" className="text-2xl font-bold tracking-tight">{t("formTitle")}</h2>
        <p className="mt-1 mb-6 text-muted-foreground">{t("formSubtitle")}</p>
        <QuoteForm locale={locale} countries={countries} groups={groups} preselected={preselected} privacyHref="/privacy" messageMax={QUOTE_MESSAGE_MAX} />
      </section>

      <section aria-labelledby="faq" className="mt-16">
        <h2 id="faq" className="text-2xl font-bold tracking-tight">{t("faqTitle")}</h2>
        <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
          {FAQ.map((k) => (
            <div key={k} className="p-5">
              <dt className="font-semibold">{t(`faq${k}Q`)}</dt>
              <dd className="mt-2 text-muted-foreground text-pretty">{t(`faq${k}A`)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
