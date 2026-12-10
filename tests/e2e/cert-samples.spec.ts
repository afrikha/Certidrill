import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { JSDOM } from "jsdom";
import { selectPublicSamples } from "../../lib/public-samples";

/**
 * The sample questions of a certification page (spec A7), on AZ-104 (exam in
 * English and French) and CKA (English only), in both languages: the
 * correction opens, and its text is already in the HTML the server sends
 * (read by search engines without JavaScript).
 */
const db = new PrismaClient();
const CASES = [
  { code: "az-104", locale: "en", show: "Show the answer" },
  { code: "az-104", locale: "fr", show: "Voir la réponse" },
  { code: "cka", locale: "en", show: "Show the answer" },
  { code: "cka", locale: "fr", show: "Voir la réponse" },
] as const;

test.beforeAll(async () => {
  // As the e2e server: the sample bank is still in draft.
  process.env.EXAM_INCLUDE_UNPUBLISHED = "true";
  await db.certification.update({ where: { code: "cka" }, data: { active: true } });
  for (const code of ["az-104", "cka"]) expect((await selectPublicSamples(db, code)).samples.length, code).toBe(5);
});

test.afterAll(async () => {
  // The other specs draw their exams from the whole bank, as before.
  await db.question.updateMany({ where: { certification: { code: { in: ["az-104", "cka"] } }, publicSample: true }, data: { publicSample: false, publicSampleOrder: null } });
  await db.certification.update({ where: { code: "cka" }, data: { active: false } });
  await db.$disconnect();
});

for (const { code, locale, show } of CASES) {
  test(`${code.toUpperCase()} (${locale}): the correction of a sample question opens, and is in the initial HTML`, async ({ page, request }) => {
    const path = `/${locale}/certifications/${code}`;
    const html = await (await request.get(path)).text();
    const served = [...new JSDOM(html).window.document.querySelectorAll('[data-testid="public-sample-correction"]')].map((c) => (c.textContent ?? "").replace(/\s+/g, " ").trim());
    expect(served).toHaveLength(5);
    for (const text of served) expect(text.length).toBeGreaterThan(40);

    await page.goto(path);
    const first = page.getByTestId("public-sample").first();
    const correction = first.getByTestId("public-sample-correction");
    await expect(correction).toBeHidden();
    await first.getByText(show).click();
    await expect(correction).toBeVisible();
    // What the reader sees is what the server sent.
    expect(((await correction.textContent()) ?? "").replace(/\s+/g, " ").trim()).toBe(served[0]);
    if (code === "cka" && locale === "fr") await expect(first).toContainText("Question en anglais");
  });
}
