/**
 * Terms of sale (CGV, offers lot C): their version, the waiver of the right
 * of withdrawal ticked at purchase, the seller and VAT mentions of invoices,
 * and the guard that keeps live payment closed while the terms are not
 * final.
 */
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const MESSAGES = { en, fr } as const;

/** The version of the terms shown on /terms, stored with each payment. Change it with the text. */
export const TERMS_VERSION = "2026-12-03";

/** The seller, on invoices (as on /legal). */
export const SELLER = "Square-soft, SARL, SIREN 818 556 938, 4 rue Saint-Michel, 78430 Louveciennes, France";

/**
 * VAT franchise (franchise en base, art. 293 B du CGI): no VAT is charged,
 * and prices and invoices carry the mention below. To change once the
 * franchise thresholds are passed, with the accountant.
 */
export const VAT_EXEMPT = true;
export const VAT_MENTION = "TVA non applicable, art. 293 B du CGI";

/** The VAT mention in English, followed by the French one the law asks for. */
export const VAT_MENTION_EN = `VAT not applicable, article 293 B of the French General Tax Code (${VAT_MENTION})`;

/** The footer of Stripe invoices: the seller, and the VAT mention under the franchise. */
export const INVOICE_FOOTER = VAT_EXEMPT ? `${SELLER}. ${VAT_MENTION}.` : `${SELLER}.`;

/** The footer of a customer's invoices, in their language: the French mention stays on English invoices. */
export function invoiceFooter(locale: string): string {
  if (!VAT_EXEMPT || localeOf(locale) === "fr") return INVOICE_FOOTER;
  return `${SELLER}. ${VAT_MENTION_EN}.`;
}

/** The offer message that follows a price: the VAT mention under the franchise, else incl. or excl. VAT. */
export function taxLabelKey(taxBehavior: string): "vatExempt" | "taxIncluded" | "taxExcluded" {
  if (VAT_EXEMPT) return "vatExempt";
  return taxBehavior === "inclusive" ? "taxIncluded" : "taxExcluded";
}

/** The passages between square brackets of a text, brackets included. */
function bracketed(text: string): string[] {
  const found: string[] = [];
  let open = text.indexOf("[");
  while (open !== -1) {
    const close = text.indexOf("]", open + 1);
    if (close === -1) break;
    found.push(text.slice(open, close + 1));
    open = text.indexOf("[", close + 1);
  }
  return found;
}

const localeOf = (locale: string): Locale => (isLocale(locale) ? locale : defaultLocale);

/** The exact text of the waiver box, in a locale: what the buyer ticks is what is stored. */
export function waiverText(locale: string): string {
  return MESSAGES[localeOf(locale)].billing.waiver;
}

/** Every string of a messages subtree, with its path. */
function strings(value: unknown, path: string): { path: string; text: string }[] {
  if (typeof value === "string") return [{ path, text: value }];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}.${i}`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => strings(v, `${path}.${k}`));
  return [];
}

/**
 * Passages of the terms still to be written: text between square brackets
 * Empty now that the terms are final (consumer mediator: CM2C).
 * Any `[…]` left in `terms` or `billing.waiver` (either language) blocks live
 * sales (liveSalesBlocked): write square brackets there only for a placeholder.
 */
export function termsPlaceholders(messages: Record<string, { terms?: unknown; billing?: { waiver?: unknown } }> = MESSAGES): string[] {
  return Object.entries(messages).flatMap(([locale, m]) =>
    [...strings(m.terms, `${locale}.terms`), ...strings(m.billing?.waiver, `${locale}.billing.waiver`)].flatMap(({ path, text }) =>
      bracketed(text).map((passage) => `${path}: ${passage}`),
    ),
  );
}

/** Read once: the messages are part of the build. */
const PLACEHOLDERS = termsPlaceholders();

/** A live Stripe key: real cards are charged. */
export function isLiveKey(key = process.env.STRIPE_SECRET_KEY ?? ""): boolean {
  return /^(sk|rk)_live_/.test(key.trim());
}

/**
 * Real payment stays closed while the terms have passages to write: with a
 * live key, nothing can be bought, whatever the switch says. Test keys are
 * not concerned (nothing real is sold).
 */
export function liveSalesBlocked(key = process.env.STRIPE_SECRET_KEY ?? "", placeholders = PLACEHOLDERS): boolean {
  return isLiveKey(key) && placeholders.length > 0;
}
