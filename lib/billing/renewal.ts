/**
 * The access of a month of subscription runs a few days past the date Stripe
 * renews it: the renewal's payment may take that long (a retried card), and
 * the next month starts where the paid one ends.
 */
export const RENEWAL_GRACE_DAYS = 3;

const DAY_MS = 86_400_000;

/** The renewal date of a month whose access ends on `accessEnd`. */
export function renewalDate(accessEnd: Date): Date {
  return new Date(accessEnd.getTime() - RENEWAL_GRACE_DAYS * DAY_MS);
}

/**
 * Stripe statuses of a subscription that still runs or may still start: a
 * second one on the same certification is refused while one is in these, and
 * the account page shows them (and lets the user cancel them).
 */
export const LIVE_SUBSCRIPTION = ["incomplete", "trialing", "active", "past_due", "unpaid", "paused"] as const;
