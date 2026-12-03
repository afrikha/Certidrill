/**
 * The monthly subscription to one certification, on a real PostgreSQL,
 * without Stripe: a fake API client, and events built as Stripe sends them
 * (API 2026-10-28). Each paid invoice gives one month of access; cancelling
 * stops the renewal and the access ends with the month paid.
 */
import path from "node:path";
import type Stripe from "stripe";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { prisma as db } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import { getAccess } from "@/lib/access";
import { BillingError, buyerCurrency, CHECKOUT_MINUTES, purchaseStatus, startCheckout } from "@/lib/billing/checkout";
import { handleStripeEvent } from "@/lib/billing/webhook";
import { INVOICE_FOOTER, invoiceFooter } from "@/lib/billing/terms";
import { eraseDeletedCustomers } from "@/lib/billing/erase";
import { RENEWAL_GRACE_DAYS } from "@/lib/billing/renewal";
import { setRenewal, SubscriptionError, userSubscriptions } from "@/lib/billing/subscriptions";
import type { StripeApi } from "@/lib/billing/stripe";
import { drainOutbox, type Mail } from "@/lib/email/outbox";
import { SWITCHES } from "@/lib/settings";

const BASE = "http://localhost:3000";
const T0 = new Date("2026-12-02T10:00:00Z");
const DAY = 86_400_000;
const at = (days: number) => new Date(T0.getTime() + days * DAY);
const unix = (d: Date) => Math.floor(d.getTime() / 1000);
/** One month of the tests: 2 December → 2 January → 2 February. */
const MONTH_END = new Date("2027-01-02T10:00:00Z");
const NEXT_END = new Date("2027-02-02T10:00:00Z");

let certificationId: string;
let n = 0;

function fakeStripe({ failUpdate = false, paidBeforeExpiry = false } = {}) {
  const calls = { sessions: [] as unknown[][], updates: [] as unknown[][], expired: [] as string[] };
  const api = {
    customers: { create: vi.fn(async () => ({ id: `cus_sub_${++n}` })), update: vi.fn(async (id: string) => ({ id })), del: vi.fn() },
    checkout: {
      sessions: {
        create: vi.fn(async (...args: unknown[]) => {
          calls.sessions.push(args);
          const id = `cs_sub_${++n}`;
          return { id, url: `https://checkout.stripe.test/${id}` };
        }),
        // Like Stripe, only an open session can be closed: one paid meanwhile is refused.
        expire: vi.fn(async (id: string) => {
          if (paidBeforeExpiry) throw Object.assign(new Error("Only Checkout Sessions with a status of open can be expired."), { type: "StripeInvalidRequestError", statusCode: 400 });
          calls.expired.push(id);
          return { id, status: "expired" };
        }),
        retrieve: vi.fn(async (id: string) => ({ id, status: paidBeforeExpiry ? "complete" : "expired" })),
      },
    },
    subscriptions: {
      update: vi.fn(async (id: string, params: { cancel_at_period_end: boolean }) => {
        calls.updates.push([id, params]);
        if (failUpdate) throw Object.assign(new Error("Request timed out"), { type: "StripeConnectionError" });
        return { id, status: "active", cancel_at_period_end: params.cancel_at_period_end };
      }),
    },
  };
  return { api: api as unknown as StripeApi, calls };
}

const event = (type: string, object: Record<string, unknown>, created = T0): Stripe.Event =>
  ({ id: `evt_sub_${++n}`, object: "event", type, created: unix(created), data: { object } }) as unknown as Stripe.Event;

/** A subscription as Stripe reports it (customer.subscription.*). */
const subscriptionObject = (id: string, checkoutId: string, extra: Record<string, unknown> = {}) => ({
  id,
  object: "subscription",
  status: "active",
  metadata: { checkoutId, certificationCode: "az-104" },
  cancel_at_period_end: false,
  ended_at: null,
  items: { object: "list", data: [{ id: "si_1", current_period_start: unix(T0), current_period_end: unix(MONTH_END) }] },
  ...extra,
});

/** A paid invoice of the subscription: the month it pays is its line's period. */
const invoiceObject = (id: string, subscription: string, checkoutId: string, period: { start: Date; end: Date }, extra: Record<string, unknown> = {}) => ({
  id,
  object: "invoice",
  status: "paid",
  amount_paid: 1900,
  currency: "eur",
  hosted_invoice_url: `https://invoice.stripe.com/i/${id}`,
  total_taxes: [],
  parent: { type: "subscription_details", subscription_details: { subscription, metadata: { checkoutId, certificationCode: "az-104" } } },
  lines: { object: "list", data: [{ id: `il_${id}`, period: { start: unix(period.start), end: unix(period.end) } }] },
  ...extra,
});

async function subscribe(email: string, stripe = fakeStripe()) {
  const userId = (await createUser(db, { email, locale: "en" })).id;
  const { url } = await startCheckout(db, stripe.api, userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: T0 });
  const sessionId = url.split("/").at(-1)!;
  const payment = await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: sessionId } });
  return { userId, sessionId, payment, checkoutId: payment.checkoutId, stripe };
}

/** Subscribed and first month paid, the events in Stripe's usual order. */
async function paidSubscription(email: string) {
  const s = await subscribe(email);
  const sub = `sub_${++n}`;
  await handleStripeEvent(db, event("checkout.session.completed", { id: s.sessionId, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid", metadata: { checkoutId: s.checkoutId }, client_reference_id: s.checkoutId, subscription: sub }), T0);
  await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub, s.checkoutId)), T0);
  await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, s.checkoutId, { start: T0, end: MONTH_END })), T0);
  return { ...s, sub };
}

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "subscription","email_outbox","stripe_event","entitlement","plan_price","payment","billing_customer","attempt_item","attempt_section","attempt","audit_log","question_report","question","case_study","question_series","objective","domain","blueprint","certification","auth_account","auth_session","auth_verification_token","user" CASCADE',
  );
  await seedReferential(db, await loadCertification(path.resolve(__dirname, "../../content/az-104")));
  certificationId = (await db.certification.findUniqueOrThrow({ where: { code: "az-104" } })).id;
  await db.plan.update({ where: { code: "cert_monthly" }, data: { active: true, stripePriceId: "price_cert_monthly", usdStripePriceId: "price_cert_monthly_usd" } });
  await db.appSetting.upsert({ where: { key: SWITCHES.checkoutOpen }, create: { key: SWITCHES.checkoutOpen, value: true }, update: { value: true } });
});
afterAll(async () => {
  await db.appSetting.update({ where: { key: SWITCHES.checkoutOpen }, data: { value: false } });
  await db.plan.update({ where: { code: "cert_monthly" }, data: { stripePriceId: null, usdStripePriceId: null } });
  await db.$disconnect();
});

describe("subscribing", () => {
  it("opens a Stripe subscription for one certification, the purchase in its metadata", async () => {
    const { stripe, payment, checkoutId } = await subscribe("monthly@example.com");
    const [params] = stripe.calls.sessions[0] as [Record<string, unknown>];
    expect(params).toMatchObject({
      mode: "subscription",
      line_items: [{ price: "price_cert_monthly", quantity: 1 }],
      subscription_data: { metadata: { checkoutId, certificationCode: "az-104" } },
    });
    expect(params).not.toHaveProperty("payment_intent_data");
    expect(params).not.toHaveProperty("invoice_creation");
    expect(payment).toMatchObject({ status: "pending", amountCents: 1900, certificationId, stripeInvoiceId: null });
  });

  it("refuses several certifications at once, and a second subscription to the same one", async () => {
    const userId = (await createUser(db, { email: "two@example.com", locale: "en" })).id;
    const { api } = fakeStripe();
    await expect(startCheckout(db, api, userId, { planCode: "cert_monthly", certificationCodes: ["az-104", "az-900"], waiver: true }, { base: BASE, now: T0 })).rejects.toMatchObject({ code: "not_found" });
    const { userId: subscriber } = await paidSubscription("again@example.com");
    const again = startCheckout(db, api, subscriber, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: T0 });
    await expect(again).rejects.toBeInstanceOf(BillingError);
    await expect(again).rejects.toMatchObject({ code: "already_subscribed", status: 409 });
  });

  const monthly = { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true as const };

  it("leaves one session to pay for two requests at the same time (double click, two tabs)", async () => {
    const userId = (await createUser(db, { email: "double@example.com", locale: "en" })).id;
    const stripe = fakeStripe();
    const both = await Promise.allSettled([startCheckout(db, stripe.api, userId, monthly, { base: BASE, now: T0 }), startCheckout(db, stripe.api, userId, monthly, { base: BASE, now: T0 })]);
    // The second waits for the first: refused while its session is being opened, else closes it.
    expect(both.some((r) => r.status === "fulfilled")).toBe(true);
    for (const r of both) if (r.status === "rejected") expect(r.reason).toMatchObject({ code: "already_subscribed" });
    expect(stripe.calls.sessions.length - stripe.calls.expired.length).toBe(1);
    expect(await db.payment.count({ where: { customer: { userId }, status: "pending" } })).toBe(1);
  });

  it("closes the session left open before opening a new one", async () => {
    const first = await subscribe("back@example.com");
    const { url } = await startCheckout(db, first.stripe.api, first.userId, monthly, { base: BASE, now: at(0.01) });
    expect(first.stripe.calls.expired).toEqual([first.sessionId]);
    expect(await db.payment.findUniqueOrThrow({ where: { id: first.payment.id } })).toMatchObject({ status: "expired" });
    expect(await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: url.split("/").at(-1)! } })).toMatchObject({ status: "pending" });
  });

  it("refuses a second subscription while the first is paid but not yet recorded", async () => {
    // Paid at Stripe, no event received yet: Stripe refuses to close the session.
    const first = await subscribe("early@example.com", fakeStripe({ paidBeforeExpiry: true }));
    await expect(startCheckout(db, first.stripe.api, first.userId, monthly, { base: BASE, now: at(0.01) })).rejects.toMatchObject({ code: "already_subscribed" });
    expect(await db.payment.count({ where: { customer: { userId: first.userId } } })).toBe(1);
    // Session completed, subscription not recorded yet.
    const second = await subscribe("between@example.com");
    await handleStripeEvent(db, event("checkout.session.completed", { id: second.sessionId, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid", metadata: { checkoutId: second.checkoutId }, client_reference_id: second.checkoutId, subscription: "sub_between" }), T0);
    await expect(startCheckout(db, second.stripe.api, second.userId, monthly, { base: BASE, now: at(0.01) })).rejects.toMatchObject({ code: "already_subscribed" });
    expect(second.stripe.calls.sessions).toHaveLength(1);
  });
});

describe("currency", () => {
  it("charges 21 $ outside the euro area, and the month paid in dollars grants the access", async () => {
    const stripe = fakeStripe();
    const userId = (await createUser(db, { email: "usd@example.com", locale: "en" })).id;
    const { url } = await startCheckout(db, stripe.api, userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true, currency: "usd" }, { base: BASE, now: T0 });
    const sessionId = url.split("/").at(-1)!;
    const payment = await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: sessionId } });
    expect(payment).toMatchObject({ amountCents: 2100, currency: "usd" });
    expect(stripe.calls.sessions[0]![0]).toMatchObject({ line_items: [{ price: "price_cert_monthly_usd", quantity: 1 }], locale: "en" });
    const sub = `sub_${++n}`;
    await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub, payment.checkoutId)), T0);
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, payment.checkoutId, { start: T0, end: MONTH_END }, { amount_paid: 2100, currency: "usd" })), T0);
    expect(await db.payment.findUniqueOrThrow({ where: { id: payment.id } })).toMatchObject({ status: "paid", chargedCents: 2100, chargedCurrency: "usd" });
    expect(await db.entitlement.count({ where: { userId } })).toBe(1);
    // 19 € charged for a month asked in dollars: another currency, held for an administrator.
    const other = (await createUser(db, { email: "usd-held@example.com", locale: "en" })).id;
    const second = await startCheckout(db, stripe.api, other, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true, currency: "usd" }, { base: BASE, now: T0 });
    const held = await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: second.url.split("/").at(-1)! } });
    const sub2 = `sub_${++n}`;
    await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub2, held.checkoutId)), T0);
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub2}_1`, sub2, held.checkoutId, { start: T0, end: MONTH_END })), T0);
    expect(await db.payment.findUniqueOrThrow({ where: { id: held.id } })).toMatchObject({ status: "held" });
  });

  it("keeps a subscriber in the currency of their running subscription, wherever they connect from", async () => {
    const s = await paidSubscription("eur-subscriber@example.com");
    expect(await buyerCurrency(db, s.userId, "usd")).toBe("eur");
    expect(await buyerCurrency(db, null, "usd")).toBe("usd");
    expect(await buyerCurrency(db, (await createUser(db, { email: "no-sub@example.com" })).id, "usd")).toBe("usd");
    // Once it has ended: the visitor's currency again.
    await db.subscription.updateMany({ where: { userId: s.userId }, data: { status: "canceled" } });
    expect(await buyerCurrency(db, s.userId, "usd")).toBe("usd");
  });

  it("reads the currency again under the lock: a subscription opened meanwhile in another currency wins", async () => {
    const stripe = fakeStripe();
    const userId = (await createUser(db, { email: "two-tabs@example.com", locale: "en" })).id;
    const customer = await db.billingCustomer.create({ data: { userId, stripeCustomerId: `cus_tabs_${++n}` } });
    const plan = await db.plan.findUniqueOrThrow({ where: { code: "cert_monthly" } });
    // Another tab, from the euro area, opens its subscription between the first read and the lock
    // (here while the customer is updated at Stripe, just before the lock).
    const update = (stripe.api.customers.update as unknown as ReturnType<typeof vi.fn>);
    update.mockImplementationOnce(async (id: string) => {
      await db.payment.create({ data: { checkoutId: `other-tab-${n}`, billingCustomerId: customer.id, planId: plan.id, certificationId, amountCents: 1900, currency: "eur" } });
      return { id };
    });
    const attempt = startCheckout(db, stripe.api, userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true, currency: "usd" }, { base: BASE, now: T0 });
    await expect(attempt).rejects.toMatchObject({ code: "currency_changed", status: 409 });
    expect(stripe.calls.sessions).toHaveLength(0);
    expect(await db.payment.count({ where: { billingCustomerId: customer.id, currency: "usd" } })).toBe(0);
  });

  it("keeps the currency of a subscription checkout not yet confirmed by the webhook, until the session expires", async () => {
    const stripe = fakeStripe();
    const userId = (await createUser(db, { email: "opening@example.com", locale: "en" })).id;
    await startCheckout(db, stripe.api, userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true, currency: "eur" }, { base: BASE, now: T0 });
    // No subscription row yet: the pending checkout holds the currency.
    expect(await db.subscription.count({ where: { userId } })).toBe(0);
    // (payment.createdAt is the database's clock, not T0.)
    expect(await buyerCurrency(db, userId, "usd")).toBe("eur");
    // Once the Checkout session has expired: the visitor's currency.
    expect(await buyerCurrency(db, userId, "usd", new Date(Date.now() + (CHECKOUT_MINUTES + 1) * 60_000))).toBe("usd");
  });
});

describe("months paid", () => {
  it("gives one month of access per paid invoice, plus a few days for the renewal, once", async () => {
    const s = await paidSubscription("month@example.com");
    const grace = new Date(MONTH_END.getTime() + RENEWAL_GRACE_DAYS * DAY);
    const rows = await db.entitlement.findMany({ where: { userId: s.userId } });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ source: "purchase", paymentId: s.payment.id, startsAt: T0, expiresAt: grace });
    expect(await db.payment.findUniqueOrThrow({ where: { id: s.payment.id } })).toMatchObject({ status: "paid", stripeInvoiceId: `in_${s.sub}_1`, stripeSubscriptionId: s.sub, chargedCents: 1900 });
    expect(await getAccess(db, s.userId, certificationId, at(20))).toMatchObject({ level: "full", source: "pass" });
    expect(await userSubscriptions(db, s.userId)).toEqual([expect.objectContaining({ status: "active", currentPeriodEnd: MONTH_END, cancelAtPeriodEnd: false, certification: expect.objectContaining({ code: "az-104" }) })]);
    // The return page: active, renewed on the day the month ends.
    expect(await purchaseStatus(db, s.userId, s.sessionId)).toEqual({
      status: "paid",
      passes: [{ status: "paid", certification: "az-104", startsAt: T0.toISOString(), expiresAt: grace.toISOString(), chained: false, renewsAt: MONTH_END.toISOString() }],
    });

    // The same invoice reported again: nothing more.
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${s.sub}_1`, s.sub, s.checkoutId, { start: T0, end: MONTH_END })), T0);
    expect(await db.entitlement.count({ where: { userId: s.userId } })).toBe(1);

    // The renewal: a new payment and a new month, no new confirmation e-mail, not on the return page.
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${s.sub}_2`, s.sub, s.checkoutId, { start: MONTH_END, end: NEXT_END })), MONTH_END);
    const months = await db.entitlement.findMany({ where: { userId: s.userId }, orderBy: { startsAt: "asc" } });
    expect(months.map((m) => [m.startsAt, m.expiresAt])).toEqual([
      [T0, grace],
      [MONTH_END, new Date(NEXT_END.getTime() + RENEWAL_GRACE_DAYS * DAY)],
    ]);
    expect(await db.payment.count({ where: { checkoutId: s.checkoutId, status: "paid" } })).toBe(2);
    expect(await db.emailOutbox.count({ where: { userId: s.userId } })).toBe(1);
    expect((await purchaseStatus(db, s.userId, s.sessionId)).passes).toHaveLength(1);
  });

  it("works whatever the order of the events, and waits for the invoice before its payment", async () => {
    const s = await subscribe("order@example.com");
    const sub = `sub_${++n}`;
    // The invoice's payment first: retried by Stripe until the invoice is recorded.
    const early = event("invoice_payment.paid", { id: "inpay_1", object: "invoice_payment", invoice: `in_${sub}_1`, payment: { type: "payment_intent", payment_intent: "pi_month_1" } });
    await expect(handleStripeEvent(db, early, T0)).rejects.toThrow(/not recorded yet/);
    // The invoice before the subscription and the session.
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, s.checkoutId, { start: T0, end: MONTH_END })), T0);
    expect(await getAccess(db, s.userId, certificationId, at(1))).toMatchObject({ level: "full" });
    await handleStripeEvent(db, early, T0);
    await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub, s.checkoutId)), T0);
    expect(await db.payment.findUniqueOrThrow({ where: { id: s.payment.id } })).toMatchObject({ stripePaymentIntentId: "pi_month_1", stripeSubscriptionId: sub });
    expect(await db.subscription.count({ where: { stripeSubscriptionId: sub } })).toBe(1);
  });

  it("holds an invoice paid below the price, without access", async () => {
    const s = await subscribe("short@example.com");
    const sub = `sub_${++n}`;
    expect(await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, s.checkoutId, { start: T0, end: MONTH_END }, { amount_paid: 100 })), T0)).toBe("held");
    expect(await db.entitlement.count({ where: { userId: s.userId } })).toBe(0);
  });

  it("withdraws the month refunded in full, and only that month", async () => {
    const s = await paidSubscription("refund@example.com");
    await handleStripeEvent(db, event("invoice_payment.paid", { id: "inpay_r1", object: "invoice_payment", invoice: `in_${s.sub}_1`, payment: { type: "payment_intent", payment_intent: "pi_refund_1" } }), T0);
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${s.sub}_2`, s.sub, s.checkoutId, { start: MONTH_END, end: NEXT_END })), MONTH_END);
    await handleStripeEvent(db, event("charge.refunded", { id: "ch_r1", object: "charge", refunded: true, amount: 1900, amount_refunded: 1900, payment_intent: "pi_refund_1" }), at(3));
    const months = await db.entitlement.findMany({ where: { userId: s.userId }, orderBy: { startsAt: "asc" } });
    expect(months.map((m) => m.revokedAt !== null)).toEqual([true, false]);
    // The two months overlap by the grace days; access runs to the end of the
    // later one, not to their sum, and the refund of the first keeps it.
    const second = months[1]!;
    expect(second.startsAt.getTime()).toBeLessThan(months[0]!.expiresAt.getTime());
    expect(await getAccess(db, s.userId, certificationId, MONTH_END)).toMatchObject({ level: "full", expiresAt: second.expiresAt });
  });

  it("waits for the payment of the month when its refund or dispute comes first", async () => {
    const s = await paidSubscription("refund-first@example.com");
    const customer = (await db.billingCustomer.findUniqueOrThrow({ where: { userId: s.userId } })).stripeCustomerId;
    const charges = { retrieve: vi.fn(async (id: string) => ({ id, customer })) };
    const stripe = { subscriptions: { update: vi.fn(async (id: string) => ({ id, status: "active", cancel_at_period_end: true })), retrieve: vi.fn() }, invoices: { retrieve: vi.fn() }, charges } as never;
    const refunded = event("charge.refunded", { id: "ch_first", object: "charge", refunded: true, amount: 1900, amount_refunded: 1900, payment_intent: "pi_first", customer }, T0);
    const contested = event("charge.dispute.created", { id: "dp_first", object: "dispute", status: "needs_response", charge: "ch_first", payment_intent: "pi_first" }, T0);
    // Our customer, the intent not known yet: Stripe is asked to send them again.
    await expect(handleStripeEvent(db, refunded, T0, stripe)).rejects.toThrow(/not recorded yet/);
    await expect(handleStripeEvent(db, contested, T0, stripe)).rejects.toThrow(/not recorded yet/);
    // Someone else's charge: not ours.
    expect(await handleStripeEvent(db, event("charge.refunded", { id: "ch_other", object: "charge", refunded: true, amount: 500, amount_refunded: 500, payment_intent: "pi_other", customer: "cus_other" }, T0), T0, stripe)).toBe("ignored");
    // Once the payment of the invoice is known, the refund sent again withdraws the month.
    await handleStripeEvent(db, event("invoice_payment.paid", { id: "inpay_first", object: "invoice_payment", invoice: `in_${s.sub}_1`, payment: { type: "payment_intent", payment_intent: "pi_first" } }), T0);
    expect(await handleStripeEvent(db, refunded, at(0.01), stripe)).toBe("processed");
    expect(await db.entitlement.findFirstOrThrow({ where: { userId: s.userId } })).toMatchObject({ revokedAt: expect.any(Date) });
  });

  it("stops the renewal of a subscription whose month is refunded in full or contested, once", async () => {
    for (const [email, type, object] of [
      ["refund-stop@example.com", "charge.refunded", { object: "charge", refunded: true, amount: 1900, amount_refunded: 1900 }],
      ["dispute-stop@example.com", "charge.dispute.created", { object: "dispute", status: "needs_response" }],
    ] as const) {
      const s = await paidSubscription(email);
      const intent = `pi_${email}`;
      await handleStripeEvent(db, event("invoice_payment.paid", { id: `inpay_${email}`, object: "invoice_payment", invoice: `in_${s.sub}_1`, payment: { type: "payment_intent", payment_intent: intent } }), T0);
      const update = vi.fn(async (id: string, params: { cancel_at_period_end: boolean }) => ({ id, status: "active", cancel_at_period_end: params.cancel_at_period_end }));
      const stripe = { subscriptions: { update, retrieve: vi.fn() }, invoices: { retrieve: vi.fn() }, charges: { retrieve: vi.fn(async (id: string) => ({ id, customer: null })) } } as never;
      const taken = event(type, { id: `x_${email}`, ...object, payment_intent: intent });
      await handleStripeEvent(db, taken, at(3), stripe);
      expect(update).toHaveBeenCalledExactlyOnceWith(s.sub, { cancel_at_period_end: true });
      expect(await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: s.sub } })).toMatchObject({ cancelAtPeriodEnd: true });
      expect(await db.auditLog.findFirst({ where: { targetUserId: s.userId, action: "subscription.cancel" } })).toMatchObject({ actorId: null, details: { reason: type === "charge.refunded" ? "refund" : "dispute" } });
      // Delivered again: nothing more to stop.
      await handleStripeEvent(db, taken, at(3), stripe);
      expect(update).toHaveBeenCalledTimes(1);
    }
  });

  it("does not stop again a renewal restored during the dispute", async () => {
    const s = await paidSubscription("dispute-restored@example.com");
    const intent = "pi_dispute_restored";
    await handleStripeEvent(db, event("invoice_payment.paid", { id: "inpay_restored", object: "invoice_payment", invoice: `in_${s.sub}_1`, payment: { type: "payment_intent", payment_intent: intent } }), T0);
    const update = vi.fn(async (id: string, params: { cancel_at_period_end: boolean }) => ({ id, status: "active", cancel_at_period_end: params.cancel_at_period_end }));
    const stripe = { subscriptions: { update, retrieve: vi.fn() }, invoices: { retrieve: vi.fn() }, charges: { retrieve: vi.fn(async (id: string) => ({ id, customer: null })) } } as never;
    const dispute = { object: "dispute", charge: "ch_restored", payment_intent: intent };
    const created = event("charge.dispute.created", { id: "dp_restored", status: "needs_response", ...dispute });
    await handleStripeEvent(db, created, at(3), stripe);
    expect(update).toHaveBeenCalledTimes(1);
    // The user restores the renewal from the account page.
    const [row] = await userSubscriptions(db, s.userId);
    await setRenewal(db, stripe, s.userId, { subscriptionId: row!.id, renew: true });
    expect(update).toHaveBeenCalledTimes(2);
    // The opening delivered again (a duplicate), then the dispute goes on and
    // is lost: the renewal stays as the user set it.
    expect(await handleStripeEvent(db, created, at(3.5), stripe)).toBe("duplicate");
    await handleStripeEvent(db, event("charge.dispute.updated", { id: "dp_restored", status: "under_review", ...dispute }), at(4), stripe);
    await handleStripeEvent(db, event("charge.dispute.closed", { id: "dp_restored", status: "lost", ...dispute }), at(5), stripe);
    expect(update).toHaveBeenCalledTimes(2);
    expect(await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: s.sub } })).toMatchObject({ cancelAtPeriodEnd: false });
  });

  it("tries again to stop the renewal when Stripe fails, and says so on the event meanwhile", async () => {
    const s = await paidSubscription("refund-stop-fails@example.com");
    const intent = "pi_stop_fails";
    await handleStripeEvent(db, event("invoice_payment.paid", { id: "inpay_stop_fails", object: "invoice_payment", invoice: `in_${s.sub}_1`, payment: { type: "payment_intent", payment_intent: intent } }), T0);
    const update = vi
      .fn(async (id: string, params: { cancel_at_period_end: boolean }) => ({ id, status: "active", cancel_at_period_end: params.cancel_at_period_end }))
      .mockRejectedValueOnce(new Error("Stripe is down"));
    const stripe = { subscriptions: { update, retrieve: vi.fn() }, invoices: { retrieve: vi.fn() }, charges: { retrieve: vi.fn() } } as never;
    const refunded = event("charge.refunded", { id: "ch_stop_fails", object: "charge", refunded: true, amount: 1900, amount_refunded: 1900, payment_intent: intent });
    await expect(handleStripeEvent(db, refunded, at(3), stripe)).rejects.toThrow(/renewal not stopped yet: Stripe is down/);
    // The refund itself is recorded; only the renewal is left to stop.
    expect(await db.stripeEvent.findUniqueOrThrow({ where: { id: refunded.id } })).toMatchObject({ processedAt: expect.any(Date), error: expect.stringMatching(/^renewal not stopped yet/) });
    expect(await db.entitlement.findFirstOrThrow({ where: { userId: s.userId } })).toMatchObject({ revokedAt: expect.any(Date) });
    expect(await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: s.sub } })).toMatchObject({ cancelAtPeriodEnd: false });
    // Stripe sends it again: a duplicate, and the renewal is stopped this time.
    expect(await handleStripeEvent(db, refunded, at(3.1), stripe)).toBe("duplicate");
    expect(update).toHaveBeenCalledTimes(2);
    expect(await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: s.sub } })).toMatchObject({ cancelAtPeriodEnd: true });
    expect(await db.stripeEvent.findUniqueOrThrow({ where: { id: refunded.id } })).toMatchObject({ error: null });
  });
});

describe("cancelling", () => {
  it("stops the renewal at Stripe, can be undone, and the access ends with the month paid", async () => {
    const s = await paidSubscription("cancel@example.com");
    const { api, calls } = fakeStripe();
    const [row] = await userSubscriptions(db, s.userId);
    await setRenewal(db, api, s.userId, { subscriptionId: row!.id, renew: false });
    expect(calls.updates).toEqual([[s.sub, { cancel_at_period_end: true }]]);
    expect(await userSubscriptions(db, s.userId)).toEqual([expect.objectContaining({ cancelAtPeriodEnd: true })]);
    expect(await db.auditLog.findFirst({ where: { targetUserId: s.userId, action: "subscription.cancel" } })).toMatchObject({ actorId: s.userId, details: { certification: "az-104", subscription: s.sub } });
    // Asked again: nothing to change, Stripe is not called.
    await setRenewal(db, api, s.userId, { subscriptionId: row!.id, renew: false });
    expect(calls.updates).toHaveLength(1);

    await setRenewal(db, api, s.userId, { subscriptionId: row!.id, renew: true });
    expect(calls.updates[1]).toEqual([s.sub, { cancel_at_period_end: false }]);
    expect(await db.auditLog.count({ where: { targetUserId: s.userId, action: "subscription.resume" } })).toBe(1);
    await setRenewal(db, api, s.userId, { subscriptionId: row!.id, renew: false });

    // Stripe ends it at the end of the month: no more days of grace, gone from the account page.
    await handleStripeEvent(db, event("customer.subscription.deleted", subscriptionObject(s.sub, s.checkoutId, { status: "canceled", cancel_at_period_end: true, ended_at: unix(MONTH_END) }), MONTH_END), MONTH_END);
    expect((await db.entitlement.findFirstOrThrow({ where: { userId: s.userId } })).expiresAt).toEqual(MONTH_END);
    expect(await getAccess(db, s.userId, certificationId, new Date(MONTH_END.getTime() + 60_000))).toMatchObject({ level: "free" });
    expect(await userSubscriptions(db, s.userId)).toEqual([]);
    // An older event arriving late does not bring it back.
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId), T0), MONTH_END);
    expect(await userSubscriptions(db, s.userId)).toEqual([]);
  });

  it("keeps Stripe's latest state, whatever the order and the clocks: the subscription is read again", async () => {
    const s = await paidSubscription("late-event@example.com");
    const [row] = await userSubscriptions(db, s.userId);
    // At Stripe, the subscription is now cancelled (on the account page).
    const retrieve = vi.fn(async (id: string) => subscriptionObject(id, s.checkoutId, { cancel_at_period_end: true }));
    const stripe = { subscriptions: { retrieve }, invoices: { retrieve: vi.fn() } } as never;
    await setRenewal(db, fakeStripe().api, s.userId, { subscriptionId: row!.id, renew: false });
    // An event of before the cancellation, delivered after it (or dated by a clock behind ours):
    // what it reports is replaced by what Stripe says now.
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId), at(1 / 48)), at(1 / 24), stripe);
    expect(retrieve).toHaveBeenCalledExactlyOnceWith(s.sub);
    expect(await db.subscription.findUniqueOrThrow({ where: { id: row!.id } })).toMatchObject({ cancelAtPeriodEnd: true, stripeUpdatedAt: at(1 / 48) });
    // Two events of the same second, in the wrong order: the same.
    const second = at(2);
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId, { cancel_at_period_end: true }), second), second, stripe);
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId, { cancel_at_period_end: false }), second), second, stripe);
    expect(await db.subscription.findUniqueOrThrow({ where: { id: row!.id } })).toMatchObject({ cancelAtPeriodEnd: true, stripeUpdatedAt: second });
    // An event older than the last applied changes nothing.
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId), at(1)), second, stripe);
    expect(await db.subscription.findUniqueOrThrow({ where: { id: row!.id } })).toMatchObject({ stripeUpdatedAt: second });
  });

  it("ignores at once the payment of an invoice that is not one of ours", async () => {
    const s = await paidSubscription("foreign@example.com");
    const invoices = new Map<string, Record<string, unknown>>([
      ["in_other_app", { id: "in_other_app", metadata: {}, parent: null }],
      ["in_ours_later", { id: "in_ours_later", metadata: {}, parent: { subscription_details: { metadata: { checkoutId: s.checkoutId } } } }],
    ]);
    const stripe = { subscriptions: { retrieve: vi.fn() }, invoices: { retrieve: vi.fn(async (id: string) => invoices.get(id)) } } as never;
    const paidEvent = (invoice: string) => event("invoice_payment.paid", { id: `inpay_${invoice}`, object: "invoice_payment", invoice, payment: { type: "payment_intent", payment_intent: `pi_${invoice}` } });
    expect(await handleStripeEvent(db, paidEvent("in_other_app"), T0, stripe)).toBe("ignored");
    // One of ours, not recorded yet (its invoice.paid still to come): retried.
    await expect(handleStripeEvent(db, paidEvent("in_ours_later"), T0, stripe)).rejects.toThrow(/not recorded yet/);
  });

  it("does not ask Stripe about a subscription that is not one of ours", async () => {
    const retrieve = vi.fn(async () => {
      throw new Error("Stripe is down");
    });
    const stripe = { subscriptions: { retrieve }, invoices: { retrieve: vi.fn() } } as never;
    const foreign = { id: "sub_other_app", object: "subscription", status: "active", metadata: {}, items: { object: "list", data: [] } };
    expect(await handleStripeEvent(db, event("customer.subscription.updated", foreign), T0, stripe)).toBe("ignored");
    expect(retrieve).not.toHaveBeenCalled();
  });

  it("gives no access beyond the end of a subscription whose end arrives before its invoice", async () => {
    const s = await subscribe("end-first@example.com");
    const sub = `sub_${++n}`;
    const ended = at(3);
    await handleStripeEvent(db, event("checkout.session.completed", { id: s.sessionId, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid", metadata: { checkoutId: s.checkoutId }, client_reference_id: s.checkoutId, subscription: sub }), T0);
    await handleStripeEvent(db, event("customer.subscription.deleted", subscriptionObject(sub, s.checkoutId, { status: "canceled", ended_at: unix(ended) }), ended), ended);
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, s.checkoutId, { start: T0, end: MONTH_END }), T0), ended);
    expect(await db.entitlement.findFirstOrThrow({ where: { userId: s.userId } })).toMatchObject({ startsAt: T0, expiresAt: ended });
  });

  it("finds the purchase by its session whatever the order of the events, and confirms a first month paid after its session expired", async () => {
    const s = await subscribe("reversed@example.com");
    const sub = `sub_${++n}`;
    // The session id was not saved by startCheckout (its last update failed).
    await db.payment.update({ where: { id: s.payment.id }, data: { stripeCheckoutSessionId: null } });
    await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub, s.checkoutId)), T0);
    await handleStripeEvent(db, event("checkout.session.completed", { id: s.sessionId, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid", metadata: { checkoutId: s.checkoutId }, client_reference_id: s.checkoutId, subscription: sub }), T0);
    expect(await db.payment.findUniqueOrThrow({ where: { id: s.payment.id } })).toMatchObject({ stripeCheckoutSessionId: s.sessionId, stripeSubscriptionId: sub });
    expect(await purchaseStatus(db, s.userId, s.sessionId)).toMatchObject({ status: "pending" });

    // Its row marked expired meanwhile: the first invoice paid still completes it, with its e-mail.
    await db.payment.update({ where: { id: s.payment.id }, data: { status: "expired" } });
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, s.checkoutId, { start: T0, end: MONTH_END })), T0);
    expect(await db.payment.findMany({ where: { checkoutId: s.checkoutId } })).toEqual([expect.objectContaining({ id: s.payment.id, status: "paid" })]);
    expect(await db.emailOutbox.count({ where: { userId: s.userId } })).toBe(1);
  });

  it("gives an existing Stripe customer the current invoice footer before subscribing", async () => {
    const first = await subscribe("footer@example.com");
    expect(first.stripe.api.customers.update).not.toHaveBeenCalled();
    // The same buyer subscribes later (to another certification): their customer exists.
    await db.payment.updateMany({ where: { checkoutId: first.checkoutId }, data: { status: "expired", waiverAcceptedAt: at(-1) } });
    const stripe = fakeStripe();
    await startCheckout(db, stripe.api, first.userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: T0 });
    const customer = (await db.billingCustomer.findUniqueOrThrow({ where: { userId: first.userId } })).stripeCustomerId;
    // In the buyer's language, as their invoices.
    expect(stripe.api.customers.update).toHaveBeenCalledExactlyOnceWith(customer, { preferred_locales: ["en"], invoice_settings: { footer: invoiceFooter("en") } });
    expect(INVOICE_FOOTER).toContain("SIREN 818 556 938");
  });

  it("keeps a first row that is neither pending nor expired, and records the month paid in a row of its own", async () => {
    const s = await subscribe("first-failed@example.com");
    const sub = `sub_${++n}`;
    await db.payment.update({ where: { id: s.payment.id }, data: { status: "failed" } });
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, s.checkoutId, { start: T0, end: MONTH_END })), T0);
    const rows = await db.payment.findMany({ where: { checkoutId: s.checkoutId }, orderBy: { createdAt: "asc" } });
    expect(rows).toEqual([expect.objectContaining({ id: s.payment.id, status: "failed", stripeInvoiceId: null }), expect.objectContaining({ status: "paid", stripeInvoiceId: `in_${sub}_1` })]);
    expect(await db.entitlement.count({ where: { userId: s.userId } })).toBe(1);
  });

  it("does not attach to the buyer a subscription of another customer naming the purchase", async () => {
    const s = await subscribe("other-customer-sub@example.com");
    const foreign = subscriptionObject("sub_foreign_customer", s.checkoutId, { customer: "cus_someone_else" });
    expect(await handleStripeEvent(db, event("customer.subscription.created", foreign), T0)).toBe("review");
    expect(await db.subscription.count({ where: { stripeSubscriptionId: "sub_foreign_customer" } })).toBe(0);
  });

  it("grants nothing for an invoice of another customer naming the purchase", async () => {
    const s = await subscribe("other-customer@example.com");
    const outcome = await handleStripeEvent(db, event("invoice.paid", invoiceObject("in_foreign", "sub_foreign", s.checkoutId, { start: T0, end: MONTH_END }, { customer: "cus_someone_else" })), T0);
    expect(outcome).toBe("review");
    expect(await db.entitlement.count({ where: { userId: s.userId } })).toBe(0);
    expect(await db.payment.findUniqueOrThrow({ where: { id: s.payment.id } })).toMatchObject({ status: "pending", stripeInvoiceId: null });
  });

  it("refuses a second subscription while the first one's events are late, even by hours", async () => {
    const s = await subscribe("late-webhook@example.com");
    await handleStripeEvent(db, event("checkout.session.completed", { id: s.sessionId, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid", metadata: { checkoutId: s.checkoutId }, client_reference_id: s.checkoutId, subscription: "sub_late" }), T0);
    // Three hours later, still no customer.subscription.created nor invoice.paid.
    await expect(startCheckout(db, s.stripe.api, s.userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: at(3 / 24) })).rejects.toMatchObject({ code: "already_subscribed" });
    // Once it is recorded as ended, a new one is possible.
    await handleStripeEvent(db, event("customer.subscription.deleted", subscriptionObject("sub_late", s.checkoutId, { status: "incomplete_expired", ended_at: unix(at(1)) }), at(1)), at(1));
    await expect(startCheckout(db, s.stripe.api, s.userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: at(1) })).resolves.toMatchObject({ url: expect.any(String) });
  });

  it("touches only the user's own subscriptions, and changes nothing when Stripe fails", async () => {
    const s = await paidSubscription("own@example.com");
    const other = (await createUser(db, { email: "other@example.com", locale: "en" })).id;
    const [row] = await userSubscriptions(db, s.userId);
    await expect(setRenewal(db, fakeStripe().api, other, { subscriptionId: row!.id, renew: false })).rejects.toMatchObject({ code: "not_found" });
    await expect(setRenewal(db, null, s.userId, { subscriptionId: row!.id, renew: false })).rejects.toMatchObject({ code: "unavailable" });
    const failing = setRenewal(db, fakeStripe({ failUpdate: true }).api, s.userId, { subscriptionId: row!.id, renew: false });
    await expect(failing).rejects.toBeInstanceOf(SubscriptionError);
    expect(await userSubscriptions(db, s.userId)).toEqual([expect.objectContaining({ cancelAtPeriodEnd: false })]);
  });

  it("ends the subscription of a deleted account: the Stripe customer goes, Stripe cancels it", async () => {
    const s = await paidSubscription("erased@example.com");
    const customer = await db.billingCustomer.findUniqueOrThrow({ where: { userId: s.userId } });
    await db.user.delete({ where: { id: s.userId } });
    // The subscription stays as a record without the person, until Stripe ends it.
    expect(await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: s.sub } })).toMatchObject({ userId: null, status: "active" });
    const del = vi.fn(async (id: string) => ({ id, deleted: true }));
    expect(await eraseDeletedCustomers(db, { customers: { del } } as never, at(1))).toMatchObject({ erased: 1 });
    expect(del).toHaveBeenCalledExactlyOnceWith(customer.stripeCustomerId);
    // Deleting the customer cancels its subscriptions at Stripe, at once: no renewal is charged.
    const ended = at(1);
    expect(await handleStripeEvent(db, event("customer.subscription.deleted", subscriptionObject(s.sub, s.checkoutId, { status: "canceled", ended_at: unix(ended) }), ended), ended)).toBe("processed");
    expect(await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: s.sub } })).toMatchObject({ userId: null, status: "canceled", endedAt: ended });
    expect(await db.payment.count({ where: { checkoutId: s.checkoutId } })).toBe(1);
  });
});

describe("confirmation e-mail", () => {
  it("says the subscription is active, when it renews and how to cancel", async () => {
    const s = await paidSubscription("mail@example.com");
    const sent: Mail[] = [];
    await drainOutbox(db, { now: at(0.01), base: BASE, sender: async (m) => void sent.push(m), limit: 100 });
    const mine = sent.find((m) => m.to === "mail@example.com");
    expect(mine?.message.subject).toBe("Your AZ-104 subscription is active");
    expect(mine?.message.text).toContain("January 2, 2027");
    expect(mine?.message.text).toMatch(/cancel/i);
    expect(mine?.link).toBe(`${BASE}/account/billing`);
    expect(await db.payment.findUniqueOrThrow({ where: { id: s.payment.id } })).toMatchObject({ status: "paid" });
  });
});
