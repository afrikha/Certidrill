# R-cisco-17 — Official facts and exam topics for 350-201 CBRCOR (CCNP Cybersecurity core exam)

Research date: 2026-12-22. All pages and PDFs below were read on that date, except where a row says otherwise. Quotes are verbatim.
Method: Learning Network pages (`learningnetwork.cisco.com/s/...`) and the `www.cisco.com` learning pages were rendered with headless Chromium (Playwright), as in R-cisco-8; the four domains of the topics page were expanded to read their topics. Documentation pages were read with plain `curl`, or Chromium where noted. Rule 7 of `factory/BRIEF-CISCO.md` still applies: Learning Network pages are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 350-201 CBRCOR v1.2 | `factory/sources/cisco/350-201-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-201-CBRCOR-v1.2_02July2025.pdf |

It is the link labelled "Download the CBRCOR exam topics PDF" on the Learning Network page. PDF metadata: created 2025-07-02, 3 pages; footer "2024 Cisco Systems, Inc. This document is Cisco Public.", plus a leftover "Cisco Confidential" line on each page (Cisco links the file publicly).

Two other PDFs are still online. They were downloaded for comparison only and are not saved under `factory/sources/`:
- first v1.2 file, https://learningcontent.cisco.com/documents/marketing/exam-topics/350-201-CBRCOR-v1.2_2024Oct01.pdf (created 2024-10-01): **same topics, weights and wording** as the saved text; only the introduction differs ("Cisco Cybersecurity Professional Certification" instead of "CCNP Cybersecurity Certification");
- retired v1.1, https://learningcontent.cisco.com/documents/marketing/exam-topics/350-201-CBRCOR-v1.1.pdf (created 2023-08-10).

The guessed names `350-201-CBRCOR-v1.3.pdf` and `…-v2.0.pdf` return HTTP 403, as non-existent files do.

## Certidrill code: `cbrcor`

The acronym is unchanged, but **the title changed**: "Performing **Cybersecurity** Using Cisco Security Technologies" (not "Performing CyberOps…", which is the v1.1 title and still the title of Cisco's training page).

## 0. Versions (step 1)

**Current version: v1.2, first test date 2025-01-21 (v1.1 last test date 2025-01-20). No newer version, renaming or retirement is announced.** A candidate sits v1.2 on 2026-12-22, and still v1.2 in early 2027.

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Cybersecurity tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=c9274 | "CCNP Cybersecurity Core Exam Updates / 350-201 CBRCOR v1.2 / Updated January 21, 2025 / Exam Topics / CBRCOR v1.2 Learning Matrix". No later CBRCOR entry, no last date. The only future date of the tab is another exam: "810-115 OTSEC v1.0 NEW EXAM / First date to test is February 3, 2027." |
| Learning Network announcement (Cisco community manager, edited October 8, 2024): https://learningnetwork.cisco.com/s/question/0D56e0000E3N1YzCQK/coming-january-2025-ciscos-cyberops-certifications-will-be-updated-to-cisco-cybersecurity-certifications | "Last date to test for 350-201 CBRCOR and 300-215 CBRFIR v1.1 exams is January 20, 2025. / First date to test for 350-201 CBRCOR and 300-215 CBRFIR v1.2 exams is January 21, 2025." |
| Release notes "CyberOps, Minor Update 1.2" (created 2024-10-03): https://learningcontent.cisco.com/documents/marketing/exam-topics/CyberOps_v1.2_Minor_Update.pdf | "The CyberOps Associate and Professional just completed the 1.2 minor update to keep the domains closely aligned with today’s commonly adopted technologies and solutions and to recognize the role of AI in monitoring and analysis."; "Below is a summary of the blueprint changes that will go live on January 21, 2025."; "350-201 CBRCOR / v1.1 to v1.2" |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/cbrcor-exam-topics | "Prepare for the Performing Cybersecurity Using Cisco Security Technologies (350-201 CBRCOR) v1.2 with the official exam topics." |
| Learning Network CCNP Cybersecurity page: https://learningnetwork.cisco.com/s/ccnp-cybersecurity | "Performing Cybersecurity Using Cisco Security Technologies v1.2 (CBRCOR 350-201) is a 120-minute exam that is associated with the CCNP Cybersecurity Certification." |
| Exam topics PDF (above) | "Performing Cybersecurity Using Cisco Security Technologies v1.2 (350-201)" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/cbrcor.html | Heading "350-201 CBRCOR / Performing Cybersecurity Using Cisco Security Technologies". No version, no date, no retirement notice. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Cybersecurity / 350-201 CBRCOR / Performing Cybersecurity Using Cisco Security Technologies / English". No version. |
| Career path PDF (copy read for R-cisco-16; footer "26CS6409-3 10/26"): https://www.cisco.com/c/dam/en_us/training-events/certifications/career-path.pdf | "CCNP Cybersecurity / Core exam: 350-201 CBRCOR / (Choose one) 300-215 CBRFIR / 300-220 CBRTHD", no note |
| Cisco Press updates page: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | Nothing on 350-201. Its "Cybersecurity Operations" list has only a CBROPS book ("Minor exam revision…") and "Cisco CyberOps Professional CBRTHD 300-220 Official Cert Guide: Threat Hunting and Defending ¦ TBA*". So no Cisco Press Official Cert Guide for CBRCOR is listed there. |
| Cisco learning blog | https://blogs.cisco.com/learning/certifications-and-training-for-secure-networking-in-the-ai-era: only the certification names ("the new CCNA Cybersecurity and CCNP Cybersecurity certifications (previously cyberops)"). https://blogs.cisco.com/learning/the-skills-payload-whats-landing-at-cisco-live-us-2026: nothing on CBRCOR. |

**The certification was renamed twice; the exam code never changed.**

| From | Name | Source |
|---|---|---|
| before 2025-01-21 | Cisco Certified CyberOps Professional | release notes above |
| 2025-01-21 | Cisco Cybersecurity Professional (exam title: CyberOps → Cybersecurity) | release notes: "effective January 21, 2025, the Cisco CyberOps Associate and Cisco CyberOps Professional certification names will change to Cisco Cybersecurity Associate and Cisco Cybersecurity Professional." |
| **2026-02-03** | **CCNP Cybersecurity** | https://learningnetwork.cisco.com/s/a-new-era-for-cisco-certifications: "Effective February 3, 2026, active Cybersecurity Associate and Professional certifications will automatically be migrated to CCNA Cybersecurity and CCNP Cybersecurity. No changes will be made to the exam topics, only the name of the certifications will change." |

- **Last date of v1.2, new version (v1.3 / v2.0):** not announced. Where I looked: every page of the table, the PDF names above, and web searches restricted to cisco.com, blogs.cisco.com, learningnetwork.cisco.com, learningcontent.cisco.com and ciscopress.com.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives, as a typical yearly cycle, "Security & Cybersecurity / Q4: Job task review/analysis / Q1: New blueprints published / Q2: Updated exam go live". With nothing published on 2026-12-22, a change before about 2027-03-22 would contradict the notice rule; **a new blueprint could appear in Q1 2027 and go live in Q2 2027**. v1.2 will be two years old in January 2027. Inference, not a Cisco statement: check the roadmaps page again before publishing the certification.

## 1. Facts (v1.2)

Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccnp-cybersecurity/index.html. Exam page and Learning Network (LN) topics page: links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Performing Cybersecurity Using Cisco Security Technologies v1.2 (350-201 CBRCOR) | PDF title; same name on every exam page |
| Description (PDF) | "Performing Cybersecurity Using Cisco Security Technologies v1.2 (CBRCOR 350-201) is a 120-minute exam that is associated with the CCNP Cybersecurity Certification. This exam certifies a candidate's knowledge of core cybersecurity operations including cybersecurity fundamentals, techniques, processes, and automation. The course Performing Cybersecurity Using Cisco Security Technologies helps candidates to prepare for this exam." | PDF |
| Description (exam page) | "Performing Cybersecurity Using Cisco Security Technologies (350-201 CBRCOR) is a 120-minute exam that certifies a candidate's knowledge of core cybersecurity operations, including cybersecurity fundamentals, techniques, processes, and automation." | exam page |
| Duration | 120 minutes | exam page "Duration 120 minutes"; certification page "Duration: 120 minutes"; LN "Duration: 120 minutes." |
| Languages | **English only. Not offered in French.** | exam page "Languages English"; certification page "Languages: English"; LN "Languages: English."; exam list "English" |
| Price | US$400 or Cisco Learning Credits | exam page "Price $US400, or use Cisco Learning Credits"; certification page "Cost: $US400, or use Cisco Learning Credits"; LN "Price: $400 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | pass/fail | certification page "Grading is pass/fail and results are available online within 48 hours" |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, release notes) | — |
| Domains / weights | 1.0 Fundamentals 20%; 2.0 Techniques 30%; 3.0 Processes 30%; 4.0 Automation 20% | PDF; LN page: same domains and weights |
| Topics | **58 topics x.y and 10 lettered sub-topics** (table below) | PDF (my count) |
| First / last test date | first: 2025-01-21; last: not announced | §0 |
| What it earns | Cisco Certified Specialist – Cybersecurity Core; core exam of CCNP Cybersecurity | exam page "Passing this exam earns you the Cisco Certified Specialist – Cybersecurity Core certification, and can also be used to meet the core exam requirements for the CCNP Cybersecurity certification." |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`. (The LN "Schedule your exam" button goes to `https://cp.certmetrics.com/cisco/en/login/`, Cisco's certification tracking login.) |

**CCNP Cybersecurity on 2026-12-22** (certification page): "To earn your certification, you’ll take a core exam and a concentration exam of your choice." "Core exam: 350-201 CBRCOR / Concentration: 300-215 CBRFIR / Concentration: 300-220 CBRTHD". One core exam plus one of these two. (Details of both: R-cisco-18.) No CCIE exists in this track; the pages mention none.

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Fundamentals | 20% | 1.1–1.10 (10) | — |
| 2.0 Techniques | 30% | 2.1–2.25 (25) | 2.14.a–d (4) |
| 3.0 Processes | 30% | 3.1–3.10 (10) | 3.3.a–f (6) |
| 4.0 Automation | 20% | 4.1–4.13 (13) | — |

Notes on the text (keep verbatim in topic quotes):
- **1.4 "ISO 27101" is almost certainly a typo for ISO/IEC 27001.** Cisco's own learning matrix for this topic lists "ISO 27001 - Information Security Management System (ISMS)" (https://learningcontent.cisco.com/documents/marketing/exam-topics/CyberOps_Professional_Learning_Matrix.xlsx). No published ISO/IEC 27101 was found on iso.org or iec.ch. Teach ISO/IEC 27001. "PCI" is printed twice in the same list.
- 2.10: the PDF says "DevSecOps", the LN page still says "SecDevOps". Use DevSecOps.
- The LN page keeps the older "(for example, …)" wording where the PDF says "such as …", prints "2.14.d Cloud-based" (PDF: "Cloud"), and runs 3.3.b and 3.3.c together. The subjects are the same; the saved PDF text is the reference.
- **No Cisco product is named anywhere in the topics.** Only generic categories (SIEM, SOAR, TIP, UEBA, DLP, sandbox) and a few standards, formats and languages. Stems should be product-neutral, with products only as examples.
- AI: "AI-powered data analytic techniques" (2.1), "AI-driven threat intelligence" (2.12), "predictive AI analysis of traffic patterns" (3.4), "machine learning within a SOAR platform" (4.5). No generative AI, no LLM.
- Malware topics (3.3 "Perform reverse engineering", "Perform dynamic malware analysis", "Perform static malware analysis") are analysis tasks. With the wave's defensive-only rule: sequence of steps, choice of technique, reading a report; no working malicious code.
- Verbs: "Determine", "Recommend", "Apply", "Evaluate", "Interpret", "Analyze" dominate; "Describe" is the minority. Most stems should give a scenario and ask for a decision.
- "SOC" in 1.4 is the audit report family (SOC 2…), not a security operations center.

## 2. Differences between versions (step 4)

**2.1 No newer version is announced**, so there is no current/new comparison.

**2.2 v1.1 → v1.2 (context: older courses follow v1.1).** My diff of the two PDFs. Same 4 domains, weights, 58 topics and 10 sub-topics: nothing added or removed, only rewording. "RN" = also in Cisco's release notes.

| Item | v1.1 (2023) | v1.2 (current) | |
|---|---|---|---|
| title | Performing CyberOps Using… | Performing Cybersecurity Using… | |
| 2.1 | "Recommend data analytic techniques" | "Recommend **AI-powered** data analytic techniques" | RN |
| 2.10 | "SecDevOps" | "DevSecOps" | not in RN |
| 2.12 | "Apply threat intelligence using tools" | "Apply **AI-driven** threat intelligence using tools" | RN |
| 2.14.a–d | endpoint-based, network-based, application-based, cloud-based | Host, Network, Application, Cloud | RN (prints "Host endpoint-based", "Network-based"…) |
| 2.17 | "tools for security data analytics" | "**SIEM** tools for security data analytics" | not in RN |
| 2.18 | "Recommend workflow from the described issue…" | "Recommend **procedural and SOAR** workflows from the described issue…" | not in RN |
| 2.20 | "Analyze anomalous user and entity behavior (UEBA)" | adds "**using SIEM data**" | not in RN |
| 3.4 | "based on analysis of traffic patterns" | "based on **predictive AI** analysis of traffic patterns" | RN |
| 4.1 | "mechanisms of orchestration and automation" | "mechanisms of **SOAR**" | not in RN |
| 4.5 | "…and machine learning" | adds "**within a SOAR platform**" | not in RN |

"(for example, …)" also became "such as …" in 1.3, 1.4, 1.10, 2.22, 3.3.a, 3.5, 3.8, 3.10, 4.2, 4.4 and 4.6.

**2.3 Topics shared with 200-201 CCNACBR v1.2** (`factory/sources/cisco/200-201-v1.2.txt`). No topic has the same wording. Subject overlaps (my reading; CCNACBR describes and identifies, CBRCOR decides and recommends):

| CBRCOR v1.2 | CCNACBR v1.2 |
|---|---|
| 1.4 compliance standards | 5.9 protected data (PII, PSI, PHI); 5.5 (CMMC) |
| 1.6 risk analysis | 1.4.a Risk; 1.4.b Threat; 1.4.c Vulnerability |
| 1.7 incident response workflow | 5.2, 5.3, 5.4 NIST.SP800-61 |
| 1.8 incident response metrics | 5.11 SOC metrics (time to detect, contain, respond, control) |
| 1.1–1.3 playbooks | 1.3.e Run book automation (RBA) |
| 1.9, 1.10 cloud environments | 1.2.f Cloud security deployments |
| 2.4 security controls, 2.8 segmentation, 2.9 network controls | 1.5 defense in depth; 1.2.a security systems (loosely) |
| 2.6 patching; 3.9 mitigation of vulnerabilities | 5.1.d Patch management; 5.1.e Vulnerability management |
| 2.10 DevSecOps | 1.3.i DevSecOps |
| 2.11, 2.12 threat intelligence, TIP | 1.3.a Threat intelligence |
| 2.13, 2.14 data loss prevention; 3.8 data loss investigation | 1.9 potential data loss from traffic profiles |
| 2.17 SIEM; 2.18, 4.1, 4.5 SOAR | 1.2.d SIEM, SOAR, and log management; 3.5 logs |
| 2.20, 2.21 UEBA | 1.3.g Sliding window anomaly detection; 1.11 rule-based vs. behavioral and statistical detection |
| 2.22 network analysis tools; 2.23 artifacts in a packet capture file | 2.2, 2.4 data types; 4.5–4.8 taps vs. NetFlow, PCAP and protocol headers |
| 2.15, 2.24 tuning and detection rules | 4.2 false/true positive and negative; 4.10 regular expressions |
| 2.25 TTPs; 3.4 sequence of events during an attack | 5.10 Cyber Kill Chain, Diamond Model |
| 3.1 threat model | 1.3.h Threat modeling |
| 3.3, 3.7 malware analysis, sandbox | 1.3.c Malware analysis; 1.3.f Reverse engineering; 3.6 sandbox report |
| 3.5 endpoint intrusion | 3.1–3.5 host-based analysis |
| 3.6 IOCs and IOAs | 3.3.c Indicators of compromise; 3.3.d Indicators of attack |
| 3.10 CVSS triage | 1.7 CVSS terms |

**Not in CCNACBR** (new course content): 1.2, 1.3 playbook scenarios; 1.5 cyber risk insurance; 2.1 data analytic techniques; 2.2 hardened machine images; 2.3 posture of an asset; 2.5 hardening resources; 2.7 services to disable; 2.16 security data management; 2.19 dashboards by audience; and **almost the whole of domain 4** (4.2–4.4, 4.6–4.13: Python, data formats, REST APIs, Bash, CI/CD, DevOps, Infrastructure as Code). For domain 4, the nearest existing content is CCNA Automation (`content/ccna-auto`), not CCNA Cybersecurity.

## 3. Names checked (step 5)

`P` stands for `https://www.cisco.com/site/us/en/products/security/`. All fetched 2026-12-22 unless noted. "Named" = the word is in the exam topics.

**3.1 Products (none is named in the topics; for examples only)**

| Category in the topics | Current product name | Page |
|---|---|---|
| SIEM (2.17, 2.20) | Splunk Enterprise Security 8 (administration documentation up to 8.6) | https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.6/response/create-response-plans-in-splunk-enterprise-security ("Create response plans in Splunk Enterprise Security", updated 2026-07-20) |
| SOAR (2.18, 4.1, 4.5) | Splunk SOAR (Cloud) and Splunk SOAR (On-premises) | https://help.splunk.com/en/splunk-soar/soar-cloud/release-notes/splunk-soar-cloud-release-notes/welcome-to-splunk-soar-cloud: "Splunk SOAR (Cloud) version 8.9.0 was released for General Availability on December 14, 2026" |
| UEBA (2.20) | UEBA in **Splunk Enterprise Security Premier**. **Standalone Splunk UBA is ending** (below). | next table |
| XDR, automation workflows (4.x) | Cisco XDR; "Cisco XDR Automation provides a no-to-low code approach for building automated workflows." | `P`xdr/index.html; https://docs.xdr.security.cisco.com/Content/Automate/about-automation.htm |
| Sandbox (3.3.c, 3.7) | Cisco Secure Malware Analytics (formerly Threat Grid) | `P`security-analytics/malware-analytics/index.html: "Secure Malware Analytics (formerly Threat Grid) combines advanced sandboxing with threat intelligence into one unified solution to protect organizations from malware." |
| Endpoint (2.14.a, 3.5) | Cisco Secure Endpoint (formerly AMP for Endpoints); live queries: Orbital | `P`endpoint-security/secure-endpoint/index.html (title "Cisco Secure Endpoint (Formerly AMP for Endpoints) - Cisco") |
| Traffic analysis (2.22, 3.4) | Cisco Secure Network Analytics (formerly Stealthwatch) | `P`security-analytics/secure-network-analytics/index.html |
| Cloud and web controls, DLP (2.14.d) | Cisco Secure Access. **Cisco Umbrella is being retired** (below). | `P`secure-access/index.html |
| Segmentation, network controls (2.8, 2.9) | Cisco Secure Firewall; Cisco Identity Services Engine (ISE); Cisco Secure Workload | `P`firewalls/index.html; `P`identity-services-engine/index.html; `P`secure-workload/index.html |
| Threat intelligence (2.11, 2.12) | Cisco Talos | https://talosintelligence.com/ ("Cisco Talos Intelligence Group - Comprehensive Threat Intelligence") |

**Retired, ending or renamed products (avoid as a correct answer):**

| Product | Status | Page |
|---|---|---|
| Cisco Umbrella (SIG and DNS) | End of sale **2027-01-31**, last renewal 2028-01-31, last date of support 2029-01-31: "…as it evolves into Cisco Secure Access, Cisco’s modern Security Service Edge (SSE) solution." Its product page still shows no notice. R-cisco-8 missed this notice. | https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html ("Updated:September 2, 2026") |
| Cisco Vulnerability Management (formerly Kenna.VM) | **End of sale 2026-03-10**, last renewal 2026-06-11, end of support 2028-06-30; "There is no replacement available"; "We will not be adding support for CVSS4 or EPSS v4." Its product page still shows no notice. Do not use it for 3.10. | https://www.cisco.com/c/en/us/products/collateral/security/vulnerability-management/vm-vi-appsec-eol.html ("Updated:May 6, 2026") |
| Splunk User Behavior Analytics (standalone) | "On December 12, 2025, Splunk announced end-of-sale for the Splunk User Behavior Analytics (UBA) product and also announced the end-of-support effective January 31, 2027"; the new UEBA capability "is part of the Splunk Enterprise Security Premier (ES Premier) product." | https://help.splunk.com/en/security-offerings/splunk-user-behavior-analytics/release-notes/5.4.5/additional-resources/splunk-announces-end-of-sale-and-end-of-life-for-standalone-splunk-user-behavior-analytics-software |
| Cisco SecureX | Gone: "Cisco SecureX is End-of-Life and is no longer supported." The date July 31, 2024 comes from R-cisco-15 and search results; the end-of-life notice itself answers 404. Cisco's learning matrix for this exam still links to SecureX pages. | https://secure.cisco.com/secure-firewall/docs/cisco-security-cloud-integration (Chromium) |
| Secure Cloud Analytics | Being absorbed: "Netflow, custom event, and threat intelligence alerts from Secure Cloud Analytics are being migrated to Cisco XDR." | https://docs.xdr.security.cisco.com/Content/release-notes-previous-2026.htm |
| Secure Endpoint | **Not ending**: the August 2026 notice covers one order number ("There are no changes to the underlying product or its features."). | https://www.cisco.com/c/en/us/products/collateral/security/amp-for-endpoints/secure-endpoint-cloud-subscription-pid-eol.html (Chromium) |

**3.2 Standards, frameworks and languages**

| Name | In topics? | Current version | Page |
|---|---|---|---|
| Incident response workflow (1.7) | no (standard not named) | **NIST SP 800-61 Rev. 3** (April 2025), a CSF 2.0 Community Profile. Rev. 2: "Withdrawn on April 03, 2025." The four-phase cycle (preparation; detection and analysis; containment, eradication, and recovery; post-incident activity) is that of Rev. 2: name the revision, as `factory/profiles/ccna-cyber.md` does. | https://csrc.nist.gov/pubs/sp/800/61/r3/final; https://csrc.nist.gov/pubs/sp/800/61/r2/final |
| NIST CSF | no | CSF 2.0 | https://www.nist.gov/cyberframework (host not accepted, §4) |
| NIST SP 800-53 | no | Rev. 5, **Release 5.2.0**: "On August 27, 2025, NIST issued a minor release of SP 800-53 (Release 5.2.0)" | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final |
| Risk analysis (1.6) | no | NIST SP 800-30 Rev. 1 | https://csrc.nist.gov/pubs/sp/800/30/r1/final |
| ISO 27001 (1.4, printed "27101") | **yes** | ISO/IEC 27001:2022 with Amendment 1:2024 | https://www.iso.org/standard/27001 (**not read directly**: browser check, 403; version from search results on iso.org) |
| PCI (1.4) | **yes** | PCI DSS v4.0.1 | https://www.pcisecuritystandards.org/document_library/ ("PCI DSS v4.0.1") |
| FISMA (1.4) | **yes** | Federal Information Security Modernization Act | https://csrc.nist.gov/topics/laws-and-regulations/laws/fisma |
| FedRAMP (1.4) | **yes** | In transition: Consolidated Rules for 2026, "FedRAMP 20x" certifications in classes A–D, Rev5 path to close (estimated July 2027). Ask only what it is for (cloud services sold to US federal agencies), not its process. | https://www.fedramp.gov/; https://www.fedramp.gov/20x/ |
| SOC (1.4) | **yes** | AICPA "System and Organization Controls: SOC Suite of Services" | https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services |
| SOX (1.4) | **yes** | Sarbanes-Oxley Act; **not verified** (sec.gov refused the request) | — |
| GDPR (1.4) | **yes** | Regulation (EU) 2016/679 | https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng (Chromium) |
| CVSS (3.10) | **yes** | **CVSS v4.0**; v3.1 is listed as "Archive". State the version in every question. | https://www.first.org/cvss/ |
| "other techniques" (3.10) | no | EPSS ("Version 5 today"); CISA Known Exploited Vulnerabilities catalog | https://www.first.org/epss/; https://www.first.org/epss/research; https://www.cisa.gov/known-exploited-vulnerabilities-catalog (Chromium; 403 with curl) |
| TTPs (2.25) | no (ATT&CK not named) | **MITRE ATT&CK v20.1** (October 13, 2026). **Since v19 the Defense Evasion tactic no longer exists**: "the split of the Defense Evasion Tactic in Enterprise ATT&CK into the Stealth and Defense Impairment Tactics". TA0005 is now "Stealth", TA0112 "Defense Impairment"; 15 Enterprise tactics. | https://attack.mitre.org/resources/versions/; https://attack.mitre.org/resources/updates/updates-april-2026/; https://attack.mitre.org/tactics/enterprise/ |
| Threat intelligence exchange (2.11) | no (STIX/TAXII not named) | STIX 2.1, TAXII 2.1 | https://oasis-open.github.io/cti-documentation/stix/intro; `…/taxii/intro` |
| Playbooks (1.1–1.3) | generic | CACAO Security Playbooks Version 2.0 is the machine-readable format (optional) | https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html |
| Python (4.2) | **yes** | Python 3 (documentation 3.15.3) | https://docs.python.org/3/library/json.html |
| JSON, CSV, XML (4.4) | **yes** | RFC 8259; RFC 4180; XML 1.0 (Fifth Edition) | https://www.rfc-editor.org/info/rfc8259/; `…/rfc4180/`; https://www.w3.org/TR/xml/ |
| HTTP response codes (4.7, 4.8), rate limits (4.6) | generic | RFC 9110 (HTTP Semantics); RFC 6585 (429 Too Many Requests) | https://www.rfc-editor.org/info/rfc9110/; `…/rfc6585/` |
| API authentication (4.9): "basic, custom token, and API keys" | **yes** | RFC 7617 (Basic); RFC 6750 (Bearer) | https://www.rfc-editor.org/rfc/rfc7617.txt; `…/info/rfc6750/` |
| Bash (4.10) | **yes** | GNU Bash | https://man7.org/linux/man-pages/man1/bash.1.html (www.gnu.org did not answer from this session) |
| CI/CD, DevOps, IaC (4.11–4.13) | **no tool named** | GitLab CI/CD, Terraform, Ansible as examples | https://docs.gitlab.com/ci/; https://developer.hashicorp.com/terraform/intro; https://docs.ansible.com/projects/ansible/latest/getting_started/introduction.html (new path: `/ansible/latest/` redirects to it) |
| OpenAPI | no | OpenAPI Specification v3.2.1; not needed | https://spec.openapis.org/oas/latest.html |

**Retired or renamed since the topics were written (October 2024):** SP 800-61 Rev. 2 (withdrawn April 2025); ATT&CK Defense Evasion split in two (April 2026); FedRAMP process replaced (2026); SP 800-53 Release 5.2.0 (August 2025); standalone Splunk UBA, Umbrella and Cisco Vulnerability Management (table above). Nothing the topics name is retired.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-22 with `curl -L`, or headless Chromium where noted. "Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts`, or host read in its `docsHosts`/`docsPaths`; the file was read, not edited. It already includes the hosts added after R-cisco-18.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | product pages and guides; cyber insurance (1.5) | https://www.cisco.com/site/us/en/learn/topics/security/what-is-cyber-insurance.html ("What Is Cyber Insurance? - Cisco"); https://www.cisco.com/c/en/us/support/security/stealthwatch/products-installation-and-configuration-guides-list.html; https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html | yes |
| `developer.cisco.com` | real API requests and responses (4.6–4.9) | https://developer.cisco.com/docs/cisco-xdr/ ("Introduction - Cisco XDR APIs - Cisco DevNet"); https://developer.cisco.com/docs/secure-endpoint/ (Chromium). `/docs/secure-access/` and `/docs/secure-malware-analytics/` are 404. | yes |
| `docs.xdr.security.cisco.com` | incidents, playbook tasks, automation (1.x, 2.18, 4.1) | https://docs.xdr.security.cisco.com/Content/Incidents/incidents.htm (link seen, not opened); `…/Automate/about-automation.htm` (opened) | yes |
| `securitydocs.cisco.com` | Secure Access, Umbrella (2.14.d) | https://securitydocs.cisco.com/secure-access-sub-landing-page (`docs.sse.cisco.com` and `docs.umbrella.com` redirect here) | yes |
| `docs.amp.cisco.com` | Secure Endpoint user guide (3.5) | https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf (fetched for R-cisco-18) | yes |
| `help.splunk.com` | SIEM, UEBA, SOAR, playbooks, dashboards (2.16–2.21, 4.1–4.5) | pages of §3.1 | yes (`www.splunk.com` answers 403 and is not accepted) |
| `talosintelligence.com`, `blog.talosintelligence.com`, `docs.snort.org` | threat intelligence (2.12), detection rules (2.24) | https://blog.talosintelligence.com/; https://docs.snort.org/ | yes |
| `csrc.nist.gov`, `nvlpubs.nist.gov` | incident response, risk, patching, hardening, cloud, DevSecOps, threat modeling, malware | list below | yes |
| `attack.mitre.org`, `www.lockheedmartin.com` (Kill Chain page) | 2.25, 3.4, 3.6 | https://attack.mitre.org/tactics/enterprise/; https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html | yes |
| `www.first.org`, `www.cisa.gov` | CVSS, EPSS, KEV (3.10) | §3.2 | yes |
| `www.cisecurity.org` | hardening benchmarks (2.2, 2.5, 2.7) | https://www.cisecurity.org/cis-benchmarks (Chromium; 403 with curl) | yes for `/benchmark/`, `/cis-benchmarks` |
| `www.pcisecuritystandards.org`, `eur-lex.europa.eu`, `www.hhs.gov` (`/hipaa/`) | compliance (1.4) | §3.2 (`www.hhs.gov` not fetched) | yes |
| `www.wireshark.org`, `www.tcpdump.org` | packet capture (2.22, 2.23, 3.3.a) | https://www.wireshark.org/docs/wsug_html_chunked/ (Chromium); https://www.tcpdump.org/manpages/tcpdump.1.html | yes |
| `oasis-open.github.io` (`/cti-documentation/`) | STIX/TAXII (2.11) | https://oasis-open.github.io/cti-documentation/stix/intro | yes |
| `cloudsecurityalliance.org` (`/research/`) | cloud security (1.10) | https://cloudsecurityalliance.org/research/cloud-controls-matrix | yes |
| `docs.python.org`, `requests.readthedocs.io`, `www.rfc-editor.org`, `www.w3.org` (`/TR/`), `man7.org` (`/linux/man-pages/`) | domain 4 | §3.2; https://requests.readthedocs.io/en/latest/ | yes |
| `docs.gitlab.com`, `dora.dev`, `docs.docker.com`, `docs.ansible.com`, `developer.hashicorp.com` | CI/CD, DevOps, IaC; image hardening (2.2) | https://dora.dev/guides/dora-metrics/; https://docs.docker.com/build/building/best-practices/; https://developer.hashicorp.com/packer/docs | yes |
| `docs.oasis-open.org` | CACAO playbooks (1.1) | §3.2 | host yes, **path `/cacao/` no** (only `/cti/`) |
| `www.fedramp.gov` | FedRAMP (1.4) | https://www.fedramp.gov/ | **no** |
| `www.nist.gov` | CSF 2.0 (1.4, 2.4) | https://www.nist.gov/cyberframework | **no** |
| `www.aicpa-cima.com` | SOC reports (1.4) | §3.2 (Chromium) | **no** |
| `www.iso.org` | ISO/IEC 27001 (1.4) | none read: 403, browser check | **no** |
| `www.sec.gov` | SOX (1.4) | none read: 403 | **no** |
| `sigmahq.io` | detection rules (2.24), optional | https://sigmahq.io/docs/guide/getting-started.html | **no** |

NIST publications by topic (landing pages `https://csrc.nist.gov/pubs/sp/800/…`, all answered 200, titles checked, contents not read):

| Topics | Publication |
|---|---|
| 1.7, 1.8 | `61/r3/final`; metrics: `55/v1/final` (SP 800-55 Vol. 1, Measurement Guide for Information Security) |
| 1.6 | `30/r1/final` |
| 1.9, 1.10 | `145/final` (NIST Definition of Cloud Computing) |
| 2.5, 2.7 | `123/final` (Guide to General Server Security) |
| 2.6, 3.9 | `40/r4/final` (Enterprise Patch Management Planning) |
| 2.8, 2.9 | `207/final` (Zero Trust Architecture) |
| 2.2, 2.10, 4.11 | `190/final` (Application Container Security Guide); `204/d/final` (DevSecOps CI/CD Pipelines); `218/final` (SSDF 1.1) |
| 2.11, 2.12 | `150/final` (Cyber Threat Information Sharing) |
| 3.1 | `154/ipd` (Data-Centric System Threat Modeling; a **draft**, never finalized) |
| 3.3 | `83/r1/final` (Malware Incident Prevention and Handling); `86/final` (Forensic Techniques) |

**Hosts to add before writing** (all for topic 1.4, which names the standard):
- `www.fedramp.gov`; `www.aicpa-cima.com` (path `/resources/`).
- Recommended: `www.nist.gov` (path `/cyberframework`) for CSF 2.0.
- Optional: path `/cacao/` on `docs.oasis-open.org`; `sigmahq.io` (path `/docs/`).
- `www.iso.org` and `www.sec.gov` cannot be fetched from these sessions, so writers could not verify a page there.
- `cbrcor` is not yet in the cisco `catalogOrder` of `lib/vendors.ts`.

## Remaining doubts

- **Timing of the next version**: nothing is announced, but the Security & Cybersecurity cycle publishes blueprints in Q1 and goes live in Q2. This is the main risk for this exam (inference, §0).
- "ISO 27101" (1.4): a typo for 27001 in my reading, supported by Cisco's learning matrix; Cisco has not corrected it.
- ISO/IEC 27001 and SOX were not verified on their own sites; the SecureX end date was not read on a Cisco notice.
- Cisco's training page still uses the old title and "Cisco Certified Cybersecurity Professional certification": https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/cbrcor.html. Use the exam page.
- Several topics are very open ("Determine the steps to investigate the common types of cases", "Apply the principles of DevOps practices"): Cisco publishes no further detail, so the scope inside them is the architect's choice.
- Question formats come from generic wording on the LN page; the number of questions and the passing score are not published.
- The overlaps in §2.3 and the topic-to-page mapping in §4 are mine, from titles; the guides were not read in full.
