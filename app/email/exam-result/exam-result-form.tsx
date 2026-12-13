"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { examResultAction } from "@/lib/actions/exam-date";
import { FOLLOWUP_ANSWERS, type FollowUpAnswer } from "@/lib/exam-dates/answers";
import { Alert } from "@/components/ui/card";
import { Button, buttonClasses } from "@/components/ui/button";

/** Three answers; the one clicked in the e-mail comes first and stands out. */
export function ExamResultForm({ token, code, chosen }: Readonly<{ token: string; code: string; chosen: FollowUpAnswer | null }>) {
  const t = useTranslations("examDateLinks");
  const [state, action, pending] = useActionState(examResultAction, undefined);
  if (state?.ok) {
    return (
      <div aria-live="polite" data-testid="result-recorded">
        <Alert tone="success">{t(`resultThanks_${state.ok}`)}</Alert>
        {state.ok !== "passed" && (
          <Link href={`/dashboard?certification=${encodeURIComponent(code)}#exam-date`} className={buttonClasses("primary", "mt-4")}>{t("newDate")}</Link>
        )}
      </div>
    );
  }
  const answers = chosen ? [chosen, ...FOLLOWUP_ANSWERS.filter((a) => a !== chosen)] : FOLLOWUP_ANSWERS;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      <p className="text-sm text-muted-foreground">{t("resultHelp")}</p>
      {state?.error && <Alert tone="error">{t("invalidLink")}</Alert>}
      <div className="flex flex-wrap gap-3">
        {answers.map((a) => (
          <Button key={a} type="submit" name="r" value={a} variant={a === chosen ? "primary" : "secondary"} disabled={pending}>{t(`result_${a}`)}</Button>
        ))}
      </div>
    </form>
  );
}
