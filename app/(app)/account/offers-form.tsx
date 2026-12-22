"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { offersSettingAction } from "@/lib/actions/offers";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/card";

/** Advice and offers e-mails (lib/conversion): ticked, they may go; unticked, the objection. */
export function OffersForm({ on }: Readonly<{ on: boolean }>) {
  const t = useTranslations("account");
  const tc = useTranslations("common");
  const [state, action, pending] = useActionState(offersSettingAction, undefined);
  return (
    <form action={action} className="mt-4 space-y-3 border-t border-border pt-4" data-testid="offers-setting">
      {state?.ok && <Alert tone="success">{t(state.ok === "on" ? "offersOn" : "offersOff")}</Alert>}
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="offers" defaultChecked={on} key={String(on)} className="mt-1" />
        <span>
          {t("offersLabel")}
          <span className="mt-1 block text-xs text-muted-foreground">{t("offersHelp")}</span>
        </span>
      </label>
      <Button type="submit" variant="secondary" disabled={pending}>{tc("save")}</Button>
    </form>
  );
}
