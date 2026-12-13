import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { askAtExamEnd, type UserExamDate } from "@/lib/exam-dates";
import { daysBetween } from "@/lib/exam-dates/days";
import { ExamDateForm, type ExamDateFormProps } from "./exam-date-form";

interface Props {
  certification: string;
  source: ExamDateFormProps["source"];
  answer: UserExamDate | undefined;
  bounds: { today: string; min: string; max: string };
  /** At the end of a mock exam the block is shorter, and absent after "I'd rather not say". */
  place: "exam_end" | "dashboard";
}

/**
 * The exam date block (spec « date d'examen » A): the question, or the date
 * already given with a link to change it. Never required.
 */
export async function ExamDateCard({ certification, source, answer, bounds, place }: Readonly<Props>) {
  const t = await getTranslations("examDate");
  const format = await getFormatter();
  const ask = askAtExamEnd(answer);
  if (place === "exam_end" && ask === "hidden") return null;
  const code = certification.toUpperCase();
  const day = (d: string) => format.dateTime(new Date(`${d}T00:00:00Z`), { dateStyle: "long", timeZone: "UTC" });
  const scheduled = answer?.status === "scheduled" && answer.examDate ? answer.examDate : null;
  const days = scheduled ? daysBetween(bounds.today, scheduled) : null;
  const titleId = `exam-date-title-${certification}`;

  // One structure for both states, the form always in the same place: saving a date refreshes the
  // page into the "Exam on …" state, and the form keeps its confirmation message across it.
  return (
    <section id="exam-date" aria-labelledby={titleId} className="scroll-mt-20 rounded-lg border border-border bg-background p-6 shadow-sm" data-testid="exam-date">
      {scheduled && days !== null ? (
        <div>
          <p id={titleId} className="font-semibold" data-testid="exam-date-scheduled">
            {t("scheduledOn", { date: day(scheduled) })}
            {place === "dashboard" && <span className="font-normal text-muted-foreground"> · {days < 0 ? t("past", { date: day(scheduled) }) : t("daysLeft", { days })}</span>}
          </p>
          {place === "dashboard" && <p className="mt-1 text-sm text-muted-foreground">{answer?.emails ? t("emailsOn") : t("emailsOff")}</p>}
        </div>
      ) : (
        <div className="mb-4">
          <h2 id={titleId} className="font-semibold">{t("title", { code })}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t("subtitle")}</p>
          {place === "dashboard" && answer?.status === "not_booked" && (
            <p className="mt-3 text-sm">
              {t("statusNotBooked")} <span className="text-muted-foreground">{answer.emails ? t("emailsOn") : t("emailsOff")}</span>
            </p>
          )}
          {place === "dashboard" && answer?.status === "declined" && <p className="mt-3 text-sm">{t("statusDeclined")}</p>}
        </div>
      )}
      <ExamDateForm
        certification={certification}
        source={source}
        min={bounds.min}
        max={bounds.max}
        initialDate={answer?.examDate}
        initialOptIn={answer?.emails ?? false}
        collapsed={scheduled ? t("change") : null}
      />
    </section>
  );
}

/** Dashboard: every certification with a date to come, and how many days are left. */
export async function UpcomingExamDates({ dates, today }: Readonly<{ dates: readonly UserExamDate[]; today: string }>) {
  const t = await getTranslations("examDate");
  const tChange = t("change");
  const upcoming = dates
    .filter((d): d is UserExamDate & { examDate: string } => d.status === "scheduled" && !!d.examDate && d.examDate >= today)
    .sort((a, b) => a.examDate.localeCompare(b.examDate));
  if (upcoming.length === 0) return null;
  return (
    <section aria-labelledby="upcoming-exams" className="rounded-lg border border-border bg-background p-4 shadow-sm" data-testid="upcoming-exams">
      <h2 id="upcoming-exams" className="mb-2 text-sm font-semibold">{t("upcomingTitle")}</h2>
      <ul className="space-y-1 text-sm">
        {upcoming.map((d) => (
          <li key={d.certification} data-certification={d.certification}>
            <span className="font-mono uppercase">{d.certification}</span> · {t("daysLeft", { days: daysBetween(today, d.examDate) })} ·{" "}
            <Link href={`/dashboard?certification=${encodeURIComponent(d.certification)}#exam-date`} className="text-primary underline">{tChange}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
