/**
 * Formule Entreprise (B3, B4) on a real PostgreSQL: a quote request and its
 * two e-mails, the retention of requests and grants, and the access an
 * organization gives: applied at once to accounts, pending for addresses
 * without one until they sign up, extended or withdrawn at once.
 */
import path from "node:path";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { prisma as db } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import { confirmSignup, signUp, type Mailer } from "@/lib/auth/signup";
import { createRateLimiter } from "@/lib/security/rate-limit";
import { getAccess } from "@/lib/access";
import { BillingAdminError, revokeEntitlement } from "@/lib/access/admin";
import { drainOutbox, type Mail } from "@/lib/email/outbox";
import { SWITCHES } from "@/lib/settings";
import { QuoteError, createQuoteRequest, listQuotes, purgeQuotes, quoteCounts, updateQuote, type QuoteInput } from "@/lib/business/quotes";
import {
  BusinessError,
  extendOrganization,
  grantAccess,
  grantState,
  listOrganizations,
  organizationDetail,
  purgeGrants,
  revokeGrants,
  saveOrganization,
} from "@/lib/business/grants";

const BASE = "https://certidrill.test";
const DAY = 86_400_000;
const now = () => new Date();
const isoDay = (offsetDays: number) => new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);

let az104: string;
let az305: string;
let adminId: string;

beforeAll(async () => {
  await db.$executeRawUnsafe(
    'TRUNCATE "business_grant","organizations","quote_requests","email_outbox","entitlement","signup_request","audit_log","question","objective","domain","blueprint","certification","auth_account","auth_session","auth_verification_token","user" CASCADE',
  );
  for (const code of ["az-104", "az-305"]) await seedReferential(db, await loadCertification(path.resolve(__dirname, `../../content/${code}`)));
  await db.certification.updateMany({ data: { active: true } });
  az104 = (await db.certification.findUniqueOrThrow({ where: { code: "az-104" } })).id;
  az305 = (await db.certification.findUniqueOrThrow({ where: { code: "az-305" } })).id;
  adminId = (await createUser(db, { email: "admin@certidrill.test", role: "admin", locale: "fr" })).id;
});
afterEach(() => vi.unstubAllEnvs());
afterAll(() => db.$disconnect());

const request = (over: Partial<QuoteInput> = {}): QuoteInput => ({
  name: "Ada Lovelace",
  email: "Ada@Example.com",
  company: "Analytical Engines",
  country: "FR",
  employees: 12,
  certifications: ["az-104", "az-305"],
  duration: "6",
  message: "Pour la rentrée.",
  consent: true,
  locale: "fr",
  ...over,
});

async function sent(when = new Date(Date.now() + 1000)): Promise<Mail[]> {
  const mails: Mail[] = [];
  await drainOutbox(db, { now: when, sender: async (m) => void mails.push(m), base: BASE });
  return mails;
}

const refusal = (p: Promise<unknown>) => p.then(() => null, (err: unknown) => (err instanceof QuoteError ? err.fields : err instanceof BusinessError ? err.code : err));

describe("a quote request", () => {
  it("is stored and acknowledged in the page's language, the owner gets every field", async () => {
    vi.stubEnv("QUOTE_NOTIFY_EMAIL", "devis@certidrill.test");
    const { id } = await createQuoteRequest(db, request());
    const row = await db.quoteRequest.findUniqueOrThrow({ where: { id } });
    expect(row).toMatchObject({ email: "ada@example.com", status: "new", certifications: ["az-104", "az-305"], allCertifications: false, durationMonths: 6, locale: "fr", notes: null });
    expect(row.consentAt).toBeInstanceOf(Date);

    const mails = await sent();
    const ack = mails.find((m) => m.kind === "quote_ack")!;
    const notice = mails.find((m) => m.kind === "quote_notice")!;
    expect(ack.to).toBe("ada@example.com");
    expect(ack.message.text).toContain("2 jours ouvrés");
    // The acknowledgement repeats the choices of the form only, never what was typed (its address is not proven).
    expect(ack.message.text).toContain("AZ-104, AZ-305");
    for (const typed of ["Ada Lovelace", "Analytical Engines", "Pour la rentrée."]) {
      expect(ack.message.text).not.toContain(typed);
      expect(ack.message.html).not.toContain(typed);
    }
    expect(ack.link).toBe(`${BASE}/fr/business`);
    expect(notice.to).toBe("devis@certidrill.test");
    for (const value of ["Ada Lovelace", "ada@example.com", "Analytical Engines", "France", "12", "AZ-104", "AZ-305", "6", "Pour la rentrée."]) expect(notice.message.text).toContain(value);
    expect(notice.link).toBe(`${BASE}/admin/quotes?status=new#quote-${id}`);
    // Sent once.
    expect(await sent()).toEqual([]);
  });

  it("keeps the name and the company on one line (the company is in the notice's subject)", async () => {
    vi.stubEnv("QUOTE_NOTIFY_EMAIL", "devis@certidrill.test");
    const { id } = await createQuoteRequest(db, request({ email: "crlf@example.com", name: " Eve\r\n  Doe ", company: "Evil\r\nBcc: victim@example.com" }));
    expect(await db.quoteRequest.findUniqueOrThrow({ where: { id } })).toMatchObject({ name: "Eve Doe", company: "Evil Bcc: victim@example.com" });
    const notice = (await sent()).find((m) => m.kind === "quote_notice")!;
    expect(notice.message.subject).not.toMatch(/[\r\n]/);
  });

  it("acknowledges an address once a day at most, and still stores and notifies every request", async () => {
    vi.stubEnv("QUOTE_NOTIFY_EMAIL", "devis@certidrill.test");
    const first = new Date(Date.now() + 2 * DAY);
    await createQuoteRequest(db, request({ email: "once@example.com" }), first);
    expect((await sent(new Date(first.getTime() + 1000))).map((m) => m.kind).sort()).toEqual(["quote_ack", "quote_notice"]);
    const later = new Date(first.getTime() + 23 * 3_600_000);
    await createQuoteRequest(db, request({ email: "once@example.com" }), later);
    expect((await sent(new Date(later.getTime() + 1000))).map((m) => m.kind)).toEqual(["quote_notice"]);
    const nextDay = new Date(first.getTime() + 25 * 3_600_000);
    await createQuoteRequest(db, request({ email: "once@example.com" }), nextDay);
    expect((await sent(new Date(nextDay.getTime() + 1000))).map((m) => m.kind).sort()).toEqual(["quote_ack", "quote_notice"]);
    expect(await db.quoteRequest.count({ where: { email: "once@example.com" } })).toBe(3);

    // Two requests at the same moment: one acknowledgement only.
    const at = new Date(first.getTime() + 3 * DAY);
    await Promise.all(Array.from({ length: 6 }, () => createQuoteRequest(db, request({ email: "twice@example.com" }), at)));
    const kinds = (await sent(new Date(at.getTime() + 1000))).map((m) => m.kind);
    expect(kinds.filter((k) => k === "quote_ack")).toHaveLength(1);
    expect(kinds.filter((k) => k === "quote_notice")).toHaveLength(6);
  });

  it("goes to ADMIN_NOTIFY_EMAIL without QUOTE_NOTIFY_EMAIL, and only acknowledges without either", async () => {
    vi.stubEnv("QUOTE_NOTIFY_EMAIL", "");
    vi.stubEnv("ADMIN_NOTIFY_EMAIL", "owner@certidrill.test");
    await createQuoteRequest(db, request({ email: "b@example.com", locale: "en", certifications: ["all"], duration: "other", message: "" }));
    let mails = await sent();
    expect(mails.map((m) => [m.kind, m.to]).sort()).toEqual([["quote_ack", "b@example.com"], ["quote_notice", "owner@certidrill.test"]]);
    expect(mails.find((m) => m.kind === "quote_ack")!.message.text).toContain("2 business days");

    vi.stubEnv("ADMIN_NOTIFY_EMAIL", "");
    await createQuoteRequest(db, request({ email: "c@example.com" }));
    mails = await sent();
    expect(mails.map((m) => m.kind)).toEqual(["quote_ack"]);
    const all = await db.quoteRequest.findFirstOrThrow({ where: { email: "b@example.com" } });
    expect(all).toMatchObject({ allCertifications: true, certifications: [], durationMonths: null, message: null, locale: "en" });
  });

  it("refuses wrong fields, one person, no consent, and an inactive certification", async () => {
    expect(await refusal(createQuoteRequest(db, request({ employees: 1, consent: false, email: "nope" })))).toEqual(expect.arrayContaining(["employees", "consent", "email"]));
    expect(await refusal(createQuoteRequest(db, request({ certifications: ["xx-999"] })))).toEqual(["certifications"]);
    expect(await refusal(createQuoteRequest(db, request({ message: "x".repeat(2001) })))).toEqual(["message"]);
    expect(await refusal(createQuoteRequest(db, request({ country: "ZZ" })))).toEqual(["country"]);
  });

  it("changes status and notes, is listed by status, and is deleted 3 years after its last change", async () => {
    const { id } = await createQuoteRequest(db, request({ email: "d@example.com" }));
    await updateQuote(db, adminId, { id, status: "contacted", notes: "Rappel lundi" });
    expect((await listQuotes(db, "contacted")).map((q) => q.id)).toEqual([id]);
    expect((await quoteCounts(db)).contacted).toBe(1);
    const entry = await db.auditLog.findFirstOrThrow({ where: { action: "quote.update" } });
    expect(JSON.stringify(entry.details)).not.toContain("Rappel");
    expect(JSON.stringify(entry.details)).not.toContain("@");
    // Only the request's id: nothing typed in the public form.
    expect(entry.details).toEqual({ quoteId: id, from: "new", to: "contacted" });

    await db.quoteRequest.update({ where: { id }, data: { updatedAt: new Date(Date.now() - 1096 * DAY) } });
    expect(await purgeQuotes(db)).toBe(1);
    expect(await db.quoteRequest.findUnique({ where: { id } })).toBeNull();
    // Its e-mails go with it.
    expect(await db.emailOutbox.count({ where: { quoteRequestId: id } })).toBe(0);
  });
});

describe("business grants", () => {
  let orgId: string;

  beforeAll(async () => {
    orgId = (await saveOrganization(db, adminId, { name: "Acme", contact: "Jo, jo@acme.test", notes: "" })).id;
  });

  it("refuses a second organization with the same name", async () => {
    expect(await refusal(saveOrganization(db, adminId, { name: "Acme", contact: "", notes: "" }))).toBe("name_taken");
  });

  it("gives full access to an account at once, until the last day included", async () => {
    const userId = (await createUser(db, { email: "alice@acme.test" })).id;
    const before = await getAccess(db, userId, az104);
    expect(before.level).toBe("free");

    const result = await grantAccess(db, adminId, orgId, [{ email: "Alice@Acme.test", certifications: ["az-104"], start: isoDay(-1), end: isoDay(30) }]);
    expect(result).toEqual({ granted: 1, applied: 1, pending: 0 });
    const access = await getAccess(db, userId, az104);
    expect(access.level).toBe("full");
    expect(access.expiresAt!.toISOString()).toBe(`${isoDay(31)}T00:00:00.000Z`);
    expect((await getAccess(db, userId, az305)).level).toBe("free");
    const entitlement = await db.entitlement.findFirstOrThrow({ where: { userId, certificationId: az104 } });
    expect(entitlement.source).toBe("business");
    // No reminder e-mail is queued for it.
    expect(await db.emailOutbox.count({ where: { userId } })).toBe(0);
    // Not withdrawn from /admin/billing, or /admin/business would still show the grant as active.
    const refused = await revokeEntitlement(db, adminId, { entitlementId: entitlement.id, reason: "mistake" }).catch((err: unknown) => err);
    expect(refused).toBeInstanceOf(BillingAdminError);
    expect((refused as BillingAdminError).code).toBe("business");
    expect((await getAccess(db, userId, az104)).level).toBe("full");
  });

  it("outlives the deletion of the account and applies again to a new account with that address", async () => {
    await grantAccess(db, adminId, orgId, [{ email: "gus@acme.test", certifications: ["az-305"], start: isoDay(0), end: isoDay(20) }]);
    const first = await createUser(db, { email: "gus@acme.test" });
    await db.user.delete({ where: { id: first.id } });
    const grant = await db.businessGrant.findFirstOrThrow({ where: { email: "gus@acme.test" } });
    expect(grant.entitlementId).toBeNull();
    const again = await createUser(db, { email: "gus@acme.test" });
    expect((await getAccess(db, again.id, az305)).level).toBe("full");
    await revokeGrants(db, adminId, { organizationId: orgId, grantId: grant.id });
  });

  it("waits for an address without an account and applies at account creation", async () => {
    const result = await grantAccess(db, adminId, orgId, [{ email: "bob@acme.test", certifications: ["all"], start: isoDay(0), end: isoDay(90) }]);
    expect(result).toEqual({ granted: 2, applied: 0, pending: 2 });
    const detail = await organizationDetail(db, orgId);
    expect(detail!.grants.filter((g) => g.email === "bob@acme.test").map((g) => grantState(g, now()))).toEqual(["pending", "pending"]);

    const userId = (await createUser(db, { email: "bob@acme.test" })).id;
    expect((await getAccess(db, userId, az104)).level).toBe("full");
    expect((await getAccess(db, userId, az305)).level).toBe("full");
    const after = await organizationDetail(db, orgId);
    expect(after!.grants.filter((g) => g.email === "bob@acme.test").map((g) => grantState(g, now()))).toEqual(["active", "active"]);
  });

  it("applies at a public sign-up too", async () => {
    await db.appSetting.upsert({ where: { key: SWITCHES.signupOpen }, create: { key: SWITCHES.signupOpen, value: true }, update: { value: true } });
    await grantAccess(db, adminId, orgId, [{ email: "carol@acme.test", certifications: ["az-305"], start: isoDay(0), end: isoDay(10) }]);
    const mailer = { verification: vi.fn<(mail: { url: string }) => Promise<void>>(async () => {}), exists: vi.fn(async () => {}) };
    const limiter = createRateLimiter({ limit: 100, windowMs: 60_000 });
    await signUp(db, limiter, { email: "carol@acme.test", password: "a long enough password", locale: "en" }, { ip: "1.1.1.1", mailer: mailer as unknown as Mailer, base: BASE, now: now() });
    const token = new URL(mailer.verification.mock.calls[0]![0].url).searchParams.get("token")!;
    const confirmed = await confirmSignup(db, limiter, { token, password: "a long enough password" }, now());
    expect(confirmed.status).toBe("verified");
    const user = await db.user.findUniqueOrThrow({ where: { email: "carol@acme.test" } });
    expect((await getAccess(db, user.id, az305)).level).toBe("full");
    await db.appSetting.update({ where: { key: SWITCHES.signupOpen }, data: { value: false } });
  });

  it("does not apply a grant already ended", async () => {
    await grantAccess(db, adminId, orgId, [{ email: "dan@acme.test", certifications: ["az-104"], start: isoDay(-30), end: isoDay(-2) }]);
    const userId = (await createUser(db, { email: "dan@acme.test" })).id;
    expect((await getAccess(db, userId, az104)).level).toBe("free");
  });

  it("refuses an unknown certification or reversed dates, and keeps nothing", async () => {
    const count = await db.businessGrant.count();
    expect(await refusal(grantAccess(db, adminId, orgId, [{ email: "eve@acme.test", certifications: ["az-104"], start: isoDay(0), end: isoDay(5) }, { email: "eve@acme.test", certifications: ["xx-999"], start: isoDay(0), end: isoDay(5) }]))).toBe("inactive_certification");
    await expect(grantAccess(db, adminId, orgId, [{ email: "eve@acme.test", certifications: ["az-104"], start: isoDay(5), end: isoDay(0) }])).rejects.toThrow();
    expect(await db.businessGrant.count()).toBe(count);
  });

  it("extends every grant in force at once, then withdraws one, then all", async () => {
    const alice = await db.user.findUniqueOrThrow({ where: { email: "alice@acme.test" } });
    const dan = await db.businessGrant.findFirstOrThrow({ where: { email: "dan@acme.test" } });
    // Alice, Bob (2) and Carol: Dan's grant is already over and stays so.
    expect(await extendOrganization(db, adminId, orgId, isoDay(365))).toBe(4);
    expect((await getAccess(db, alice.id, az104)).expiresAt!.toISOString()).toBe(`${isoDay(366)}T00:00:00.000Z`);
    expect((await db.businessGrant.findUniqueOrThrow({ where: { id: dan.id } })).endsAt).toEqual(dan.endsAt);
    const danUser = await db.user.findUniqueOrThrow({ where: { email: "dan@acme.test" } });
    expect((await getAccess(db, danUser.id, az104)).level).toBe("free");
    // An earlier end does not shorten anything.
    expect(await extendOrganization(db, adminId, orgId, isoDay(100))).toBe(0);
    expect((await getAccess(db, alice.id, az104)).expiresAt!.toISOString()).toBe(`${isoDay(366)}T00:00:00.000Z`);
    expect(await refusal(extendOrganization(db, adminId, orgId, isoDay(-1)))).toBe("invalid_dates");

    const grant = await db.businessGrant.findFirstOrThrow({ where: { email: "alice@acme.test" } });
    expect(await revokeGrants(db, adminId, { organizationId: orgId, grantId: grant.id })).toBe(1);
    expect((await getAccess(db, alice.id, az104)).level).toBe("free");

    const bob = await db.user.findUniqueOrThrow({ where: { email: "bob@acme.test" } });
    expect((await getAccess(db, bob.id, az104)).level).toBe("full");
    await revokeGrants(db, adminId, { organizationId: orgId });
    expect((await getAccess(db, bob.id, az104)).level).toBe("free");
    // Dan's grant, over already, is not withdrawn: its deletion stays 3 years after its end.
    expect((await db.businessGrant.findUniqueOrThrow({ where: { id: dan.id } })).revokedAt).toBeNull();
    expect(await revokeGrants(db, adminId, { organizationId: orgId, grantId: dan.id })).toBe(0);
    const [org] = await listOrganizations(db);
    expect(org).toMatchObject({ name: "Acme", people: 0, grants: 0, pending: 0 });

    // Given again: in force again, with the new dates.
    await grantAccess(db, adminId, orgId, [{ email: "bob@acme.test", certifications: ["az-104"], start: isoDay(0), end: isoDay(7) }]);
    expect((await getAccess(db, bob.id, az104)).level).toBe("full");

    const actions = (await db.auditLog.findMany({ where: { action: { startsWith: "business." } } })).map((e) => JSON.stringify(e.details));
    expect(actions.length).toBeGreaterThan(0);
    for (const details of actions) expect(details).not.toContain("@");
  });

  it("refuses more than 1,000 grants at once, counting every certification of « all »", async () => {
    const rows = (n: number, certifications: string[]) => Array.from({ length: n }, (_, i) => ({ email: `many${i}@acme.test`, certifications, start: isoDay(0), end: isoDay(5) }));
    expect(await refusal(grantAccess(db, adminId, orgId, rows(1001, ["az-104"])))).toBe("too_many");
    expect(await refusal(grantAccess(db, adminId, orgId, rows(501, ["all"])))).toBe("too_many");
    expect(await db.businessGrant.count({ where: { email: { startsWith: "many" } } })).toBe(0);
    const started = Date.now();
    expect(await grantAccess(db, adminId, orgId, rows(500, ["all"]))).toMatchObject({ granted: 1000 });
    // Well within the 60 s of the transaction.
    expect(Date.now() - started).toBeLessThan(30_000);
    await db.businessGrant.deleteMany({ where: { email: { startsWith: "many" } } });
  });

  it("deletes the grants ended or withdrawn 3 years ago, not their entitlements", async () => {
    const old = await db.businessGrant.findFirstOrThrow({ where: { email: "dan@acme.test" } });
    await db.businessGrant.update({ where: { id: old.id }, data: { endsAt: new Date(Date.now() - 1096 * DAY), startsAt: new Date(Date.now() - 1200 * DAY) } });
    const entitlements = await db.entitlement.count();
    expect(await purgeGrants(db)).toBe(1);
    expect(await db.businessGrant.findUnique({ where: { id: old.id } })).toBeNull();
    expect(await db.entitlement.count()).toBe(entitlements);
  });
});
