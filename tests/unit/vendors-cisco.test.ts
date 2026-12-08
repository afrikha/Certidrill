/**
 * The Cisco vendor (docs/SPECS-CISCO.md): its names, documentation hosts,
 * English-only links, all-or-nothing scoring and its texts.
 */
import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { docsPage, groupByVendor, isDocsUrl, knownVendor, localizeDocsUrl, VENDORS, vendorOfUrl } from "@/lib/vendors";

const cisco = VENDORS.cisco;

describe("the Cisco vendor", () => {
  it("is named by its aliases, in any case", () => {
    for (const name of ["Cisco", "cisco", " Cisco Systems "]) expect(knownVendor(name)?.key).toBe("cisco");
    expect(cisco).toMatchObject({ name: "Cisco", docsName: "Cisco Documentation", glossary: null });
    expect(cisco.scoring).toMatchObject({ multi: "all_or_nothing", dragdrop: "all_or_nothing" });
  });

  it("accepts the Cisco documentation and the standards the exam rests on", () => {
    for (const url of [
      "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/configuration/xe-16/iro-xe-16-book.html",
      "https://learningnetwork.cisco.com/s/ccna-exam-topics",
      "https://developer.cisco.com/docs/",
      "https://documentation.meraki.com/General_Administration",
      "https://www.rfc-editor.org/rfc/rfc1918",
      "https://datatracker.ietf.org/doc/html/rfc4291",
      "https://docs.ansible.com/ansible/latest/index.html",
      "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig",
      "https://support.apple.com/guide/mac-help/welcome/mac",
      "https://man7.org/linux/man-pages/man8/ip.8.html",
    ])
      expect(isDocsUrl(url, cisco), url).toBe(true);
    for (const url of ["http://www.cisco.com/x", "https://example.com/", "https://learn.microsoft.com/en-us/azure/", "https://support.apple.com/en-us/102346", "https://man7.org/tlpi/"])
      expect(isDocsUrl(url, cisco), url).toBe(false);
    expect(vendorOfUrl("https://www.cisco.com/c/en/us/support/index.html")?.key).toBe("cisco");
    // Learn stays Microsoft's documentation.
    expect(vendorOfUrl("https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig")?.key).toBe("microsoft");
  });

  it("keeps its links as they are (English only)", () => {
    const url = "https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7039-1.html";
    expect(localizeDocsUrl(url, "fr")).toBe(url);
    expect(docsPage(url)).toBe(url);
  });

  it("has its trademark and score notes, in English and French", () => {
    expect(en.vendors.cisco.trademark).toContain("Cisco Systems, Inc.");
    expect(fr.vendors.cisco.trademark).toContain("Cisco Systems, Inc.");
    expect(en.vendors.cisco.scoreNote).toContain("80%");
    expect(fr.vendors.cisco.scoreNote).toContain("80 %");
  });

  it("is a fifth group of the catalogue, after Google Cloud", () => {
    const groups = groupByVendor([
      { vendor: "Cisco", code: "ccna" },
      { vendor: "Google Cloud", code: "gcp-ace" },
      { vendor: "Microsoft", code: "az-104" },
    ]);
    expect(groups.map((g) => g.vendor.key)).toEqual(["microsoft", "google", "cisco"]);
  });
});
