"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { signupAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Alert } from "@/components/ui/card";

export function SignupForm({ locale, hours, minLength, certification }: Readonly<{ locale: string; hours: number; minLength: number; certification?: string }>) {
  const t = useTranslations("signup");
  const tc = useTranslations("common");
  const [state, action, pending] = useActionState(signupAction, undefined);
  if (state?.sent) {
    return (
      <Alert tone="success" data-testid="signup-sent">
        {t("sent", { hours })}
      </Alert>
    );
  }
  return (
    <form action={action} className="space-y-4">
      {state?.error && <Alert tone="error" data-testid="signup-error">{t(`error_${state.error}`, { min: minLength })}</Alert>}
      <input type="hidden" name="locale" value={locale} />
      {certification && <input type="hidden" name="certification" value={certification} />}
      <div>
        <Label htmlFor="signup-email">{tc("email")}</Label>
        <Input id="signup-email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={state?.email} key={state?.email} required />
      </div>
      <div>
        <Label htmlFor="signup-password">{tc("password")}</Label>
        <Input id="signup-password" name="password" type="password" autoComplete="new-password" minLength={minLength} maxLength={256} required aria-describedby="signup-password-hint" />
        <p id="signup-password-hint" className="mt-1 text-xs text-muted-foreground">{t("passwordHint", { min: minLength })}</p>
      </div>
      <div>
        <Label htmlFor="signup-confirm">{t("confirm")}</Label>
        <Input id="signup-confirm" name="confirm" type="password" autoComplete="new-password" minLength={minLength} maxLength={256} required />
      </div>
      {/* Advice and offers e-mails (lib/conversion): the consent to R1 to R4 (unticked), then the notice
          of the reminders sent unless objected, and the objection at collection (unticked). */}
      <div className="space-y-2 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground" data-testid="offers-notice">
        <label className="flex items-start gap-2">
          <input type="checkbox" name="offersConsent" className="mt-0.5" data-testid="offers-consent" />
          <span>{t("offersConsent")}</span>
        </label>
        <p>{t("offersNotice")}</p>
        <label className="flex items-start gap-2">
          <input type="checkbox" name="offersOptOut" className="mt-0.5" data-testid="offers-opt-out" />
          <span>{t("offersOptOut")}</span>
        </label>
      </div>
      <Button type="submit" disabled={pending} className="w-full">{t("submit")}</Button>
    </form>
  );
}
