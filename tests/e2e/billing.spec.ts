import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../../lib/auth/password";
import { loginAsAdmin } from "./helpers";

/**
 * Online payment end to end, on the production build, with a fake Stripe
 * (tests/e2e/fake-stripe.mjs): the administrator opens online payment, a user
 * subscribes to a certification on /pricing, pays on the payment page and
 * comes back; the access is active once the signed webhooks arrive (sent
 * twice: one month, one payment), then the user cancels from the account
 * page and undoes it. Leaving the payment page charges nothing. The Pass,
 * no longer on sale, is still covered by the cart test.
 */
const db = new PrismaClient();
const BUYER = { email: "e2e-buyer@certidrill.test", password: "e2e buyer password" };

async function setCheckout(value: boolean) {
  const key = "billing.checkout.enabled";
  await db.appSetting.upsert({ where: { key }, create: { key, value }, update: { value } });
}

test.beforeAll(async () => {
  await db.user.deleteMany({ where: { email: BUYER.email } });
  await db.user.create({ data: { email: BUYER.email, passwordHash: await hashPassword(BUYER.password), emailVerified: new Date(), locale: "en" } });
  await setCheckout(false);
  // What npm run stripe:sync-prices stores, against the fake Stripe.
  await db.plan.update({ where: { code: "cert_monthly" }, data: { stripePriceId: "price_e2e_cert_monthly", usdStripePriceId: "price_e2e_cert_monthly_usd" } });
  await db.plan.update({ where: { code: "pass_90" }, data: { stripePriceId: "price_e2e_pass_90" } });
});
test.afterAll(async () => {
  // The other specs (and their snapshots) see payment closed, as in production.
  await setCheckout(false);
  await db.plan.update({ where: { code: "cert_monthly" }, data: { stripePriceId: null, usdStripePriceId: null } });
  await db.plan.update({ where: { code: "pass_90" }, data: { stripePriceId: null } });
  await db.$disconnect();
});

test("a user subscribes to a certification: paid on Stripe, active once the webhooks arrive, then cancels and undoes it", async ({ page, browser }) => {
  await page.goto("/pricing");
  await expect(page.getByRole("heading", { name: "Pricing", level: 1 })).toBeVisible();
  await expect(page.getByText("Online payment opens soon.")).toBeVisible();
  await expect(page.getByTestId("buy-pass")).toHaveCount(0);

  await loginAsAdmin(page);
  await page.goto("/admin/billing");
  const row = page.locator('[data-switch="checkoutOpen"]');
  await expect(row).toHaveAttribute("data-enabled", "false");
  await row.getByRole("button", { name: "Turn on" }).click();
  await expect(row).toHaveAttribute("data-enabled", "true");

  const buyer = await browser.newPage();
  await buyer.goto("/pricing");
  await buyer.getByRole("link", { name: "Sign in to buy" }).click();
  await buyer.waitForURL("**/login");
  await buyer.locator("#email").fill(BUYER.email);
  await buyer.locator("#password").fill(BUYER.password);
  await buyer.locator("main form button[type=submit]").first().click();
  await buyer.waitForURL("**/dashboard");

  await buyer.goto("/pricing");
  // No purchase before the waiver box is ticked (terms, immediate access, right of withdrawal).
  await expect(buyer.getByTestId("buy-pass")).toBeDisabled();
  await expect(buyer.getByTestId("waiver").getByRole("link", { name: "Read the terms of sale" })).toHaveAttribute("href", "/terms");
  await expect(buyer.locator('[data-offer="cert_monthly"]')).toContainText("€19.00 / month");
  await buyer.getByRole("checkbox", { name: /I accept the terms of sale, including the automatic monthly renewal/ }).check();
  await expect(buyer.getByTestId("buy-pass")).toHaveText("Subscribe");
  await buyer.getByTestId("buy-pass").click();
  await buyer.waitForURL(/\/pay\/cs_fake_/);
  await expect(buyer.getByRole("heading", { name: "Fake Stripe Checkout" })).toBeVisible();
  await buyer.getByRole("button", { name: "Pay" }).click();

  await buyer.waitForURL("**/billing/success?session_id=cs_fake_*");
  const status = buyer.getByTestId("purchase-status");
  // Back before the webhook: the page waits for it, it grants nothing itself.
  await expect(status).toHaveAttribute("data-status", "pending");
  await expect(status).toHaveAttribute("data-status", "paid", { timeout: 15_000 });
  await expect(status).toContainText("Your AZ-104 subscription is active. It renews automatically on");

  const user = await db.user.findUniqueOrThrow({ where: { email: BUYER.email } });
  // The fake Stripe sends the webhook a second time.
  await expect.poll(() => db.stripeEvent.count({ where: { id: { startsWith: "evt_fake_" }, processedAt: { not: null } } })).toBeGreaterThan(0);
  await buyer.waitForTimeout(1500);
  expect(await db.entitlement.count({ where: { userId: user.id, source: "purchase" } })).toBe(1);
  expect(await db.payment.count({ where: { customer: { userId: user.id }, status: "paid" } })).toBe(1);
  // The waiver ticked is stored with the payment.
  expect(await db.payment.findFirstOrThrow({ where: { customer: { userId: user.id } } })).toMatchObject({ termsVersion: expect.any(String), waiverText: expect.stringContaining("I ask for immediate access"), stripeSubscriptionId: expect.stringMatching(/^sub_fake_/) });

  await buyer.getByRole("link", { name: "See billing" }).click();
  await buyer.waitForURL("**/account/billing");
  await expect(buyer.getByTestId("billing-access").locator('[data-certification="az-104"]')).toHaveAttribute("data-level", "full");
  await expect(buyer.getByTestId("payments").locator('tr[data-status="paid"]')).toHaveCount(1);
  await expect(buyer.getByTestId("payments")).toContainText("€19.00");
  // The invoice the fake Stripe finalized after the payment.
  await expect.poll(async () => (await db.payment.findFirstOrThrow({ where: { customer: { userId: user.id } } })).invoiceUrl, { timeout: 10_000 }).toMatch(/^https:/);
  await expect(buyer.getByTestId("payments").getByRole("link", { name: "Invoice" })).toHaveAttribute("href", /^https:\/\/invoice\.stripe\.com\//);

  // Cancelling: one click, then a confirmation; the month paid runs to its end.
  const subscription = buyer.getByTestId("subscriptions").locator('[data-certification="az-104"]');
  await expect(subscription).toContainText("Active · renews automatically on");
  await subscription.getByTestId("subscription-cancel").click();
  await expect(subscription.getByRole("status")).toContainText("Cancel the AZ-104 subscription? It will not renew");
  await subscription.getByRole("button", { name: "Confirm cancellation" }).click();
  await expect(subscription).toHaveAttribute("data-cancelled", "true");
  await expect(subscription).toContainText("Cancelled · full access until");
  expect(await db.auditLog.count({ where: { targetUserId: user.id, action: "subscription.cancel" } })).toBe(1);
  // Undone while the month runs.
  await subscription.getByRole("button", { name: /Undo cancellation/ }).click();
  await expect(subscription).toHaveAttribute("data-cancelled", "false");
  // Subscribed already: not offered again.
  await buyer.goto("/pricing");
  await expect(buyer.getByText("You already subscribe to every certification on offer.")).toBeVisible();

  // Leaving the payment page: nothing charged, nothing granted. (The subscription ended first:
  // while it runs, or just after its month was paid, a second one is refused.)
  await db.subscription.updateMany({ where: { userId: user.id }, data: { status: "canceled", endedAt: new Date() } });
  await buyer.goto("/pricing");
  await buyer.getByRole("checkbox", { name: /I accept the terms of sale/ }).check();
  await buyer.getByTestId("buy-pass").click();
  await buyer.waitForURL(/\/pay\/cs_fake_/);
  await buyer.getByRole("link", { name: "Cancel" }).click();
  await buyer.waitForURL("**/billing/cancel?certification=az-104");
  await expect(buyer.getByRole("heading", { name: "Payment cancelled" })).toBeVisible();
  expect(await db.entitlement.count({ where: { userId: user.id, source: "purchase" } })).toBe(1);
  await buyer.close();
});

test("outside the euro area, prices are in US dollars and the subscription is paid in dollars", async ({ browser }) => {
  await setCheckout(true);
  const email = "e2e-usd-buyer@certidrill.test";
  await db.user.deleteMany({ where: { email } });
  await db.user.create({ data: { email, passwordHash: await hashPassword(BUYER.password), emailVerified: new Date(), locale: "en" } });
  // A visitor in the United States (the address Caddy passes on).
  const context = await browser.newContext({ extraHTTPHeaders: { "X-Real-IP": "8.8.8.8" } });
  const buyer = await context.newPage();
  await buyer.goto("/pricing");
  await expect(buyer.locator('[data-offer="cert_monthly"]')).toContainText("$21.00 / month");
  await expect(buyer.getByTestId("currency-note")).toContainText("Prices in euros in the euro area and in US dollars elsewhere");
  await expect(buyer.getByTestId("currency-note").getByRole("link", { name: "IP geolocation by DB-IP" })).toHaveAttribute("href", "https://db-ip.com");
  await buyer.goto("/login");
  await buyer.locator("#email").fill(email);
  await buyer.locator("#password").fill(BUYER.password);
  await buyer.locator("main form button[type=submit]").first().click();
  await buyer.waitForURL("**/dashboard");
  await buyer.goto("/pricing");
  await buyer.getByRole("checkbox", { name: /I accept the terms of sale/ }).check();
  await buyer.getByTestId("buy-pass").click();
  await buyer.waitForURL(/\/pay\/cs_fake_/);
  await buyer.getByRole("button", { name: "Pay" }).click();
  await buyer.waitForURL("**/billing/success?session_id=cs_fake_*");
  await expect(buyer.getByTestId("purchase-status")).toHaveAttribute("data-status", "paid", { timeout: 15_000 });
  const user = await db.user.findUniqueOrThrow({ where: { email } });
  expect(await db.payment.findFirstOrThrow({ where: { customer: { userId: user.id }, status: "paid" } })).toMatchObject({ amountCents: 2100, currency: "usd", chargedCents: 2100, chargedCurrency: "usd" });
  await buyer.goto("/account/billing");
  await expect(buyer.getByTestId("payments")).toContainText("$21.00");
  await context.close();
  await setCheckout(false);
});

test("a user buys two Passes at once: one payment, both active", async ({ browser }) => {
  // The Pass, replaced on sale by the monthly subscription, is sold again for this test.
  await db.plan.update({ where: { code: "cert_monthly" }, data: { active: false } });
  const pass = await db.plan.update({ where: { code: "pass_90" }, data: { active: true } });
  const fundamentals = await db.certification.update({ where: { code: "az-900" }, data: { active: true } });
  await db.planPrice.upsert({
    where: { planId_certificationId_currency: { planId: pass.id, certificationId: fundamentals.id, currency: "eur" } },
    create: { planId: pass.id, certificationId: fundamentals.id, amountCents: 900, currency: "eur", stripePriceId: "price_e2e_pass_90_az900" },
    update: { amountCents: 900, stripePriceId: "price_e2e_pass_90_az900" },
  });
  await setCheckout(true);
  const email = "e2e-cart@certidrill.test";
  await db.user.deleteMany({ where: { email } });
  const user = await db.user.create({ data: { email, passwordHash: await hashPassword(BUYER.password), emailVerified: new Date(), locale: "en" } });
  const buyer = await browser.newPage();
  try {
    await buyer.goto("/login");
    await buyer.locator("#email").fill(email);
    await buyer.locator("#password").fill(BUYER.password);
    await buyer.locator("main form button[type=submit]").first().click();
    await buyer.waitForURL("**/dashboard");

    await buyer.goto("/pricing?certification=az-104");
    const cart = buyer.getByTestId("cart");
    await expect(cart.getByRole("checkbox", { name: /AZ-104/ })).toBeChecked();
    await cart.getByRole("checkbox", { name: /AZ-900/ }).check();
    await expect(buyer.getByTestId("pass-price")).toHaveText("Total for 2 Passes: €28.00");
    await buyer.getByRole("checkbox", { name: /I accept the terms of sale/ }).check();
    await buyer.getByRole("button", { name: "Buy the 2 Passes" }).click();
    await buyer.waitForURL(/\/pay\/cs_fake_/);
    await expect(buyer.getByText("Amount: 28.00 EUR")).toBeVisible();
    await buyer.getByRole("button", { name: "Pay" }).click();

    await buyer.waitForURL("**/billing/success?session_id=cs_fake_*");
    const status = buyer.getByTestId("purchase-status");
    await expect(status).toHaveAttribute("data-status", "paid", { timeout: 15_000 });
    await expect(status).toContainText("Your 2 Passes are active:");
    await expect(buyer.getByTestId("purchase-passes").locator("li")).toHaveCount(2);
    const payments = await db.payment.findMany({ where: { customer: { userId: user.id } } });
    expect(payments.map((p) => p.status)).toEqual(["paid", "paid"]);
    expect(new Set(payments.map((p) => p.stripeCheckoutSessionId)).size).toBe(1);
    expect(payments.map((p) => p.chargedCents).sort()).toEqual([1900, 900].sort());
    await buyer.waitForTimeout(1500);
    expect(await db.entitlement.count({ where: { userId: user.id, source: "purchase" } })).toBe(2);
  } finally {
    await buyer.close();
    await db.user.deleteMany({ where: { email } });
    await db.planPrice.deleteMany({ where: { certificationId: fundamentals.id } });
    await db.certification.update({ where: { code: "az-900" }, data: { active: false } });
    await db.plan.update({ where: { code: "pass_90" }, data: { active: false } });
    await db.plan.update({ where: { code: "cert_monthly" }, data: { active: true } });
    await setCheckout(false);
  }
});
