/**
 * Sign-up checks against several accounts for one person (decision of
 * 2026-12-18), with the discovery exam (lib/exam/discovery.ts):
 *   - disposable addresses are refused (list of the disposable-email-domains
 *     project, refreshed with `npm run security:disposable`);
 *   - a variant of an address that has an account (sub-address "+…" at the
 *     mail services that have them, dots of a Gmail address) is treated as
 *     that address: it reaches the same mailbox, so the person already has
 *     an account.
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
 * Mail services where "+…" is a sub-address of the same mailbox. Elsewhere (a
 * company's or a school's domain), "a+b@x.fr" and "a@x.fr" may be two people:
 * no variant is looked for there.
 */
const SUBADDRESS = ["outlook.com", "outlook.fr", "hotmail.com", "hotmail.fr", "live.com", "live.fr", "msn.com", "icloud.com", "me.com", "mac.com", "proton.me", "protonmail.com", "pm.me", "fastmail.com"];

/**
 * The mailbox an address reaches, at the services above: without its
 * sub-address ("+…") and, at Gmail, without the dots of the name. Null
 * elsewhere, and when the name is only a sub-address ("+x@…"): no variant is
 * looked for.
 */
export function mailboxKey(email: string): string | null {
  const { local, domain } = split(email);
  const name = local.split("+")[0]!;
  if (!name) return null;
  if (GMAIL.has(domain)) return `${name.replaceAll(".", "")}@gmail.com`;
  return SUBADDRESS.includes(domain) ? `${name}@${domain}` : null;
}

const list = (domains: Iterable<string>) => [...domains].map((d) => `'${d}'`).join(", ");
/**
 * mailboxKey() in SQL, on the column "email" (kept in step with it: see the
 * integration test). The same expression is indexed (migration
 * 20261218400000_user_mailbox_key): keep both identical, constants only.
 */
export const MAILBOX_KEY_SQL = `(CASE
  WHEN split_part(lower("email"), '@', 2) IN (${list(GMAIL)})
    THEN replace(split_part(split_part(lower("email"), '@', 1), '+', 1), '.', '') || '@gmail.com'
  WHEN split_part(lower("email"), '@', 2) IN (${list(SUBADDRESS)})
    THEN split_part(split_part(lower("email"), '@', 1), '+', 1) || '@' || split_part(lower("email"), '@', 2)
END)`;
const KEY_SQL = Prisma.raw(MAILBOX_KEY_SQL);

/**
 * True when another account reaches the same mailbox as `email` (the address
 * itself is looked up as usual, by its unique index). Uses the expression
 * index "user_mailbox_key".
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
