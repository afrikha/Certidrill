"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ZodError } from "zod";
import type { QuoteStatus } from "@prisma/client";
import { requireAdmin } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { formString } from "@/lib/form-data";
import { requestIp } from "@/lib/activity/request-ip";
import { quoteAttemptLimiter, quoteLimiter } from "@/lib/security/rate-limit";
import { kickEmailWorker } from "@/lib/email/worker";
import { logError } from "@/lib/log";
import { HONEYPOT } from "@/lib/business/form";
import { CSV_MAX_BYTES } from "@/lib/business/limits";
import { createQuoteRequest, QuoteError, updateQuote, type QuoteField, type QuoteInput } from "@/lib/business/quotes";
import { BusinessError, extendOrganization, grantAccess, parseGrantCsv, revokeGrants, saveOrganization } from "@/lib/business/grants";

export type QuoteState = { ok?: true; error?: "invalid" | "rate_limited"; fields?: QuoteField[] } | undefined;

/**
 * A quote request from /business. A filled honeypot gets the same answer as
 * a real request, and nothing is stored. Only valid requests count towards
 * the limit of 3 per hour and per IP: a mistake in the form costs nothing;
 * every submission counts towards a wider limit (30 per hour), since each
 * one reads the database.
 */
export async function quoteRequestAction(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  if (formString(formData, HONEYPOT).trim() !== "") return { ok: true };
  const certifications = formData.getAll("certifications").filter((v): v is string => typeof v === "string");
  const input: QuoteInput = {
    name: formString(formData, "name"),
    email: formString(formData, "email"),
    company: formString(formData, "company"),
    country: formString(formData, "country"),
    employees: formString(formData, "employees"),
    certifications,
    duration: formString(formData, "duration") as QuoteInput["duration"],
    message: formString(formData, "message"),
    consent: formString(formData, "consent") === "yes",
    locale: formString(formData, "locale") as QuoteInput["locale"],
  };
  const ip = await requestIp();
  if (!quoteAttemptLimiter.hit(`quote-attempt:${ip}`)) return { error: "rate_limited" };
  if (quoteLimiter.blocked(`quote:${ip}`)) return { error: "rate_limited" };
  try {
    const hit = quoteLimiter.take(`quote:${ip}`);
    if (!hit.ok) return { error: "rate_limited" };
    try {
      await createQuoteRequest(prisma, input);
    } catch (err) {
      hit.release();
      throw err;
    }
  } catch (err) {
    if (err instanceof QuoteError) return { error: "invalid", fields: err.fields };
    throw err;
  }
  // The e-mails leave now rather than at the next minute of the worker.
  kickEmailWorker(prisma).catch((err: unknown) => logError("email.kick", err));
  return { ok: true };
}

export type BusinessState = { ok?: true; message?: string; error?: "invalid" | "not_found" | "name_taken" | "inactive_certification" | "invalid_dates" | "too_many" | "csv"; lines?: { line: number; message: string }[] } | undefined;

async function run(fn: () => Promise<string | undefined>, paths: string[]): Promise<BusinessState> {
  let message: string | undefined;
  try {
    message = await fn();
  } catch (err) {
    if (err instanceof ZodError) return { error: "invalid" };
    if (err instanceof BusinessError) return { error: err.code };
    throw err;
  }
  for (const p of paths) revalidatePath(p);
  return { ok: true, message };
}

export async function updateQuoteAction(_prev: BusinessState, formData: FormData): Promise<BusinessState> {
  const admin = await requireAdmin();
  return run(async () => {
    const quote = await updateQuote(prisma, admin.id, { id: formString(formData, "id"), status: formString(formData, "status") as QuoteStatus, notes: formString(formData, "notes") });
    // Deleted meanwhile (purge): said, not shown as saved.
    if (!quote) throw new BusinessError("not_found");
    return undefined;
  }, ["/admin/quotes"]);
}

/** Creates an organization (then opens its page) or saves its details. */
export async function saveOrganizationAction(_prev: BusinessState, formData: FormData): Promise<BusinessState> {
  const admin = await requireAdmin();
  const id = formString(formData, "id");
  const state = await run(async () => {
    const org = await saveOrganization(prisma, admin.id, { ...(id && { id }), name: formString(formData, "name"), contact: formString(formData, "contact"), notes: formString(formData, "notes") });
    return org.id;
  }, ["/admin/business", ...(id ? [`/admin/business/${id}`] : [])]);
  // Outside run: redirect() works by throwing.
  if (!id && state?.ok && state.message) redirect(`/admin/business/${state.message}`);
  return state;
}

/** One or several addresses (one per line), the same certifications and dates. */
export async function grantAction(_prev: BusinessState, formData: FormData): Promise<BusinessState> {
  const admin = await requireAdmin();
  const organizationId = formString(formData, "organizationId");
  const emails = formString(formData, "emails").split(/[\s,;]+/).filter(Boolean);
  const certifications = formData.getAll("certifications").filter((v): v is string => typeof v === "string");
  const rows = emails.map((email) => ({ email, certifications, start: formString(formData, "start"), end: formString(formData, "end") }));
  if (rows.length === 0) return { error: "invalid" };
  return run(async () => {
    const r = await grantAccess(prisma, admin.id, organizationId, rows);
    return `${r.granted}/${r.applied}/${r.pending}`;
  }, [`/admin/business/${organizationId}`, "/admin/business"]);
}

/** The CSV import (email,certifications,start,end): every line checked, nothing imported while one is wrong. */
export async function importGrantsAction(_prev: BusinessState, formData: FormData): Promise<BusinessState> {
  const admin = await requireAdmin();
  const organizationId = formString(formData, "organizationId");
  const file = formData.get("file");
  const upload = file instanceof File && file.size > 0 ? file : null;
  if (upload && upload.size > CSV_MAX_BYTES) return { error: "csv", lines: [{ line: 0, message: "file over 1 MB" }] };
  const text = upload ? await upload.text() : formString(formData, "csv");
  if (text.length > CSV_MAX_BYTES) return { error: "csv", lines: [{ line: 0, message: "text over 1 MB" }] };
  const { rows, errors } = parseGrantCsv(text);
  if (errors.length > 0) return { error: "csv", lines: errors.slice(0, 50) };
  if (rows.length === 0) return { error: "invalid" };
  return run(async () => {
    const r = await grantAccess(prisma, admin.id, organizationId, rows);
    return `${r.granted}/${r.applied}/${r.pending}`;
  }, [`/admin/business/${organizationId}`, "/admin/business"]);
}

export async function extendOrganizationAction(_prev: BusinessState, formData: FormData): Promise<BusinessState> {
  const admin = await requireAdmin();
  const organizationId = formString(formData, "organizationId");
  return run(async () => String(await extendOrganization(prisma, admin.id, organizationId, formString(formData, "end"))), [`/admin/business/${organizationId}`, "/admin/business"]);
}

export async function revokeGrantsAction(_prev: BusinessState, formData: FormData): Promise<BusinessState> {
  const admin = await requireAdmin();
  const organizationId = formString(formData, "organizationId");
  const grantId = formString(formData, "grantId") || undefined;
  return run(async () => String(await revokeGrants(prisma, admin.id, { organizationId, grantId })), [`/admin/business/${organizationId}`, "/admin/business"]);
}
