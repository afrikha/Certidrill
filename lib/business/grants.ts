/**
 * Business grants (formule Entreprise, B4): an organization gives full access
 * to some certifications to its people's addresses, from a start date to an
 * end date (included). A grant is an entitlement of source "business" once
 * the address has an account: exactly the rights of a paid access, ending on
 * its own like one. For an address without an account it waits, pending, and
 * is applied when the account is created (applyPendingGrants, called by the
 * sign-up and by the creation of an account by an administrator).
 *
 * The organization holds its grants: they are extended or withdrawn at once.
 * Every change writes its audit entry in the same transaction; the entries
 * name no address (the grant's id and organization are enough).
 */
import type { Prisma, PrismaClient } from "@prisma/client";
import { z } from "zod";
import { audit } from "@/lib/audit";

type Tx = Prisma.TransactionClient;
const DAY_MS = 86_400_000;

/** A grant is kept 3 years after it ends or is withdrawn, then deleted (privacy policy). */
export const GRANT_RETENTION_DAYS = 3 * 365;

export class BusinessError extends Error {
  constructor(readonly code: "not_found" | "name_taken" | "inactive_certification" | "invalid_dates" | "too_many") {
    super(code);
    this.name = "BusinessError";
  }
}

const email = z.string().trim().toLowerCase().max(254).pipe(z.email());
/** "2027-06-30": a day, read in UTC. */
const day = z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/).transform((d) => new Date(`${d}T00:00:00Z`)).refine((d) => !Number.isNaN(d.getTime()));

/** A grant's window: from its first day at 00:00 UTC to the day after its last day. */
export function grantWindow(start: Date, end: Date): { startsAt: Date; endsAt: Date } {
  return { startsAt: start, endsAt: new Date(end.getTime() + DAY_MS) };
}

/** The last day of a grant (endsAt is the day after), as "YYYY-MM-DD". */
export const lastDay = (endsAt: Date) => new Date(endsAt.getTime() - DAY_MS).toISOString().slice(0, 10);

// ---------------------------------------------------------------- organizations

export const organizationSchema = z.object({
  id: z.string().min(1).optional(),
  name: z.string().trim().min(1).max(160),
  contact: z.string().trim().max(500).transform((v) => v || null),
  notes: z.string().trim().max(5000).transform((v) => v || null),
});

/** Creates or renames an organization; its name is unique. */
export async function saveOrganization(db: PrismaClient, actorId: string, input: z.input<typeof organizationSchema>) {
  const data = organizationSchema.parse(input);
  try {
    return await db.$transaction(async (tx) => {
      const org = data.id
        ? await tx.organization.update({ where: { id: data.id }, data: { name: data.name, contact: data.contact, notes: data.notes } })
        : await tx.organization.create({ data: { name: data.name, contact: data.contact, notes: data.notes } });
      await audit(tx, { actorId, action: "organization.save", details: { organizationId: org.id, name: org.name, created: !data.id } });
      return org;
    });
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "P2002") throw new BusinessError("name_taken");
    if (code === "P2025") throw new BusinessError("not_found");
    throw err;
  }
}

export type GrantState = "pending" | "active" | "upcoming" | "ended" | "revoked";

export function grantState(g: { startsAt: Date; endsAt: Date; revokedAt: Date | null; entitlementId: string | null }, now: Date): GrantState {
  if (g.revokedAt) return "revoked";
  if (g.endsAt <= now) return "ended";
  if (!g.entitlementId) return "pending";
  return g.startsAt > now ? "upcoming" : "active";
}

/** The organizations with the number of their grants in force (pending or not), by name. */
export async function listOrganizations(db: PrismaClient, now = new Date()) {
  const orgs = await db.organization.findMany({ orderBy: { name: "asc" }, include: { grants: { select: { startsAt: true, endsAt: true, revokedAt: true, entitlementId: true, email: true } } } });
  return orgs.map(({ grants, ...o }) => {
    const live = grants.filter((g) => !g.revokedAt && g.endsAt > now);
    return { ...o, people: new Set(live.map((g) => g.email)).size, grants: live.length, pending: live.filter((g) => !g.entitlementId).length };
  });
}

/** An organization and all its grants, by address then certification. */
export async function organizationDetail(db: PrismaClient, id: string) {
  return db.organization.findUnique({
    where: { id },
    include: { grants: { orderBy: [{ email: "asc" }, { certification: { code: "asc" } }], include: { certification: { select: { code: true } } } } },
  });
}

// ---------------------------------------------------------------- grants

export const grantRowSchema = z
  .object({
    email,
    /** Certification codes, or ["all"]: every active certification at the time of the grant. */
    certifications: z.array(z.string().trim().toLowerCase().regex(/^[a-z0-9-]{1,32}$/)).min(1),
    start: day,
    end: day,
  })
  .refine((r) => r.end >= r.start, { path: ["end"], message: "end before start" });
export type GrantRow = z.input<typeof grantRowSchema>;

/** The ids of the certifications named (all active ones for "all"); BusinessError when one is unknown or inactive. */
async function certificationIds(tx: Tx, codes: readonly string[]): Promise<{ id: string; code: string }[]> {
  if (codes.includes("all")) return tx.certification.findMany({ where: { active: true }, select: { id: true, code: true }, orderBy: { code: "asc" } });
  const unique = [...new Set(codes)];
  const found = await tx.certification.findMany({ where: { code: { in: unique }, active: true }, select: { id: true, code: true } });
  if (found.length !== unique.length) throw new BusinessError("inactive_certification");
  return found;
}

/** Makes the entitlement of a grant match it (dates, withdrawal); creates it when the address has an account. */
async function syncEntitlement(tx: Tx, grant: { id: string; email: string; certificationId: string; startsAt: Date; endsAt: Date; revokedAt: Date | null; entitlementId: string | null }) {
  const window = { startsAt: grant.startsAt, expiresAt: grant.endsAt, revokedAt: grant.revokedAt };
  if (grant.entitlementId) {
    await tx.entitlement.update({ where: { id: grant.entitlementId }, data: window });
    return true;
  }
  if (grant.revokedAt) return false;
  const user = await tx.user.findUnique({ where: { email: grant.email }, select: { id: true } });
  if (!user) return false;
  const entitlement = await tx.entitlement.create({ data: { userId: user.id, certificationId: grant.certificationId, source: "business", ...window }, select: { id: true } });
  await tx.businessGrant.update({ where: { id: grant.id }, data: { entitlementId: entitlement.id } });
  return true;
}

/**
 * At most this many grants (address × certification) in one action: they are
 * written one by one in a single transaction, which must end within its
 * timeout. A larger list is split into several imports.
 */
export const MAX_GRANTS_PER_ACTION = 1000;

/**
 * Gives (or gives again, with new dates) access to certifications for
 * addresses of an organization: one grant per address and certification,
 * applied at once to the addresses that have an account. All rows or none;
 * BusinessError("too_many") over MAX_GRANTS_PER_ACTION grants.
 */
export async function grantAccess(db: PrismaClient, actorId: string, organizationId: string, rows: readonly GrantRow[]) {
  if (rows.length > MAX_GRANTS_PER_ACTION) throw new BusinessError("too_many");
  const parsed = rows.map((r) => grantRowSchema.parse(r));
  return db.$transaction(
    async (tx) => {
      const org = await tx.organization.findUnique({ where: { id: organizationId }, select: { id: true } });
      if (!org) throw new BusinessError("not_found");
      const resolved: { row: (typeof parsed)[number]; certifications: { id: string; code: string }[] }[] = [];
      for (const row of parsed) resolved.push({ row, certifications: await certificationIds(tx, row.certifications) });
      if (resolved.reduce((n, r) => n + r.certifications.length, 0) > MAX_GRANTS_PER_ACTION) throw new BusinessError("too_many");
      let granted = 0;
      let applied = 0;
      const codes = new Set<string>();
      for (const { row, certifications } of resolved) {
        const { startsAt, endsAt } = grantWindow(row.start, row.end);
        for (const c of certifications) {
          codes.add(c.code);
          const key = { organizationId_email_certificationId: { organizationId, email: row.email, certificationId: c.id } };
          const grant = await tx.businessGrant.upsert({
            where: key,
            create: { organizationId, email: row.email, certificationId: c.id, startsAt, endsAt },
            update: { startsAt, endsAt, revokedAt: null },
          });
          granted += 1;
          if (await syncEntitlement(tx, grant)) applied += 1;
        }
      }
      await audit(tx, { actorId, action: "business.grant", details: { organizationId, people: new Set(parsed.map((r) => r.email)).size, grants: granted, applied, certifications: [...codes].sort((a, b) => a.localeCompare(b)) } });
      return { granted, applied, pending: granted - applied };
    },
    { timeout: 60_000 },
  );
}

/**
 * Moves the end of every grant in force of an organization (pending ones too)
 * to `end` (included). Only extends: a grant already over, or one that ends
 * after `end`, keeps its dates (to end one sooner, withdraw it).
 */
export async function extendOrganization(db: PrismaClient, actorId: string, organizationId: string, end: string, now = new Date()) {
  const parsedEnd = day.parse(end);
  const endsAt = new Date(parsedEnd.getTime() + DAY_MS);
  if (endsAt <= now) throw new BusinessError("invalid_dates");
  return db.$transaction(async (tx) => {
    const grants = await tx.businessGrant.findMany({ where: { organizationId, revokedAt: null, startsAt: { lt: endsAt }, endsAt: { gt: now, lt: endsAt } } });
    for (const g of grants) {
      await tx.businessGrant.update({ where: { id: g.id }, data: { endsAt } });
      await syncEntitlement(tx, { ...g, endsAt });
    }
    await audit(tx, { actorId, action: "business.extend", details: { organizationId, grants: grants.length, endsAt: endsAt.toISOString() } });
    return grants.length;
  });
}

/**
 * Withdraws grants now: one (grantId) or every grant in force of the
 * organization (upcoming ones too). Their access ends at once. A grant
 * already over is left as it is: its deletion stays 3 years after its end.
 */
export async function revokeGrants(db: PrismaClient, actorId: string, { organizationId, grantId }: { organizationId: string; grantId?: string }, now = new Date()) {
  return db.$transaction(async (tx) => {
    const grants = await tx.businessGrant.findMany({ where: { organizationId, revokedAt: null, endsAt: { gt: now }, ...(grantId && { id: grantId }) } });
    for (const g of grants) {
      await tx.businessGrant.update({ where: { id: g.id }, data: { revokedAt: now } });
      await syncEntitlement(tx, { ...g, revokedAt: now });
    }
    await audit(tx, { actorId, action: "business.revoke", details: { organizationId, grants: grants.length, ...(grantId && { grantId }) } });
    return grants.length;
  });
}

/**
 * Applies the pending grants of an address to its new account, in the
 * transaction that creates it. Grants already over or withdrawn stay as they are.
 */
export async function applyPendingGrants(tx: Tx, { userId, email: address, now = new Date() }: { userId: string; email: string; now?: Date }) {
  const pending = await tx.businessGrant.findMany({ where: { email: address.toLowerCase(), entitlementId: null, revokedAt: null, endsAt: { gt: now } } });
  for (const g of pending) {
    const entitlement = await tx.entitlement.create({ data: { userId, certificationId: g.certificationId, source: "business", startsAt: g.startsAt, expiresAt: g.endsAt }, select: { id: true } });
    await tx.businessGrant.update({ where: { id: g.id }, data: { entitlementId: entitlement.id } });
  }
  return pending.length;
}

// ---------------------------------------------------------------- CSV import

export interface CsvResult {
  rows: GrantRow[];
  errors: { line: number; message: string }[];
}

/**
 * Reads an import file: one line per address, `email,certifications,start,end`
 * (a header line is skipped). Certifications are separated by ";", "|" or
 * spaces, or "all"; dates are YYYY-MM-DD, the end date included. Every line
 * is checked: the caller imports nothing while one is wrong.
 */
export function parseGrantCsv(text: string): CsvResult {
  const result: CsvResult = { rows: [], errors: [] };
  const lines = text.replace(/^﻿/, "").split(/\r?\n/);
  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith("#")) return;
    const cells = line.split(/[,\t]/).map((c) => c.trim().replace(/^"(.*)"$/, "$1"));
    if (i === 0 && cells[0]?.toLowerCase() === "email") return;
    if (cells.length !== 4) {
      result.errors.push({ line: i + 1, message: "expected 4 columns: email,certifications,start,end" });
      return;
    }
    const [address, certs, start, end] = cells as [string, string, string, string];
    const certifications = certs.toLowerCase().split(/[;|\s]+/).filter(Boolean).map((c) => (c === "toutes" ? "all" : c));
    const row = { email: address, certifications, start, end };
    const parsed = grantRowSchema.safeParse(row);
    if (parsed.success) result.rows.push(row);
    else result.errors.push({ line: i + 1, message: parsed.error.issues.map((e) => `${e.path.join(".") || "line"}: ${e.message}`).join("; ") });
  });
  return result;
}

/** Deletes the grants ended or withdrawn more than GRANT_RETENTION_DAYS ago; their entitlements stay with the accounts. */
export async function purgeGrants(db: PrismaClient, now = new Date()): Promise<number> {
  const before = new Date(now.getTime() - GRANT_RETENTION_DAYS * DAY_MS);
  const { count } = await db.businessGrant.deleteMany({ where: { OR: [{ endsAt: { lt: before } }, { revokedAt: { lt: before } }] } });
  return count;
}
