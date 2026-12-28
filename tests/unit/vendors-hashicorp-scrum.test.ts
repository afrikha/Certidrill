/**
 * The HashiCorp and Scrum.org vendors: their names, documentation hosts,
 * links, all-or-nothing scoring and their texts.
 */
import { readFileSync } from "node:fs";
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { docsPage, groupByVendor, isDocsUrl, knownVendor, localizeDocsUrl, referenceWarnings, VENDORS, vendorOfUrl, vendorWarnings } from "@/lib/vendors";

const { hashicorp, scrum } = VENDORS;
const blueprintOf = (code: string) => parse(readFileSync(`content/${code}/blueprint.yaml`, "utf8"));

describe("the HashiCorp vendor", () => {
  it("is named by its alias, in any case", () => {
    for (const name of ["HashiCorp", "hashicorp", " HASHICORP "]) expect(knownVendor(name)?.key).toBe("hashicorp");
    expect(hashicorp).toMatchObject({ key: "hashicorp", name: "HashiCorp", docsName: "HashiCorp Developer", glossary: null });
    expect(hashicorp.scoring).toEqual({ multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" });
  });

  it("accepts the HashiCorp documentation, the Terraform Registry and the Git reference and book", () => {
    for (const url of [
      "https://developer.hashicorp.com/terraform/language/v1.12.x/state/purpose",
      "https://developer.hashicorp.com/certifications/terraform-associate",
      "https://registry.terraform.io/providers/hashicorp/aws/latest/docs",
      "https://git-scm.com/docs/git-clone",
      "https://git-scm.com/book/en/v2",
    ])
      expect(isDocsUrl(url, hashicorp), url).toBe(true);
    for (const url of [
      "http://developer.hashicorp.com/terraform",
      "https://www.hashicorp.com/blog",
      "https://discuss.hashicorp.com/",
      "https://git-scm.com/downloads",
      "https://github.com/hashicorp/terraform",
      "https://developer.hashicorp.com.example.com/terraform",
      "https://example.com/",
    ])
      expect(isDocsUrl(url, hashicorp), url).toBe(false);
  });

  it("keeps its links in English", () => {
    const url = "https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/init";
    for (const locale of ["en", "fr"] as const) {
      expect(hashicorp.localizeDocsUrl(url, locale)).toBe(url);
      expect(localizeDocsUrl(url, locale)).toBe(url);
    }
    expect(hashicorp.docsPage(url)).toBe(url);
    expect(docsPage(url)).toBe(url);
  });

  it("has its trademark and score notes, in English and French", () => {
    expect(en.vendors.hashicorp.trademark).toContain("not affiliated with or endorsed by HashiCorp");
    expect(fr.vendors.hashicorp.trademark).toContain("ni affilié à HashiCorp ni approuvé par HashiCorp");
    // The threshold comes from the blueprint, not from the text.
    const { passScore } = blueprintOf("terraform-004").blueprint;
    expect(createTranslator({ locale: "en", messages: en })("vendors.hashicorp.scoreNote", { n: passScore })).toContain(`${passScore}% is Certidrill's practice threshold`);
    expect(createTranslator({ locale: "fr", messages: fr })("vendors.hashicorp.scoreNote", { n: passScore })).toContain(`${passScore} % est le seuil`);
  });
});

describe("the Scrum.org vendor", () => {
  it("is named by its alias, in any case", () => {
    for (const name of ["Scrum.org", "scrum.org", " SCRUM.ORG "]) expect(knownVendor(name)?.key).toBe("scrum");
    expect(scrum).toMatchObject({ key: "scrum", name: "Scrum.org", docsName: "Scrum Guide", glossary: null });
    expect(scrum.scoring).toEqual({ multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" });
  });

  it("accepts the Scrum Guide only, not the site of Scrum.org", () => {
    const guide = "https://scrumguides.org/scrum-guide.html";
    expect(isDocsUrl(guide, scrum)).toBe(true);
    expect(vendorOfUrl(guide)?.key).toBe("scrum");
    for (const url of ["http://scrumguides.org/scrum-guide.html", "https://www.scrum.org/resources/blog", "https://scrum.org/", "https://www.scrumalliance.org/", "https://example.com/"]) {
      expect(isDocsUrl(url, scrum), url).toBe(false);
      expect(vendorOfUrl(url), url).toBeNull();
    }
    expect(referenceWarnings([{ url: guide }, { url: "https://www.scrum.org/resources/blog" }], scrum)).toEqual(["reference https://www.scrum.org/resources/blog is not on Scrum Guide (scrumguides.org)"]);
  });

  it("keeps its links in English", () => {
    const url = "https://scrumguides.org/scrum-guide.html";
    for (const locale of ["en", "fr"] as const) expect(localizeDocsUrl(url, locale)).toBe(url);
    expect(docsPage(url)).toBe(url);
  });

  it("has its trademark and score notes, in English and French", () => {
    for (const messages of [en, fr]) {
      expect(messages.vendors.scrum.trademark).toContain("Advanced Development Methods");
      expect(messages.vendors.scrum.trademark).toContain("Professional Scrum Master");
    }
    // The official passing score comes from the blueprint, not from the text.
    const { passScore } = blueprintOf("psm-i").blueprint;
    expect(createTranslator({ locale: "en", messages: en })("vendors.scrum.scoreNote", { n: passScore })).toContain(`passing score is ${passScore}%`);
    expect(createTranslator({ locale: "fr", messages: fr })("vendors.scrum.scoreNote", { n: passScore })).toContain(`est de ${passScore} %`);
  });
});

describe("both vendors", () => {
  it("are the last groups of the catalogue, after Cisco, with no order of their own", () => {
    const groups = groupByVendor([
      { vendor: "Scrum.org", code: "psm-i" },
      { vendor: "HashiCorp", code: "terraform-004" },
      { vendor: "Cisco", code: "ccna" },
      { vendor: "Microsoft", code: "az-104" },
    ]);
    expect(groups.map((g) => g.vendor.key)).toEqual(["microsoft", "cisco", "hashicorp", "scrum"]);
    expect(hashicorp.catalogOrder).toBeUndefined();
    expect(scrum.catalogOrder).toBeUndefined();
  });

  it("know the blueprints of terraform-004 and psm-i, scored as their exam", () => {
    for (const [code, key] of [["terraform-004", "hashicorp"], ["psm-i", "scrum"]] as const) {
      const file = blueprintOf(code);
      expect(knownVendor(file.certification.vendor)?.key).toBe(key);
      const { multi, dragdrop } = file.blueprint.scoring;
      expect({ multi, dragdrop }).toEqual({ multi: VENDORS[key].scoring.multi, dragdrop: VENDORS[key].scoring.dragdrop });
      expect(vendorWarnings({ certification: file.certification, blueprint: { scoring: { ...VENDORS[key].scoring, ...file.blueprint.scoring } } })).toEqual([]);
    }
  });
});
