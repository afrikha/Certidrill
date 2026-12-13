import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { getAttemptProgress, getAttemptResults } from "@/lib/exam/results";
import { SessionError } from "@/lib/exam/session";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DomainBars } from "@/components/charts/domain-bars";
import { Celebration } from "@/components/progress/celebration";
import { ReadinessChange } from "@/components/progress/readiness-change";
import { XpGainCard } from "@/components/progress/xp-gain";
import { xpStart } from "@/lib/progress/celebration";
import { chaptersForDomains } from "@/lib/course/read";
import { vendorOf } from "@/lib/vendors";
import { PerformanceNotice } from "@/components/performance";
import { EnglishOnlyNotice } from "@/components/english-only";
import { ExamDateCard } from "@/components/exam-date/exam-date-card";
import { dateBounds, examDatesOf } from "@/lib/exam-dates";

export const metadata = { title: "Results" };
export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  const user = await requireUser();
  let r;
  try {
    r = await getAttemptResults(prisma, { attemptId: id, userId: user.id, locale: user.locale === "fr" ? "fr" : "en" });
  } catch (err) {
    if (err instanceof SessionError && err.code === "not_found") notFound();
    if (err instanceof SessionError && err.code === "not_started") redirect(`/exam/${id}`);
    throw err;
  }
  const { readiness: change, progression } = await getAttemptProgress(prisma, { attemptId: r.id, userId: user.id, locale: r.locale });
  const t = await getTranslations("results");
  const tCourse = await getTranslations("course");
  const tVendor = await getTranslations("vendors");
  // For each domain below the pass mark: the chapters of the course to review.
  const weak = r.domains.filter((d) => d.scaledScore < r.passScore);
  const certification = await prisma.certification.findUniqueOrThrow({ where: { code: r.certification.code }, select: { id: true } });
  const toReview = await chaptersForDomains(prisma, {
    certificationId: certification.id,
    domains: weak.map((d) => d.key),
    viewer: { userId: user.id, isAdmin: user.role === "admin" },
    locale: r.locale,
  });
  const review = weak.filter((d) => (toReview.get(d.key) ?? []).length > 0);
  // Under the score and the domains: when is the real exam? (spec « date d'examen » A1)
  const examDate = (await examDatesOf(prisma, user.id)).get(r.certification.code);
  const minutes = Math.round(r.timeUsedMs / 60_000);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t("title")} — <span className="font-mono uppercase">{r.certification.code}</span></h1>
      <EnglishOnlyNotice languages={r.certification.languages} />
      <PerformanceNotice format={r.certification.format} locale={r.locale} />
      <Card className="flex flex-wrap items-center gap-8">
        <div>
          <p className="text-sm text-muted-foreground">{t("score")}</p>
          <p className="text-5xl font-bold tabular-nums" data-testid="scaled-score">
            {r.scaledScore}<span className="text-2xl text-muted-foreground"> / {r.maxScore}</span>
          </p>
        </div>
        <div>
          <p className={"text-2xl font-bold " + (r.passed ? "text-success" : "text-danger")} data-testid="verdict">
            {r.passed ? `✓ ${t("passed")}` : `✗ ${t("failed")}`}
          </p>
          <p className="text-sm text-muted-foreground">{t("passMark", { n: r.passScore })}</p>
        </div>
        <ul className="text-sm text-muted-foreground">
          <li>{t(`status_${r.status}`)}</li>
          <li>{t("timeUsed", { used: minutes, total: r.durationMin })}</li>
          <li>{t("points", { earned: r.earned, possible: r.possible })}</li>
        </ul>
      </Card>

      {(change || progression) && (
        <Celebration id={r.id}>
          {change && <ReadinessChange {...change} format={r.certification.format} domainTitles={Object.fromEntries(r.domains.map((d) => [d.key, d.title]))} />}
          {progression && <XpGainCard {...progression} delay={xpStart(change)} />}
        </Celebration>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 font-semibold">{t("byDomain")}</h2>
          <DomainBars
            rows={r.domains.map((d) => ({ key: d.key, title: d.title, score: d.scaledScore, detail: `${d.earned}/${d.possible}` }))}
            max={r.maxScore}
            threshold={r.passScore}
            thresholdLabel={t("threshold")}
          />
          <table className="sr-only" data-testid="domain-table">
            <caption>{t("byDomain")}</caption>
            <tbody>
              {r.domains.map((d) => (
                <tr key={d.key} data-domain={d.key}><th scope="row">{d.title}</th><td>{d.scaledScore}</td><td>{d.earned}/{d.possible}</td></tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card className="overflow-x-auto">
          <h2 className="mb-4 font-semibold">{t("byType")}</h2>
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-border"><th scope="col" className="py-2">{t("type")}</th><th scope="col">{t("questions")}</th><th scope="col">Points</th><th scope="col">{t("score")}</th></tr></thead>
            <tbody>
              {r.types.map((ty) => (
                <tr key={ty.key} className="border-b border-border">
                  <td className="py-2 font-mono text-xs">{ty.key}</td><td>{ty.questions}</td><td>{ty.earned}/{ty.possible}</td><td className="font-semibold">{ty.scaledScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <ExamDateCard
        certification={r.certification.code}
        source={r.correction.level === "free" ? "free_mock_end" : "mock_end"}
        answer={examDate}
        bounds={dateBounds(new Date())}
        place="exam_end"
      />

      {review.length > 0 && (
        <Card data-testid="course-review">
          <h2 className="mb-3 font-semibold">{tCourse("chaptersToReview")}</h2>
          <dl className="space-y-3 text-sm">
            {review.map((d) => (
              <div key={d.key}>
                <dt className="font-medium">{d.title} <span className="text-muted-foreground">({d.scaledScore})</span></dt>
                <dd>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {toReview.get(d.key)!.map((c) => (
                      <li key={c.code}>
                        <Link href={c.href} className="text-primary underline">{c.title}</Link>
                        {c.locked && <span className="ml-2 text-xs text-muted-foreground">🔒 {tCourse("locked")}</span>}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      <p className="text-sm text-muted-foreground" data-testid="score-note">{tVendor(`${vendorOf(r.certification.vendor).key}.scoreNote`, { n: r.passScore })}</p>
      <Link href={`/results/${r.id}/review`} className={buttonClasses("primary")}>{t("seeCorrection")} →</Link>
    </div>
  );
}
