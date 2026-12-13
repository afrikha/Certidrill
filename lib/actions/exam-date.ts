"use server";

import { revalidatePath } from "next/cache";
import { getLocale, getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { formString } from "@/lib/form-data";
import { logError } from "@/lib/log";
import { pageCurrency } from "@/lib/billing/page-currency";
import { kickEmailWorker } from "@/lib/email/worker";
import {
  ExamDateError,
  FOLLOWUP_ANSWERS,
  recordFollowUp,
  RESULT_PURPOSE,
  saveExamDate,
  stopEmails,
  UNSUBSCRIBE_PURPOSE,
  type ExamDateChoice,
  type ExamDateErrorCode,
  type FollowUpAnswer,
} from "@/lib/exam-dates";
import { readToken } from "@/lib/security/signed-token";
import type { ExamDateSource } from "@prisma/client";

export type ExamDateState = { ok?: "scheduled" | "not_booked" | "declined"; date?: string | null; emails?: boolean; error?: ExamDateErrorCode } | undefined;

const SOURCES: readonly ExamDateSource[] = ["free_mock_end", "mock_end", "dashboard"];

/** The exam date block (end of a mock exam, dashboard). Never required: leaving the page answers nothing. */
export async function saveExamDateAction(_prev: ExamDateState, formData: FormData): Promise<ExamDateState> {
  const user = await requireUser();
  const answer = formString(formData, "choice");
  const choice: ExamDateChoice =
    answer === "not_booked" || answer === "declined" ? { status: answer } : { status: "scheduled", date: formString(formData, "date").trim() };
  const rawSource = formString(formData, "source");
  const source = SOURCES.find((s) => s === rawSource) ?? "dashboard";
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "examDate" });
  try {
    const saved = await saveExamDate(prisma, {
      userId: user.id,
      certificationCode: formString(formData, "certification"),
      choice,
      optIn: formString(formData, "optIn") === "on",
      locale,
      // The text of the box and what it announces, as shown: the proof of consent.
      consentText: `${t("optIn")} — ${t("subtitle")}`,
      currency: await pageCurrency(user.id),
      source,
    });
    // E-mail 1 leaves now rather than at the next pass of the worker.
    if (saved.sendsNow) kickEmailWorker(prisma).catch((err: unknown) => logError("email.kick", err));
    revalidatePath("/dashboard");
    return { ok: saved.status as "scheduled" | "not_booked" | "declined", date: saved.examDate, emails: saved.emails };
  } catch (err) {
    if (err instanceof ExamDateError) return { error: err.code };
    throw err;
  }
}

export type LinkState = { ok?: true; certifications?: string[]; error?: "invalid_link" } | undefined;

/** The unsubscribe page (signed link, no sign-in): this certification, or all of them. */
export async function unsubscribeAction(_prev: LinkState, formData: FormData): Promise<LinkState> {
  const value = readToken(UNSUBSCRIBE_PURPOSE, formString(formData, "t"));
  if (!value) return { error: "invalid_link" };
  const [examDateId, via] = value.split(":");
  const done = await stopEmails(prisma, { examDateId: examDateId!, all: formString(formData, "scope") === "all", via: via ?? "link" });
  return done ? { ok: true, certifications: done.certifications } : { error: "invalid_link" };
}

export type ResultState = { ok?: FollowUpAnswer; error?: "invalid_link" } | undefined;

/** The answer to the e-mail of the day after the exam (signed link, no sign-in). */
export async function examResultAction(_prev: ResultState, formData: FormData): Promise<ResultState> {
  const examDateId = readToken(RESULT_PURPOSE, formString(formData, "t"));
  const answer = FOLLOWUP_ANSWERS.find((a) => a === formString(formData, "r"));
  if (!examDateId || !answer) return { error: "invalid_link" };
  const done = await recordFollowUp(prisma, { examDateId, answer });
  return done ? { ok: answer } : { error: "invalid_link" };
}
