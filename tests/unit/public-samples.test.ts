import { describe, expect, it } from "vitest";
import { chooseSamples, type SampleCandidate } from "@/lib/public-samples";

const q = (id: string, domain: string, type = "single", difficulty = 2): SampleCandidate => ({ id, domain, type, difficulty });

describe("chooseSamples", () => {
  const domains = [
    { code: "small", weight: 0.2 },
    { code: "heavy", weight: 0.7 },
    { code: "mid", weight: 0.5 },
    { code: "light", weight: 0.3 },
  ];
  const bank = [
    ...["h1", "h2", "h3", "h4"].map((id) => q(id, "heavy")),
    q("h5", "heavy", "multi"),
    ...["m1", "m2"].map((id) => q(id, "mid")),
    q("m3", "mid", "dropdown"),
    q("l1", "light"),
    q("s1", "small"),
  ];

  it("covers the heaviest domains first, one each, then again from the heaviest", () => {
    const picked = chooseSamples(bank, domains, 5);
    expect(picked.map((p) => p.domain)).toEqual(["heavy", "mid", "light", "small", "heavy"]);
  });

  it("varies the types: the type least chosen so far comes first in a domain", () => {
    const picked = chooseSamples(bank, domains, 5);
    expect(new Set(picked.map((p) => p.type)).size).toBeGreaterThanOrEqual(2);
    expect(picked[1]).toMatchObject({ domain: "mid", type: "dropdown" });
  });

  it("prefers medium difficulty, then a stable order: the same choice on every run", () => {
    const easyOrHard = [q("e", "heavy", "single", 1), q("m", "heavy", "single", 2), q("h", "heavy", "single", 3)];
    expect(chooseSamples(easyOrHard, domains, 1).map((p) => p.id)).toEqual(["m"]);
    expect(chooseSamples(bank, domains, 5)).toEqual(chooseSamples([...bank].reverse(), domains, 5));
  });

  it("tops up the samples kept, never choosing one twice, and stops when the bank runs out", () => {
    const kept = [q("h1", "heavy"), q("m1", "mid")];
    const added = chooseSamples(bank, domains, 5, kept);
    expect(added).toHaveLength(3);
    expect(added.map((p) => p.id)).not.toContain("h1");
    expect(added.map((p) => p.domain)).toEqual(["light", "small", "heavy"]);
    expect(chooseSamples([q("x", "heavy"), q("y", "unknown")], domains, 5).map((p) => p.id)).toEqual(["x"]);
  });
});
