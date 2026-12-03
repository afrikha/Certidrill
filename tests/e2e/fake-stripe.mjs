// A tiny stand-in for Stripe, for the end-to-end tests (no network, no key).
// It answers the two API calls Certidrill makes (customers, Checkout
// sessions), serves a payment page, and on "Pay" sends the webhook signed
// with the test secret, as Stripe does: after the redirect, so the return
// page has to wait for it, then a second time, as Stripe may, then the
// invoice of the purchase (invoice_creation). A subscription (mode
// "subscription") gets what Stripe sends for its first month instead: the
// session completed, the subscription created, its invoice paid and that
// invoice's payment; its renewal can be stopped (POST /v1/subscriptions/:id).
//   FAKE_STRIPE_PORT=12111 APP_URL=http://localhost:3100 STRIPE_WEBHOOK_SECRET=whsec_… node tests/e2e/fake-stripe.mjs
import { createServer } from "node:http";
import Stripe from "stripe";

const PORT = Number(process.env.FAKE_STRIPE_PORT ?? 12111);
const APP_URL = process.env.APP_URL ?? "http://localhost:3100";
const SECRET = process.env.STRIPE_WEBHOOK_SECRET ?? "whsec_e2e";
// What each Stripe price of the tests charges (a cart charges the sum of its lines).
const AMOUNTS = { price_e2e_pass_90: 1900, price_e2e_pass_90_az900: 900, price_e2e_cert_monthly: 1900, price_e2e_cert_monthly_usd: 2100 };
// Their currency: euros, but for the prices in US dollars (outside the euro area).
const CURRENCIES = { price_e2e_cert_monthly_usd: "usd" };
const MONTH_S = 30 * 86_400;
const sessions = new Map();
let counter = 0;
// Ids unique across runs: a local database keeps the customers of earlier runs.
const RUN = Date.now().toString(36);

const json = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json", "request-id": `req_${++counter}` });
  res.end(JSON.stringify(body));
};

async function readForm(req) {
  let body = "";
  for await (const chunk of req) body += chunk;
  return new URLSearchParams(body);
}

/** Invoices and subscriptions sent, as Stripe returns them when read again (GET /v1/invoices|subscriptions/:id). */
const objects = new Map();

async function post(id, type, object) {
  if (object.object === "invoice" || object.object === "subscription") objects.set(object.id, { ...objects.get(object.id), ...object });
  const payload = JSON.stringify({ id, object: "event", type, created: Math.floor(Date.now() / 1000), data: { object } });
  const signature = Stripe.webhooks.generateTestHeaderString({ payload, secret: SECRET });
  const res = await fetch(`${APP_URL}/api/webhooks/stripe`, { method: "POST", headers: { "content-type": "application/json", "stripe-signature": signature }, body: payload });
  console.log(`[fake-stripe] ${type} ${id}: ${res.status}`);
}

/** The invoice Stripe makes for a paid session with invoice_creation, found by its metadata. */
const sendInvoice = (session) =>
  post(`evt_fake_invoice_${session.id}`, "invoice.finalized", {
    id: `in_fake_${session.id}`,
    object: "invoice",
    metadata: { checkoutId: session.metadata.checkoutId },
    hosted_invoice_url: `https://invoice.stripe.com/i/acct_fake/${session.id}`,
  });

/** The first month of a subscription, in the order Stripe usually sends it. */
async function sendSubscription(session) {
  const now = Math.floor(Date.now() / 1000);
  const sub = `sub_fake_${session.id}`;
  const invoice = `in_fake_${session.id}`;
  const metadata = session.subscriptionMetadata;
  await post(`evt_fake_${session.id}`, "checkout.session.completed", {
    id: session.id, object: "checkout.session", mode: "subscription", status: "complete", payment_status: "paid",
    client_reference_id: session.clientReferenceId, metadata: session.metadata, subscription: sub,
  });
  await post(`evt_fake_sub_${session.id}`, "customer.subscription.created", objects.get(sub) ?? {
    id: sub, object: "subscription", status: "active", metadata, cancel_at_period_end: false, ended_at: null,
    items: { object: "list", data: [{ id: `si_${session.id}`, current_period_start: now, current_period_end: now + MONTH_S }] },
  });
  await post(`evt_fake_invoice_${session.id}`, "invoice.paid", {
    id: invoice, object: "invoice", status: "paid", amount_paid: session.amount, currency: session.currency, total_taxes: [],
    hosted_invoice_url: `https://invoice.stripe.com/i/acct_fake/${session.id}`,
    parent: { type: "subscription_details", subscription_details: { subscription: sub, metadata } },
    lines: { object: "list", data: [{ id: `il_${session.id}`, period: { start: now, end: now + MONTH_S } }] },
  });
  await post(`evt_fake_inpay_${session.id}`, "invoice_payment.paid", {
    id: `inpay_${session.id}`, object: "invoice_payment", invoice, payment: { type: "payment_intent", payment_intent: `pi_fake_${session.id}` },
  });
}

async function sendWebhook(session) {
  const payload = JSON.stringify({
    id: `evt_fake_${session.id}`,
    object: "event",
    type: "checkout.session.completed",
    created: Math.floor(Date.now() / 1000),
    data: {
      object: {
        id: session.id,
        object: "checkout.session",
        mode: "payment",
        payment_status: "paid",
        client_reference_id: session.clientReferenceId,
        metadata: session.metadata,
        amount_total: session.amount,
        currency: session.currency,
        total_details: { amount_tax: 317 },
        payment_intent: `pi_fake_${session.id}`,
      },
    },
  });
  const signature = Stripe.webhooks.generateTestHeaderString({ payload, secret: SECRET });
  const res = await fetch(`${APP_URL}/api/webhooks/stripe`, { method: "POST", headers: { "content-type": "application/json", "stripe-signature": signature }, body: payload });
  console.log(`[fake-stripe] webhook ${session.id}: ${res.status}`);
}

const page = (session) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Fake Stripe Checkout</title></head>
<body><main><h1>Fake Stripe Checkout</h1><p>Amount: ${(session.amount / 100).toFixed(2)} EUR</p>
<form method="post" action="/pay/${session.id}"><button type="submit">Pay</button></form>
<p><a href="${session.cancelUrl}">Cancel</a></p></main></body></html>`;

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
  if (req.method === "POST" && url.pathname === "/v1/customers") {
    await readForm(req);
    return json(res, 200, { id: `cus_fake_${RUN}_${++counter}`, object: "customer" });
  }
  const customer = /^\/v1\/customers\/([\w-]+)$/.exec(url.pathname);
  if (req.method === "DELETE" && customer) return json(res, 200, { id: customer[1], object: "customer", deleted: true });
  if (req.method === "POST" && customer) {
    await readForm(req);
    return json(res, 200, { id: customer[1], object: "customer" });
  }
  if (req.method === "POST" && url.pathname === "/v1/checkout/sessions") {
    const form = await readForm(req);
    const id = `cs_fake_${RUN}_${++counter}`;
    const metadata = {};
    const subscriptionMetadata = {};
    for (const [k, v] of form) {
      const m = /^metadata\[(.+)\]$/.exec(k);
      if (m) metadata[m[1]] = v;
      const s = /^subscription_data\[metadata\]\[(.+)\]$/.exec(k);
      if (s) subscriptionMetadata[s[1]] = v;
    }
    let amount = 0;
    let currency = "eur";
    for (const [k, v] of form) {
      if (!/^line_items\[\d+\]\[price\]$/.test(k)) continue;
      amount += AMOUNTS[v] ?? 1900;
      currency = CURRENCIES[v] ?? currency;
    }
    sessions.set(id, { id, mode: form.get("mode"), metadata, subscriptionMetadata, amount, currency, clientReferenceId: form.get("client_reference_id"), successUrl: form.get("success_url"), cancelUrl: form.get("cancel_url") });
    return json(res, 200, { id, object: "checkout.session", url: `http://localhost:${PORT}/pay/${id}` });
  }
  const pay = /^\/pay\/([\w-]+)$/.exec(url.pathname);
  const session = pay && sessions.get(pay[1]);
  if (session && req.method === "GET") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    return res.end(page(session));
  }
  if (session && req.method === "POST") {
    res.writeHead(303, { location: session.successUrl.replace("{CHECKOUT_SESSION_ID}", session.id) });
    res.end();
    const send = session.mode === "subscription" ? () => sendSubscription(session).then(() => sendSubscription(session)) : () => sendWebhook(session).then(() => sendWebhook(session)).then(() => sendInvoice(session));
    setTimeout(() => void send().catch((err) => console.error("[fake-stripe]", err)), 1500);
    return;
  }
  const subscription = /^\/v1\/subscriptions\/([\w-]+)$/.exec(url.pathname);
  if (req.method === "POST" && subscription) {
    const form = await readForm(req);
    const known = objects.get(subscription[1]) ?? { id: subscription[1], object: "subscription", status: "active" };
    const updated = { ...known, cancel_at_period_end: form.get("cancel_at_period_end") === "true" };
    objects.set(updated.id, updated);
    return json(res, 200, updated);
  }
  const read = /^\/v1\/(?:subscriptions|invoices)\/([\w-]+)$/.exec(url.pathname);
  if (req.method === "GET" && read && objects.has(read[1])) return json(res, 200, objects.get(read[1]));
  if (url.pathname === "/health") return json(res, 200, { ok: true });
  return json(res, 404, { error: { message: `fake Stripe: no route ${req.method} ${url.pathname}` } });
}).listen(PORT, () => console.log(`[fake-stripe] listening on ${PORT}`));
