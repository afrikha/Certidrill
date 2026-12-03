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

/** The waiver and the terms it refers to, for the legal box of the confirmation. */
function waiverRecord(t: ReturnType<typeof translator>, f: ReturnType<typeof formatters>, waiver: WaiverRecord | null | undefined) {
  if (!waiver) return [];
  return [
    { text: t("purchaseWaiver", { date: f.dateTime(waiver.acceptedAt), version: termsVersionLabel(waiver.termsVersion, f.date), text: waiver.text }) },
    { text: t("purchaseTerms"), link: waiver.termsUrl },
  ];
}

export function purchaseMessage(p: { locale: string; certification: string; format?: string; expiresAt: Date; amountCents: number; currency: string; url: string; waiver?: WaiverRecord | null }): EmailMessage {
  const t = translator(p.locale);
  const f = formatters(p.locale);
  const values = { certification: label(p.certification), date: f.date(p.expiresAt), format: formatValue(p.format) };
  return render({
    locale: p.locale,
    subject: t("purchaseSubject", values),
    preheader: t("purchasePreheader", values),
    heading: t("purchaseSubject", values),
    intro: t("purchaseIntro", values),
    details: [
      { label: t("detailCertification"), value: values.certification },
      { label: t("detailAccessUntil"), value: values.date },
      { label: t("detailPaid"), value: f.money(p.amountCents, p.currency) },
    ],
    button: { label: t("purchaseButton"), url: p.url },
    notes: [t("purchaseNote")],
    legal: waiverRecord(t, f, p.waiver),
    why: t("billingWhy"),
    fallback: t("fallback"),
  });
}

/** The confirmation of a monthly subscription: active now, renewed on `renewsAt` until cancelled from the account. */
export function subscriptionMessage(p: { locale: string; certification: string; format?: string; renewsAt: Date; amountCents: number; currency: string; url: string; waiver?: WaiverRecord | null }): EmailMessage {
  const t = translator(p.locale);
  const f = formatters(p.locale);
  const values = { certification: label(p.certification), date: f.date(p.renewsAt), format: formatValue(p.format) };
  return render({
    locale: p.locale,
    subject: t("subscriptionSubject", values),
    preheader: t("subscriptionPreheader", values),
    heading: t("subscriptionSubject", values),
    intro: t("subscriptionIntro", values),
    details: [
      { label: t("detailCertification"), value: values.certification },
      { label: t("detailFirstMonth"), value: f.money(p.amountCents, p.currency) },
      { label: t("detailRenews"), value: values.date },
    ],
    button: { label: t("purchaseButton"), url: p.url },
    notes: [t("subscriptionCancel"), t("purchaseNote")],
    legal: waiverRecord(t, f, p.waiver),
    why: t("subscriptionWhy"),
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
    heading: t("reminderSubject", values),
    intro: t("reminderIntro", values),
    details: [
      { label: t("detailCertification"), value: values.certification },
      { label: t("detailEnds"), value: values.date },
    ],
    button: { label: t("reminderButton"), url: p.url },
    notes: [],
    why: t("billingWhy"),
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
    heading: t("expiredSubject", values),
    intro: t("expiredIntro", values),
    button: { label: t("expiredButton"), url: p.url },
    notes: [],
    why: t("billingWhy"),
    fallback: t("fallback"),
  });
}
