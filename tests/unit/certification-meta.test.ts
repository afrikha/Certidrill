import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { DESCRIPTION_MAX, DESCRIPTION_MIN, TITLE_MAX, certificationTitle, fitDescription } from "@/lib/certification-meta";
import { pickRelated } from "@/lib/certification-page";
import { examFactsOf, pageNotesOf, relatedCodes } from "@/lib/certification-data";
import related from "@/lib/certification-data/related.json";
import facts from "@/lib/certification-data/exam-facts.json";

const variants = (code: string, name: string) => ({
  full: `${code} practice exam and sample questions: ${name}`,
  short: `${code} practice exam: ${name}`,
  generic: `${code} practice exam and sample questions`,
});

describe("certificationTitle", () => {
  it("keeps the whole title when it fits in 65 characters", () => {
    expect(certificationTitle(variants("CKA", "Kubernetes"))).toEqual({ text: "CKA practice exam and sample questions: Kubernetes", absolute: false, shown: "CKA practice exam and sample questions: Kubernetes · Certidrill" });
  });

  it("drops “and sample questions”, then the site name, then the name", () => {
    expect(certificationTitle(variants("AZ-104", "Microsoft Azure Administrator")).shown).toBe("AZ-104 practice exam: Microsoft Azure Administrator · Certidrill");
    const noBrand = certificationTitle(variants("DVA-C03", "AWS Certified Developer – Associate"));
    expect(noBrand).toEqual({ text: "DVA-C03 practice exam: AWS Certified Developer – Associate", absolute: true, shown: "DVA-C03 practice exam: AWS Certified Developer – Associate" });
    expect(certificationTitle(variants("AZ-700", "Designing and Implementing Microsoft Azure Networking Solutions")).shown).toBe("AZ-700 practice exam and sample questions · Certidrill");
  });

  it("never goes over the limit for a code of up to 10 characters", () => {
    for (const name of ["A", "x".repeat(40), "x".repeat(80)]) expect(certificationTitle(variants("CCNA-CYBER", name)).shown.length).toBeLessThanOrEqual(TITLE_MAX);
  });
});

describe("pageNotesOf", () => {
  it("follows the vendor's study guide by default", () => {
    for (const code of ["az-104", "gcp-ace", "nope"]) expect(pageNotesOf(code)).toEqual({ moreLanguages: null, domains: "official", ownOutline: false });
  });

  it("does not present Certidrill's outline, weights or language as the vendor's", () => {
    for (const code of ["cisa", "cism", "pmp"]) expect(pageNotesOf(code)).toMatchObject({ moreLanguages: "with-french", domains: "reworded", ownOutline: true });
    expect(pageNotesOf("snowpro-core").moreLanguages).toBe("other");
    for (const code of ["psm-i", "terraform-004"]) expect(pageNotesOf(code).domains).toBe("own");
    // No official passing score: the page names the score a practice threshold.
    for (const code of ["cisa", "cism", "pmp"]) expect(examFactsOf(code)?.passingScore ?? null).toBeNull();
  });
});

describe("the sentence of a certification prepared in English only for now", () => {
  it.each([["fr", fr, "dont le français"], ["en", en, "including French"]] as const)("names French only when the vendor lists it (%s)", (locale, messages, french) => {
    const t = createTranslator({ locale, messages, namespace: "certificationPage" });
    expect(t("englishOnlyForNow", { code: "PMP", french: "yes" })).toContain(french);
    expect(t("englishOnlyForNow", { code: "PMP", french: "no" })).not.toContain(french);
    expect(t("faqPracticeA", { pass: 70, max: 100 })).toMatch(/70 (sur|out of) 100/);
  });
});

describe("fitDescription", () => {
  const of = (n: number) => "x".repeat(n);
  it("takes the first variant of 140 to 160 characters", () => {
    expect(fitDescription([of(200), of(150), of(145)])).toBe(of(150));
    expect(fitDescription([of(DESCRIPTION_MAX), of(DESCRIPTION_MIN)])).toBe(of(DESCRIPTION_MAX));
  });
  it("else the longest one short enough, else the last", () => {
    expect(fitDescription([of(170), of(120), of(130)])).toBe(of(130));
    expect(fitDescription([of(200), of(180)])).toBe(of(180));
  });
});

describe("related certifications", () => {
  const cert = (code: string, vendor = "Microsoft") => ({ code, title: code.toUpperCase(), vendor });
  const active = [cert("az-104"), cert("az-305"), cert("az-400"), cert("az-900"), cert("dp-900"), cert("cka", "CNCF")];

  it("keeps related.json's order, only active ones, at most 4", () => {
    expect(pickRelated("az-104", "Microsoft", active, ["az-900", "az-305", "az-700", "az-400", "dp-900"]).map((c) => c.code)).toEqual(["az-900", "az-305", "az-400", "dp-900"]);
  });

  it("completes up to 3 with the same vendor, never itself or another vendor", () => {
    expect(pickRelated("az-104", "Microsoft", active, ["az-700"]).map((c) => c.code)).toEqual(["az-305", "az-400", "az-900"]);
    expect(pickRelated("cka", "CNCF", active, ["az-104"]).map((c) => c.code)).toEqual(["az-104"]);
    expect(pickRelated("az-104", "Microsoft", active, ["az-104"]).map((c) => c.code)).toEqual(["az-305", "az-400", "az-900"]);
  });

  it("names 3 or 4 known certifications for each page in related.json, never itself", () => {
    const codes = new Set(Object.keys(facts));
    for (const [code, list] of Object.entries(related.related)) {
      expect(codes.has(code), code).toBe(true);
      expect(list.length, code).toBeGreaterThanOrEqual(3);
      expect(list.length, code).toBeLessThanOrEqual(4);
      expect(list, code).not.toContain(code);
      for (const c of list) expect(codes.has(c), `${code} → ${c}`).toBe(true);
      expect(relatedCodes(code)).toEqual(list);
    }
  });

  it("keeps the official facts (price, test centre, validity, renewal) with a check date and a source", () => {
    for (const code of Object.keys(facts)) {
      const f = examFactsOf(code)!;
      // Prerequisites may come from the course itself (its first chapter), without a web source.
      const stated = f.price || f.deliveredBy || f.validityMonths || f.renewal;
      if (!stated) continue;
      expect(f.lastChecked, code).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(f.sources.length, code).toBeGreaterThan(0);
    }
  });

  it("keeps a passing score with its scale and an official https booking page, or nothing; each with its source and check date", () => {
    for (const code of Object.keys(facts)) {
      const { passingScore: p, booking } = examFactsOf(code)!;
      if (p) {
        expect(["points", "percent"], code).toContain(p.unit);
        expect(p.value, code).toBeGreaterThan(0);
        expect(p.value, code).toBeLessThan(p.max);
        if (p.unit === "percent") expect(p.max, code).toBe(100);
      }
      if (booking) expect(new URL(booking.url).protocol, code).toBe("https:");
      for (const fact of [p, booking]) {
        if (!fact) continue;
        expect(new URL(fact.source).protocol, code).toBe("https:");
        expect(fact.lastChecked, code).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
});
