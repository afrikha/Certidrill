import { describe, expect, it } from "vitest";
import { onlineOffer, type Offer } from "@/lib/access/offers";

const offer = (code: string, kind: Offer["kind"]): Offer => ({ code, kind, amountCents: 1900, currency: "eur", taxBehavior: "inclusive", interval: kind === "monthly" ? "month" : "none", durationDays: kind === "pass" ? 90 : null, minSeats: null });

describe("the offer bought online", () => {
  it("is the monthly subscription, else the Pass while it is on sale, else none", () => {
    expect(onlineOffer([offer("pass_90", "pass"), offer("cert_monthly", "monthly")])?.code).toBe("cert_monthly");
    expect(onlineOffer([offer("all_access", "subscription"), offer("pass_90", "pass")])?.code).toBe("pass_90");
    expect(onlineOffer([offer("team", "team")])).toBeUndefined();
    expect(onlineOffer([])).toBeUndefined();
  });
});
