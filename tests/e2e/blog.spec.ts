import { expect, test, type Page } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { loginAsAdmin } from "./helpers";

/**
 * The blog on the production build: a post written in English and French in
 * the back-office, previewed, published at once (no deployment), then read on
 * /en/blog and /fr/blog with its canonical, hreflang and structured data, in
 * the sitemap; a post in English only reached from the French address; a post
 * put back in draft gone; a YouTube player that calls YouTube only on click
 * (and a draft's video thumbnail kept from readers).
 * The posts are removed at the end: other pages keep
 * their header without the Blog link.
 */
const db = new PrismaClient();
const SLUG = "e2e-az-104-exam-tips";
const EN_ONLY = "e2e-english-only";
const VIDEO = "e2e-video";
const VIDEO_ID = "dQw4w9WgXcQ";
// Next.js streams metadata to browsers: the tags may land at the end of <body>
// (crawlers that do not run scripts get them in <head>), so not "head …".
const head = (page: Page, selector: string, attr = "href") => page.locator(selector).first().getAttribute(attr);

test.beforeAll(() => db.blogPost.deleteMany({ where: { slug: { startsWith: "e2e-" } } }));
test.afterAll(async () => {
  await db.blogPost.deleteMany({ where: { slug: { startsWith: "e2e-" } } });
  await db.$disconnect();
});

test.describe.serial("blog", () => {
  test("a post written in the back-office, previewed, then published at once in both languages", async ({ page, baseURL }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/blog");
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await page.getByRole("link", { name: "New post" }).click();

    await page.getByLabel("Address (slug)").fill(SLUG);
    await page.getByLabel("Certifications").fill("AZ-104");
    const en = page.getByRole("group", { name: "English" });
    await en.getByLabel("Title").fill("AZ-104: ten tips for exam day");
    await en.getByLabel("Description").fill("How to manage your time and the case studies on the AZ-104 exam.");
    await en.getByLabel("Text (Markdown)").fill("## Manage your time\n\nKeep 20 minutes for the [case studies](https://learn.microsoft.com/en-us/credentials/).\n\n```bash\naz group list\n```\n\n![tracker](https://example.com/pixel.png)");
    const fr = page.getByRole("group", { name: "Français" });
    await fr.getByLabel("Title").fill("AZ-104 : dix conseils pour le jour de l'examen");
    await fr.getByLabel("Description").fill("Comment gérer son temps et les études de cas à l'examen AZ-104.");
    await fr.getByLabel("Text (Markdown)").fill("## Gérer son temps\n\nGardez 20 minutes pour les études de cas.");
    await page.getByRole("button", { name: "Create the draft" }).click();

    await page.waitForURL(/\/admin\/blog\/[^/?]+\?created=1$/);
    await expect(page.getByText("Draft created.")).toBeVisible();
    await expect(page.getByTestId("blog-admin-status")).toHaveText("Draft: not visible to readers.");
    // The preview as readers will see it, both languages; no image, even a remote one.
    await expect(page.getByTestId("blog-preview-en").getByRole("heading", { name: "Manage your time" })).toBeVisible();
    await expect(page.getByTestId("blog-preview-fr").getByRole("heading", { name: "Gérer son temps" })).toBeVisible();
    await expect(page.getByTestId("blog-preview-en").locator("img")).toHaveCount(0);
    // Not visible yet to readers.
    expect((await page.request.get(`/en/blog/${SLUG}`)).status()).toBe(404);

    await page.getByRole("button", { name: "Publish now" }).click();
    await expect(page.getByText("Publication updated.")).toBeVisible();
    await expect(page.getByTestId("blog-admin-status")).toContainText("Published on");
    // Published once: the address no longer changes.
    await expect(page.getByLabel("Address (slug)")).toHaveAttribute("readonly", "");
    const log = await db.auditLog.findMany({ where: { action: { startsWith: "blog." } }, orderBy: { createdAt: "asc" } });
    expect(log.map((l) => l.action).slice(-2)).toEqual(["blog.save", "blog.status"]);

    // Readers: the list, then the post.
    await page.goto("/en/blog");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/en/blog");
    await expect(page.locator("footer").getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/en/blog");
    const card = page.getByTestId("blog-card").filter({ hasText: "AZ-104: ten tips for exam day" });
    await expect(card).toContainText("How to manage your time");
    await expect(card.getByRole("link", { name: "AZ-104", exact: true })).toHaveAttribute("href", "/en/certifications/az-104");
    expect(await head(page, 'link[rel="canonical"]')).toBe(`${baseURL}/en/blog`);
    await card.getByRole("link", { name: "AZ-104: ten tips for exam day" }).click();

    await page.waitForURL(`**/en/blog/${SLUG}`);
    await expect(page).toHaveTitle("AZ-104: ten tips for exam day · Certidrill");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("AZ-104: ten tips for exam day");
    await expect(page.getByTestId("blog-body").getByRole("heading", { level: 2 })).toHaveText("Manage your time");
    await expect(page.getByTestId("blog-body").getByRole("link", { name: "case studies" })).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.getByTestId("blog-body").locator("img")).toHaveCount(0);
    expect(await head(page, 'meta[name="description"]', "content")).toBe("How to manage your time and the case studies on the AZ-104 exam.");
    expect(await head(page, 'link[rel="canonical"]')).toBe(`${baseURL}/en/blog/${SLUG}`);
    expect(await head(page, 'link[rel="alternate"][hreflang="fr"]')).toBe(`${baseURL}/fr/blog/${SLUG}`);
    expect(await head(page, 'meta[property="og:type"]', "content")).toBe("article");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "null");
    expect(ld["@graph"].map((n: { "@type": string }) => n["@type"])).toEqual(["Organization", "BlogPosting", "BreadcrumbList"]);
    expect(ld["@graph"][1]).toMatchObject({ headline: "AZ-104: ten tips for exam day", inLanguage: "en", url: `${baseURL}/en/blog/${SLUG}` });
    // The box towards the page of its certification, which lists the post in return.
    const box = page.getByTestId("post-certifications");
    await expect(box.getByRole("heading")).toHaveText("Prepare for this certification");
    await box.getByRole("link", { name: /AZ-104/ }).click();
    await page.waitForURL("**/en/certifications/az-104");
    const articles = page.getByTestId("certification-articles");
    await expect(articles.getByRole("link", { name: "AZ-104: ten tips for exam day" })).toHaveAttribute("href", `/en/blog/${SLUG}`);
    await expect(page.getByRole("link", { name: "All the articles about AZ-104" })).toHaveAttribute("href", "/en/blog?certification=az-104");
    await page.goBack();
    await page.waitForURL(`**/en/blog/${SLUG}`);

    // The same post in French, through the language switcher.
    await page.getByRole("form", { name: "Language" }).getByRole("button", { name: "fr" }).click();
    await page.waitForURL(`**/fr/blog/${SLUG}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("AZ-104 : dix conseils pour le jour de l'examen");
    await expect(page.getByRole("link", { name: "← Tous les articles" })).toHaveAttribute("href", "/fr/blog");

    const sitemap = await (await page.request.get("/sitemap.xml")).text();
    for (const url of [`/en/blog</loc>`, `/fr/blog</loc>`, `/en/blog/${SLUG}</loc>`, `/fr/blog/${SLUG}</loc>`]) expect(sitemap).toContain(url);
  });

  test("a post in English only is reached from its French address, and a post put back in draft is gone", async ({ page }) => {
    await db.blogPost.create({
      data: { slug: EN_ONLY, title: { en: "English only" }, description: { en: "Only in English." }, body: { en: "Text." }, languages: ["en"], status: "published", publishedAt: new Date() },
    });
    await page.goto(`/fr/blog/${EN_ONLY}`);
    await page.waitForURL(`**/en/blog/${EN_ONLY}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("English only");
    await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveCount(0);
    expect(await head(page, 'link[rel="alternate"][hreflang="x-default"]')).toContain(`/en/blog/${EN_ONLY}`);
    await page.goto("/fr/blog");
    await expect(page.getByTestId("blog-card")).toHaveCount(1);
    await expect(page.getByText("English only")).toHaveCount(0);

    await loginAsAdmin(page);
    const post = await db.blogPost.findUniqueOrThrow({ where: { slug: SLUG } });
    // The last public page read was French: the back-office follows (lib/i18n/cookie.ts).
    await page.goto(`/admin/blog/${post.id}`);
    await page.getByRole("button", { name: "Remettre en brouillon" }).click();
    await expect(page.getByTestId("blog-admin-status")).toHaveText("Brouillon : invisible pour les lecteurs.");
    expect((await page.request.get(`/en/blog/${SLUG}`)).status()).toBe(404);
    expect((await page.request.get(`/fr/blog/${SLUG}`)).status()).toBe(404);
    // A post published once cannot be deleted: no delete form.
    await expect(page.getByRole("button", { name: "Supprimer" })).toHaveCount(0);
  });

  test("a YouTube link alone in its paragraph is a player that calls YouTube only on click", async ({ page }) => {
    const body = `Avant la vidéo.\n\n[▶ Regarder la vidéo](https://www.youtube.com/watch?v=${VIDEO_ID})\n\nVoir aussi [cette vidéo](https://youtu.be/${VIDEO_ID}) dans une phrase.`;
    await db.blogPost.create({
      data: { slug: VIDEO, title: { fr: "Une vidéo AZ-104" }, description: { fr: "Un article avec une vidéo." }, body: { fr: body }, languages: ["fr"], status: "published", publishedAt: new Date("2026-12-01T09:00:00Z") },
    });
    // A video only in a draft: its thumbnail is for the back-office alone.
    await db.blogPost.create({
      data: { slug: `${VIDEO}-draft`, title: { fr: "Brouillon" }, description: { fr: "Brouillon." }, body: { fr: "https://youtu.be/draftvideo1" }, languages: ["fr"], status: "draft" },
    });
    const thirdParty: string[] = [];
    page.on("request", (r) => {
      if (/youtube|ytimg|googlevideo/.test(new URL(r.url()).hostname)) thirdParty.push(r.url());
    });
    // The player itself is not loaded in the test: an empty page stands for it.
    await page.route("https://www.youtube-nocookie.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<html></html>" }));
    await page.goto(`/fr/blog/${VIDEO}`);

    const content = page.getByTestId("blog-body");
    const play = content.getByRole("link", { name: "Lire la vidéo : Regarder la vidéo" });
    await expect(play).toHaveAttribute("href", `https://www.youtube.com/watch?v=${VIDEO_ID}`);
    await expect(play.locator("img")).toHaveAttribute("src", `/api/video-thumbnails/${VIDEO_ID}`);
    await expect(content.locator("figcaption")).toContainText("YouTube (Google)");
    // In a sentence, a YouTube link stays a link.
    await expect(content.getByRole("link", { name: "cette vidéo" })).toHaveAttribute("href", `https://youtu.be/${VIDEO_ID}`);
    await expect(content.locator("figure")).toHaveCount(1);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "null");
    expect(ld["@graph"].at(-1)).toEqual({
      "@type": "VideoObject",
      name: "Regarder la vidéo",
      description: "Un article avec une vidéo.",
      thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
      uploadDate: "2026-12-01T09:00:00.000Z",
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_ID}`,
    });
    expect((await page.request.get("/api/video-thumbnails/not-an-id")).status()).toBe(404);
    const draft = await page.request.get("/api/video-thumbnails/draftvideo1");
    expect(draft.status()).toBe(404);
    expect(draft.headers()["cache-control"]).toBe("no-store");
    expect(thirdParty).toEqual([]);

    await play.click();
    const frame = content.locator("iframe");
    await expect(frame).toHaveAttribute("src", `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`);
    await expect(frame).toHaveAttribute("title", "Regarder la vidéo");
    await expect(frame).toBeFocused();
    await expect(content.locator("a[data-video]")).toHaveCount(0);
    expect(thirdParty.every((u) => u.startsWith("https://www.youtube-nocookie.com/"))).toBe(true);
  });
});
