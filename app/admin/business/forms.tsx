"use client";

import { useActionState, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import {
  extendOrganizationAction,
  grantAction,
  importGrantsAction,
  revokeGrantsAction,
  saveOrganizationAction,
  updateQuoteAction,
  type BusinessState,
} from "@/lib/actions/business";
import { QUOTE_STATUSES } from "@/lib/business/statuses";
import { CSV_MAX_BYTES } from "@/lib/business/limits";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Alert } from "@/components/ui/card";

const textarea = "block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";

function Status({ state, done }: Readonly<{ state: BusinessState; done: (message: string | undefined) => string }>) {
  const t = useTranslations("businessAdmin");
  if (state?.ok) return <Alert tone="success">{done(state.message)}</Alert>;
  if (state?.error) {
    return (
      <Alert tone="error">
        {t(`error_${state.error}`)}
        {state.lines && state.lines.length > 0 && (
          <>
            {" "}{t("csvErrors")}
            <ul className="mt-1 list-disc pl-5" data-testid="csv-errors">
              {state.lines.map((l) => <li key={l.line}>{t("csvLine", { line: l.line, message: l.message })}</li>)}
            </ul>
          </>
        )}
      </Alert>
    );
  }
  return null;
}

/** "granted/applied/pending" from the action. */
function counts(message: string | undefined) {
  const [granted = 0, applied = 0, pending = 0] = (message ?? "").split("/").map(Number);
  return { granted, applied, pending };
}

export function QuoteEditForm({ id, status, notes }: Readonly<{ id: string; status: string; notes: string | null }>) {
  const t = useTranslations("businessAdmin");
  const [state, action, pending] = useActionState(updateQuoteAction, undefined);
  return (
    <form action={action} className="space-y-3" data-testid="quote-edit">
      <Status state={state} done={() => t("saved")} />
      <input type="hidden" name="id" value={id} />
      <div>
        <Label htmlFor={`status-${id}`}>{t("status")}</Label>
        <Select id={`status-${id}`} name="status" defaultValue={status}>
          {QUOTE_STATUSES.map((s) => <option key={s} value={s}>{t(`status_${s}`)}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor={`notes-${id}`}>{t("notes")}</Label>
        <textarea id={`notes-${id}`} name="notes" rows={3} maxLength={5000} defaultValue={notes ?? ""} className={textarea} />
      </div>
      <Button type="submit" disabled={pending}>{t("save")}</Button>
    </form>
  );
}

export function OrganizationForm({ organization }: Readonly<{ organization?: { id: string; name: string; contact: string | null; notes: string | null } }>) {
  const t = useTranslations("businessAdmin");
  const [state, action, pending] = useActionState(saveOrganizationAction, undefined);
  const id = organization?.id ?? "new";
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" data-testid="organization-form">
      <div className="sm:col-span-2"><Status state={state} done={() => t("saved")} /></div>
      {organization && <input type="hidden" name="id" value={organization.id} />}
      <div>
        <Label htmlFor={`org-name-${id}`}>{t("name")}</Label>
        <Input id={`org-name-${id}`} name="name" required maxLength={160} defaultValue={organization?.name} />
      </div>
      <div>
        <Label htmlFor={`org-contact-${id}`}>{t("contact")}</Label>
        <Input id={`org-contact-${id}`} name="contact" maxLength={500} defaultValue={organization?.contact ?? ""} aria-describedby={`org-contact-${id}-hint`} />
        <p id={`org-contact-${id}-hint`} className="mt-1 text-xs text-muted-foreground">{t("contactHint")}</p>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={`org-notes-${id}`}>{t("orgNotes")}</Label>
        <textarea id={`org-notes-${id}`} name="notes" rows={2} maxLength={5000} defaultValue={organization?.notes ?? ""} className={textarea} />
      </div>
      <div className="sm:col-span-2"><Button type="submit" disabled={pending}>{organization ? t("save") : t("create")}</Button></div>
    </form>
  );
}

export function GrantForm({ organizationId, certifications, today }: Readonly<{ organizationId: string; certifications: { code: string; title: string }[]; today: string }>) {
  const t = useTranslations("businessAdmin");
  const [state, action, pending] = useActionState(grantAction, undefined);
  const [all, setAll] = useState(false);
  return (
    <form action={action} className="space-y-4" data-testid="business-grant-form">
      <Status state={state} done={(m) => t("granted", counts(m))} />
      <input type="hidden" name="organizationId" value={organizationId} />
      <div>
        <Label htmlFor="grant-emails">{t("emails")}</Label>
        <textarea id="grant-emails" name="emails" rows={4} required className={textarea} />
      </div>
      <fieldset>
        <legend className="mb-1 block text-sm font-medium">{t("certifications")}</legend>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" name="certifications" value="all" checked={all} onChange={(e) => setAll(e.target.checked)} />
          {t("allActive")}
        </label>
        <ul className="mt-2 grid max-h-56 gap-1 overflow-y-auto rounded-lg border border-border p-3 text-sm sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.code}>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="certifications" value={c.code} disabled={all} className="mt-1" />
                <span><span className="font-mono text-xs font-semibold">{c.code.toUpperCase()}</span> {c.title}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <div className="flex flex-wrap gap-4">
        <div>
          <Label htmlFor="grant-start">{t("start")}</Label>
          <Input id="grant-start" name="start" type="date" required defaultValue={today} />
        </div>
        <div>
          <Label htmlFor="grant-end">{t("end")}</Label>
          <Input id="grant-end" name="end" type="date" required min={today} />
        </div>
      </div>
      <Button type="submit" disabled={pending}>{t("grant")}</Button>
    </form>
  );
}

/** A file or a text over CSV_MAX_BYTES: the import's own message, without sending it. */
function tooLarge(form: HTMLFormElement): BusinessState {
  const file = form.querySelector<HTMLInputElement>('input[name="file"]')?.files?.[0];
  if (file && file.size > CSV_MAX_BYTES) return { error: "csv", lines: [{ line: 0, message: "file over 1 MB" }] };
  const text = form.querySelector<HTMLTextAreaElement>('textarea[name="csv"]')?.value ?? "";
  if (new TextEncoder().encode(text).length > CSV_MAX_BYTES) return { error: "csv", lines: [{ line: 0, message: "text over 1 MB" }] };
  return undefined;
}

export function ImportForm({ organizationId }: Readonly<{ organizationId: string }>) {
  const t = useTranslations("businessAdmin");
  const [state, action, pending] = useActionState(importGrantsAction, undefined);
  const [refused, setRefused] = useState<BusinessState>(undefined);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const error = tooLarge(event.currentTarget);
    setRefused(error);
    if (error) event.preventDefault();
  }
  return (
    <form action={action} onSubmit={onSubmit} className="space-y-4" data-testid="business-import-form">
      <Status state={refused ?? state} done={(m) => t("granted", counts(m))} />
      <input type="hidden" name="organizationId" value={organizationId} />
      <div>
        <Label htmlFor="import-file">{t("file")}</Label>
        <input id="import-file" name="file" type="file" accept=".csv,text/csv,text/plain" className="text-sm" />
      </div>
      <div>
        <Label htmlFor="import-csv">{t("orPaste")}</Label>
        <textarea id="import-csv" name="csv" rows={4} placeholder="email,certifications,start,end" className={`${textarea} font-mono`} />
      </div>
      <Button type="submit" disabled={pending}>{t("import")}</Button>
    </form>
  );
}

export function ExtendForm({ organizationId, today }: Readonly<{ organizationId: string; today: string }>) {
  const t = useTranslations("businessAdmin");
  const [state, action, pending] = useActionState(extendOrganizationAction, undefined);
  return (
    <form action={action} className="space-y-3" data-testid="business-extend-form">
      <Status state={state} done={(m) => t("extended", { n: Number(m ?? 0) })} />
      <input type="hidden" name="organizationId" value={organizationId} />
      <div>
        <Label htmlFor="extend-end">{t("end")}</Label>
        <Input id="extend-end" name="end" type="date" required min={today} />
      </div>
      <Button type="submit" disabled={pending}>{t("extend")}</Button>
    </form>
  );
}

/** Withdraws one access (grantId) or, with a confirmation, all of them. */
export function RevokeForm({ organizationId, grantId }: Readonly<{ organizationId: string; grantId?: string }>) {
  const t = useTranslations("businessAdmin");
  const [state, action, pending] = useActionState(revokeGrantsAction, undefined);
  const [confirmed, setConfirmed] = useState(false);
  if (grantId) {
    return (
      <form action={action}>
        <input type="hidden" name="organizationId" value={organizationId} />
        <input type="hidden" name="grantId" value={grantId} />
        <Button type="submit" variant="ghost" disabled={pending || state?.ok} className="px-2 py-1 text-xs">{t("revoke")}</Button>
      </form>
    );
  }
  return (
    <form action={action} className="space-y-3" data-testid="business-revoke-form">
      <Status state={state} done={(m) => t("revoked", { n: Number(m ?? 0) })} />
      <input type="hidden" name="organizationId" value={organizationId} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
        {t("revokeConfirm")}
      </label>
      <Button type="submit" variant="secondary" disabled={pending || !confirmed}>{t("revokeAll")}</Button>
    </form>
  );
}
