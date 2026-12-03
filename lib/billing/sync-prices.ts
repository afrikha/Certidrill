/**
 * Links each plan, and each price of a certification (plan_price), to its
 * Stripe price (npm run stripe:sync-prices). A price is found by its lookup
 * key, so running it again changes nothing; a missing one is created with its product. Prices never change in
 * Stripe: a plan whose Stripe price no longer matches is reported, not
 * modified (a new price is a new plan, specs des offres §8).
 */
import type { Plan, PrismaClient } from "@prisma/client";
import type Stripe from "stripe";
import en from "@/messages/en.json";
import type { StripeApi } from "./stripe";

export type SyncAction = "unchanged" | "linked" | "created" | "renamed" | "mismatch" | "would_link" | "would_create" | "would_rename";

export interface SyncLine {
  code: string;
  action: SyncAction;
  priceId: string | null;
  /** What differs, for a mismatch. */
  detail?: string;
}

/**
 * The product name shown on the Stripe payment page, invoices and receipts,
 * in English: one product serves buyers of every language, and the site is in
 * English for the world (a product named earlier in French is renamed).
 */
export function productName(plan: Pick<Plan, "kind" | "durationDays">): string {
  const name = en.offer[`name_${plan.kind}`];
  return plan.durationDays ? `${name} — ${plan.durationDays} days` : name;
}

/** What one Stripe price must be: its lookup key, amount and terms, and where its id is stored. */
interface Wanted {
  /** Shown in the report: the plan code, or "<plan>/<certification>". */
  code: string;
  lookupKey: string;
  productName: string;
  amountCents: number;
  currency: string;
  taxBehavior: Plan["taxBehavior"];
  interval: Plan["interval"];
  metadata: Record<string, string>;
  current: string | null;
  save: (priceId: string) => Promise<unknown>;
}

function differences(want: Wanted, price: Stripe.Price): string[] {
  const out: string[] = [];
  if (price.unit_amount !== want.amountCents) out.push(`amount ${price.unit_amount} ≠ ${want.amountCents}`);
  if (price.currency !== want.currency.toLowerCase()) out.push(`currency ${price.currency} ≠ ${want.currency}`);
  if (price.tax_behavior !== want.taxBehavior) out.push(`tax ${price.tax_behavior} ≠ ${want.taxBehavior}`);
  const interval = price.recurring?.interval ?? "none";
  if (interval !== want.interval) out.push(`interval ${interval} ≠ ${want.interval}`);
  return out;
}

/** The product of a price found, when its name is not the one wanted: its id, to rename it. */
function productToRename(want: Wanted, price: Stripe.Price): string | null {
  const product = price.product;
  if (!product || typeof product === "string" || product.deleted) return null;
  return product.name === want.productName ? null : product.id;
}

/** A price already in Stripe: checked, linked to its row, its product renamed if needed. */
async function syncFound(stripe: StripeApi, want: Wanted, found: Stripe.Price, dryRun: boolean): Promise<SyncLine> {
  const diff = differences(want, found);
  if (diff.length > 0) return { code: want.code, action: "mismatch", priceId: found.id, detail: diff.join(", ") };
  const rename = productToRename(want, found);
  const linked = want.current === found.id;
  if (linked && !rename) return { code: want.code, action: "unchanged", priceId: found.id };
  if (dryRun) return { code: want.code, action: linked ? "would_rename" : "would_link", priceId: found.id };
  if (rename) await stripe.products.update(rename, { name: want.productName });
  if (!linked) await want.save(found.id);
  return { code: want.code, action: linked ? "renamed" : "linked", priceId: found.id };
}

async function syncOne(stripe: StripeApi, want: Wanted, dryRun: boolean): Promise<SyncLine> {
  const found = (await stripe.prices.list({ lookup_keys: [want.lookupKey], active: true, limit: 1, expand: ["data.product"] })).data[0];
  if (found) return syncFound(stripe, want, found, dryRun);
  if (dryRun) return { code: want.code, action: "would_create", priceId: null };
  const product = await stripe.products.create({ name: want.productName, metadata: want.metadata }, { idempotencyKey: `product-${want.lookupKey}` });
  const price = await stripe.prices.create(
    {
      product: product.id,
      unit_amount: want.amountCents,
      currency: want.currency.toLowerCase(),
      tax_behavior: want.taxBehavior,
      lookup_key: want.lookupKey,
      ...(want.interval === "none" ? {} : { recurring: { interval: want.interval } }),
      metadata: want.metadata,
    },
    { idempotencyKey: `price-${want.lookupKey}-${want.amountCents}-${want.currency}` },
  );
  await want.save(price.id);
  return { code: want.code, action: "created", priceId: price.id };
}

/**
 * Links every active plan, its price in US dollars, and every price of a
 * certification for an active plan, to its Stripe price. A plan's lookup key
 * is its code, its price in dollars "<plan>.<amount>usd"; a
 * certification's price has the key "<plan>.<certification>.<amount><currency>",
 * so that a new amount is a new Stripe price, never a changed one.
 */
export async function syncPrices(db: PrismaClient, stripe: StripeApi, { dryRun = false }: { dryRun?: boolean } = {}): Promise<SyncLine[]> {
  const plans = await db.plan.findMany({
    where: { active: true, kind: { not: "free" } },
    orderBy: { code: "asc" },
    include: { prices: { include: { certification: { select: { code: true } } }, orderBy: { certification: { code: "asc" } } } },
  });
  const wanted: Wanted[] = plans.flatMap((plan) => [
    {
      code: plan.code,
      lookupKey: plan.code,
      productName: productName(plan),
      amountCents: plan.amountCents,
      currency: plan.currency,
      taxBehavior: plan.taxBehavior,
      interval: plan.interval,
      metadata: { planCode: plan.code },
      current: plan.stripePriceId,
      save: (id: string) => db.plan.update({ where: { id: plan.id }, data: { stripePriceId: id } }),
    },
    // The price in US dollars, outside the euro area (lib/billing/zone.ts).
    ...(plan.usdAmountCents === null || plan.currency.toLowerCase() === "usd"
      ? []
      : [
          {
            code: `${plan.code}/usd`,
            lookupKey: `${plan.code}.${plan.usdAmountCents}usd`,
            productName: productName(plan),
            amountCents: plan.usdAmountCents,
            currency: "usd",
            taxBehavior: plan.taxBehavior,
            interval: plan.interval,
            metadata: { planCode: plan.code },
            current: plan.usdStripePriceId,
            save: (id: string) => db.plan.update({ where: { id: plan.id }, data: { usdStripePriceId: id } }),
          },
        ]),
    ...plan.prices.map((p) => ({
      // The currency in the code when it is not the plan's: "pass_90/az-104/usd".
      code: [plan.code, p.certification.code, ...(p.currency.toLowerCase() === plan.currency.toLowerCase() ? [] : [p.currency.toLowerCase()])].join("/"),
      lookupKey: `${plan.code}.${p.certification.code}.${p.amountCents}${p.currency.toLowerCase()}`,
      productName: `${productName(plan)} — ${p.certification.code.toUpperCase()}`,
      amountCents: p.amountCents,
      currency: p.currency,
      taxBehavior: plan.taxBehavior,
      interval: plan.interval,
      metadata: { planCode: plan.code, certificationCode: p.certification.code },
      current: p.stripePriceId,
      save: (id: string) => db.planPrice.update({ where: { id: p.id }, data: { stripePriceId: id } }),
    })),
  ]);
  const lines: SyncLine[] = [];
  // One price after the other: the report keeps the order, and Stripe is not flooded.
  for (const want of wanted) lines.push(await syncOne(stripe, want, dryRun)); // NOSONAR: sequential on purpose
  return lines;
}
