import "server-only";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { buyerCurrency } from "./checkout";
import { visitorCurrency, type Currency } from "./zone";

/**
 * The currency of the prices a page shows: the visitor's (euros in the euro
 * area, US dollars elsewhere), or that of the user's running subscriptions
 * (buyerCurrency). The checkout charges the same one.
 */
export async function pageCurrency(userId?: string | null): Promise<Currency> {
  return buyerCurrency(prisma, userId, visitorCurrency(await headers()));
}
