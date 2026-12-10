/**
 * Sample questions of a certification, shown with their full correction on
 * its public page (/en/certifications/az-104): five real questions of the
 * exam bank, chosen once by tools/select-public-samples.ts and then never
 * drawn in a mock exam (lib/exam/bank-query.ts), so that a candidate does not
 * meet them again there. Only questions that stand alone (no case study, no
 * Yes/No series) are chosen, over the heaviest domains and several types.
 */
import { createHash } from "node:crypto";
import type { ContentStatus, Prisma, PrismaClient } from "@prisma/client";
import { examStatuses } from "@/lib/exam/bank-query";
import { checkExamBank } from "@/lib/content/publish";
import { examBank } from "@/lib/questions/usage";

/** Samples shown on a page; fewer when the bank could not spare them (SAMPLE_FALLBACK). */
export const SAMPLE_COUNT = 5;
/** What a certification keeps when five samples would leave its bank short of complete exams. */
export const SAMPLE_FALLBACK = 3;

export interface SampleCandidate {
  id: string;
  type: string;
  difficulty: number;
  domain: string;
}

/** A stable order, the same on every run and every database: no random draw. */
const rank = (id: string) => createHash("sha256").update(id).digest("hex");

/**
 * The questions to add to `chosen` (the samples kept) up to `count`: one per
 * domain in turn, heaviest domain first, so that three domains or more are
 * covered when the certification has them; in a domain, the type least
 * chosen so far (several types when there are several), then medium
 * difficulty, then a stable order.
 */
export function chooseSamples(
  candidates: readonly SampleCandidate[],
  domains: readonly { code: string; weight: number }[],
  count: number,
  chosen: readonly SampleCandidate[] = [],
): SampleCandidate[] {
  const picked = [...chosen];
  const taken = new Set(picked.map((q) => q.id));
  const byDomain = new Map<string, SampleCandidate[]>();
  for (const q of candidates) if (!taken.has(q.id)) byDomain.set(q.domain, [...(byDomain.get(q.domain) ?? []), q]);
  const order = [...domains]
    .filter((d) => byDomain.has(d.code))
    .sort((a, b) => b.weight - a.weight || (a.code < b.code ? -1 : 1))
    .map((d) => d.code);
  const added: SampleCandidate[] = [];
  const perDomain = (code: string) => picked.filter((q) => q.domain === code).length;
  while (picked.length < count) {
    // The domain with the fewest samples so far, the heaviest first among equals.
    const domain = order.filter((d) => (byDomain.get(d) ?? []).length > 0).sort((a, b) => perDomain(a) - perDomain(b) || order.indexOf(a) - order.indexOf(b))[0];
    if (!domain) break;
    const types = new Map<string, number>();
    for (const q of picked) types.set(q.type, (types.get(q.type) ?? 0) + 1);
    const pool = byDomain.get(domain)!;
    const best = [...pool].sort(
      (a, b) =>
        (types.get(a.type) ?? 0) - (types.get(b.type) ?? 0) ||
        Math.abs(a.difficulty - 2) - Math.abs(b.difficulty - 2) ||
        (rank(a.id) < rank(b.id) ? -1 : 1),
    )[0]!;
    byDomain.set(domain, pool.filter((q) => q.id !== best.id));
    picked.push(best);
    added.push(best);
  }
  return added;
}

export interface SampleSelection {
  code: string;
  /** kept: already had its samples; selected: chosen now; none: no question could be chosen. */
  outcome: "kept" | "selected" | "none";
  samples: { id: string; order: number; domain: string; type: string }[];
  /** Fewer than SAMPLE_COUNT because the bank could not spare them. */
  reduced: boolean;
  /** Whether the remaining bank still builds complete exams (as before the selection). */
  bankOk: boolean;
}

type Tx = Prisma.TransactionClient;

const STANDALONE = { caseStudyId: null, seriesId: null } as const;

async function currentSamples(db: Tx | PrismaClient, certificationId: string, statuses: ContentStatus[]) {
  const rows = await db.question.findMany({
    where: { certificationId, publicSample: true },
    select: { id: true, type: true, difficulty: true, status: true, caseStudyId: true, seriesId: true, publicSampleOrder: true, objective: { select: { domain: { select: { code: true } } } } },
    orderBy: [{ publicSampleOrder: "asc" }, { id: "asc" }],
  });
  return rows.map((q) => ({
    id: q.id,
    type: q.type as string,
    difficulty: q.difficulty,
    domain: q.objective.domain.code,
    valid: statuses.includes(q.status) && !q.caseStudyId && !q.seriesId,
  }));
}

/** Marks `ids` as the samples of the certification, in this order, and no other question. */
async function setSamples(tx: Tx, certificationId: string, ids: string[]) {
  await tx.question.updateMany({ where: { certificationId, publicSample: true, id: { notIn: ids } }, data: { publicSample: false, publicSampleOrder: null } });
  for (const [i, id] of ids.entries()) await tx.question.update({ where: { id }, data: { publicSample: true, publicSampleOrder: i + 1 } });
}

/**
 * Chooses the samples of one certification, idempotently: one that already has
 * its SAMPLE_COUNT samples (that may still enter an exam) keeps them, unless
 * `force`. Samples that may no longer appear (reported, retired) are replaced.
 * The remaining bank must still build complete exams (lib/content/publish.ts
 * checkExamBank) as it did before; otherwise only SAMPLE_FALLBACK are kept,
 * or none.
 */
export async function selectPublicSamples(db: PrismaClient, code: string, { force = false } = {}): Promise<SampleSelection> {
  const certification = await db.certification.findUniqueOrThrow({
    where: { code },
    select: { id: true, blueprints: { where: { current: true }, take: 1, select: { domains: { select: { code: true, weightMin: true, weightMax: true } } } } },
  });
  const statuses = examStatuses();
  const existing = await currentSamples(db, certification.id, statuses);
  const valid = existing.filter((q) => q.valid);
  const describe = (list: SampleCandidate[]) => list.map((q, i) => ({ id: q.id, order: i + 1, domain: q.domain, type: q.type }));
  if (!force && valid.length >= SAMPLE_COUNT && valid.length === existing.length) {
    return { code, outcome: "kept", samples: describe(valid), reduced: false, bankOk: (await checkExamBank(db, certification.id)).ok };
  }
  const domains = (certification.blueprints[0]?.domains ?? []).map((d) => ({ code: d.code, weight: d.weightMin + d.weightMax }));

  return db.$transaction(
    async (tx) => {
      const kept = force ? [] : valid.slice(0, SAMPLE_COUNT);
      // The bank as it is without any sample: the selection must not make it worse.
      await setSamples(tx, certification.id, []);
      const before = await checkExamBank(tx, certification.id);
      const rows = await tx.question.findMany({
        where: examBank({ certificationId: certification.id, status: { in: statuses }, ...STANDALONE }),
        select: { id: true, type: true, difficulty: true, objective: { select: { domain: { select: { code: true } } } } },
      });
      const candidates = rows.map((q) => ({ id: q.id, type: q.type as string, difficulty: q.difficulty, domain: q.objective.domain.code }));
      const five = [...kept, ...chooseSamples(candidates, domains, SAMPLE_COUNT, kept)];
      const fits = (after: { ok: boolean; shortfall: number }) => after.ok || (!before.ok && after.shortfall <= before.shortfall);
      for (const list of [five, five.slice(0, SAMPLE_FALLBACK), []]) {
        await setSamples(tx, certification.id, list.map((q) => q.id));
        const after = await checkExamBank(tx, certification.id);
        if (fits(after) || list.length === 0) {
          const unchanged = list.length === existing.length && list.every((q, i) => q.id === existing[i]?.id);
          let outcome: "none" | "kept" | "selected" = unchanged ? "kept" : "selected";
          if (list.length === 0) outcome = "none";
          return {
            code,
            outcome,
            samples: describe(list),
            reduced: list.length < SAMPLE_COUNT && five.length >= SAMPLE_COUNT,
            bankOk: after.ok,
          };
        }
      }
      throw new Error("unreachable");
    },
    { timeout: 120_000, maxWait: 10_000 },
  );
}
