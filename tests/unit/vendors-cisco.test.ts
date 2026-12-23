/**
 * The Cisco vendor (docs/SPECS-CISCO.md): its names, documentation hosts,
 * links, all-or-nothing scoring and its texts.
 */
import { readFileSync } from "node:fs";
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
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
      "https://github.com/CiscoDevNet/ydk-gen",
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows",
      "https://learn.microsoft.com/en-us/powershell/module/defender/start-mpscan",
      "https://learn.microsoft.com/en-us/cpp/build/reference/gs-buffer-security-check",
      "https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows",
      "https://support.google.com/websearch/answer/2466433",
      "https://support.google.com/googleplay/answer/2812853",
      "https://support.microsoft.com/en-us/outlook/getstarted/outlook-for-windows-not-responding-hangs-freezes-or-stops-working",
      "https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options",
      "https://dnacentersdk.readthedocs.io/en/latest/",
      // Wave 2: CCST, CCNA Automation, CCNA Cybersecurity.
      "https://support.apple.com/en-us/102346",
      "https://docs.python.org/3/library/json.html",
      "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
      "https://www.first.org/cvss/v3.1/specification-document",
      "https://learn.microsoft.com/en-us/windows/security/",
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
      // Wave 3: ENCOR.
      "https://help.puppet.com/core/current/Content/PuppetCore/puppet_index.htm",
      "https://docs.chef.io/",
      "https://docs.saltproject.io/en/latest/topics/about_salt_project.html",
      // Wave 4: SCOR.
      "https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.6/introduction/what-data-can-i-index",
      "https://splunk.github.io/splunk-add-on-for-amazon-web-services/",
      "https://duo.com/docs/trust-monitor",
      "https://docs.sse.cisco.com/sse-user-guide/docs/welcome-cisco-secure-access",
      "https://securitydocs.cisco.com/secure-access-sub-landing-page",
      "https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf",
      "https://docs.xdr.security.cisco.com/Content/home.htm",
      "https://docs.cmd.cisco.com/en/Content/secure-email-threat-defense-user-guide/homeUG.htm",
      "https://docs.manage.security.cisco.com/multicloud/g_network-analytics.html",
      "https://genai.owasp.org/llm-top-10/",
      "https://www.cisecurity.org/benchmark/cisco",
      "https://www.law.cornell.edu/cfr/text/47/15.407",
      "https://www.etsi.org/technologies/wireless-mobile-technologies/",
      "https://spaces.cisco.com/setupguide/app-captive-portals/",
      "https://roomos.cisco.com/xapi", "https://roomos.cisco.com/doc/TechDocs/MacroTutorial", "https://apphub.webex.com/",
      "https://www.o-ran.org/specifications", "https://www.3gpp.org/technologies/5g-system-overview", "https://1.ieee802.org/security/802-1ae/",
      "https://www.etsi.org/deliver/etsi_gs/NFV/001_099/002/01.02.01_60/gs_NFV002v010201p.pdf",
      "https://networkmanager.dev/docs/api/latest/nmcli.html",
      "https://ebpf.io/what-is-ebpf/",
      "https://kubernetes.io/docs/concepts/security/",
      "https://oasis-open.github.io/cti-documentation/",
      "https://cloudsecurityalliance.org/research/cloud-controls-matrix",
      // Wave 11: ENCC.
      "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html",
      "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways",
      "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview",
      "https://docs.megaport.com/mve/cisco",
      // Wave 11: SSCA.
      "https://docs.cilium.io/en/stable/overview/intro/",
      "https://tetragon.io/docs/overview/",
      "https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html",
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
      // Wave 12: ENNA.
      "https://opentelemetry.io/docs/what-is-opentelemetry/",
      "https://www.itu.int/rec/T-REC-G.107",
      "https://developer.chrome.com/docs/devtools/network",
      // Wave 12: SDSI.
      "https://capec.mitre.org/data/definitions/98.html",
      "https://slsa.dev/spec/v1.2/",
      "https://trivy.dev/docs/latest/guide/",
      "https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en",
      "https://commission.europa.eu/law/law-topic/data-protection/data-protection-explained_en",
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html",
      "https://docs.cloud.google.com/run/docs/securing/security",
      "https://aws.amazon.com/directconnect/sla/",
      // Wave 13: DCID.
      "https://infinibandta.org/ibta-specification/",
      "https://fibrechannel.org/roadmap/",
      // Wave 17: AITECH, WLSD.
      "https://arxiv.org/abs/2005.11401",
      "https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm",
      "https://pandas.pydata.org/docs/user_guide/missing_data.html",
      "https://scikit-learn.org/stable/modules/preprocessing.html",
      "https://blogs.cisco.com/ai/security-framework",
      "https://huggingface.co/docs/hub/model-cards",
      "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14",
      "https://docs.hamina.com/hamina", "https://www.ekahau.com/products/", "https://www.oscium.com/products/chanalyzer/",
    ])
      expect(isDocsUrl(url, cisco), url).toBe(true);
    for (const url of ["http://www.cisco.com/x", "https://example.com/", "https://arxiv.org/pdf/2005.11401", "https://huggingface.co/models", "https://blogs.cisco.com/networking/x", "https://learn.microsoft.com/en-us/azure/", "https://support.apple.com/kb/index", "https://man7.org/tlpi/", "https://docs.aws.amazon.com/ec2/", "https://www.hhs.gov/about/", "https://github.com/someone/repo", "https://duo.com/pricing", "https://kubernetes.io/blog/", "https://oasis-open.github.io/other/", "https://www.cisecurity.org/controls", "https://opentelemetry.io/blog/", "https://developer.chrome.com/blog/", "https://slsa.dev/blog", "https://www.isa.org/membership", "https://www.law.cornell.edu/wex/", "https://spaces.cisco.com/pricing/", "https://roomos.cisco.com/print"])
      expect(isDocsUrl(url, cisco), url).toBe(false);
    expect(vendorOfUrl("https://www.cisco.com/c/en/us/support/index.html")?.key).toBe("cisco");
    // Learn stays Microsoft's documentation.
    expect(vendorOfUrl("https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig")?.key).toBe("microsoft");
    expect(vendorOfUrl("https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html")?.key).toBe("aws");
    // kubernetes.io stays the Kubernetes documentation.
    expect(vendorOfUrl("https://kubernetes.io/docs/concepts/security/")?.key).not.toBe("cisco");
  });

  it("keeps Cisco links in English and gives Microsoft and Apple support articles in French", () => {
    const url = "https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7039-1.html";
    expect(localizeDocsUrl(url, "fr")).toBe(url);
    expect(docsPage(url)).toBe(url);
    expect(localizeDocsUrl("https://support.apple.com/en-us/102346", "fr")).toBe("https://support.apple.com/fr-fr/102346");
    expect(localizeDocsUrl("https://support.apple.com/en-us/102346", "en")).toBe("https://support.apple.com/en-us/102346");
    // Learn keeps Microsoft's own localization.
    expect(localizeDocsUrl("https://learn.microsoft.com/en-us/windows/security/", "fr")).toBe("https://learn.microsoft.com/fr-fr/windows/security/");
  });

  it("has its trademark and score notes, in English and French", () => {
    expect(en.vendors.cisco.trademark).toContain("Cisco Systems, Inc.");
    expect(fr.vendors.cisco.trademark).toContain("Cisco Systems, Inc.");
    // The threshold comes from the blueprint, not from the text.
    const { passScore } = parse(readFileSync("content/ccna/blueprint.yaml", "utf8")).blueprint;
    expect(createTranslator({ locale: "en", messages: en })("vendors.cisco.scoreNote", { n: passScore })).toContain(`${passScore}% is Certidrill's practice threshold`);
    expect(createTranslator({ locale: "fr", messages: fr })("vendors.cisco.scoreNote", { n: passScore })).toContain(`${passScore} % est le seuil`);
  });

  it("is a fifth group of the catalogue, after Google Cloud", () => {
    const groups = groupByVendor([
      { vendor: "Cisco", code: "ccna" },
      { vendor: "Google Cloud", code: "gcp-ace" },
      { vendor: "Microsoft", code: "az-104" },
    ]);
    expect(groups.map((g) => g.vendor.key)).toEqual(["microsoft", "google", "cisco"]);
  });

  it("lists its certifications CCST, then CCNA, then CCNP", () => {
    const order = ["ccst-it", "ccst-net", "ccst-cyber", "ccna", "ccna-auto", "ccna-cyber", "aitech", "encor", "enarsi", "ensdwi", "ensld", "encc", "enna", "scor", "sise", "sncf", "ssca", "sdsi", "cbrcor", "cbrfir", "dccor", "dcaci", "dcai", "dcit", "dcid", "autocor", "enauto", "dcnauto", "wlcor", "wlsi", "wlsd", "clcor", "clhct", "spcor", "spri"];
    const groups = groupByVendor(order.toReversed().map((code) => ({ vendor: "Cisco", code })));
    expect(groups[0]!.certifications.map((c) => c.code)).toEqual(order);
    expect(VENDORS.cisco.catalogOrder).toEqual(order);
  });
});
