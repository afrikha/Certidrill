import { ZodError } from "zod";
import { apiRoute, jsonBody } from "@/lib/api";
import { AccessError } from "@/lib/access";
import { prisma } from "@/lib/db";
import { BillingError, startCheckout } from "@/lib/billing/checkout";
import { stripeApi } from "@/lib/billing/stripe";
import { checkoutLimiter } from "@/lib/security/rate-limit";
import { requestLocale } from "@/lib/i18n/request-locale";
import { visitorCurrency } from "@/lib/billing/zone";

/**
 * POST /api/billing/checkout { planCode, certificationCodes: [...] } (or
 * certificationCode for one) — starts a Stripe Checkout session (the monthly
 * subscription to one certification, or one Pass per certification) and
 * answers its URL. Never an amount: the prices are read on the server.
 * Nor the language of the waiver text stored: that of the pages the buyer saw
 * (cookies, then Accept-Language, as for rendering), not the client's say.
 * Nor the currency: the visitor's, from their address (lib/billing/zone.ts),
 * as on the pages that showed the price.
 */
export const POST = apiRoute(async ({ request, user }) => {
  const body = await jsonBody(request);
  const input = body && typeof body === "object" && !Array.isArray(body) ? { ...body, locale: requestLocale(request), currency: visitorCurrency(request.headers) } : body;
  const slot = checkoutLimiter.take(`checkout:${user.id}`);
  if (!slot.ok) throw new BillingError("rate_limited");
  try {
    return await startCheckout(prisma, stripeApi(), user.id, input as Parameters<typeof startCheckout>[3]);
  } catch (err) {
    // Refused before Stripe was asked anything: not an attempt.
    if (err instanceof ZodError || err instanceof AccessError || (err instanceof BillingError && (err.code === "sales_closed" || err.code === "not_found" || err.code === "already_subscribed" || err.code === "currency_changed"))) slot.release();
    throw err;
  }
});
