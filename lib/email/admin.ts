/**
 * E-mails to the site's owner, not to users (ADMIN_NOTIFY_EMAIL): a notice for
 * each new account, and for each payment event that matters (a purchase, a
 * subscription cancelled or ended, a refund, a dispute, a payment held).
 * Same layout as the other e-mails.
 */
import { z } from "zod";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { render, translator, type EmailMessage } from "@/lib/auth/email";

/** Dates in e-mails, as on the site (i18n/request.ts). */
const TIME_ZONE = "Europe/Paris";

/** The address that gets the owner's notices, or null when none is configured (or it is not an address). */
export function adminNotifyAddress(value = process.env.ADMIN_NOTIFY_EMAIL): string | null {
  const address = value?.trim();
  // The same check as the sign-up form (zod), without a backtracking regular expression of our own.
  return address && z.email().max(254).safeParse(address).success ? address : null;
}

export function signupNoticeMessage(p: { locale: string; email: string; userLocale: string; createdAt: Date; url: string }): EmailMessage {
  const t = translator(p.locale);
  const l = isLocale(p.locale) ? p.locale : defaultLocale;
  const values = {
    email: p.email,
    language: p.userLocale.toUpperCase(),
    date: new Intl.DateTimeFormat(l, { dateStyle: "long", timeStyle: "short", timeZone: TIME_ZONE }).format(p.createdAt),
  };
  return render({
    locale: p.locale,
    subject: t("signupNoticeSubject", values),
    preheader: t("signupNoticeIntro", values),
    heading: t("signupNoticeHeading"),
    intro: t("signupNoticeIntro", values),
    button: { label: t("signupNoticeButton"), url: p.url },
    notes: [],
    why: t("adminNoticeWhy"),
    fallback: t("fallback"),
  });
}

/** The payment events the owner hears of (lib/billing/webhook.ts). */
export const BILLING_NOTICES = ["purchase", "held", "cancel", "resume", "ended", "refund", "partial_refund", "dispute", "dispute_closed"] as const;
export type BillingNotice = (typeof BILLING_NOTICES)[number];

/** Notices that ask the owner to act in the list of payments to check (/admin/billing), or in Stripe. */
const TO_REVIEW: ReadonlySet<BillingNotice> = new Set(["held", "partial_refund", "dispute", "dispute_closed"]);
export const noticeToReview = (notice: BillingNotice) => TO_REVIEW.has(notice);

export function billingNoticeMessage(p: {
  locale: string;
  notice: BillingNotice;
  email: string;
  /** monthly: a subscription; anything else: a Pass. */
  kind: string;
  certifications: string[];
  /** What Stripe charged, all the payments together; none for the subscription notices. */
  amount?: { cents: number; currency: string } | null;
  /** End of the access (cancel, ended) or next renewal (resume). */
  date?: Date | null;
  /** Dispute closed: won or lost. */
  outcome?: string;
  url: string;
}): EmailMessage {
  const t = translator(p.locale);
  const l = isLocale(p.locale) ? p.locale : defaultLocale;
  const certifications = p.certifications.map((c) => c.toUpperCase()).join(", ");
  const kind = p.kind === "monthly" ? "monthly" : "pass";
  const values = { notice: p.notice, email: p.email, kind, certifications, count: p.certifications.length, outcome: p.outcome === "won" ? "won" : "lost" };
  const details = [
    { label: t("detailUser"), value: p.email },
    { label: t("detailOffer"), value: t("noticeOffer", { kind }) },
    { label: t("detailCertification"), value: certifications },
  ];
  if (p.amount) details.push({ label: t("detailAmount"), value: new Intl.NumberFormat(l, { style: "currency", currency: p.amount.currency.toUpperCase() }).format(p.amount.cents / 100) });
  if (p.date) {
    details.push({
      label: p.notice === "resume" ? t("detailRenews") : t("detailAccessEnds"),
      value: new Intl.DateTimeFormat(l, { dateStyle: "long", timeZone: TIME_ZONE }).format(p.date),
    });
  }
  return render({
    locale: p.locale,
    subject: t("billingNoticeSubject", values),
    preheader: t("billingNoticeIntro", values),
    heading: t("billingNoticeHeading", values),
    intro: t("billingNoticeIntro", values),
    details,
    button: { label: noticeToReview(p.notice) ? t("billingNoticeReview") : t("signupNoticeButton"), url: p.url },
    notes: [],
    why: t("adminNoticeWhy"),
    fallback: t("fallback"),
  });
}
