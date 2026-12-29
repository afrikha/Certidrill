/**
 * How many questions each domain still needs for 10 exams without a repeated question.
 * Adds placeholder questions in memory (objectives, types and difficulties in the blueprint's proportions), domain by
 * domain, until the real assembler passes the CI rule on several series of seeds. Writes nothing.
 *   npx tsx factory/bank-targets.ts pmp [exams=10]
 */
import path from "node:path";
import { loadBank } from "../lib/content/bank";
import { loadCertification } from "../lib/content/loader";
import type { BlueprintStructure } from "../lib/content/schema";
import { assembleExam, type CandidateQuestion } from "../lib/exam/assembler";
import { outsideWeight } from "../tools/questions/simulate";

const [cert, count] = [process.argv[2] ?? "", Number(process.argv[3] ?? 10)];
const content = await loadCertification(path.resolve("content", cert));
const bank = await loadBank(content);
const bp = content.blueprint.blueprint;
const blueprint = {
  minQuestions: bp.questionCount.min, maxQuestions: bp.questionCount.max, typeMix: bp.typeMix, difficultyMix: bp.difficultyMix,
  structure: bp.structure as BlueprintStructure,
  domains: content.blueprint.domains.map((d) => ({ code: d.code, weightMin: d.weight.min, weightMax: d.weight.max })),
};
const real: CandidateQuestion[] = bank.questions.map((q) => ({ id: q.id, domain: q.domain, objective: q.objective, type: q.type, difficulty: q.difficulty }));
const types = Object.entries(bp.typeMix).map(([type, m]) => ({ type: type as CandidateQuestion["type"], share: (m!.min + m!.max) / 2 }));
const levels = [bp.difficultyMix.easy, bp.difficultyMix.medium, bp.difficultyMix.hard].map((share, i) => ({ level: (i + 1) as CandidateQuestion["difficulty"], share }));

/** The key furthest below its share of `total`. */
function neediest<K>(shares: { key: K; share: number }[], have: Map<K, number>, total: number): K {
  return shares.map((s) => ({ key: s.key, gap: s.share * total - (have.get(s.key) ?? 0) })).sort((a, b) => b.gap - a.gap)[0]!.key;
}

function grown(targets: Map<string, number>): CandidateQuestion[] {
  const out = [...real];
  for (const d of blueprint.domains) {
    const mine = out.filter((q) => q.domain === d.code);
    const objectives = [...new Set(mine.map((q) => q.objective))];
    const tally = (f: (q: CandidateQuestion) => unknown) => { const m = new Map<unknown, number>(); for (const q of mine) m.set(f(q), (m.get(f(q)) ?? 0) + 1); return m; };
    for (let i = mine.length; i < targets.get(d.code)!; i++) {
      const q: CandidateQuestion = {
        id: `new-${d.code}-${i}`, domain: d.code,
        objective: neediest(objectives.map((key) => ({ key, share: 1 / objectives.length })), tally((x) => x.objective) as Map<string, number>, i + 1),
        type: neediest(types.map((t) => ({ key: t.type, share: t.share })), tally((x) => x.type) as Map<CandidateQuestion["type"], number>, i + 1),
        difficulty: neediest(levels.map((l) => ({ key: l.level, share: l.share })), tally((x) => x.difficulty) as Map<CandidateQuestion["difficulty"], number>, i + 1),
      };
      mine.push(q); out.push(q);
    }
  }
  return out;
}

/**
 * The domains to enlarge after one series of exams: those with no unseen question left when an exam breaks the CI rule.
 * (The domain out of range is often another one: the assembler takes its unseen questions rather than repeat one.)
 */
function failing(questions: CandidateQuestion[], series: string): Set<string> {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const history = { seenAt: new Map<string, number>(), missed: new Set<string>() };
  const bad = new Set<string>();
  for (let i = 0; i < count; i++) {
    const exam = assembleExam({ blueprint, bank: { questions, caseStudies: [], series: [] }, history, seed: `${series}-${i}` });
    const ids = exam.sections.flatMap((s) => s.questionIds);
    const broken = exam.shortfall > 0 || ids.some((id) => history.seenAt.has(id))
      || blueprint.domains.some((d) => outsideWeight(ids.filter((id) => byId.get(id)!.domain === d.code).length, ids.length, d.weightMin, d.weightMax));
    for (const id of ids) history.seenAt.set(id, i);
    if (!broken) continue;
    const spent = blueprint.domains.filter((d) => questions.every((q) => q.domain !== d.code || history.seenAt.has(q.id)));
    for (const d of spent.length ? spent : blueprint.domains) bad.add(d.code);
  }
  return bad;
}

const targets = new Map(blueprint.domains.map((d) => [d.code, real.filter((q) => q.domain === d.code).length]));
const mean = (bp.questionCount.min + bp.questionCount.max) / 2;
for (const d of blueprint.domains) targets.set(d.code, Math.max(targets.get(d.code)!, Math.ceil(count * mean * d.weightMin)));
for (let round = 0; round < 200; round++) {
  const questions = grown(targets);
  // CI's own seeds, then two other series, so that the result isn't an accident of one draw.
  const bad = new Set(["sim", "alt", "ter"].flatMap((s) => [...failing(questions, s)]));
  if (!bad.size) break;
  for (const code of bad) targets.set(code, targets.get(code)! + 1);
}
let missing = 0;
for (const d of blueprint.domains) {
  const have = real.filter((q) => q.domain === d.code).length;
  missing += targets.get(d.code)! - have;
  console.log(`${cert} ${d.code}: ${have} -> ${targets.get(d.code)} (+${targets.get(d.code)! - have})`);
}
console.log(`${cert}: +${missing} questions; remaining failures with CI seeds: ${[...failing(grown(targets), "sim")].join(", ") || "none"}`);
