/**
 * Quote requests of the business offer (/business, formule Entreprise B3):
 * checked, stored in quote_requests, then the owner is told
 * (QUOTE_NOTIFY_EMAIL) and the requester gets an acknowledgement in the
 * language of the page, both through the e-mail queue (lib/email/quote.ts).
 * Followed in /admin/quotes; deleted 3 years after their last change.
 */
import type { Prisma, PrismaClient, QuoteStatus } from "@prisma/client";
import { z } from "zod";
import { audit } from "@/lib/audit";
import { locales } from "@/lib/i18n/config";
import { quoteNotifyAddress } from "@/lib/email/quote";
import { QUOTE_DURATIONS, QUOTE_MESSAGE_MAX } from "./form";
import { QUOTE_STATUSES } from "./statuses";

export { QUOTE_DURATIONS, QUOTE_MESSAGE_MAX } from "./form";

/** ISO 3166-1 alpha-2 codes, named in the visitor's language by Intl.DisplayNames. */
export const COUNTRY_CODES = (
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ " +
  "DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT " +
  "JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI " +
  "NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK " +
  "TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW"
).split(" ");

export { QUOTE_STATUSES } from "./statuses";
/** A request is deleted this long after its last change (privacy policy). */
export const QUOTE_RETENTION_DAYS = 3 * 365;

/** One line: line breaks and runs of spaces become one space (the company goes into an e-mail subject). */
const line = (max: number) =>
  z.string().transform((s) => s.replaceAll(/\s+/g, " ").trim()).pipe(z.string().min(1).max(max));

export const quoteSchema = z.object({
  name: line(120),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  company: line(160),
  country: z.enum(COUNTRY_CODES as [string, ...string[]]),
  employees: z.coerce.number().int().min(2).max(1_000_000),
  /** Codes of the certifications, or ["all"]. */
  certifications: z.array(z.string().trim().toLowerCase().regex(/^[a-z0-9-]{1,32}$/)).min(1).max(100),
  duration: z.enum(QUOTE_DURATIONS),
  message: z.string().trim().max(QUOTE_MESSAGE_MAX).optional().transform((m) => m || null),
  consent: z.boolean().refine((v) => v),
  locale: z.enum(locales),
});
export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteField = keyof QuoteInput;

export class QuoteError extends Error {
  constructor(readonly fields: QuoteField[]) {
    super(`invalid quote request: ${fields.join(", ")}`);
    this.name = "QuoteError";
  }
}

/** The request checked: every field in error at once (QuoteError), certifications among the active ones. */
export async function parseQuote(db: PrismaClient, input: QuoteInput) {
  const parsed = quoteSchema.safeParse(input);
  const fields = new Set<QuoteField>(parsed.success ? [] : parsed.error.issues.map((i) => i.path[0] as QuoteField));
  if (!parsed.success) throw new QuoteError([...fields]);
  const data = parsed.data;
  const all = data.certifications.includes("all");
  const wanted = all ? [] : [...new Set(data.certifications)];
  if (wanted.length > 0) {
    const active = await db.certification.count({ where: { code: { in: wanted }, active: true } });
    if (active !== wanted.length) throw new QuoteError(["certifications"]);
  }
  return { ...data, all, wanted };
}

/**
 * An address gets at most one acknowledgement in this time: the form does not
 * prove that the address is the requester's, so it cannot be used to send
 * repeated e-mails to someone else. The requests are all stored and notified.
 */
export const QUOTE_ACK_INTERVAL_MS = 24 * 3_600_000;

/**
 * Stores a request and queues its e-mails, in one transaction: the
 * acknowledgement unless the address got one in the last
 * QUOTE_ACK_INTERVAL_MS, the owner's notice when an address gets them.
 */
export async function createQuoteRequest(db: PrismaClient, input: QuoteInput, now = new Date()) {
  const q = await parseQuote(db, input);
  return db.$transaction(async (tx) => {
    // Two requests for the same address at once: the second waits for the first.
    const lockKey = `quote_ack:${q.email}`;
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`;
    const acknowledged = await tx.emailOutbox.count({
      where: { kind: "quote_ack", quoteRequest: { email: q.email }, sendAfter: { gt: new Date(now.getTime() - QUOTE_ACK_INTERVAL_MS) } },
    });
    const quote = await tx.quoteRequest.create({
      data: {
        name: q.name,
        email: q.email,
        company: q.company,
        country: q.country,
        employees: q.employees,
        certifications: q.wanted,
        allCertifications: q.all,
        durationMonths: q.duration === "other" ? null : Number(q.duration),
        message: q.message,
        locale: q.locale,
        consentAt: now,
        createdAt: now,
      },
      select: { id: true },
    });
    const emails: Prisma.EmailOutboxCreateManyInput[] = [];
    if (acknowledged === 0) emails.push({ quoteRequestId: quote.id, kind: "quote_ack", payload: {}, dedupeKey: `quote_ack:${quote.id}`, sendAfter: now });
    if (quoteNotifyAddress()) emails.push({ quoteRequestId: quote.id, kind: "quote_notice", payload: {}, dedupeKey: `quote_notice:${quote.id}`, sendAfter: now });
    await tx.emailOutbox.createMany({ data: emails, skipDuplicates: true });
    return quote;
  });
}

/** The requests, newest first; of one status when given. */
export function listQuotes(db: PrismaClient, status?: QuoteStatus) {
  return db.quoteRequest.findMany({ where: status ? { status } : {}, orderBy: { createdAt: "desc" }, take: 200 });
}

/** Counts by status, for the filter. */
export async function quoteCounts(db: PrismaClient): Promise<Record<QuoteStatus, number>> {
  const rows = await db.quoteRequest.groupBy({ by: ["status"], _count: { _all: true } });
  const counts = Object.fromEntries(QUOTE_STATUSES.map((s) => [s, 0])) as Record<QuoteStatus, number>;
  for (const r of rows) counts[r.status] = r._count._all;
  return counts;
}

export const quoteUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(QUOTE_STATUSES),
  notes: z.string().trim().max(5000).transform((n) => n || null),
});

/** Changes the status and the internal notes of a request; audited (without the notes: they may name people). */
export async function updateQuote(db: PrismaClient, actorId: string, input: z.input<typeof quoteUpdateSchema>) {
  const data = quoteUpdateSchema.parse(input);
  return db.$transaction(async (tx) => {
    const before = await tx.quoteRequest.findUnique({ where: { id: data.id }, select: { status: true, company: true } });
    if (!before) return null;
    const quote = await tx.quoteRequest.update({ where: { id: data.id }, data: { status: data.status, notes: data.notes } });
    await audit(tx, { actorId, action: "quote.update", details: { quoteId: data.id, from: before.status, to: data.status } });
    return quote;
  });
}

/** Deletes the requests unchanged for QUOTE_RETENTION_DAYS (their queued e-mails go with them). */
export async function purgeQuotes(db: PrismaClient, now = new Date()): Promise<number> {
  const before = new Date(now.getTime() - QUOTE_RETENTION_DAYS * 86_400_000);
  const { count } = await db.quoteRequest.deleteMany({ where: { updatedAt: { lt: before } } });
  return count;
}
