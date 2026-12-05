import { readdirSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { PrismaClient, type ContentStatus } from "@prisma/client";
import { hashPassword } from "../../lib/auth/password";
import { login, loginAsAdmin } from "./helpers";

/**
 * The end-of-chapter quizzes of the AWS and Kubernetes (KCNA, KCSA)
 * certifications on the production build (docs/SPECS-QUIZ-CHAPITRE.md):
 * - a KCNA quiz, single-answer only (no format rule at positions 6-10), from the end of its chapter;
 * - a SAA-C03 quiz of a chapter with more than 10 objectives (10 different ones tested), in English and in French;
 * - an AIP-C01 quiz, English-only content, in English under a French interface;
 * - no quiz of content/ left out: every quiz file is seeded with its ten questions and offered in its course outline.
 * The seed loads everything in draft and inactive: the certifications, chapters
 * and quizzes are activated and published here, then put back as they were.
 */
const db = new PrismaClient();
// Playwright runs from the repository root (playwright.config.ts).
const CONTENT = path.resolve("content");
const USERS = {
  en: { email: "e2e-quiz-aws-en@certidrill.test", password: "e2e quiz aws en password" },
  fr: { email: "e2e-quiz-aws-fr@certidrill.test", password: "e2e quiz aws fr password" },
};
const TAKEN = [
  { code: "kcna", chapter: "11-core-concepts" },
  { code: "saa-c03", chapter: "11-secure-access" },
  { code: "aip-c01", chapter: "11-solution-design" },
] as const;

/** The quiz files of a certification (one per chapter), by chapter code. */
const quizFiles = (code: string): string[] => {
  try {
    return readdirSync(path.join(CONTENT, code, "quizzes"))
      .filter((f) => f.endsWith(".yaml"))
      .map((f) => f.slice(0, -".yaml".length));
  } catch {
    return [];
  }
};
const certificationsWithQuizzes = readdirSync(CONTENT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && quizFiles(d.name).length > 0)
  .map((d) => d.name);

/** The state the seed left, put back after the tests. */
let saved: {
  certifications: { id: string; active: boolean }[];
  chapters: { id: string; status: ContentStatus }[];
  questions: { id: string; status: ContentStatus }[];
};

test.beforeAll(async () => {
  const codes = TAKEN.map((t) => t.code);
  const chapterWhere = { certification: { code: { in: codes } }, code: { in: ["00-getting-started", ...TAKEN.map((t) => t.chapter)] } };
  const questionWhere = { usage: "quiz" as const, chapter: { OR: TAKEN.map((t) => ({ code: t.chapter, certification: { code: t.code } })) } };
  saved = {
    certifications: await db.certification.findMany({ where: { code: { in: certificationsWithQuizzes } }, select: { id: true, active: true } }),
    chapters: await db.courseChapter.findMany({ where: chapterWhere, select: { id: true, status: true } }),
    questions: await db.question.findMany({ where: questionWhere, select: { id: true, status: true } }),
  };
  await db.certification.updateMany({ where: { code: { in: certificationsWithQuizzes } }, data: { active: true } });
  await db.courseChapter.updateMany({ where: chapterWhere, data: { status: "published" } });
  await db.question.updateMany({ where: questionWhere, data: { status: "published" } });
  for (const [locale, u] of Object.entries(USERS)) {
    await db.user.deleteMany({ where: { email: u.email } });
    const user = await db.user.create({ data: { email: u.email, passwordHash: await hashPassword(u.password), emailVerified: new Date(), locale } });
    for (const c of await db.certification.findMany({ where: { code: { in: codes } }, select: { id: true } })) {
      await db.entitlement.create({
        data: { userId: user.id, certificationId: c.id, source: "admin", startsAt: new Date("2000-01-01T00:00:00Z"), expiresAt: new Date("2100-01-01T00:00:00Z") },
      });
    }
  }
});

test.afterAll(async () => {
  await db.user.deleteMany({ where: { email: { in: Object.values(USERS).map((u) => u.email) } } });
  for (const c of saved.certifications) await db.certification.update({ where: { id: c.id }, data: { active: c.active } });
  for (const c of saved.chapters) await db.courseChapter.update({ where: { id: c.id }, data: { status: c.status } });
  for (const q of saved.questions) await db.question.update({ where: { id: q.id }, data: { status: q.status } });
  await db.$disconnect();
});

/** The longest run of letters and spaces of a text: found in the page however its Markdown is rendered. */
const plainRun = (text: string) => (text.match(/[\p{L} ]+/gu) ?? []).reduce((a, b) => (b.trim().length > a.length ? b.trim() : a), "");

type QuizQuestion = { id: string; type: string; answer: unknown; stem: unknown; objectiveId: string };
const quizQuestions = (code: string, chapter: string): Promise<QuizQuestion[]> =>
  db.question.findMany({
    where: { usage: "quiz", chapter: { code: chapter, certification: { code } } },
    orderBy: { quizPosition: "asc" },
    select: { id: true, type: true, answer: true, stem: true, objectiveId: true },
  });

/**
 * Takes a quiz with every answer right (single and multi questions, the only
 * formats of these certifications), checking that each question shows its
 * stem in `content` language; ends on the result.
 */
async function takeQuiz(page: Page, questions: QuizQuestion[], content: "en" | "fr", labels: { progress: (n: number) => string; validate: string; next: string; result: string }) {
  for (const [i, q] of questions.entries()) {
    const card = page.getByTestId("quiz-question");
    await expect(card).toHaveAttribute("data-position", String(i + 1));
    await expect(page.getByTestId("quiz-progress")).toHaveText(labels.progress(i + 1));
    await expect(card).toContainText(plainRun((q.stem as Record<string, string>)[content]!));
    if (q.type === "single") {
      await expect(card.locator("input[type=checkbox]")).toHaveCount(0);
      await card.locator(`input[type=radio][value="${(q.answer as { optionId: string }).optionId}"]`).check();
    } else {
      expect(q.type).toBe("multi");
      for (const id of (q.answer as { optionIds: string[] }).optionIds) await card.locator(`input[type=checkbox][value="${id}"]`).check();
    }
    await page.getByRole("button", { name: labels.validate }).click();
    await expect(page.getByTestId("quiz-verdict")).toHaveAttribute("data-passed", "true");
    await page.getByRole("button", { name: i < questions.length - 1 ? labels.next : labels.result }).click();
  }
  await expect(page.getByTestId("quiz-score")).toHaveText("10/10");
  await expect(page.getByTestId("quiz-result")).toHaveAttribute("data-passed", "true");
}

const EN = { progress: (n: number) => `Question ${n} of 10`, validate: "Validate", next: "Next question", result: "See the result" };
const FR = { progress: (n: number) => `Question ${n} sur 10`, validate: "Valider", next: "Question suivante", result: "Voir le résultat" };

test.describe.serial("chapter quizzes of AWS and Kubernetes", () => {
  test("KCNA: a single-answer quiz, from the end of its chapter", async ({ page }) => {
    const { code, chapter } = TAKEN[0];
    const questions = await quizQuestions(code, chapter);
    expect(questions).toHaveLength(10);
    expect(questions.every((q) => q.type === "single")).toBe(true);

    await login(page, USERS.en);
    await page.goto(`/course/${code}/${chapter}`);
    const box = page.getByTestId("quiz-box");
    await expect(box.getByRole("heading", { name: "Check this chapter" })).toBeVisible();
    await box.getByRole("link", { name: "Start the quiz" }).click();
    await page.waitForURL(`**/course/${code}/${chapter}/quiz`);
    await page.getByTestId("quiz-start").click();
    await takeQuiz(page, questions, "en", EN);
  });

  test("SAA-C03: a chapter of more than 10 objectives, 10 different ones tested, in English then in French", async ({ page, baseURL }) => {
    const { code, chapter } = TAKEN[1];
    const questions = await quizQuestions(code, chapter);
    expect(questions).toHaveLength(10);
    expect(new Set(questions.map((q) => q.objectiveId)).size).toBe(10);
    const chapterObjectives = await db.objective.count({ where: { courseSections: { some: { chapter: { code: chapter, certification: { code } } } } } });
    expect(chapterObjectives).toBeGreaterThan(10);

    await login(page, USERS.en);
    await page.goto(`/course/${code}/${chapter}/quiz`);
    await page.getByTestId("quiz-start").click();
    await takeQuiz(page, questions, "en", EN);

    await page.context().clearCookies();
    await page.context().addCookies([{ name: "NEXT_LOCALE", value: "fr", url: baseURL! }]);
    await login(page, USERS.fr);
    await page.goto(`/course/${code}/${chapter}`);
    await expect(page.getByTestId("english-only")).toHaveCount(0);
    await page.getByTestId("quiz-box").getByRole("link", { name: "Commencer le quiz" }).click();
    await page.waitForURL(`**/course/${code}/${chapter}/quiz`);
    await page.getByTestId("quiz-start").click();
    await takeQuiz(page, questions, "fr", FR);
  });

  test("AIP-C01: English-only content, in English under a French interface", async ({ page, baseURL }) => {
    const { code, chapter } = TAKEN[2];
    const questions = await quizQuestions(code, chapter);
    expect(questions).toHaveLength(10);

    await page.context().addCookies([{ name: "NEXT_LOCALE", value: "fr", url: baseURL! }]);
    await login(page, USERS.fr);
    await page.goto(`/course/${code}/${chapter}`);
    await page.getByTestId("quiz-box").getByRole("link", { name: "Commencer le quiz" }).click();
    await page.waitForURL(`**/course/${code}/${chapter}/quiz`);
    await expect(page.getByTestId("english-only")).toBeVisible();
    await page.getByTestId("quiz-start").click();
    await takeQuiz(page, questions, "en", FR);
  });

  test("no quiz left out: every quiz file is seeded with ten questions and offered in its outline", async ({ page }) => {
    test.setTimeout(180_000);
    await loginAsAdmin(page);
    for (const code of certificationsWithQuizzes) {
      const files = quizFiles(code).sort();
      const seeded = await db.question.groupBy({
        by: ["chapterId"],
        where: { usage: "quiz", status: { not: "retired" }, certification: { code } },
        _count: { _all: true },
        _min: { quizPosition: true },
        _max: { quizPosition: true },
      });
      const chapters = await db.courseChapter.findMany({ where: { id: { in: seeded.map((s) => s.chapterId!) } }, select: { id: true, code: true } });
      expect(chapters.map((c) => c.code).sort(), code).toEqual(files);
      for (const s of seeded) expect([s._count._all, s._min.quizPosition, s._max.quizPosition], `${code} ${chapters.find((c) => c.id === s.chapterId)?.code}`).toEqual([10, 1, 10]);

      // The administrator sees the drafts: a badge per quiz in the outline.
      await page.goto(`/course/${code}`);
      await expect(page.getByTestId("quiz-badge"), code).toHaveCount(files.length);
    }
  });
});
