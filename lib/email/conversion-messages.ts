/**
 * The advice and offers e-mails (lib/conversion): texts validated by the owner
 * on 2026-12-18, built from what the database says when they are sent. The
 * price follows the offer sold online (monthly subscription, or Pass), in the
 * currency of the user's payments or prices seen, else in both. Domains,
 * scores, objectives and chapter titles only: never the text of a question.
 */
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { render, translator, type EmailMessage, type Layout } from "@/lib/auth/email";
import type { DomainScore } from "@/lib/exam-dates/report";
import type { PassingScore } from "@/lib/certification-data";
import { percentOf } from "./exam-prep-messages";

type T = ReturnType<typeof translator>;

/** The price of the offer sold online: one amount when the currency is known, else euros then dollars. */
export interface OfferPrice {
  period: "month" | "days";
  days: number | null;
  amounts: { cents: number; currency: string }[];
}

/** What every e-mail of the series carries. */
export interface ConversionContext {
  locale: string;
  /** The certification's code and title. */
  certification: string;
  title: string;
  unsubscribeUrl: string;
  /** The main link, counted (lib/conversion countClick). */
  url: string;
}

const lang = (locale: string) => (isLocale(locale) ? locale : defaultLocale);
const label = (code: string) => code.toUpperCase();

function money(locale: string, cents: number, currency: string): string {
  return new Intl.NumberFormat(lang(locale), { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}

/** "19,00 € par mois", in the first currency. */
function priceText(t: T, locale: string, p: OfferPrice): string {
  const first = p.amounts[0]!;
  return t("convPrice", { period: p.period, days: p.days ?? 0, price: money(locale, first.cents, first.currency) });
}

/** The other currency, when the user's is not known: under the button. */
function otherCurrency(t: T, locale: string, p: OfferPrice): string[] {
  const other = p.amounts[1];
  return other ? [t("convOtherCurrency", { period: p.period, days: p.days ?? 0, price: money(locale, other.cents, other.currency) })] : [];
}

/** The footer: why this e-mail (no objection, or the consent of R1 to R4) and the unsubscribe link. */
function frame(t: T, c: Pick<ConversionContext, "unsubscribeUrl">, consent = false): Pick<Layout, "why" | "unsubscribe" | "fallback"> {
  return { why: t(consent ? "convWhyConsent" : "convWhy"), unsubscribe: { label: t("convUnsubscribe"), url: c.unsubscribeUrl }, fallback: t("examPrepFallback") };
}

/** "40 à 60" or "50". */
const questionCount = (t: T, min: number, max: number) => (min === max ? String(min) : t("convRange", { min, max }));

/** R0, without a certification: the account was made from another page than a certification's. */
export function activationAnyMessage(c: Pick<ConversionContext, "locale" | "unsubscribeUrl" | "url">): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convR0AnySubject");
  const intro = t("convR0AnyIntro");
  return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, paragraphs: [t("convR0AnyFormat")], button: { label: t("convR0AnyButton"), url: c.url }, notes: [], ...frame(t, c) });
}

/** R0: no mock exam started two days after sign-up. */
export function activationMessage(c: ConversionContext, format: { minQuestions: number; maxQuestions: number; durationMin: number }): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convR0Subject", { certification: label(c.certification) });
  const intro = t("convR0Intro", { title: c.title });
  const paragraphs = [t("convR0Format", { questions: questionCount(t, format.minQuestions, format.maxQuestions), minutes: format.durationMin })];
  return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, paragraphs, button: { label: t("convR0Button"), url: c.url }, notes: [], ...frame(t, c) });
}

export interface FirstMock {
  scaledScore: number;
  maxScore: number;
  /** Weakest first. */
  domains: DomainScore[];
  /** Questions answered right, whose correction stays locked at the free level. */
  locked: number;
}

/** R1, the day after the first mock exam: the score by domain, the two weakest, what the full access unlocks. */
export function reportMessage(c: ConversionContext, mock: FirstMock, bank: number, price: OfferPrice): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convR1Subject", { certification: label(c.certification), score: mock.scaledScore, max: mock.maxScore });
  const intro = t("convR1Intro", { title: c.title });
  const [first, second] = mock.domains;
  const paragraphs = [
    ...(first ? [second ? t("convR1Weakest", { first: first.title, second: second.title }) : t("convR1WeakestOne", { first: first.title })] : []),
    t("convR1Locked", { locked: mock.locked, bank }),
  ];
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    details: mock.domains.map((d) => ({ label: d.title, value: t("examNotBookedPercent", { value: percentOf(d.score, mock.maxScore) }) })),
    paragraphs,
    button: { label: t("convR1Button", { price: priceText(t, c.locale, price) }), url: c.url },
    notes: otherCurrency(t, c.locale, price),
    ...frame(t, c, true),
  });
}

/** R2: the weakest domain, its official objectives, and the chapters that cover what was missed in it. */
export function planMessage(
  c: ConversionContext,
  weakest: { domain: DomainScore; maxScore: number; objectives: string[]; chapters: { title: string; url: string }[] },
): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convR2Subject", { domain: weakest.domain.title });
  const intro = t("convR2Intro", { certification: label(c.certification), domain: weakest.domain.title, percent: t("examNotBookedPercent", { value: percentOf(weakest.domain.score, weakest.maxScore) }) });
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    paragraphs: [...weakest.objectives.map((o) => `• ${o}`), t("convR2Full")],
    ...(weakest.chapters.length > 0 && { linksTitle: t("convR2Chapters"), links: weakest.chapters.map((ch) => ({ label: ch.title, url: ch.url })) }),
    button: { label: t("convOffer"), url: c.url },
    notes: [],
    ...frame(t, c, true),
  });
}

/** R3: what the full access holds for this certification, and its terms. */
export function contentsMessage(c: ConversionContext, contents: { bank: number; chapters: number }, price: OfferPrice): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convR3Subject", { certification: label(c.certification) });
  const intro = t("convR3Intro", { title: c.title });
  const items = [t("convR3Bank", { bank: contents.bank }), t("convR3Exams"), ...(contents.chapters > 0 ? [t("convR3Course", { chapters: contents.chapters })] : [])];
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    paragraphs: [...items.map((i) => `• ${i}`), t("convR3Terms", { period: price.period, price: priceText(t, c.locale, price) }), ...otherCurrency(t, c.locale, price)],
    button: { label: t("convOffer"), url: c.url },
    notes: [],
    ...frame(t, c, true),
  });
}

/** R4, the last one: the mock exam's score, and the official passing score when the referential has it. */
export function lastMessage(c: ConversionContext, mock: { scaledScore: number; maxScore: number }, passing: { score: PassingScore; vendor: string } | null): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convR4Subject", { certification: label(c.certification) });
  const intro = t("convR4Intro", { title: c.title });
  const paragraphs = [
    t("convR4Score", { score: mock.scaledScore, max: mock.maxScore }),
    ...(passing ? [t("convR4Passing", { threshold: t("examNotBookedThreshold", { unit: passing.score.unit, value: passing.score.value }), vendor: passing.vendor })] : []),
    t("convR4Again"),
  ];
  return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, paragraphs, button: { label: t("convOffer"), url: c.url }, notes: [], ...frame(t, c, true) });
}

/** The day after the full access ended: the progress made, the exam date if any, and the offer. */
export function winbackMessage(c: ConversionContext, progress: { mocks: number; first: number; last: number; maxScore: number } | null, examDate: string | null, price: OfferPrice): EmailMessage {
  const t = translator(c.locale);
  const subject = t("convWinbackSubject", { certification: label(c.certification) });
  const intro = t("convWinbackIntro", { title: c.title });
  const paragraphs: string[] = [];
  if (progress && progress.mocks > 1) paragraphs.push(t("convWinbackProgress", { mocks: progress.mocks, first: progress.first, last: progress.last, max: progress.maxScore }));
  else if (progress) paragraphs.push(t("convR4Score", { score: progress.last, max: progress.maxScore }));
  if (examDate) paragraphs.push(t("convWinbackDate", { date: new Intl.DateTimeFormat(lang(c.locale), { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${examDate}T00:00:00Z`)) }));
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    paragraphs,
    button: { label: t("convWinbackButton", { period: price.period, days: price.days ?? 0, price: money(c.locale, price.amounts[0]!.cents, price.amounts[0]!.currency) }), url: c.url },
    notes: otherCurrency(t, c.locale, price),
    ...frame(t, c),
  });
}
