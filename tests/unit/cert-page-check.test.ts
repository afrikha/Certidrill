import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import { checkCertificationPage, checkReciprocity, pathOf } from "@/lib/cert-page-check";

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [1, 2, 3].map((n) => ({ "@type": "ListItem", position: n, name: `Item ${n}`, item: `https://x.test/${n}` })) },
    { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Q?", acceptedAnswer: { "@type": "Answer", text: "A." } }] },
  ],
};

interface Options { locale?: string; code?: string; h1?: number; title?: string; description?: string; samples?: number; corrections?: number; links?: string[]; alternates?: boolean; json?: string }

function html({ locale = "en", code = "az-104", h1 = 1, title = "AZ-104 practice exam: Microsoft Azure Administrator · Certidrill", description = "d".repeat(150), samples = 5, corrections, links = ["az-900", "az-305", "az-400"], alternates = true, json = JSON.stringify(ld) }: Options = {}) {
  const other = locale === "en" ? "fr" : "en";
  return `<!doctype html><html><head><title>${title}</title>${description ? `<meta name="description" content="${description}">` : ""}
    ${alternates ? `<link rel="alternate" hreflang="${locale}" href="https://certidrill.com/${locale}/certifications/${code}"><link rel="alternate" hreflang="${other}" href="https://certidrill.com/${other}/certifications/${code}"><link rel="alternate" hreflang="x-default" href="https://certidrill.com/en/certifications/${code}">` : ""}
    </head><body><main><article>${"<h1>H</h1>".repeat(h1)}<script type="application/ld+json">${json}</script>
    ${Array.from({ length: samples }, (_, i) => `<li data-testid="public-sample"><div data-testid="public-sample-correction">${i < (corrections ?? samples) ? "Correct answer: B. Because the explanation says so." : ""}</div></li>`).join("")}
    ${links.map((c) => `<a href="/${locale}/certifications/${c}">${c}</a>`).join("")}<a href="/${locale}/certifications/${code}">self</a><a href="/${locale}/certifications">hub</a>
    </article></main></body></html>`;
}
const check = (path: string, opts: Options = {}, status = 200) => checkCertificationPage(path, status, status === 200 ? new JSDOM(html(opts)).window.document : null);

describe("checkCertificationPage", () => {
  it("passes a complete page", () => {
    const r = check("/en/certifications/az-104");
    expect(r.errors).toEqual([]);
    expect(r).toMatchObject({ code: "az-104", locale: "en", samples: 5, corrections: 5, certificationLinks: ["az-305", "az-400", "az-900"] });
    expect(r.alternates).toEqual({ en: "/en/certifications/az-104", fr: "/fr/certifications/az-104", "x-default": "/en/certifications/az-104" });
  });

  it("reports each missing piece", () => {
    expect(check("/en/certifications/az-104", {}, 404).errors).toEqual(["status 404"]);
    expect(check("/en/certifications/az-104", { h1: 2 }).errors).toEqual(["2 H1"]);
    expect(check("/en/certifications/az-104", { title: "x".repeat(66) }).errors).toEqual(["title of 66 characters (> 65)"]);
    expect(check("/en/certifications/az-104", { description: "" }).errors).toEqual(["no meta description"]);
    expect(check("/en/certifications/az-104", { description: "short" }).warnings).toEqual(["meta description of 5 characters (140–160)"]);
    expect(check("/en/certifications/az-104", { samples: 4 }).errors).toEqual(["4 sample questions (5, or 3 when reduced)"]);
    expect(check("/en/certifications/az-104", { samples: 3 }).warnings).toEqual(["3 sample questions (reduced)"]);
    expect(check("/en/certifications/az-104", { corrections: 4 }).errors).toEqual(["4 corrections in the HTML for 5 sample questions"]);
    expect(check("/en/certifications/az-104", { json: "{" }).errors).toEqual(["JSON-LD: not valid JSON"]);
    expect(check("/en/certifications/az-104", { json: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [] }) }).errors).toEqual(["JSON-LD: no BreadcrumbList", "JSON-LD: FAQPage: no question"]);
    expect(check("/en/certifications/az-104", { alternates: false }).errors).toEqual(["no hreflang en", "no hreflang fr", "no hreflang x-default"]);
    // Links to itself and to the hub do not count.
    expect(check("/en/certifications/az-104", { links: ["az-900", "az-900"] }).errors).toEqual(["1 links to other certification pages (at least 3)"]);
  });
});

describe("checkReciprocity", () => {
  it("flags an hreflang link that the other page does not return", () => {
    const en = check("/en/certifications/az-104");
    const fr = check("/fr/certifications/az-104", { locale: "fr" });
    checkReciprocity([en, fr]);
    expect([en.errors, fr.errors]).toEqual([[], []]);

    const lone = check("/en/certifications/cka", { code: "cka" });
    const broken = check("/fr/certifications/cka", { locale: "fr", code: "cka" });
    broken.alternates.en = "/en/certifications/ckad";
    checkReciprocity([lone, broken]);
    expect(lone.errors).toEqual(["hreflang fr → /fr/certifications/cka, which does not link back"]);
    expect(broken.errors).toEqual(["hreflang en → /en/certifications/ckad, not checked (not in the sitemap)"]);
  });

  it("reads paths from absolute or relative addresses", () => {
    expect(pathOf("https://certidrill.com/fr/certifications/az-104")).toBe("/fr/certifications/az-104");
    expect(pathOf("/en/certifications/cka")).toBe("/en/certifications/cka");
  });
});
