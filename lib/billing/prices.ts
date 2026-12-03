/**
 * Prices per certification and per currency. A plan has one price per
 * currency (table `plan`: `amountCents` in its currency, the euro, and
 * `usdAmountCents` for the rest of the world, lib/billing/zone.ts); a
 * certification may have its own price for that plan in a currency (table
 * `plan_price`), e.g. a cheaper Pass for a fundamentals exam. The browser
 * never sends a price: every purchase reads it here.
 */
import type { Plan, PrismaClient } from "@prisma/client";
import { z } from "zod";
import { audit } from "@/lib/audit";
import type { Currency } from "./zone";

export interface Price {
  amountCents: number;
  currency: string;
  /** The Stripe price to charge; null until `npm run stripe:sync-prices` links one. */
  stripePriceId: string | null;
  /** true when the certification has its own price, false for the plan's. */
  custom: boolean;
}

type PlanPriceFields = Pick<Plan, "amountCents" | "currency" | "stripePriceId" | "usdAmountCents" | "usdStripePriceId">;
type OwnPrice = { amountCents: number; currency: string; stripePriceId: string | null };

/**
 * Whether a plan is sold in a currency: its own (the euro), or US dollars once
 * it has a price in dollars. A plan without one is sold in its own currency
 * everywhere.
 */
export function planSellsIn(plan: Pick<Plan, "currency" | "usdAmountCents">, currency: Currency): boolean {
  return plan.currency.toLowerCase() === currency || (currency === "usd" && plan.usdAmountCents !== null);
}

/** The currency a plan is charged in for a visitor of that currency (see planSellsIn). */
export function chargedCurrency(plan: Pick<Plan, "currency" | "usdAmountCents">, currency: Currency): string {
  return planSellsIn(plan, currency) ? currency : plan.currency.toLowerCase();
}

/** The plan's own amount in a currency it is sold in (chargedCurrency). */
export function planAmount(plan: PlanPriceFields, currency: string): { amountCents: number; currency: string; stripePriceId: string | null } {
  if (currency === "usd" && plan.currency.toLowerCase() !== "usd" && plan.usdAmountCents !== null) {
    return { amountCents: plan.usdAmountCents, currency: "usd", stripePriceId: plan.usdStripePriceId };
  }
  return { amountCents: plan.amountCents, currency: plan.currency.toLowerCase(), stripePriceId: plan.stripePriceId };
}

/** The certification's own prices as a list (none, one or several). */
function ownPrices(own: readonly OwnPrice[] | OwnPrice | null | undefined): readonly OwnPrice[] {
  if (!own) return [];
  return Array.isArray(own) ? own : [own as OwnPrice];
}

/**
 * The price of a plan for a certification, for a visitor paying in
 * `currency`: the certification's own price in the currency charged when it
 * has one, the plan's otherwise. `own` holds the certification's prices (any
 * currency).
 */
export function resolvePrice(plan: PlanPriceFields, own: readonly OwnPrice[] | OwnPrice | null | undefined, currency: Currency = "eur"): Price {
  const charged = chargedCurrency(plan, currency);
  const mine = ownPrices(own).find((p) => p.currency.toLowerCase() === charged);
  if (mine) return { amountCents: mine.amountCents, currency: charged, stripePriceId: mine.stripePriceId, custom: true };
  return { ...planAmount(plan, charged), custom: false };
}

/** The price of one plan for one certification (by id), in a currency. */
export async function priceFor(db: PrismaClient, plan: Plan, certificationId: string, currency: Currency = "eur"): Promise<Price> {
  const own = await db.planPrice.findMany({ where: { planId: plan.id, certificationId } });
  return resolvePrice(plan, own, currency);
}

export interface CertificationPrice extends Price {
  code: string;
  title: string;
  /** certification.vendor: the Pass are grouped by vendor on the pricing page. */
  vendor: string;
}

/** The price of a plan for every active certification, in code order, in a currency. */
export async function pricesByCertification(db: PrismaClient, planCode: string, currency: Currency = "eur"): Promise<CertificationPrice[]> {
  const plan = await db.plan.findUnique({ where: { code: planCode } });
  if (!plan) return [];
  const [certifications, own] = await Promise.all([
    db.certification.findMany({ where: { active: true }, orderBy: { code: "asc" }, select: { id: true, code: true, title: true, vendor: true } }),
    db.planPrice.findMany({ where: { planId: plan.id } }),
  ]);
  return certifications.map((c) => ({ code: c.code, title: c.title, vendor: c.vendor, ...resolvePrice(plan, own.filter((p) => p.certificationId === c.id), currency) }));
}

/** The lowest and highest amounts of a list of prices in one currency, for "from X" labels; null when empty or mixed. */
export function priceRange(prices: readonly Pick<Price, "amountCents" | "currency">[]): { min: number; max: number; currency: string } | null {
  if (prices.length === 0 || prices.some((p) => p.currency.toLowerCase() !== prices[0]!.currency.toLowerCase())) return null;
  const amounts = prices.map((p) => p.amountCents);
  return { min: Math.min(...amounts), max: Math.max(...amounts), currency: prices[0]!.currency };
}

/** "12", "12.5", "12,50": an amount in currency units, from 0.50 to 9999.99. */
const amountSchema = z
  .string()
  .trim()
  .regex(/^\d{1,4}([.,]\d{1,2})?$/)
  .transform((v) => Math.round(Number(v.replace(",", ".")) * 100))
  .refine((cents) => cents >= 50, "at least 0.50");

export const certificationPriceSchema = z.object({
  planCode: z.string().trim().min(1).max(64),
  certificationCode: z.string().trim().min(1).max(32),
  /** The plan's currency when absent. */
  currency: z.enum(["eur", "usd"]).optional(),
  /** Empty: back to the plan's price. */
  amount: z.union([z.literal("").transform(() => null), amountSchema]),
});

/**
 * Sets (or removes, with an empty amount) the price of a plan for one
 * certification in one currency, with its trace in the audit log. The plan's
 * own price removes the row. A new amount needs a new Stripe price: the link
 * is cleared until `npm run stripe:sync-prices` creates it, and that
 * certification is not on sale online in that currency meanwhile. Returns
 * false when nothing changed, null for an unknown plan or certification, or
 * a currency the plan is not sold in.
 */
export async function setCertificationPrice(db: PrismaClient, actorId: string, input: z.input<typeof certificationPriceSchema>): Promise<boolean | null> {
  const { planCode, certificationCode, currency: asked, amount } = certificationPriceSchema.parse(input);
  return db.$transaction(async (tx) => {
    const [plan, certification] = await Promise.all([
      tx.plan.findUnique({ where: { code: planCode } }),
      tx.certification.findUnique({ where: { code: certificationCode }, select: { id: true } }),
    ]);
    if (!plan || plan.kind === "free" || !certification) return null;
    const currency = asked ?? (plan.currency.toLowerCase() as Currency);
    if (!planSellsIn(plan, currency)) return null;
    const base = planAmount(plan, currency).amountCents;
    const key = { planId_certificationId_currency: { planId: plan.id, certificationId: certification.id, currency } };
    const own = await tx.planPrice.findUnique({ where: key });
    const from = own?.amountCents ?? base;
    const to = amount === null || amount === base ? null : amount;
    if ((own?.amountCents ?? null) === to) return false;
    if (to === null) await tx.planPrice.deleteMany({ where: key.planId_certificationId_currency });
    else await tx.planPrice.upsert({ where: key, create: { ...key.planId_certificationId_currency, amountCents: to }, update: { amountCents: to, stripePriceId: null } });
    await audit(tx, { actorId, action: "price.update", details: { plan: planCode, certification: certificationCode, from, to: to ?? base, currency } });
    return true;
  });
}
