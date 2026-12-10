import { describe, expect, it } from "vitest";
import { certificationJsonLd, isoDuration } from "@/lib/certification-jsonld";
import { checkStructuredData, structuredNodes } from "@/lib/structured-data-check";

const SITE = "https://certidrill.example";

/** The structured data of a certification page as the page builds it. */
function page(code: string, locale: "en" | "fr", opts: { minutes: number; price: { amountCents: number; currency: string; monthly: boolean } | null; inLanguage?: "en" | "fr" }) {
  const url = (p: string) => `${SITE}/${locale}${p}`;
  return certificationJsonLd({
    urls: { home: url(""), hub: url("/certifications"), page: url(`/certifications/${code}`), site: SITE },
    names: { home: locale === "fr" ? "Accueil" : "Home", hub: "Certifications", code: code.toUpperCase(), siteName: "Certidrill" },
    faq: [
      { q: `How many questions are on the ${code.toUpperCase()} exam?`, a: "Between 40 and 60 questions in 100 minutes." },
      { q: "Are these exam dumps?", a: "No: every question is written from the official documentation." },
    ],
    course: { name: `The ${code.toUpperCase()} course`, description: `Timed ${code.toUpperCase()} mock exams.`, inLanguage: opts.inLanguage ?? locale, minutes: opts.minutes },
    offer: opts.price && { ...opts.price, url: url("/pricing") },
  });
}

describe("certification structured data", () => {
  it.each([
    ["az-104", "fr", { minutes: 754, price: { amountCents: 1900, currency: "eur", monthly: true } }],
    ["saa-c03", "en", { minutes: 600, price: { amountCents: 2100, currency: "usd", monthly: true } }],
    ["cka", "fr", { minutes: 125, price: null, inLanguage: "en" as const }],
  ] as const)("is valid for %s (%s): breadcrumb, FAQ and course with its offer", (code, locale, opts) => {
    const doc = page(code, locale, opts);
    expect(checkStructuredData(doc, ["BreadcrumbList", "FAQPage", "Course"])).toEqual([]);
    const nodes = structuredNodes(doc);
    const crumbs = nodes.find((n) => n["@type"] === "BreadcrumbList")!.itemListElement as { item: string }[];
    expect(crumbs.map((c) => c.item)).toEqual([`${SITE}/${locale}`, `${SITE}/${locale}/certifications`, `${SITE}/${locale}/certifications/${code}`]);
    const course = nodes.find((n) => n["@type"] === "Course")!;
    expect(course).toMatchObject({ inLanguage: "inLanguage" in opts ? opts.inLanguage : locale, hasCourseInstance: { courseMode: "online" } });
    if (opts.price) expect(course.offers).toMatchObject({ price: (opts.price.amountCents / 100).toFixed(2), priceCurrency: opts.price.currency.toUpperCase(), category: "Subscription" });
    else expect(course.offers).toBeUndefined();
  });

  it("has no course without chapters, and never a rating", () => {
    const doc = page("az-900", "en", { minutes: 0, price: { amountCents: 1900, currency: "eur", monthly: false } });
    expect(structuredNodes(doc).map((n) => n["@type"])).toEqual(["BreadcrumbList", "FAQPage"]);
    expect(checkStructuredData(doc)).toEqual([]);
  });

  it("reports what a rich result would miss", () => {
    const doc = page("az-104", "en", { minutes: 60, price: { amountCents: 1900, currency: "eur", monthly: false } });
    const course = structuredNodes(doc).find((n) => n["@type"] === "Course")!;
    delete course.description;
    course.aggregateRating = { "@type": "AggregateRating", ratingValue: 5 };
    (course.hasCourseInstance as Record<string, unknown>).courseWorkload = "12 hours";
    expect(checkStructuredData(doc, ["Course", "Event"])).toEqual([
      "no Event",
      "Course: no description",
      "CourseInstance: courseWorkload 12 hours is not an ISO 8601 duration",
      "Course: rating or review",
    ]);
  });

  it("writes a workload as an ISO 8601 duration", () => {
    expect([isoDuration(0), isoDuration(45), isoDuration(60), isoDuration(754)]).toEqual(["PT0M", "PT45M", "PT1H", "PT12H34M"]);
  });
});
