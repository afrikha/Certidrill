import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { breakdownMessage, finalCheckMessage, followUpMessage, weakestMessage, type SeriesContext } from "@/lib/email/exam-prep-messages";
import { readToken, signToken } from "@/lib/security/signed-token";
import type { DomainScore } from "@/lib/exam-dates/report";

const domains: DomainScore[] = [
  { code: "net", title: "Networking", score: 540, weightMin: 0.15, weightMax: 0.2 },
  { code: "id", title: "Identities & governance", score: 680, weightMin: 0.2, weightMax: 0.25 },
  { code: "stor", title: "Storage", score: 820, weightMin: 0.15, weightMax: 0.15 },
];
const base = "https://certidrill.test";
const context = (over: Partial<SeriesContext> = {}): SeriesContext => ({
  locale: "en",
  certification: "az-104",
  examDate: "2027-03-21",
  daysLeft: 20,
  unsubscribeUrl: `${base}/email/unsubscribe?t=abc`,
  offer: { amountCents: 1900, currency: "eur", period: "month", days: null, url: `${base}/offer?certification=az-104` },
  ...over,
});
const mock = { scaledScore: 690, maxScore: 1000, passScore: 700, domains, correctionUrl: `${base}/results/a1/review` };
const weakest = { domain: domains[0]!, chapters: [{ title: "Virtual networks", url: `${base}/course/az-104/41-vnet`, quizUrl: `${base}/course/az-104/41-vnet/quiz` }, { title: "DNS", url: `${base}/course/az-104/42-dns`, quizUrl: null }] };

describe("e-mail 1: breakdown", () => {
  it("names how many domains are below the pass mark, and lists them weakest first with their weight", () => {
    const m = breakdownMessage(context(), mock, null, `${base}/dashboard`);
    expect(m.subject).toBe("Your AZ-104 breakdown: 2 domains to work on");
    expect(m.text).toContain("Networking · 15–20% of the exam: 540 / 1000 · below the pass mark");
    expect(m.text).toContain("Storage · 15% of the exam: 820 / 1000");
    expect(m.text.indexOf("Networking")).toBeLessThan(m.text.indexOf("Storage"));
    expect(m.text).toContain(`${base}/results/a1/review`);
    expect(m.html).toContain("Identities &amp; governance");
  });

  it("in French, with one or no domain below the pass mark", () => {
    const one = breakdownMessage(context({ locale: "fr" }), { ...mock, domains: domains.map((d) => ({ ...d, score: d.code === "net" ? 600 : 800 })) }, null, base);
    expect(one.subject).toBe("Votre bilan AZ-104 : 1 domaine à retravailler");
    expect(one.text).toContain("15 à 20 % de l'examen");
    expect(one.text).toContain("21 mars 2027");
    const none = breakdownMessage(context({ locale: "fr" }), { ...mock, domains: domains.map((d) => ({ ...d, score: 900 })) }, null, base);
    expect(none.subject).toBe("Votre bilan AZ-104 : tous les domaines au-dessus du seuil");
  });

  it("condensed (exam in less than five days): the weakest domain and its chapters before the button", () => {
    const m = breakdownMessage(context({ daysLeft: 3 }), mock, weakest, base);
    expect(m.text).toContain("Your weakest domain is Networking (540 / 1000). These chapters cover the questions you missed in it:");
    expect(m.text).toContain(`- Virtual networks: ${base}/course/az-104/41-vnet`);
    expect(m.html.indexOf("Virtual networks")).toBeLessThan(m.html.indexOf("See the full correction"));
    const noCourse = breakdownMessage(context({ daysLeft: 3 }), mock, { ...weakest, chapters: [] }, base);
    expect(noCourse.text).toContain("Your weakest domain is Networking (540 / 1000): go over the questions you missed in it first, in the correction.");
  });

  it("without a finished mock exam: the date and a mock exam to take", () => {
    const m = breakdownMessage(context(), null, null, `${base}/dashboard?certification=az-104#new-exam`);
    expect(m.subject).toBe("Your AZ-104 exam on March 21, 2027");
    expect(m.text).toContain(`${base}/dashboard?certification=az-104#new-exam`);
  });
});

describe("every e-mail of the series", () => {
  const all = (c: SeriesContext) => [
    breakdownMessage(c, mock, null, base),
    weakestMessage(c, mock, weakest),
    finalCheckMessage(c, { domain: domains[0]!, maxScore: 1000 }, base),
  ];

  it("says why it is sent, has a one-click unsubscribe link and, without full access, the offer with its real price", () => {
    for (const m of all(context())) {
      expect(m.text).toContain("You get this e-mail because you gave your AZ-104 exam date on Certidrill.");
      expect(m.text).toContain(`Stop these e-mails: ${base}/email/unsubscribe?t=abc`);
      expect(m.html).toContain(`href="${base}/email/unsubscribe?t=abc"`);
      expect(m.text).toContain("Full access to AZ-104: €19.00 a month.");
    }
    const pass = finalCheckMessage(context({ locale: "fr", offer: { amountCents: 1900, currency: "eur", period: "days", days: 90, url: base } }), null, base);
    // French puts a narrow no-break space before the currency sign.
    expect(pass.text).toMatch(/Accès complet à AZ-104 : 19,00\s€ pour 90 jours\./);
  });

  it("has no offer line for a subscriber", () => {
    for (const m of all(context({ offer: null }))) expect(m.text).not.toContain("Full access");
  });

  it("has a single main button", () => {
    for (const m of all(context())) expect(m.html.match(/padding:14px 28px/g)).toHaveLength(1);
  });
});

describe("e-mail 2: weakest domain", () => {
  it("names the domain and its score, lists the chapters, and the button opens the first chapter's quiz", () => {
    const m = weakestMessage(context(), mock, weakest);
    expect(m.subject).toBe("AZ-104: your weakest domain is Networking");
    expect(m.text).toContain("you scored 540 / 1000 in Networking (pass mark 700)");
    expect(m.text).toContain(`- DNS: ${base}/course/az-104/42-dns`);
    expect(m.html).toContain(`href="${base}/course/az-104/41-vnet/quiz"`);
    expect(m.html).toContain("Take the quiz of “Virtual networks”");
  });

  it("opens the chapter without a quiz, and the correction without a course", () => {
    expect(weakestMessage(context(), mock, { ...weakest, chapters: [weakest.chapters[1]!] }).html).toContain("Review “DNS”");
    const none = weakestMessage(context({ locale: "fr" }), mock, { ...weakest, chapters: [] });
    expect(none.text).toContain("Revoyez dans la correction les questions que vous y avez ratées.");
    expect(none.html).toContain(`href="${base}/results/a1/review"`);
  });
});

describe("e-mail 3: final check", () => {
  it("gives the days left, the date and the weakest domain of the last mock exam", () => {
    const m = finalCheckMessage(context({ daysLeft: 5 }), { domain: domains[0]!, maxScore: 1000 }, `${base}/dashboard`);
    expect(m.subject).toBe("AZ-104 in 5 days: your final check");
    expect(m.text).toContain("Your AZ-104 exam is on March 21, 2027.");
    expect(m.text).toContain("Weakest domain at your last mock exam: Networking (540 / 1000)");
    expect(finalCheckMessage(context({ locale: "fr", daysLeft: 1 }), null, base).subject).toBe("AZ-104 dans 1 jour : dernière vérification");
  });
});

describe("after the exam (C)", () => {
  it("offers three answers as buttons, without the offer line", () => {
    const m = followUpMessage(context(), { passed: `${base}/r?p`, failed: `${base}/r?f`, notTaken: `${base}/r?n` });
    expect(m.subject).toBe("How did your AZ-104 exam go?");
    expect(m.text).toContain(`Passed: ${base}/r?p`);
    expect(m.text).toContain(`Not this time: ${base}/r?f`);
    expect(m.text).toContain(`Not taken yet: ${base}/r?n`);
    expect(m.text).not.toContain("Full access");
    expect(followUpMessage(context({ locale: "fr" }), { passed: base, failed: base, notTaken: base }).html).toContain("Pas encore passé");
  });
});

describe("signed tokens", () => {
  const secret = process.env.AUTH_SECRET;
  beforeEach(() => {
    process.env.AUTH_SECRET = "unit-test-secret";
  });
  afterEach(() => {
    process.env.AUTH_SECRET = secret;
  });

  it("reads back a token of the same purpose only", () => {
    const token = signToken("exam-date-unsubscribe", "ed_1:exam_prep_2");
    expect(readToken("exam-date-unsubscribe", token)).toBe("ed_1:exam_prep_2");
    expect(readToken("exam-date-result", token)).toBeNull();
  });

  it("refuses an altered value, a forged signature, garbage and a missing secret", () => {
    const token = signToken("p", "ed_1");
    const [, sig] = token.split(".");
    expect(readToken("p", `${Buffer.from("ed_2").toString("base64url")}.${sig}`)).toBeNull();
    expect(readToken("p", `${token.split(".")[0]}.AAAA`)).toBeNull();
    expect(readToken("p", "nodot")).toBeNull();
    expect(readToken("p", "")).toBeNull();
    expect(readToken("p", null)).toBeNull();
    delete process.env.AUTH_SECRET;
    expect(readToken("p", token)).toBeNull();
    expect(() => signToken("p", "x")).toThrow("AUTH_SECRET");
  });
});
