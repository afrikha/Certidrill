import { describe, expect, it } from "vitest";
import { assembleExam, type AssembledExam, type AssemblyBank } from "@/lib/exam/assembler";
import { discoveryExam, discoveryHistory, discoverySeed, savedDiscovery, type SavedDiscovery } from "@/lib/exam/discovery";
import { az104Blueprint, makeBank } from "./fixtures/bank";

const bank = makeBank();
const ids = (exam: AssembledExam) => exam.sections.flatMap((s) => s.questionIds);
const draw = (b: AssemblyBank, saved: SavedDiscovery | null, blueprintId = "bp-1") =>
  discoveryExam({ certificationId: "cert-1", blueprintId, blueprint: az104Blueprint, bank: b, saved });
const save = (exam: AssembledExam, blueprintId = "bp-1"): SavedDiscovery => ({ blueprintId, sections: exam.sections, targetTotal: exam.targetTotal, shortfall: exam.shortfall });
const first = draw(bank, null).exam;
const without = (b: AssemblyBank, id: string): AssemblyBank => ({
  questions: b.questions.filter((q) => q.id !== id),
  caseStudies: b.caseStudies.filter((c) => !c.questions.some((q) => q.id === id)),
  series: b.series.filter((s) => !s.questions.some((q) => q.id === id)),
});
const shared = (a: AssembledExam, b: AssembledExam) => ids(a).filter((id) => ids(b).includes(id)).length;

describe("discoveryExam", () => {
  it("draws the exam of the certification's seed, the same for everyone, nothing reused", () => {
    const again = draw(bank, null);
    expect(again.changed).toBe(true);
    expect(again.exam).toEqual(first);
    expect(first).toEqual({ ...assembleExam({ blueprint: az104Blueprint, bank, history: { seenAt: new Map(), missed: new Set() }, seed: discoverySeed("cert-1") }), reused: 0 });
    expect(ids(first)).toHaveLength(first.targetTotal);
    expect(ids(discoveryExam({ certificationId: "cert-2", blueprintId: "bp-1", blueprint: az104Blueprint, bank, saved: null }).exam)).not.toEqual(ids(first));
  });

  it("gives the saved exam as is while its questions stay in the bank, new questions or not", () => {
    const grown = makeBank({ perDomain: { "1": 40, "2": 40, "3": 40, "4": 40, "5": 40 } });
    const kept = { ...grown, questions: [...grown.questions, ...bank.questions.filter((q) => !grown.questions.some((g) => g.id === q.id))] };
    for (const b of [bank, kept]) {
      const result = draw(b, save(first));
      expect(result.changed).toBe(false);
      expect(result.exam.sections).toEqual(first.sections);
    }
  });

  it("replaces only the questions that left the bank", () => {
    const main = first.sections.find((s) => s.kind === "main")!;
    const gone = main.questionIds[0]!;
    const result = draw(without(bank, gone), save(first));
    expect(result.changed).toBe(true);
    expect(ids(result.exam)).not.toContain(gone);
    expect(ids(result.exam)).toHaveLength(first.targetTotal);
    expect(shared(result.exam, first)).toBe(first.targetTotal - 1);
    // The groups (case studies, series) are the same.
    const groups = (e: AssembledExam) => e.sections.filter((s) => s.kind !== "main");
    expect(groups(result.exam)).toEqual(groups(first));
  });

  it("replaces a case study that left the bank, and keeps the rest", () => {
    const study = first.sections.find((s) => s.kind === "case_study")!;
    const result = draw(without(bank, study.questionIds[0]!), save(first));
    const others = ids(first).filter((id) => !study.questionIds.includes(id));
    expect(others.every((id) => ids(result.exam).includes(id))).toBe(true);
    expect(result.exam.sections.some((s) => s.kind === "case_study" && s.caseStudyId === study.caseStudyId)).toBe(false);
  });

  it("draws again with the same questions when the blueprint changes, or to fill a shortfall", () => {
    for (const saved of [save(first, "bp-0"), { ...save(first), shortfall: 2 }]) {
      const result = draw(bank, saved);
      expect(result.changed).toBe(true);
      expect(shared(result.exam, first)).toBe(first.targetTotal);
    }
  });
});

describe("discoveryHistory", () => {
  it("marks as seen the questions outside the exam, whole groups of the exam aside", () => {
    const study = first.sections.find((s) => s.kind === "case_study")!;
    const cs = bank.caseStudies.find((c) => c.id === study.caseStudyId)!;
    const history = discoveryHistory(bank, ids(first));
    for (const id of ids(first)) expect(history.seenAt.has(id)).toBe(false);
    for (const q of cs.questions) expect(history.seenAt.has(q.id)).toBe(false);
    expect(history.seenAt.size).toBeGreaterThan(0);
    expect(history.missed.size).toBe(0);
  });
});

describe("savedDiscovery", () => {
  it("reads a row, and nothing from a missing or malformed one", () => {
    expect(savedDiscovery(null)).toBeNull();
    expect(savedDiscovery({ blueprintId: "b", sections: {}, targetTotal: 1, shortfall: 0 })).toBeNull();
    expect(savedDiscovery({ blueprintId: "b", sections: [{ kind: "main", questionIds: ["q"] }], targetTotal: 1, shortfall: 0 })).toEqual({
      blueprintId: "b",
      sections: [{ kind: "main", questionIds: ["q"] }],
      targetTotal: 1,
      shortfall: 0,
    });
  });
});
