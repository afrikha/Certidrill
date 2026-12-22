"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { offersUnsubscribeAction } from "@/lib/actions/offers";
import { Alert } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/** One click: no more advice and offers e-mails. */
export function OffersUnsubscribeForm({ token }: Readonly<{ token: string }>) {
  const t = useTranslations("offersLinks");
  const [state, action, pending] = useActionState(offersUnsubscribeAction, undefined);
  if (state?.ok) {
    return (
      <div aria-live="polite" data-testid="unsubscribed">
        <Alert tone="success">{t("done")}</Alert>
        <p className="mt-3 text-sm text-muted-foreground">{t("again")}</p>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      <p className="text-sm text-muted-foreground">{t("help")}</p>
      {state?.error && <Alert tone="error">{t("invalidLink")}</Alert>}
      <Button type="submit" disabled={pending}>{t("button")}</Button>
    </form>
  );
}
