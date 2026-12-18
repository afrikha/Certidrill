/**
 * The discovery exam (lib/exam/discovery.ts) on a real PostgreSQL: every free
 * account is given the same mock exam, a full access draws as before, and a
 * question that leaves the bank is the only one replaced.
 */
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma as db } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { loadBank } from "@/lib/content/bank";
import { seedBank, seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import { createAttempt, startAttempt, submitAttempt } from "@/lib/exam/session";
import { grantFullAccess } from "./access";

const T0 = new Date("2026-12-18T09:00:00Z");
const at = (minutes: number) => new Date(T0.getTime() + minutes * 60_000);
let certificationId: string;
let n = 0;

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "attempt_item","attempt_section","attempt","entitlement","question_report","question","case_study","question_series","objective","domain","blueprint","certification","auth_account","auth_session","auth_verification_token","user" CASCADE',
  );
  const content = await loadCertification(path.resolve(__dirname, "../../content/az-104"));
  await seedReferential(db, content);
  await seedBank(db, content, await loadBank(content));
  // The whole bank, so that an exam is a choice among many questions.
  await db.question.updateMany({ data: { status: "published" } });
  await db.caseStudy.updateMany({ data: { status: "published" } });
  await db.questionSeries.updateMany({ data: { status: "published" } });
  certificationId = (await db.certification.findUniqueOrThrow({ where: { code: "az-104" } })).id;
});
afterAll(() => db.$disconnect());

/** A new account takes a mock exam; returns its questions, section by section. */
async function examOf(userId: string, minute: number) {
  const { attemptId } = await createAttempt(db, { userId, certificationCode: "az-104", locale: "en", now: at(minute) });
  await startAttempt(db, { attemptId, userId, now: at(minute) });
  await submitAttempt(db, { attemptId, userId, now: at(minute + 1) });
  const sections = await db.attemptSection.findMany({ where: { attemptId }, orderBy: { order: "asc" }, include: { items: { orderBy: { order: "asc" }, select: { questionId: true } } } });
  return sections.map((s) => ({ kind: s.kind, caseStudyId: s.caseStudyId, seriesId: s.seriesId, questions: s.items.map((i) => i.questionId) }));
}
const newAccount = async () => (await createUser(db, { email: `user${++n}@example.com` })).id;
const questions = (exam: Awaited<ReturnType<typeof examOf>>) => exam.flatMap((s) => s.questions);

describe("discovery exam", () => {
  it("is the same for every free account, and kept in discovery_exam", async () => {
    const first = await examOf(await newAccount(), 0);
    expect(questions(first).length).toBeGreaterThan(20);
    for (let i = 1; i <= 3; i++) expect(await examOf(await newAccount(), i * 10)).toEqual(first);
    const row = await db.discoveryExam.findUniqueOrThrow({ where: { certificationId } });
    expect((row.sections as { questionIds: string[] }[]).flatMap((s) => s.questionIds).sort()).toEqual(questions(first).sort());
  });

  it("is not given with a full access: the draw is the candidate's, and avoids the discovery questions once seen", async () => {
    const discovery = questions(await examOf(await newAccount(), 100));
    const paid = await newAccount();
    await grantFullAccess(db, paid);
    const exams = [questions(await examOf(paid, 110)), questions(await examOf(paid, 120))];
    for (const exam of exams) expect(exam.filter((q) => discovery.includes(q)).length).toBeLessThan(discovery.length);

    // A free account that took the discovery exam, then bought a Pass: its next exam is fresh.
    const buyer = await newAccount();
    await examOf(buyer, 130);
    await grantFullAccess(db, buyer);
    expect(questions(await examOf(buyer, 140)).filter((q) => discovery.includes(q))).toEqual([]);
  });

  it("replaces only a question that left the bank (reported by a user), for everyone after", async () => {
    const before = await examOf(await newAccount(), 200);
    const main = before.find((s) => s.kind === "main")!;
    const reported = main.questions[0]!;
    await db.question.update({ where: { id: reported }, data: { status: "needs_review" } });
    const after = await examOf(await newAccount(), 210);
    expect(questions(after)).not.toContain(reported);
    expect(questions(after)).toHaveLength(questions(before).length);
    expect(questions(after).filter((q) => questions(before).includes(q))).toHaveLength(questions(before).length - 1);
    // The same case studies and series (their place, start or end, may change).
    const groups = (exam: typeof before) => exam.filter((s) => s.kind !== "main").sort((a, b) => a.kind.localeCompare(b.kind));
    expect(groups(after)).toEqual(groups(before));
    expect(await examOf(await newAccount(), 220)).toEqual(after);
  });
  it("started at once by several free accounts, after a question left the bank, is the same for all and for the next one", async () => {
    const before = questions(await examOf(await newAccount(), 300));
    await db.question.update({ where: { id: before[0]! }, data: { status: "needs_review" } });
    const users = await Promise.all([newAccount(), newAccount(), newAccount()]);
    const exams = await Promise.all(users.map((u, i) => examOf(u, 310 + i * 2)));
    const sets = exams.map((e) => questions(e).sort());
    for (const set of sets) expect(set).toEqual(sets[0]);
    expect(sets[0]).not.toContain(before[0]);
    expect(questions(await examOf(await newAccount(), 330)).sort()).toEqual(sets[0]);
  });
});
