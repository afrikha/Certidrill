/**
 * Advice and offers e-mails: the spacing rule, the counted links and the
 * texts validated by the owner, built from figures given (no database).
 */
import { describe, expect, it } from "vitest";
import { sendDay, waitUntil } from "@/lib/conversion";
import { destination, trackedPath } from "@/lib/email/conversion";
import { activationAnyMessage, activationMessage, contentsMessage, lastMessage, planMessage, reportMessage, winbackMessage, type ConversionContext, type OfferPrice } from "@/lib/email/conversion-messages";
import { accountNoticeText, signupConsentText, signupNoticeText } from "@/lib/conversion/notice";
import type { DomainScore } from "@/lib/exam-dates/report";

const base = "https://certidrill.test";
// 9:00 in Paris in winter is 8:00 UTC.
const at = (date: string, hourUtc = 8, minute = 0) => new Date(`${date}T${String(hourUtc).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00Z`);
const context = (over: Partial<ConversionContext> = {}): ConversionContext => ({
  locale: "en",
  certification: "az-104",
  title: "Microsoft Azure Administrator",
  unsubscribeUrl: `${base}/email/offers?t=abc`,
  url: `${base}/email/go?k=conv_r1&c=az-104`,
  ...over,
});
const both: OfferPrice = { period: "month", days: null, amounts: [{ cents: 1900, currency: "eur" }, { cents: 2100, currency: "usd" }] };
const dollars: OfferPrice = { period: "month", days: null, amounts: [{ cents: 2100, currency: "usd" }] };
const domains: DomainScore[] = [
  { code: "net", title: "Networking", score: 540, weightMin: 0.15, weightMax: 0.2 },
  { code: "id", title: "Identities", score: 680, weightMin: 0.2, weightMax: 0.25 },
];

describe("spacing", () => {
  it("sends at 9:00 Paris, summer time included", () => {
    expect(sendDay(at("2027-03-01", 22), 2).toISOString()).toBe("2027-03-03T08:00:00.000Z");
    expect(sendDay(at("2027-07-01", 12), 1).toISOString()).toBe("2027-07-02T07:00:00.000Z");
  });

  it("waits until three days after the day of the last e-mail, counted in days", () => {
    expect(waitUntil([], at("2027-03-02"))).toBeNull();
    // Sent at 9:02: the next may go at 9:00 three days later, not on a fourth day.
    const last = at("2027-03-01", 8, 2);
    expect(waitUntil([last], at("2027-03-03", 8))?.toISOString()).toBe("2027-03-04T08:00:00.000Z");
    expect(waitUntil([last], at("2027-03-04", 8))).toBeNull();
  });

  it("sends at most four in thirty days", () => {
    const sent = ["2027-03-01", "2027-03-04", "2027-03-07", "2027-03-10"].map((d) => at(d));
    expect(waitUntil(sent, at("2027-03-14"))?.toISOString()).toBe("2027-03-31T07:00:00.000Z");
    expect(waitUntil(sent, at("2027-03-31", 7))).toBeNull();
  });
});

describe("counted links", () => {
  it("count the kind and the certification only, and lead to the mock exam or the offer", () => {
    expect(trackedPath("conv_r1", "az-104")).toBe("/email/go?k=conv_r1&c=az-104");
    expect(trackedPath("conv_r0", null)).toBe("/email/go?k=conv_r0");
    expect(destination("conv_r0", "az-104")).toBe("/dashboard?certification=az-104#new-exam");
    expect(destination("conv_winback", "az-104")).toBe("/offer?certification=az-104");
    expect(destination("conv_r2", null)).toBe("/dashboard");
  });
});

describe("texts", () => {
  it("R0 gives the format of the exam, or asks to choose a certification", () => {
    const m = activationMessage(context(), { minQuestions: 40, maxQuestions: 60, durationMin: 100 });
    expect(m.subject).toBe("Your AZ-104 mock exam is waiting");
    expect(m.text).toContain("40 to 60 questions in 100 minutes");
    expect(m.text).toContain(`${base}/email/offers?t=abc`);
    expect(activationAnyMessage(context({ locale: "fr" })).html).toContain("Choisir ma certification");
    // R0 is sent unless objected; R1 to R4 with consent: each footer says which.
    expect(m.text).toContain("did not object to our reminders");
    expect(lastMessage(context(), { scaledScore: 650, maxScore: 1000 }, null).text).toContain("you agreed to receive our advice and offers");
  });

  it("R1 gives the score, the two weakest domains, the locked corrections and the price in both currencies when unknown", () => {
    const m = reportMessage(context(), { scaledScore: 610, maxScore: 1000, domains, locked: 12 }, 480, both);
    expect(m.subject).toBe("Your AZ-104 report: 610/1000");
    expect(m.text).toContain("Networking and Identities");
    expect(m.text).toContain("12 questions you got right stay locked");
    expect(m.text).toContain("a bank of 480 questions");
    expect(m.html).toContain("Unlock the full access: €19.00 a month");
    expect(m.text).toContain("Outside the euro area: $21.00 a month.");
    // The user's currency known: that one only.
    const usd = reportMessage(context(), { scaledScore: 610, maxScore: 1000, domains, locked: 0 }, 480, dollars);
    expect(usd.html).toContain("$21.00 a month");
    expect(usd.html).not.toContain("€");
  });

  it("R2 lists the official objectives and the chapters of the weakest domain", () => {
    const m = planMessage(context({ locale: "fr" }), { domain: domains[0]!, maxScore: 1000, objectives: ["Configurer les réseaux virtuels"], chapters: [{ title: "Réseaux virtuels", url: `${base}/course/az-104/vnet` }] });
    expect(m.subject).toBe("Networking : par où commencer");
    expect(m.text).toContain("• Configurer les réseaux virtuels");
    expect(m.text).toContain(`${base}/course/az-104/vnet`);
  });

  it("R3 lists the contents and the terms; R4 the official passing score when known", () => {
    const r3 = contentsMessage(context({ locale: "fr" }), { bank: 480, chapters: 0 }, both);
    expect(r3.text).toContain("480 questions");
    expect(r3.text).not.toContain("chapitre");
    expect(r3.text).toMatch(/19,00\s€ par mois, sans engagement, résiliable à tout moment\./);
    const r4 = lastMessage(context(), { scaledScore: 650, maxScore: 1000 }, null);
    expect(r4.text).toContain("Your mock exam gave you 650/1000.");
    expect(r4.text).not.toContain("passing score");
  });

  it("the winback e-mail gives the progress and the exam date when there are", () => {
    const m = winbackMessage(context(), { mocks: 3, first: 520, last: 710, maxScore: 1000 }, "2027-04-15", dollars);
    expect(m.text).toContain("Over 3 mock exams, your score went from 520/1000 to 710/1000.");
    expect(m.text).toContain("April 15, 2027");
    expect(m.html).toContain("Resume the full access: $21.00 a month");
    const bare = winbackMessage(context(), null, null, dollars);
    expect(bare.text).not.toContain("mock exams");
  });

  it("keeps the notice and the consent box as shown, in the form's language", () => {
    expect(signupNoticeText("fr")).toMatch(/☐/);
    expect(signupConsentText("fr")).toMatch(/^☐ Je souhaite recevoir/);
    expect(signupNoticeText("xx")).toBe(signupNoticeText("en"));
    expect(accountNoticeText("fr")).not.toBe(accountNoticeText("en"));
  });
});
