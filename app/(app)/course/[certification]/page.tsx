import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { getCourseOutline, offerUrl } from "@/lib/course/read";
import { quizSummaries } from "@/lib/course/quiz";
import { QuizBadge } from "@/components/course/quiz-badge";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/course/progress-bar";
import { formatArg, PerformanceNotice } from "@/components/performance";
import { EnglishOnlyNotice } from "@/components/english-only";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";

export const metadata = { title: "Course" };
export const dynamic = "force-dynamic";

/** The outline of a course: modules, chapters, progress, where to resume, chapters to review. */
export default async function CourseOutlinePage({ params }: Readonly<{ params: Promise<{ certification: string }> }>) {
  const { certification } = await params;
  const user = await requireUser();
  const current = await getLocale();
  const locale = isLocale(current) ? current : defaultLocale;
  const outline = await getCourseOutline(prisma, { certification, viewer: { userId: user.id, isAdmin: user.role === "admin" }, locale });
  if (!outline) notFound();
  const quizzes = await quizSummaries(prisma, { userId: user.id, isAdmin: user.role === "admin" }, outline.certification.code);
  const t = await getTranslations("course");
  const code = outline.certification.code;
  const chapters = outline.modules.flatMap((m) => m.chapters);
  const weak = chapters.filter((c) => c.weak);
  const locked = chapters.filter((c) => c.locked).length;
  const first = chapters[0];

  const pct = outline.sections === 0 ? 0 : Math.round((outline.read / outline.sections) * 100);
  // Chapters numbered across the whole course.
  const position = new Map(chapters.map((c, i) => [c.code, i + 1]));

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="relative isolate overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-5 shadow-sm sm:p-8">
          <div aria-hidden className="absolute -top-20 -right-20 -z-10 size-64 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm"><Icon name="book" className="size-6" /></span>
              <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("title", { code: code.toUpperCase() })}</h1>
                <p className="mt-1 text-muted-foreground">{outline.certification.title}</p>
              </div>
            </div>
            <p className="shrink-0 text-3xl font-extrabold text-emerald-700 tabular-nums sm:text-right sm:text-4xl">
              {pct}<span className="text-lg font-semibold"> %</span>
              <span className="sr-only"> {t("percentRead", { pct })}</span>
            </p>
          </div>
          <ProgressBar className="mt-5" read={outline.read} total={outline.sections} label={t("progressLabel")} text={t("progress", { read: outline.read, total: outline.sections })} />
          {outline.resume && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link href={`/course/${code}/${outline.resume.chapter}#${outline.resume.section}`} className={buttonClasses("primary")} data-testid="course-resume">
                <Icon name="play" className="size-4" />
                {outline.read === 0 ? t("start") : t("resume", { chapter: outline.resume.chapterTitle })}
              </Link>
              {outline.read > 0 && <span className="text-sm text-muted-foreground">{t("resumeSection", { section: outline.resume.sectionTitle })}</span>}
            </div>
          )}
          {!outline.resume && first && !locked && <p className="mt-4 font-semibold text-success">{t("done")}</p>}
          {locked > 0 && (
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm" data-testid="course-locked-count">
              <Icon name="lock" className="size-4 text-muted-foreground" />
              <span>{t("lockedChapters", { n: locked })}</span>
              <Link href={offerUrl(code)} className="font-semibold text-primary underline">{t("unlock")}</Link>
            </p>
          )}
        </div>
        <EnglishOnlyNotice languages={outline.certification.languages} />
        <PerformanceNotice format={outline.certification.format} />
      </header>

      {weak.length > 0 && (
        <section aria-labelledby="weak-title" className="rounded-xl border border-amber-300/70 bg-amber-50 p-5" data-testid="course-weak">
          <h2 id="weak-title" className="flex items-center gap-2 font-semibold text-amber-950"><Icon name="target" className="size-5 text-amber-600" />{t("weakTitle", { format: formatArg(outline.certification.format) })}</h2>
          <p className="mt-1 text-sm text-amber-950/80">{t("weakText", { format: formatArg(outline.certification.format) })}</p>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {weak.map((c) => (
              <li key={c.code}><Link href={`/course/${code}/${c.code}`} className="inline-block rounded-full border border-amber-300 bg-white px-3 py-1 font-medium text-amber-900 hover:bg-amber-100">{c.title}</Link></li>
            ))}
          </ul>
        </section>
      )}

      {outline.modules.map((m, mi) => {
        const finished = m.chapters.filter((c) => c.sections.length > 0 && c.read === c.sections.length).length;
        return (
          <section key={m.code} aria-labelledby={`module-${m.code}`} className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-border pb-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">{t("module", { n: mi + 1 })}</p>
                <h2 id={`module-${m.code}`} className="text-lg font-semibold">{m.title}</h2>
              </div>
              <p className="text-xs text-muted-foreground">{t("chaptersDone", { done: finished, total: m.chapters.length })}</p>
            </div>
            <ol className="grid gap-3 md:grid-cols-2">
              {m.chapters.map((c) => {
                const done = c.sections.length > 0 && c.read === c.sections.length;
                const share = c.sections.length === 0 ? 0 : c.read / c.sections.length;
                return (
                  <li key={c.code} className="flex">
                    <Card
                      className={cn("flex w-full gap-4 p-4 transition-shadow hover:shadow-md", c.weak && "border-amber-400 bg-amber-50/40", done && "border-emerald-300/80", c.locked && "bg-muted/40")}
                      data-testid="course-chapter"
                    >
                      <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold tabular-nums", done ? "bg-emerald-600 text-white" : "bg-muted text-muted-foreground")}>
                        {done ? <Icon name="check" className="size-4" /> : position.get(c.code)}
                      </span>
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <Link href={`/course/${code}/${c.code}`} className="font-semibold text-foreground hover:text-primary hover:underline">{c.title}</Link>
                          <span className="flex flex-wrap gap-1.5 text-xs">
                            {c.status !== "published" && <span className="rounded-full bg-muted px-2 py-0.5 font-semibold">{t(`status_${c.status}`)}</span>}
                            {c.weak && <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">{t("weak")}</span>}
                            {c.locked && <span className="rounded-full bg-muted px-2 py-0.5 font-semibold"><span aria-hidden>🔒 </span>{t("locked")}</span>}
                            {done && <span className="rounded-full bg-green-100 px-2 py-0.5 font-semibold text-green-900">✓ {t("completed")}</span>}
                          </span>
                        </div>
                        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Icon name="clock" className="size-3.5" />
                          {t("minutes", { n: c.minutes })} · {t("sectionsRead", { read: c.read, total: c.sections.length })}
                        </p>
                        <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.round(share * 100)}%` }} />
                        </div>
                        {quizzes.has(c.code) && <QuizBadge summary={quizzes.get(c.code)!} href={`/course/${code}/${c.code}/quiz`} />}
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
