import type { Metadata } from "next";
import Link from "next/link";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { QuestionType } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { readSwitches } from "@/lib/settings";
import { freeExamQuota } from "@/lib/access";
import { publishedPosts } from "@/lib/blog";
import { landingFacts, type LandingCertification } from "@/lib/landing";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { BLOG_PATH, CERTIFICATIONS_PATH, blogPostPath, certificationPath, localizedPath } from "@/lib/i18n/routing";
import { SITE_NAME, activeCodes, jsonLd, publicPageMetadata, siteUrl } from "@/lib/seo";
import { activeCatalog, joinNames } from "@/lib/catalog";
import { VendorGroups } from "@/components/vendor-groups";
import { isPerformance, PerformanceBadge } from "@/components/performance";
import { isExerciseType } from "@/lib/exercises/grade";
import { EnglishOnlyBadge } from "@/components/english-only";
import { CorrectionPreview, CoursePreview, ExamPreview, MasteryPreview, OverviewPreview, QuizPreview, TerminalPreview, XpPreview } from "./landing-visuals";
import { Icon, type IconName } from "@/components/icon";
import { HomeVideoSection } from "@/components/home-video";
import { homeVideo, homeVideoJsonLd } from "@/lib/home-video";

export const dynamic = "force-dynamic";

async function pageLocale(): Promise<Locale> {
  const locale = await getLocale();
  return isLocale(locale) ? locale : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t, codes, catalog] = await Promise.all([pageLocale(), getTranslations("seo"), activeCodes(), activeCatalog()]);
  // Case studies and Yes/No series only when an active exam has them; the documentation of the vendors on sale.
  const features = [catalog.caseStudies && t("featureCaseStudies"), catalog.series && t("featureSeries"), t("featureReview")].filter(Boolean).join(", ");
  const docs = catalog.vendors.length ? joinNames(locale, catalog.vendors.map((v) => v.docsName)) : t("docsFallback");
  // Beyond a few certifications, their vendors rather than every code (titleCodes).
  const vendors = joinNames(locale, catalog.vendors.map((v) => v.name));
  return publicPageMetadata({ locale, path: "/", title: t("homeTitle", { codes, vendors }), description: t("homeDescription", { codes, vendors, features, docsNames: docs }), imageAlt: t("shareImageAlt") });
}

/** schema.org: who publishes the site, the site itself in the language of the page, and its presentation video. */
function structuredData(locale: Locale, description: string) {
  const video = homeVideo();
  const base = siteUrl();
  const home = base ? new URL(localizedPath(locale, "/"), base).href : undefined;
  const organization = `${base?.origin ?? ""}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": organization, name: SITE_NAME, ...(base && { url: base.origin }) },
      { "@type": "WebSite", name: SITE_NAME, description, inLanguage: locale, publisher: { "@id": organization }, ...(home && { url: home }) },
      ...(video ? [homeVideoJsonLd(video)] : []),
    ],
  };
}

const FORMATS = [...Object.values(QuestionType), "case_study"] as const;
const STEPS = [
  { key: "learn", icon: "book" },
  { key: "practice", icon: "clock" },
  { key: "review", icon: "chat" },
  { key: "pass", icon: "award" },
] as const satisfies readonly { key: string; icon: IconName }[];
const PRACTICE = [
  { key: "command", icon: "terminal" },
  { key: "manifest", icon: "file" },
  { key: "timed", icon: "clock" },
] as const satisfies readonly { key: string; icon: IconName }[];
const FULL = ["exams", "correction", "course", "progress"] as const;
const FAQ = ["account", "dumps", "score", "languages", "resume", "free", "several"] as const;

/** A section heading: a short label above, the title, an optional subtitle. */
function SectionHeading({ id, eyebrow, title, subtitle, dark = false }: Readonly<{ id: string; eyebrow: string; title: string; subtitle?: string; dark?: boolean }>) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={cn("text-sm font-semibold uppercase tracking-wider", dark ? "text-blue-300" : "text-primary")}>{eyebrow}</p>
      <h2 id={id} className={cn("mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl", dark && "text-white")}>{title}</h2>
      {subtitle && <p className={cn("mt-4 text-lg text-pretty", dark ? "text-slate-300" : "text-muted-foreground")}>{subtitle}</p>}
    </div>
  );
}

/** A card of the features grid. */
function Feature({ icon, title, text, className, children }: Readonly<{ icon: IconName; title: string; text: string; className?: string; children?: React.ReactNode }>) {
  return (
    <li className={cn("group flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-950/5", className)}>
      <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-900/20"><Icon name={icon} /></span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-muted-foreground text-pretty">{text}</p>
      {children && <div className="mt-6 flex flex-1 flex-col justify-end">{children}</div>}
    </li>
  );
}

/** "40–60" or "65": the number of questions of an exam. */
const questionRange = (exam: NonNullable<LandingCertification["exam"]>) => (exam.minQuestions === exam.maxQuestions ? String(exam.minQuestions) : `${exam.minQuestions}–${exam.maxQuestions}`);

/**
 * The public home page. Every figure (certifications, questions, chapters,
 * quizzes, exercises, case studies, exam formats, blog posts) is counted in
 * the database at request time, on the active certifications only; a figure
 * of 0 is not shown. No price: the pricing page states them.
 */
export default async function HomePage() {
  const t = await getTranslations("home");
  const tSeo = await getTranslations("seo");
  const tBlog = await getTranslations("blog");
  const video = homeVideo();
  const locale = await pageLocale();
  const format = await getFormatter();
  const session = await auth();
  const [facts, { signupOpen }, quota, blog] = await Promise.all([landingFacts(prisma), readSwitches(prisma), freeExamQuota(prisma), publishedPosts(prisma, locale)]);
  const { certifications, vendors: vendorFacts, totals } = facts;
  const blueprint = certifications.find((c) => c.exam)?.exam;
  const freeExams = quota === null ? null : t("freeExams", { count: quota });
  // The vendors of the certifications on offer: their documentation, their names.
  const vendors = vendorFacts.map((g) => g.vendor);
  const docsNames = vendors.length ? joinNames(locale, vendors.map((v) => v.docsName)) : t("docsOfficial");
  const vendorNames = vendors.length ? joinNames(locale, vendors.map((v) => v.name)) : t("vendorFallback");
  // Some certifications are prepared in English only (no French exam): said once, under the catalogue.
  const englishOnly = certifications.some((c) => !c.languages.includes("fr"));
  // The hands-on certifications (kubectl commands, YAML manifests), and their formats, only once one is on offer.
  const performance = certifications.filter((c) => isPerformance(c.format));
  const formats = FORMATS.filter((f) => !isExerciseType(f) || performance.length > 0);
  // One certification per vendor in the overview picture, then the others.
  const sampleCodes = [...new Set([...vendorFacts.map((g) => g.certifications[0]!.code), ...certifications.map((c) => c.code)])];
  const posts = blog.posts.slice(0, 3);
  const pricingPath = localizedPath(locale, "/pricing");
  const number = (n: number) => format.number(n);

  // The main call to action, the same in every section that offers one: a free account is needed for the free mock exam.
  let primary = { href: "/login", label: t("cta") };
  if (session) primary = { href: "/dashboard", label: t("ctaDashboard") };
  else if (signupOpen) primary = { href: "/signup", label: t("ctaSignup") };

  const stats = (
    [
      ["certifications", certifications.length],
      ["questions", totals.questions],
      ["chapters", totals.chapters],
      ["quizzes", totals.quizzes],
      ["exercises", totals.exercises],
      ["caseStudies", totals.caseStudies],
    ] as const
  )
    .filter(([, n]) => n > 0)
    .map(([key, n]) => [number(n), t(`stats.${key}`, { count: n })] as const);
  if (certifications.length > 0) stats.push(["FR · EN", t("stats.languages")]);

  return (
    <div className="overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData(locale, tSeo("siteDescription"))) }} />

      {/* Hero */}
      <section className="relative isolate">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_0%,var(--color-blue-100),transparent),radial-gradient(40%_40%_at_0%_20%,var(--color-indigo-50),transparent)]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-slate-200)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-slate-200)_45%,transparent)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-16 px-4 pb-24 pt-12 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div>
            {certifications.length > 0 && (
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-3 py-1 text-sm font-medium text-blue-900 shadow-sm backdrop-blur">
                <span aria-hidden className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full rounded-full bg-blue-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                {t("eyebrow", { count: certifications.length, vendors: vendorNames })}
              </p>
            )}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">{t("title")}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">{t("subtitle")}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href={primary.href} className={buttonClasses("primary", "px-5 py-3 text-base")}>{primary.label}<Icon name="arrow" className="size-4" /></Link>
              {!session && signupOpen && <Link href="/login" className={buttonClasses("secondary", "px-5 py-3 text-base")}>{t("cta")}</Link>}
              {certifications.length > 0 && (
                <Link href={localizedPath(locale, CERTIFICATIONS_PATH)} className={buttonClasses("ghost", "px-4 py-3 text-base text-muted-foreground hover:text-foreground")}>{t("ctaCatalog")}</Link>
              )}
            </div>
            {!session && (
              <div className="mt-5 max-w-xl text-sm text-muted-foreground">
                {signupOpen ? (
                  <>
                    <p className="flex items-center gap-2 font-medium text-foreground"><Icon name="check" className="size-4 shrink-0 text-success" />{t("reassurance")}</p>
                    <p className="mt-1 text-pretty">{t("accountNote")}</p>
                  </>
                ) : (
                  <p className="text-pretty">{t("closed")}</p>
                )}
              </div>
            )}
          </div>
          {blueprint && <ExamPreview blueprint={blueprint} />}
        </div>
      </section>

      {/* The content in figures */}
      {stats.length > 0 && (
        <section aria-label={t("statsLabel")} className="border-y border-border bg-muted/50">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-10 sm:grid-cols-3 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm text-muted-foreground text-pretty">{label}</dt>
                <dd className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent tabular-nums sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* The presentation video: a light player, nothing asked of YouTube before the click */}
      {video && (
        <HomeVideoSection
          video={video}
          eyebrow={t("videoEyebrow")}
          title={t("videoTitle")}
          languageNote={video.language === locale ? undefined : t("videoLanguage", { language: video.language })}
          playLabel={tBlog("videoPlay", { title: video.title })}
          notice={tBlog("videoNotice")}
          tagline={quota ? t("videoTagline", { count: quota }) : undefined}
        >
          <Link href={primary.href} className={buttonClasses("primary", "px-5 py-3 text-base")}>{primary.label}<Icon name="arrow" className="size-4" /></Link>
        </HomeVideoSection>
      )}

      {/* The vendors */}
      {vendorFacts.length > 0 && (
        <section aria-labelledby="vendors" className="mx-auto max-w-6xl px-4 pt-24">
          <SectionHeading id="vendors" eyebrow={t("vendorsEyebrow")} title={t("vendorsTitle")} subtitle={t("vendorsSubtitle")} />
          <ul className={cn("mt-14 grid gap-5 sm:grid-cols-2", vendorFacts.length >= 4 ? "lg:grid-cols-4" : vendorFacts.length === 3 && "lg:grid-cols-3")}>
            {vendorFacts.map((g) => {
              const lines = [
                g.questions > 0 && t("vendor.questions", { count: g.questions }),
                g.chapters > 0 && t("vendor.chapters", { count: g.chapters }),
                g.exercises > 0 && t("vendor.exercises", { count: g.exercises }),
                g.caseStudies > 0 && t("vendor.caseStudies", { count: g.caseStudies }),
              ].filter((l): l is string => Boolean(l));
              return (
                <li key={g.vendor.key} className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm">
                  <h3 className="text-lg font-semibold">{g.vendor.name}</h3>
                  <p className="text-sm font-medium text-primary">{t("vendor.certifications", { count: g.certifications.length })}</p>
                  {lines.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                      {lines.map((l) => <li key={l} className="flex items-center gap-2"><Icon name="check" className="size-4 shrink-0 text-success" />{l}</li>)}
                    </ul>
                  )}
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label={t("vendor.certifications", { count: g.certifications.length })}>
                    {g.certifications.map((c) => (
                      <li key={c.id} title={c.title} className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-800 ring-1 ring-blue-200">{c.code.toUpperCase()}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Features */}
      <section aria-labelledby="features" className="mx-auto max-w-6xl px-4 py-24">
        <SectionHeading id="features" eyebrow={t("featuresEyebrow")} title={t("featuresTitle")} subtitle={t("featuresSubtitle")} />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Feature icon="clock" title={t("features.exams")} text={t("features.examsText")} className="lg:col-span-2">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("formatsTitle")}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {formats.map((f) => (
                  <li key={f} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-900">{t(`formats.${f}`)}</li>
                ))}
              </ul>
            </div>
          </Feature>
          <Feature icon="chat" title={t("features.correction")} text={t("features.correctionText", { docsNames })}>
            <CorrectionPreview />
          </Feature>
          <Feature icon="book" title={t("features.course")} text={t("features.courseText")}>
            <CoursePreview />
          </Feature>
          <Feature icon="quiz" title={t("features.quiz")} text={t("features.quizText")}>
            <QuizPreview />
          </Feature>
          <Feature icon="gauge" title={t("features.readiness")} text={t("features.readinessText")}>
            <MasteryPreview />
          </Feature>
          <Feature icon="award" title={t("features.motivation")} text={t("features.motivationText")}>
            <XpPreview />
          </Feature>
          <Feature icon="stack" title={t("features.multi")} text={t("features.multiText")} className="md:col-span-2">
            {sampleCodes.length > 1 && <OverviewPreview codes={sampleCodes} />}
          </Feature>
        </ul>
      </section>

      {/* Hands-on exams: only once a performance-based certification has exercises */}
      {performance.length > 0 && totals.exercises > 0 && (
        <section aria-labelledby="practice" className="border-y border-border bg-muted/50">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">{t("practiceEyebrow")}</p>
              <h2 id="practice" className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t("practiceTitle")}</h2>
              <p className="mt-4 text-lg text-muted-foreground text-pretty">
                {t("practiceSubtitle", { codes: joinNames(locale, performance.map((c) => c.code.toUpperCase())) })}
              </p>
              <ul className="mt-8 space-y-6">
                {PRACTICE.map(({ key, icon }) => (
                  <li key={key} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-900/20"><Icon name={icon} /></span>
                    <div>
                      <h3 className="font-semibold">{t(`practice.${key}`)}</h3>
                      <p className="mt-1 text-muted-foreground text-pretty">{t(`practice.${key}Text`)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <TerminalPreview />
          </div>
        </section>
      )}

      {/* The journey */}
      <section aria-labelledby="steps" className="relative isolate overflow-hidden bg-slate-950 text-slate-100">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_srgb,var(--color-blue-600)_35%,transparent),transparent)]" />
        <div className="mx-auto max-w-6xl px-4 py-24">
          <SectionHeading id="steps" eyebrow={t("stepsEyebrow")} title={t("stepsTitle")} dark />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ key, icon }, i) => (
              <li key={key} className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/30"><Icon name={icon} /></span>
                  <span aria-hidden className="font-mono text-3xl font-bold text-white/15">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{t(`steps.${key}`)}</h3>
                <p className="mt-2 text-slate-300 text-pretty">{t(`steps.${key}Text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Catalogue */}
      {certifications.length > 0 && (
        <section id="certifications" aria-labelledby="catalog" className="scroll-mt-20 border-b border-border bg-muted/50">
          <div className="mx-auto max-w-6xl px-4 py-24">
            <SectionHeading id="catalog" eyebrow={t("catalogEyebrow")} title={t("catalogTitle", { count: certifications.length })} subtitle={t("catalogSubtitle", { vendors: vendorNames })} />
            {/* Grouped by vendor, with a filter, once several vendors are on offer: named, never a logo. */}
            <VendorGroups
              className="mt-12"
              groups={vendorFacts.map((g) => ({
                key: g.vendor.key,
                name: g.vendor.name,
                content: (
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {g.certifications.map((c) => (
                      <li key={c.id} className="relative flex flex-col gap-3 rounded-xl border border-border bg-background p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                        <div className="flex items-start gap-3">
                          <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 font-mono text-xs font-bold text-blue-800 ring-1 ring-blue-200">{c.code.toUpperCase()}</span>
                          <span className="min-w-0 text-sm font-medium leading-snug">
                            {/* The whole card is the link, to the page of the certification. */}
                            <Link href={localizedPath(locale, certificationPath(c.code))} className="after:absolute after:inset-0 after:rounded-xl hover:text-primary">{c.title}</Link>
                            {c.freeAccess && <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">{t("freeCertification")}</span>}
                            <EnglishOnlyBadge languages={c.languages} />
                            <PerformanceBadge format={c.format} />
                          </span>
                        </div>
                        {(c.exam || c.chapters > 0) && (
                          <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
                            {c.exam && <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="size-3.5" />{t("catalogExam", { duration: c.exam.durationMin, questions: questionRange(c.exam) })}</span>}
                            {c.chapters > 0 && <span className="inline-flex items-center gap-1.5"><Icon name="book" className="size-3.5" />{t("catalogCourse", { count: c.chapters })}</span>}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
            {englishOnly && <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-sm text-muted-foreground">
              <Icon name="globe" className="mt-0.5 size-4 shrink-0" />{t("catalogEnglish")}
            </p>}
          </div>
        </section>
      )}

      {/* The latest posts */}
      {posts.length > 0 && (
        <section aria-labelledby="blog" className="mx-auto max-w-6xl px-4 pt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">{t("blogEyebrow")}</p>
              <h2 id="blog" className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t("blogTitle")}</h2>
            </div>
            <Link href={localizedPath(locale, BLOG_PATH)} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary hover:underline">
              {t("blogAll")}<Icon name="arrow" className="size-4" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug} className="relative flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-950/5">
                <time dateTime={p.publishedAt.toISOString()} className="text-xs text-muted-foreground">{format.dateTime(p.publishedAt, { dateStyle: "long" })}</time>
                <h3 className="mt-2 font-semibold leading-snug">
                  {/* The whole card is the link. */}
                  <Link href={localizedPath(locale, blogPostPath(p.slug))} className="after:absolute after:inset-0 after:rounded-2xl">{p.title}</Link>
                </h3>
                {p.description && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>}
                {p.certifications.length > 0 && (
                  <p className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {p.certifications.map((code) => <span key={code} className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-semibold uppercase text-muted-foreground">{code}</span>)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Pricing: what is free, what the subscription adds; the prices are on the pricing page */}
      <section aria-labelledby="pricing" className="mx-auto max-w-6xl px-4 py-24">
        <SectionHeading id="pricing" eyebrow={t("pricingEyebrow")} title={t("pricingTitle")} subtitle={t("pricingSubtitle")} />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          <li className="flex flex-col rounded-3xl border border-border bg-background p-8 shadow-sm">
            <h3 className="text-lg font-semibold">{t("free")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("freeTerms")}</p>
            <ul className="mt-8 space-y-3 text-sm">
              {[freeExams, t("freeCorrection"), t("freeCourse"), t("freeProgress")].filter(Boolean).map((b) => (
                <li key={b} className="flex gap-3"><Icon name="check" className="size-5 shrink-0 text-success" />{b}</li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Link href={primary.href} className={buttonClasses("primary", "w-full py-2.5")}>{primary.label}</Link>
            </div>
          </li>
          <li className="relative flex flex-col rounded-3xl bg-gradient-to-b from-blue-600 to-indigo-700 p-px shadow-xl shadow-blue-900/20">
            <div className="flex flex-1 flex-col rounded-[calc(1.5rem-1px)] bg-background p-8">
              <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-0.5 text-xs font-semibold text-white shadow-sm">{t("popular")}</span>
              <h3 className="text-lg font-semibold">{t("fullTitle")}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t("fullTerms")}</p>
              <ul className="mt-8 space-y-3 text-sm">
                {FULL.map((k) => (
                  <li key={k} className="flex gap-3"><Icon name="check" className="size-5 shrink-0 text-primary" />{t(`full.${k}`)}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link href={pricingPath} className={buttonClasses("secondary", "w-full py-2.5")}>{t("pricingMore")}<Icon name="arrow" className="size-4" /></Link>
              </div>
            </div>
          </li>
        </ul>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="border-t border-border bg-muted/50">
        <div className="mx-auto max-w-3xl px-4 py-24">
          <h2 id="faq" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t("faqTitle")}</h2>
          <div className="mt-12 space-y-3">
            {FAQ.map((q) => (
              <details key={q} className="group rounded-2xl border border-border bg-background px-6 py-5 shadow-sm open:shadow-md [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-semibold">
                  {t(`faq.${q}Q`)}
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground text-pretty">{t(`faq.${q}A`, { exams: freeExams ?? "", vendors: vendorNames })}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-24">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 py-16 text-center text-white shadow-2xl shadow-blue-900/25 sm:px-12">
          <div aria-hidden className="absolute -right-20 -top-24 -z-10 size-80 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="absolute -bottom-28 -left-16 -z-10 size-72 rounded-full bg-indigo-400/30 blur-2xl" />
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t("finalTitle")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100 text-pretty">{t("finalText")}</p>
          <Link href={primary.href} className={cn(buttonClasses("secondary", "mt-9 border-transparent px-6 py-3 text-base text-primary shadow-lg"), "hover:bg-blue-50")}>
            {primary.label}<Icon name="arrow" className="size-4" />
          </Link>
          {!session && signupOpen && <p className="mt-4 text-sm text-blue-100">{t("reassurance")}</p>}
        </div>
      </section>
    </div>
  );
}
