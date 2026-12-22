/**
 * Advice and offers e-mails (lib/conversion) on a real PostgreSQL: planned
 * from sign-ups, first mock exams and ended accesses; sent only to accounts
 * shown the notice and without objection; skipped once no longer relevant;
 * spaced (3 days, 4 in 30 days); one-click unsubscribe; counted clicks; the
 * back-office totals.
 */
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma as db } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { loadBank } from "@/lib/content/bank";
import { loadCourse } from "@/lib/content/course";
import { seedBank, seedCourse, seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import { drainOutbox, type Mail } from "@/lib/email/outbox";
import { acceptOffers, cancelConversionEmails, objectToOffers, OFFERS_UNSUBSCRIBE_PURPOSE, planConversionEmails } from "@/lib/conversion";
import { conversionStats } from "@/lib/conversion/admin";
import { saveExamDate } from "@/lib/exam-dates";
import { signToken } from "@/lib/security/signed-token";
import { POST as oneClick } from "@/app/api/offers/unsubscribe/route";
import { GET as go } from "@/app/email/go/route";
import { publishSampleBank } from "./sample-bank";
import { grantFullAccess, playHalf } from "./access";

const BASE = "http://localhost:3000";
// 11:00 in Paris (winter time: 9:00 in Paris is 8:00 UTC).
const T0 = new Date("2027-03-01T10:00:00Z");
const day = (days: number, hourUtc = 8) => new Date(Date.UTC(2027, 2, 1 + days, hourUtc));
let certificationId: string;

let n = 0;
/** An account made at `createdAt`, shown the notice and consenting to R1 to R4 unless told otherwise. */
async function account({ notice = true, consent = true, createdAt = T0, target = false, locale = "en" as "en" | "fr" } = {}) {
  const u = await createUser(db, { email: `conv-${++n}@example.com`, locale });
  await db.user.update({
    where: { id: u.id },
    data: {
      createdAt,
      emailVerified: createdAt,
      ...(notice && { offersNoticeAt: createdAt, offersNoticeLocale: locale, offersNoticeText: "notice" }),
      ...(consent && { offersConsentAt: createdAt, offersConsentText: "☐ consent", offersConsentVia: "signup" }),
      ...(target && { targetCertificationId: certificationId }),
    },
  });
  return u.id;
}

async function drain(now: Date) {
  const mails: Mail[] = [];
  const result = await drainOutbox(db, { now, base: BASE, sender: async (m) => void mails.push(m) });
  return { mails: mails.filter((m) => m.kind.startsWith("conv_")), result };
}
const rowsOf = (userId: string) => db.emailOutbox.findMany({ where: { userId, kind: { startsWith: "conv_" } }, orderBy: [{ sendAfter: "asc" }, { kind: "asc" }] });

beforeAll(async () => {
  process.env.AUTH_SECRET = "conversion-test-secret";
  process.env.AUTH_URL = BASE;
  await db.$executeRawUnsafe(
    'TRUNCATE "exam_dates","email_outbox","email_click_count","payment","billing_customer","subscription","entitlement","course_progress","course_section","course_chapter","course_module","attempt_item","attempt_section","attempt","question_report","question","case_study","question_series","objective","domain","blueprint","certification","auth_account","auth_session","auth_verification_token","user" CASCADE',
  );
  const content = await loadCertification(path.resolve(__dirname, "../../content/az-104"));
  await seedReferential(db, content);
  await seedBank(db, content, await loadBank(content));
  await publishSampleBank(db);
  await seedCourse(db, content, await loadCourse(content));
  await db.courseChapter.updateMany({ data: { status: "published" } });
  certificationId = (await db.certification.findUniqueOrThrow({ where: { code: "az-104" } })).id;
});
afterAll(() => db.$disconnect());

describe("planning", () => {
  it("plans R0 two days after sign-up at 9:00 Paris, only for accounts shown the notice, recent, without objection", async () => {
    const shown = await account();
    const never = await account({ notice: false });
    const old = await account({ createdAt: new Date(T0.getTime() - 3 * 86_400_000) });
    const objected = await account();
    await objectToOffers(db, { userId: objected, via: "signup", now: T0 });
    expect(await planConversionEmails(db, T0)).toBeGreaterThan(0);
    expect((await rowsOf(shown)).map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([["conv_r0", day(2).toISOString()]]);
    for (const id of [never, old, objected]) expect(await rowsOf(id)).toEqual([]);
    // Planned once, however often the planner runs.
    expect(await planConversionEmails(db, new Date(T0.getTime() + 3_600_000))).toBe(0);
  });

  it("plans R1 to R4 after the first finished mock exam, 1, 4, 7 and 14 days later", async () => {
    const id = await account();
    await playHalf(db, id, T0);
    await planConversionEmails(db, new Date(T0.getTime() + 3_600_000));
    const rows = (await rowsOf(id)).filter((r) => r.kind !== "conv_r0");
    expect(rows).toHaveLength(4);
    expect(rows.map((r) => [r.kind, r.sendAfter.toISOString()])).toEqual([
      ["conv_r1", day(1).toISOString()],
      ["conv_r2", day(4).toISOString()],
      ["conv_r3", day(7).toISOString()],
      ["conv_r4", day(14).toISOString()],
    ]);
    // A second mock exam plans nothing more.
    await grantFullAccess(db, id);
    await playHalf(db, id, new Date(T0.getTime() + 7_200_000));
    await planConversionEmails(db, new Date(T0.getTime() + 10_800_000));
    expect(await rowsOf(id)).toHaveLength(5);
  });

  it("plans R1 to R4 only with consent; R0 and the winback e-mail without it, unless objected", async () => {
    const id = await account({ consent: false });
    await playHalf(db, id, T0);
    await db.entitlement.create({ data: { userId: id, certificationId, source: "purchase", startsAt: new Date(T0.getTime() - 30 * 86_400_000), expiresAt: new Date(T0.getTime() - 3_600_000) } });
    await planConversionEmails(db, new Date(T0.getTime() + 3_600_000));
    expect((await rowsOf(id)).map((r) => r.kind).sort()).toEqual(["conv_r0", "conv_winback"]);
    // A row of R1 queued all the same is checked again when due: not sent without consent.
    await db.emailOutbox.create({ data: { userId: id, kind: "conv_r1", payload: { certificationId }, dedupeKey: `conv_r1:${id}:test`, sendAfter: day(1) } });
    const { mails } = await drain(day(1, 9));
    const { email } = await db.user.findUniqueOrThrow({ where: { id } });
    expect(mails.filter((m) => m.to === email).map((m) => m.kind)).not.toContain("conv_r1");
    expect((await rowsOf(id)).find((r) => r.kind === "conv_r1")?.status).toBe("skipped");
    await cancelConversionEmails(db, id);
  });
});

describe("sending", () => {
  it("R0 names the certification of the sign-up page, or none; skipped once a mock exam was started, or with full access", async () => {
    const withTarget = await account({ target: true });
    const without = await account({ locale: "fr" });
    const started = await account({ target: true });
    // Full access to a certification, without a target one: the generic R0 is not for it either.
    const granted = await account();
    await grantFullAccess(db, granted);
    await planConversionEmails(db, T0);
    await playHalf(db, started, new Date(T0.getTime() + 3_600_000));
    const { mails } = await drain(day(2, 9));
    const of = async (id: string) => {
      const { email } = await db.user.findUniqueOrThrow({ where: { id } });
      return mails.find((m) => m.to === email);
    };
    const a = (await of(withTarget))!;
    expect(a.message.subject).toBe("Your AZ-104 mock exam is waiting");
    expect(a.message.text).toMatch(/\d+( to \d+)? questions in \d+ minutes/);
    expect(a.link).toBe(`${BASE}/email/go?k=conv_r0&c=az-104`);
    expect(a.headers?.["List-Unsubscribe-Post"]).toBe("List-Unsubscribe=One-Click");
    const b = (await of(without))!;
    expect(b.message.subject).toBe("Votre examen blanc vous attend");
    expect(b.message.html).toContain("Choisir ma certification");
    expect(await of(started)).toBeUndefined();
    expect(await of(granted)).toBeUndefined();
    expect((await rowsOf(granted)).find((r) => r.kind === "conv_r0")?.status).toBe("skipped");
    expect((await rowsOf(started)).find((r) => r.kind === "conv_r0")?.status).toBe("skipped");
  });

  it("sends R1 to R4 on their days, with the real figures and the price in both currencies when unknown", async () => {
    const id = await account();
    await playHalf(db, id, T0);
    await planConversionEmails(db, new Date(T0.getTime() + 3_600_000));
    await db.emailOutbox.deleteMany({ where: { userId: id, kind: "conv_r0" } });
    const email = (await db.user.findUniqueOrThrow({ where: { id } })).email;
    const mine = async (now: Date) => (await drain(now)).mails.filter((m) => m.to === email);
    const r1 = await mine(day(1, 9));
    expect(r1.map((m) => m.kind)).toEqual(["conv_r1"]);
    const bank = await db.question.count({ where: { certificationId, status: "published", usage: "exam" } });
    expect(r1[0]!.message.subject).toMatch(/^Your AZ-104 report: \d+\/1000$/);
    expect(r1[0]!.message.text).toContain(`a bank of ${bank} questions`);
    expect(r1[0]!.message.html).toContain("Unlock the full access: €19.00 a month");
    expect(r1[0]!.message.text).toContain("Outside the euro area: $21.00 a month.");
    expect((await mine(day(4, 9)))[0]?.message.text).toContain("official objectives");
    const r3 = (await mine(day(7, 9)))[0]!;
    expect(r3.message.text).toContain("€19.00 a month, no commitment, cancel at any time.");
    const r4 = (await mine(day(14, 9)))[0]!;
    expect(r4.message.text).toContain("The official passing score is 700");
    expect((await rowsOf(id)).map((r) => r.status)).toEqual(["sent", "sent", "sent", "sent"]);
    expect(r4.message.subject).toBe("How is your AZ-104 preparation going?");
  });

  it("skips them after a purchase, while preparation e-mails run, and after an objection", async () => {
    const bought = await account();
    const prep = await account();
    const objected = await account();
    for (const id of [bought, prep, objected]) await playHalf(db, id, T0);
    await planConversionEmails(db, new Date(T0.getTime() + 3_600_000));
    await grantFullAccess(db, bought);
    await saveExamDate(db, { userId: prep, certificationCode: "az-104", choice: { status: "not_booked" }, optIn: true, locale: "en", consentText: "ok", currency: "eur", source: "free_mock_end", now: T0 });
    expect(await objectToOffers(db, { userId: objected, via: "email", now: T0 })).toBe(true);
    // Already objected: nothing changes.
    expect(await objectToOffers(db, { userId: objected, via: "account", now: T0 })).toBe(false);
    expect((await rowsOf(objected)).every((r) => r.status === "skipped")).toBe(true);
    await drain(day(1, 9));
    for (const id of [bought, prep]) expect((await rowsOf(id)).find((r) => r.kind === "conv_r1")?.status).toBe("skipped");
    expect((await db.user.findUniqueOrThrow({ where: { id: objected } })).offersOptOutVia).toBe("email");
  });

  it("keeps three days between two e-mails: a later one waits, then goes at 9:00 Paris", async () => {
    const id = await account();
    const email = (await db.user.findUniqueOrThrow({ where: { id } })).email;
    const mine = async (now: Date) => {
      const { mails, result } = await drain(now);
      return { mails: mails.filter((m) => m.to === email), result };
    };
    await planConversionEmails(db, T0);
    expect((await mine(day(2, 9))).mails.map((m) => m.kind)).toEqual(["conv_r0"]);
    // A first mock exam the day after R0: R1 is due one day later, then waits until three days after R0.
    await playHalf(db, id, day(3, 10));
    await planConversionEmails(db, day(3, 11));
    const { mails, result } = await mine(day(4, 9));
    expect(mails).toEqual([]);
    expect(result.delayed).toBeGreaterThanOrEqual(1);
    expect((await rowsOf(id)).find((r) => r.kind === "conv_r1")?.sendAfter.toISOString()).toBe(day(5).toISOString());
    expect((await mine(day(5, 9))).mails.map((m) => m.kind)).toEqual(["conv_r1"]);
    await cancelConversionEmails(db, id);
  });

  it("sends the winback e-mail the day after a bought Pass ended, with the progress and the exam date", async () => {
    const id = await account();
    await playHalf(db, id, new Date(T0.getTime() - 40 * 86_400_000));
    await db.entitlement.create({ data: { userId: id, certificationId, source: "purchase", startsAt: new Date(T0.getTime() - 30 * 86_400_000), expiresAt: new Date(T0.getTime() - 3_600_000) } });
    await playHalf(db, id, new Date(T0.getTime() - 5 * 86_400_000));
    await saveExamDate(db, { userId: id, certificationCode: "az-104", choice: { status: "scheduled", date: "2027-04-15" }, optIn: false, locale: "en", consentText: "ok", currency: "usd", source: "dashboard", now: T0 });
    // A business access ending plans nothing.
    const business = await account();
    await db.entitlement.create({ data: { userId: business, certificationId, source: "business", startsAt: new Date(T0.getTime() - 30 * 86_400_000), expiresAt: new Date(T0.getTime() - 3_600_000) } });
    await planConversionEmails(db, T0);
    expect((await rowsOf(business)).filter((r) => r.kind === "conv_winback")).toEqual([]);
    const winback = (await rowsOf(id)).find((r) => r.kind === "conv_winback")!;
    expect(winback.sendAfter.toISOString()).toBe(day(1).toISOString());
    const mail = (await drain(day(1, 9))).mails.find((m) => m.kind === "conv_winback")!;
    expect(mail.message.subject).toBe("Your AZ-104 progress since the start");
    expect(mail.message.text).toMatch(/Over 2 mock exams, your score went from \d+\/1000 to \d+\/1000\./);
    expect(mail.message.text).toContain("Your exam is planned on April 15, 2027.");
    // The currency of the prices seen with the exam date: dollars only.
    expect(mail.message.html).toContain("Resume the full access: $21.00 a month");
    expect(mail.message.html).not.toContain("€");
  });
});

describe("links and settings", () => {
  it("one-click unsubscribe objects with a signed link only", async () => {
    const id = await account();
    const token = encodeURIComponent(signToken(OFFERS_UNSUBSCRIBE_PURPOSE, id));
    expect((await oneClick(new Request(`${BASE}/api/offers/unsubscribe?t=bad`, { method: "POST" }))).status).toBe(400);
    expect((await oneClick(new Request(`${BASE}/api/offers/unsubscribe?t=${token}`, { method: "POST" }))).status).toBe(204);
    expect(await db.user.findUniqueOrThrow({ where: { id }, select: { offersOptOutVia: true } })).toEqual({ offersOptOutVia: "email" });
  });

  it("counts a click by e-mail and day, then leads to the page built from the e-mail", async () => {
    const r = await go(new Request(`${BASE}/email/go?k=conv_r1&c=az-104`));
    expect(r.status).toBe(303);
    expect(r.headers.get("location")).toBe(`${BASE}/offer?certification=az-104`);
    expect((await go(new Request(`${BASE}/email/go?k=conv_r0&c=az-104`))).headers.get("location")).toBe(`${BASE}/dashboard?certification=az-104#new-exam`);
    expect((await go(new Request(`${BASE}/email/go?k=nope&c=az-104`))).headers.get("location")).toBe(`${BASE}/dashboard`);
    expect((await go(new Request(`${BASE}/email/go?k=conv_r2&c=https://evil.example`))).headers.get("location")).toBe(`${BASE}/dashboard`);
    const clicks = await db.emailClickCount.findMany({ orderBy: { kind: "asc" } });
    expect(clicks.map((c) => [c.kind, c.clicks])).toEqual([["conv_r0", 1], ["conv_r1", 1], ["conv_r2", 1]]);
  });

  it("counts neither a prefetch nor more than 10 clicks per hour from one address, and leads to the page all the same", async () => {
    const click = (headers: Record<string, string>) => go(new Request(`${BASE}/email/go?k=conv_r3&c=az-104`, { headers: { "x-real-ip": "203.0.113.7", ...headers } }));
    expect((await click({ "sec-purpose": "prefetch" })).headers.get("location")).toBe(`${BASE}/offer?certification=az-104`);
    for (let i = 0; i < 12; i++) expect((await click({})).status).toBe(303);
    expect((await db.emailClickCount.findMany({ where: { kind: "conv_r3" } })).map((c) => c.clicks)).toEqual([10]);
  });

  it("the box of the account page gives the consent (and the notice to an account that never had it), and withdraws an objection", async () => {
    const id = await account({ notice: false, consent: false });
    await acceptOffers(db, { userId: id, locale: "fr", text: "Recevoir…", now: T0 });
    const select = { offersNoticeAt: true, offersNoticeText: true, offersConsentAt: true, offersConsentText: true, offersConsentVia: true, offersOptOutAt: true } as const;
    expect(await db.user.findUniqueOrThrow({ where: { id }, select })).toEqual({
      offersNoticeAt: T0, offersNoticeText: "Recevoir…", offersConsentAt: T0, offersConsentText: "Recevoir…", offersConsentVia: "account", offersOptOutAt: null,
    });
    // Ticked again while it stands: the first consent stays the record.
    await acceptOffers(db, { userId: id, locale: "fr", text: "encore", now: day(1) });
    expect(await db.user.findUniqueOrThrow({ where: { id }, select })).toMatchObject({ offersConsentAt: T0, offersConsentText: "Recevoir…" });
    // After an objection, a new consent is recorded; the first notice stays.
    await objectToOffers(db, { userId: id, via: "account", now: day(2) });
    await acceptOffers(db, { userId: id, locale: "fr", text: "autre", now: day(3) });
    expect(await db.user.findUniqueOrThrow({ where: { id }, select })).toEqual({
      offersNoticeAt: T0, offersNoticeText: "Recevoir…", offersConsentAt: day(3), offersConsentText: "autre", offersConsentVia: "account", offersOptOutAt: null,
    });
  });

  it("totals the e-mails, clicks and purchases after a sent e-mail, and the objections", async () => {
    const buyer = (await db.emailOutbox.findFirstOrThrow({ where: { kind: "conv_r1", status: "sent" } })).userId!;
    const plan = await db.plan.findUniqueOrThrow({ where: { code: "cert_monthly" } });
    const customer = await db.billingCustomer.create({ data: { userId: buyer, stripeCustomerId: "cus_conv" } });
    await db.payment.create({ data: { billingCustomerId: customer.id, planId: plan.id, certificationId, checkoutId: "chk_conv", amountCents: 1900, currency: "eur", status: "paid", paidAt: day(2, 12) } });
    const stats = await conversionStats(db);
    const r1 = stats.kinds.find((k) => k.kind === "conv_r1")!;
    expect(r1.sent).toBeGreaterThanOrEqual(1);
    expect(r1.purchases).toBe(1);
    expect(r1.clicks).toBe(1);
    expect(stats.kinds.find((k) => k.kind === "conv_r4")!.purchases).toBe(0);
    expect(stats.objections.email).toBeGreaterThanOrEqual(2);
    expect(stats.objections.signup).toBe(1);
    expect(stats.notices).toBeGreaterThan(0);
    // Standing consents only: an account that objected since is not counted.
    expect(stats.consents.account).toBe(1);
    expect(stats.consents.signup).toBe(await db.user.count({ where: { offersConsentVia: "signup", offersOptOutAt: null } }));
  });
});
