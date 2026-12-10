import { expect, test } from "@playwright/test";

/**
 * The presentation video of the home page, on the production build: after
 * the figures, before the vendors; a light player that asks nothing of
 * YouTube before the click, in English and in French (where it says the video
 * is in English), on a computer and on a phone; its VideoObject.
 */
const ID = "fkC3sBnPtc0";
const TITLE = "Certidrill: mock exams in the real format for 52 cloud certifications";

for (const { locale, eyebrow, heading, play, note, mobile } of [
  { locale: "en", eyebrow: "In 60 seconds", heading: "See Certidrill in action", play: `Play the video: ${TITLE}`, note: null, mobile: false },
  { locale: "fr", eyebrow: "En 60 secondes", heading: "Certidrill en une minute", play: `Lire la vidéo : ${TITLE}`, note: "Vidéo en anglais", mobile: true },
]) {
  test(`/${locale}: the video plays on click only${mobile ? ", on a phone" : ""}`, async ({ browser }) => {
    const context = await browser.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : {});
    const page = await context.newPage();
    const thirdParty: string[] = [];
    page.on("request", (r) => {
      if (/youtube|ytimg|googlevideo/.test(new URL(r.url()).hostname)) thirdParty.push(r.url());
    });
    // The player itself is not loaded in the test: an empty page stands for it.
    await page.route("https://www.youtube-nocookie.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<html></html>" }));
    await page.goto(`/${locale}`);

    const section = page.locator("section", { has: page.getByRole("heading", { level: 2, name: heading }) });
    await expect(section).toContainText(eyebrow);
    // After the figures, before the vendors.
    const order = await page.locator("section").evaluateAll((all) => all.map((s) => s.getAttribute("aria-labelledby") ?? s.getAttribute("aria-label")));
    const at = order.indexOf("video");
    expect(at).toBeGreaterThan(0);
    expect(order[at + 1]).toBe("vendors");
    if (note) await expect(section.getByTestId("video-language")).toHaveText(note);
    else await expect(section.getByTestId("video-language")).toHaveCount(0);

    const link = section.getByRole("link", { name: play });
    await expect(link).toHaveAttribute("href", `https://www.youtube.com/watch?v=${ID}`);
    await expect(link.locator("img")).toHaveAttribute("src", `/api/video-thumbnails/${ID}`);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "null");
    expect(ld["@graph"]).toContainEqual(expect.objectContaining({ "@type": "VideoObject", name: TITLE, duration: "PT59S", embedUrl: `https://www.youtube-nocookie.com/embed/${ID}`, inLanguage: "en" }));
    expect(thirdParty).toEqual([]);

    if (mobile) await link.tap();
    else await link.click();
    const frame = section.locator("iframe");
    await expect(frame).toHaveAttribute("src", `https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0`);
    await expect(frame).toHaveAttribute("title", TITLE);
    expect(thirdParty.every((u) => u.startsWith("https://www.youtube-nocookie.com/"))).toBe(true);
    await context.close();
  });
}
