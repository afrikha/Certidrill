/**
 * Exam dates and preparation e-mails (spec « date d'examen »), on a real
 * PostgreSQL: the e-mails planned from the date (B2), sent once even when the
 * worker runs twice, cancelled by an unsubscribe made after they were planned,
 * planned again when the date changes, tried three more times then failed,
 * deleted with the account; the "not booked yet" e-mails N1 and N2 (B6); the
 * answer to the e-mail after the exam (C) and the back-office totals (D).
 */
import path from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { prisma as db } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { loadBank } from "@/lib/content/bank";
import { loadCourse } from "@/lib/content/course";
import { seedBank, seedCourse, seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import { drainOutbox, type Mail } from "@/lib/email/outbox";
import { ExamDateError, examDatesOf, followUpTarget, followUpToken, markUnknownResults, recordFollowUp, RESULT_PURPOSE, saveExamDate, stopEmails, UNSUBSCRIBE_PURPOSE, type SaveExamDateInput } from "@/lib/exam-dates";
import { examDateStats } from "@/lib/exam-dates/admin";
import { readToken, signToken } from "@/lib/security/signed-token";
import { POST as oneClick } from "@/app/api/exam-dates/unsubscribe/route";
import { publishSampleBank } from "./sample-bank";
import { grantFullAccess, playHalf } from "./access";

// The referential as it is, unless a test replaces the facts of the certification (B6: no passing score).
const facts = vi.hoisted(() => ({ override: undefined as unknown }));
vi.mock("@/lib/certification-data", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/certification-data")>();
  return { ...actual, examFactsOf: (code: string) => (facts.override === undefined ? actual.examFactsOf(code) : facts.override) };
});

const BASE = "http://localhost:3000";
// 11:00 in Paris; the exam 20 days later.
const T0 = new Date("2027-03-01T10:00:00Z");
const EXAM = "2027-03-21";
const at = (days: number, hourUtc = 10) => new Date(Date.UTC(2027, 2, 1 + days, hourUtc));

let n = 0;
async function user(options: { full?: boolean; locale?: "en" | "fr" } = {}) {
  const u = await createUser(db, { email: `exam-date-${++n}@example.com`, locale: options.locale ?? "en" });
  await db.user.update({ where: { id: u.id }, data: { emailVerified: new Date() } });
  if (options.full) await grantFullAccess(db, u.id);
  return u.id;
}

const save = (userId: string, overrides: Partial<SaveExamDateInput> = {}) =>
  saveExamDate(db, {
    userId,
    certificationCode: "az-104",
    choice: { status: "scheduled", date: EXAM },
    optIn: true,
    locale: "en",
    consentText: "Send me these preparation emails",
    currency: "eur",
    source: "free_mock_end",
    now: T0,
    ...overrides,
  });

async function drain(now: Date, sender?: (m: Mail) => Promise<void>) {
  const mails: Mail[] = [];
  const result = await drainOutbox(db, { now, base: BASE, sender: sender ?? (async (m) => void mails.push(m)) });
  return { mails: mails.filter((m) => m.kind.startsWith("exam_")), result };
}

const rows = (userId: string) => db.emailOutbox.findMany({ where: { userId }, orderBy: [{ sendAfter: "asc" }, { createdAt: "asc" }] });

beforeAll(async () => {
  process.env.AUTH_SECRET = "exam-dates-test-secret";
  await db.$executeRawUnsafe(
    'TRUNCATE "exam_dates","email_outbox","entitlement","course_progress","course_section","course_chapter","course_module","attempt_item","attempt_section","attempt","question_report","question","case_study","question_series","objective","domain","blueprint","certification","auth_account","auth_session","auth_verification_token","user" CASCADE',
  );
  const content = await loadCertification(path.resolve(__dirname, "../../content/az-104"));
  await seedReferential(db, content);
  await seedBank(db, content, await loadBank(content));
  await publishSampleBank(db);
  await seedCourse(db, content, await loadCourse(content));
  await db.courseChapter.updateMany({ data: { status: "published" } });
});
beforeEach(async () => {
  // Every test drains the outbox at its own dates: nothing left from another test.
  await db.emailOutbox.deleteMany({});
});
afterAll(() => db.$disconnect());

describe("planning (B2)", () => {
  it("plans e-mail 1 now, e-mail 2 a week later and e-mail 3 five days before, at 9:00 in Paris, then the e-mail after the exam", async () => {
    const userId = await user({ full: true });
    const saved = await save(userId);
    expect(saved).toMatchObject({ status: "scheduled", examDate: EXAM, emails: true, planned: 3, sendsNow: true });
    expect((await rows(userId)).map((r) => [r.kind, r.sendAfter.toISOString(), r.status])).toEqual([
      ["exam_prep_1", T0.toISOString(), "pending"],
      ["exam_prep_2", "2027-03-08T08:00:00.000Z", "pending"],
      ["exam_prep_3", "2027-03-16T08:00:00.000Z", "pending"],
      ["exam_followup", "2027-03-22T08:00:00.000Z", "pending"],
    ]);
    const stored = await db.examDate.findFirstOrThrow({ where: { userId } });
    expect(stored).toMatchObject({ emailsOptIn: true, optInAt: T0, optInLocale: "en", optInText: "Send me these preparation emails", source: "free_mock_end" });
  });

  it("records a date without the box ticked, and plans no e-mail", async () => {
    const userId = await user();
    expect(await save(userId, { optIn: false })).toMatchObject({ emails: false, planned: 0 });
    expect(await rows(userId)).toEqual([]);
    expect((await examDatesOf(db, userId)).get("az-104")).toEqual({ certification: "az-104", status: "scheduled", examDate: EXAM, emails: false });
  });

  it("refuses a date outside tomorrow … twelve months, or no date", async () => {
    const userId = await user();
    await expect(save(userId, { choice: { status: "scheduled", date: "2027-03-01" } })).rejects.toThrow(ExamDateError);
    await expect(save(userId, { choice: { status: "scheduled", date: "2028-03-02" } })).rejects.toMatchObject({ code: "date_out_of_range" });
    await expect(save(userId, { choice: { status: "scheduled", date: "2027-02-30" } })).rejects.toMatchObject({ code: "invalid_date" });
    await expect(save(userId, { choice: { status: "scheduled", date: "" } })).rejects.toMatchObject({ code: "missing_date" });
    await expect(save(userId, { certificationCode: "nope-000" })).rejects.toMatchObject({ code: "unknown_certification" });
    expect(await save(userId, { choice: { status: "scheduled", date: "2028-03-01" } })).toMatchObject({ examDate: "2028-03-01" });
  });
});

describe("sending (B1, B5)", () => {
  it("sends e-mail 1 once, even when the worker runs twice or two workers run at once", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId);
    await save(userId);
    const [a, b] = await Promise.all([drain(T0), drain(T0)]);
    const again = await drain(new Date(T0.getTime() + 60_000));
    expect([...a.mails, ...b.mails, ...again.mails].map((m) => m.kind)).toEqual(["exam_prep_1"]);
    expect((await rows(userId)).find((r) => r.kind === "exam_prep_1")).toMatchObject({ status: "sent", attempts: 1 });
  });

  it("e-mail 1: every domain weakest first with its weight, the correction, the reason and a one-click unsubscribe; no question text", async () => {
    const userId = await user({ full: true });
    const attemptId = await playHalf(db, userId);
    await save(userId);
    const [mail] = (await drain(T0)).mails;
    const domains = await db.domain.findMany({ select: { title: true } });
    expect(mail!.message.subject).toMatch(/^Your AZ-104 breakdown: (\d+ domains? to work on|every domain above the pass mark)$/);
    for (const d of domains) expect(mail!.message.text).toContain((d.title as { en: string }).en);
    expect(mail!.message.text).toMatch(/% of the exam/);
    expect(mail!.message.text).toContain(`${BASE}/results/${attemptId}/review`);
    expect(mail!.message.text).toContain("You get this e-mail because you gave your AZ-104 exam date on Certidrill.");
    // A subscriber (full access) gets no offer line.
    expect(mail!.message.text).not.toContain("Full access to AZ-104");
    expect(mail!.headers).toMatchObject({ "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" });
    const unsubscribe = /<([^>]+)>/.exec(mail!.headers!["List-Unsubscribe"]!)![1]!;
    expect(readToken(UNSUBSCRIBE_PURPOSE, new URL(unsubscribe).searchParams.get("t"))).toMatch(/:exam_prep_1$/);
    // Domains, scores and chapter titles only: no stem of the questions of the exam.
    const items = await db.attemptItem.findMany({ where: { attemptId }, select: { question: { select: { stem: true } } } });
    for (const { question } of items) {
      const stem = (question.stem as { en: string }).en.slice(0, 40);
      expect(mail!.message.html).not.toContain(stem);
    }
  });

  it("orders the domains weakest first, as the scores say", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId);
    await save(userId);
    const [mail] = (await drain(T0)).mails;
    const scores = [...mail!.message.text.matchAll(/: (\d+) \/ 1000/g)].map((m) => Number(m[1]));
    expect(scores.length).toBeGreaterThan(1);
    expect([...scores].sort((a, b) => a - b)).toEqual(scores);
  });

  it("adds the offer line, with the real price, for a user without full access", async () => {
    const userId = await user();
    await save(userId);
    const [mail] = (await drain(T0)).mails;
    expect(mail!.message.text).toMatch(/Full access to AZ-104: €\d+\.\d{2} (a month|for \d+ days)\./);
    expect(mail!.message.text).toContain(`${BASE}/offer?certification=az-104`);
  });

  it("e-mail 2: the weakest domain, its score and up to three chapters of the course", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId);
    await save(userId);
    await drain(T0);
    const { mails } = await drain(new Date("2027-03-08T08:00:00Z"));
    expect(mails.map((m) => m.kind)).toEqual(["exam_prep_2"]);
    expect(mails[0]!.message.subject).toMatch(/^AZ-104: your weakest domain is .+/);
    const chapters = [...mails[0]!.message.text.matchAll(/^- .+: (http\S+)$/gm)].map((m) => m[1]!);
    expect(chapters.length).toBeGreaterThan(0);
    expect(chapters.length).toBeLessThanOrEqual(3);
    for (const url of chapters) expect(url).toMatch(new RegExp(`^${BASE}/course/az-104/[\\w-]+$`));
  });

  it("e-mail 3: the date, a full mock exam, the weakest domain of the last mock exam; in French when the date was given in French", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId);
    await save(userId, { locale: "fr" });
    await drain(T0);
    await drain(new Date("2027-03-08T08:00:00Z"));
    const { mails } = await drain(new Date("2027-03-16T08:00:00Z"));
    expect(mails.map((m) => m.kind)).toEqual(["exam_prep_3"]);
    expect(mails[0]!.message.subject).toBe("AZ-104 dans 5 jours : dernière vérification");
    expect(mails[0]!.message.text).toContain("21 mars 2027");
    expect(mails[0]!.message.text).toContain("Domaine le plus faible à votre dernier examen blanc");
  });

  it("tries a failed e-mail three more times, spaced, then marks it failed", async () => {
    const userId = await user();
    await save(userId);
    const failing = async () => {
      throw new Error("SMTP down");
    };
    let now = T0;
    for (let i = 0; i < 4; i++) {
      await drain(now, failing);
      const row = (await rows(userId)).find((r) => r.kind === "exam_prep_1")!;
      expect(row.attempts).toBe(i + 1);
      now = row.sendAfter;
    }
    expect((await rows(userId)).find((r) => r.kind === "exam_prep_1")).toMatchObject({ status: "failed", lastError: "SMTP down" });
  });
});

describe("changes and stops (B3, B4)", () => {
  it("stops before sending: an unsubscribe made after planning cancels the e-mails planned, and one already due is skipped", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId);
    await save(userId);
    await drain(T0);
    const exam = await db.examDate.findFirstOrThrow({ where: { userId } });
    // A row already taken by a worker (pending) when the unsubscribe arrives is checked again when composed.
    await db.emailOutbox.updateMany({ where: { userId, kind: "exam_prep_2" }, data: { status: "pending" } });
    const response = await oneClick(new Request(`${BASE}/api/exam-dates/unsubscribe?t=${encodeURIComponent(signToken(UNSUBSCRIBE_PURPOSE, `${exam.id}:exam_prep_1`))}`, { method: "POST", body: "List-Unsubscribe=One-Click" }));
    expect(response.status).toBe(204);
    expect(await db.examDate.findUniqueOrThrow({ where: { id: exam.id } })).toMatchObject({ emailsOptIn: false, optOutVia: "exam_prep_1" });
    // Planned again as pending behind the unsubscribe's back: still not sent.
    await db.emailOutbox.updateMany({ where: { userId, kind: "exam_prep_2" }, data: { status: "pending" } });
    const { mails } = await drain(new Date("2027-03-30T08:00:00Z"));
    expect(mails).toEqual([]);
    expect((await rows(userId)).filter((r) => r.kind !== "exam_prep_1").every((r) => r.status === "skipped")).toBe(true);
  });

  it("refuses a forged or reused unsubscribe token", async () => {
    const response = await oneClick(new Request(`${BASE}/api/exam-dates/unsubscribe?t=abc.def`, { method: "POST" }));
    expect(response.status).toBe(400);
    const userId = await user();
    await save(userId);
    const exam = await db.examDate.findFirstOrThrow({ where: { userId } });
    // A token of the e-mail after the exam is not an unsubscribe token.
    const other = signToken(RESULT_PURPOSE, exam.id);
    expect((await oneClick(new Request(`${BASE}/api/exam-dates/unsubscribe?t=${encodeURIComponent(other)}`, { method: "POST" }))).status).toBe(400);
  });

  it("two answers sent at the same moment (double click, two tabs) plan each e-mail once", async () => {
    for (const fresh of [true, false]) {
      const userId = await user();
      if (!fresh) await save(userId, { optIn: false });
      const results = await Promise.allSettled(Array.from({ length: 4 }, (_, i) => save(userId, { now: new Date(T0.getTime() + i) })));
      expect(results.map((r) => r.status)).toEqual(["fulfilled", "fulfilled", "fulfilled", "fulfilled"]);
      const pending = await db.emailOutbox.findMany({ where: { userId, status: "pending" }, select: { kind: true } });
      const kinds = pending.map((p) => p.kind).sort();
      expect(kinds, fresh ? "first answer" : "answer changed").toEqual([...new Set(kinds)]);
      expect(kinds).toContain("exam_followup");
    }
  });

  it("plans again from a new date, without sending again the e-mails already sent", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId);
    await save(userId);
    await drain(T0);
    // Three days later the exam moves to ten days from then.
    const later = at(3);
    const saved = await save(userId, { choice: { status: "scheduled", date: "2027-03-14" }, now: later });
    expect(saved).toMatchObject({ planned: 2, sendsNow: false });
    const list = await rows(userId);
    expect(list.filter((r) => r.status === "pending").map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([
      ["exam_prep_2", "2027-03-06T08:00:00.000Z"],
      ["exam_prep_3", "2027-03-09T08:00:00.000Z"],
      ["exam_followup", "2027-03-15T08:00:00.000Z"],
    ]);
    expect(list.filter((r) => r.kind === "exam_prep_1").map((r) => r.status)).toEqual(["sent"]);
    expect(list.filter((r) => r.status === "skipped").map((r) => r.kind).sort()).toEqual(["exam_followup", "exam_prep_2", "exam_prep_3"]);
  });

  it.each([
    ["not booked, box unticked", { choice: { status: "not_booked" }, optIn: false }],
    ["rather not say", { choice: { status: "declined" } }],
    ["box unticked", { optIn: false }],
  ] as const)("cancels every e-mail to come: %s", async (_label, change) => {
    const userId = await user();
    await save(userId);
    await save(userId, { ...change, now: at(1) } as Partial<SaveExamDateInput>);
    expect((await rows(userId)).filter((r) => r.status === "pending")).toEqual([]);
    const { mails } = await drain(new Date("2027-04-30T08:00:00Z"));
    expect(mails).toEqual([]);
  });

  it("keeps the proof of consent, and when and how it was withdrawn", async () => {
    const userId = await user();
    await save(userId);
    await save(userId, { optIn: false, now: at(1) });
    expect(await db.examDate.findFirstOrThrow({ where: { userId } })).toMatchObject({ optInAt: T0, optInText: "Send me these preparation emails", optOutAt: at(1), optOutVia: "form" });
  });

  it("sends nothing of the series once the exam day has passed", async () => {
    const userId = await user();
    await save(userId);
    await db.examDate.updateMany({ where: { userId }, data: { examDate: new Date("2027-03-02T00:00:00Z") } });
    await db.emailOutbox.updateMany({ where: { userId, kind: { startsWith: "exam_prep" } }, data: { payload: { examDate: "2027-03-02" } } });
    const { mails } = await drain(new Date("2027-03-20T08:00:00Z"));
    expect(mails.map((m) => m.kind)).not.toContain("exam_prep_3");
    expect(mails.map((m) => m.kind)).not.toContain("exam_prep_2");
  });

  it("stops every certification at once from the « all » choice", async () => {
    const userId = await user();
    await save(userId);
    const exam = await db.examDate.findFirstOrThrow({ where: { userId } });
    expect(await stopEmails(db, { examDateId: exam.id, all: true, via: "exam_prep_1", now: at(1) })).toEqual({ certifications: ["az-104"] });
    expect(await db.examDate.findUniqueOrThrow({ where: { id: exam.id } })).toMatchObject({ emailsOptIn: false, optOutVia: "all" });
    // A second click stops nothing more, and says so by naming no certification.
    expect(await stopEmails(db, { examDateId: exam.id, all: true, via: "exam_prep_1", now: at(2) })).toEqual({ certifications: [] });
  });

  it("names only the certifications whose e-mails were on", async () => {
    const userId = await user();
    await save(userId);
    const other = await db.certification.create({ data: { code: "zz-900", title: "Other", vendor: "Test" } });
    await db.examDate.create({ data: { userId, certificationId: other.id, status: "not_booked", source: "dashboard" } });
    const exam = await db.examDate.findFirstOrThrow({ where: { userId, certificationId: { not: other.id } } });
    expect(await stopEmails(db, { examDateId: exam.id, all: true, via: "exam_prep_1", now: at(1) })).toEqual({ certifications: ["az-104"] });
    await db.certification.delete({ where: { id: other.id } });
  });

  it("deletes the exam date and its e-mails with the account", async () => {
    const userId = await user();
    await save(userId);
    await db.user.delete({ where: { id: userId } });
    expect(await db.examDate.count({ where: { userId } })).toBe(0);
    expect(await db.emailOutbox.count({ where: { userId } })).toBe(0);
  });
});

describe("not booked yet (B6)", () => {
  const notBooked = (userId: string, overrides: Partial<SaveExamDateInput> = {}) => save(userId, { choice: { status: "not_booked" }, ...overrides });
  const markSent = (id: string, sentAt: Date) => db.emailOutbox.update({ where: { id }, data: { status: "sent", sentAt, attempts: 1 } });

  it("with the box ticked, plans N1 two days later and N2 fourteen days after N1, at 9:00 in Paris", async () => {
    const userId = await user();
    const saved = await notBooked(userId);
    expect(saved).toMatchObject({ status: "not_booked", examDate: null, emails: true, planned: 2, sendsNow: false });
    expect((await rows(userId)).map((r) => [r.kind, r.sendAfter.toISOString(), r.status])).toEqual([
      ["exam_nb_1", "2027-03-03T08:00:00.000Z", "pending"],
      ["exam_nb_2", "2027-03-17T08:00:00.000Z", "pending"],
    ]);
    const row = await db.examDate.findFirstOrThrow({ where: { userId } });
    expect(row).toMatchObject({ emailsOptIn: true, optInText: "Send me these preparation emails", notBookedAt: T0, bookedAt: null });
  });

  it("after a date, « not booked yet » with the box ticked cancels the dated e-mails and plans N1 and N2", async () => {
    const userId = await user();
    await save(userId);
    await notBooked(userId, { now: at(1) });
    expect((await rows(userId)).filter((r) => r.status === "pending").map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([
      ["exam_nb_1", "2027-03-04T08:00:00.000Z"],
      ["exam_nb_2", "2027-03-18T08:00:00.000Z"],
    ]);
  });

  it("without the box ticked, records « not booked yet » and plans nothing", async () => {
    const userId = await user();
    expect(await notBooked(userId, { optIn: false })).toMatchObject({ status: "not_booked", emails: false, planned: 0 });
    expect(await rows(userId)).toEqual([]);
  });

  it("answering « not booked yet » again keeps the series: N1 not moved, nor sent twice", async () => {
    const userId = await user();
    await notBooked(userId);
    await notBooked(userId, { now: at(1) });
    expect((await rows(userId)).filter((r) => r.status === "pending").map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([
      ["exam_nb_1", "2027-03-03T08:00:00.000Z"],
      ["exam_nb_2", "2027-03-17T08:00:00.000Z"],
    ]);
    const n1 = (await rows(userId)).find((r) => r.kind === "exam_nb_1" && r.status === "pending")!;
    await markSent(n1.id, at(2, 8));
    await notBooked(userId, { now: at(5) });
    const pending = (await rows(userId)).filter((r) => r.status === "pending");
    expect(pending.map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([["exam_nb_2", "2027-03-17T08:00:00.000Z"]]);
  });

  it("a date given between N1 and N2 cancels N2 and starts the dated series, without e-mail 1 when N1 went within three days", async () => {
    const userId = await user();
    await notBooked(userId);
    const n1 = (await rows(userId)).find((r) => r.kind === "exam_nb_1")!;
    await markSent(n1.id, at(2, 8));
    // Two days after N1, an exam 30 days ahead: the series starts with e-mail 2, a week after N1.
    const saved = await save(userId, { choice: { status: "scheduled", date: "2027-04-03" }, now: at(4) });
    expect(saved).toMatchObject({ status: "scheduled", sendsNow: false });
    expect((await rows(userId)).map((r) => [r.kind, r.status, r.sendAfter.toISOString()])).toEqual([
      ["exam_nb_1", "sent", "2027-03-03T08:00:00.000Z"],
      ["exam_prep_2", "pending", "2027-03-10T08:00:00.000Z"],
      ["exam_nb_2", "skipped", "2027-03-17T08:00:00.000Z"],
      ["exam_prep_3", "pending", "2027-03-29T07:00:00.000Z"],
      ["exam_followup", "pending", "2027-04-04T07:00:00.000Z"],
    ]);
    expect(await db.examDate.findFirstOrThrow({ where: { userId } })).toMatchObject({ notBookedAt: T0, bookedAt: at(4) });
  });

  it("with a short delay after a recent N1, the series starts with e-mail 3", async () => {
    const userId = await user();
    await notBooked(userId);
    const n1 = (await rows(userId)).find((r) => r.kind === "exam_nb_1")!;
    await markSent(n1.id, at(2, 8));
    await save(userId, { choice: { status: "scheduled", date: "2027-03-10" }, now: at(3) });
    expect((await rows(userId)).filter((r) => r.status === "pending").map((r) => r.kind)).toEqual(["exam_prep_3", "exam_followup"]);
  });

  it("an N1 sent more than three days before the date does not replace e-mail 1", async () => {
    const userId = await user();
    await notBooked(userId);
    const n1 = (await rows(userId)).find((r) => r.kind === "exam_nb_1")!;
    await markSent(n1.id, at(2, 8));
    const saved = await save(userId, { choice: { status: "scheduled", date: "2027-04-03" }, now: at(6) });
    expect(saved.sendsNow).toBe(true);
    expect((await rows(userId)).filter((r) => r.status === "pending").map((r) => r.kind)).toEqual(["exam_prep_1", "exam_prep_2", "exam_prep_3", "exam_followup"]);
  });

  it("stops the series on « I'd rather not say », an unticked box or an unsubscribe", async () => {
    for (const stop of ["declined", "untick", "unsubscribe"] as const) {
      const userId = await user();
      await notBooked(userId);
      const row = await db.examDate.findFirstOrThrow({ where: { userId } });
      if (stop === "declined") await save(userId, { choice: { status: "declined" }, now: at(1) });
      if (stop === "untick") await notBooked(userId, { optIn: false, now: at(1) });
      if (stop === "unsubscribe") await stopEmails(db, { examDateId: row.id, all: false, via: "exam_nb_1", now: at(1) });
      expect((await rows(userId)).map((r) => r.status), stop).toEqual(["skipped", "skipped"]);
    }
  });

  it("sends N1 two days later: the free mock exam by domain, compared to the official passing score, the weakest domain, the booking page and the date link", async () => {
    const userId = await user();
    await playHalf(db, userId, new Date("2027-02-27T10:00:00Z"));
    await notBooked(userId);
    expect((await drain(at(1, 12))).mails).toEqual([]);
    const [n1] = (await drain(at(2, 8))).mails;
    expect(n1!.kind).toBe("exam_nb_1");
    expect(n1!.message.subject).toBe("Your AZ-104 breakdown before you book the exam");
    expect(n1!.message.text).toMatch(/Your mock exam score: \d+%\. Passing score of the official exam: 700 \(out of 1,000\)\. The two don't compare exactly/);
    expect(n1!.message.text).toMatch(/Your weakest domain: .+ \(\d+%\)\./);
    expect(n1!.message.text).toContain("https://learn.microsoft.com/en-us/credentials/certifications/schedule-through-pearson-vue?examUid=exam.AZ-104");
    expect(n1!.message.text).toContain(`${BASE}/dashboard?certification=az-104#exam-date`);
    expect(n1!.message.text).toContain("You get this e-mail because you told Certidrill your AZ-104 exam is not booked yet.");
    const unsubscribe = /<([^>]+)>/.exec(n1!.headers!["List-Unsubscribe"]!)![1]!;
    expect(readToken(UNSUBSCRIBE_PURPOSE, new URL(unsubscribe).searchParams.get("t"))).toMatch(/:exam_nb_1$/);
    // Sent once, even when the worker runs again.
    expect((await drain(at(2, 9))).mails).toEqual([]);
  });

  it("a certification without a passing score in the referential: N1 goes, with the scores by domain and no comparison", async () => {
    const userId = await user();
    await playHalf(db, userId, new Date("2027-02-27T10:00:00Z"));
    await notBooked(userId);
    facts.override = null;
    try {
      const [n1] = (await drain(at(2, 8))).mails;
      expect(n1!.kind).toBe("exam_nb_1");
      expect(n1!.message.text).toMatch(/% of the exam: \d+%/);
      expect(n1!.message.text).not.toContain("Passing score");
      expect(n1!.message.text).not.toContain("Book the exam");
    } finally {
      facts.override = undefined;
    }
  });

  it("N2, fourteen days after N1: the last mock exam, its change since the free one, and the date link; nothing after", async () => {
    const userId = await user({ full: true });
    await playHalf(db, userId, new Date("2027-02-20T10:00:00Z"));
    await notBooked(userId);
    await drain(at(2, 8));
    await playHalf(db, userId, at(10));
    const [n2] = (await drain(at(16, 8))).mails;
    expect(n2!.kind).toBe("exam_nb_2");
    expect(n2!.message.text).toMatch(/Last mock exam: \d+%/);
    expect(n2!.message.text).toMatch(/First mock exam: \d+%/);
    expect(n2!.message.text).toMatch(/Change: (No change|[+−]\d+ points?)/);
    expect(n2!.message.text).toContain(`${BASE}/dashboard?certification=az-104#exam-date`);
    expect((await drain(new Date("2027-06-01T08:00:00Z"))).mails).toEqual([]);
  });

  it("a date entered between N1 and N2: N2 never goes, the dated series starts with e-mail 2, e-mail 1 not sent twice", async () => {
    const userId = await user();
    await playHalf(db, userId, new Date("2027-02-27T10:00:00Z"));
    await notBooked(userId);
    expect((await drain(at(2, 8))).mails.map((m) => m.kind)).toEqual(["exam_nb_1"]);
    await save(userId, { choice: { status: "scheduled", date: "2027-04-03" }, now: at(4) });
    const sent: string[] = [];
    for (const day of ["2027-03-10", "2027-03-17", "2027-03-29", "2027-04-04"]) sent.push(...(await drain(new Date(`${day}T08:00:00Z`))).mails.map((m) => m.kind));
    expect(sent).toEqual(["exam_prep_2", "exam_prep_3", "exam_followup"]);
  });

  it("an N1 planned for a stretch that ended is skipped, even if the answer is « not booked yet » again", async () => {
    const userId = await user();
    await notBooked(userId);
    const [n1] = await rows(userId);
    await save(userId, { choice: { status: "declined" }, now: at(1) });
    // A row left pending (a worker that had locked it before the cancel): its stretch is over.
    await db.emailOutbox.update({ where: { id: n1!.id }, data: { status: "pending", lastError: null } });
    await notBooked(userId, { now: at(1, 11) });
    const kinds = (await drain(at(3, 8))).mails.map((m) => m.kind);
    expect(kinds).toEqual(["exam_nb_1"]);
  });

  it("counts as « not booked, then booked » only a date given right after « not booked yet », not after « I'd rather not say »", async () => {
    const userId = await user();
    await notBooked(userId, { optIn: false });
    await save(userId, { choice: { status: "declined" }, now: at(1) });
    await save(userId, { choice: { status: "scheduled", date: "2027-04-03" }, now: at(2) });
    expect(await db.examDate.findFirstOrThrow({ where: { userId } })).toMatchObject({ status: "scheduled", bookedAt: null });
  });

  it("ticking the box later, still not booked, starts N1 two days after", async () => {
    const userId = await user();
    await notBooked(userId, { optIn: false });
    await notBooked(userId, { now: at(10) });
    expect((await rows(userId)).map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([
      ["exam_nb_1", "2027-03-13T08:00:00.000Z"],
      ["exam_nb_2", "2027-03-27T08:00:00.000Z"],
    ]);
    expect(await db.examDate.findFirstOrThrow({ where: { userId } })).toMatchObject({ notBookedAt: T0 });
  });
});

describe("after the exam (C)", () => {
  it("asks the day after, with three signed answers; passed, failed or not taken yet update the status", async () => {
    const userId = await user();
    await save(userId);
    await db.emailOutbox.updateMany({ where: { userId, kind: { startsWith: "exam_prep" } }, data: { status: "skipped" } });
    expect((await drain(new Date("2027-03-21T20:00:00Z"))).mails).toEqual([]);
    const { mails } = await drain(new Date("2027-03-22T08:00:00Z"));
    expect(mails.map((m) => m.kind)).toEqual(["exam_followup"]);
    expect(mails[0]!.message.subject).toBe("How did your AZ-104 exam go?");
    const links = [...mails[0]!.message.text.matchAll(/(http\S+exam-result\S+)/g)].map((m) => new URL(m[1]!));
    expect(links.map((l) => l.searchParams.get("r"))).toEqual(["passed", "failed", "not_taken"]);
    const token = links[0]!.searchParams.get("t");
    const id = readToken(RESULT_PURPOSE, token)!.split(":")[0]!;
    const after = new Date("2027-03-22T10:00:00Z");
    // Not before the exam day is over, nor more than 30 days after it (Paris time).
    expect(await recordFollowUp(db, { token, answer: "passed", now: new Date("2027-03-21T12:00:00Z") })).toBeNull();
    expect(await recordFollowUp(db, { token, answer: "passed", now: new Date("2027-04-21T12:00:00Z") })).toBeNull();
    expect(await followUpTarget(db, token, new Date("2027-04-20T21:00:00Z"))).not.toBeNull();
    expect(await recordFollowUp(db, { token, answer: "failed", now: after })).toEqual({ certification: "az-104", status: "failed" });
    expect(await recordFollowUp(db, { token, answer: "not_taken", now: after })).toEqual({ certification: "az-104", status: "not_booked" });
    expect(await db.examDate.findUniqueOrThrow({ where: { id } })).toMatchObject({ status: "not_booked", examDate: null, followUpAnswer: "not_taken" });
    // Once the date is gone, the same link changes nothing.
    expect(await recordFollowUp(db, { token, answer: "passed", now: after })).toBeNull();
  });

  it("a new date after a past exam (not this time, not taken yet) starts a new series, the e-mail of the day after included", async () => {
    for (const answer of ["failed", "not_taken"] as const) {
      const userId = await user();
      await save(userId);
      expect((await drain(T0)).mails.map((m) => m.kind)).toEqual(["exam_prep_1"]);
      await db.emailOutbox.updateMany({ where: { userId, status: "pending", kind: { startsWith: "exam_prep" } }, data: { status: "skipped" } });
      const { mails } = await drain(new Date("2027-03-22T08:00:00Z"));
      expect(mails.map((m) => m.kind)).toEqual(["exam_followup"]);
      const token = [...mails[0]!.message.text.matchAll(/(http\S+exam-result\S+)/g)].map((m) => new URL(m[1]!))[0]!.searchParams.get("t");
      expect(await recordFollowUp(db, { token, answer, now: new Date("2027-03-22T10:00:00Z") })).not.toBeNull();
      // A new date, 45 days later: the three e-mails and the one of the day after, as for a first date.
      const later = at(26);
      const result = await save(userId, { choice: { status: "scheduled", date: "2027-05-10" }, now: later });
      expect(result, answer).toMatchObject({ planned: 3, sendsNow: true });
      const pending = await db.emailOutbox.findMany({ where: { userId, status: "pending" }, select: { kind: true }, orderBy: { sendAfter: "asc" } });
      expect(pending.map((p) => p.kind), answer).toEqual(["exam_prep_1", "exam_prep_2", "exam_prep_3", "exam_followup"]);
    }
  });

  it("a past exam left without an answer 30 days after it becomes « result unknown », counted apart; an answer within 30 days keeps it", async () => {
    await db.examDate.deleteMany({});
    const silent = await user();
    const answered = await user();
    await save(silent);
    await save(answered);
    const row = await db.examDate.findFirstOrThrow({ where: { userId: answered } });
    await recordFollowUp(db, { token: followUpToken(row.id, EXAM), answer: "passed", now: new Date("2027-03-22T10:00:00Z") });
    // The 30th day after the exam: the links still answer, nothing changes.
    expect(await markUnknownResults(db, new Date("2027-04-20T10:00:00Z"))).toBe(0);
    expect(await markUnknownResults(db, new Date("2027-04-21T10:00:00Z"))).toBe(1);
    expect((await db.examDate.findFirstOrThrow({ where: { userId: silent } })).status).toBe("unknown_result");
    expect((await db.examDate.findFirstOrThrow({ where: { userId: answered } })).status).toBe("passed");
    expect((await examDateStats(db, { now: new Date("2027-04-21T10:00:00Z") })).certifications[0]).toMatchObject({ unknown: 1, passed: 1 });
  });

  it("an old follow-up link does not touch a new date nor its planned e-mails", async () => {
    const userId = await user();
    await save(userId);
    const exam = await db.examDate.findFirstOrThrow({ where: { userId } });
    const old = followUpToken(exam.id, EXAM);
    // Ten days after the first exam, a new date is given, with the e-mails.
    const later = at(30);
    await save(userId, { choice: { status: "scheduled", date: "2027-05-10" }, now: later });
    const planned = await db.emailOutbox.count({ where: { userId, status: "pending" } });
    expect(planned).toBeGreaterThan(0);
    for (const answer of ["passed", "failed", "not_taken"] as const) {
      expect(await recordFollowUp(db, { token: old, answer, now: later })).toBeNull();
    }
    expect(await db.examDate.findUniqueOrThrow({ where: { id: exam.id } })).toMatchObject({ status: "scheduled", followUpAnswer: null });
    expect((await db.examDate.findUniqueOrThrow({ where: { id: exam.id } })).examDate?.toISOString().slice(0, 10)).toBe("2027-05-10");
    expect(await db.emailOutbox.count({ where: { userId, status: "pending" } })).toBe(planned);
    // A forged date in a token signed for another purpose is refused too.
    expect(await recordFollowUp(db, { token: signToken(UNSUBSCRIBE_PURPOSE, `${exam.id}:2027-05-10`), answer: "passed", now: at(71) })).toBeNull();
  });
});

describe("back-office totals (D)", () => {
  it("counts dates, consents, exams within 7/30/90 days, answers and e-mails; no personal data", async () => {
    await db.examDate.deleteMany({});
    await db.attempt.deleteMany({});
    const a = await user();
    const b = await user();
    const c = await user();
    await save(a, { choice: { status: "scheduled", date: "2027-03-05" } });
    await save(b, { choice: { status: "scheduled", date: "2027-04-20" }, optIn: false });
    await save(c, { choice: { status: "declined" } });
    await drain(T0);
    const stats = await examDateStats(db, { now: T0 });
    expect(stats.certifications).toEqual([
      {
        code: "az-104", dates: 2, optIn: 1, within: { 7: 1, 30: 1, 90: 2 }, notBooked: 0, declined: 1, passed: 0, failed: 0, notTaken: 0, unknown: 0,
        bookedAfterNotBooked: 0, medianDaysToBook: null, freeMocks: 0, noAnswer: 0,
      },
    ]);
    expect(stats.booked).toEqual({ count: 0, medianDays: null });
    expect(stats.weeks[0]).toEqual({ start: "2027-03-01", count: 1 });
    expect(stats.weeks.reduce((s, w) => s + w.count, 0)).toBe(2);
    expect(stats.emails.find((e) => e.kind === "exam_prep_1")).toMatchObject({ sent: 1, failed: 0 });
    expect(JSON.stringify(stats)).not.toMatch(/@example\.com/);
  });

  it("counts the « not booked yet » that gave a date later and the median delay, the mock exams finished without an answer, and N1 and N2 (B6)", async () => {
    await db.examDate.deleteMany({});
    await db.attempt.deleteMany({});
    const [a, b, c, d] = [await user(), await user(), await user(), await user({ full: true })];
    await save(a, { choice: { status: "not_booked" } });
    await save(a, { choice: { status: "scheduled", date: "2027-04-03" }, now: at(4) });
    await save(b, { choice: { status: "not_booked" } });
    await save(b, { choice: { status: "scheduled", date: "2027-04-03" }, now: at(10) });
    await save(c, { choice: { status: "not_booked" } });
    // Mock exams finished: c answered, d never did.
    await playHalf(db, c, new Date("2027-02-20T10:00:00Z"));
    await playHalf(db, d, new Date("2027-02-20T10:00:00Z"));
    await playHalf(db, d, new Date("2027-02-21T10:00:00Z"));
    await drain(at(2, 8));
    const stats = await examDateStats(db, { now: at(10) });
    expect(stats.certifications[0]).toMatchObject({ code: "az-104", notBooked: 1, bookedAfterNotBooked: 2, medianDaysToBook: 7, freeMocks: 2, noAnswer: 1 });
    expect(stats.booked).toEqual({ count: 2, medianDays: 7 });
    expect(stats.emails.find((e) => e.kind === "exam_nb_1")).toMatchObject({ sent: 1, skipped: 2 });
    expect(stats.emails.find((e) => e.kind === "exam_nb_2")).toMatchObject({ pending: 1, skipped: 2 });
    expect(JSON.stringify(stats)).not.toMatch(/@example\.com/);
  });
});
