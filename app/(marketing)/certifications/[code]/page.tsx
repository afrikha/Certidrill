import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { readSwitches } from "@/lib/settings";
import { freeExamQuota } from "@/lib/access";
import { getOffers, onlineOffer } from "@/lib/access/offers";
import { pricesByCertification } from "@/lib/billing/prices";
import { pageCurrency } from "@/lib/billing/page-currency";
import { certificationPage, type CertificationPageData } from "@/lib/certification-page";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { BLOG_PATH, BUSINESS_PATH, CERTIFICATIONS_PATH, blogPostPath, certificationPath, isCertificationCode, localizedPath } from "@/lib/i18n/routing";
import { SITE_NAME, jsonLd, publicPageMetadata, siteUrl } from "@/lib/seo";
import { vendorOf } from "@/lib/vendors";
import { buttonClasses } from "@/components/ui/button";
import { PerformanceBadge } from "@/components/performance";
import { Icon } from "@/components/icon";
import { publicSamples } from "@/lib/public-samples-view";
import { PublicSamples } from "@/components/certifications/public-samples";
import { certificationJsonLd } from "@/lib/certification-jsonld";
import { certificationTitle, fitDescription } from "@/lib/certification-meta";
import { examFactsOf, pageNotesOf } from "@/lib/certification-data";

// Read in the database at each request: the catalogue changes without a new build.
export const dynamic = "force-dynamic";

/** The line under the title of the domains, by PageNotes.domains. */
const DOMAINS_SUBTITLE = { official: "domainsSubtitle", reworded: "domainsSubtitleReworded", own: "domainsSubtitleOwn" } as const;

type Params = { params: Promise<{ code: string }> };

async function pageLocale(): Promise<Locale> {
  const locale = await getLocale();
  return isLocale(locale) ? locale : defaultLocale;
}

/** The page, once per request (metadata and page); null for an invalid code. */
const load = cache(async (code: string, locale: Locale) => (isCertificationCode(code) ? certificationPage(prisma, code, locale) : null));

/** "40–60" or "65": the number of questions of an exam. */
const questionRange = (exam: NonNullable<CertificationPageData["exam"]>) => (exam.minQuestions === exam.maxQuestions ? String(exam.minQuestions) : `${exam.minQuestions}–${exam.maxQuestions}`);

export async function generateMetadata({ params }: Readonly<Params>): Promise<Metadata> {
  const [{ code }, locale] = await Promise.all([params, pageLocale()]);
  const page = await load(code, locale);
  if (!page?.languages.includes(locale)) return {};
  const [t, tSeo, quota] = await Promise.all([getTranslations("certificationPage"), getTranslations("seo"), freeExamQuota(prisma)]);
  const name = page.code.toUpperCase();
  const values = { code: name, title: page.title };
  const free = quota !== null && quota > 0 ? "yes" : "no";
  const description = page.exam
    ? fitDescription((["metaDescriptionXl", "metaDescriptionL", "metaDescriptionM", "metaDescriptionS"] as const).map((k) => t(k, { ...values, bank: page.questions, duration: page.exam!.durationMin, free })))
    : t("metaDescriptionNoExam", values);
  const title = certificationTitle({ full: t("metaTitle", values), short: t("metaTitleShort", values), generic: t("metaTitleGeneric", values) });
  return publicPageMetadata({
    locale,
    path: certificationPath(page.code),
    title: title.absolute ? { absolute: title.text } : title.text,
    description,
    imageAlt: tSeo("shareImageAlt"),
    languages: page.languages,
  });
}

/** An absolute URL of the site (the path alone when its address is unknown). */
function absolute(path: string) {
  const base = siteUrl();
  return base ? new URL(path, base).href : path;
}

/** The price of full access to this certification, in the visitor's currency; null when nothing is on sale. */
async function accessPrice(code: string, userId: string | undefined, money: (cents: number, currency: string) => string, perMonth: (price: string) => string) {
  const currency = await pageCurrency(userId);
  const offer = onlineOffer(await getOffers(prisma, currency));
  if (!offer) return null;
  const price = (await pricesByCertification(prisma, offer.code, currency)).find((p) => p.code === code);
  if (!price) return null;
  const amount = money(price.amountCents, price.currency);
  const monthly = offer.kind === "monthly";
  return { label: monthly ? perMonth(amount) : amount, amountCents: price.amountCents, currency: price.currency, monthly };
}

/**
 * The public page of an active certification: its exam (format, domains and
 * their weights), its course, what a free account gives and the price of full
 * access, all read in the database. Every certification has a page in every
 * language of the site: when its exam is in English only, the page says so
 * and shows its questions in English. Unknown, invalid or inactive: not found.
 */
export default async function CertificationPage({ params }: Readonly<Params>) {
  const [{ code }, locale] = await Promise.all([params, pageLocale()]);
  const page = await load(code, locale);
  if (!page) notFound();

  const [t, tHome, tOffer, format, session] = await Promise.all([
    getTranslations("certificationPage"),
    getTranslations("home"),
    getTranslations("offer"),
    getFormatter(),
    auth(),
  ]);
  const money = (cents: number, currency: string) => format.number(cents / 100, { style: "currency", currency: currency.toUpperCase() });
  const [{ signupOpen }, quota, price, samples] = await Promise.all([
    readSwitches(prisma),
    freeExamQuota(prisma),
    accessPrice(page.code, session?.user?.id, money, (amount) => tOffer("perMonth", { price: amount })),
    publicSamples(prisma, { id: page.id, languages: page.examLanguages }, locale),
  ]);
  const name = page.code.toUpperCase();
  const vendor = vendorOf(page.vendor);
  const { exam } = page;
  const chapters = page.course.reduce((n, m) => n + m.chapters.length, 0);
  const percent = (w: number) => format.number(w, { style: "percent", maximumFractionDigits: 0 });
  const weight = (d: { weightMin: number; weightMax: number }) => (d.weightMin === d.weightMax ? percent(d.weightMin) : t("weightRange", { min: percent(d.weightMin), max: percent(d.weightMax) }));
  // On the scale of its blueprint ("700 out of 1000", "75 out of 100"): nothing tells a percentage from a scaled score.
  const passScore = exam ? t("passScoreValue", { pass: exam.passScore, max: exam.maxScore }) : null;
  const notes = pageNotesOf(page.code);
  // The real exam as its vendor states it (lib/certification-data/exam-facts.json): a value not checked is not shown.
  const official = examFactsOf(page.code);
  // Without a published passing score, the score of the blueprint is Certidrill's practice threshold: named as such.
  const publishedScore = Boolean(official?.passingScore);
  const languages = page.examLanguages.includes("fr") ? "both" : "en";
  // Questions and course in English while the page is in another language: said under the introduction.
  const englishOnly = !page.examLanguages.includes(locale);
  const pricingPath = `${localizedPath(locale, "/pricing")}?certification=${page.code}`;

  // The main call to action, as on the home page: a free account is needed for the free mock exam.
  let primary = { href: "/login", label: t("ctaSignIn") };
  if (session) primary = { href: "/dashboard", label: t("ctaDashboard") };
  else if (signupOpen) primary = { href: `/signup?certification=${page.code}`, label: t("cta") };

  const facts = exam
    ? ([
        [t("duration"), t("durationValue", { minutes: exam.durationMin })],
        [t("questions"), questionRange(exam)],
        [t(publishedScore ? "passScore" : "practiceScore"), passScore],
        [t(notes.moreLanguages ? "practiceLanguages" : "examLanguages"), t("languagesValue", { languages })],
      ] as const)
    : [];
  const officialFacts = official
    ? ([
        official.price && [t("officialPrice"), format.number(official.price.amount, { style: "currency", currency: official.price.currency, maximumFractionDigits: official.price.amount % 1 === 0 ? 0 : 2 })],
        official.deliveredBy && [t("deliveredBy"), official.deliveredBy],
        official.validityMonths && [t("validity"), official.validityMonths % 12 === 0 ? t("validityYears", { years: official.validityMonths / 12 }) : t("validityMonths", { months: official.validityMonths })],
      ].filter((f): f is [string, string] => Boolean(f)))
    : [];
  const faq = [
    exam && { q: t("faqQuestionsQ", { code: name }), a: t("faqQuestionsA", { questions: questionRange(exam), duration: exam.durationMin }) },
    exam && { q: t("faqPassQ", { code: name }), a: publishedScore ? t("faqPassA", { score: t("faqPassScore", { pass: exam.passScore, max: exam.maxScore }) }) : t("faqPracticeA", { pass: exam.passScore, max: exam.maxScore }) },
    quota !== null && { q: t("faqFreeQ", { code: name }), a: t("faqFreeA", { count: quota }) },
    { q: t("faqDumpsQ"), a: t(notes.ownOutline ? "faqDumpsPublicA" : "faqDumpsA") },
  ].filter((item): item is { q: string; a: string } => Boolean(item));

  const homePath = localizedPath(locale, "/");
  const hubPath = localizedPath(locale, CERTIFICATIONS_PATH);
  const pagePath = localizedPath(locale, certificationPath(page.code));
  const minutes = page.course.reduce((n, m) => n + m.chapters.reduce((k, c) => k + c.minutes, 0), 0);
  const structuredData = certificationJsonLd({
    urls: { home: absolute(homePath), hub: absolute(hubPath), page: absolute(pagePath), site: siteUrl()?.origin ?? null },
    names: { home: t("home"), hub: t("hub"), code: name, siteName: SITE_NAME },
    faq,
    course: { name: t("courseTitle", { code: name }), description: t("intro", { code: name }), inLanguage: englishOnly ? "en" : locale, minutes },
    offer: price && { amountCents: price.amountCents, currency: price.currency, monthly: price.monthly, url: absolute(pricingPath) },
  });

  return (
    <article className="mx-auto max-w-5xl px-4 py-16" data-testid="certification-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <nav aria-label={t("breadcrumb")} className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href={homePath} className="text-primary hover:underline">{t("home")}</Link></li>
          <li aria-hidden>/</li>
          <li><Link href={hubPath} className="text-primary hover:underline">{t("hub")}</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page">{name}</li>
        </ol>
      </nav>

      <header className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">{vendor.name}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{t("h1", { code: name })}</h1>
          <p className="mt-3 text-xl font-medium text-pretty">
            {page.title}
            <PerformanceBadge format={page.format} />
          </p>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground text-pretty">{t("intro", { code: name })}</p>
          {englishOnly && <p className="mt-3 max-w-2xl text-muted-foreground text-pretty" data-testid="english-only">{notes.moreLanguages ? t("englishOnlyForNow", { code: name, french: notes.moreLanguages === "with-french" ? "yes" : "no" }) : t("englishOnly", { code: name })}</p>}
        </div>
        <aside className="rounded-2xl border border-border bg-muted/40 p-6" aria-label={t("benefitsTitle")}>
          {quota !== null && <p className="flex gap-2 font-medium"><Icon name="check" className="mt-0.5 size-5 shrink-0 text-success" />{t("freeExams", { count: quota })}</p>}
          {price && <p className="mt-2 flex gap-2 text-sm text-muted-foreground" data-testid="certification-price"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-primary" />{t("price", { price: price.label })}</p>}
          <div className="mt-6 flex flex-col gap-2">
            <Link href={primary.href} className={buttonClasses("primary", "px-4 py-2.5")}>{primary.label}<Icon name="arrow" className="size-4" /></Link>
            <Link href={pricingPath} className={buttonClasses("secondary", "px-4 py-2.5")}>{t("pricingLink")}</Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground" data-testid="team-quote">
            {t.rich("teamQuote", { link: (chunks) => <Link href={`${localizedPath(locale, BUSINESS_PATH)}?certification=${page.code}`} className="font-medium text-primary hover:underline">{chunks}</Link> })}
          </p>
        </aside>
      </header>

      {exam && (
        <section aria-labelledby="exam" className="mt-16">
          <h2 id="exam" className="text-2xl font-bold tracking-tight">{t("examTitle", { code: name })}</h2>
          <p className="mt-2 text-muted-foreground">{t("examSubtitle")}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse justify-end rounded-xl border border-border p-4">
                <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
                <dd className="text-xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {exam.formats.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t("formats")}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {exam.formats.map((f) => <li key={f} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-900">{tHome(`formats.${f}`)}</li>)}
              </ul>
            </div>
          )}
          {official && (officialFacts.length > 0 || official.renewal || official.prerequisites || page.prerequisites.length > 0) && (
            <div className="mt-8 rounded-xl border border-border p-5" data-testid="exam-facts">
              {officialFacts.length > 0 && (
                <dl className="grid gap-4 sm:grid-cols-3">
                  {officialFacts.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="mt-1 font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {official.renewal && (
                <div className="mt-4 text-sm">
                  <p className="font-semibold">{t("renewal")}</p>
                  <p className="mt-1 text-pretty">{official.renewal[locale]}</p>
                </div>
              )}
              {(official.prerequisites || page.prerequisites.length > 0) && (
                <div className="mt-4 text-sm">
                  <p className="font-semibold">{t("prerequisites")}</p>
                  {official.prerequisites && <p className="mt-1 text-pretty">{official.prerequisites[locale]}</p>}
                  {page.prerequisites.length > 0 && (
                    <p className="mt-1">
                      {t("prerequisitePages")}{" "}
                      {page.prerequisites.map((c, i) => (
                        <span key={c.code}>
                          {i > 0 && ", "}
                          <Link href={localizedPath(locale, certificationPath(c.code))} className="font-medium text-primary hover:underline">{c.code.toUpperCase()}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              )}
              {official.lastChecked && official.sources.length > 0 && (
                <p className="mt-4 text-xs text-muted-foreground">
                  {t("factsChecked", { date: format.dateTime(new Date(`${official.lastChecked}T00:00:00Z`), { dateStyle: "long", timeZone: "UTC" }) })}{" "}
                  {official.sources.map((url, i) => (
                    <span key={url}>
                      {i > 0 && ", "}
                      <a href={url} rel="noopener" target="_blank" className="underline">{new URL(url).hostname}</a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {exam && exam.domains.length > 0 && (
        <section aria-labelledby="domains" className="mt-16">
          <h2 id="domains" className="text-2xl font-bold tracking-tight">{t("domainsTitle")}</h2>
          <p className="mt-2 text-muted-foreground text-pretty">{t(DOMAINS_SUBTITLE[notes.domains])}</p>
          <table className="mt-6 w-full text-left text-sm" data-testid="certification-domains">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th scope="col" className="py-2 pr-4 font-medium">{t("domain")}</th>
                <th scope="col" className="py-2 text-right font-medium">{t("weight")}</th>
              </tr>
            </thead>
            <tbody>
              {exam.domains.map((d) => (
                <tr key={d.code} className="border-b border-border">
                  <th scope="row" className="py-3 pr-4 font-medium">{d.title}</th>
                  <td className="py-3 text-right tabular-nums whitespace-nowrap">{weight(d)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {samples.length > 0 && (
        <PublicSamples
          code={page.code}
          vendor={page.vendor}
          // The domain as the table above names it (translated even when the exam is in English only).
          samples={samples.map((s) => ({ ...s, domain: exam?.domains.find((d) => d.code === s.domainCode)?.title ?? s.domain }))}
          total={page.questions}
          pageLocale={locale}
          // A visitor without an account is offered the free mock exam the samples lead to.
          cta={!session && quota !== null && quota > 0 && signupOpen ? { href: primary.href, label: t("samplesCtaFree") } : primary}
        />
      )}

      <section aria-labelledby="benefits" className="mt-16">
        <h2 id="benefits" className="text-2xl font-bold tracking-tight">{t("benefitsTitle")}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[t("benefitBank", { count: page.questions }), t("benefitTimed"), t("benefitCorrection", { docs: vendor.docsName }), t("benefitProgress")].map((b) => (
            <li key={b} className="flex gap-3 rounded-xl border border-border p-4"><Icon name="check" className="size-5 shrink-0 text-primary" />{b}</li>
          ))}
        </ul>
      </section>

      {chapters > 0 && (
        <section aria-labelledby="course" className="mt-16">
          <h2 id="course" className="text-2xl font-bold tracking-tight">{t("courseTitle", { code: name })}</h2>
          <p className="mt-2 text-muted-foreground text-pretty">{t("courseSubtitle", { count: chapters })}</p>
          <ol className="mt-6 grid gap-6 md:grid-cols-2" data-testid="certification-course">
            {page.course.map((m) => (
              <li key={m.module} className="rounded-xl border border-border p-5">
                <h3 className="font-semibold">{m.module}</h3>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {m.chapters.map((c) => (
                    <li key={c.code} className="flex items-baseline justify-between gap-3">
                      <span className="text-pretty">
                        {c.title}
                        {c.free && <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">{t("freeChapter")}</span>}
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{t("chapterMinutes", { minutes: c.minutes })}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="faq" className="mt-16">
        <h2 id="faq" className="text-2xl font-bold tracking-tight">{t("faqTitle", { code: name })}</h2>
        <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
          {faq.map(({ q, a }) => (
            <div key={q} className="p-5">
              <dt className="font-semibold">{q}</dt>
              <dd className="mt-2 text-muted-foreground text-pretty">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {page.related.length > 0 && (
        <section aria-labelledby="related" className="mt-16">
          <h2 id="related" className="text-2xl font-bold tracking-tight">{t("relatedTitle")}</h2>
          <p className="mt-2 text-muted-foreground">{t("relatedSubtitle", { code: name })}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-testid="related-certifications">
            {page.related.map((r) => (
              <li key={r.code}>
                <Link href={localizedPath(locale, certificationPath(r.code))} className="flex h-full flex-col rounded-xl border border-border p-4 transition-colors hover:border-primary">
                  <span className="font-mono text-sm font-semibold text-primary">{r.code.toUpperCase()}</span>
                  <span className="mt-1 text-sm text-pretty">{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {page.articles.length > 0 && (
        <section aria-labelledby="articles" className="mt-16">
          <h2 id="articles" className="text-2xl font-bold tracking-tight">{t("articlesTitle", { code: name })}</h2>
          <ul className="mt-6 space-y-3" data-testid="certification-articles">
            {page.articles.map((a) => (
              <li key={a.slug} className="rounded-xl border border-border p-4">
                <Link href={localizedPath(locale, blogPostPath(a.slug))} className="font-semibold text-primary hover:underline">{a.title}</Link>
                <p className="mt-1 text-sm text-muted-foreground text-pretty">{a.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href={`${localizedPath(locale, BLOG_PATH)}?certification=${page.code}`} className="text-primary hover:underline">{t("allArticles", { code: name })}</Link>
          </p>
        </section>
      )}

      <aside className="mt-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center text-white">
        <p className="text-2xl font-bold tracking-tight text-balance">{t("h1", { code: name })}</p>
        {quota !== null && <p className="mt-2 text-blue-100">{t("freeExams", { count: quota })}</p>}
        <Link href={primary.href} className={buttonClasses("secondary", "mt-6 inline-flex px-5 py-3 text-foreground")}>{primary.label}</Link>
      </aside>
    </article>
  );
}
