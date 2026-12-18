/**
 * Refreshes lib/security/disposable-domains.json, the disposable e-mail
 * domains refused at sign-up (lib/security/email-identity.ts), from the list
 * of the disposable-email-domains project (public domain, CC0).
 *   npm run security:disposable
 * The change is a file of the repository: review it, commit it, deploy.
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";

const SOURCE = "https://raw.githubusercontent.com/disposable-email-domains/disposable-email-domains/main/disposable_email_blocklist.conf";
const TARGET = path.resolve(import.meta.dirname, "../lib/security/disposable-domains.json");
const DOMAIN = /^[a-z0-9.-]+\.[a-z]{2,}$/;

const response = await fetch(SOURCE);
if (!response.ok) throw new Error(`${SOURCE}: HTTP ${response.status}`);
const domains = [...new Set((await response.text()).split("\n").map((l) => l.trim().toLowerCase()).filter((l) => DOMAIN.test(l)))].sort((a, b) => a.localeCompare(b));
// A truncated download must not empty the list.
if (domains.length < 1000) throw new Error(`only ${domains.length} domains in ${SOURCE}: list not written`);
await writeFile(TARGET, `[\n${domains.map((d) => JSON.stringify(d)).join(",\n")}\n]\n`);
console.log(`${domains.length} domains written to ${path.relative(process.cwd(), TARGET)}`);
