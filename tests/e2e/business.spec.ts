import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { loginAsAdmin } from "./helpers";

/**
 * The business offer on the production build: the pricing card and the link
 * of each certification page lead to /business, where a quote request is
 * stored and confirmed; a robot filling the hidden field is told "sent" and
 * nothing is kept.
 */
const db = new PrismaClient();
test.afterAll(() => db.$disconnect());
// Its own address: the form takes 3 requests an hour per address.
test.use({ extraHTTPHeaders: { "X-Real-IP": "203.0.113.41" } });

test("the pricing page and a certification page lead to the business page", async ({ page }) => {
  await page.goto("/fr/pricing");
  const card = page.getByTestId("business-offer");
  await expect(card).toContainText("Entreprise");
  await expect(card).toContainText("Sur devis");
  await card.getByRole("link", { name: "Demander un devis" }).click();
  await expect(page).toHaveURL(/\/fr\/business$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Certidrill pour les entreprises");

  await page.goto("/en/certifications/az-104");
  await page.getByTestId("team-quote").getByRole("link").click();
  await expect(page).toHaveURL(/\/en\/business\?certification=az-104$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Certidrill for teams");
  // The certification of the page is already ticked.
  await expect(page.getByTestId("quote-form").locator('input[name="certifications"][value="az-104"]')).toBeChecked();
});

test("a quote request is stored and confirmed in the page's language", async ({ page }) => {
  const email = `buyer-${Date.now()}@example.com`;
  await page.goto("/fr/business?certification=az-104");
  const form = page.getByTestId("quote-form");
  await form.getByLabel("Nom et prénom").fill("Grace Hopper");
  await form.getByLabel("Adresse e-mail professionnelle").fill(email);
  await form.getByLabel("Société").fill("Compilers SA");
  await form.getByLabel("Pays").selectOption("BE");
  await form.getByLabel("Nombre de collaborateurs concernés").fill("8");
  await form.getByLabel("Durée souhaitée").selectOption("6");
  await form.getByLabel("Message (facultatif)").fill("Rentrée de janvier.");
  await form.getByRole("checkbox", { name: /J'accepte/ }).check();
  await form.getByRole("button", { name: "Envoyer ma demande" }).click();
  await expect(page.getByTestId("quote-sent")).toContainText("2 jours ouvrés");

  const row = await db.quoteRequest.findFirstOrThrow({ where: { email } });
  expect(row).toMatchObject({ name: "Grace Hopper", company: "Compilers SA", country: "BE", employees: 8, durationMonths: 6, certifications: ["az-104"], locale: "fr", status: "new", message: "Rentrée de janvier." });
  expect(await db.emailOutbox.count({ where: { quoteRequestId: row.id, kind: "quote_ack" } })).toBe(1);
});

test("a robot filling the hidden field is answered but nothing is stored", async ({ page }) => {
  const email = `robot-${Date.now()}@example.com`;
  await page.goto("/en/business");
  const form = page.getByTestId("quote-form");
  await form.locator('input[name="website"]').fill("https://spam.example", { force: true });
  await form.getByLabel("Full name").fill("Robot");
  await form.getByLabel("Work e-mail").fill(email);
  await form.getByLabel("Company").fill("Spam Inc");
  await form.getByLabel("Country").selectOption("US");
  await form.getByLabel(/Number of people/).fill("50");
  await form.getByLabel("All certifications", { exact: true }).check();
  await form.getByRole("checkbox", { name: /I agree/ }).check();
  await form.getByRole("button", { name: /Send/ }).click();
  await expect(page.getByTestId("quote-sent")).toBeVisible();
  expect(await db.quoteRequest.count({ where: { email } })).toBe(0);
});

test("an administrator follows a request, creates the organization and gives access by CSV", async ({ page }) => {
  const suffix = Date.now();
  await loginAsAdmin(page);
  await page.goto("/admin/quotes");
  const first = page.getByTestId("quote-row").first();
  await expect(first).toBeVisible();
  await first.getByLabel("Status").selectOption("contacted");
  await first.getByLabel("Internal notes").fill("Called back");
  await first.getByRole("button", { name: "Save" }).click();
  await expect(first.getByText("Saved.")).toBeVisible();
  await page.goto("/admin/quotes?status=contacted");
  await expect(page.getByTestId("quote-row").first()).toBeVisible();

  await page.goto("/admin/business");
  await page.getByTestId("organization-form").getByLabel("Name").fill(`Org ${suffix}`);
  await page.getByTestId("organization-form").getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/\/admin\/business\/[^/]+$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Org ${suffix}`);

  const year = new Date().getUTCFullYear() + 1;
  await page.getByTestId("business-import-form").getByLabel("Or paste the lines").fill(`email,certifications,start,end\nnew-${suffix}@example.com,az-104,${year}-01-01,${year}-06-30\n`);
  await page.getByTestId("business-import-form").getByRole("button", { name: "Import" }).click();
  await expect(page.getByTestId("business-import-form")).toContainText("1 access saved: 0 applied to existing accounts, 1 pending.");
  await page.reload();
  await expect(page.getByTestId("business-grants").locator('[data-grant-state="pending"]')).toContainText(`new-${suffix}@example.com`);
});
