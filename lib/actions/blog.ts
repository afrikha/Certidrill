"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { BlogError, deleteBlogPost, saveBlogPost, setBlogStatus, type BlogInput } from "@/lib/blog";
import { parisDateTime } from "@/lib/blog-dates";
import { formString } from "@/lib/form-data";
import { locales } from "@/lib/i18n/config";

export type BlogFormState = { ok?: true; error?: BlogError["code"] } | undefined;

/** The form's fields; certifications typed as "az-104, az-305". */
function readInput(formData: FormData): BlogInput {
  const field = (name: string) => Object.fromEntries(locales.map((l) => [l, formString(formData, `${name}.${l}`).trim() || undefined]));
  return {
    slug: formString(formData, "slug").trim(),
    title: field("title"),
    description: field("description"),
    body: field("body"),
    certifications: formString(formData, "certifications").split(/[\s,;]+/).filter(Boolean),
  };
}

/** The public pages a post appears on, at once. */
function refresh(id?: string) {
  revalidatePath("/admin/blog", "layout");
  revalidatePath("/blog", "layout");
  revalidatePath("/sitemap.xml");
  if (id) revalidatePath(`/admin/blog/${id}`);
}

/** Back-office: creates a post (then opens it) or saves one; recorded in the audit log. */
export async function saveBlogPostAction(_prev: BlogFormState, formData: FormData): Promise<BlogFormState> {
  const admin = await requireAdmin();
  const id = formString(formData, "id") || undefined;
  let saved: string;
  try {
    saved = (await saveBlogPost(prisma, admin.id, readInput(formData), id)).id;
  } catch (err) {
    if (err instanceof BlogError) return { error: err.code };
    throw err;
  }
  refresh(saved);
  if (!id) redirect(`/admin/blog/${saved}?created=1`);
  return { ok: true };
}

/**
 * Back-office: publishes a post now or at a date and time (Paris time; a date
 * to come schedules it), or puts it back in draft; recorded in the audit log.
 */
export async function setBlogStatusAction(_prev: BlogFormState, formData: FormData): Promise<BlogFormState> {
  const admin = await requireAdmin();
  const id = formString(formData, "id");
  const intent = formString(formData, "intent");
  try {
    if (intent === "draft") await setBlogStatus(prisma, admin.id, id, "draft");
    // No date: a post put back in draft keeps its first publication date (lib/blog.ts).
    else if (intent === "publish") await setBlogStatus(prisma, admin.id, id, "published");
    else if (intent === "schedule") {
      const at = parisDateTime(formString(formData, "publishedAt"));
      if (!at) return { error: "invalid" };
      await setBlogStatus(prisma, admin.id, id, "published", at);
    } else return { error: "invalid" };
  } catch (err) {
    if (err instanceof BlogError) return { error: err.code };
    throw err;
  }
  refresh(id);
  return { ok: true };
}

/** Back-office: deletes a post never published; recorded in the audit log. */
export async function deleteBlogPostAction(_prev: BlogFormState, formData: FormData): Promise<BlogFormState> {
  const admin = await requireAdmin();
  try {
    await deleteBlogPost(prisma, admin.id, formString(formData, "id"));
  } catch (err) {
    if (err instanceof BlogError) return { error: err.code };
    throw err;
  }
  refresh();
  redirect("/admin/blog");
}
