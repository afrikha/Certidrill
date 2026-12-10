/**
 * The e-mails of a quote request (/business, lib/business/quotes.ts): the
 * owner's notice, to QUOTE_NOTIFY_EMAIL (else ADMIN_NOTIFY_EMAIL), with every
 * field; the acknowledgement to the requester, in the language of the page,
 * with the choices of the form only: its address is not proven to be the
 * requester's, so it never repeats what was typed (name, company, message).
 * Both read the request when they are sent: a request deleted meanwhile
 * sends nothing.
 */
import type { EmailOutbox, PrismaClient } from "@prisma/client";
import { render, translator, type EmailMessage } from "@/lib/auth/email";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { adminNotifyAddress } from "./admin";

/** Dates in e-mails, as on the site (i18n/request.ts). */
const TIME_ZONE = "Europe/Paris";

/** The address that gets the quote requests: QUOTE_NOTIFY_EMAIL, else the owner's (ADMIN_NOTIFY_EMAIL); null without either. */
export function quoteNotifyAddress(env: NodeJS.ProcessEnv = process.env): string | null {
  return adminNotifyAddress(env.QUOTE_NOTIFY_EMAIL) ?? adminNotifyAddress(env.ADMIN_NOTIFY_EMAIL);
}

export interface QuoteSummary {
  name: string;
  email: string;
  company: string;
  country: string;
  employees: number;
  certifications: string[];
  allCertifications: boolean;
  durationMonths: number | null;
  message: string | null;
  locale: string;
  createdAt: Date;
}

/**
 * The fields of a request as lines of the summary box, in the language of the
 * e-mail. `full` (the owner's notice) adds what was typed: name, address,
 * company, language and message.
 */
function details(q: QuoteSummary, locale: string, full: boolean) {
  const t = translator(locale);
  const l = isLocale(locale) ? locale : defaultLocale;
  const country = new Intl.DisplayNames([l], { type: "region" }).of(q.country) ?? q.country;
  const rows = [
    ...(full ? [{ label: t("detailName"), value: q.name }, { label: t("detailEmail"), value: q.email }, { label: t("detailCompany"), value: q.company }] : []),
    { label: t("detailCountry"), value: country },
    { label: t("detailEmployees"), value: String(q.employees) },
    { label: t("detailCertifications"), value: q.allCertifications ? t("quoteAllCertifications") : q.certifications.map((c) => c.toUpperCase()).join(", ") || "—" },
    { label: t("detailDuration"), value: q.durationMonths ? t("quoteMonths", { months: q.durationMonths }) : t("quoteOtherDuration") },
    ...(full ? [{ label: t("detailLanguage"), value: q.locale.toUpperCase() }] : []),
    ...(full && q.message ? [{ label: t("detailMessage"), value: q.message }] : []),
  ];
  return rows;
}

export function quoteNoticeMessage(p: { locale: string; quote: QuoteSummary; url: string }): EmailMessage {
  const t = translator(p.locale);
  const l = isLocale(p.locale) ? p.locale : defaultLocale;
  const values = { company: p.quote.company, date: new Intl.DateTimeFormat(l, { dateStyle: "long", timeStyle: "short", timeZone: TIME_ZONE }).format(p.quote.createdAt) };
  return render({
    locale: p.locale,
    subject: t("quoteNoticeSubject", values),
    preheader: t("quoteNoticeIntro", values),
    heading: t("quoteNoticeHeading"),
    intro: t("quoteNoticeIntro", values),
    details: details(p.quote, p.locale, true),
    button: { label: t("quoteNoticeButton"), url: p.url },
    notes: [],
    why: t("quoteNoticeWhy"),
    fallback: t("fallback"),
  });
}

export function quoteAckMessage(p: { quote: QuoteSummary; url: string }): EmailMessage {
  const { locale } = p.quote;
  const t = translator(locale);
  return render({
    locale,
    subject: t("quoteAckSubject"),
    preheader: t("quoteAckIntro"),
    heading: t("quoteAckHeading"),
    intro: t("quoteAckIntro"),
    details: details(p.quote, locale, false),
    button: { label: t("quoteAckButton"), url: p.url },
    notes: [t("quoteAckNote")],
    why: t("quoteAckWhy"),
    fallback: t("fallback"),
  });
}

/** The e-mail of a quote_notice or quote_ack row; null once the request is deleted (or no address gets the notices). */
export async function composeQuoteEmail(db: PrismaClient, row: EmailOutbox, link: (path: string) => string) {
  if (!row.quoteRequestId) return null;
  const quote = await db.quoteRequest.findUnique({ where: { id: row.quoteRequestId } });
  if (!quote) return null;
  if (row.kind === "quote_ack") {
    const url = link(`/${isLocale(quote.locale) ? quote.locale : defaultLocale}/business`);
    return { to: quote.email, kind: row.kind, message: quoteAckMessage({ quote, url }), link: url };
  }
  const to = quoteNotifyAddress();
  if (!to) return null;
  const owner = await db.user.findUnique({ where: { email: to.toLowerCase() }, select: { locale: true } });
  const url = link(`/admin/quotes?status=new#quote-${quote.id}`);
  return { to, kind: row.kind, message: quoteNoticeMessage({ locale: owner?.locale ?? "fr", quote, url }), link: url };
}
