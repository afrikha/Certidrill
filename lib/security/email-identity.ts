/**
 * Sign-up checks against several accounts for one person (decision of
 * 2026-12-18), with the discovery exam (lib/exam/discovery.ts):
 *   - disposable addresses are refused (list of the disposable-email-domains
 *     project, refreshed with `npm run security:disposable`);
 *   - a variant of an address that has an account (sub-address "+…", dots of
 *     a Gmail address) is treated as that address: it reaches the same
 *     mailbox, so the person already has an account.
 * Nothing is stored: the variants are compared on the addresses themselves.
 */
import { Prisma, type PrismaClient } from "@prisma/client";
import disposable from "./disposable-domains.json";

const DISPOSABLE: ReadonlySet<string> = new Set(disposable);

/** Domains where the dots of the name are ignored (Gmail), under their one name. */
const GMAIL = new Set(["gmail.com", "googlemail.com"]);

function split(email: string): { local: string; domain: string } {
  const lower = email.trim().toLowerCase();
  const at = lower.indexOf("@");
  return { local: lower.slice(0, at), domain: lower.slice(at + 1) };
}

/** True for an address of a disposable domain, or of one of its subdomains. */
export function isDisposableEmail(email: string): boolean {
  const labels = split(email).domain.split(".");
  for (let i = 0; i < labels.length - 1; i++) if (DISPOSABLE.has(labels.slice(i).join("."))) return true;
  return false;
}

/**
 * The mailbox an address reaches: without its sub-address ("+…") and, at
 * Gmail, without the dots of the name. Null when the name is only a
 * sub-address ("+x@…"): no variant is looked for.
 */
export function mailboxKey(email: string): string | null {
  const { local, domain } = split(email);
  const name = local.split("+")[0]!;
  if (!name) return null;
  return GMAIL.has(domain) ? `${name.replaceAll(".", "")}@gmail.com` : `${name}@${domain}`;
}

/** mailboxKey() in SQL, on the column "email" (kept in step with it: see the integration test). */
const KEY_SQL = Prisma.sql`CASE
  WHEN split_part(lower("email"), '@', 2) IN ('gmail.com', 'googlemail.com')
    THEN replace(split_part(split_part(lower("email"), '@', 1), '+', 1), '.', '') || '@gmail.com'
  ELSE split_part(split_part(lower("email"), '@', 1), '+', 1) || '@' || split_part(lower("email"), '@', 2)
END`;

/**
 * True when another account reaches the same mailbox as `email` (the address
 * itself is looked up as usual, by its unique index). A scan of the accounts:
 * sign-ups are few and limited per IP.
 */
export async function hasVariantAccount(db: PrismaClient | Prisma.TransactionClient, email: string): Promise<boolean> {
  const key = mailboxKey(email);
  if (!key) return false;
  const rows = await db.$queryRaw<unknown[]>`SELECT 1 FROM "user" WHERE "email" <> ${email.trim().toLowerCase()} AND ${KEY_SQL} = ${key} LIMIT 1`;
  return rows.length > 0;
}

/**
 * Within a transaction, waits for the other sign-ups of the same mailbox
 * (pg_advisory_xact_lock, released at commit): two variants confirmed at
 * once ("a@x.com", "a+1@x.com") are checked one after the other, so the
 * second sees the account of the first. The unique index on "email" covers
 * only the address itself.
 */
export async function lockMailbox(tx: Prisma.TransactionClient, email: string): Promise<void> {
  const key = mailboxKey(email) ?? email.trim().toLowerCase();
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`mailbox:${key}`}))`;
}
