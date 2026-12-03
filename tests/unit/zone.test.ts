import { describe, expect, it, vi } from "vitest";
import { countryOf, currencyForCountry, EURO_COUNTRIES, geoDatabaseReady, isCurrency, visitorCurrency } from "@/lib/billing/zone";
import { chargedCurrency, planAmount, planSellsIn, resolvePrice } from "@/lib/billing/prices";

describe("visitor's currency", () => {
  it("is the euro in the euro area and where the euro is used, US dollars elsewhere or when unknown", () => {
    for (const c of ["FR", "de", "BG", "HR", "MC", "RE", "ME"]) expect(currencyForCountry(c)).toBe("eur");
    for (const c of ["US", "GB", "CH", "CA", "JP", "PL", "SE", "DK"]) expect(currencyForCountry(c)).toBe("usd");
    expect(currencyForCountry(null)).toBe("usd");
    expect(currencyForCountry("")).toBe("usd");
    expect(EURO_COUNTRIES.size).toBe(37);
    expect(isCurrency("EUR")).toBe(true);
    expect(isCurrency("gbp")).toBe(false);
  });

  it("finds the country of an address in the DB-IP database", () => {
    expect(countryOf("82.64.1.1")).toBe("FR");
    expect(countryOf("8.8.8.8")).toBe("US");
    expect(countryOf("2a01:e0a::1")).toBe("FR");
    // Private, malformed or unknown: no country.
    expect(countryOf("127.0.0.1")).toBeNull();
    expect(countryOf("not-an-ip")).toBeNull();
    expect(countryOf("unknown")).toBeNull();
    expect(countryOf("")).toBeNull();
  });

  it("reads the address of the request (X-Real-IP set by Caddy)", () => {
    expect(visitorCurrency(new Headers({ "x-real-ip": "82.64.1.1" }))).toBe("eur");
    expect(visitorCurrency(new Headers({ "x-real-ip": "8.8.8.8" }))).toBe("usd");
    expect(visitorCurrency(new Headers())).toBe("usd");
  });
});

describe("price in a currency", () => {
  const plan = { amountCents: 1900, currency: "eur", stripePriceId: "price_eur", usdAmountCents: 2100, usdStripePriceId: "price_usd" };
  const euroOnly = { ...plan, usdAmountCents: null, usdStripePriceId: null };

  it("is the plan's price in that currency, its own currency when it has no price in dollars", () => {
    expect(planSellsIn(plan, "usd")).toBe(true);
    expect(planSellsIn(euroOnly, "usd")).toBe(false);
    expect(chargedCurrency(euroOnly, "usd")).toBe("eur");
    expect(resolvePrice(plan, null, "eur")).toEqual({ amountCents: 1900, currency: "eur", stripePriceId: "price_eur", custom: false });
    expect(resolvePrice(plan, null, "usd")).toEqual({ amountCents: 2100, currency: "usd", stripePriceId: "price_usd", custom: false });
    expect(resolvePrice(euroOnly, null, "usd")).toEqual({ amountCents: 1900, currency: "eur", stripePriceId: "price_eur", custom: false });
    expect(planAmount({ ...plan, currency: "EUR" }, "eur")).toEqual({ amountCents: 1900, currency: "eur", stripePriceId: "price_eur" });
  });

  it("is a certification's own price in the currency charged, when it has one", () => {
    const own = [{ amountCents: 900, currency: "eur", stripePriceId: "price_own_eur" }];
    expect(resolvePrice(plan, own, "eur")).toEqual({ amountCents: 900, currency: "eur", stripePriceId: "price_own_eur", custom: true });
    // No own price in dollars: the plan's.
    expect(resolvePrice(plan, own, "usd")).toMatchObject({ amountCents: 2100, currency: "usd", custom: false });
    const both = [...own, { amountCents: 1000, currency: "USD", stripePriceId: null }];
    expect(resolvePrice(plan, both, "usd")).toEqual({ amountCents: 1000, currency: "usd", stripePriceId: null, custom: true });
    expect(resolvePrice(plan, own[0], "eur")).toMatchObject({ amountCents: 900, custom: true });
  });
});

describe("country database", () => {
  it("is read from the package, and reported missing (dollars for everyone) when it cannot be read", async () => {
    expect(geoDatabaseReady()).toBe(true);
    vi.resetModules();
    vi.stubEnv("GEOIP_DB_PATH", "/nonexistent/dbip-country.mmdb");
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const zone = await import("@/lib/billing/zone");
      expect(zone.geoDatabaseReady()).toBe(false);
      expect(zone.countryOf("82.64.1.1")).toBeNull();
      expect(zone.visitorCurrency(new Headers({ "x-real-ip": "82.64.1.1" }))).toBe("usd");
      // Logged once, not at every request.
      expect(error).toHaveBeenCalledTimes(1);
      // Read again after GEOIP_RETRY_MS, once the file can be read: no restart needed.
      vi.useFakeTimers();
      vi.stubEnv("GEOIP_DB_PATH", "");
      expect(zone.geoDatabaseReady()).toBe(false);
      vi.advanceTimersByTime(zone.GEOIP_RETRY_MS);
      expect(zone.geoDatabaseReady()).toBe(true);
      expect(zone.countryOf("82.64.1.1")).toBe("FR");
      expect(error).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
      error.mockRestore();
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});
