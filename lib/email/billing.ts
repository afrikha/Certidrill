/**
 * Billing e-mails (offers lot B): purchase confirmation, reminder 7 days
 * before a Pass ends, and expiry notice. Same layout as the sign-in e-mails.
 */
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { render, translator, type EmailMessage } from "@/lib/auth/email";

/** Dates in e-mails, as on the site (i18n/request.ts). */
const TIME_ZONE = "Europe/Paris";

function formatters(locale: string) {
  const l = isLocale(locale) ? locale : defaultLocale;
  return {
    date: (d: Date) => new Intl.DateTimeFormat(l, { dateStyle: "long", timeZone: TIME_ZONE }).format(d),
    dateTime: (d: Date) => new Intl.DateTimeFormat(l, { dateStyle: "long", timeStyle: "short", timeZone: TIME_ZONE }).format(d),
    money: (cents: number, currency: string) => new Intl.NumberFormat(l, { style: "currency", currency: currency.toUpperCase() }).format(cents / 100),
  };
}

const label = (code: string) => code.toUpperCase();
/** certification.format for the ICU messages: a performance-based exam is a practice series, not a mock exam. */
const formatValue = (format: string | undefined) => (format === "performance" ? "performance" : "other");

/** The version of the terms as a date (YYYY-MM-DD), or as stored when it is not one: never an error. */
function termsVersionLabel(version: string, date: (d: Date) => string): string {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(version) ? new Date(`${version}T12:00:00Z`) : null;
  return d && !Number.isNaN(d.getTime()) ? date(d) : version;
}

/** The waiver ticked at purchase (lib/billing/terms.ts), restated in the confirmation: the durable record the buyer keeps. */
export interface WaiverRecord {
  acceptedAt: Date;
  text: string;
  termsVersion: string;
  termsUrl: string;
}

export function purchaseMessage(p: { locale: string; certification: string; format?: string; expiresAt: Date; amountCents: number; currency: string; url: string; waiver?: WaiverRecord | null }): EmailMessage {
  const t = translator(p.locale);
  const f = formatters(p.locale);
  const values = { certification: label(p.certification), date: f.date(p.expiresAt), format: formatValue(p.format) };
  const waiver = p.waiver
    ? [
        t("purchaseWaiver", { date: f.dateTime(p.waiver.acceptedAt), version: termsVersionLabel(p.waiver.termsVersion, f.date), text: p.waiver.text }),
        t("purchaseTerms", { url: p.waiver.termsUrl }),
      ]
    : [];
  return render({
    locale: p.locale,
    subject: t("purchaseSubject", values),
    preheader: t("purchasePreheader", values),
    intro: t("purchaseIntro", values),
    button: { label: t("purchaseButton"), url: p.url },
    notes: [t("purchaseAmount", { amount: f.money(p.amountCents, p.currency) }), ...waiver, t("purchaseNote"), t("billingWhy")],
    fallback: t("fallback"),
  });
}

/** The confirmation of a monthly subscription: active now, renewed on `renewsAt` until cancelled from the account. */
export function subscriptionMessage(p: { locale: string; certification: string; format?: string; renewsAt: Date; amountCents: number; currency: string; url: string; waiver?: WaiverRecord | null }): EmailMessage {
  const t = translator(p.locale);
  const f = formatters(p.locale);
  const values = { certification: label(p.certification), date: f.date(p.renewsAt), format: formatValue(p.format) };
  const waiver = p.waiver
    ? [
        t("purchaseWaiver", { date: f.dateTime(p.waiver.acceptedAt), version: termsVersionLabel(p.waiver.termsVersion, f.date), text: p.waiver.text }),
        t("purchaseTerms", { url: p.waiver.termsUrl }),
      ]
    : [];
  return render({
    locale: p.locale,
    subject: t("subscriptionSubject", values),
    preheader: t("subscriptionPreheader", values),
    intro: t("subscriptionIntro", values),
    button: { label: t("purchaseButton"), url: p.url },
    notes: [t("subscriptionAmount", { amount: f.money(p.amountCents, p.currency) }), t("subscriptionCancel"), ...waiver, t("purchaseNote"), t("subscriptionWhy")],
    fallback: t("fallback"),
  });
}

export function reminderMessage(p: { locale: string; certification: string; format?: string; expiresAt: Date; days: number; url: string }): EmailMessage {
  const t = translator(p.locale);
  const values = { certification: label(p.certification), date: formatters(p.locale).date(p.expiresAt), days: p.days, format: formatValue(p.format) };
  return render({
    locale: p.locale,
    subject: t("reminderSubject", values),
    preheader: t("reminderIntro", values),
    intro: t("reminderIntro", values),
    button: { label: t("reminderButton"), url: p.url },
    notes: [t("billingWhy")],
    fallback: t("fallback"),
  });
}

export function expiredMessage(p: { locale: string; certification: string; expiresAt: Date; url: string }): EmailMessage {
  const t = translator(p.locale);
  const values = { certification: label(p.certification), date: formatters(p.locale).date(p.expiresAt) };
  return render({
    locale: p.locale,
    subject: t("expiredSubject", values),
    preheader: t("expiredIntro", values),
    intro: t("expiredIntro", values),
    button: { label: t("expiredButton"), url: p.url },
    notes: [t("billingWhy")],
    fallback: t("fallback"),
  });
}
