import { expect, test, type Page } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../../lib/auth/password";
import { addDays, parisDay, parisTime } from "../../lib/exam-dates/days";
import { E2E_ADMIN } from "./global-setup";
import { login, loginAsAdmin } from "./helpers";

/**
 * Exam date (spec of 13/12/2026, section E): at the end of the free AZ-104
 * mock exam, a free user gives a date 20 days away and asks for the emails.
 * The first email leaves at once (the worker of the production server, which
 * logs it without SMTP), the next two wait for 9:00 in Paris on their day.
 * When a date exists, the end of a mock exam only shows it, with a link to change it.
 */
const db = new PrismaClient();
const USER = { email: "e2e-exam-date@certidrill.test", password: "e2e exam date password" };

test.beforeAll(async () => {
  const passwordHash = await hashPassword(USER.password);
  await db.user.deleteMany({ where: { email: USER.email } });
  await db.user.create({ data: { email: USER.email, passwordHash, emailVerified: new Date(), locale: "en" } });
  const admin = await db.user.findUniqueOrThrow({ where: { email: E2E_ADMIN.email } });
  await db.examDate.deleteMany({ where: { userId: admin.id } });
});
test.afterAll(async () => {
  await db.user.deleteMany({ where: { email: USER.email } });
  const admin = await db.user.findUniqueOrThrow({ where: { email: E2E_ADMIN.email } });
  await db.examDate.deleteMany({ where: { userId: admin.id } });
  await db.$disconnect();
});

/** Starts an AZ-104 mock exam, answers nothing and submits it: the results page is open. */
async function finishMock(page: Page) {
  await page.goto("/dashboard?certification=az-104");
  // The exam language is remembered: another spec may have left it in French.
  await page.getByLabel("Exam language").selectOption("en");
  await page.getByRole("button", { name: "New mock exam" }).click();
  await page.waitForURL(/\/exam\//);
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.getByTestId("timer")).toBeVisible();
  const attemptId = page.url().split("/exam/")[1]!;
  const res = await page.request.post(`/api/attempts/${attemptId}/submit`, { headers: { Origin: new URL(page.url()).origin } });
  expect(res.ok()).toBe(true);
  await page.goto(`/results/${attemptId}`);
  await expect(page.getByTestId("scaled-score")).toBeVisible();
}

test("free mock exam: a date 20 days away with the emails; the first leaves now, the next two are planned", async ({ page }) => {
  await login(page, USER);
  await finishMock(page);

  const block = page.getByTestId("exam-date");
  await expect(block.getByText("When is your AZ-104 exam?")).toBeVisible();
  const optIn = block.getByLabel("Send me these preparation emails");
  // Unticked by default, next to a link to the privacy policy.
  await expect(optIn).not.toBeChecked();
  await expect(block.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");

  const today = parisDay(new Date());
  const exam = addDays(today, 20);
  await block.getByLabel("Exam date").fill(exam);
  await optIn.check();
  await block.getByRole("button", { name: "Save" }).click();
  await expect(block.getByRole("status")).toContainText("The first email is on its way.");

  const user = await db.user.findUniqueOrThrow({ where: { email: USER.email } });
  const row = await db.examDate.findFirstOrThrow({ where: { userId: user.id }, include: { certification: true } });
  expect(row.certification.code).toBe("az-104");
  expect(row).toMatchObject({ status: "scheduled", emailsOptIn: true, optInLocale: "en", source: "free_mock_end" });
  expect(row.examDate?.toISOString().slice(0, 10)).toBe(exam);
  expect(row.optInText).toContain("Send me these preparation emails");

  // Email 1 is sent by the server's worker (logged: no SMTP in tests).
  await expect.poll(async () => (await db.emailOutbox.findFirst({ where: { examDateId: row.id, kind: "exam_prep_1" } }))?.status, { timeout: 30_000 }).toBe("sent");
  const planned = await db.emailOutbox.findMany({ where: { examDateId: row.id, status: "pending" }, orderBy: { sendAfter: "asc" } });
  expect(planned.map((e) => [e.kind, e.sendAfter.toISOString()])).toEqual([
    ["exam_prep_2", parisTime(addDays(today, 7), 9).toISOString()],
    ["exam_prep_3", parisTime(addDays(exam, -5), 9).toISOString()],
    ["exam_followup", parisTime(addDays(exam, 1), 9).toISOString()],
  ]);

  // The dashboard shows the date, the days left and the emails on.
  await page.goto("/dashboard?certification=az-104");
  await expect(page.getByTestId("upcoming-exams")).toContainText(/az-104/i);
  await expect(page.getByTestId("exam-date")).toContainText("Exam in 20 days");
  await expect(page.getByTestId("exam-date")).toContainText("Preparation emails: on");
});

test("a mock exam with full access, when a date exists: only the date and a link to change it", async ({ page }) => {
  const admin = await db.user.findUniqueOrThrow({ where: { email: E2E_ADMIN.email } });
  const az104 = await db.certification.findUniqueOrThrow({ where: { code: "az-104" } });
  const exam = addDays(parisDay(new Date()), 30);
  await db.examDate.create({ data: { userId: admin.id, certificationId: az104.id, status: "scheduled", examDate: new Date(`${exam}T00:00:00Z`), source: "dashboard" } });

  await db.attempt.deleteMany({ where: { userId: admin.id, status: "in_progress" } });
  await loginAsAdmin(page);
  await finishMock(page);
  const block = page.getByTestId("exam-date");
  await expect(block.getByTestId("exam-date-scheduled")).toContainText("Exam on");
  await expect(block.getByText("Change")).toBeVisible();
  await expect(block.getByText("When is your AZ-104 exam?")).toHaveCount(0);
  await expect(block.getByLabel("Exam date")).toBeHidden();
  // Nothing was planned: this date was given without the emails.
  expect(await db.emailOutbox.count({ where: { examDate: { userId: admin.id } } })).toBe(0);
});
