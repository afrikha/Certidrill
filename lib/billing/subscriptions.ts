/**
 * The user's monthly subscriptions (one per certification), and cancelling
 * them: from the account page, in one click and a confirmation, as French
 * law requires for contracts concluded online (Code de la consommation,
 * art. L215-1-1). Cancelling stops the renewal: the month already paid runs
 * to its end. Until then the cancellation can be undone.
 */
import type { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { audit } from "@/lib/audit";
import { enqueueBillingNotice } from "@/lib/email/outbox";
import { logError, logEvent } from "@/lib/log";
import { LIVE_SUBSCRIPTION } from "./renewal";
import type { StripeApi } from "./stripe";

/** Statuses shown on the account page: a subscription that runs, or still has to be paid. */
const SHOWN = [...LIVE_SUBSCRIPTION];

/** The user's subscriptions still running, by certification. */
export function userSubscriptions(db: PrismaClient, userId: string) {
  return db.subscription.findMany({
    where: { userId, status: { in: SHOWN } },
    orderBy: { certification: { code: "asc" } },
    select: { id: true, status: true, currentPeriodEnd: true, cancelAtPeriodEnd: true, certification: { select: { code: true, title: true } } },
  });
}

export class SubscriptionError extends Error {
  constructor(readonly code: "not_found" | "unavailable") {
    super(code);
    this.name = "SubscriptionError";
  }
}

const renewalSchema = z.object({ subscriptionId: z.string().trim().min(1).max(64), renew: z.boolean() });

/**
 * Stops (renew false) or restores (renew true) the renewal of one of the
 * user's subscriptions, at Stripe first, then here. The webhook that follows
 * (customer.subscription.updated) confirms it.
 */
export async function setRenewal(db: PrismaClient, stripe: StripeApi | null, userId: string, input: z.input<typeof renewalSchema>): Promise<void> {
  const { subscriptionId, renew } = renewalSchema.parse(input);
  const subscription = await db.subscription.findFirst({
    where: { id: subscriptionId, userId, status: { in: SHOWN } },
    select: { id: true, stripeSubscriptionId: true, cancelAtPeriodEnd: true, certification: { select: { code: true } } },
  });
  if (!subscription) throw new SubscriptionError("not_found");
  if (subscription.cancelAtPeriodEnd === !renew) return;
  if (!stripe) throw new SubscriptionError("unavailable");
  let updated: Awaited<ReturnType<StripeApi["subscriptions"]["update"]>>;
  try {
    updated = await stripe.subscriptions.update(subscription.stripeSubscriptionId, { cancel_at_period_end: !renew });
  } catch (err) {
    // Stripe unreachable or refusing: nothing changed, the user can try again.
    logError("billing.renewal_failed", err, { subscription: subscription.stripeSubscriptionId });
    throw new SubscriptionError("unavailable");
  }
  await db.$transaction(async (tx) => {
    // Not dated: Stripe's clock, not ours, orders the events. An older event delivered after this
    // has the subscription read again at Stripe (recordSubscription), which has this change.
    const changed = await tx.subscription.updateMany({
      where: { id: subscription.id, cancelAtPeriodEnd: !updated.cancel_at_period_end },
      data: { cancelAtPeriodEnd: updated.cancel_at_period_end, status: updated.status },
    });
    if (changed.count === 0) await tx.subscription.update({ where: { id: subscription.id }, data: { status: updated.status } });
    // The owner's notice: here, as the webhook that follows finds the change already recorded.
    // Unless that webhook came first and told the owner already.
    if (changed.count > 0) {
      const notice = updated.cancel_at_period_end ? "cancel" : "resume";
      await enqueueBillingNotice(tx, { userId, notice, ref: { subscriptionId: subscription.id }, key: `${subscription.id}:account:${Date.now()}`, now: new Date() });
    }
    await audit(tx, { actorId: userId, action: renew ? "subscription.resume" : "subscription.cancel", targetUserId: userId, details: { certification: subscription.certification.code, subscription: subscription.stripeSubscriptionId } });
  });
  logEvent(renew ? "billing.subscription_resumed" : "billing.subscription_cancelled", { subscription: subscription.stripeSubscriptionId });
}
