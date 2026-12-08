/**
 * The Google Cloud vendor (docs/SPECS-GOOGLE-CLOUD.md §3.1, §3.2): its
 * names, documentation hosts, English-only links, all-or-nothing scoring,
 * its texts; the fifteen Google Cloud certifications of content/, in the
 * catalogue order Foundational, Associate, Professional.
 */
import path from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { loadCertification } from "@/lib/content/loader";
import { docsPage, groupByVendor, isDocsUrl, knownVendor, localizeDocsUrl, VENDORS, vendorOfUrl, vendorWarnings } from "@/lib/vendors";
import { simulate } from "@/tools/questions/simulate";

const google = VENDORS.google;
const FOUNDATIONAL = ["gcp-cdl", "gcp-gail"];
const GCP = [...FOUNDATIONAL, "gcp-ace", "gcp-adp", "gcp-gwa", "gcp-pca", "gcp-paa", "gcp-pdbe", "gcp-pcd", "gcp-pde", "gcp-pcde", "gcp-pcse", "gcp-pcne", "gcp-pmle", "gcp-psoe"];

describe("the Google Cloud vendor", () => {
  it("is named by its aliases, in any case", () => {
    for (const name of ["Google Cloud", "google", "GCP", " google cloud "]) expect(knownVendor(name)?.key).toBe("google");
    expect(google).toMatchObject({ name: "Google Cloud", docsName: "Google Cloud Documentation", glossary: null });
    expect(google.scoring).toMatchObject({ multi: "all_or_nothing", dragdrop: "all_or_nothing" });
  });

  it("accepts the hosts of §3.1, and on github.com only Google Cloud's repositories", () => {
    for (const url of [
      "https://cloud.google.com/architecture/framework",
      "https://docs.cloud.google.com/iam/docs/overview",
      "https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf",
      "https://support.google.com/cloud/answer/6158849",
      "https://ai.google.dev/gemini-api/docs",
      "https://developers.google.com/identity",
      "https://firebase.google.com/docs",
      "https://registry.terraform.io/providers/hashicorp/google/latest/docs",
      "https://developer.hashicorp.com/terraform/docs",
      "https://github.com/GoogleCloudPlatform/cloud-foundation-fabric",
      "https://geminicli.com/docs",
      "https://antigravity.google/docs",
      "https://google.github.io/adk-docs/",
      "https://knowledge.workspace.google.com/admin/users",
      "https://sre.google/sre-book/table-of-contents/",
      "https://github.com/googleapis/mcp-toolbox",
      "https://github.com/hashicorp/terraform-provider-google/blob/main/README.md",
      "https://www.google.com/appsstatus/dashboard/",
      "https://code.claude.com/docs/en/google-vertex-ai",
    ])
      expect(isDocsUrl(url, google), url).toBe(true);
    for (const url of ["http://cloud.google.com/x", "https://example.com/", "https://github.com/someone/fabric", "https://github.com/hashicorp/terraform", "https://www.google.com/url?q=https://example.com", "https://code.claude.com/", "https://learn.microsoft.com/en-us/azure/"])
      expect(isDocsUrl(url, google), url).toBe(false);
    expect(vendorOfUrl("https://docs.cloud.google.com/run/docs")?.key).toBe("google");
    // A CNCF repository stays the CNCF's.
    expect(vendorOfUrl("https://github.com/kubernetes/kubernetes")?.key).toBe("cncf");
    expect(vendorOfUrl("https://kubernetes.io/docs/")?.key).toBe("cncf");
  });

  it("keeps its links as they are (English only)", () => {
    const url = "https://docs.cloud.google.com/compute/docs/instances?hl=en";
    expect(localizeDocsUrl(url, "fr")).toBe(url);
    expect(docsPage(url)).toBe(url);
  });

  it("has its trademark and score notes, in English and French", () => {
    expect(en.vendors.google.trademark).toBe("Google Cloud, Google Workspace and the Google Cloud certification names are trademarks of Google LLC. Certidrill is not affiliated with or endorsed by Google.");
    expect(fr.vendors.google.trademark).toBe("Google Cloud, Google Workspace et les noms des certifications Google Cloud sont des marques de Google LLC. Certidrill n'est ni affilié à Google ni approuvé par Google.");
    expect(en.vendors.google.scoreNote).toContain("{n}% is Certidrill's practice threshold");
    expect(fr.vendors.google.scoreNote).toContain("{n} % est le seuil");
  });

  it("is a fourth group of the catalogue, after Microsoft, AWS and the CNCF", () => {
    const groups = groupByVendor([{ vendor: "Google Cloud", code: "gcp-pca" }, { vendor: "CNCF", code: "kcna" }, { vendor: "Microsoft", code: "az-104" }, { vendor: "AWS", code: "saa-c03" }]);
    expect(groups.map((g) => g.vendor.name)).toEqual(["Microsoft", "AWS", "Kubernetes", "Google Cloud"]);
    // The CNCF stays the organization named where the site says it is not affiliated with it.
    expect(groups.map((g) => g.vendor.organization ?? g.vendor.name)).toEqual(["Microsoft", "AWS", "CNCF", "Google Cloud"]);
  });

  it("lists its certifications Foundational, then Associate, then Professional; the other vendors keep their order", () => {
    const given = [...GCP].sort().map((code) => ({ vendor: "Google Cloud", code }));
    const groups = groupByVendor([...given, { vendor: "AWS", code: "saa-c03" }, { vendor: "AWS", code: "clf-c02" }, { vendor: "Google Cloud", code: "gcp-zzz" }]);
    expect(groups.find((g) => g.vendor.key === "google")!.certifications.map((c) => c.code)).toEqual([...GCP, "gcp-zzz"]);
    expect(groups.find((g) => g.vendor.key === "aws")!.certifications.map((c) => c.code)).toEqual(["saa-c03", "clf-c02"]);
    expect(google.catalogOrder).toEqual(GCP);
  });
});

describe("the Google Cloud certifications", () => {
  it.each(GCP)("%s: vendor Google Cloud, inactive, scored in percent with all-or-nothing rules, timed and sized as Google's exam", async (code) => {
    const content = await loadCertification(path.resolve(__dirname, "../../content", code));
    const { certification, blueprint } = content.blueprint;
    expect(knownVendor(certification.vendor)?.key).toBe("google");
    // gcp-cdl is the one Google Cloud exam offered in French.
    expect(certification).toMatchObject({ languages: code === "gcp-cdl" ? ["en", "fr"] : ["en"], active: false });
    expect(blueprint).toMatchObject({
      maxScore: 100,
      passScore: 70,
      durationMin: FOUNDATIONAL.includes(code) ? 90 : 120,
      questionCount: code === "gcp-pde" ? { min: 40, max: 50 } : { min: 50, max: 60 },
    });
    // gcp-pca alone has case studies.
    expect(blueprint.structure.caseStudies.count).toEqual(code === "gcp-pca" ? { min: 2, max: 2 } : { min: 0, max: 0 });
    expect(vendorWarnings(content.blueprint)).toEqual([]);
  });

  it("gcp-pca draws two case studies per exam, interleaved; gcp-ace none", async () => {
    const pca = await simulate(await loadCertification(path.resolve(__dirname, "../../content/gcp-pca")), 5);
    const ace = await simulate(await loadCertification(path.resolve(__dirname, "../../content/gcp-ace")), 5);
    const exams = (s: typeof pca) => s.lines.filter((l) => l.startsWith("exam "));
    for (const line of exams(pca)) expect(line).toMatch(/sections m, case studies 2 /);
    for (const line of exams(ace)) expect(line).toMatch(/sections m, case studies 0 /);
    expect([pca.reused, pca.shortfall, pca.outOfRange.length, ace.reused, ace.shortfall, ace.outOfRange.length]).toEqual([0, 0, 0, 0, 0, 0]);
  }, 60_000);

  it.each(GCP.filter((c) => c !== "gcp-pca" && c !== "gcp-ace"))("%s draws full exams with no case study", async (code) => {
    const sim = await simulate(await loadCertification(path.resolve(__dirname, "../../content", code)), 3);
    for (const line of sim.lines.filter((l) => l.startsWith("exam "))) expect(line).toMatch(/case studies 0 /);
    expect([sim.reused, sim.shortfall, sim.outOfRange.length]).toEqual([0, 0, 0]);
  }, 60_000);
});
