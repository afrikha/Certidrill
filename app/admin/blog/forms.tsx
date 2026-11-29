"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { deleteBlogPostAction, saveBlogPostAction, setBlogStatusAction, type BlogFormState } from "@/lib/actions/blog";
import { BLOG_LIMITS } from "@/lib/blog-limits";
import { locales, type Locale } from "@/lib/i18n/config";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

function Result({ state, done }: Readonly<{ state: BlogFormState; done: string }>) {
  const t = useTranslations("blogAdmin");
  if (state?.ok) return <output className="text-sm text-success">{done}</output>;
  if (state?.error) return <span role="alert" className="text-sm text-danger">{t(`error_${state.error}`)}</span>;
  return null;
}

const LANGUAGE: Record<Locale, string> = { en: "English", fr: "Français" };
const textarea = "block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm shadow-sm shadow-slate-900/5 focus-visible:outline-2 focus-visible:outline-ring";

export interface BlogFormValues {
  id?: string;
  slug: string;
  /** Published once: the address is known, the slug no longer changes. */
  slugLocked: boolean;
  certifications: string[];
  title: Partial<Record<Locale, string>>;
  description: Partial<Record<Locale, string>>;
  body: Partial<Record<Locale, string>>;
}

/** The post: its address, its certifications, then its text in each language (a language left empty is not offered). */
export function BlogPostForm({ values }: Readonly<{ values: BlogFormValues }>) {
  const t = useTranslations("blogAdmin");
  const [state, action, pending] = useActionState(saveBlogPostAction, undefined);
  const id = (field: string, l?: Locale) => `blog-${field}${l ? `-${l}` : ""}`;
  return (
    <form action={action} className="space-y-6" data-testid="blog-form">
      {values.id && <input type="hidden" name="id" value={values.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={id("slug")}>{t("slug")}</Label>
          <Input
            id={id("slug")}
            name="slug"
            defaultValue={values.slug}
            required
            maxLength={BLOG_LIMITS.slug}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            readOnly={values.slugLocked}
            aria-describedby={id("slug-help")}
            className="font-mono"
          />
          <p id={id("slug-help")} className="mt-1 text-xs text-muted-foreground">{values.slugLocked ? t("slugLocked") : t("slugHelp")}</p>
        </div>
        <div>
          <Label htmlFor={id("certifications")}>{t("certifications")}</Label>
          <Input id={id("certifications")} name="certifications" defaultValue={values.certifications.join(", ")} aria-describedby={id("certifications-help")} className="font-mono" />
          <p id={id("certifications-help")} className="mt-1 text-xs text-muted-foreground">{t("certificationsHelp")}</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{t("languagesHelp")}</p>
      <div className="grid gap-6 lg:grid-cols-2">
        {locales.map((l) => (
          <fieldset key={l} lang={l} className="min-w-0 space-y-3 rounded-xl border border-border p-4">
            <legend className="px-1 text-sm font-semibold">{LANGUAGE[l]}</legend>
            <div>
              <Label htmlFor={id("title", l)}>{t("postTitle")}</Label>
              <Input id={id("title", l)} name={`title.${l}`} defaultValue={values.title[l] ?? ""} maxLength={BLOG_LIMITS.title} />
            </div>
            <div>
              <Label htmlFor={id("description", l)}>{t("description")}</Label>
              <textarea id={id("description", l)} name={`description.${l}`} defaultValue={values.description[l] ?? ""} maxLength={BLOG_LIMITS.description} rows={3} className={textarea} aria-describedby={id("description-help", l)} />
              <p id={id("description-help", l)} className="mt-1 text-xs text-muted-foreground">{t("descriptionHelp")}</p>
            </div>
            <div>
              <Label htmlFor={id("body", l)}>{t("body")}</Label>
              <textarea id={id("body", l)} name={`body.${l}`} defaultValue={values.body[l] ?? ""} maxLength={BLOG_LIMITS.body} rows={20} className={`${textarea} font-mono`} aria-describedby={id("body-help", l)} />
              <p id={id("body-help", l)} className="mt-1 text-xs text-muted-foreground">{t("bodyHelp")}</p>
            </div>
          </fieldset>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending}>{values.id ? t("save") : t("create")}</Button>
        <Result state={state} done={t("saved")} />
      </div>
    </form>
  );
}

/** Publish now, at a date and time (Paris), or back to draft. */
export function BlogStatusForm({ id, published, publishedAt }: Readonly<{ id: string; published: boolean; publishedAt: string }>) {
  const t = useTranslations("blogAdmin");
  const [state, action, pending] = useActionState(setBlogStatusAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-end gap-3" data-testid="blog-status-form">
      <input type="hidden" name="id" value={id} />
      {!published && <Button type="submit" name="intent" value="publish" disabled={pending}>{t("publishNow")}</Button>}
      <div>
        <Label htmlFor="blog-published-at">{t("publishedAt")}</Label>
        <Input id="blog-published-at" type="datetime-local" name="publishedAt" defaultValue={publishedAt} className="w-auto" />
      </div>
      <Button type="submit" name="intent" value="schedule" variant="secondary" disabled={pending}>{published ? t("changeDate") : t("schedule")}</Button>
      {published && <Button type="submit" name="intent" value="draft" variant="secondary" disabled={pending}>{t("unpublish")}</Button>}
      <Result state={state} done={t("statusSaved")} />
    </form>
  );
}

/** Delete a post never published. */
export function BlogDeleteForm({ id }: Readonly<{ id: string }>) {
  const t = useTranslations("blogAdmin");
  const [state, action, pending] = useActionState(deleteBlogPostAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-3">
      <input type="hidden" name="id" value={id} />
      <label htmlFor="blog-delete-confirm" className="flex items-center gap-1.5 text-sm">
        <input id="blog-delete-confirm" type="checkbox" name="confirm" value="yes" required className="size-4 accent-primary" />
        {t("deleteConfirm")}
      </label>
      <Button type="submit" variant="danger" disabled={pending}>{t("delete")}</Button>
      <Result state={state} done="" />
    </form>
  );
}
