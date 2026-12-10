/**
 * Chooses the sample questions of each active certification, shown with their
 * correction on its public page and no longer drawn in mock exams
 * (lib/public-samples.ts). Safe to run again: a certification that has its
 * samples keeps them.
 *   npm run samples:select                     every active certification
 *   npm run samples:select -- --cert az-104    some (codes separated by commas)
 *   npm run samples:select -- --force az-104   chooses again for these codes
 * Writes a report to scripts/out/public-samples-report.md and prints it.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { PrismaClient } from "@prisma/client";
import { SAMPLE_COUNT, selectPublicSamples, type SampleSelection } from "../lib/public-samples";

const REPORT = path.resolve(import.meta.dirname, "../scripts/out/public-samples-report.md");

const codesOf = (values: string[] | undefined) => (values ?? []).flatMap((v) => v.split(",")).map((c) => c.trim().toLowerCase()).filter(Boolean);

function report(results: SampleSelection[], at: Date): string {
  const lines = [
    "# Public sample questions",
    "",
    `Run: ${at.toISOString()} · ${SAMPLE_COUNT} per certification · statuses: ${process.env.EXAM_INCLUDE_UNPUBLISHED === "true" ? "published, reviewed, draft (EXAM_INCLUDE_UNPUBLISHED)" : "published"}`,
    "",
    "| Certification | Outcome | Order | Question | Domain | Type |",
    "| --- | --- | --- | --- | --- | --- |",
  ];
  for (const r of results) {
    const reduced = r.reduced ? ` (reduced to ${r.samples.length}: the bank could not spare ${SAMPLE_COUNT})` : "";
    const short = r.bankOk ? "" : " · bank short of complete exams";
    const outcome = `${r.outcome}${reduced}${short}`;
    if (r.samples.length === 0) lines.push(`| ${r.code} | ${outcome} | | | | |`);
    for (const s of r.samples) lines.push(`| ${r.code} | ${s.order === 1 ? outcome : ""} | ${s.order} | \`${s.id}\` | ${s.domain} | ${s.type} |`);
  }
  const reduced = results.filter((r) => r.reduced).map((r) => r.code);
  const none = results.filter((r) => r.outcome === "none").map((r) => r.code);
  lines.push("", `Reduced: ${reduced.join(", ") || "none"} · without samples: ${none.join(", ") || "none"}`, "");
  return lines.join("\n");
}

async function main() {
  const { values } = parseArgs({ options: { cert: { type: "string", multiple: true }, force: { type: "string", multiple: true } } });
  const force = new Set(codesOf(values.force));
  const db = new PrismaClient();
  try {
    const asked = new Set([...codesOf(values.cert), ...force]);
    const certifications = await db.certification.findMany({
      where: { active: true, ...(asked.size > 0 && { code: { in: [...asked] } }) },
      select: { code: true },
      orderBy: { code: "asc" },
    });
    const unknown = [...asked].filter((c) => !certifications.some((x) => x.code === c));
    if (unknown.length > 0) throw new Error(`Not an active certification: ${unknown.join(", ")}`);
    const results: SampleSelection[] = [];
    for (const { code } of certifications) {
      const r = await selectPublicSamples(db, code, { force: force.has(code) });
      console.error(`${code.padEnd(12)} ${r.outcome.padEnd(9)} ${r.samples.length}${r.reduced ? " (reduced)" : ""}`);
      results.push(r);
    }
    const text = report(results, new Date());
    await mkdir(path.dirname(REPORT), { recursive: true });
    await writeFile(REPORT, text);
    console.log(text);
  } finally {
    await db.$disconnect();
  }
}

try {
  await main();
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
