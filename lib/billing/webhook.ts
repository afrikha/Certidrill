/**
 * Stripe events (POST /api/webhooks/stripe). The only place where a purchase
 * grants a right (specs des offres §1): the return page never does.
 *
 * Idempotence: each event is recorded in stripe_event in the same transaction
 * as its effects. An event received again once processed changes nothing; one
 * whose processing failed is rolled back whole and processed again when
 * Stripe retries it. Several events can report the same purchase
 * (checkout.session.completed, then async_payment_succeeded): its payment
 * rows (one per Pass, see checkoutId) are locked and a paid payment is never
 * fulfilled twice; entitlement.paymentId is unique as a last guard.
 *
 * After the purchase (offers lot C): the invoice's page is recorded
 * (invoice.finalized, invoice.paid), a full refund withdraws the Passes of the
 * payment (charge.refunded), and so does a dispute while it lasts
 * (charge.dispute.created, or charge.dispute.updated when an inquiry becomes
 * one). A dispute over (charge.dispute.closed) leaves the payments disputed:
 * lost, the Passes stay withdrawn; won, an administrator decides whether to
 * grant them again. A cart shares one Stripe payment: its Passes go
 * together. A partial refund is left to an administrator, who knows which
 * Pass it is for.
 *
 * Monthly subscription (plan kind monthly): Stripe invoices each month. Every
 * paid invoice (invoice.paid) is a payment row and grants the access of its
 * month (an entitlement until the end of the period, plus a few days for the
 * renewal to be paid); the first one completes the payment row created at
 * checkout. So a month refunded or disputed is withdrawn like a Pass, and a
 * month not paid simply ends. The subscription row (customer.subscription.*)
 * only says whether it renews, for the account page and its cancel button.
 * Its payment intent comes with invoice_payment.paid.
 *
 * The site's owner hears of the events that matter (ADMIN_NOTIFY_EMAIL): a
 * purchase (a Pass, a cart, or the first month of a subscription; not the
 * renewals), a payment held, a subscription cancelled, renewed again or
 * ended, a refund, a dispute opened or closed. The notice is queued in the
 * transaction of the event: an event that fails queues nothing.
 */
import type { PaymentStatus, Prisma, PrismaClient } from "@prisma/client";
import type Stripe from "stripe";
import { addPass } from "@/lib/access/passes";
import { audit, auditMany } from "@/lib/audit";
import { enqueueBillingNotice, enqueuePassEmails, enqueueSubscriptionEmail } from "@/lib/email/outbox";
import { logEvent } from "@/lib/log";
import { LIVE_SUBSCRIPTION, RENEWAL_GRACE_DAYS } from "./renewal";
import type { StripeApi } from "./stripe";

/** What the webhook reads again at Stripe: subscriptions and invoices, whose events come in any order. */
type StripeReader = Pick<StripeApi, "subscriptions" | "invoices" | "charges">;

/** What Stripe says now about the object of an event, read before the transaction. */
interface Fresh {
  subscription?: Stripe.Subscription;
  invoice?: Stripe.Invoice;
  /** The Stripe customer of a charge refunded or contested. */
  customer?: string | null;
}

const SUBSCRIPTION_EVENTS = new Set(["customer.subscription.created", "customer.subscription.updated", "customer.subscription.deleted", "customer.subscription.paused", "customer.subscription.resumed"]);

/** The subscription of a subscription event, the invoice of an invoice payment, as Stripe has them now. */
async function readAtStripe(event: Stripe.Event, stripe: StripeReader | null): Promise<Fresh> {
  if (!stripe) return {};
  if (SUBSCRIPTION_EVENTS.has(event.type)) {
    // Only ours (a checkout in its metadata): another application's on the same Stripe account costs no call.
    const reported = event.data.object as Stripe.Subscription;
    return reported.metadata?.checkoutId ? { subscription: await stripe.subscriptions.retrieve(reported.id) } : {};
  }
  if (event.type === "charge.refunded") return { customer: idOf(event.data.object.customer) };
  if (event.type.startsWith("charge.dispute.")) {
    const charge = idOf((event.data.object as Stripe.Dispute).charge);
    return charge ? { customer: idOf((await stripe.charges.retrieve(charge)).customer) } : {};
  }
  if (event.type === "invoice_payment.paid") {
    const invoice = idOf(event.data.object.invoice);
    return invoice ? { invoice: await stripe.invoices.retrieve(invoice) } : {};
  }
  return {};
}

/**
 * held: paid, but no Pass can be granted (charged too little, another
 * currency, account deleted): payment status held, for an administrator.
 * review: a partial refund, or a dispute won, that an administrator settles
 * by hand (which Pass to withdraw, or give back).
 */
export type WebhookOutcome = "processed" | "duplicate" | "ignored" | "held" | "review";

/** Kept in stripe_event.error for a held payment, so that it stands out. */
export const HELD_NOTE = "held for review: charged below the plan price or in another currency, or the account was deleted; no Pass granted";
/** Kept in stripe_event.error for an event an administrator settles by hand. */
export const REVIEW_NOTE = "for review: a partial refund (no Pass withdrawn: revoke the one it is for) or a dispute won (Passes still withdrawn: grant them again if wanted), in /admin/billing";

/** What stripe_event.error keeps for an event an administrator has to look at. */
const NOTES: Partial<Record<WebhookOutcome, string>> = { held: HELD_NOTE, review: REVIEW_NOTE };

type Tx = Prisma.TransactionClient;

/**
 * `stripe` reads again at Stripe the subscription of a subscription event
 * (recordSubscription) and the invoice of an invoice payment
 * (recordInvoicePayment), and stops the renewal of a month taken back
 * (stopRenewalOfTakenBack); without it, events apply as received.
 */
export async function handleStripeEvent(db: PrismaClient, event: Stripe.Event, now = new Date(), stripe: StripeReader | null = null): Promise<WebhookOutcome> {
  try {
    // Read at Stripe first, never inside the transaction: it holds row locks and has a short time limit.
    const fresh = await readAtStripe(event, stripe);
    const result = await db.$transaction(async (tx) => {
      // Claims the event. A concurrent delivery of the same event waits here
      // for this transaction, then finds it processed.
      const claimed = await tx.$queryRaw<{ id: string }[]>`
        INSERT INTO "stripe_event" ("id", "type", "receivedAt") VALUES (${event.id}, ${event.type}, ${now})
        ON CONFLICT ("id") DO UPDATE SET "error" = NULL WHERE "stripe_event"."processedAt" IS NULL
        RETURNING "id"`;
      if (claimed.length === 0) return "duplicate";
      const outcome = await apply(tx, event, now, fresh);
      await tx.stripeEvent.update({ where: { id: event.id }, data: { processedAt: now, error: NOTES[outcome] ?? null } });
      return outcome;
    });
    // After the transaction (a call to Stripe). Should Stripe fail here, the
    // event stays processed but its error says so, and Stripe's next delivery
    // (a duplicate) tries again; any other duplicate leaves the renewal as it
    // is, which the user may have restored since.
    if (result !== "duplicate" || (await stopStillPending(db, event.id))) {
      await stopRenewalOfTakenBack(db, stripe, event).catch((err: unknown) => {
        throw new Error(`${STOP_FAILED}${err instanceof Error ? err.message : String(err)}`);
      });
    }
    return result;
  } catch (err) {
    // Kept for the administrator; the event stays unprocessed and Stripe sends it again.
    const error = (err instanceof Error ? err.message : String(err)).slice(0, 1000);
    await db.stripeEvent
      .upsert({ where: { id: event.id }, create: { id: event.id, type: event.type, receivedAt: now, error }, update: { error } })
      .catch(() => undefined);
    throw err;
  }
}

/**
 * Events that take back the money of a payment: refunded in full, or
 * contested. Only when it happens: a later dispute.updated or dispute.closed
 * does not stop again a renewal the user has since restored.
 */
const TAKEN_BACK = new Set(["charge.refunded", "charge.dispute.created"]);

/** Error kept on a processed event whose renewal could not be stopped yet. */
const STOP_FAILED = "renewal not stopped yet: ";

/** Whether an event already processed still has the renewal it takes back to stop (STOP_FAILED). */
async function stopStillPending(db: PrismaClient, eventId: string): Promise<boolean> {
  const row = await db.stripeEvent.findUnique({ where: { id: eventId }, select: { error: true } });
  return row?.error?.startsWith(STOP_FAILED) ?? false;
}

/**
 * A month refunded in full or contested (owner's choice, 2 December 2026):
 * its subscription no longer renews; it ends with the month paid, which is
 * already withdrawn. Without it, the next month would be charged and granted
 * without anyone deciding it. Stripe first, then the row; in the audit log
 * with no author (Stripe).
 */
async function stopRenewalOfTakenBack(db: PrismaClient, stripe: StripeReader | null, event: Stripe.Event): Promise<void> {
  if (!stripe || !TAKEN_BACK.has(event.type)) return;
  const intent = idOf((event.data.object as { payment_intent?: string | { id: string } | null }).payment_intent);
  if (!intent) return;
  const payments = await db.payment.findMany({
    where: { stripePaymentIntentId: intent, status: { in: ["refunded", "disputed"] }, stripeSubscriptionId: { not: null } },
    select: { stripeSubscriptionId: true },
  });
  if (payments.length === 0) return;
  const subscriptions = await db.subscription.findMany({
    where: { stripeSubscriptionId: { in: payments.map((p) => p.stripeSubscriptionId!) }, cancelAtPeriodEnd: false, status: { in: [...LIVE_SUBSCRIPTION] } },
    select: { id: true, userId: true, stripeSubscriptionId: true, certification: { select: { code: true } } },
  });
  for (const subscription of subscriptions) {
    const updated = await stripe.subscriptions.update(subscription.stripeSubscriptionId, { cancel_at_period_end: true });
    await db.$transaction(async (tx) => {
      await tx.subscription.update({ where: { id: subscription.id }, data: { cancelAtPeriodEnd: updated.cancel_at_period_end, status: updated.status } });
      await audit(tx, { actorId: null, action: "subscription.cancel", targetUserId: subscription.userId, details: { certification: subscription.certification.code, subscription: subscription.stripeSubscriptionId, reason: event.type === "charge.refunded" ? "refund" : "dispute", stripeEvent: event.id } });
    });
    logEvent("billing.subscription_stopped", { subscription: subscription.stripeSubscriptionId, event: event.type });
  }
  // Done: an earlier failure noted on the event no longer holds.
  await db.stripeEvent.updateMany({ where: { id: event.id, error: { startsWith: STOP_FAILED } }, data: { error: null } });
}

function apply(tx: Tx, event: Stripe.Event, now: Date, fresh: Fresh): Promise<WebhookOutcome> {
  switch (event.type) {
    case "checkout.session.completed":
      // A subscription: its months are paid by invoice (invoice.paid); the session only links it.
      if (event.data.object.mode === "subscription") return linkSubscription(tx, event.data.object);
      // Paid now (card), or later for delayed methods (async_payment_succeeded).
      // Nothing to pay (a 100 % discount, should one exist): fulfilled, and held below the price.
      return event.data.object.payment_status === "unpaid" ? track(tx, event.data.object) : fulfil(tx, event.data.object, now);
    case "checkout.session.async_payment_succeeded":
      if (event.data.object.mode === "subscription") return linkSubscription(tx, event.data.object);
      return fulfil(tx, event.data.object, now);
    case "checkout.session.async_payment_failed":
      return settle(tx, event.data.object, "failed");
    case "checkout.session.expired":
      return settle(tx, event.data.object, "expired");
    case "invoice.finalized":
      return recordInvoice(tx, event.data.object);
    case "invoice.paid":
      // A month of a subscription, or the invoice of a Pass.
      return subscriptionOf(event.data.object) ? payMonth(tx, event.data.object, now) : recordInvoice(tx, event.data.object);
    case "charge.refunded":
      return refund(tx, event, now, fresh);
    case "charge.dispute.created":
    case "charge.dispute.updated":
      return dispute(tx, event, now, fresh);
    case "charge.dispute.closed":
      return closeDispute(tx, event, now, fresh);
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
    case "customer.subscription.paused":
    case "customer.subscription.resumed":
      return recordSubscription(tx, event.data.object, event.created, fresh.subscription, now);
    case "invoice_payment.paid":
      return recordInvoicePayment(tx, event, now, fresh.invoice);
    default:
      return Promise.resolve("ignored");
  }
}

/**
 * The payments of the purchase a session is for (one per Pass, or the first
 * month of a subscription), locked until
 * the end of the transaction, in id order. Empty for a session Certidrill did
 * not create (another application on the same Stripe account) or that does
 * not match the recorded one. Sessions created before carts name their one
 * payment by paymentId, which is also its checkoutId.
 */
async function lockPayments(tx: Tx, session: Stripe.Checkout.Session) {
  if (session.mode !== "payment" && session.mode !== "subscription") return [];
  const checkoutId = session.metadata?.checkoutId ?? session.metadata?.paymentId ?? session.client_reference_id;
  if (!checkoutId) return [];
  const rows = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "payment" WHERE "checkoutId" = ${checkoutId} ORDER BY "id" FOR UPDATE`;
  if (rows.length === 0) return [];
  const payments = await tx.payment.findMany({
    where: { id: { in: rows.map((r) => r.id) } },
    orderBy: { id: "asc" },
    include: { customer: { select: { userId: true } }, plan: { select: { durationDays: true, kind: true } } },
  });
  // A subscription session pays a monthly plan, a payment session the other plans: anything else is not ours.
  if (payments.some((p) => (p.plan.kind === "monthly") !== (session.mode === "subscription"))) return [];
  if (payments.some((p) => p.stripeCheckoutSessionId !== null && p.stripeCheckoutSessionId !== session.id)) {
    logEvent("billing.session_mismatch", { checkoutId, sessionId: session.id });
    return [];
  }
  return payments;
}

const intentId = (session: Stripe.Checkout.Session) =>
  typeof session.payment_intent === "string" ? session.payment_intent : (session.payment_intent?.id ?? null);

/**
 * Shares an amount between the Passes of a purchase in proportion to their
 * prices, in whole cents, the remainder to the largest fractions: the shares
 * add up to the amount. One Pass gets it all.
 */
export function share(amount: number, weights: readonly number[]): number[] {
  const total = weights.reduce((n, w) => n + w, 0);
  if (weights.length === 1 || total === 0) return weights.map((_, i) => (i === 0 ? amount : 0));
  const exact = weights.map((w) => (amount * w) / total);
  const shares = exact.map(Math.floor);
  let left = amount - shares.reduce((n, x) => n + x, 0);
  const order = exact.map((x, i) => ({ i, rest: x - Math.floor(x) })).sort((a, b) => b.rest - a.rest || a.i - b.i);
  for (const { i } of order) {
    if (left <= 0) break;
    shares[i]! += 1;
    left -= 1;
  }
  return shares;
}

/** Paid: records the amounts Stripe charged, then grants each Pass and queues its e-mails. */
async function fulfil(tx: Tx, session: Stripe.Checkout.Session, now: Date): Promise<WebhookOutcome> {
  const payments = await lockPayments(tx, session);
  if (payments.length === 0) return "ignored";
  // Already fulfilled (another event of the same purchase), held, or refunded since.
  const open = payments.filter((p) => p.status === "pending" || p.status === "failed" || p.status === "expired");
  if (open.length === 0) return "processed";
  // Stripe writes currencies in lower case; a plan may not.
  const currency = (session.currency ?? payments[0]!.currency).toLowerCase();
  const sameCurrency = payments.every((p) => p.currency.toLowerCase() === currency);
  const asked = payments.reduce((n, p) => n + p.amountCents, 0);
  // What Stripe charged is recorded either way, next to the prices asked. Less
  // than the prices (a Stripe price edited by hand or out of date, see npm
  // run stripe:sync-prices) grants nothing: the whole purchase is held for an
  // administrator to refund or grant by hand. More (tax added on top) is fine.
  const short = session.amount_total === null || session.amount_total < asked || !sameCurrency;
  if (session.amount_total !== asked || !sameCurrency) {
    logEvent("billing.amount_mismatch", { checkoutId: payments[0]!.checkoutId, expected: asked, charged: session.amount_total, currency, held: short });
  }
  // Each Pass's part of the total and of the tax, in proportion to its price.
  const weights = payments.map((p) => p.amountCents);
  const charged = session.amount_total === null ? null : share(session.amount_total, weights);
  const tax = share(session.total_details?.amount_tax ?? 0, weights);
  const userId = payments[0]!.customer.userId;
  let outcome: WebhookOutcome = "processed";
  const granted: string[] = [];
  const held: string[] = [];
  for (const payment of open) {
    const index = payments.indexOf(payment);
    await tx.payment.update({
      where: { id: payment.id },
      data: {
        // Held: no Pass can follow; an administrator refunds or grants by hand (/admin/billing).
        status: short || !userId ? "held" : "paid",
        paidAt: now,
        stripeCheckoutSessionId: session.id,
        stripePaymentIntentId: intentId(session),
        chargedCents: charged?.[index] ?? null,
        chargedCurrency: currency,
        taxCents: tax[index]!,
      },
    });
    if (short) {
      held.push(payment.id);
      outcome = "held";
      continue;
    }
    if (!userId) {
      // The account was deleted before the payment was confirmed: refund by hand.
      logEvent("billing.paid_without_user", { paymentId: payment.id });
      outcome = "held";
      continue;
    }
    if (!payment.plan.durationDays) throw new Error(`plan of payment ${payment.id} has no duration`);
    const pass = await addPass(tx, { userId, certificationId: payment.certificationId, days: payment.plan.durationDays, source: "purchase", paymentId: payment.id, now });
    if (!pass) {
      // The account was deleted meanwhile (its row is locked only now): held too.
      await tx.payment.update({ where: { id: payment.id }, data: { status: "held" } });
      logEvent("billing.paid_without_user", { paymentId: payment.id });
      outcome = "held";
      continue;
    }
    await enqueuePassEmails(tx, { userId, paymentId: payment.id, certificationId: payment.certificationId, expiresAt: pass.expiresAt, now });
    granted.push(payment.id);
    logEvent("billing.pass_granted", { paymentId: payment.id, entitlementId: pass.id });
  }
  await noticePurchase(tx, userId, { granted, held }, now);
  return outcome;
}

/** The owner's notices of a purchase paid: one for the whole cart, one for the payments held; none for a payment whose account is gone (logged). */
async function noticePurchase(tx: Tx, userId: string | null, { granted, held }: { granted: string[]; held: string[] }, now: Date) {
  if (granted.length > 0) await enqueueBillingNotice(tx, { userId, notice: "purchase", ref: { paymentIds: granted }, key: granted[0]!, now });
  if (held.length > 0) await enqueueBillingNotice(tx, { userId, notice: "held", ref: { paymentIds: held }, key: held[0]!, now });
}

/** Completed but not paid yet (a delayed method): only the payment intent is recorded. */
async function track(tx: Tx, session: Stripe.Checkout.Session): Promise<WebhookOutcome> {
  const payments = await lockPayments(tx, session);
  if (payments.length === 0) return "ignored";
  const pending = payments.filter((p) => p.status === "pending").map((p) => p.id);
  if (pending.length > 0) await tx.payment.updateMany({ where: { id: { in: pending } }, data: { stripeCheckoutSessionId: session.id, stripePaymentIntentId: intentId(session) } });
  return "processed";
}

/** Failed or expired: only payments still pending change (a late event never undoes a payment). */
async function settle(tx: Tx, session: Stripe.Checkout.Session, status: Extract<PaymentStatus, "failed" | "expired">): Promise<WebhookOutcome> {
  const payments = await lockPayments(tx, session);
  if (payments.length === 0) return "ignored";
  const pending = payments.filter((p) => p.status === "pending").map((p) => p.id);
  if (pending.length > 0) await tx.payment.updateMany({ where: { id: { in: pending } }, data: { status } });
  return "processed";
}

/**
 * The invoice of a purchase (invoice_creation, ./checkout.ts): its page is
 * shown on /account/billing. Found by the checkoutId of its metadata, so the
 * order of the events does not matter; only Stripe's HTTPS page is kept.
 */
async function recordInvoice(tx: Tx, invoice: Stripe.Invoice): Promise<WebhookOutcome> {
  const checkoutId = invoice.metadata?.checkoutId;
  if (!checkoutId) return "ignored";
  const url = invoice.hosted_invoice_url?.startsWith("https://") ? invoice.hosted_invoice_url : null;
  const { count } = await tx.payment.updateMany({ where: { checkoutId }, data: { stripeInvoiceId: invoice.id, ...(url && { invoiceUrl: url }) } });
  return count === 0 ? "ignored" : "processed";
}

const idOf = (value: string | { id: string } | null | undefined) => (typeof value === "string" ? value : (value?.id ?? null));

/**
 * A refund or dispute whose payment intent is not known yet. For a month of a
 * subscription, the intent comes with invoice_payment.paid, which Stripe may
 * send later: while the event is young and the charge is one of our
 * customers', it fails, so that Stripe sends it again. Else it is not ours.
 */
async function notRecordedYet(tx: Tx, event: Stripe.Event, now: Date, fresh: Fresh): Promise<WebhookOutcome> {
  const young = now.getTime() - event.created * 1000 < WAIT_FOR_INVOICE_MS;
  if (young && fresh.customer && (await tx.billingCustomer.count({ where: { stripeCustomerId: fresh.customer } })) > 0) {
    throw new Error(`payment of ${event.type} not recorded yet`);
  }
  return "ignored";
}

/** The payments of a Stripe payment intent (one per Pass of the purchase), locked, with their Pass. */
async function lockByIntent(tx: Tx, intent: string | null) {
  if (!intent) return [];
  const rows = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "payment" WHERE "stripePaymentIntentId" = ${intent} ORDER BY "id" FOR UPDATE`;
  if (rows.length === 0) return [];
  return tx.payment.findMany({
    where: { id: { in: rows.map((r) => r.id) } },
    orderBy: { id: "asc" },
    select: {
      id: true,
      status: true,
      disputeClosedAt: true,
      customer: { select: { userId: true } },
      entitlement: { select: { id: true, userId: true, source: true, expiresAt: true, revokedAt: true, certification: { select: { code: true } } } },
    },
  });
}

type IntentPayment = Awaited<ReturnType<typeof lockByIntent>>[number];

/** Withdraws the Passes of these payments, each with its trace in the audit log (no actor: Stripe). */
async function revokePasses(tx: Tx, payments: IntentPayment[], reason: "refund" | "dispute", event: Stripe.Event, now: Date) {
  const passes = payments.flatMap(({ entitlement: e }) => (e && !e.revokedAt ? [e] : []));
  if (passes.length === 0) return;
  await tx.entitlement.updateMany({ where: { id: { in: passes.map((e) => e.id) } }, data: { revokedAt: now } });
  await auditMany(
    tx,
    passes.map((e) => ({
      actorId: null,
      action: "entitlement.revoke",
      targetUserId: e.userId,
      details: { entitlementId: e.id, certification: e.certification.code, source: e.source, expiresAt: e.expiresAt.toISOString(), reason, stripeEvent: event.id },
    })),
  );
  for (const e of passes) logEvent("billing.pass_revoked", { entitlementId: e.id, reason });
}

/**
 * Refunded in Stripe. In full: every Pass of the payment is withdrawn and the
 * payments read refunded. In part: nothing changes here, as the part refunded
 * may be for one Pass of a cart, or a gesture: an administrator decides.
 */
async function refund(tx: Tx, event: Stripe.ChargeRefundedEvent, now: Date, fresh: Fresh): Promise<WebhookOutcome> {
  const charge = event.data.object;
  const payments = await lockByIntent(tx, idOf(charge.payment_intent));
  if (payments.length === 0) return notRecordedYet(tx, event, now, fresh);
  // Already refunded in full: a later partial refund event (or a repeat) has nothing left to decide.
  if (payments.every((p) => p.status === "refunded")) return "processed";
  const userId = payments[0]!.customer.userId;
  if (!charge.refunded) {
    logEvent("billing.partial_refund", { paymentIntent: idOf(charge.payment_intent), refunded: charge.amount_refunded, amount: charge.amount });
    // Each partial refund is a new amount refunded so far: one notice each.
    const paymentIds = payments.map((p) => p.id);
    await enqueueBillingNotice(tx, { userId, notice: "partial_refund", ref: { paymentIds }, key: `${paymentIds[0]}:${charge.amount_refunded}`, now });
    return "review";
  }
  const settled = payments.filter((p) => p.status === "paid" || p.status === "held" || p.status === "disputed");
  if (settled.length === 0) return "processed";
  await tx.payment.updateMany({ where: { id: { in: settled.map((p) => p.id) } }, data: { status: "refunded" } });
  await revokePasses(tx, settled, "refund", event, now);
  await enqueueBillingNotice(tx, { userId, notice: "refund", ref: { paymentIds: settled.map((p) => p.id) }, key: settled[0]!.id, now });
  return "processed";
}

/** A dispute still open (an inquiry, warning_*, is only a question from the bank; won and lost are over). */
const OPEN_DISPUTE = new Set<Stripe.Dispute.Status>(["needs_response", "under_review"]);

/**
 * Contested by the buyer with their bank: the Passes are withdrawn while the
 * dispute lasts. Opened directly (created), or by an inquiry the bank turns
 * into a dispute (updated). Only paid payments change: a held one has no Pass
 * and stays in the list for an administrator, so that closing the dispute
 * never makes it paid.
 */
async function dispute(tx: Tx, event: Stripe.ChargeDisputeCreatedEvent | Stripe.ChargeDisputeUpdatedEvent, now: Date, fresh: Fresh): Promise<WebhookOutcome> {
  const contest = event.data.object;
  const payments = await lockByIntent(tx, idOf(contest.payment_intent));
  if (payments.length === 0) return notRecordedYet(tx, event, now, fresh);
  if (!OPEN_DISPUTE.has(contest.status)) return "processed";
  // Stripe does not keep the order of events: one opening the dispute that comes after its close changes nothing.
  const open = payments.filter((p) => p.status === "paid" && !p.disputeClosedAt);
  if (open.length === 0) return "processed";
  await tx.payment.updateMany({ where: { id: { in: open.map((p) => p.id) } }, data: { status: "disputed" } });
  await revokePasses(tx, open, "dispute", event, now);
  await enqueueBillingNotice(tx, { userId: payments[0]!.customer.userId, notice: "dispute", ref: { paymentIds: open.map((p) => p.id) }, key: open[0]!.id, now });
  return "processed";
}

/**
 * The dispute is over. Lost: the money went back to the buyer, the Passes
 * stay withdrawn, or are withdrawn now if the close comes before the event
 * that opened the dispute (Stripe does not keep the order). Won: the money
 * stays with us but the payments stay "disputed" and the Passes withdrawn; the
 * event goes to review (/admin/billing), where an administrator gives the
 * Passes back by hand if they are still wanted (a Pass may have been bought
 * again meanwhile, or the account closed).
 */
async function closeDispute(tx: Tx, event: Stripe.ChargeDisputeClosedEvent, now: Date, fresh: Fresh): Promise<WebhookOutcome> {
  const contest = event.data.object;
  const payments = await lockByIntent(tx, idOf(contest.payment_intent));
  if (payments.length === 0) return notRecordedYet(tx, event, now, fresh);
  // An inquiry closed (warning_closed) was never a dispute: the bank may still open one.
  if (contest.status !== "won" && contest.status !== "lost") return "processed";
  // A dispute over: a late event that opens it again is ignored (dispute()).
  const closing = await tx.payment.updateMany({ where: { id: { in: payments.map((p) => p.id) }, disputeClosedAt: null }, data: { disputeClosedAt: now } });
  // Closed once: the same close reported again tells the owner nothing new.
  if (closing.count > 0) {
    const paymentIds = payments.map((p) => p.id);
    await enqueueBillingNotice(tx, { userId: payments[0]!.customer.userId, notice: "dispute_closed", ref: { paymentIds, outcome: contest.status }, key: paymentIds[0]!, now });
  }
  if (contest.status === "lost") {
    // Never seen open (events out of order): withdrawn now, as an open dispute would have.
    const paid = payments.filter((p) => p.status === "paid");
    if (paid.length > 0) {
      await tx.payment.updateMany({ where: { id: { in: paid.map((p) => p.id) } }, data: { status: "disputed" } });
      await revokePasses(tx, paid, "dispute", event, now);
    }
    return "processed";
  }
  const disputed = payments.filter((p) => p.status === "disputed");
  if (contest.status !== "won" || disputed.length === 0) return "processed";
  // Still disputed, not paid: "paid" means a Pass given, and this one stays
  // withdrawn until an administrator grants it again (it may have been bought
  // again meanwhile).
  logEvent("billing.dispute_won", { paymentIntent: idOf(contest.payment_intent), payments: disputed.length });
  return "review";
}


// ------------------------------------------------------------------ monthly subscription

const DAY_MS = 86_400_000;

/** The subscription a Stripe invoice is a month of, with the metadata set at checkout; null for another invoice. */
function subscriptionOf(invoice: Stripe.Invoice): { id: string; checkoutId: string | null } | null {
  const details = invoice.parent?.subscription_details;
  if (!details) return null;
  return { id: idOf(details.subscription)!, checkoutId: details.metadata?.checkoutId ?? null };
}

/** The payment rows of a subscription's purchase (the first month, then the renewals), locked. */
async function lockPurchase(tx: Tx, checkoutId: string) {
  const rows = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "payment" WHERE "checkoutId" = ${checkoutId} ORDER BY "createdAt", "id" FOR UPDATE`;
  if (rows.length === 0) return [];
  return tx.payment.findMany({
    where: { id: { in: rows.map((r) => r.id) } },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    include: { customer: { select: { userId: true, stripeCustomerId: true } }, plan: { select: { kind: true } } },
  });
}

/** The session of a subscription completed: its id and the subscription's are recorded on the first payment. */
async function linkSubscription(tx: Tx, session: Stripe.Checkout.Session): Promise<WebhookOutcome> {
  const payments = await lockPayments(tx, session);
  if (payments.length === 0) return "ignored";
  const subscription = idOf(session.subscription);
  const ids = payments.map((p) => p.id);
  // Each on its own: the subscription's events may have recorded its id first (Stripe keeps no order),
  // and the session must still be found by the return page (purchaseStatus).
  await tx.payment.updateMany({ where: { id: { in: ids }, stripeCheckoutSessionId: null }, data: { stripeCheckoutSessionId: session.id } });
  if (subscription) await tx.payment.updateMany({ where: { id: { in: ids }, stripeSubscriptionId: null }, data: { stripeSubscriptionId: subscription } });
  return "processed";
}

/** The end of the current month of a subscription (on its item since the 2025 API versions). */
function periodEnd(subscription: Stripe.Subscription): Date | null {
  const ends = subscription.items.data.map((i) => i.current_period_end).filter((n): n is number => typeof n === "number");
  return ends.length === 0 ? null : new Date(Math.max(...ends) * 1000);
}

/**
 * A subscription created, renewed, cancelled or ended, as Stripe reports it:
 * the row says whether it renews and until when it is paid. Found by the
 * checkoutId of its metadata; an event older than the last one applied
 * (Stripe does not keep the order) changes nothing. Stripe dates its events
 * to the second, so the subscription is read again at Stripe, whose state is
 * the latest: two events of the same second, or one delivered late, cannot
 * bring back an older state.
 */
async function recordSubscription(tx: Tx, reported: Stripe.Subscription, created: number, fresh: Stripe.Subscription | undefined, now: Date): Promise<WebhookOutcome> {
  let subscription = reported;
  const checkoutId = subscription.metadata?.checkoutId;
  if (!checkoutId) return "ignored";
  const payments = await lockPurchase(tx, checkoutId);
  const first = payments[0];
  if (!first || first.plan.kind !== "monthly") return "ignored";
  // The metadata name the purchase; the subscription must also be its buyer's (as in payMonth).
  const customer = idOf(subscription.customer);
  if (customer && customer !== first.customer.stripeCustomerId) {
    logEvent("billing.customer_mismatch", { checkoutId: first.checkoutId, subscription: subscription.id });
    return "review";
  }
  const at = new Date(created * 1000);
  const existing = await tx.subscription.findUnique({ where: { stripeSubscriptionId: subscription.id }, select: { id: true, stripeUpdatedAt: true, cancelAtPeriodEnd: true, endedAt: true } });
  if (existing && existing.stripeUpdatedAt > at) return "processed";
  // Stripe's state now, whatever the order the events came in (two of the same second, one late).
  if (fresh) subscription = fresh;
  const state = {
    status: subscription.status,
    currentPeriodEnd: periodEnd(subscription),
    cancelAtPeriodEnd: subscription.cancel_at_period_end,
    endedAt: subscription.ended_at ? new Date(subscription.ended_at * 1000) : null,
    stripeUpdatedAt: at,
  };
  const row = existing
    ? await tx.subscription.update({ where: { id: existing.id }, data: state, select: { id: true } })
    : await tx.subscription.create({
      data: {
        ...state,
        stripeSubscriptionId: subscription.id,
        checkoutId,
        userId: first.customer.userId,
        billingCustomerId: first.billingCustomerId,
        planId: first.planId,
        certificationId: first.certificationId,
      },
      select: { id: true },
    });
  await tx.payment.updateMany({ where: { checkoutId, stripeSubscriptionId: null }, data: { stripeSubscriptionId: subscription.id } });
  await noticeSubscriptionChange(tx, { before: existing, after: state, subscriptionId: row.id, payments, created, now });
  // Ended (cancelled at the end of the month paid, or unpaid): the access stops
  // then, without the days kept for a renewal that will not come.
  if (state.endedAt) {
    await tx.entitlement.updateMany({
      where: { payment: { is: { checkoutId } }, revokedAt: null, startsAt: { lt: state.endedAt }, expiresAt: { gt: state.endedAt } },
      data: { expiresAt: state.endedAt },
    });
  }
  logEvent("billing.subscription", { subscription: subscription.id, status: subscription.status, cancelAtPeriodEnd: subscription.cancel_at_period_end });
  return "processed";
}

/**
 * Tells the owner when a subscription that was paid at least once is
 * cancelled (no renewal), renewed again, or ended. A subscription never paid
 * (its first payment abandoned) ends without a notice.
 */
async function noticeSubscriptionChange(
  tx: Tx,
  { before, after, subscriptionId, payments, created, now }: {
    before: { cancelAtPeriodEnd: boolean; endedAt: Date | null } | null;
    after: { cancelAtPeriodEnd: boolean; endedAt: Date | null };
    subscriptionId: string;
    payments: Awaited<ReturnType<typeof lockPurchase>>;
    created: number;
    now: Date;
  },
) {
  if (!payments.some((p) => p.paidAt !== null)) return;
  const was = before ?? { cancelAtPeriodEnd: false, endedAt: null };
  let notice: "cancel" | "resume" | "ended" | null = null;
  if (after.endedAt) notice = was.endedAt ? null : "ended";
  else if (after.cancelAtPeriodEnd !== was.cancelAtPeriodEnd) notice = after.cancelAtPeriodEnd ? "cancel" : "resume";
  if (!notice) return;
  // A subscription ends once; it may be cancelled and renewed again several times (one notice per Stripe change).
  // Two changes in the same second of Stripe's clock share a key, so give one notice: enough for the owner.
  const key = notice === "ended" ? subscriptionId : `${subscriptionId}:${created}`;
  await enqueueBillingNotice(tx, { userId: payments[0]!.customer.userId, notice, ref: { subscriptionId }, key, now });
}

/** The period an invoice of a subscription pays for: that of its line (invoice.period_* is the previous one). */
function paidPeriod(invoice: Stripe.Invoice): { start: Date; end: Date } | null {
  const line = invoice.lines?.data.find((l) => l.period?.end);
  if (!line) return null;
  return { start: new Date(line.period.start * 1000), end: new Date(line.period.end * 1000) };
}

/** The tax of an invoice, all rates together. */
const invoiceTax = (invoice: Stripe.Invoice) => (invoice.total_taxes ?? []).reduce((n, t) => n + t.amount, 0);

/**
 * A month of a subscription paid (invoice.paid): the first one completes the
 * payment created at checkout, each renewal is a new payment row of the same
 * purchase. Each grants the access of its month. Charged below the price (or
 * in another currency): held for an administrator, like a Pass.
 */
async function payMonth(tx: Tx, invoice: Stripe.Invoice, now: Date): Promise<WebhookOutcome> {
  const ref = subscriptionOf(invoice)!;
  if (!ref.checkoutId) return "ignored";
  const payments = await lockPurchase(tx, ref.checkoutId);
  const first = payments[0];
  if (!first || first.plan.kind !== "monthly") return "ignored";
  // Already recorded (the same invoice reported again).
  if (payments.some((p) => p.stripeInvoiceId === invoice.id)) return "processed";
  // The metadata name the purchase; the invoice must also be its buyer's: else nothing is granted.
  const customer = idOf(invoice.customer);
  if (customer && customer !== first.customer.stripeCustomerId) {
    logEvent("billing.customer_mismatch", { checkoutId: first.checkoutId, invoice: invoice.id });
    return "review";
  }
  const period = paidPeriod(invoice);
  if (!period) throw new Error(`invoice ${invoice.id} has no period`);
  const currency = invoice.currency.toLowerCase();
  const short = invoice.amount_paid < first.amountCents || currency !== first.currency.toLowerCase();
  if (invoice.amount_paid !== first.amountCents || currency !== first.currency.toLowerCase()) {
    logEvent("billing.amount_mismatch", { checkoutId: first.checkoutId, invoice: invoice.id, expected: first.amountCents, charged: invoice.amount_paid, currency, held: short });
  }
  const userId = first.customer.userId;
  const paid = {
    status: (short || !userId ? "held" : "paid") as PaymentStatus,
    paidAt: now,
    stripeInvoiceId: invoice.id,
    stripeSubscriptionId: ref.id,
    invoiceUrl: invoice.hosted_invoice_url?.startsWith("https://") ? invoice.hosted_invoice_url : null,
    chargedCents: invoice.amount_paid,
    chargedCurrency: currency,
    taxCents: invoiceTax(invoice),
  };
  // The first month: the row created at checkout, not paid yet. Pending, or
  // expired when the session's expiry was recorded before its invoice (a
  // session closed as it was paid). Any other row is a month already recorded:
  // a new month is a new row.
  const opening = first.stripeInvoiceId === null && (first.status === "pending" || first.status === "expired");
  const payment = opening
    ? await tx.payment.update({ where: { id: first.id }, data: paid })
    : await tx.payment.create({
        data: {
          ...paid,
          checkoutId: first.checkoutId,
          billingCustomerId: first.billingCustomerId,
          planId: first.planId,
          certificationId: first.certificationId,
          amountCents: first.amountCents,
          currency: first.currency,
          // No checkout session: the return page of the subscription shows its first month only.
          // The waiver and the terms accepted when subscribing cover its renewals.
          waiverAcceptedAt: first.waiverAcceptedAt,
          waiverText: first.waiverText,
          termsVersion: first.termsVersion,
        },
      });
  if (paid.status === "held") {
    if (!userId) logEvent("billing.paid_without_user", { paymentId: payment.id });
    await enqueueBillingNotice(tx, { userId, notice: "held", ref: { paymentIds: [payment.id] }, key: payment.id, now });
    return "held";
  }
  const locked = await tx.$queryRaw<{ id: string }[]>`SELECT id FROM "user" WHERE id = ${userId!} FOR UPDATE`;
  if (locked.length === 0) {
    await tx.payment.update({ where: { id: payment.id }, data: { status: "held" } });
    logEvent("billing.paid_without_user", { paymentId: payment.id });
    return "held";
  }
  // The month paid, from its start (or now, if paid late), plus the grace for the next renewal.
  const startsAt = period.start < now ? period.start : now;
  // The subscription already ended (its end delivered before this invoice): no access beyond that end.
  const ended = (await tx.subscription.findUnique({ where: { stripeSubscriptionId: ref.id }, select: { endedAt: true } }))?.endedAt;
  let expiresAt = new Date(period.end.getTime() + RENEWAL_GRACE_DAYS * DAY_MS);
  if (ended && ended < expiresAt) expiresAt = ended < startsAt ? startsAt : ended;
  const access = await tx.entitlement.create({
    data: { userId: userId!, certificationId: first.certificationId, source: "purchase", paymentId: payment.id, startsAt, expiresAt },
    select: { id: true },
  });
  if (opening) {
    await enqueueSubscriptionEmail(tx, { userId: userId!, paymentId: payment.id, now });
    await enqueueBillingNotice(tx, { userId, notice: "purchase", ref: { paymentIds: [payment.id] }, key: payment.id, now });
  }
  logEvent("billing.month_granted", { paymentId: payment.id, entitlementId: access.id, renewal: !opening });
  return "processed";
}

/** An invoice of one of our purchases: its metadata (Pass) or its subscription's (monthly) name a checkout we have. */
async function ourInvoice(tx: Tx, invoice: Stripe.Invoice): Promise<boolean> {
  const checkoutId = invoice.parent?.subscription_details?.metadata?.checkoutId ?? invoice.metadata?.checkoutId;
  return !!checkoutId && (await tx.payment.count({ where: { checkoutId } })) > 0;
}

/** Events younger than this are retried when their invoice is not recorded yet (events arrive in any order). */
const WAIT_FOR_INVOICE_MS = 60 * 60_000;

/**
 * The payment of a subscription's invoice (invoice_payment.paid): its payment
 * intent, so that a refund or a dispute of that month finds it (charge.*).
 * Sent at about the same time as invoice.paid: while the invoice's payment
 * row does not exist yet, the event fails and Stripe sends it again.
 */
async function recordInvoicePayment(tx: Tx, event: Stripe.InvoicePaymentPaidEvent, now: Date, fresh: Stripe.Invoice | undefined): Promise<WebhookOutcome> {
  const paymentOfInvoice = event.data.object;
  const intent = idOf(paymentOfInvoice.payment.payment_intent);
  const invoice = idOf(paymentOfInvoice.invoice);
  if (!intent || !invoice) return "ignored";
  const { count } = await tx.payment.updateMany({ where: { stripeInvoiceId: invoice, stripePaymentIntentId: null }, data: { stripePaymentIntentId: intent } });
  if (count > 0) return "processed";
  if (await tx.payment.count({ where: { stripeInvoiceId: invoice } })) return "processed";
  // An invoice of another application on the same Stripe account: not ours, nothing to wait for.
  if (fresh && !(await ourInvoice(tx, fresh))) return "ignored";
  // Not recorded yet: Stripe retries. An invoice that is not ours stops being retried after a while.
  if (now.getTime() - event.created * 1000 < WAIT_FOR_INVOICE_MS) throw new Error(`invoice ${invoice} not recorded yet`);
  return "ignored";
}
