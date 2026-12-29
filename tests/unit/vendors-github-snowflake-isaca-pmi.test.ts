/**
 * The GitHub, Snowflake, ISACA and PMI vendors: their names, documentation
 * hosts, scoring and their texts.
 */
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { docsNameOf, isDocsUrl, knownVendor, localizeDocsUrl, VENDORS } from "@/lib/vendors";

const KEYS = ["github", "snowflake", "isaca", "pmi"] as const;

describe("the GitHub, Snowflake, ISACA and PMI vendors", () => {
  it("are named by their aliases, in any case", () => {
    const names = { github: ["GitHub", " GITHUB "], snowflake: ["Snowflake"], isaca: ["ISACA", "isaca"], pmi: ["PMI", "Project Management Institute"] };
    for (const key of KEYS) for (const name of names[key]) expect(knownVendor(name)?.key, name).toBe(key);
  });

  it("accept their public sources, and nothing else", () => {
    const accepted = {
      github: ["https://docs.github.com/en/actions", "https://git-scm.com/book/en/v2", "https://github.com/actions/checkout", "https://learn.microsoft.com/en-us/training/github/"],
      snowflake: ["https://docs.snowflake.com/en/user-guide/warehouses"],
      isaca: ["https://csrc.nist.gov/pubs/sp/800/61/r3/final", "https://www.gao.gov/yellowbook"],
      pmi: ["https://scrumguides.org/scrum-guide.html", "https://www.gao.gov/products/gao-20-195g"],
    };
    const refused = {
      github: ["https://github.com/someone/project", "https://code.visualstudio.com/blogs", "http://docs.github.com/en/actions"],
      snowflake: ["https://www.snowflake.com/en/", "https://community.snowflake.com/s/"],
      isaca: ["https://www.isaca.org/credentialing/cism", "https://example.com/"],
      pmi: ["https://www.pmi.org/standards", "https://example.com/"],
    };
    for (const key of KEYS) {
      for (const url of accepted[key]) expect(isDocsUrl(url, VENDORS[key]), url).toBe(true);
      for (const url of refused[key]) expect(isDocsUrl(url, VENDORS[key]), url).toBe(false);
    }
  });

  it("keep their links in English", () => {
    for (const url of ["https://docs.github.com/en/actions", "https://docs.snowflake.com/en/user-guide/warehouses", "https://www.gao.gov/yellowbook"])
      for (const locale of ["en", "fr"] as const) expect(localizeDocsUrl(url, locale)).toBe(url);
  });

  it("name the sources of a correction after the certification's vendor, on hosts that several vendors accept", () => {
    const nist = "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final";
    expect(docsNameOf(nist, "ISACA")).toBe("NIST, GAO, ENISA");
    expect(docsNameOf(nist, "PMI")).toBe("Public project management guides");
    expect(docsNameOf(nist, "CNCF")).toBe("Kubernetes Documentation");
    expect(docsNameOf("https://www.gao.gov/yellowbook", "PMI")).toBe("Public project management guides");
    expect(docsNameOf("https://developer.hashicorp.com/terraform/cli", "HashiCorp")).toBe("HashiCorp Developer");
    expect(docsNameOf("https://git-scm.com/docs/git", "GitHub")).toBe("GitHub Docs");
    // Microsoft Learn keeps its name; a host that only another vendor accepts has that vendor's; an unknown one, the certification's.
    expect(docsNameOf("https://learn.microsoft.com/en-us/training/", "GitHub")).toBe("Microsoft Learn");
    expect(docsNameOf("https://docs.snowflake.com/en/user-guide/warehouses", "PMI")).toBe("Snowflake Documentation");
    expect(docsNameOf("https://example.com/", "PMI")).toBe("Public project management guides");
  });

  it("score GitHub exams per correct element, the others all or nothing", () => {
    expect(VENDORS.github.scoring).toMatchObject({ multi: "per_option", dragdrop: "per_element" });
    for (const key of ["snowflake", "isaca", "pmi"] as const) expect(VENDORS[key].scoring).toMatchObject({ multi: "all_or_nothing", dragdrop: "all_or_nothing" });
  });

  it("have their trademark and score notes, in English and French", () => {
    for (const key of KEYS) {
      expect(en.vendors[key].trademark).toContain("not affiliated with or endorsed by");
      expect(fr.vendors[key].trademark).toContain("ni affilié");
      expect(en.vendors[key].scoreNote.length).toBeGreaterThan(40);
      expect(fr.vendors[key].scoreNote.length).toBeGreaterThan(40);
    }
    for (const key of ["isaca", "pmi"] as const) {
      expect(createTranslator({ locale: "en", messages: en })(`vendors.${key}.scoreNote`, { n: 70 })).toContain("70% is Certidrill's practice threshold");
      expect(createTranslator({ locale: "fr", messages: fr })(`vendors.${key}.scoreNote`, { n: 70 })).toContain("70 % est le seuil");
    }
  });
});
