"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { stripeApi } from "@/lib/billing/stripe";
import { setRenewal, SubscriptionError } from "@/lib/billing/subscriptions";
import { formString } from "@/lib/form-data";
import { renewalLimiter } from "@/lib/security/rate-limit";

export type RenewalState = { ok?: true; error?: "not_found" | "unavailable" | "rate_limited" } | undefined;

/**
 * Cancels (renew "false") or restores (renew "true") the renewal of one of the
 * user's subscriptions, from Mon compte → Facturation.
 */
export async function setRenewalAction(_prev: RenewalState, formData: FormData): Promise<RenewalState> {
  const user = await requireUser();
  const slot = renewalLimiter.take(`renewal:${user.id}`);
  if (!slot.ok) return { error: "rate_limited" };
  try {
    await setRenewal(prisma, stripeApi(), user.id, { subscriptionId: formString(formData, "subscriptionId"), renew: formString(formData, "renew") === "true" });
  } catch (err) {
    // Refused before Stripe was asked anything: not an attempt.
    if (err instanceof ZodError || (err instanceof SubscriptionError && err.code === "not_found")) slot.release();
    if (err instanceof ZodError) return { error: "not_found" };
    if (err instanceof SubscriptionError) return { error: err.code };
    throw err;
  }
  revalidatePath("/account/billing");
  return { ok: true };
}
