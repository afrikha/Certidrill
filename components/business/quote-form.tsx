"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { quoteRequestAction } from "@/lib/actions/business";
import { HONEYPOT, QUOTE_DURATIONS } from "@/lib/business/form";
import type { QuoteField } from "@/lib/business/quotes";
import { Alert } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface QuoteFormProps {
  locale: string;
  countries: { code: string; name: string }[];
  /** Active certifications, grouped by vendor. */
  groups: { vendor: string; certifications: { code: string; title: string }[] }[];
  /** Ticked when the page is opened from a certification (?certification=). */
  preselected: string | null;
  privacyHref: string;
  messageMax: number;
}

/**
 * The quote request of /business (lib/actions/business.ts). The form posts
 * without script too; a field in error is marked and named. The honeypot
 * field is out of sight and out of the tab order: people never fill it in.
 */
export function QuoteForm({ locale, countries, groups, preselected, privacyHref, messageMax }: Readonly<QuoteFormProps>) {
  const t = useTranslations("business");
  const [state, action, pending] = useActionState(quoteRequestAction, undefined);
  const [all, setAll] = useState(false);
  const invalid = (f: QuoteField) => state?.fields?.includes(f) ?? false;
  const err = (f: QuoteField, message = t("fieldError")) =>
    invalid(f) ? <p id={`quote-${f}-error`} className="mt-1 text-sm text-red-700">{message}</p> : null;
  const aria = (f: QuoteField) => (invalid(f) ? { "aria-invalid": true, "aria-describedby": `quote-${f}-error` } : {});

  if (state?.ok) {
    return <Alert tone="success"><span data-testid="quote-sent">{t("sent")}</span></Alert>;
  }
  return (
    <form action={action} className="space-y-5" data-testid="quote-form" noValidate={false}>
      {state?.error && <Alert tone="error">{t(`error_${state.error}`)}</Alert>}
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot: hidden from people and from assistive technologies. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`quote-${HONEYPOT}`}>{t("honeypot")}</label>
        <input id={`quote-${HONEYPOT}`} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="quote-name">{t("name")}</Label>
          <Input id="quote-name" name="name" required maxLength={120} autoComplete="name" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <Label htmlFor="quote-email">{t("email")}</Label>
          <Input id="quote-email" name="email" type="email" required maxLength={254} autoComplete="email" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <Label htmlFor="quote-company">{t("company")}</Label>
          <Input id="quote-company" name="company" required maxLength={160} autoComplete="organization" {...aria("company")} />
          {err("company")}
        </div>
        <div>
          <Label htmlFor="quote-country">{t("country")}</Label>
          <Select id="quote-country" name="country" required defaultValue="" className="w-full" {...aria("country")}>
            <option value="" disabled>{t("countryChoose")}</option>
            {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </Select>
          {err("country")}
        </div>
        <div>
          <Label htmlFor="quote-employees">{t("employees")}</Label>
          <Input id="quote-employees" name="employees" type="number" min={2} step={1} required inputMode="numeric" {...aria("employees")} />
          {err("employees", t("employeesError"))}
        </div>
        <div>
          <Label htmlFor="quote-duration">{t("duration")}</Label>
          <Select id="quote-duration" name="duration" required defaultValue="12" className="w-full" {...aria("duration")}>
            {QUOTE_DURATIONS.map((d) => <option key={d} value={d}>{t(`duration_${d}`)}</option>)}
          </Select>
          {err("duration")}
        </div>
      </div>
      <fieldset {...aria("certifications")}>
        <legend className="mb-1 block text-sm font-medium">{t("certifications")}</legend>
        <p className="text-sm text-muted-foreground">{t("certificationsHint")}</p>
        <label className="mt-2 flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" name="certifications" value="all" checked={all} onChange={(e) => setAll(e.target.checked)} />
          {t("certificationsAll")}
        </label>
        <div className={cn("mt-2 max-h-72 space-y-4 overflow-y-auto rounded-lg border border-border p-3", all && "opacity-50")}>
          {groups.map((g) => (
            <div key={g.vendor}>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{g.vendor}</p>
              <ul className="mt-1 grid gap-1 sm:grid-cols-2">
                {g.certifications.map((c) => (
                  <li key={c.code}>
                    <label className="flex items-start gap-2 text-sm">
                      <input type="checkbox" name="certifications" value={c.code} disabled={all} defaultChecked={c.code === preselected} className="mt-1" />
                      <span><span className="font-mono text-xs font-semibold">{c.code.toUpperCase()}</span> {c.title}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {err("certifications")}
      </fieldset>
      <div>
        <Label htmlFor="quote-message">{t("message")}</Label>
        <textarea id="quote-message" name="message" rows={4} maxLength={messageMax} className="block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" aria-describedby="quote-message-hint" />
        <p id="quote-message-hint" className="mt-1 text-xs text-muted-foreground">{t("messageHint", { max: messageMax })}</p>
        {err("message")}
      </div>
      <div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="consent" value="yes" required className="mt-1" {...aria("consent")} />
          <span>{t.rich("consent", { link: (chunks) => <Link href={privacyHref} className="text-primary underline" target="_blank">{chunks}</Link> })}</span>
        </label>
        {err("consent")}
      </div>
      <Button type="submit" disabled={pending}>{t("send")}</Button>
    </form>
  );
}
