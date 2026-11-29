import { describe, expect, it } from "vitest";
import { blogInputSchema, completeLanguages, isBlogSlug, type BlogError, type BlogInput } from "@/lib/blog";
import { parisDateTime, parisInput } from "@/lib/blog-dates";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const input = (over: Partial<BlogInput> = {}): BlogInput => ({
  slug: "az-104-exam-tips",
  title: { en: "AZ-104 tips" },
  description: { en: "How to prepare." },
  body: { en: "## Plan\n\nText." },
  certifications: ["az-104"],
  ...over,
});

describe("blog post input", () => {
  it("accepts lowercase words joined by hyphens as a slug, nothing else", () => {
    for (const ok of ["a", "az-104", "az-104-exam-tips", "x".repeat(80)]) expect(isBlogSlug(ok), ok).toBe(true);
    for (const bad of ["", "A", "a--b", "-a", "a-", "a_b", "a/b", "é", "x".repeat(81), 42]) expect(isBlogSlug(bad), String(bad)).toBe(false);
  });

  it("offers a language only when its title, description and body are all written", () => {
    expect(completeLanguages(input())).toEqual(["en"]);
    expect(completeLanguages(input({ title: { en: "T", fr: "T" }, description: { en: "D", fr: "D" }, body: { en: "B", fr: "B" } }))).toEqual(["en", "fr"]);
    expect(completeLanguages(input({ title: {}, description: {}, body: {} }))).toEqual([]);
  });

  it("refuses a language half written, a bad slug, too long a field or bad certification codes", () => {
    expect(blogInputSchema.safeParse(input()).success).toBe(true);
    // A draft may have no language yet.
    expect(blogInputSchema.safeParse(input({ title: {}, description: {}, body: {} })).success).toBe(true);
    expect(blogInputSchema.safeParse(input({ title: { en: "T", fr: "Titre" } })).success).toBe(false);
    expect(blogInputSchema.safeParse(input({ slug: "Bad Slug" })).success).toBe(false);
    expect(blogInputSchema.safeParse(input({ title: { en: "x".repeat(121) } })).success).toBe(false);
    expect(blogInputSchema.safeParse(input({ description: { en: "x".repeat(301) } })).success).toBe(false);
    expect(blogInputSchema.safeParse(input({ certifications: ["az 104"] })).success).toBe(false);
    expect(blogInputSchema.safeParse(input({ certifications: Array.from({ length: 11 }, (_, i) => `c${i}`) })).success).toBe(false);
    // Codes in lowercase, whatever was typed.
    expect(blogInputSchema.parse(input({ certifications: ["AZ-104"] })).certifications).toEqual(["az-104"]);
  });
});

describe("publication date in Paris time", () => {
  it("reads the form's date and time in Paris, winter and summer", () => {
    expect(parisDateTime("2026-12-01T09:00")?.toISOString()).toBe("2026-12-01T08:00:00.000Z");
    expect(parisDateTime("2026-07-01T09:00")?.toISOString()).toBe("2026-07-01T07:00:00.000Z");
    // Around the change of time (29 March 2026, 02:00 → 03:00; 25 October 2026, 03:00 → 02:00).
    expect(parisDateTime("2026-03-29T04:00")?.toISOString()).toBe("2026-03-29T02:00:00.000Z");
    expect(parisDateTime("2026-10-25T04:00")?.toISOString()).toBe("2026-10-25T03:00:00.000Z");
  });

  it("refuses anything but a valid date and time", () => {
    for (const bad of ["", "2026-12-01", "2026-12-01 09:00", "2026-02-30T09:00", "2026-12-01T24:00", "2026-12-01T09:60", "tomorrow"]) expect(parisDateTime(bad), bad).toBeNull();
  });

  it("shows an instant as the form's value, in Paris", () => {
    expect(parisInput(new Date("2026-12-01T08:00:00Z"))).toBe("2026-12-01T09:00");
    expect(parisInput(new Date("2026-07-01T07:00:30Z"))).toBe("2026-07-01T09:00");
    for (const v of ["2026-01-15T23:30", "2026-08-31T00:05"]) expect(parisInput(parisDateTime(v)!)).toBe(v);
  });
});

describe("blog messages", () => {
  it("has every blog and back-office text in both languages", () => {
    for (const ns of ["blog", "blogAdmin"] as const) expect(Object.keys(fr[ns]).sort()).toEqual(Object.keys(en[ns]).sort());
    expect(en.common.blog && fr.common.blog && en.admin.blog && fr.admin.blog).toBeTruthy();
    // Every error the back-office can return has its message.
    const codes: BlogError["code"][] = ["invalid", "slug_taken", "slug_locked", "unknown_certification", "no_language", "not_found", "published", "seen_future"];
    for (const c of codes) expect(en.blogAdmin, c).toHaveProperty(`error_${c}`);
  });
});
