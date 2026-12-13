/**
 * The e-mails planned by an exam date (spec « date d'examen » B1, B6, C): built
 * from the data read when they are sent (lib/exam-dates/report.ts), in the
 * language of the interface when the date was given. Short, one main button,
 * the reason for the e-mail and a one-click unsubscribe link under the card.
 * Domains, scores and chapter titles only: never the text of a question.
 */
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { render, translator, type EmailMessage, type Layout } from "@/lib/auth/email";
import type { DomainScore } from "@/lib/exam-dates/report";
import type { PassingScore } from "@/lib/certification-data";

type T = ReturnType<typeof translator>;

/** What every e-mail of the series carries. */
export interface SeriesContext {
  locale: string;
  certification: string;
  /** The exam day, YYYY-MM-DD. */
  examDate: string;
  daysLeft: number;
  unsubscribeUrl: string;
  /** The offer line, for a user without full access to the certification; null otherwise. */
  offer: { amountCents: number; currency: string; period: "month" | "days"; days: number | null; url: string } | null;
}

export interface WeakestDomain {
  domain: DomainScore;
  chapters: { title: string; url: string; quizUrl: string | null }[];
}

export interface MockSummary {
  scaledScore: number;
  maxScore: number;
  passScore: number;
  domains: DomainScore[];
  correctionUrl: string;
}

const lang = (locale: string) => (isLocale(locale) ? locale : defaultLocale);
const label = (code: string) => code.toUpperCase();

/** An exam day in words; formatted in UTC so that no time zone moves it. */
function formatDay(locale: string, day: string): string {
  return new Intl.DateTimeFormat(lang(locale), { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
}

function money(locale: string, cents: number, currency: string): string {
  return new Intl.NumberFormat(lang(locale), { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}

/** The official weight of a domain (stored as a share, 0.2 = 20 %). */
function weight(t: T, d: DomainScore): string {
  const min = Math.round(d.weightMin * 100);
  const max = Math.round(d.weightMax * 100);
  return t("examPrepWeight", { same: min === max ? "yes" : "no", min, max });
}

/** What the footer and the offer line need. */
type FrameContext = Pick<SeriesContext, "locale" | "certification" | "unsubscribeUrl" | "offer">;

/** The footer, the offer line and the reason for the e-mail, the same for the whole series. */
function frame(t: T, c: FrameContext, why: "examPrepWhy" | "examNotBookedWhy" = "examPrepWhy"): Pick<Layout, "why" | "unsubscribe" | "aside" | "fallback"> {
  const certification = label(c.certification);
  return {
    why: t(why, { certification }),
    unsubscribe: { label: t("examPrepUnsubscribe"), url: c.unsubscribeUrl },
    aside: c.offer
      ? {
          text: t("examPrepOffer", { certification, price: money(c.locale, c.offer.amountCents, c.offer.currency), period: c.offer.period, days: c.offer.days ?? 0 }),
          link: { label: t("examPrepOfferLink"), url: c.offer.url },
        }
      : undefined,
    fallback: t("examPrepFallback"),
  };
}

function weakestLinks(w: WeakestDomain) {
  return w.chapters.map((ch) => ({ label: ch.title, url: ch.url }));
}

/** E-mail 1: the score of each domain, weakest first, with its weight; condensed, the weakest domain too. */
export function breakdownMessage(c: SeriesContext, mock: MockSummary | null, condensed: WeakestDomain | null, startUrl: string): EmailMessage {
  const t = translator(c.locale);
  const certification = label(c.certification);
  const date = formatDay(c.locale, c.examDate);
  if (!mock) {
    const subject = t("examPrep1NoMockSubject", { certification, date });
    const intro = t("examPrep1NoMockIntro", { date, days: c.daysLeft });
    return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, button: { label: t("examPrepStartMock"), url: startUrl }, notes: [], ...frame(t, c) });
  }
  const weak = mock.domains.filter((d) => d.score < mock.passScore).length;
  const subject = t("examPrep1Subject", { certification, weak });
  const intro = t("examPrep1Intro", { date, days: c.daysLeft, score: mock.scaledScore, max: mock.maxScore, pass: mock.passScore });
  // Condensed (exam in less than five days): the weakest domain and its chapters, before the button.
  const weakest = condensed && { domain: condensed.domain.title, score: condensed.domain.score, max: mock.maxScore };
  const withChapters = !!condensed && condensed.chapters.length > 0;
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    details: mock.domains.map((d) => ({
      label: `${d.title} · ${weight(t, d)}`,
      value: `${d.score} / ${mock.maxScore}` + (d.score < mock.passScore ? " · " + t("examPrepBelowPass") : ""),
    })),
    ...(weakest && withChapters && { linksTitle: t("examPrepWeakest", weakest), links: weakestLinks(condensed) }),
    button: { label: t("examPrep1Button"), url: mock.correctionUrl },
    notes: weakest && !withChapters ? [t("examPrepWeakestNoCourse", weakest)] : [],
    ...frame(t, c),
  });
}

/** E-mail 2: the weakest domain, its score and the three chapters to review first. */
export function weakestMessage(c: SeriesContext, mock: Pick<MockSummary, "maxScore" | "passScore" | "correctionUrl">, w: WeakestDomain): EmailMessage {
  const t = translator(c.locale);
  const certification = label(c.certification);
  const values = { domain: w.domain.title, score: w.domain.score, max: mock.maxScore, pass: mock.passScore };
  const subject = t("examPrep2Subject", { certification, domain: w.domain.title });
  const first = w.chapters[0];
  const intro = first ? t("examPrep2Intro", values) : t("examPrep2IntroNoCourse", values);
  let button = { label: t("examPrep2Correction"), url: mock.correctionUrl };
  if (first?.quizUrl) button = { label: t("examPrep2Quiz", { chapter: first.title }), url: first.quizUrl };
  else if (first) button = { label: t("examPrep2Chapter", { chapter: first.title }), url: first.url };
  return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, links: weakestLinks(w), button, notes: [], ...frame(t, c) });
}

/** E-mail 3: the date, a full mock exam in real conditions, and the weakest domain of the last mock exam. */
export function finalCheckMessage(c: SeriesContext, weakest: { domain: DomainScore; maxScore: number } | null, startUrl: string): EmailMessage {
  const t = translator(c.locale);
  const certification = label(c.certification);
  const subject = t("examPrep3Subject", { certification, days: c.daysLeft });
  const intro = t("examPrep3Intro", { certification, date: formatDay(c.locale, c.examDate) });
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    details: weakest ? [{ label: t("examPrep3Weakest"), value: `${weakest.domain.title} (${weakest.domain.score} / ${weakest.maxScore})` }] : [],
    button: { label: t("examPrepStartMock"), url: startUrl },
    notes: [t("examPrep3Note")],
    ...frame(t, c),
  });
}

/** The day after the exam (spec C): three answers, one click each. No offer line. */
export function followUpMessage(c: SeriesContext, answers: { passed: string; failed: string; notTaken: string }): EmailMessage {
  const t = translator(c.locale);
  const certification = label(c.certification);
  const subject = t("examFollowUpSubject", { certification });
  const intro = t("examFollowUpIntro", { certification, date: formatDay(c.locale, c.examDate) });
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    button: { label: t("examFollowUpPassed"), url: answers.passed },
    moreButtons: [
      { label: t("examFollowUpFailed"), url: answers.failed },
      { label: t("examFollowUpNotTaken"), url: answers.notTaken },
    ],
    notes: [],
    ...frame(t, { ...c, offer: null }),
    fallback: t("examFollowUpFallback"),
  });
}

/** What the "not booked yet" e-mails carry (spec B6): no exam date, the official facts of the referential instead. */
export interface NotBookedContext extends FrameContext {
  /** The passing score of the real exam (lib/certification-data), or null: then no comparison at all. */
  passingScore: PassingScore | null;
  /** The official booking page and who runs it (referential), or null. */
  booking: { url: string; provider: string | null } | null;
  /** The dashboard's exam date block, to give the date once booked. */
  dateUrl: string;
  startUrl: string;
}

/** A change in points with its sign (+12, −5). */
const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`.replace("-", "−"));

/** A score of the blueprint scale as a share of its maximum, in % (rounded). */
export const percentOf = (score: number, max: number) => (max > 0 ? Math.round((score / max) * 100) : 0);

/** The indication of spec B6, word for word: never a prediction, only where the referential has the threshold. */
function comparison(t: T, c: NotBookedContext, percent: number): string[] {
  const p = c.passingScore;
  if (!p) return [];
  const scale = t("examNotBookedScale", { unit: p.unit, max: p.max });
  const threshold = t("examNotBookedThreshold", { unit: p.unit, value: p.value });
  return [t("examNotBookedComparison", { score: percent, threshold, scale })];
}

const percent = (t: T, value: number) => t("examNotBookedPercent", { value });

const domainRows = (t: T, domains: readonly DomainScore[], max: number) => domains.map((d) => ({ label: `${d.title} · ${weight(t, d)}`, value: percent(t, percentOf(d.score, max)) }));

function bookingButton(t: T, c: NotBookedContext) {
  return c.booking && { label: c.booking.provider ? t("examNotBookedBookWith", { provider: c.booking.provider }) : t("examNotBookedBook"), url: c.booking.url };
}

/**
 * N1, two days after "not booked yet": the first mock exam domain by domain,
 * weakest first, compared to the official passing score when the referential
 * has it, then the official booking page and the link to give the date.
 */
export function notBookedFirstMessage(c: NotBookedContext, mock: { scaledScore: number; maxScore: number; domains: DomainScore[] } | null): EmailMessage {
  const t = translator(c.locale);
  const certification = label(c.certification);
  const dateButton = { label: t("examNotBookedSaveDate"), url: c.dateUrl };
  const book = bookingButton(t, c);
  if (!mock) {
    const subject = t("examNotBooked1NoMockSubject", { certification });
    const intro = t("examNotBooked1NoMockIntro", { certification });
    const more = [book, dateButton].filter((b) => !!b);
    return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, button: { label: t("examPrepStartMock"), url: c.startUrl }, moreButtons: more, notes: [], site: c.dateUrl, ...frame(t, c, "examNotBookedWhy") });
  }
  const subject = t("examNotBooked1Subject", { certification });
  const intro = t("examNotBooked1Intro", { certification });
  const weakest = mock.domains[0];
  return render({
    locale: c.locale,
    subject,
    preheader: intro,
    heading: subject,
    intro,
    details: domainRows(t, mock.domains, mock.maxScore),
    // Then, before the links (spec B6): the indication against the official passing score and the weakest domain.
    paragraphs: [
      ...comparison(t, c, percentOf(mock.scaledScore, mock.maxScore)),
      ...(weakest ? [t("examNotBookedWeakest", { domain: weakest.title, score: percentOf(weakest.score, mock.maxScore) })] : []),
    ],
    button: book ?? dateButton,
    moreButtons: book ? [dateButton] : [],
    site: c.dateUrl,
    notes: [],
    ...frame(t, c, "examNotBookedWhy"),
  });
}

/**
 * N2, fourteen days after N1: the last mock exam compared to the official
 * passing score, how far it moved since the first mock exam when there were
 * others, and the link to give the date.
 */
export function notBookedSecondMessage(c: NotBookedContext, mocks: { last: { scaledScore: number; maxScore: number }; first: { scaledScore: number; maxScore: number } | null } | null): EmailMessage {
  const t = translator(c.locale);
  const certification = label(c.certification);
  const dateButton = { label: t("examNotBookedSaveDate"), url: c.dateUrl };
  const subject = t("examNotBooked2Subject", { certification });
  if (!mocks) {
    const intro = t("examNotBooked2NoMockIntro", { certification });
    return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, button: { label: t("examPrepStartMock"), url: c.startUrl }, moreButtons: [dateButton], notes: [], ...frame(t, c, "examNotBookedWhy") });
  }
  const last = percentOf(mocks.last.scaledScore, mocks.last.maxScore);
  const intro = t("examNotBooked2Intro", { certification });
  const details = [{ label: t("examNotBookedLast"), value: percent(t, last) }];
  if (mocks.first) {
    const first = percentOf(mocks.first.scaledScore, mocks.first.maxScore);
    details.push({ label: t("examNotBookedFree"), value: percent(t, first) }, { label: t("examNotBookedChange"), value: t("examNotBookedPoints", { points: Math.abs(last - first), signed: signed(last - first) }) });
  }
  return render({ locale: c.locale, subject, preheader: intro, heading: subject, intro, details, paragraphs: comparison(t, c, last), button: dateButton, notes: [], ...frame(t, c, "examNotBookedWhy") });
}
