"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { unsubscribeAction } from "@/lib/actions/exam-date";
import { Alert } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/** One click: this certification's preparation e-mails, or those of every certification. */
export function UnsubscribeForm({ token, code }: Readonly<{ token: string; code: string }>) {
  const t = useTranslations("examDateLinks");
  const [state, action, pending] = useActionState(unsubscribeAction, undefined);
  if (state?.ok) {
    return (
      <div aria-live="polite" data-testid="unsubscribed">
        <Alert tone="success">{t("unsubscribed", { list: (state.certifications?.length ? state.certifications : [code]).map((c) => c.toUpperCase()).join(", ") })}</Alert>
        <p className="mt-3 text-sm text-muted-foreground">{t("unsubscribedAgain")}</p>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      <p className="text-sm text-muted-foreground">{t("unsubscribeHelp", { code: code.toUpperCase() })}</p>
      {state?.error && <Alert tone="error">{t("invalidLink")}</Alert>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" name="scope" value="one" disabled={pending}>{t("unsubscribeOne", { code: code.toUpperCase() })}</Button>
        <Button type="submit" name="scope" value="all" variant="secondary" disabled={pending}>{t("unsubscribeAll")}</Button>
      </div>
    </form>
  );
}
