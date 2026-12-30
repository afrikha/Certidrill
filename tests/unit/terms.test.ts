import { describe, expect, it } from "vitest";
import { defaultLocale } from "@/lib/i18n/config";
import { INVOICE_FOOTER, invoiceFooter, isLiveKey, SELLER, liveSalesBlocked, termsPlaceholders, VAT_MENTION, waiverText } from "@/lib/billing/terms";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

/** Every string of a message tree. */
const strings = (node: unknown): string[] =>
  typeof node === "string" ? [node] : Array.isArray(node) ? node.flatMap(strings) : node && typeof node === "object" ? Object.values(node).flatMap(strings) : [];

describe("terms of sale", () => {
  it("names the seller on /legal, /privacy and /terms as on invoices", () => {
    const siren = /SIREN (\d{3} \d{3} \d{3})/.exec(SELLER)![1]!;
    const address = SELLER.slice(SELLER.indexOf(siren) + siren.length + 2);
    for (const messages of [fr, en]) {
      const mentions = strings(messages).filter((s) => s.includes("SIREN"));
      expect(mentions.length).toBeGreaterThanOrEqual(3);
      for (const mention of mentions) {
        expect(mention).toContain(siren);
        expect(mention).toContain(address);
        expect(mention).not.toMatch(/capital/i);
      }
    }
  });

  it("finds the passages still between brackets, in both languages", () => {
    // The terms are final (consumer mediator named): nothing keeps live payment closed.
    expect(termsPlaceholders()).toEqual([]);
    expect(fr.terms.sections.mediation.body.join(" ")).toContain("CM2C");
    expect(en.terms.sections.mediation.body.join(" ")).toContain("CM2C");
    expect(termsPlaceholders({ fr: { terms: { a: ["Final text."] }, billing: { waiver: "I agree." } } })).toEqual([]);
    expect(termsPlaceholders({ fr: { terms: { a: ["Mediator: [to choose]."] } }, en: { billing: { waiver: "[waiver]" } } })).toEqual(["fr.terms.a.0: [to choose]", "en.billing.waiver: [waiver]"]);
  });

  it("closes live payment only, while a placeholder remains", () => {
    expect(isLiveKey("sk_live_abc")).toBe(true);
    expect(isLiveKey(" rk_live_abc ")).toBe(true);
    expect(isLiveKey("sk_test_abc")).toBe(false);
    expect(isLiveKey("")).toBe(false);
    expect(liveSalesBlocked("sk_live_abc", ["fr.terms: [x]"])).toBe(true);
    expect(liveSalesBlocked("sk_live_abc", [])).toBe(false);
    expect(liveSalesBlocked("sk_test_abc", ["fr.terms: [x]"])).toBe(false);
  });

  it("has the same sections in both languages, and the VAT mention on invoices", () => {
    expect(Object.keys(en.terms.sections)).toEqual(Object.keys(fr.terms.sections));
    for (const [key, section] of Object.entries(fr.terms.sections)) {
      expect(section.body.length, key).toBe(en.terms.sections[key as keyof typeof en.terms.sections].body.length);
    }
    expect(INVOICE_FOOTER).toContain("Square-soft");
    expect(INVOICE_FOOTER).toContain(VAT_MENTION);
    expect(fr.offer.vatExempt).toBe(VAT_MENTION);
    // In the customer's language; the French mention stays on English invoices.
    expect(invoiceFooter("fr")).toBe(INVOICE_FOOTER);
    expect(invoiceFooter("en")).toContain("VAT not applicable, article 293 B of the French General Tax Code");
    expect(invoiceFooter("en")).toContain(VAT_MENTION);
    expect(invoiceFooter("de")).toBe(invoiceFooter("en"));
  });

  it("stores the waiver text of the page's language, the default one otherwise", () => {
    expect(waiverText("en")).toBe(en.billing.waiver);
    expect(waiverText("fr")).toBe(fr.billing.waiver);
    expect(waiverText("de")).toBe(waiverText(defaultLocale));
    expect(fr.billing.waiver).toContain("rétractation");
  });
});

describe("vendors in the legal texts", () => {
  it("names every vendor on sale in the legal notice and the terms, in both languages", () => {
    for (const messages of [en, fr]) {
      for (const text of [messages.legal.sections.ip.body.join(" "), messages.terms.sections.service.body.join(" ")]) {
        for (const vendor of ["Microsoft", "AWS", "Linux Foundation", "CNCF", "Google", "Cisco", "HashiCorp", "Scrum.org", "GitHub", "Snowflake", "ISACA", "PMI"]) expect(text).toContain(vendor);
      }
    }
  });
});

describe("terms version", () => {
  it("is a date, shown as one in the purchase e-mail; any other value is shown as stored", async () => {
    const { TERMS_VERSION } = await import("@/lib/billing/terms");
    const { purchaseMessage } = await import("@/lib/email/billing");
    expect(TERMS_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const mail = (termsVersion: string) =>
      purchaseMessage({ locale: "fr", certification: "az-104", expiresAt: new Date("2027-02-11T10:00:00Z"), amountCents: 1900, currency: "eur", url: "https://x.test/account/billing", waiver: { acceptedAt: new Date("2026-11-13T10:00:00Z"), text: "J'accepte.", termsVersion, termsUrl: "https://x.test/terms" } }).text;
    expect(mail("2026-11-19")).toContain("version du 19 novembre 2026");
    expect(mail("v2")).toContain("version du v2");
  });
});
