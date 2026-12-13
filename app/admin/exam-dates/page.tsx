import { getFormatter, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { examDateStats, HORIZONS } from "@/lib/exam-dates/admin";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Select } from "@/components/ui/input";

export const metadata = { title: "Exam dates" };
export const dynamic = "force-dynamic";

/** Exam dates and preparation e-mails (spec « date d'examen » D): totals, no personal data, no export. */
export default async function ExamDatesAdminPage({ searchParams }: Readonly<{ searchParams: Promise<{ certification?: string | string[] }> }>) {
  // Checked here too: layouts are not re-run on every navigation (Next.js guidance).
  await requireAdmin();
  const sp = await searchParams;
  const t = await getTranslations("examDatesAdmin");
  const format = await getFormatter();
  const certifications = await prisma.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { code: true } });
  const filter = typeof sp.certification === "string" && certifications.some((c) => c.code === sp.certification) ? sp.certification : null;
  const stats = await examDateStats(prisma, { certification: filter });
  const th = "py-2 pr-3 font-medium";
  const td = "py-2 pr-3 tabular-nums";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="text-sm text-muted-foreground">{t("intro")}</p>

      <Card className="overflow-x-auto" data-testid="exam-dates-by-certification">
        <h2 className="mb-3 font-semibold">{t("byCertification")}</h2>
        {stats.certifications.length === 0 ? (
          <p className="text-sm">{t("none")}</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className={th}>{t("certification")}</th>
                <th scope="col" className={th}>{t("dates")}</th>
                <th scope="col" className={th}>{t("optIn")}</th>
                {HORIZONS.map((h) => <th key={h} scope="col" className={th}>{t("within", { days: h })}</th>)}
                <th scope="col" className={th}>{t("notBooked")}</th>
                <th scope="col" className={th}>{t("declined")}</th>
                <th scope="col" className={th}>{t("passed")}</th>
                <th scope="col" className={th}>{t("failed")}</th>
                <th scope="col" className={th}>{t("notTaken")}</th>
                <th scope="col" className={th}>{t("unknown")}</th>
                <th scope="col" className={th}>{t("bookedAfter")}</th>
                <th scope="col" className={th}>{t("medianDays")}</th>
                <th scope="col" className={th}>{t("freeMocks")}</th>
                <th scope="col" className={th}>{t("noAnswer")}</th>
              </tr>
            </thead>
            <tbody>
              {stats.certifications.map((c) => (
                <tr key={c.code} className="border-b border-border" data-certification={c.code}>
                  <th scope="row" className="py-2 pr-3 font-mono uppercase">{c.code}</th>
                  <td className={td}>{c.dates}</td>
                  <td className={td}>{c.optIn}</td>
                  {HORIZONS.map((h) => <td key={h} className={td} data-within={h}>{c.within[h]}</td>)}
                  <td className={td}>{c.notBooked}</td>
                  <td className={td}>{c.declined}</td>
                  <td className={td}>{c.passed}</td>
                  <td className={td}>{c.failed}</td>
                  <td className={td}>{c.notTaken}</td>
                  <td className={td}>{c.unknown}</td>
                  <td className={td}>{c.bookedAfterNotBooked}</td>
                  <td className={td}>{c.medianDaysToBook === null ? "—" : format.number(c.medianDaysToBook)}</td>
                  <td className={td}>{c.freeMocks}</td>
                  <td className={td}>{c.noAnswer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="mt-3 text-xs text-muted-foreground" data-testid="exam-dates-booked">
          {t("bookedSummary", { count: stats.booked.count, median: stats.booked.medianDays === null ? "—" : format.number(stats.booked.medianDays) })}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{t("freeMocksHelp")}</p>
      </Card>

      <Card className="overflow-x-auto" data-testid="exam-dates-by-week">
        <h2 className="mb-3 font-semibold">{t("byWeek")}</h2>
        <form method="get" className="mb-4 flex flex-wrap items-end gap-2">
          <div>
            <Label htmlFor="exam-dates-filter">{t("filter")}</Label>
            <Select id="exam-dates-filter" name="certification" defaultValue={filter ?? ""}>
              <option value="">{t("allCertifications")}</option>
              {certifications.map((c) => <option key={c.code} value={c.code}>{c.code.toUpperCase()}</option>)}
            </Select>
          </div>
          <Button type="submit" variant="secondary">{t("show")}</Button>
        </form>
        <table className="w-full max-w-md text-left text-sm">
          <thead>
            <tr className="border-b border-border"><th scope="col" className={th}>{t("week")}</th><th scope="col" className={th}>{t("exams")}</th></tr>
          </thead>
          <tbody>
            {stats.weeks.map((w) => {
              const max = Math.max(1, ...stats.weeks.map((x) => x.count));
              return (
                <tr key={w.start} className="border-b border-border" data-week={w.start}>
                  <th scope="row" className="py-2 pr-3 font-normal">{format.dateTime(new Date(`${w.start}T00:00:00Z`), { dateStyle: "medium", timeZone: "UTC" })}</th>
                  <td className={td}>
                    <span className="flex items-center gap-2">
                      <span className="w-6 text-right">{w.count}</span>
                      <span aria-hidden className="h-2 rounded-sm bg-primary/70" style={{ width: `${(w.count / max) * 8}rem` }} />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card className="overflow-x-auto" data-testid="exam-dates-emails">
        <h2 className="mb-3 font-semibold">{t("emails")}</h2>
        <table className="w-full max-w-2xl text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className={th}>{t("email")}</th>
              <th scope="col" className={th}>{t("sent")}</th>
              <th scope="col" className={th}>{t("failedEmails")}</th>
              <th scope="col" className={th}>{t("pending")}</th>
              <th scope="col" className={th}>{t("skipped")}</th>
              <th scope="col" className={th}>{t("unsubscribes")}</th>
            </tr>
          </thead>
          <tbody>
            {stats.emails.map((e) => (
              <tr key={e.kind} className="border-b border-border" data-kind={e.kind}>
                <th scope="row" className="py-2 pr-3 font-normal">{t(`kind_${e.kind}`)}</th>
                <td className={td}>{e.sent}</td>
                <td className={td + (e.failed > 0 ? " font-semibold text-danger" : "")}>{e.failed}</td>
                <td className={td}>{e.pending}</td>
                <td className={td}>{e.skipped}</td>
                <td className={td}>{e.unsubscribes}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-muted-foreground">{t("otherUnsubscribes", stats.otherUnsubscribes)}</p>
      </Card>
    </div>
  );
}
