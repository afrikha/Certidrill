/**
 * The discovery exam (decision of 2026-12-18): every user at the free level
 * is given the same mock exam of a certification. A new account therefore
 * meets the questions it would have met with the first one, and creating
 * accounts does not open the rest of the bank.
 *
 * The exam is drawn once with a seed of the certification, then kept in
 * discovery_exam and given as is while all its questions stay in the bank
 * and the blueprint is the same. When a question leaves the bank (retired,
 * reported by a user) or the blueprint changes, it is drawn again with its
 * questions preferred: only the ones that left are replaced, so reporting a
 * question does not bring a new exam either.
 */
import type { Prisma } from "@prisma/client";
import { assembleExam, type AssembledExam, type AssembledSection, type AssemblyBank, type AssemblyBlueprint, type AssemblyHistory } from "./assembler";

/** The same seed for every free user of a certification. */
export const discoverySeed = (certificationId: string) => `discovery:${certificationId}`;

/** The discovery exam as kept in the database. */
export interface SavedDiscovery {
  blueprintId: string;
  sections: AssembledSection[];
  targetTotal: number;
  shortfall: number;
}

/** True when every question and group of the saved exam may still enter an exam. */
function stillInBank(sections: readonly AssembledSection[], bank: AssemblyBank): boolean {
  const ids = new Set([...bank.questions, ...bank.caseStudies.flatMap((c) => c.questions), ...bank.series.flatMap((s) => s.questions)].map((q) => q.id));
  const caseStudies = new Set(bank.caseStudies.map((c) => c.id));
  const series = new Set(bank.series.map((s) => s.id));
  return sections.every((s) => {
    if (s.kind === "case_study" && !caseStudies.has(s.caseStudyId)) return false;
    if (s.kind === "series" && !series.has(s.seriesId)) return false;
    return s.questionIds.every((id) => ids.has(id));
  });
}

/**
 * A history that makes the assembler keep `kept`: every other question of
 * the bank counts as seen, all at the same time. The case studies and series
 * that hold a kept question stay unseen as a whole, so that the group is
 * drawn again rather than another one.
 */
export function discoveryHistory(bank: AssemblyBank, kept: readonly string[]): AssemblyHistory {
  const keep = new Set(kept);
  const groups = [...bank.caseStudies, ...bank.series];
  const keptGroups = new Set(groups.filter((g) => g.questions.some((q) => keep.has(q.id))).flatMap((g) => g.questions.map((q) => q.id)));
  const all = [...bank.questions, ...groups.flatMap((g) => g.questions)];
  return { seenAt: new Map(all.filter((q) => !keep.has(q.id) && !keptGroups.has(q.id)).map((q) => [q.id, 0])), missed: new Set() };
}

/**
 * The discovery exam to give now. `changed` is true when it differs from the
 * saved one (or none was saved): the caller saves it with the attempt.
 */
export function discoveryExam(input: {
  certificationId: string;
  blueprintId: string;
  blueprint: AssemblyBlueprint;
  bank: AssemblyBank;
  saved: SavedDiscovery | null;
}): { exam: AssembledExam; changed: boolean } {
  const { certificationId, blueprintId, blueprint, bank, saved } = input;
  const seed = discoverySeed(certificationId);
  // A shortfall is filled as soon as the bank allows it.
  if (saved && saved.blueprintId === blueprintId && saved.shortfall === 0 && stillInBank(saved.sections, bank)) {
    return { exam: { seed, targetTotal: saved.targetTotal, sections: saved.sections, shortfall: 0, reused: 0 }, changed: false };
  }
  const kept = saved?.sections.flatMap((s) => s.questionIds) ?? [];
  const history: AssemblyHistory = kept.length ? discoveryHistory(bank, kept) : { seenAt: new Map(), missed: new Set() };
  const exam = assembleExam({ blueprint, bank, history, seed });
  // The other questions counted as seen only to steer the draw: none of them was seen by the candidate.
  return { exam: { ...exam, reused: 0 }, changed: true };
}

/** Reads the saved exam of a row (null when there is none). */
export function savedDiscovery(row: { blueprintId: string; sections: Prisma.JsonValue; targetTotal: number; shortfall: number } | null): SavedDiscovery | null {
  if (!row || !Array.isArray(row.sections)) return null;
  return { blueprintId: row.blueprintId, sections: row.sections as unknown as AssembledSection[], targetTotal: row.targetTotal, shortfall: row.shortfall };
}
