import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { expireOverdue } from "@/lib/exam/session";
import { DEFAULT_RECENT, getProgress, startingProgression, type Progress } from "@/lib/exam/results";
import type { Prisma } from "@prisma/client";
import type { Locale } from "@/lib/i18n/config";
import { ScoreLine } from "@/components/charts/score-line";
import { DomainBars } from "@/components/charts/domain-bars";
import { ReadinessCard } from "@/components/progress/readiness";
import { ProgressionCard } from "@/components/progress/progression";
import { OutcomeCard } from "@/components/progress/outcome-card";
import { latestOutcomeDay, listOutcomes } from "@/lib/progress/outcomes";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NewExamForm } from "./new-exam-form";
import { AccessBadge } from "./access-badge";
import { getAccessSummary } from "@/lib/access";
import { getCourseOutline, suggestedSections } from "@/lib/course/read";
import { CourseCard } from "./course-card";
import { OverviewCard } from "@/components/progress/overview-card";
import { progressOverview, selectedCertification } from "@/lib/progress/overview";
import { groupByVendor } from "@/lib/vendors";
import { BADGES } from "@/lib/progress/progression";
import { LevelHero } from "./level-hero";
import { formatArg, PerformanceNotice } from "@/components/performance";
import { EnglishOnlyBadge } from "@/components/english-only";
import { Icon } from "@/components/icon";
import { ExamDateCard, UpcomingExamDates } from "@/components/exam-date/exam-date-card";
import { dateBounds, examDatesOf } from "@/lib/exam-dates";

export const metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

/** Level of a certification: from its exams, else its starting level (chapter quizzes only). */
async function levelOf(progress: Progress, userId: string, code: string, structure: Prisma.JsonValue | undefined, locale: Locale) {
  const found = progress.progression.find((p) => p.certification === code);
  if (found) return found;
  return structure === undefined ? null : startingProgression(prisma, userId, code, structure, locale);
}

/**
 * The dashboard: the global indicator across certifications, then the
 * progress of one certification at a time (?certification=, else the latest
 * practised), so that it stays readable with many certifications.
 */
export default async function DashboardPage({ searchParams }: Readonly<{ searchParams: Promise<{ certification?: string | string[] }> }>) {
  const user = await requireUser();
  const sp = await searchParams;
  const t = await getTranslations("dashboard");
  const format = await getFormatter();
  await expireOverdue(prisma, user.id);

  const certifications = await prisma.certification.findMany({
    where: { active: true },
    orderBy: { code: "asc" },
    include: { blueprints: { where: { current: true } } },
  });
  const inProgress = await prisma.attempt.findMany({ where: { userId: user.id, status: "in_progress" }, include: { certification: true } });
  const recent = await prisma.attempt.findMany({
    where: { userId: user.id, status: { in: ["submitted", "expired"] } },
    include: { certification: true },
    orderBy: { submittedAt: "desc" },
    take: 10,
  });
  const progress = await getProgress(prisma, user.id, user.locale === "fr" ? "fr" : "en");
  const outcomes = await listOutcomes(prisma, user.id);
  const activeCodes = certifications.map((c) => c.code);
  // Only active certifications count: an inactive one is invisible everywhere.
  const overview = progressOverview({ ...progress, attempts: progress.attempts.filter((a) => activeCodes.includes(a.certification)) }, outcomes);
  const selected = selectedCertification(activeCodes, typeof sp.certification === "string" ? sp.certification : null, overview, inProgress.map((a) => a.certification.code));
  const shown = certifications.filter((c) => c.code === selected);
  const titles = Object.fromEntries(certifications.map((c) => [c.code, c.title]));
  const latestDay = latestOutcomeDay();
  const examDates = await examDatesOf(prisma, user.id);
  const bounds = dateBounds(new Date());
  const access = new Map((await getAccessSummary(prisma, user.id)).map((a) => [a.certification, a]));
  const viewer = { userId: user.id, isAdmin: user.role === "admin" };
  const courseLocale = user.locale === "fr" ? "fr" : "en";
  const courses = (
    await Promise.all(
      shown.map(async (c) => {
        const outline = await getCourseOutline(prisma, { certification: c.code, viewer, locale: courseLocale });
        return outline && { outline, suggestions: await suggestedSections(prisma, { certificationId: c.id, viewer, locale: courseLocale }) };
      }),
    )
  ).filter((o) => o !== null);

  // The banner: the level of the certification shown, from the first visit.
  const current = shown[0] ?? null;
  const currentBp = current?.blueprints[0];
  const currentHistory = progress.attempts.filter((a) => a.certification === current?.code);
  const currentProgression = current ? await levelOf(progress, user.id, current.code, currentBp?.structure, courseLocale) : null;
  const currentReadiness = progress.readiness.find((r) => r.certification === current?.code);
  const currentLast = currentHistory.at(-1);
  const currentBusy = inProgress.find((a) => a.certificationId === current?.id);
  const canStart = current && !currentBusy && access.get(current.code)?.examsLeft !== 0;
  const currentCourse = courses[0]?.outline;

  return (
    <div className="space-y-6">
      <LevelHero
        name={user.name ?? user.email}
        certification={current && { code: current.code, title: current.title, format: current.format }}
        progression={currentProgression}
        readiness={currentReadiness ? { index: currentReadiness.index, verdict: currentReadiness.verdict } : null}
        last={currentLast && currentBp ? { score: currentLast.scaledScore, max: currentBp.maxScore, passed: currentLast.passed } : null}
        exams={currentHistory.length}
        badges={currentProgression ? { earned: currentProgression.badges.length, total: BADGES.length } : null}
        picker={
          certifications.length > 1 && (
            <form method="get" className="flex flex-wrap items-end gap-2 lg:justify-end" data-testid="certification-picker">
              <div className="min-w-0 max-w-full">
                <label htmlFor="dashboard-certification" className="block text-xs font-medium text-blue-100">{t("chooseCertification")}</label>
                <select id="dashboard-certification" name="certification" defaultValue={selected ?? undefined} className="mt-1 w-full max-w-full rounded-lg border-0 bg-white px-3 py-2 text-sm text-foreground shadow-sm sm:w-72">
                  {/* Several vendors: one group per vendor, named. */}
                  {groupByVendor(certifications).map((g, _, groups) => {
                    const options = g.certifications.map((c) => <option key={c.code} value={c.code}>{c.code.toUpperCase()} — {c.title}</option>);
                    return groups.length > 1 ? <optgroup key={g.vendor.key} label={g.vendor.name}>{options}</optgroup> : options;
                  })}
                </select>
              </div>
              <Button type="submit" variant="glass">{t("show")}</Button>
            </form>
          )
        }
        actions={
          current && (
            <>
              {currentBusy && <Link href={`/exam/${currentBusy.id}`} className={buttonClasses("light")}><Icon name="play" className="size-4" />{t("resume")}</Link>}
              {canStart && <a href="#new-exam" className={buttonClasses("light")}><Icon name="play" className="size-4" />{t("newExam", { format: formatArg(current.format) })}</a>}
              {currentCourse && <Link href={`/course/${currentCourse.certification.code}`} className={buttonClasses("glass")}><Icon name="book" className="size-4" />{t("openCourse")}</Link>}
            </>
          )
        }
      />

      {inProgress.map((a) => (
        <Card key={a.id} className="flex flex-wrap items-center justify-between gap-4 border-primary/40 bg-blue-50/70" data-testid="in-progress">
          <p className="flex items-center gap-3 font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white"><Icon name="clock" className="size-4" /></span>
            <span>
              {t("inProgress")} — <span className="font-mono uppercase">{a.certification.code}</span>
              {!a.startedAt && <span className="font-normal text-muted-foreground"> ({t("notStarted")})</span>}
            </span>
          </p>
          <Link href={`/exam/${a.id}`} className={buttonClasses("primary")}>{t("resume")}</Link>
        </Card>
      ))}

      <UpcomingExamDates dates={[...examDates.values()].filter((d) => activeCodes.includes(d.certification))} today={bounds.today} />

      {overview.rows.length > 0 && <OverviewCard overview={overview} selected={selected} titles={titles} />}

      <div className={courses.length > 0 ? "grid items-start gap-6 lg:grid-cols-2" : "grid gap-6"}>
      {shown.map((c) => {
        const bp = c.blueprints[0];
        const busy = inProgress.some((a) => a.certificationId === c.id);
        return (
          <Card key={c.id} id="new-exam" className="scroll-mt-20">
            <h2 className="mb-1 flex flex-wrap items-center gap-2 font-semibold">
              <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white"><Icon name="quiz" className="size-4" /></span>
              {t("newExamFor", { code: c.code.toUpperCase(), format: formatArg(c.format) })}<EnglishOnlyBadge languages={c.languages} />
            </h2>
            <PerformanceNotice format={c.format} className="mb-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900" />
            {bp && (
              <p className="mb-4 text-sm text-muted-foreground">
                {c.title} — {bp.durationMin} min, {bp.minQuestions}–{bp.maxQuestions} questions, {bp.passScore}/{bp.maxScore}
              </p>
            )}
            {access.get(c.code) && <AccessBadge access={access.get(c.code)!} certification={c.code} certificationFormat={c.format} />}
            {!busy && access.get(c.code)?.examsLeft !== 0 && <NewExamForm code={c.code} defaultLocale={user.locale} format={c.format} />}
          </Card>
        );
      })}

      {courses.map(({ outline, suggestions }) => <CourseCard key={outline.certification.code} outline={outline} suggestions={suggestions} />)}
      </div>

      {shown.map((c) => (
        <ExamDateCard key={c.id} certification={c.code} source="dashboard" answer={examDates.get(c.code)} bounds={bounds} place="dashboard" />
      ))}

      {shown.map((c) => {
        const history = progress.attempts.filter((a) => a.certification === c.code);
        if (history.length === 0) return null;
        // Scores only make sense against the certification's own blueprint (data, never a default).
        const bp = c.blueprints[0];
        if (!bp) return null;
        const max = bp.maxScore;
        const pass = bp.passScore;
        const last = history.at(-1)!;
        const ready = progress.readiness.find((r) => r.certification === c.code);
        const levels = progress.domainLevels.filter((d) => d.certification === c.code);
        const progression = progress.progression.find((p) => p.certification === c.code);
        const domainTitles = Object.fromEntries(levels.map((d) => [d.code, d.title]));
        return (
          <div key={`p-${c.id}`} className="grid gap-6 lg:grid-cols-3">
            {ready && (
              <div className="lg:col-span-3">
                <ReadinessCard
                  readiness={ready}
                  bands={[ready.config.bands.progressing, ready.config.bands.almost, ready.config.bands.ready]}
                  weights={ready.config.weights}
                  domainTitles={domainTitles}
                  format={c.format}
                />
              </div>
            )}
            {progression && (
              <div className="lg:col-span-3">
                <ProgressionCard progression={progression} rules={progression.config} domainTitles={domainTitles} certificationFormat={c.format} />
              </div>
            )}
            <div className="lg:col-span-3">
              <OutcomeCard certification={c.code} maxScore={max} passScore={pass} today={latestDay} outcomes={outcomes.filter((o) => o.certification === c.code)} />
            </div>
            <Card>
              <h2 className="text-sm text-muted-foreground">{t("lastScore")} — <span className="font-mono uppercase">{c.code}</span></h2>
              <p className="mt-2 text-4xl font-bold tabular-nums" data-testid="last-score">{last.scaledScore}<span className="text-lg text-muted-foreground"> / {max}</span></p>
              <p className={"mt-1 font-semibold " + (last.passed ? "text-success" : "text-danger")}>{last.passed ? `✓ ${t("passed")}` : `✗ ${t("failed")}`}</p>
            </Card>
            <Card className="lg:col-span-2">
              <h2 className="mb-2 font-semibold">{t("progress")}</h2>
              <ScoreLine
                label={t("progress")}
                max={max}
                threshold={pass}
                points={history.map((a) => ({
                  x: format.dateTime(new Date(a.submittedAt), { day: "2-digit", month: "2-digit" }),
                  score: a.scaledScore,
                  title: `${format.dateTime(new Date(a.submittedAt), { dateStyle: "medium", timeStyle: "short" })} — ${a.scaledScore} / ${max}`,
                }))}
              />
              <details className="mt-2 text-sm">
                <summary className="cursor-pointer text-muted-foreground">{t("scoreTable")}</summary>
                <table className="mt-2 w-full text-left">
                  <tbody>
                    {history.map((a) => (
                      <tr key={a.id} className="border-b border-border">
                        <td className="py-1">{format.dateTime(new Date(a.submittedAt), { dateStyle: "medium", timeStyle: "short" })}</td>
                        <td className="font-semibold">{a.scaledScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            </Card>
            <Card className="lg:col-span-3">
              <h2 className="mb-4 font-semibold">{t("levels", { n: ready?.config.recent ?? DEFAULT_RECENT })}</h2>
              <DomainBars rows={levels.map((d) => ({ key: d.code, title: d.title, score: d.scaledScore }))} max={max} threshold={pass} thresholdLabel={t("passMark")} />
            </Card>
          </div>
        );
      })}

      <Card className="overflow-x-auto">
        <h2 className="mb-4 font-semibold">{t("recent")}</h2>
        {recent.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            <p>{t("noAttempts")}</p>
            {/* A first visit: where to start. */}
            {shown.length > 0 && inProgress.length === 0 && (
              <p className="mt-2">
                {t("startHint")}{" "}
                <a href="#new-exam" className="font-medium text-primary underline">{t("startLink")}</a>
              </p>
            )}
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs tracking-wide text-muted-foreground uppercase">
                <th scope="col" className="py-2 font-medium">{t("date")}</th>
                <th scope="col" className="font-medium">Certification</th>
                <th scope="col" className="font-medium">{t("score")}</th>
                <th scope="col" className="font-medium">{t("status")}</th>
                <th scope="col" className="font-medium"><span className="sr-only">{t("viewResults")}</span></th>
              </tr>
            </thead>
            <tbody>
              {recent.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="py-2.5">{a.submittedAt ? format.dateTime(a.submittedAt, { dateStyle: "medium", timeStyle: "short" }) : "—"}</td>
                  <td className="font-mono uppercase">{a.certification.code}</td>
                  <td className="font-semibold">{a.scaledScore}</td>
                  <td><span className={"rounded-full px-2 py-0.5 text-xs font-semibold " + (a.passed ? "bg-success/10 text-success" : "bg-danger/10 text-danger")}>{a.passed ? t("passed") : t("failed")}</span></td>
                  <td className="text-right"><Link href={`/results/${a.id}`} className="font-medium text-primary hover:underline">{t("viewResults")} →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
