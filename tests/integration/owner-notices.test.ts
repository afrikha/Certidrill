/**
 * The owner's notices of payment events (ADMIN_NOTIFY_EMAIL), on a real
 * PostgreSQL, without Stripe: a purchase (a Pass, or the first month of a
 * subscription, not its renewals), a payment held, a subscription cancelled
 * (from the account or in Stripe), renewed again or ended, a refund, a
 * dispute. Each event tells the owner once, in the owner's language.
 */
import path from "node:path";
import type Stripe from "stripe";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { prisma as db } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import { startCheckout } from "@/lib/billing/checkout";
import { handleStripeEvent } from "@/lib/billing/webhook";
import { setRenewal } from "@/lib/billing/subscriptions";
import type { StripeApi } from "@/lib/billing/stripe";
import { drainOutbox, type Mail } from "@/lib/email/outbox";
import { SWITCHES } from "@/lib/settings";

const BASE = "http://localhost:3000";
const OWNER = "owner@example.com";
const T0 = new Date("2026-12-06T10:00:00Z");
const DAY = 86_400_000;
const at = (days: number) => new Date(T0.getTime() + days * DAY);
const unix = (d: Date) => Math.floor(d.getTime() / 1000);
/** `when`, or now if later: setRenewal queues its notice at the real time, so the outbox is drained no earlier than now. */
const afterRenewal = (when: Date) => new Date(Math.max(when.getTime(), Date.now() + 1000));
const MONTH_END = new Date("2027-01-06T10:00:00Z");
const NEXT_END = new Date("2027-02-06T10:00:00Z");

let n = 0;
let plans: { code: string; active: boolean; stripePriceId: string | null; usdStripePriceId: string | null }[] = [];

function fakeStripe() {
  const api = {
    customers: { create: vi.fn(async () => ({ id: `cus_notice_${++n}` })), update: vi.fn(async (id: string) => ({ id })), del: vi.fn() },
    checkout: {
      sessions: {
        create: vi.fn(async () => {
          const id = `cs_notice_${++n}`;
          return { id, url: `https://checkout.stripe.test/${id}` };
        }),
        expire: vi.fn(async (id: string) => ({ id, status: "expired" })),
        retrieve: vi.fn(async (id: string) => ({ id, status: "expired" })),
      },
    },
    subscriptions: {
      update: vi.fn(async (id: string, params: { cancel_at_period_end: boolean }) => ({ id, status: "active", cancel_at_period_end: params.cancel_at_period_end })),
    },
  };
  return api as unknown as StripeApi;
}

const event = (type: string, object: Record<string, unknown>, created = T0): Stripe.Event =>
  ({ id: `evt_notice_${++n}`, object: "event", type, created: unix(created), data: { object } }) as unknown as Stripe.Event;

const notices = (userId: string) => db.emailOutbox.findMany({ where: { userId, kind: "billing_notice" }, orderBy: { createdAt: "asc" } });
const noticeKinds = async (userId: string) => (await notices(userId)).map((r) => (r.payload as { notice: string }).notice);

/** Sends what is due, as the worker does, and returns the owner's e-mails about `buyer` (all of them without). */
async function sent(now = at(1), buyer?: string): Promise<Mail[]> {
  const mails: Mail[] = [];
  await drainOutbox(db, { now, sender: async (m) => void mails.push(m), base: BASE });
  return mails.filter((m) => m.kind === "billing_notice" && (!buyer || m.message.subject.endsWith(` ${buyer}`)));
}

/** A Pass bought and paid (checkout.session.completed), with its payment intent. */
async function boughtPass(email: string, { amountTotal = 1900 } = {}) {
  const userId = (await createUser(db, { email, locale: "en" })).id;
  const { url } = await startCheckout(db, fakeStripe(), userId, { planCode: "pass_90", certificationCode: "az-104", waiver: true }, { base: BASE, now: T0 });
  const payment = await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: url.split("/").at(-1)! } });
  const intent = `pi_notice_${++n}`;
  const completed = event("checkout.session.completed", {
    id: payment.stripeCheckoutSessionId,
    object: "checkout.session",
    mode: "payment",
    payment_status: "paid",
    client_reference_id: payment.checkoutId,
    metadata: { checkoutId: payment.checkoutId },
    amount_total: amountTotal,
    currency: "eur",
    total_details: { amount_tax: 0 },
    payment_intent: intent,
  });
  await handleStripeEvent(db, completed, T0);
  return { userId, payment, intent, completed };
}

const charge = (intent: string, extra: Record<string, unknown> = {}) => ({ id: `ch_${intent}`, object: "charge", payment_intent: intent, amount: 1900, amount_refunded: 1900, refunded: true, ...extra });
const contest = (intent: string, status: string) => ({ id: `dp_${intent}`, object: "dispute", payment_intent: intent, charge: `ch_${intent}`, status });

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
const invoiceObject = (id: string, subscription: string, checkoutId: string, period: { start: Date; end: Date }, amountPaid = 1900) => ({
  id,
  object: "invoice",
  status: "paid",
  amount_paid: amountPaid,
  currency: "eur",
  hosted_invoice_url: `https://invoice.stripe.com/i/${id}`,
  total_taxes: [],
  parent: { type: "subscription_details", subscription_details: { subscription, metadata: { checkoutId, certificationCode: "az-104" } } },
  lines: { object: "list", data: [{ id: `il_${id}`, period: { start: unix(period.start), end: unix(period.end) } }] },
});

/** Subscribed, first month paid, the events in Stripe's usual order. */
async function paidSubscription(email: string) {
  const userId = (await createUser(db, { email, locale: "en" })).id;
  const { url } = await startCheckout(db, fakeStripe(), userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: T0 });
  const sessionId = url.split("/").at(-1)!;
  const { checkoutId } = await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: sessionId } });
  const sub = `sub_notice_${++n}`;
  await handleStripeEvent(db, event("checkout.session.completed", { id: sessionId, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid", metadata: { checkoutId }, client_reference_id: checkoutId, subscription: sub }), T0);
  await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub, checkoutId)), T0);
  await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${sub}_1`, sub, checkoutId, { start: T0, end: MONTH_END })), T0);
  const row = await db.subscription.findUniqueOrThrow({ where: { stripeSubscriptionId: sub } });
  return { userId, checkoutId, sub, row };
}

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "subscription","email_outbox","stripe_event","entitlement","plan_price","payment","billing_customer","attempt_item","attempt_section","attempt","audit_log","question_report","question","case_study","question_series","objective","domain","blueprint","certification","auth_account","auth_session","auth_verification_token","user" CASCADE',
  );
  await seedReferential(db, await loadCertification(path.resolve(__dirname, "../../content/az-104")));
  plans = await db.plan.findMany({ where: { code: { in: ["pass_90", "cert_monthly"] } }, select: { code: true, active: true, stripePriceId: true, usdStripePriceId: true } });
  await db.plan.update({ where: { code: "pass_90" }, data: { active: true, stripePriceId: "price_pass_90" } });
  await db.plan.update({ where: { code: "cert_monthly" }, data: { active: true, stripePriceId: "price_cert_monthly", usdStripePriceId: "price_cert_monthly_usd" } });
  await db.appSetting.upsert({ where: { key: SWITCHES.checkoutOpen }, create: { key: SWITCHES.checkoutOpen, value: true }, update: { value: true } });
  // The owner has an account in French: the notices are in French.
  await createUser(db, { email: OWNER, role: "admin", locale: "fr" });
  vi.stubEnv("ADMIN_NOTIFY_EMAIL", OWNER);
});
afterAll(async () => {
  vi.unstubAllEnvs();
  await db.appSetting.update({ where: { key: SWITCHES.checkoutOpen }, data: { value: false } });
  for (const { code, ...data } of plans) await db.plan.update({ where: { code }, data });
  await db.$disconnect();
});

describe("owner's notices of payment events", () => {
  it("tells the owner of a Pass bought, once, then of its refund", async () => {
    const { userId, intent, completed } = await boughtPass("pass-buyer@example.com");
    // The same event again, and the other event of the same purchase: no second notice.
    await handleStripeEvent(db, completed, T0);
    await handleStripeEvent(db, { ...completed, id: `evt_notice_${++n}`, type: "checkout.session.async_payment_succeeded" } as Stripe.Event, T0);
    expect(await noticeKinds(userId)).toEqual(["purchase"]);

    const [mail, ...others] = await sent();
    expect(others).toHaveLength(0);
    expect(mail).toMatchObject({ to: OWNER, link: `${BASE}/admin/users/${userId}` });
    expect(mail!.message.subject).toBe("Nouvel achat sur Certidrill : pass-buyer@example.com");
    expect(mail!.message.text).toContain("pass-buyer@example.com vient d'acheter le Pass AZ-104.");
    expect(mail!.message.text).toMatch(/Montant : 19,00\s€/);

    await handleStripeEvent(db, event("charge.refunded", charge(intent)), at(2));
    expect(await noticeKinds(userId)).toEqual(["purchase", "refund"]);
    const [refund] = await sent(at(3));
    expect(refund!.message.subject).toBe("Remboursement sur Certidrill : pass-buyer@example.com");
    expect(refund!.message.text).toContain("remboursé en entier");
  });

  it("asks the owner to check a payment held, and a partial refund (one notice per amount refunded)", async () => {
    const held = await boughtPass("short@example.com", { amountTotal: 1000 });
    expect(await noticeKinds(held.userId)).toEqual(["held"]);
    const [mail] = await sent();
    expect(mail).toMatchObject({ to: OWNER, link: `${BASE}/admin/billing` });
    expect(mail!.message.subject).toBe("Paiement à vérifier sur Certidrill : short@example.com");
    expect(mail!.message.html).toContain("Voir les paiements à vérifier");

    const partly = await boughtPass("partly@example.com");
    const partial = event("charge.refunded", charge(partly.intent, { amount_refunded: 500, refunded: false }));
    await handleStripeEvent(db, partial, at(2));
    await handleStripeEvent(db, event("charge.refunded", charge(partly.intent, { amount_refunded: 900, refunded: false })), at(2));
    expect(await noticeKinds(partly.userId)).toEqual(["purchase", "partial_refund", "partial_refund"]);
  });

  it("tells the owner of a dispute opened, then closed", async () => {
    const { userId, intent } = await boughtPass("disputer@example.com");
    await handleStripeEvent(db, event("charge.dispute.created", contest(intent, "needs_response")), at(1));
    await handleStripeEvent(db, event("charge.dispute.closed", contest(intent, "lost")), at(30));
    await handleStripeEvent(db, event("charge.dispute.closed", contest(intent, "lost")), at(31));
    expect(await noticeKinds(userId)).toEqual(["purchase", "dispute", "dispute_closed"]);
    const mails = await sent(at(31), "disputer@example.com");
    expect(mails.map((m) => m.message.subject)).toEqual([
      "Nouvel achat sur Certidrill : disputer@example.com",
      "Litige ouvert sur Certidrill : disputer@example.com",
      "Litige clos sur Certidrill : disputer@example.com",
    ]);
    expect(mails[2]!.message.text).toContain("est clos : perdu.");
  });

  it("tells the owner of a subscription, not of its renewals, then of its cancellation, renewal and end", async () => {
    const s = await paidSubscription("subscriber@example.com");
    // A renewal is routine: no notice.
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${s.sub}_2`, s.sub, s.checkoutId, { start: MONTH_END, end: NEXT_END }), MONTH_END), MONTH_END);
    expect(await noticeKinds(s.userId)).toEqual(["purchase"]);
    const [mail] = await sent(at(1), "subscriber@example.com");
    expect(mail!.message.text).toContain("subscriber@example.com vient de s'abonner à AZ-104.");
    expect(mail!.message.text).toContain("Abonnement mensuel");

    // Cancelled from the account: told now; the webhook that confirms it tells nothing more.
    await setRenewal(db, fakeStripe(), s.userId, { subscriptionId: s.row.id, renew: false });
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId, { cancel_at_period_end: true }), at(2)), at(2));
    expect(await noticeKinds(s.userId)).toEqual(["purchase", "cancel"]);
    const [cancel] = await sent(afterRenewal(at(3)), "subscriber@example.com");
    expect(cancel!.message.subject).toBe("Résiliation sur Certidrill : subscriber@example.com");
    expect(cancel!.message.text).toContain("Fin de l'accès : 6 janvier 2027");

    // Renewed again by an administrator in Stripe, then ended there.
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId), at(4)), at(4));
    const ended = subscriptionObject(s.sub, s.checkoutId, { status: "canceled", ended_at: unix(at(5)) });
    await handleStripeEvent(db, event("customer.subscription.deleted", ended, at(5)), at(5));
    await handleStripeEvent(db, event("customer.subscription.deleted", ended, at(6)), at(6));
    expect(await noticeKinds(s.userId)).toEqual(["purchase", "cancel", "resume", "ended"]);
    expect((await sent(at(6), "subscriber@example.com")).map((m) => m.message.subject)).toEqual([
      "Résiliation annulée sur Certidrill : subscriber@example.com",
      "Abonnement terminé sur Certidrill : subscriber@example.com",
    ]);
  });

  it("tells the owner of a cancellation made in Stripe only", async () => {
    const s = await paidSubscription("cancelled-in-stripe@example.com");
    await handleStripeEvent(db, event("customer.subscription.updated", subscriptionObject(s.sub, s.checkoutId, { cancel_at_period_end: true }), at(2)), at(2));
    expect(await noticeKinds(s.userId)).toEqual(["purchase", "cancel"]);
  });

  it("tells the owner of a renewal turned back on from the account", async () => {
    const s = await paidSubscription("back-on@example.com");
    await setRenewal(db, fakeStripe(), s.userId, { subscriptionId: s.row.id, renew: false });
    await setRenewal(db, fakeStripe(), s.userId, { subscriptionId: s.row.id, renew: true });
    expect(await noticeKinds(s.userId)).toEqual(["purchase", "cancel", "resume"]);
    const mails = await sent(afterRenewal(at(1)), "back-on@example.com");
    expect(mails.at(-1)!.message.subject).toBe("Résiliation annulée sur Certidrill : back-on@example.com");
    expect(mails.at(-1)!.message.text).toContain("Prochain renouvellement : 6 janvier 2027");
  });

  it("asks the owner to check a month of a subscription held", async () => {
    const s = await paidSubscription("short-month@example.com");
    await handleStripeEvent(db, event("invoice.paid", invoiceObject(`in_${s.sub}_2`, s.sub, s.checkoutId, { start: MONTH_END, end: NEXT_END }, 1000), MONTH_END), MONTH_END);
    expect(await noticeKinds(s.userId)).toEqual(["purchase", "held"]);
    const mails = await sent(MONTH_END, "short-month@example.com");
    expect(mails.at(-1)).toMatchObject({ link: `${BASE}/admin/billing` });
    expect(mails.at(-1)!.message.text).toMatch(/Montant : 10,00\s€/);
  });

  it("tells nothing of a subscription never paid that ends", async () => {
    const userId = (await createUser(db, { email: "never-paid@example.com", locale: "en" })).id;
    const { url } = await startCheckout(db, fakeStripe(), userId, { planCode: "cert_monthly", certificationCodes: ["az-104"], waiver: true }, { base: BASE, now: T0 });
    const { checkoutId } = await db.payment.findFirstOrThrow({ where: { stripeCheckoutSessionId: url.split("/").at(-1)! } });
    const sub = `sub_notice_${++n}`;
    await handleStripeEvent(db, event("customer.subscription.created", subscriptionObject(sub, checkoutId, { status: "incomplete" })), T0);
    await handleStripeEvent(db, event("customer.subscription.deleted", subscriptionObject(sub, checkoutId, { status: "incomplete_expired", ended_at: unix(at(1)) }), at(1)), at(1));
    expect(await db.subscription.count({ where: { stripeSubscriptionId: sub, endedAt: { not: null } } })).toBe(1);
    expect(await noticeKinds(userId)).toEqual([]);
  });

  it("skips a notice whose payments or subscription are gone", async () => {
    const pass = await boughtPass("gone-pass@example.com");
    const s = await paidSubscription("gone-subscription@example.com");
    await setRenewal(db, fakeStripe(), s.userId, { subscriptionId: s.row.id, renew: false });
    await db.emailOutbox.updateMany({ where: { userId: pass.userId, kind: "billing_notice" }, data: { payload: { notice: "purchase", paymentIds: ["gone"] } } });
    await db.emailOutbox.updateMany({ where: { userId: s.userId, kind: "billing_notice" }, data: { payload: { notice: "cancel", subscriptionId: "gone" } } });
    expect(await sent(afterRenewal(at(1)), "gone-pass@example.com")).toEqual([]);
    const statuses = await db.emailOutbox.findMany({ where: { userId: { in: [pass.userId, s.userId] }, kind: "billing_notice" }, select: { status: true } });
    expect(statuses.map((r) => r.status)).toEqual(["skipped", "skipped", "skipped"]);
  });

  it("queues nothing without ADMIN_NOTIFY_EMAIL, and skips what was queued once it is removed", async () => {
    vi.stubEnv("ADMIN_NOTIFY_EMAIL", "");
    try {
      const quiet = await boughtPass("quiet-buyer@example.com");
      expect(await noticeKinds(quiet.userId)).toEqual([]);
      vi.stubEnv("ADMIN_NOTIFY_EMAIL", OWNER);
      const later = await boughtPass("later-buyer@example.com");
      vi.stubEnv("ADMIN_NOTIFY_EMAIL", "");
      expect(await sent()).toEqual([]);
      expect((await notices(later.userId)).map((r) => r.status)).toEqual(["skipped"]);
    } finally {
      vi.stubEnv("ADMIN_NOTIFY_EMAIL", OWNER);
    }
  });
});
