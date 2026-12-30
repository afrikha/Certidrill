import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { loginAsAdmin } from "./helpers";

/**
 * Search engines on the production build: one address per language for the
 * public pages (hreflang, canonical), the language switcher moving between
 * them, robots.txt, the sitemap, icons and the share card, and noindex on the
 * pages behind sign-in.
 */
const head = (page: import("@playwright/test").Page, selector: string, attr = "href") => page.locator(`head ${selector}`).getAttribute(attr);
const db = new PrismaClient();
test.afterAll(() => db.$disconnect());

test("a bare public address opens in the visitor's language, with its canonical and hreflang links", async ({ page, baseURL }) => {
  const response = await page.goto("/");
  expect(new URL(page.url()).pathname).toBe("/en");
  expect(response?.request().redirectedFrom()?.url()).toBe(`${baseURL}/`);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle(/AZ-104 practice exams with explained corrections · Certidrill/);
  expect(await head(page, 'meta[name="description"]', "content")).toMatch(/AZ-104 mock exams/);
  expect(await head(page, 'link[rel="canonical"]')).toBe(`${baseURL}/en`);
  expect(await head(page, 'link[rel="alternate"][hreflang="fr"]')).toBe(`${baseURL}/fr`);
  expect(await head(page, 'link[rel="alternate"][hreflang="x-default"]')).toBe(`${baseURL}/en`);
  expect(await head(page, 'meta[property="og:url"]', "content")).toBe(`${baseURL}/en`);
  expect(await head(page, 'meta[property="og:locale"]', "content")).toBe("en_US");
  expect(await head(page, 'meta[property="og:image"]', "content")).toContain("/opengraph-image");
  expect(await head(page, 'meta[property="og:image:alt"]', "content")).toBe("Certidrill — IT certification practice exams");
  expect(await head(page, 'meta[name="twitter:card"]', "content")).toBe("summary_large_image");
  await expect(page.locator('head meta[name="robots"]')).toHaveCount(0);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "null");
  expect(ld["@graph"].map((n: { "@type": string }) => n["@type"])).toEqual(["Organization", "WebSite", "VideoObject"]);
});

test("the French address is served in French; the switcher moves between the two addresses", async ({ page, baseURL }) => {
  await page.goto("/fr/pricing?certification=az-104");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page).toHaveTitle(/Examens blancs AZ-104 : tarifs · Certidrill/);
  expect(await head(page, 'link[rel="canonical"]')).toBe(`${baseURL}/fr/pricing`);
  expect(await head(page, 'link[rel="alternate"][hreflang="en"]')).toBe(`${baseURL}/en/pricing`);
  expect(await head(page, 'meta[property="og:image:alt"]', "content")).toBe("Certidrill — examens blancs pour les certifications IT");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Tarifs" })).toHaveAttribute("href", "/fr/pricing");

  await page.getByRole("form", { name: "Langue" }).getByRole("button", { name: "en" }).click();
  // Same page, same certification, other language.
  await page.waitForURL("**/en/pricing?certification=az-104");
  // A choice made with the switcher is kept (one year).
  const jar = await page.context().cookies();
  const chosen = jar.find((c) => c.name === "NEXT_LOCALE");
  expect(chosen?.value).toBe("en");
  expect(chosen!.expires * 1000).toBeGreaterThan(Date.now() + 300 * 86_400_000);
  expect(jar.find((c) => c.name === "NEXT_LOCALE_PAGE")).toBeUndefined();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("form", { name: "Language" }).getByRole("button", { name: "en" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/en/pricing");

  await page.getByRole("form", { name: "Language" }).getByRole("button", { name: "fr" }).click();
  await page.waitForURL("**/fr/pricing?certification=az-104");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");

  // Following a link to the English page keeps the choice (French, one year)…
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const after = await page.context().cookies();
  expect(after.find((c) => c.name === "NEXT_LOCALE")?.value).toBe("fr");
  expect(after.find((c) => c.name === "NEXT_LOCALE_PAGE")).toMatchObject({ value: "en", expires: -1 });
  // …which applies again once the session cookie is gone (browser closed).
  await page.context().clearCookies({ name: "NEXT_LOCALE_PAGE" });
  await page.goto("/pricing");
  expect(new URL(page.url()).pathname).toBe("/fr/pricing");
});

test("the pages reached from a public page stay in its language", async ({ page }) => {
  // An English browser landing on the French page (from a search result).
  await page.goto("/fr");
  // Opening an address is not a choice: a session cookie (expires -1).
  const jar = await page.context().cookies();
  const cookie = jar.find((c) => c.name === "NEXT_LOCALE_PAGE");
  expect([cookie?.value, cookie?.expires]).toEqual(["fr", -1]);
  expect(jar.find((c) => c.name === "NEXT_LOCALE")).toBeUndefined();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Se connecter" }).click();
  await page.waitForURL("**/login");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Connexion à Certidrill");
  expect(await head(page, 'meta[name="robots"]', "content")).toContain("noindex");
  // A bare address now follows that choice.
  await page.goto("/pricing");
  expect(new URL(page.url()).pathname).toBe("/fr/pricing");
});

test("robots.txt, the sitemap, the icons and the share card", async ({ request, baseURL }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  for (const path of ["/api/", "/admin", "/dashboard", "/exam/", "/results/"]) expect(robots).toContain(`Disallow: ${path}`);
  expect(robots).toContain(`Sitemap: ${baseURL}/sitemap.xml`);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const path of ["/en", "/fr", "/en/pricing", "/fr/pricing", "/en/certifications/az-104", "/fr/certifications/az-104"]) expect(xml).toContain(`<loc>${baseURL}${path}</loc>`);
  expect(xml).toContain(`hreflang="fr"`);
  expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}T/);

  for (const [path, type] of [["/favicon.ico", "image/x-icon"], ["/icon.svg", "image/svg+xml"], ["/apple-icon", "image/png"], ["/opengraph-image", "image/png"]] as const) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toContain(type);
  }
});

test("each active certification has its own page, linked from the list of the certifications", async ({ page, baseURL }) => {
  // From the catalogue of the home page.
  await page.goto("/fr");
  await page.locator("#certifications").getByRole("link", { name: "Microsoft Azure Administrator" }).click();
  await page.waitForURL("**/fr/certifications/az-104");
  await expect(page).toHaveTitle("Examen blanc AZ-104 : Microsoft Azure Administrator · Certidrill");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Examen blanc AZ-104");
  expect(await head(page, 'link[rel="canonical"]')).toBe(`${baseURL}/fr/certifications/az-104`);
  expect(await head(page, 'link[rel="alternate"][hreflang="en"]')).toBe(`${baseURL}/en/certifications/az-104`);
  const description = (await head(page, 'meta[name="description"]', "content")) ?? "";
  // 140 to 160 characters: the duration, the size of the bank and the free mock exam.
  expect(description).toMatch(/^Préparez AZ-104 \(Microsoft Azure Administrator\).* \d+ questions .*100 minutes.*gratuit/);
  expect(description.length).toBeGreaterThanOrEqual(140);
  expect(description.length).toBeLessThanOrEqual(160);
  const domains = page.getByTestId("certification-domains");
  await expect(domains.getByRole("row")).toHaveCount(6);
  await expect(domains.getByRole("row", { name: /Gérer les identités et la gouvernance Azure/ })).toContainText("20 % à 25 %");
  await expect(page.getByText("700 sur 1000").first()).toBeVisible();
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "null");
  const node = (type: string) => ld["@graph"].find((n: { "@type": string }) => n["@type"] === type);
  expect(node("BreadcrumbList").itemListElement.map((i: { item: string }) => i.item)).toEqual([`${baseURL}/fr`, `${baseURL}/fr/certifications`, `${baseURL}/fr/certifications/az-104`]);
  // The FAQ of the structured data is the one on the page, word for word.
  const faq = node("FAQPage").mainEntity.map((q: { name: string }) => q.name);
  await expect(page.locator("#faq + dl dt")).toHaveText(faq);
  expect(node("AggregateRating")).toBeUndefined();
  await page.getByRole("navigation", { name: "Fil d'Ariane" }).getByRole("link", { name: "Certifications" }).click();
  await page.waitForURL("**/fr/certifications");
  await expect(page.getByTestId("hub-vendor").filter({ hasText: "Microsoft" }).getByRole("link", { name: "Microsoft Azure Administrator" })).toBeVisible();

  await page.goto("/en/certifications/az-104");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AZ-104 practice exam");
  await expect(page.getByTestId("certification-domains").getByRole("row", { name: /Manage Azure identities and governance/ })).toContainText("20%–25%");

  // An inactive certification has no page; an address that is not a code neither.
  for (const path of ["/en/certifications/kcna", "/en/certifications/AZ_104"]) expect((await page.goto(path))?.status(), path).toBe(404);
});

test("the page of an exam offered in English only exists in French too, saying the exam is in English", async ({ page, baseURL }) => {
  await db.certification.update({ where: { code: "kcna" }, data: { active: true } });
  try {
    expect((await page.goto("/fr/certifications/kcna"))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Examen blanc KCNA");
    await expect(page.getByTestId("english-only")).toContainText("n'est pas proposé en français");
    await expect(page.getByText("Fondamentaux de Kubernetes").first()).toBeVisible();
    // The official facts of the real exam, with the date they were checked and their source.
    const facts = page.getByTestId("exam-facts");
    await expect(facts).toContainText("Validité");
    await expect(facts).toContainText("2 ans");
    await expect(facts).toContainText("Aucun prérequis.");
    await expect(facts.getByRole("link", { name: "training.linuxfoundation.org" })).toBeVisible();
    // Related: the other active certifications of its vendor only (none here).
    await expect(page.getByTestId("related-certifications")).toHaveCount(0);
    expect(await head(page, 'link[rel="alternate"][hreflang="en"]')).toBe(`${baseURL}/en/certifications/kcna`);
    expect(await head(page, 'link[rel="alternate"][hreflang="x-default"]')).toBe(`${baseURL}/en/certifications/kcna`);

    await page.goto("/en/certifications/kcna");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("KCNA practice exam");
    await expect(page.getByTestId("english-only")).toHaveCount(0);
    expect(await head(page, 'link[rel="alternate"][hreflang="fr"]')).toBe(`${baseURL}/fr/certifications/kcna`);
    // A score on the scale of its blueprint.
    await expect(page.getByText("75 out of 100").first()).toBeVisible();
  } finally {
    await db.certification.update({ where: { code: "kcna" }, data: { active: false } });
  }
});

test("the pages behind sign-in are not indexed", async ({ page }) => {
  for (const path of ["/signup", "/verify-email"]) {
    await page.goto(path);
    expect(await head(page, 'meta[name="robots"]', "content"), path).toContain("noindex");
  }
  await loginAsAdmin(page);
  for (const path of ["/dashboard", "/admin/users"]) {
    await page.goto(path);
    expect(await head(page, 'meta[name="robots"]', "content"), path).toContain("noindex");
  }
});
