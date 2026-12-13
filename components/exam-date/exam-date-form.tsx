"use client";

import { useActionState, useId } from "react";
import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";
import { saveExamDateAction } from "@/lib/actions/exam-date";
import { Alert } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export interface ExamDateFormProps {
  certification: string;
  source: "free_mock_end" | "mock_end" | "dashboard";
  /** Accepted days (YYYY-MM-DD): tomorrow to twelve months ahead. */
  min: string;
  max: string;
  /** The current answer, to change it; the box is unticked for a new answer. The box applies to a date and to "not booked yet". */
  initialDate?: string | null;
  initialOptIn?: boolean;
  /** With a date already given: the form folds under this link ("Change"). */
  collapsed?: string | null;
}

/**
 * "When is your exam?": a native date field, two other answers, and the
 * preparation e-mails box (unticked by default). Never required.
 */
export function ExamDateForm({ certification, source, min, max, initialDate, initialOptIn = false, collapsed = null }: Readonly<ExamDateFormProps>) {
  const t = useTranslations("examDate");
  const format = useFormatter();
  const [state, action, pending] = useActionState(saveExamDateAction, undefined);
  const uid = useId();
  // A calendar day: formatted in UTC so that no time zone moves it.
  const day = (d: string) => format.dateTime(new Date(`${d}T00:00:00Z`), { dateStyle: "long", timeZone: "UTC" });
  const form = (
    <form action={action} className="space-y-3">
      {/* The first submit button is the one Enter presses: saving the date, not another answer. */}
      <button type="submit" name="choice" value="scheduled" className="sr-only" tabIndex={-1} aria-hidden="true" />
      <input type="hidden" name="certification" value={certification} />
      <input type="hidden" name="source" value={source} />
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <Label htmlFor={`${uid}-date`}>{t("dateLabel")}</Label>
          <Input id={`${uid}-date`} name="date" type="date" min={min} max={max} defaultValue={initialDate ?? undefined} className="w-44" />
        </div>
        {/* The other answers need no date: formNoValidate skips the field's bounds (no date chosen is answered by the server). */}
        <Button type="submit" name="choice" value="not_booked" variant="secondary" formNoValidate disabled={pending}>{t("notBooked")}</Button>
        <Button type="submit" name="choice" value="declined" variant="ghost" formNoValidate disabled={pending}>{t("declined")}</Button>
      </div>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="optIn" defaultChecked={initialOptIn} className="size-4" />
          {t("optIn")}
        </label>
        <Link href="/privacy" className="text-primary underline" prefetch={false}>{t("privacy")}</Link>
      </p>
      <Button type="submit" name="choice" value="scheduled" disabled={pending}>{pending ? t("saving") : t("save")}</Button>
    </form>
  );
  return (
    <div className="space-y-3" data-testid="exam-date-form">
      {collapsed ? (
        <details className="mt-2">
          <summary className="cursor-pointer text-sm text-primary underline">{collapsed}</summary>
          <div className="mt-3">{form}</div>
        </details>
      ) : (
        form
      )}
      <div aria-live="polite">
        {state?.ok === "scheduled" && state.date && (
          <Alert tone="success">{t("saved_scheduled", { date: day(state.date) })} {state.emails ? t("savedEmails") : t("savedNoEmails")}</Alert>
        )}
        {state?.ok === "not_booked" && <Alert tone="success">{t("saved_not_booked")} {state.emails && t("savedNotBookedEmails")}</Alert>}
        {state?.ok === "declined" && <Alert tone="success">{t("saved_declined")}</Alert>}
        {state?.error && <Alert tone="error">{t(`error_${state.error}`)}</Alert>}
      </div>
    </div>
  );
}
