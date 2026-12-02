"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { stripeApi } from "@/lib/billing/stripe";
import { setRenewal, SubscriptionError } from "@/lib/billing/subscriptions";
import { formString } from "@/lib/form-data";

export type RenewalState = { ok?: true; error?: "not_found" | "unavailable" } | undefined;

/**
 * Cancels (renew "false") or restores (renew "true") the renewal of one of the
 * user's subscriptions, from Mon compte → Facturation.
 */
export async function setRenewalAction(_prev: RenewalState, formData: FormData): Promise<RenewalState> {
  const user = await requireUser();
  try {
    await setRenewal(prisma, stripeApi(), user.id, { subscriptionId: formString(formData, "subscriptionId"), renew: formString(formData, "renew") === "true" });
  } catch (err) {
    if (err instanceof ZodError) return { error: "not_found" };
    if (err instanceof SubscriptionError) return { error: err.code };
    throw err;
  }
  revalidatePath("/account/billing");
  return { ok: true };
}
