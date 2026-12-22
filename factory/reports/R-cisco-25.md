# R-cisco-25 — Official facts and exam topics for 300-745 SDSI (CCNP Security concentration exam)

Research date: 2026-12-22. Pages were read on that date, except where a row says "copy". Text in quotation marks is verbatim.
Method: Learning Network (LN) pages only render with JavaScript: rendered with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`, by this task. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[WS]** = seen only in a web search result, page not opened.
- **R-cisco-NN** = fact taken from that report, not reread.

**Access notes**
- **Rule slip, twice:** the task asks for each `www.cisco.com` WebFetch to be alone in its message. The SDSI course page was sent together with a fetch of a training provider's page, and a guessed Industrial Threat Defense address (404) together with a web search. All the others were alone.
- Reused copies, all of 2026-12-22, from R-cisco-19: exam list, retired exams, Cisco Press updates, release notes, training announcement. That task had downloaded its `www.cisco.com` pages with `curl`.
- **Refused, not worked around:** `www.hhs.gov`, `dodcio.defense.gov`, `dowcio.war.gov`, `www.cisa.gov`, `www.iso.org`, `talosintelligence.com`, `docs.cmd.cisco.com` (403). `eur-lex.europa.eu` returned an empty page (202).
- No page addressed an instruction to this task. `docs.github.com` and `docs.oort.io` carry pointers to an index for language models (`llms.txt`); not used.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-745 SDSI v1.0 | `factory/sources/cisco/300-745-v1.0.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-745-SDSI-v1.0-Public.pdf |

Verified: I downloaded the PDF again and the extracted text is **byte-identical** to the saved file, so it was not rewritten. PDF created 2024-10-28, 2 pages, footer "2024 Cisco Systems, Inc. This document is Cisco Public.", plus a leftover "Cisco Confidential" line (Cisco links the file publicly). The four expanded domains of the LN page show the same weights, topics and sub-topics.

## Certidrill code: `sdsi`

- Title, code and acronym confirmed: "300-745 SDSI / Designing Cisco Security Infrastructure" (exam page).
- `sdsi` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one version exists: v1.0. No new version, renaming or retirement is announced.** A candidate sits v1.0 on 2026-12-22, and still v1.0 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Security tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps | "300-745 SDSI v1.0 / Exam Topics". No date, no release notes, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/sdsi-exam-topics | "300-745 SDSI v1.0 Exam Topics" |
| Exam topics PDF (above) | "Designing Cisco Security Infrastructure v1.0 (300-745)" |
| Release notes of the 2026 Security update: https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Security_v1.2_and_v2.0_Release_Notes.pdf | "This exams have no blueprint changes / 300-745 Designing Cisco Security Infrastructure" |
| Learning blog, 2026-08-27: https://blogs.cisco.com/learning/cisco-security-certification-updates-your-questions-answered | "if you’re already studying … Designing Cisco Security Infrastructure(SDSI), carry on as planned. SDSI is unchanged" |
| Learning blog on the free SDSI training (2026): https://blogs.cisco.com/learning/ccnp-security-news-roundup-free-sdsi-training-new-duo-course | "It preps you for the 300-745 SDSI v1.0 exam, a concentration for the CCNP Security." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/sdsi.html | No version, date or retirement notice [WF] |
| Exam list (copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Security 300-745 SDSI Designing Cisco Security Infrastructure English" |
| Retired exams (https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html) and Cisco Press updates (https://www.ciscopress.com/promotions/new-cisco-certifications-142035), copies | No SDSI entry. So no Official Cert Guide is listed for this exam. |

- **First test date: 2025-05-20, not confirmed on a live Cisco page.** Evidence: an older version of Cisco's CCNP Security page, "Coming May 20, 2025: New Designing Cisco Security Infrastructure (SDSI 300-745) v1.0 concentration exam." [WS; the live page no longer says it]; and a training company's article, "300-745 SDSI, launched on May 20, 2025" (https://www.cbtnuggets.com/blog/certifications/cisco/major-cisco-cert-changes). This completes note c of R-cisco-19. The official training followed on 2025-08-15.
- **Last test date:** not announced.
- **Newer PDF:** the guessed names with v1.1 and v2.0 return 403, as non-existent files do on that host.
- **Notice period:** 3 months for a minor update, 6 for a major one. The typical Security cycle is "Q1: New blueprints published / Q2: Updated exam go live" (R-cisco-8 §0, R-cisco-19 §3). **SDSI is the only Security exam left out of the 2026 update and its topics date from 2024, so it is the natural candidate for Q1 2027.** With nothing published today, a change before about 2027-03-22 would break the notice rule. Inference, not a Cisco statement: read the roadmaps again before publishing.

## 1. Facts (v1.0)

Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html. Other links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing Cisco Security Infrastructure v1.0 (300-745 SDSI) | PDF title |
| Description | "Designing Cisco Security Infrastructure v1.0 (SDSI 300- 745) is a 90-minute exam associated with the CCNP Security Certification. This exam tests a candidate's knowledge of security architecture design, including secure infrastructure, applications, risk, events, requirements, artificial intelligence, automation, and DevSecOps. The course, Designing Cisco Security Infrastructure, helps candidates to prepare for this exam." | PDF (line breaks removed; the space in "300- 745" is in the original) |
| Duration | 90 minutes | exam page "90 minutes"; certification page "Duration: 90 minutes" |
| Languages | **English. Japanese is uncertain. Not offered in French.** | exam page "English"; exam list "English"; **certification page "Languages: English, Japanese"** (still so on 2026-12-22). The LN page gives no language. |
| Price | US$300 or Cisco Learning Credits | exam page "$US300, or use Cisco Learning Credits" |
| Question formats | Not listed for this exam. The LN page only implies performance-based items. | "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | certification page "Grading is pass/fail and results are available online within 48 hours" |
| First / last test date | 2025-05-20 (see §0) / not announced | §0 |
| What it earns | Cisco Certified Specialist – Designing Cisco Security Infrastructure; concentration exam of CCNP Security (with the core exam 350-701 SCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist - Designing Cisco Security Infrastructure certification and meet the concentration exam requirements for the Cisco Certified Networking Professional (CCNP) Security certification. Passing this exam also can be used towards recertification." (grammar as in the original) |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-8 §1, not reopened) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Secure Infrastructure | 30% | 1.1–1.5 (5) | 1.1.a–c, 1.2.a–d (7) |
| 2.0 Applications | 25% | 2.1–2.3 (3) | none |
| 3.0 Risk, Events, and Requirements | 30% | 3.1–3.5 (5) | none |
| 4.0 Artificial Intelligence, Automation, and DevSecOps | 15% | 4.1–4.3 (3) | none |
| **Total** | **100%** | **16** | **7** |

**Notes on the text**
- **A design exam.** Verbs: "Select" (1.1, 1.3, 1.4, 1.5, 2.1, 2.2, 4.2, 4.3), "Modify" (1.2, 3.2, 3.3), "Describe" (2.3, 3.1, 3.4, 4.1), "Match" (3.5). No "Configure", no "Troubleshoot". Stems should give business and technical requirements, then ask for a choice, a change or the next step. No CLI.
- **No Cisco product is named.** Only SAFE (a Cisco method) and technologies such as DMVPN. Stay neutral, or use products as the answer to a stated need.
- Named frameworks: MITRE CAPEC, NIST SP 800-37 and SAFE (3.4). **3.5 names no regulation**: the list in §3.5 is a proposal.
- "SSL offloading, SSL decryption" (2.1): keep the exam wording, explain that the protocol is TLS. "Nextgen firewall" (1.5) is the spelling of the topics.
- With 16 broad topics, the depth is the architect's choice. **The best official guide is the outline of Cisco's course** (https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/sdsi.html [WF]), 23 sections: "Definition and Purpose of Security Architecture"; "Components of Security Infrastructure"; "Security Design Principles"; "Security and Design Frameworks"; "Compliance and Regulatory Requirements"; "Security Approaches to Protect Against Threats"; "Modify the Security Architecture to Meet Technical Requirements"; "Network Access Security"; "VPN and Tunneling Solutions"; "Secure Infrastructure Management and Control Planes"; "Nextgen Firewalls"; "Web Application Firewall (WAF)"; "IPS/IDS Deployment"; "Host-Based Firewalls and Distributed Firewalls"; "Security Solutions Based on Application and Flow Data"; "Security for Cloud-Native Applications, Microservices, and Containers"; "Emerging Technologies in Application Security"; "SOC Tools for Incident Handling and Response"; "Modify Design to Mitigate Risk"; "Incident-Driven Security Adjustments"; "DevSecOps Integration"; "Secure Automated Workflows and Pipelines"; "AI's Role in Securing Infrastructure".
- The course covers 802.1X, MAB and web authentication [WF], which the exam topics do not name.

## 2. Differences and shared topics (step 4)

No other version exists, so there is nothing to compare. **No SDSI topic has the same wording as a topic of the five exams below.** Same subject (my reading):

| SDSI v1.0 | SCOR v2.0 | SNCF v1.2 | SISE v1.2 | SSCA v2.0 | CBRCOR v1.2 |
|---|---|---|---|---|---|
| 1.1.a endpoints | 5.1–5.6 | 4.2 | 6.1–6.3 | 2.4 | 3.5 |
| 1.1.b identity | 6.7, 1.8 | — | 2.2.d | 2.1–2.6 | — |
| 1.1.c email | 1.4, 5.7 | — | — | — | — |
| 1.2.a hybrid workers | 4.1–4.3, 2.9 | 2.5.c | 6.1 | 4.6 | — |
| 1.2.b IoT | 6.1, 6.3 (profiling, MAB) | — | 2.5, 2.6, 4.1 | — | — |
| 1.2.c SaaS | 3.3, 4.4 | — | — | 4.3, 4.4 | 1.10 |
| 1.2.d data center, multicloud | 3.2–3.4 | 1.4 | — | 1.3, 3.7, 4.5 | 1.9 |
| 1.3 VPN and tunnels | 1.6, 2.9 | 2.5.c | — | 3.1, 3.6.b, 4.5, 4.6.a | — |
| 1.4 management and control planes | 2.4–2.7 | 2.5.a, 3.5 | 7.1, 7.2 | — | 2.5, 2.7 |
| 1.5 firewall types | 2.1, 2.8, 3.6 | 1.1, 1.2, 2.6 | — | 1.6, 3.5, 3.6, 3.7 | 2.9 |
| 2.1 protection of an application | 2.8, 4.4, 5.1 | 2.2, 2.3.d | — | 3.2, 3.5, 4.3 | 2.13, 2.14 |
| 2.2 cloud-native, microsegmentation | 3.4, 3.6, 3.7 | — | 2.6 | 1.5, 1.6, 3.7 | 2.8 |
| 2.3 AI, quantum | 1.1, 1.3, 1.5, 4.4 | — | — | 3.3, 3.4 | — |
| 3.1 SOC tools | 6.6, 6.8 | 4.4, 4.7, 4.8 | — | 5.4 | 1.7, 2.17, 2.18, 4.1 |
| 3.2 risk mitigation | 1.2, 1.9 | 3.4 | — | 1.2, 3.7.c | 1.6, 2.4, 3.9, 3.10 |
| 3.3 change after an incident | — | 4.6 | — | — | 1.7, 1.8, 2.4 |
| 3.4 frameworks | 1.8, 1.9 (SAFE) | — | — | 1.1, 1.2 | 3.1 |
| 3.5 compliance | 3.2 | — | — | 1.3.c | 1.4 |
| 4.1 role of AI | 6.6 | 4.8 | — | 3.3 | 2.1, 2.12, 3.4, 4.5 |
| 4.2 automation elements | 1.10, 3.7, 6.8 | 4.8 | — | 5.4 | 4.1–4.9, 4.13 |
| 4.3 DevSecOps pipelines | 3.7 | — | — | — | 2.10, 4.11, 4.12 |

**New material needed** (my reading of the topics, not of the courses): IoT and OT design (1.2.b); choice between MPLS, GRE, DMVPN and cloud tunnels as a design question (1.3; ENSLD and ENCC help); serverless (2.2); post-quantum migration (2.3); redesign after an incident (3.3); CAPEC and SP 800-37 (3.4); container scanning and pipeline gates (4.2, 4.3).

## 3. Names and versions checked (step 5)

`P` = `https://www.cisco.com/site/us/en/products/security/`. Product versions are for the writer's orientation: do not put them in exam content.

### 3.1 Users, endpoints, email, IoT (1.1, 1.2)

| Name | Status today | Page |
|---|---|---|
| Cisco Duo | Current, now also an identity provider. **Risk-Based Authentication** ("Risk-Based Factor Selection and Risk-Based Remembered Devices") fits "continuous trust" (my reading; Duo does not use that phrase on the pages read). Passwordless: Duo Passwordless. | https://duo.com/docs/risk-based-auth; https://duo.com/docs/passwordless; R-cisco-22 §3.2 |
| Cisco Identity Intelligence | Current; documentation still on the domain of the acquired company | https://docs.oort.io/ |
| Cisco Secure Client | Current (including AnyConnect); AnyConnect 4.x support ends 2027-03-31 | R-cisco-22 §3.2 |
| Cisco Secure Endpoint | Current (formerly AMP for Endpoints) | `P`endpoint-security/secure-endpoint/index.html (R-cisco-8, R-cisco-17) |
| **Cisco Secure Email Threat Defense** | Current. The page now describes a platform that "unifies inline gateway and API-based deployment modes into a single console" [WF]: older texts present it as API-based only. | `P`secure-email/index.html |
| **Cisco Secure Email Gateway** | Current, "Available"; AsyncOS 16.5 (2026-09-15; maintenance release 2026-11-18) [WF]. Around it, **ended**: Secure Email Premier and Cisco Secure Awareness (notices of 2025-10-14), Phishing Defense (2025-03-13), Domain Protection (2024-10-16). Do not give one of them as an answer. | https://www.cisco.com/c/en/us/support/security/email-security-appliance/series.html |
| Email authentication (1.1.c) | **DMARC is now RFC 9989** (May 2026, Proposed Standard). RFC 7489: "This RFC is now obsolete, see RFC 9989, RFC 9990, RFC 9991." | https://www.rfc-editor.org/info/rfc9989/ |
| Cisco Secure Access | Current SSE product | R-cisco-22 §3.1 |
| **Cisco Umbrella** | **Being replaced by Secure Access**: end of sale 2027-01-31, end of support January 2029. Never the right answer for a new design. | https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html (R-cisco-22) |
| Cisco ISE | Current, 3.5 is still the newest release (notes updated 2026-12-19) [WF] | https://www.cisco.com/c/en/us/support/security/identity-services-engine/products-release-notes-list.html |
| **Cisco Cyber Vision** | Current; **5.7.0 dated 2026-12-21**, 5.6.x before it [WF]. **"Renames Secure Equipment Access (SEA) to Cyber Vision Secure Remote Access (SRA)"** (5.6). 5.6 also adds Cyber Vision Segmentation, but "Release 5.6.0 does not deploy SGT mappings or Security Group ACL configuration to devices." Not checked for 5.7.0. | https://www.cisco.com/c/en/us/support/security/cyber-vision/series.html; https://www.cisco.com/c/en/us/td/docs/security/cyber_vision/Release-Notes/Cisco-cyber-vision-release-notes-5-6-0.html |
| **Cisco Industrial Threat Defense** | Current: a **solution**, not a product. The page names Cyber Vision, Secure Firewall, ISE, XDR, Splunk and industrial switches [WF]. | `P`industrial-security/index.html (title "Cisco Industrial Threat Defense - Cisco") |

### 3.2 Firewalls, segmentation, applications (1.2.d, 1.5, 2.1, 2.2)

| Name | Status today | Page |
|---|---|---|
| Cisco Secure Firewall | Page heading "Cisco Firewall". Hardware: **200, 1200, 3100, 4200, 6100 Series and ISA3000**; "Firewall for Public Cloud", "Firewall for Private Cloud", "Firewall for Container" [WF]. The 200 and 6100 Series came with version 10.0.0. Latest software 10.1.5; 7.6.6 is the suggested release (R-cisco-15). | `P`firewalls/index.html; https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/release-notes/threat-defense/100/management-center-release-notes-10-0.html |
| **Cisco Hybrid Mesh Firewall** (newer than the topics) | Cisco's current name for the whole of 1.5: firewalls, smart switches, agents, AI guardrails and third-party firewalls under one management console. Components named: Secure Firewall, Hypershield, Secure Workload, Isovalent, Multicloud Defense, AI Defense [WF]. An architecture, not a product. | https://www.cisco.com/site/us/en/solutions/security/hybrid-mesh-firewall/index.html |
| **Cisco Hypershield** | Generally available since 2026-08-21 (v10.0.0.0; patch v10.0.0.4 on 2026-12-11). **Trap:** 2024–2025 texts promise an eBPF agent on workloads (Tesseract Security Agent), distributed exploit protection and self-tested updates. **The current solution overview and the readable part of the release notes name none of them** [WF]: they describe layer 3 and 4 stateful segmentation on N9300 Smart Switches. Limit questions to that. | https://www.cisco.com/c/en/us/products/collateral/security/hypershield/hypershield-so.html; https://www.cisco.com/c/dam/en/us/td/docs/security/hypershield/v10-0-0/release-notes/hypershield-release-notes.html |
| Isovalent, Cilium, Tetragon | Open-source projects Cilium (1.20.6) and Tetragon; commercial Isovalent Enterprise Platform, from Cisco. **The safe example for "eBPF" (1.5) and for container microsegmentation (2.2).** | https://docs.cilium.io/en/stable/overview/intro/; https://tetragon.io/docs/overview/; https://isovalent.com/ (R-cisco-22) |
| Cisco Secure Workload | Current, release 4.0: agents that drive the host firewall, the example for "host-based" and "distributed" firewall | R-cisco-22 §3.3 |
| Cisco Multicloud Defense | Current. Its AI Guardrail and layer 7 DoS features are being deprecated. | R-cisco-22 §3.3 |
| **Web application firewall offer** | **Cisco Cloud WAAP Protection Service** (WAF and API protection), also called Secure WAF. A Radware service resold by Cisco under an OEM partnership. Plans Essentials, Advantage, Premier; the Bot Manager comes with Premier; network DDoS protection 1 or 10 Gbps [WF]. | https://www.cisco.com/c/en/us/products/collateral/security/cloud-application-security/secure-web-application-firewall/cloud-waap-protection-service-plan-ds.html ("October 14, 2025") |
| Cisco Secure DDoS Protection | On-premises Radware technology; page not opened | `P`ddos-protection/index.html [WS] |
| Cisco AI Defense (2.3, 4.1) | Current: protects AI applications the organization builds. Employees' use of third-party AI is Secure Access (AI Access). | https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html (R-cisco-22) |
| **Panoptica** (cloud application security) | **Gone**: "was discontinued. All services and support have ceased." The SAFE guide still names it. | https://outshift.cisco.com/panoptica |

### 3.3 VPN, management, post-quantum (1.3, 1.4, 2.3)

| Name | Status today | Page |
|---|---|---|
| Cisco Catalyst SD-WAN | Current, 26.x; Manager, Controller, Validator (not vManage, vSmart, vBond) | R-cisco-23 §3.1 |
| Cloud tunnel options | AWS Site-to-Site VPN, Azure VPN Gateway, Google Cloud HA VPN | R-cisco-23 §3.6–3.8 |
| Cisco Security Cloud Control | Current; product pages now write "Cisco Cloud Control" (also on the Hybrid Mesh Firewall and Hypershield pages), the guides keep the old name. Do not test the difference. | R-cisco-15 §3 |
| **Post-quantum IKEv2 on Cisco routers** | IOS XE 26.1 and later, on **Cisco 8000 Series Secure Routers in autonomous mode**: `pqc mlkem768 mlkem1024 optional` in the IKEv2 proposal, next to a classical group. IKEv2 only; "In Cisco IOS XE 26.1 release, PQC is not supported on Cisco GETVPN." IKEv2 fragmentation is recommended. | https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/security-vpn/security-vpn/m-pqc-ikev2.html ("September 28, 2026") |
| Post-quantum VPN on Secure Firewall | **Nothing found** in the version 10 release notes read [WF] or in one search. Do not write that it is or is not supported. | release notes of §3.2 |

### 3.4 Operations, AI, automation (3.1, 4.1, 4.2)

| Name | Status today | Page |
|---|---|---|
| Cisco XDR | Current (2.80, 2026-12-16); Automation is its workflow builder | https://docs.xdr.security.cisco.com/Content/Automate/about-automation.htm; R-cisco-22 |
| Splunk Enterprise Security | 8.7.2 (2026-10-23). Standalone Splunk UBA: support ends 2027-01-31 (R-cisco-17). | https://help.splunk.com/en/splunk-enterprise-security-8/release-notes-and-resources/8.7/splunk-enterprise-security-release-notes/release-notes-for-splunk-enterprise-security |
| Splunk SOAR | Cloud 8.9.0 (2026-12-14) | https://help.splunk.com/en/splunk-soar/soar-cloud/release-notes/splunk-soar-cloud-release-notes/welcome-to-splunk-soar-cloud |
| Cisco Secure Network Analytics | Current (formerly Stealthwatch), 7.6.1 (2026-10-23) [WF] | https://www.cisco.com/c/en/us/support/security/stealthwatch/products-release-notes-list.html |
| SecureX, Secure Cloud Analytics, Cisco Vulnerability Management (Kenna) | Gone since 2024; now part of Cisco XDR; end of sale 2026-03-10 without replacement | R-cisco-17 §3.1, R-cisco-22 §3.4 |

### 3.5 Frameworks, standards and regulations

| Name | Current version | Page |
|---|---|---|
| **MITRE CAPEC** (3.4, named) | **3.9**, January 2023, no later version. Attack patterns, linked to CWE weaknesses; not the same thing as ATT&CK tactics and techniques. | https://capec.mitre.org/data/index.html |
| MITRE ATT&CK | v20.1 (2026-10-13). The tactic "Defense Evasion" no longer exists (R-cisco-17). | https://attack.mitre.org/resources/versions/ |
| MITRE ATLAS (AI threats) | data release 2026.11 | https://atlas.mitre.org/ |
| **NIST SP 800-37** (3.4, named) | **Rev. 2**, December 2018, the Risk Management Framework. Seven steps: Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor. | https://csrc.nist.gov/pubs/sp/800/37/r2/final; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf |
| **Cisco SAFE** (3.4, named) | "Cisco Secure Architecture for Everyone (SAFE) is a security model and method used to secure business." Overview guide updated 2023-10-08. **Six places in the network**: Branch, Campus, Cloud, Data Center, Edge, WAN. **Six secure domains**: Management, Security Intelligence, Compliance, Segmentation, Threat Defense, Secure Services. **Three phases**: capability, architecture, design. **Trap:** its product names are old (Umbrella, Cisco Defense Orchestrator, Kenna, Panoptica): take the method from it, not the products. The internet edge guide says "seven places" [WS]: do not ask for the number. | https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-overview-guide.html |
| NIST SP 800-53 | Rev. 5, Release 5.2.0 (2025-08-27) | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final |
| NIST SP 800-61 | Rev. 3 (April 2025), built on CSF 2.0; Rev. 2 and its four-phase cycle are withdrawn | https://csrc.nist.gov/pubs/sp/800/61/r3/final |
| NIST SP 800-207 | August 2020, final | https://csrc.nist.gov/pubs/sp/800/207/final |
| NIST SP 800-218 (SSDF) | **Version 1.1** (February 2022) is the final one. Version 1.2 is a draft (2025-12-17). SP 800-218A adds generative AI (July 2024). | https://csrc.nist.gov/pubs/sp/800/218/final; `…/218/r1/ipd`; `…/218/a/final` |
| NIST CSF | 2.0 | https://www.nist.gov/cyberframework |
| **NIST AI RMF** | **1.0** (2023) is the only final version. A **draft 2.0** was released on 2026-12-09, comments until 2027-02-08. The page now calls it "Super Intelligence Risk Management Framework (SI RMF) 2.0" and writes "SI" where it wrote "AI". Teach AI RMF 1.0 and check the name again before publishing. | https://www.nist.gov/itl/ai-risk-management-framework; https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf |
| OWASP Top 10 (web) | **2025**. New entries for this exam: A03 Software Supply Chain Failures, A10 Mishandling of Exceptional Conditions. | https://top10.owasp.org/2025/ |
| OWASP API Security Top 10 | 2023; the site moved to `api-security.owasp.org` | https://api-security.owasp.org/editions/2023/en/0x11-t10/ |
| OWASP Top 10 for LLM applications | 2025; a separate Top 10 for Agentic Applications 2026 exists (2025-12-09) | https://genai.owasp.org/llm-top-10/; https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/ |
| **FIPS 203, 204, 205** | Final, 2024-08-13: ML-KEM (key exchange), ML-DSA and SLH-DSA (signatures) | https://csrc.nist.gov/pubs/fips/203/final; `…/204/final`; `…/205/final` |
| **NIST IR 8547** | **Final since October 2026** (transition to post-quantum standards). Older texts call it a draft. RSA, ECDSA, EdDSA and (EC)DH: "Deprecated after 2030", "Disallowed after 2035". The most sensitive US federal systems have earlier deadlines (key establishment by 2030-12-31). It advises moving key establishment first, against "harvest now, decrypt later". | https://csrc.nist.gov/pubs/ir/8547/final; https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf (tables 2 and 4) |
| **IKEv2 and post-quantum** | RFC 8784 (preshared keys), RFC 9242 (IKE_INTERMEDIATE), RFC 9370 (multiple key exchanges). **ML-KEM in IKEv2 is not an RFC yet**: draft-ietf-ipsecme-ikev2-mlkem-09, in the RFC Editor's queue. | https://www.rfc-editor.org/info/rfc9370/; `…/rfc9242/`; `…/rfc8784/`; https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/ |
| TLS 1.3 | RFC 9846 (July 2026) replaces RFC 8446 | https://www.rfc-editor.org/info/rfc9846/ |
| PCI DSS | 4.0.1 | https://www.pcisecuritystandards.org/document_library/ |
| HIPAA Security Rule | The rule in force is still the old one. The proposed overhaul (encryption and MFA mandatory) is postponed to July 2027 [WS, July 2026]. Do not present its requirements as law. | host refused (403); https://www.dwt.com/blogs/privacy--security-law-blog/2026/07/hhs-updates-hipaa-rulemaking-timeframes [WS] |
| GDPR | Regulation (EU) 2016/679 | https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng (read by R-cisco-17) |
| NIS2 | Directive (EU) 2022/2555, 18 critical sectors. Targeted amendments were **proposed** on 2026-01-20; no adoption found. | https://digital-strategy.ec.europa.eu/en/policies/nis2-directive |
| DORA | Regulation (EU) 2022/2554, financial entities and their ICT providers, applies since 2025-01-17. **Do not confuse with the DORA software-delivery metrics** (`dora.dev`), which could appear in domain 4. | https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en |
| SOC 2 | AICPA report on a service organization. New criteria for 2027 are at exposure-draft stage (2026-11-16). | https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services |
| ISO/IEC 27001 | 2022, with Amendment 1:2024 (R-cisco-17, from search results; page refused) | https://www.iso.org/standard/27001 |
| FedRAMP | Process being replaced (FedRAMP 20x, certification classes). Ask only what it is for: cloud services sold to US federal agencies. | https://www.fedramp.gov/ |
| **CMMC** | **Phase 2 (third-party certification, planned for 2026-11-10) was suspended on 2026-07-13**; Phase 1 goes on. Outcome of the review not found [WS]. Ask only what it is for: contractors of the US defense department. | host refused (403); https://www.skadden.com/insights/publications/2026/07/dow-suspends-cmmc-phase-ii [WS] |
| IEC 62443 (ISA/IEC 62443) | A series, each part with its own date: 2-1:2024 (program), 3-2:2020 (zones and conduits, risk assessment), 3-3:2013 (system requirements, security levels), 4-1 and 4-2:2018 (products) | https://www.isa.org/standards/isa-62443-series-of-standards |
| NIST SP 800-82 (OT) | Rev. 3 (September 2023); a draft Rev. 4 dates from 2026-09-21 | https://csrc.nist.gov/pubs/sp/800/82/r3/final |
| SLSA | 1.2 | https://slsa.dev/spec/v1.2/ |
| SBOM formats | SPDX 3.0 (the page also states ISO/IEC 5962:2021); CycloneDX 1.7 (2025-10-21) | https://spdx.dev/use/specifications/; https://cyclonedx.org/specification/overview/ |

### 3.6 Retired or renamed since the topics were written (October 2024)

- **Names in the topics:** none is retired. CAPEC, SP 800-37 and SAFE are current.
- **Products gone or closing:** Panoptica, Umbrella, Cisco Vulnerability Management, Secure Email Premier, Cisco Secure Awareness, standalone Splunk UBA.
- **Renamed:** Secure Equipment Access → Cyber Vision Secure Remote Access; Cisco Defense Orchestrator → Security Cloud Control; SCAZT → SSCA.
- **Replaced standards:** SP 800-61 Rev. 2 → Rev. 3; OWASP Top 10 2021 → 2025; RFC 7489 → RFC 9989; RFC 8446 → RFC 9846.
- **New:** Hypershield available, Hybrid Mesh Firewall, AI Defense, ML-KEM in IOS XE 26.1, IR 8547 final.

## 4. Documentation hosts (step 6)

"Accepted" is the result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that address. The file was not edited. Every example address answered 200 on 2026-12-22, except where the row says otherwise. An answer was checked, not the whole content.

### 4.1 Accepted

| Host | What for (topics) | Example URL |
|---|---|---|
| `www.cisco.com` | product pages, SAFE guides, configuration guides (all) | pages of §3 |
| `securitydocs.cisco.com`, `docs.manage.security.cisco.com`, `docs.xdr.security.cisco.com`, `docs.amp.cisco.com` | Secure Access; firewall management; XDR; Secure Endpoint | https://securitydocs.cisco.com/secure-access-sub-landing-page; https://docs.manage.security.cisco.com/ |
| `docs.cmd.cisco.com` | Secure Email Threat Defense (1.1.c) | home page **403**: use the `www.cisco.com` pages |
| `developer.cisco.com` | API tooling (4.2) | https://developer.cisco.com/docs/ |
| `duo.com` (`/docs/`), `docs.oort.io` | identity (1.1.b) | §3.1 |
| `help.splunk.com` | SIEM, SOAR (3.1, 4.2) | https://help.splunk.com/en/splunk-soar |
| `docs.cilium.io`, `tetragon.io` (`/docs/`), `ebpf.io` | eBPF, container segmentation (1.5, 2.2) | https://ebpf.io/what-is-ebpf/ |
| `kubernetes.io` (`/docs/concepts/`) | network policies, pod security (2.2) | https://kubernetes.io/docs/concepts/services-networking/network-policies/ |
| `csrc.nist.gov`, `nvlpubs.nist.gov`, `www.nist.gov` (`/cyberframework`) | frameworks (2.3, 3.x, 4.3). Also useful: SP 800-190 (containers), SP 800-204D (CI/CD pipelines), SP 800-160 Vol. 1 Rev. 1 (secure systems engineering). | https://csrc.nist.gov/pubs/sp/800/190/final; https://csrc.nist.gov/pubs/sp/800/204/d/final |
| `attack.mitre.org`, `www.first.org` | threats, scoring (3.2, 3.4) | https://attack.mitre.org/matrices/enterprise/ |
| `top10.owasp.org`, `genai.owasp.org`, `cheatsheetseries.owasp.org`, `owasp.org` | application and AI risks (2.x) | https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html |
| `www.rfc-editor.org`, `datatracker.ietf.org` | IKEv2, TLS, DMARC, GRE | §3.5 |
| `www.pcisecuritystandards.org`, `www.fedramp.gov`, `www.aicpa-cima.com` (`/resources/`) | compliance (3.5) | §3.5 |
| `eur-lex.europa.eu`, `www.hhs.gov` (`/hipaa/`), `dodcio.defense.gov` (`/cmmc/`) | compliance (3.5) | **not readable from this session with `curl`** (empty page, 403, 403) |
| `docs.aws.amazon.com` (`/vpn/`, `/waf/`, `/vpc/`), `learn.microsoft.com` (`/en-us/azure/vpn-gateway/`, `/en-us/azure/web-application-firewall/`), `docs.cloud.google.com` (`/network-connectivity/docs/`, `/armor/docs/`) | cloud tunnels, WAF (1.3, 1.5) | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html; https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways |
| `docs.gitlab.com`, `docs.docker.com`, `developer.hashicorp.com`, `docs.ansible.com`, `opengitops.dev`, `dora.dev` | pipelines, IaC, scanning (4.2, 4.3) | https://docs.gitlab.com/user/application_security/ |

### 4.2 Not accepted

| Host or path | Reason (topics) | Example URL | Advice |
|---|---|---|---|
| `capec.mitre.org` | **CAPEC, named in 3.4** | https://capec.mitre.org/data/definitions/98.html | **add** |
| `slsa.dev` | supply-chain levels (4.3) | https://slsa.dev/spec/v1.2/ | add, `/spec/` |
| `spdx.dev`, `cyclonedx.org` | SBOM formats (4.2, 4.3) | §3.5 | add |
| `www.isa.org` | IEC 62443 (1.2.b, 3.5) | https://www.isa.org/standards/isa-62443-series-of-standards | add, `/standards/` |
| `digital-strategy.ec.europa.eu` | NIS2 (3.5) | https://digital-strategy.ec.europa.eu/en/policies/nis2-directive | add, `/en/policies/` |
| `www.eiopa.europa.eu` | DORA (3.5) | https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en | add, this page |
| `www.nist.gov` `/itl/ai-risk-management-framework` | AI RMF (2.3) | same address | add; the text itself is on `nvlpubs.nist.gov` (accepted) |
| `api-security.owasp.org` | API Top 10 (2.x) | https://api-security.owasp.org/editions/2023/en/0x11-t10/ | add; the old `owasp.org/API-Security/` address is accepted and redirects here |
| `docs.aws.amazon.com` `/lambda/`; `learn.microsoft.com` `/en-us/azure/azure-functions/`; `docs.cloud.google.com` `/run/docs/` | **serverless (2.2, named)** | https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html; https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts; https://docs.cloud.google.com/run/docs/securing/security | add at least AWS and Azure |
| `trivy.dev` | container scanning (4.2, named) | https://trivy.dev/docs/latest/guide/ | add, `/docs/` |
| `istio.io` | service mesh, mutual TLS (2.2) | https://istio.io/latest/docs/concepts/security/ | optional: Cilium may suffice |
| `docs.github.com` | code security, Actions (4.3) | https://docs.github.com/en/code-security | optional: GitLab is accepted |
| `cwe.mitre.org`, `atlas.mitre.org` | weaknesses, AI threats (2.3, 3.4) | https://cwe.mitre.org/top25/; https://atlas.mitre.org/ | optional |
| `docs.sigstore.dev`, `www.openpolicyagent.org` | image signing, policy as code (4.3) | https://docs.sigstore.dev/; https://www.openpolicyagent.org/docs | optional |
| `www.cisecurity.org` `/controls` | CIS Controls (3.2) | https://www.cisecurity.org/controls | optional |
| `finance.ec.europa.eu`, `commission.europa.eu`, `webstore.iec.ch` | DORA, GDPR, IEC 62443 again | https://webstore.iec.ch/en/publication/33615 | not needed |
| `isovalent.com`, `docs.isovalent.com` | commercial Cilium | the documentation asks for a login | not needed |
| `www.radware.com`, `support.radware.com` | vendor behind the WAF offer | https://www.radware.com/products/cloud-waf-service/ (content not read) | not needed: Cisco's data sheet suffices |
| `outshift.cisco.com`, `blogs.cisco.com` | Panoptica's end; certification news | §3.2, §0 | not needed |
| `www.iso.org` | ISO/IEC 27001 (3.5) | 403 | do not add: cannot be checked |

**Order:** (1) `capec.mitre.org` and the serverless paths: named in the topics, no accepted page; (2) `slsa.dev`, `spdx.dev`, `cyclonedx.org`, `trivy.dev`; (3) `www.isa.org`, `digital-strategy.ec.europa.eu`, `www.eiopa.europa.eu`; (4) the AI RMF path and `api-security.owasp.org`.

## Remaining doubts

- **Next version:** none announced, but SDSI is the Security exam most likely to be revised in 2027 (inference, §0).
- First test date 2025-05-20: no live Cisco page confirms it. Japanese: Cisco's own pages disagree.
- Question formats for this exam, number of questions and passing score: not published.
- The state of HIPAA and CMMC rests on search results of July 2026. The outcome of the CMMC review and the adoption of the NIS2 amendments were not found. Keep 3.5 to "which text applies to which situation".
- Hypershield: the absence of the workload agent and of exploit protection comes from extracts of two pages; the release notes were cut short. An isolated mention elsewhere is possible.
- Cyber Vision 5.7.0 came out yesterday; its notes were not read.
- The mapping of §2 and the proposed regulations of §3.5 are mine: the topics name no regulation.
- Facts marked R-cisco-NN were not reread; most date from the same day, those of R-cisco-8 from 2026-12-15.
