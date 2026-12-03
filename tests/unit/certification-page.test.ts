import { describe, expect, it } from "vitest";
import { EXAM_FORMATS, examFormats, pageLanguages } from "@/lib/certification-page";

describe("certification page", () => {
  it("lists the formats an exam can draw, in the order of the page", () => {
    const typeMix = { dropdown: { min: 0.1, max: 0.15 }, single: { min: 0.35, max: 0.45 }, hotarea: { min: 0, max: 0 } };
    const structure = { caseStudies: { count: { min: 1, max: 2 }, questionsEach: { min: 4, max: 7 }, placement: "random" }, series: { count: { min: 1, max: 1 }, questionsEach: { min: 3, max: 4 } } };
    expect(examFormats(typeMix, structure)).toEqual(["single", "dropdown", "series_yesno", "case_study"]);
    // No case study or series that can appear, a share that cannot: not listed.
    expect(examFormats(typeMix, { caseStudies: { count: { min: 0, max: 0 }, questionsEach: { min: 4, max: 7 }, placement: "end" } })).toEqual(["single", "dropdown"]);
    expect(examFormats(null, null)).toEqual([]);
    expect(examFormats({ single: { max: "1" }, nope: { max: 1 } }, "x")).toEqual([]);
    expect(EXAM_FORMATS.at(-1)).toBe("case_study");
  });

  it("has a page in the languages of its exam that the site has", () => {
    expect(pageLanguages(["en", "fr"])).toEqual(["en", "fr"]);
    expect(pageLanguages(["en", "de"])).toEqual(["en"]);
  });
});
