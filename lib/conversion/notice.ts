import { createTranslator } from "next-intl";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const MESSAGES = { en, fr } as const;
const localeOf = (locale: string): Locale => (isLocale(locale) ? locale : defaultLocale);

/**
 * The notice of the advice and offers e-mails as the sign-up form shows it,
 * in its language: kept with the account as the proof of the information given.
 */
export function signupNoticeText(locale: string): string {
  const l = localeOf(locale);
  const t = createTranslator({ locale: l, messages: MESSAGES[l], namespace: "signup" });
  return `${t("offersNotice")} ☐ ${t("offersOptOut")}`;
}

/** The box of the sign-up form that gives the consent to the offers e-mails (R1 to R4), as shown. */
export function signupConsentText(locale: string): string {
  const l = localeOf(locale);
  const t = createTranslator({ locale: l, messages: MESSAGES[l], namespace: "signup" });
  return `☐ ${t("offersConsent")}`;
}

/** The box of the account page and its help, as shown: the notice for an account that never had it. */
export function accountNoticeText(locale: string): string {
  const l = localeOf(locale);
  const t = createTranslator({ locale: l, messages: MESSAGES[l], namespace: "account" });
  return `${t("offersLabel")} — ${t("offersHelp")}`;
}
