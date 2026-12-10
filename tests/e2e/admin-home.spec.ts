import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../../lib/auth/password";
import { login, loginAsAdmin } from "./helpers";

/**
 * Home of the back office (/admin): one card per section for an
 * administrator; a user who is not one is sent back to the dashboard.
 */
const db = new PrismaClient();
const USER = { email: "e2e-admin-home@certidrill.test", password: "e2e admin home password" };

test.beforeAll(async () => {
  await db.user.deleteMany({ where: { email: USER.email } });
  await db.user.create({ data: { email: USER.email, passwordHash: await hashPassword(USER.password), emailVerified: new Date() } });
});
test.afterAll(async () => {
  await db.user.deleteMany({ where: { email: USER.email } });
  await db.$disconnect();
});

test("a user who is not an administrator is sent back to the dashboard", async ({ page }) => {
  await login(page, USER);
  await page.goto("/admin");
  await page.waitForURL("**/dashboard");
  await expect(page.getByTestId("admin-home")).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Administration" })).toHaveCount(0);
});

test("an administrator lands on one card per section, the header link leads there and the tab is current", async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Admin" }).click();
  await page.waitForURL(/\/admin$/);
  await expect(page.getByRole("heading", { level: 1, name: "Administration" })).toBeVisible();
  const cards = page.getByTestId("admin-home").getByRole("link");
  await expect(cards).toHaveCount(10);
  await expect(cards.filter({ hasText: /^Users/ })).toContainText(/\d+ accounts · \d+ new in 7 days/);
  const tabs = page.getByRole("navigation", { name: "Administration" });
  await expect(tabs.getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "page");
  await cards.filter({ hasText: /^Users/ }).click();
  await page.waitForURL("**/admin/users");
  await expect(tabs.getByRole("link", { name: "Users" })).toHaveAttribute("aria-current", "page");
  await expect(tabs.getByRole("link", { name: "Overview" })).not.toHaveAttribute("aria-current", "page");
});
