/**
 * The business actions on a real PostgreSQL: the public quote request (honeypot,
 * fields in error, limit per IP counting valid requests only) and the
 * back-office actions (reserved to admins, organization created then opened,
 * grants by address list or CSV, extension, withdrawal, quote follow-up).
 * Next.js runtime APIs (headers, redirect, revalidatePath) and Auth.js are stubbed.
 */
import path from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { prisma } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";

const h = vi.hoisted(() => ({
  session: null as null | { user: { id: string; role: string; locale: string } },
  revalidatePath: vi.fn(),
  kick: vi.fn(async () => undefined),
  ip: "198.51.100.1",
}));

class Redirect extends Error {
  constructor(readonly url: string) {
    super(`NEXT_REDIRECT ${url}`);
  }
}

vi.mock("@/auth", () => ({ auth: vi.fn(async () => h.session) }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Redirect(url);
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: h.revalidatePath }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-real-ip": h.ip }) }));
vi.mock("@/lib/email/worker", () => ({ kickEmailWorker: h.kick }));

import {
  extendOrganizationAction,
  grantAction,
  importGrantsAction,
  quoteRequestAction,
  revokeGrantsAction,
  saveOrganizationAction,
  updateQuoteAction,
} from "@/lib/actions/business";

const DAY = 86_400_000;
const isoDay = (offset: number) => new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);
const form = (fields: Record<string, string | string[]>) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) for (const value of [v].flat()) fd.append(k, value);
  return fd;
};
const redirectOf = async (p: Promise<unknown>) => {
  try {
    await p;
    return null;
  } catch (err) {
    if (err instanceof Redirect) return err.url;
    throw err;
  }
};
const quote = (over: Record<string, string | string[]> = {}) =>
  form({ name: "Ada Lovelace", email: "ada@example.com", company: "Engines", country: "FR", employees: "12", certifications: ["az-104"], duration: "6", message: "", consent: "yes", locale: "en", ...over });
const as = (id: string | null, role = "admin") => (h.session = id ? { user: { id, role, locale: "en" } } : null);

let adminId: string;
let userId: string;

beforeAll(async () => {
  await prisma.$executeRawUnsafe(
    'TRUNCATE "business_grant","organizations","quote_requests","email_outbox","entitlement","audit_log","question","objective","domain","blueprint","certification","user" CASCADE',
  );
  await seedReferential(prisma, await loadCertification(path.resolve(__dirname, "../../content/az-104")));
  await prisma.certification.updateMany({ data: { active: true } });
  adminId = (await createUser(prisma, { email: "business-actions-admin@example.com", role: "admin" })).id;
  userId = (await createUser(prisma, { email: "business-actions-user@example.com" })).id;
});
beforeEach(() => {
  h.revalidatePath.mockClear();
  h.kick.mockClear();
  as(adminId);
});
afterAll(() => prisma.$disconnect());

describe("quote request action", () => {
  it("answers a filled honeypot as sent and keeps nothing", async () => {
    h.ip = "198.51.100.2";
    expect(await quoteRequestAction(undefined, quote({ website: "spam" }))).toEqual({ ok: true });
    expect(await prisma.quoteRequest.count()).toBe(0);
  });

  it("names the fields in error without counting them, then stops at 3 valid requests per IP", async () => {
    h.ip = "198.51.100.3";
    for (let i = 0; i < 4; i++) {
      expect(await quoteRequestAction(undefined, quote({ email: "not an address", employees: "1" }))).toEqual({ error: "invalid", fields: ["email", "employees"] });
    }
    for (let i = 0; i < 3; i++) expect(await quoteRequestAction(undefined, quote({ email: `ada${i}@example.com` }))).toEqual({ ok: true });
    expect(h.kick).toHaveBeenCalledTimes(3);
    expect(await quoteRequestAction(undefined, quote())).toEqual({ error: "rate_limited" });
    expect(await prisma.quoteRequest.count()).toBe(3);
    // Another address is not held back.
    h.ip = "198.51.100.4";
    expect(await quoteRequestAction(undefined, quote({ certifications: ["xx-999"] }))).toEqual({ error: "invalid", fields: ["certifications"] });
    // Every submission, valid or not, counts towards 30 per hour.
    for (let i = 1; i < 30; i++) await quoteRequestAction(undefined, quote({ email: "wrong" }));
    expect(await quoteRequestAction(undefined, quote({ email: "wrong" }))).toEqual({ error: "rate_limited" });
  });

  it("is followed in the back office: status and notes, refused to others", async () => {
    const q = await prisma.quoteRequest.findFirstOrThrow();
    expect(await updateQuoteAction(undefined, form({ id: q.id, status: "contacted", notes: "Called." }))).toEqual({ ok: true });
    expect(await prisma.quoteRequest.findUniqueOrThrow({ where: { id: q.id } })).toMatchObject({ status: "contacted", notes: "Called." });
    expect(h.revalidatePath).toHaveBeenCalledWith("/admin/quotes");
    expect(await updateQuoteAction(undefined, form({ id: q.id, status: "archived", notes: "" }))).toEqual({ error: "invalid" });
    // Deleted meanwhile (purge): not shown as saved.
    expect(await updateQuoteAction(undefined, form({ id: "no-such-quote", status: "won", notes: "" }))).toEqual({ error: "not_found" });
    as(userId, "user");
    expect(await redirectOf(updateQuoteAction(undefined, form({ id: q.id, status: "won", notes: "" })))).toBe("/dashboard");
  });
});

describe("organization actions", () => {
  let orgId: string;

  it("are reserved to admins", async () => {
    as(null);
    expect(await redirectOf(saveOrganizationAction(undefined, form({ name: "Acme" })))).toBe("/login");
    as(userId, "user");
    for (const action of [saveOrganizationAction, grantAction, importGrantsAction, extendOrganizationAction, revokeGrantsAction]) {
      expect(await redirectOf(action(undefined, form({ organizationId: "x", name: "Acme" })))).toBe("/dashboard");
    }
    expect(await prisma.organization.count()).toBe(0);
  });

  it("creates an organization and opens it, saves it in place, refuses a name taken", async () => {
    const to = await redirectOf(saveOrganizationAction(undefined, form({ name: "Acme", contact: "Jo", notes: "" })));
    orgId = (await prisma.organization.findFirstOrThrow({ where: { name: "Acme" } })).id;
    expect(to).toBe(`/admin/business/${orgId}`);
    expect(await saveOrganizationAction(undefined, form({ id: orgId, name: "Acme", contact: "Jo Doe", notes: "Key account" }))).toEqual({ ok: true, message: orgId });
    expect(h.revalidatePath).toHaveBeenCalledWith(`/admin/business/${orgId}`);
    expect(await saveOrganizationAction(undefined, form({ name: "Acme", contact: "", notes: "" }))).toEqual({ error: "name_taken" });
    expect(await saveOrganizationAction(undefined, form({ name: "", contact: "", notes: "" }))).toEqual({ error: "invalid" });
  });

  it("grants from a list of addresses, reports granted/applied/pending", async () => {
    const fields = { organizationId: orgId, certifications: ["az-104"], start: isoDay(0), end: isoDay(30) };
    expect(await grantAction(undefined, form({ ...fields, emails: "business-actions-user@example.com,\nnew@acme.test; " }))).toEqual({ ok: true, message: "2/1/1" });
    expect(await grantAction(undefined, form({ ...fields, emails: "  " }))).toEqual({ error: "invalid" });
    expect(await grantAction(undefined, form({ ...fields, certifications: ["zz-999"], emails: "a@acme.test" }))).toEqual({ error: "inactive_certification" });
    // Over 1,000 grants at once: nothing is done, the list is to be split.
    const many = Array.from({ length: 1001 }, (_, i) => `p${i}@acme.test`).join("\n");
    expect(await grantAction(undefined, form({ ...fields, emails: many }))).toEqual({ error: "too_many" });
    expect(await prisma.businessGrant.count({ where: { email: "p0@acme.test" } })).toBe(0);
  });

  it("imports a CSV: every line checked, nothing while one is wrong; too big refused", async () => {
    const csv = `email,certifications,start,end\nlee@acme.test,az-104,${isoDay(0)},${isoDay(60)}\n`;
    expect(await importGrantsAction(undefined, form({ organizationId: orgId, csv }))).toEqual({ ok: true, message: "1/0/1" });
    const upload = new FormData();
    upload.set("organizationId", orgId);
    upload.set("file", new File([csv.replace("lee", "kim")], "grants.csv", { type: "text/csv" }));
    expect(await importGrantsAction(undefined, upload)).toEqual({ ok: true, message: "1/0/1" });

    const bad = await importGrantsAction(undefined, form({ organizationId: orgId, csv: `max@acme.test,az-104,${isoDay(0)}\n` }));
    expect(bad).toMatchObject({ error: "csv", lines: [{ line: 1 }] });
    expect(await importGrantsAction(undefined, form({ organizationId: orgId, csv: "email,certifications,start,end\n" }))).toEqual({ error: "invalid" });
    expect(await importGrantsAction(undefined, form({ organizationId: orgId, csv: "x".repeat(1_000_001) }))).toMatchObject({ error: "csv", lines: [{ line: 0 }] });
    const big = new FormData();
    big.set("organizationId", orgId);
    big.set("file", new File(["x".repeat(1_000_001)], "big.csv"));
    expect(await importGrantsAction(undefined, big)).toMatchObject({ error: "csv", lines: [{ line: 0, message: "file over 1 MB" }] });
    expect(await prisma.businessGrant.count({ where: { email: "max@acme.test" } })).toBe(0);
  });

  it("extends every grant in force, then withdraws one, then all", async () => {
    expect(await extendOrganizationAction(undefined, form({ organizationId: orgId, end: isoDay(200) }))).toEqual({ ok: true, message: "4" });
    expect(await extendOrganizationAction(undefined, form({ organizationId: orgId, end: isoDay(-1) }))).toEqual({ error: "invalid_dates" });
    expect(await extendOrganizationAction(undefined, form({ organizationId: orgId, end: "soon" }))).toEqual({ error: "invalid" });

    const one = await prisma.businessGrant.findFirstOrThrow({ where: { organizationId: orgId, email: "new@acme.test" } });
    expect(await revokeGrantsAction(undefined, form({ organizationId: orgId, grantId: one.id }))).toEqual({ ok: true, message: "1" });
    expect(await revokeGrantsAction(undefined, form({ organizationId: orgId }))).toEqual({ ok: true, message: "3" });
    expect(h.revalidatePath).toHaveBeenCalledWith("/admin/business");
    expect(await prisma.businessGrant.count({ where: { organizationId: orgId, revokedAt: null } })).toBe(0);
  });
});
