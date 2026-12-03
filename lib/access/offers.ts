/**
 * Offers on sale, from the plan table and the offer switches: a disabled offer
 * is not shown (specs des offres §8). The monthly subscription to a
 * certification, and the Pass, are on sale while their plan is active; "Tout accès", "Équipes" and packs open with their switch.
 */
import type { BillingInterval, PlanKind, PrismaClient, TaxBehavior } from "@prisma/client";
import { chargedCurrency, planAmount } from "@/lib/billing/prices";
import type { Currency } from "@/lib/billing/zone";
import { readSwitches } from "@/lib/settings";

export interface Offer {
  code: string;
  kind: PlanKind;
  amountCents: number;
  currency: string;
  taxBehavior: TaxBehavior;
  interval: BillingInterval;
  durationDays: number | null;
  minSeats: number | null;
}

const ORDER: Record<PlanKind, number> = { monthly: 0, pass: 1, subscription: 2, team: 3, pack: 4, free: 5 };

/** The offers on sale, each priced in `currency` when it is sold in it, in its own currency otherwise (lib/billing/prices.ts). */
export async function getOffers(db: PrismaClient, currency: Currency = "eur"): Promise<Offer[]> {
  const [plans, switches] = await Promise.all([db.plan.findMany({ where: { active: true, kind: { not: "free" } } }), readSwitches(db)]);
  const open: Record<PlanKind, boolean> = { free: false, monthly: true, pass: true, subscription: switches.allAccess, team: switches.team, pack: switches.pack };
  return plans
    .filter((p) => open[p.kind])
    .sort((a, b) => ORDER[a.kind] - ORDER[b.kind] || a.amountCents - b.amountCents)
    .map((plan) => {
      const { amountCents, currency: charged } = planAmount(plan, chargedCurrency(plan, currency));
      const { code, kind, taxBehavior, interval, durationDays, minSeats } = plan;
      return { code, kind, amountCents, currency: charged, taxBehavior, interval, durationDays, minSeats };
    });
}

/**
 * The offer bought online on /pricing and /offer: the monthly subscription to
 * one certification, else the Pass while its plan is still active.
 */
export function onlineOffer(offers: readonly Offer[]): Offer | undefined {
  return offers.find((o) => o.kind === "monthly") ?? offers.find((o) => o.kind === "pass");
}
