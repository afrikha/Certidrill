/**
 * Checks every public certification page of a running site (spec A7): the
 * pages listed by its sitemap.xml, both languages. Each must answer 200 with a
 * single H1, a title of 65 characters at most, a meta description, 5 sample
 * questions (3 when reduced) with their correction in the initial HTML, valid
 * structured data, reciprocal hreflang links and at least 3 links to other
 * certification pages (lib/cert-page-check.ts). Also lists the facts of the
 * real exam missing from lib/certification-data/exam-facts.json (A5), the passing
 * score and booking page of the e-mails included (spec « date d'examen » B6).
 *   npm run check:cert-pages                                   http://localhost:3000
 *   npm run check:cert-pages -- --base https://certidrill.com
 *   npm run check:cert-pages -- --cert az-104,cka              some certifications
 * The site must be local, the compose service `app` or certidrill.com
 * (ALLOWED_HOSTS). Writes the report to scripts/out/cert-pages-report.md
 * (--out <file name> for another name in that folder) and prints its summary;
 * exits with 1 when a page fails.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { JSDOM } from "jsdom";
import { checkCertificationPage, checkReciprocity, pathOf, type PageCheck } from "../lib/cert-page-check";
import { EXAM_FACT_FIELDS, examFactsOf } from "../lib/certification-data";

const { values } = parseArgs({
  options: {
    base: { type: "string", default: "http://localhost:3000" },
    out: { type: "string", default: "cert-pages-report.md" },
    cert: { type: "string", multiple: true },
    concurrency: { type: "string", default: "4" },
  },
});

/** The sites this tool reads: a local server, the compose service, production. */
const ALLOWED_HOSTS = ["localhost", "127.0.0.1", "app", "certidrill.com", "www.certidrill.com"] as const;
const PROTOCOLS = ["http:", "https:"] as const;

/** The site's origin, rebuilt from the allowed values only; anything else is refused. */
function siteBase(input: string): string {
  const url = new URL(input);
  const host = ALLOWED_HOSTS.find((h) => h === url.hostname);
  const protocol = PROTOCOLS.find((p) => p === url.protocol);
  if (!host || !protocol) throw new Error(`--base must be http(s) on ${ALLOWED_HOSTS.join(", ")}: ${input}`);
  const port = url.port ? Number(url.port) : null;
  const suffix = port ? `:${port}` : "";
  return `${protocol}//${host}${suffix}`;
}

const OUT_DIR = path.resolve(import.meta.dirname, "../scripts/out");
/** The report, always in scripts/out (only the file name of --out is kept). */
const outFile = path.join(OUT_DIR, path.basename(values.out!));
const base = siteBase(values.base!);
const only = new Set((values.cert ?? []).flatMap((v) => v.split(",")).map((c) => c.trim().toLowerCase()).filter(Boolean));

/** The certification pages of the sitemap, as paths (/en/certifications/az-104). */
async function sitemapPaths(): Promise<string[]> {
  const res = await fetch(`${base}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml: ${res.status}`);
  const xml = await res.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => pathOf(m[1]!)).filter((p) => /^\/(en|fr)\/certifications\/[a-z0-9-]+$/.test(p));
  return [...new Set(paths)].filter((p) => only.size === 0 || only.has(p.split("/").at(-1)!)).sort((a, b) => a.localeCompare(b));
}

async function check(pagePath: string): Promise<PageCheck> {
  try {
    const res = await fetch(base + pagePath, { redirect: "manual", headers: { "accept-language": pagePath.startsWith("/fr") ? "fr" : "en" } });
    const doc = res.status === 200 ? new JSDOM(await res.text()).window.document : null;
    return checkCertificationPage(pagePath, res.status, doc);
  } catch (err) {
    return { ...checkCertificationPage(pagePath, 0, null), errors: [`fetch failed: ${(err as Error).message}`] };
  }
}

/** Runs `fn` on each item, `limit` at a time, keeping the order. */
async function pool<T, R>(items: readonly T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.max(1, limit) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]!);
    }
  }));
  return out;
}

const cell = (s: string) => s.replaceAll("|", String.raw`\|`);

function missingFacts(codes: readonly string[]): { code: string; missing: string[]; lastChecked: string | null }[] {
  return codes.map((code) => {
    const facts = examFactsOf(code);
    const missing = EXAM_FACT_FIELDS.filter((f) => !facts?.[f]);
    return { code, missing: [...missing], lastChecked: facts?.lastChecked ?? null };
  });
}

function report(pages: readonly PageCheck[], at: Date): string {
  const failing = pages.filter((p) => p.errors.length > 0);
  const codes = [...new Set(pages.map((p) => p.code))].sort((a, b) => a.localeCompare(b));
  const count = (test: (p: PageCheck) => boolean) => pages.filter(test).length;
  const lines = [
    "# Certification pages",
    "",
    `Run: ${at.toISOString()} · site: ${base} · ${pages.length} pages (${codes.length} certifications × languages) · ${pages.length - failing.length} pass, ${failing.length} fail`,
    "",
    "| Check | Pages that fail |",
    "| --- | --- |",
    `| Status 200 | ${count((p) => p.status !== 200)} |`,
    `| A single H1 | ${count((p) => p.errors.some((e) => e.endsWith(" H1")))} |`,
    `| Title ≤ 65 characters | ${count((p) => p.errors.some((e) => e.startsWith("title") || e === "no title"))} |`,
    `| Meta description | ${count((p) => p.errors.includes("no meta description"))} (outside 140–160 characters: ${count((p) => p.warnings.some((w) => w.startsWith("meta description")))}) |`,
    `| Sample questions and corrections | ${count((p) => p.errors.some((e) => e.includes("sample questions")))} (reduced to 3: ${count((p) => p.warnings.some((w) => w.includes("reduced")))}) |`,
    `| Valid JSON-LD | ${count((p) => p.errors.some((e) => e.startsWith("JSON-LD") || e === "no JSON-LD"))} |`,
    `| Reciprocal hreflang | ${count((p) => p.errors.some((e) => e.includes("hreflang")))} |`,
    `| ≥ 3 links to other certifications | ${count((p) => p.errors.some((e) => e.includes("links to other certification")))} |`,
    "",
  ];
  if (failing.length > 0) {
    lines.push("## Failures", "", "| Page | Problems |", "| --- | --- |");
    for (const p of failing) lines.push(`| ${p.path} | ${cell(p.errors.join("; "))} |`);
    lines.push("");
  }
  const warned = pages.filter((p) => p.warnings.length > 0);
  if (warned.length > 0) {
    lines.push("## To look at", "", "| Page | Notes |", "| --- | --- |");
    for (const p of warned) lines.push(`| ${p.path} | ${cell(p.warnings.join("; "))} |`);
    lines.push("");
  }
  lines.push("## Every page", "", "| Page | Title (characters) | Description | Samples | Linked certifications |", "| --- | --- | --- | --- | --- |");
  for (const p of pages) lines.push(`| ${p.path} | ${cell(p.title)} (${p.title.length}) | ${p.description.length} | ${p.samples} | ${p.certificationLinks.join(", ")} |`);
  lines.push("", "## Facts of the real exam (A5)", "", "Missing from lib/certification-data/exam-facts.json: not shown on the page. Fields: price, deliveredBy (test centre), validityMonths, renewal, prerequisites.", "", "| Certification | Missing | Checked on |", "| --- | --- | --- |");
  for (const f of missingFacts(codes)) lines.push(`| ${f.code} | ${f.missing.length === 0 ? "none" : f.missing.join(", ")} | ${f.lastChecked ?? "never"} |`);
  return lines.join("\n") + "\n";
}

async function main() {
  const paths = await sitemapPaths();
  const which = only.size > 0 ? ` for ${[...only].join(", ")}` : "";
  if (paths.length === 0) throw new Error(`no certification page in ${base}/sitemap.xml${which}`);
  const pages = await pool(paths, Number(values.concurrency), check);
  checkReciprocity(pages);
  const text = report(pages, new Date());
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(outFile, text);
  const failing = pages.filter((p) => p.errors.length > 0);
  console.log(text.split("\n## ")[0]);
  console.log(`Report: ${outFile}`);
  process.exitCode = failing.length > 0 ? 1 : 0;
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
