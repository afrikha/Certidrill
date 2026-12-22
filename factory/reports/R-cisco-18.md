# R-cisco-18 — Official facts and exam topics for 300-215 CBRFIR (CCNP Cybersecurity concentration exam)

Research date: 2026-12-22. All pages and PDFs below were read on that date, except where a row says otherwise. Quotes are verbatim.
Method: Learning Network (LN) pages (`learningnetwork.cisco.com/s/...`) and the `www.cisco.com/site/...` pages were rendered with headless Chromium (Playwright), as in R-cisco-8; the five domains of the topics page were expanded. Documentation pages were read with plain `curl`. Rule 7 of `factory/BRIEF-CISCO.md` still applies: LN pages are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-215 CBRFIR v1.2 | `factory/sources/cisco/300-215-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-215-CBRFIR-v1.2_02July2025.pdf |

It is the link labelled "Download the CBRFIR exam topics PDF" on the LN page. PDF metadata: created 2025-07-02, 2 pages; footer "2024 Cisco Systems, Inc. This document is Cisco Public." plus a "Cisco Confidential" mark left in by Cisco (the file is public). The topics on the LN page are word for word the same as in the PDF (compared by script).

Other PDFs downloaded for comparison only, not saved in the repository: v1.2 first edition (`…/300-215-CBRFIR-v1.2_2024Oct01.pdf`, created 2024-10-01: same topics, only the certification name and an introduction differ); v1.1 (`…/300-215-CBRFIR-v1.1.pdf`, created 2023-08-10); 300-220 CBRTHD v1.0 (§0.2). `…` = `https://learningcontent.cisco.com/documents/marketing/exam-topics`.

## Certidrill code: `cbrfir`

The number and acronym are unchanged. **The title in the task is the old one**: "… Using Cisco Technologies for CyberOps" (v1.1) is now "Conducting Forensic Analysis and Incident Response Using Cisco Technologies for **Cybersecurity**" (PDF, exam page, exam list, LN CCNP Cybersecurity page). The LN topics page shortens it to "… Using Cisco Technologies". The code is not yet in the cisco `catalogOrder` of `lib/vendors.ts`.

## 0. Versions (step 1)

**Current version: v1.2, first test date 2025-01-21 (v1.1 last test date 2025-01-20). No newer version and no retirement is announced.** A candidate sits v1.2 on 2026-12-22, and still v1.2 in early 2027.

### 0.1 300-215 CBRFIR

| Source | Quote |
|---|---|
| LN certification roadmaps, Cybersecurity tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=c9274 | "CCNP Cybersecurity Concentration Exam Updates / 300-215 CBRFIR v1.2 / Updated January 21, 2025 / Exam Topics / 300-220 CBRTHD v1.0 / Exam Topics". The only future entry of the tab is "810-115 OTSEC v1.0 NEW EXAM / First date to test is February 3, 2027." |
| LN announcement by the Community Manager (edited October 8, 2024): https://learningnetwork.cisco.com/s/question/0D56e0000E3N1YzCQK/coming-january-2025-ciscos-cyberops-certifications-will-be-updated-to-cisco-cybersecurity-certifications | "Last date to test for 350-201 CBRCOR and 300-215 CBRFIR v1.1 exams is January 20, 2025." "First date to test for 350-201 CBRCOR and 300-215 CBRFIR v1.2 exams is January 21, 2025." |
| Release notes PDF "CyberOps, Minor Update 1.2" (created 2024-10-03): https://learningcontent.cisco.com/documents/marketing/exam-topics/CyberOps_v1.2_Minor_Update.pdf | "Below is a summary of the blueprint changes that will go live on January 21, 2025."; "300-215 CBRFIR / v1.1 to v1.2" followed by 1.6 and 2.3 (§2) |
| LN exam-topics page: https://learningnetwork.cisco.com/s/cbrfir-exam-topics | "Prepare for the Conducting Forensic Analysis and Incident Response Using Cisco Technologies (300-215 CBRFIR) v1.2 exam with the official exam topics." |
| LN CCNP Cybersecurity page: https://learningnetwork.cisco.com/s/ccnp-cybersecurity | "Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity v1.2 (CBRFIR 300-215) is a 90-minute exam that is associated with the CCNP Cybersecurity Certification." |
| LN CyberOps updates page: https://learningnetwork.cisco.com/s/cyberops-updates | "CyberOps Professional 350-201 CBRCOR v1.1 and 300-215 CBRFIR v1.1 are now Cybersecurity Professional 350-201 CBRCOR v1.2 and 300-215 CBRFIR v1.2." |
| LN "A new era for Cisco certifications": https://learningnetwork.cisco.com/s/a-new-era-for-cisco-certifications | "Effective February 3, 2026, active Cybersecurity Associate and Professional certifications will automatically be migrated to CCNA Cybersecurity and CCNP Cybersecurity. No changes will be made to the exam topics, only the name of the certifications will change." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/cbrfir.html | Heading "300-215 CBRFIR / Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity". No version, no date, no retirement notice. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html (rendered on 2026-12-22 for R-cisco-19) | "CCNP Cybersecurity / 300-215 CBRFIR / Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity / English" |
| CCNP Cybersecurity certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccnp-cybersecurity/index.html | "Core exam: 350-201 CBRCOR / Concentration: 300-215 CBRFIR / Concentration: 300-220 CBRTHD". No version. |
| Career path PDF (R-cisco-16 copy): https://www.cisco.com/c/dam/en_us/training-events/certifications/career-path.pdf | CCNP Cybersecurity: 350-201 CBRCOR, then 300-215 CBRFIR or 300-220 CBRTHD, no note |
| Training overview PDF (created 2025-04-18): https://www.cisco.com/c/dam/en_us/training-events/training/courses/cbrfir.pdf | "This training prepares you for the 300-215 CBRFIR v1.2 exam." |
| Cisco Press updates page: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | "Cybersecurity Operations" lists only CBROPS 200-201 and "Cisco CyberOps Professional CBRTHD 300-220 Official Cert Guide: Threat Hunting and Defending ¦ TBA*". **No CBRFIR book.** |
| Cisco learning blog (blogs.cisco.com/learning) | Nothing on a new CBRFIR version found (web search restricted to Cisco domains) |

- **Certification names over time:** CyberOps Professional → Cybersecurity Professional (2025-01-21) → CCNP Cybersecurity (2026-02-03).
- **First test date of v1.1:** 2023-11-20 ("Candidates can expect to be tested on the new exam material for all CyberOps exams starting November 20, 2023.", https://learningcontent.cisco.com/documents/marketing/exam-topics/New_CyberOps_v1.1_Release_Notes.pdf).
- **Last date of v1.2:** not announced.
- **New version (v1.3 / v2.0):** not found on any page of the table; `…/300-215-CBRFIR-v1.3.pdf` and `…-v2.0.pdf` return HTTP 403, as files that do not exist do.
- **Notice period:** roadmaps FAQ: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives the typical cycle "Security & Cybersecurity / Q4: Job task review/analysis / Q1: New blueprints published / Q2: Updated exam go live". So a new blueprint could appear in Q1 2027, but with nothing published today it should not go live before about 2027-03-22. Inference, not a Cisco statement. Check the roadmaps page again in Q1 2027.

### 0.2 300-220 CBRTHD, for comparison

| Fact | 300-220 CBRTHD |
|---|---|
| Title | Conducting Threat Hunting and Defending using Cisco Technologies for Cybersecurity |
| Current version | **v1.0**, the only version so far; no newer version and no retirement announced. A candidate sits v1.0 now and in early 2027. |
| Quotes | roadmaps: "300-220 CBRTHD v1.0" (no "Updated" date); LN updates page: "The only exception to version updates is the existing 300-220 CBRTHD exam, which remains v1.0." and "no changes to the exam itself (300-220 CBRTHD 1.0) are currently planned" (undated) |
| First / last test date | first: not found on a Cisco page (PDF footer 2022); last: not announced |
| PDF | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-220-CBRTHD-v1.0_02July2025.pdf (created 2025-07-02, 3 pages; same topics as the January 2025 edition `New_300-220-CBRTHD-v1.0.pdf`). Not saved in the repository. |
| Duration, price, languages | 90 minutes; US$300; English only (exam page https://www.cisco.com/site/us/en/learn/training-certifications/exams/cbrthd.html) |
| Domains | 1.0 Threat Hunting Fundamentals 20%; 2.0 Threat Modeling Techniques 10%; 3.0 Threat Actor Attribution Techniques 20%; 4.0 Threat Hunting Techniques 20%; 5.0 Threat Hunting Processes 20%; 6.0 Threat Hunting Outcomes 10% |
| Topics | 42 topics x.y and 9 lettered sub-topics (my count) |
| Earns | Cisco Certified Specialist – Threat Hunting and Defending; CCNP Cybersecurity concentration |

Trap: the release notes PDF prints "300-220 CBRTHD / v1.1 / No changes". Every other Cisco page says v1.0.

For the choice: both have the same format, price, language and place in CCNP Cybersecurity, and neither has an announced change. CBRFIR was revised in 2023 and 2025, has fewer topics (34 against 42), and names Cisco products and tools that have public documentation. CBRTHD still has its 2022 topics, names no Cisco product, and rests on frameworks (MITRE ATT&CK, CAPEC, TaHiTI, PASTA, Pyramid of Pain). My reading: CBRFIR first.

## 1. Facts (v1.2)

Exam page, certification page and LN topics page: links in §0.1.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity v1.2 (300-215 CBRFIR) | PDF title |
| Description (PDF) | "Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity v1.2 (CBRFIR 300-215) is a 90-minute exam that is associated with the CCNP Cybersecurity Certification. This exam certifies a candidate's knowledge of forensic analysis and incident response fundamentals, techniques, and processes. The course Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity helps candidates to prepare for this exam." | PDF |
| Duration | 90 minutes | exam page "Duration 90 minutes"; LN "Duration: 90 minutes." |
| Languages | English. **Not offered in French.** (Cisco publishes a Japanese translation of the topics, but the exam is English only.) | exam page "Languages English"; LN "Languages: English."; exam list "English" |
| Price | US$300 or Cisco Learning Credits | exam page "Price $US300, or use Cisco Learning Credits"; LN "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | pass/fail | LN "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, release notes, training overview) | — |
| Domains / weights | 1.0 Fundamentals 20%; 2.0 Forensics Techniques 20%; 3.0 Incident Response Techniques 30%; 4.0 Forensics Processes 15%; 5.0 Incident Response Processes 15% | PDF and LN page |
| Topics | **34 topics x.y and 7 lettered sub-topics** | PDF (my count) |
| First / last test date | first: 2025-01-21; last: not announced | §0.1 |
| What it earns | Cisco Certified Specialist – Cybersecurity Forensic Analysis and Incident Response; concentration exam of CCNP Cybersecurity (with the core exam 350-201 CBRCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist - Cybersecurity Forensic Analysis and Incident Response certification, and can also be used to meet the concentration exam requirements for the CCNP Cybersecurity certification." The LN page still prints the old "Cisco Certified Specialist – CyberOps Forensic Analysis and Incident Response": use the exam page. |
| Prerequisites | None | certification page "Prerequisites: None" (printed for the core exam; nothing is stated on the CBRFIR page); training overview "There are no prerequisites for this training." |
| Recertification | counts | LN "Recertification: This exam can be used toward recertification requirements." |
| Validity | 3 years | certification page "Valid for: 3 years" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco` |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Fundamentals | 20% | 1.1–1.7 (7) | 1.6.a–d (4) |
| 2.0 Forensics Techniques | 20% | 2.1–2.6 (6) | 2.3.a–c (3) |
| 3.0 Incident Response Techniques | 30% | 3.1–3.11 (11) | — |
| 4.0 Forensics Processes | 15% | 4.1–4.5 (5) | — |
| 5.0 Incident Response Processes | 15% | 5.1–5.5 (5) | — |

Notes on the text (keep verbatim in topic quotes, use the right names elsewhere):
- Spelling: 2.6 "Systernals" (Sysinternals) and "TCPdump" (tcpdump); 2.1 "MITRE attack framework" (MITRE ATT&CK); 2.5 "PX Grid" (pxGrid); 1.6.a "Hexfiend" (Hex Fiend); 1.6.b "Radare" (radare2) and "Evans Debugger" (edb-debugger); 3.6 "0 day exploitations"; 3.5 has a closing bracket with no opening one ("Cisco XDR), and other systems").
- **Old product names still in the text:** 5.3 "ThreatGrid report" (Cisco Secure Malware Analytics) and 3.11 "Firepower" (Cisco Secure Firewall).
- 1.3 and 4.1 both cover antiforensics: split them between the two domains to avoid repeating the same questions.
- AI appears only in 3.6 ("AI-based predictive vulnerability management").
- Sigma, Snort, Autopsy, The Sleuth Kit, Splunk, Talos, Orbital and any NIST publication are **not named** in the topics. They are reasonable supporting material, not objectives.
- Verbs ask for analysis: "Evaluate", "Interpret", "Determine", "Recommend". Stems should give an artefact (log, hash, report extract, script, objdump or Wireshark output). 2.5 says "Construct Python, PowerShell, and Bash scripts". 1.3, 1.4, 1.6.c, 2.1 and 4.1 deal with malware and antiforensic techniques: treat them from the analyst's side (recognise, detect, preserve evidence), as the brief asks for CCNA Cybersecurity.

## 2. Differences between versions (step 4)

No new version is announced, so there is no current/new comparison. The change v1.1 → v1.2 matters because older material follows v1.1.

**2.1 v1.1 → v1.2.** My comparison of the two PDFs; same five domains and weights, same 34 topics. "RN" = in Cisco's release notes, which list **only** 1.6 and 2.3.

| Topic | v1.1 | v1.2 | |
|---|---|---|---|
| 1.6.d | — | **added:** "Memory forensics tools" | RN |
| 2.3 | "Evaluate output(s) to identify IOC on a host" | "Evaluate SIEM, malware analysis, and other tools output(s) to identify IOC on a host" | RN lists 2.3 with the old wording |
| 2.3.c | — | **added:** "Network traffic analysis for anomaly detection" | RN |
| 2.5 | "Cisco Umbrella, Sourcefire IPS, AMP for Endpoints, AMP for Network, and PX Grid" | "Cisco Umbrella, Cisco Secure Endpoint, Cisco Secure Network Analytics, and PX Grid" | not in RN |
| 3.1 | "(such as, IDS/IPS and syslogs)" | "such as SIEM, IDS/IPS and syslogs" | not in RN |
| 3.5 | "firewalls, intrusion prevention systems (IPS), data analysis tools (such as, Cisco Umbrella Investigate, Cisco Stealthwatch, and Cisco SecureX)" | "firewalls, SIEM, SOAR platforms, intrusion prevention systems (IPS), data analysis tools such as Cisco Umbrella, Cisco Secure Network Analytics, and Cisco XDR)" | not in RN |
| 3.6 | "data collection and processing in AI-based predictive vulnerability management" | "**SIEM** data collection and processing in …" | not in RN |
| 3.9 | "threat intelligence data to determine IOC and IOA (internal and external sources)" | "threat intelligence **feeds** to determine IOCs and IOAs from internal and external sources" | not in RN |
| 3.11 | "Cisco Umbrella, Sourcefire IPS, AMP for Endpoints, and AMP for Network" | "Cisco Umbrella, Firepower, Cisco Secure Endpoint, and Cisco Secure Network Analytics" | not in RN |

Removed topics: none; the names Sourcefire IPS, AMP for Network, Stealthwatch, SecureX and "Umbrella Investigate" are gone. The other topics changed only in punctuation. The Cisco training overview of April 2025 still uses the v1.1 product names.

**2.2 v1.0 → v1.1 (context, 2023 release notes).** Added: "polymorphic and metamorphic coding" (1.4), "including cloud-native application logs" (2.3.b), "evading detection, data destruction, and hindering forensics" (4.1).

**2.3 Topics shared with 200-201 CCNACBR v1.2** (`factory/sources/cisco/200-201-v1.2.txt`). No topic has the same wording. Subject overlaps (my reading; CCNA describes or identifies, CBRFIR evaluates and recommends):

| CBRFIR v1.2 | CCNACBR v1.2 |
|---|---|
| 1.3, 4.1 antiforensic techniques; 1.4 encoding and obfuscation | 2.9 Describe evasion and obfuscation techniques, such as tunneling, encryption, and proxies |
| 1.7 evidence from virtualized environments | 1.2.e, 1.2.f container, virtual and cloud deployments; 1.8 data visibility (cloud) |
| 2.2 files needed and their location on the host | 3.2 components of an operating system (Windows and Linux) |
| 2.3 SIEM and malware analysis output, IOC on a host; 3.1 alert logs | 3.5 operating system, SIEM, SOAR, application or command line logs; 4.9 artifact elements; 3.3.c, 3.3.d IOC and IOA |
| 2.3.c network traffic analysis; 4.3 NetFlow and Wireshark display filtering | 2.2.a, 2.2.b tcpdump, NetFlow; 4.6, 4.7 PCAP and Wireshark; 4.8 protocol headers |
| 2.5 scripts to parse and search logs | 4.10 Interpret basic regular expressions (scripting itself is not in CCNACBR) |
| 2.6 Volatility, Sysinternals, SIFT, tcpdump | 2.2.a only |
| 3.2 data to correlate by incident type | 1.10 5-tuple approach; 4.1 Map the provided events to source technologies |
| 3.3 attack vectors, attack surface | 2.1 attack surface and vulnerability; 1.7.a attack vector (CVSS) |
| 3.4 post-incident analysis; 5.1 goals of incident response; 5.2 playbook elements | 5.2–5.5 NIST.SP800-61; 1.3.e run book automation |
| 3.7, 3.9, 3.10 threat intelligence, threat actor profile | 1.3.a, 1.3.d; 3.3.b threat actor; 5.10 Kill Chain and Diamond Model |
| 5.3 ThreatGrid report | 3.6 output report of a detonation chamber or sandbox |
| evidence handling (behind 1.2, 1.7, 2.2; not named) | 3.3.e chain of custody; 3.4 types of evidence; 5.6 NIST.SP800-86 |

Not in CCNACBR: 1.1 root cause analysis report, 1.2 network device forensics, 1.5 YARA, 1.6 hex editors, disassemblers, deobfuscation and memory tools, 2.1 fileless malware with ATT&CK, 2.4 type of code, 3.6 zero-day and predictive vulnerability management, 4.2 Apache and NGINX logs, 4.5 objdump, 5.5 STIX and TAXII.

## 3. Names checked (step 5)

`…/td/docs/` stands for `https://www.cisco.com/c/en/us/td/docs/`; `P` for `https://www.cisco.com/site/us/en/products/security/`.

| Name in topics | Current name confirmed | Page |
|---|---|---|
| "Cisco Umbrella" (2.5, 3.5, 3.11) | Cisco Umbrella, **being retired** in favour of Cisco Secure Access. EOL15975: "Cisco announces the end-of-sale and end-of-life dates for the Cisco Umbrella SIG and DNS as it evolves into Cisco Secure Access, Cisco’s modern Security Service Edge (SSE) solution."; "The last day to order the affected product(s) is January 31, 2027."; last renewal January 31, 2028; last date of support January 31, 2029. The product numbers listed include Umbrella Investigate console offers. DNS-only successor: "Cisco Secure Access – DNS Defense". | https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html ("Updated: September 2, 2026"); https://umbrella.cisco.com/blog/securing-the-modern-workforce-the-evolution-of-cisco-umbrella (September 8, 2026) |
| "Cisco Secure Endpoint" (2.5, 3.11) | Cisco Secure Endpoint (formerly AMP for Endpoints). A 2025 notice (EOL15691) ends one order number only: "There are no changes to the underlying product or its features." | `P`endpoint-security/secure-endpoint/index.html ("Cisco Secure Endpoint (Formerly AMP for Endpoints)") |
| Orbital (not named) | Orbital, the live query feature of Secure Endpoint | https://orbital.amp.cisco.com/help/ ("Orbital Overview"); Secure Endpoint page: "Orbital’s cloud-based, attack research and response features" |
| "Cisco Secure Network Analytics" (2.5, 3.5, 3.11) | Cisco Secure Network Analytics (formerly Stealthwatch). End-of-sale notices cover M6 appliances and some licences, not the product. | `P`security-analytics/secure-network-analytics/index.html; https://www.cisco.com/c/en/us/products/security/stealthwatch/eos-eol-notice-listing.html |
| "Cisco XDR" (3.5) | Cisco XDR. **SecureX (v1.1) is gone**: "As of July 31, 2024, Cisco SecureX will be phased out and no longer available." (quote taken from R-cisco-15) | `P`xdr/index.html; `…/td/docs/security/secure-firewall/integrations/consolidated-integration-guide/integration-overview.html` |
| "ThreatGrid report" (5.3) | **Cisco Secure Malware Analytics**: "Secure Malware Analytics (formerly Threat Grid) combines advanced sandboxing with threat intelligence into one unified solution to protect organizations from malware." | `P`security-analytics/malware-analytics/index.html |
| "Firepower" (3.11) | Cisco Secure Firewall (Firewall Threat Defense, Firewall Management Center); "Cisco Firewall" on the newest marketing pages | `P`firewalls/index.html (title "Cisco Secure Firewall Advanced Threat Protection - Cisco") |
| "PX Grid" (2.5) | Cisco Platform Exchange Grid (pxGrid), part of Cisco ISE; pxGrid Cloud also exists | https://developer.cisco.com/docs/pxgrid/; `…/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html` |
| "SIEM", "SOAR platforms" (2.3, 3.1, 3.5, 3.6) | no product named; Cisco's own: Splunk Enterprise Security 8 and Splunk SOAR | https://help.splunk.com/en/splunk-enterprise-security-8; https://help.splunk.com/en/splunk-soar |
| Talos (not named) | Cisco Talos | https://blog.talosintelligence.com/ |
| "MITRE attack framework" (2.1) | **MITRE ATT&CK v20.1** (October 13, 2026). **Since v19 (April 2026) the Defense Evasion tactic no longer exists**: "the split of the Defense Evasion Tactic in Enterprise ATT&CK into the Stealth and Defense Impairment Tactics". TA0005 is now "Stealth", TA0112 is "Defense Impairment". | https://attack.mitre.org/resources/versions/; https://attack.mitre.org/resources/updates/updates-april-2026/; https://attack.mitre.org/tactics/enterprise/ |
| "YARA rules" (1.5) | YARA, still maintained; its successor is YARA-X: "YARA is still being maintained, and future releases will include bug fixes and minor features. However, don’t expect new large features or modules." (VirusTotal, May 20, 2024). "99% rule compatible" | https://yara.readthedocs.io/en/stable/writingrules.html; https://virustotal.github.io/yara-x/; https://blog.virustotal.com/2024/05/yara-is-dead-long-live-yara-x.html |
| "HxD, Hiew, and Hexfiend" (1.6.a) | Hex Fiend 2.18.1 (macOS); Hiew 8.89F/8.90C, with a new variant Hiewix (page updated 15 Oct 2026). HxD: site answered 503, **not verified** | https://hexfiend.com/; https://www.hiew.ru/; https://mh-nexus.de/en/hxd/ |
| "Ghidra, Radare, and Evans Debugger" (1.6.b) | Ghidra (`ghidra-sre.org` now redirects to its GitHub repository); radare2; edb-debugger. GitHub pages **not verified** from this session (§4) | https://www.radare.org/n/radare2.html; https://book.rada.re/ |
| "XORBruteForces, xortool, and unpacker" (1.6.c) | "XORBruteForces" probably means the script XORBruteForcer and "unpacker" is generic (my reading); xortool is on GitHub. **Not verified.** UPX is a usual packer example. | https://upx.github.io/ |
| "Volatility" (2.6), "Memory forensics tools" (1.6.d) | **Volatility 3** (documentation 2.29.0). Plugin names and syntax differ from Volatility 2: use `windows.pslist`, not `--profile=… pslist` (syntax from my knowledge: check it in the documentation) | https://volatility3.readthedocs.io/en/latest/; `…/vol2to3.html` ("Changes between Volatility 2 and Volatility 3") |
| "Systernals" (2.6) | Sysinternals (Microsoft) | https://learn.microsoft.com/en-us/sysinternals/ |
| "SIFT tools" (2.6) | SANS SIFT Workstation ("Last updated: 24 Apr, 2026"); its page lists The Sleuth Kit, Plaso/log2timeline, Volatility and others | https://www.sans.org/tools/sift-workstation |
| Autopsy, The Sleuth Kit (not named) | "Autopsy® is a digital forensics platform and graphical interface to The Sleuth Kit® and other digital forensics tools." | https://www.sleuthkit.org/autopsy/ |
| "TCPdump" (2.6), "Wireshark", "NetFlow" (4.3) | tcpdump; Wireshark; Flexible NetFlow on IOS XE | https://www.tcpdump.org/manpages/tcpdump.1.html; https://www.wireshark.org/docs/man-pages/wireshark-filter.html; `…/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fnf-fnetflow.html` |
| "objdump" (4.5) | GNU objdump (binutils) | https://sourceware.org/binutils/docs/binutils/objdump.html |
| "Apache and NGINX" (4.2) | Apache HTTP Server 2.4; nginx | https://httpd.apache.org/docs/2.4/logs.html; https://nginx.org/en/docs/http/ngx_http_log_module.html |
| "STIX and TAXII" (5.5) | STIX 2.1 and TAXII 2.1 (OASIS standards) | https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html; https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html |
| Snort rules, Sigma (not named) | Snort 3; Sigma | https://docs.snort.org/start/; https://sigmahq.io/docs/basics/rules.html |
| NIST SP 800-61 (not named; behind 5.1, 5.2, 3.4) | **SP 800-61 Rev. 3** (April 2025), "Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile". Rev. 2 "Withdrawn on April 03, 2025." The four-phase cycle taught for CCNACBR (preparation; detection and analysis; containment, eradication, and recovery; post-incident activity) is that of Rev. 2: name the revision. | https://csrc.nist.gov/pubs/sp/800/61/r3/final; https://csrc.nist.gov/pubs/sp/800/61/r2/final |
| NIST SP 800-86 (not named) | unchanged since August 2006, final | https://csrc.nist.gov/pubs/sp/800/86/final |

**Retired or renamed since the topics were written (October 2024):** Umbrella (end of sale 2027-01-31); ATT&CK Defense Evasion split in two (April 2026); SP 800-61 Rev. 2 replaced by Rev. 3 (April 2025). Already old when they were written: ThreatGrid, Firepower.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-22 with `curl -L`, with headless Chromium where noted. "Accepted" = host in `docsHosts` of the cisco entry of `lib/vendors.ts` and, for a shared host, path in its `docsPaths`; the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | Secure Malware Analytics (5.3), Secure Firewall file and malware events (3.11), ISE pxGrid, NetFlow, Secure Network Analytics guides | `…/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html` ("Updated: December 14, 2026"; threat score, dynamic analysis summary); `…/td/docs/security/secure-malware-analytics/admin-guide/v2-19/secure-malware-analytics-guide/m_planning.html` | yes |
| `sec.cloudapps.cisco.com` | **network device forensics (1.2)**: the official Cisco procedures for IOS, IOS XE, IOS XR, NX-OS, ASA, FTD | https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/iosxe_forensic_guide.html ("Cisco IOS XE Software Forensic Data Collection Procedures"); list: https://sec.cloudapps.cisco.com/security/center/tacticalresources.x. The FTD guide for ASA 5500-X carries a retirement notice. | yes |
| `docs.amp.cisco.com` | Secure Endpoint user guide (2.5, 3.11, 5.4) | https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf (created 2026-09-07, 740 pages). The bare host redirects to `console.amp.cisco.com/docs`. | yes |
| `orbital.amp.cisco.com` | Orbital queries (5.4 ad-hoc scans) | https://orbital.amp.cisco.com/help/Content/Topics/Orbital-Overview.htm (Chromium) | **no** |
| `securitydocs.cisco.com` | Umbrella and Secure Access guides (`docs.umbrella.com` now redirects here) | https://securitydocs.cisco.com/docs/umbrella-dns/olh/144276.ditamap ("Cisco Umbrella DNS User Guide") | yes |
| `docs.xdr.security.cisco.com` | Cisco XDR (3.5) | HTTP 200, but the browser check refused the headless browser: content not read | yes, not verifiable from here |
| `developer.cisco.com` | APIs for the scripts of 2.5 | https://developer.cisco.com/docs/secure-endpoint/, `/docs/cloud-security/` (Umbrella, Secure Access, Investigate), `/docs/stealthwatch/enterprise/`, `/docs/pxgrid/`, `/docs/cisco-xdr/` | yes |
| `help.splunk.com` | SIEM, SOAR (2.3, 3.1, 3.5, 3.6) | https://help.splunk.com/en/splunk-enterprise-security-8 | yes |
| `blog.talosintelligence.com`, `docs.snort.org` | threat intelligence, Snort 3 rules (3.1, 3.7–3.10) | https://blog.talosintelligence.com/; https://docs.snort.org/start/ | yes |
| `attack.mitre.org` | 1.3, 2.1, 3.10, 4.1 | https://attack.mitre.org/techniques/T1070/ ("Indicator Removal") | yes |
| `csrc.nist.gov`, `nvlpubs.nist.gov` | 1.1, 1.7, 3.4, 5.1, 5.2 | https://csrc.nist.gov/pubs/ir/8006/final ("NIST Cloud Computing Forensic Science Challenges") for 1.7; SP 800-61r3 and 800-86 (§3) | yes (`nvlpubs` not fetched) |
| `www.first.org`, `www.cisa.gov` | EPSS and Known Exploited Vulnerabilities (3.6) | https://www.first.org/epss/; https://www.cisa.gov/known-exploited-vulnerabilities-catalog (Chromium; 403 with curl) | yes |
| `www.wireshark.org`, `www.tcpdump.org` | 2.6, 4.3 | §3 | yes |
| `www.rfc-editor.org` | evidence collection order, base64 (1.4) | https://www.rfc-editor.org/info/rfc3227/ ("Guidelines for Evidence Collection and Archiving") | yes |
| `docs.python.org`, `www.gnu.org` (`/software/bash/`), `man7.org` | scripts (2.5), objdump (4.5) | https://docs.python.org/3/library/re.html; https://man7.org/linux/man-pages/man1/objdump.1.html ("objdump(1) - Linux manual page") | yes |
| `learn.microsoft.com` | Sysinternals (2.6), Windows events, AMSI, PE format (2.1, 2.2, 4.4) | https://learn.microsoft.com/en-us/sysinternals/; `/en-us/windows/win32/amsi/antimalware-scan-interface-portal`; `/en-us/windows/win32/debug/pe-format`; `/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688`; `/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows` | yes for these paths |
| same | `Get-WinEvent` (2.5); Azure forensics (1.7) | `/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent`; `/en-us/azure/architecture/example-scenario/forensics/` ("Computer Forensics Chain of Custody in Azure") | **paths no** |
| `docs.aws.amazon.com` | AWS evidence, CloudTrail (1.7, 2.3.b) | https://docs.aws.amazon.com/security-ir/latest/userguide/; https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-events.html | host yes, **paths `/security-ir/`, `/awscloudtrail/` no** |
| `yara.readthedocs.io`, `virustotal.github.io` | YARA (1.5) | §3 | **no** |
| `volatility3.readthedocs.io` | Volatility 3 (1.6.d, 2.6) | §3 | **no** |
| `httpd.apache.org`, `nginx.org` | web server logs (4.2) | §3 | **no** |
| `docs.oasis-open.org` | STIX 2.1, TAXII 2.1 specifications (5.5) | §3 | **no**; the introduction https://oasis-open.github.io/cti-documentation/stix/intro.html is accepted |
| `sourceware.org` | objdump (4.5) | §3 | **no**; the `man7.org` page is accepted |
| `www.sans.org` | SIFT (2.6) | https://www.sans.org/tools/sift-workstation | **no** |
| `book.rada.re`, `www.radare.org`, `hexfiend.com`, `www.hiew.ru` | 1.6.a, 1.6.b | §3 | **no** |
| `www.sleuthkit.org`, `sigmahq.io` | optional (not named in the topics) | https://www.sleuthkit.org/autopsy/; https://sigmahq.io/docs/basics/rules.html | **no** |
| `github.com` | Ghidra, edb-debugger, xortool (1.6.b, 1.6.c) | **not verified**: the proxy of this session refuses GitHub repositories that are not attached to it (HTTP 403 for `NationalSecurityAgency/ghidra`, `eteran/edb-debugger`, `hellman/xortool`). Not worked around. | host yes, **paths no** |

**Hosts to add before writing** (the topics name the tool and no accepted host covers it):
- `yara.readthedocs.io`, `virustotal.github.io` (path `/yara-x/`), `volatility3.readthedocs.io`, `httpd.apache.org` (path `/docs/`), `nginx.org` (path `/en/docs/`), `www.sans.org` (path `/tools/`), `book.rada.re`;
- `orbital.amp.cisco.com` (path `/help/`) and `docs.oasis-open.org` (path `/cti/`);
- paths `/security-ir/` and `/awscloudtrail/` on `docs.aws.amazon.com`; `/en-us/powershell/module/microsoft.powershell.diagnostics/` and `/en-us/azure/architecture/example-scenario/forensics/` on `learn.microsoft.com`; `/nationalsecurityagency/ghidra` on `github.com`.
- Optional: `hexfiend.com`, `www.hiew.ru`, `www.sleuthkit.org`, `sigmahq.io`, `sourceware.org`.

The topic-to-page mapping is mine, from titles and tables of contents; the guides were not read in full. No public user guide for the Secure Malware Analytics cloud report (5.3) was found: the closest pages are the appliance guide 2.19 and the Firewall Management Center page above.

## Remaining doubts

- Umbrella: the exam names it three times, while new sales stop on 2027-01-31. Keep it in topic quotes and exam-style questions, and say in the course that Secure Access replaces it. SCOR v2.0 already made that change, so the next CBRFIR version may do the same (inference). R-cisco-8 (2026-12-15) said not to write that Umbrella was renamed: that still holds, but it missed the September 2026 end-of-life notice.
- ATT&CK: Cisco's wording and most study material predate v19 and speak of "Defense Evasion". Prefer technique names, and use the current tactic names if a tactic is needed. In the catalogue, `content/ccst-cyber/course/chapters/52-forensics-attribution` already explains the split, and `content/ccna-cyber` never uses the old name; `content/kcsa` and `content/sc-200` still contain "Defense Evasion" (not reviewed, not changed).
- Exam prerequisites: "None" is printed for the core exam; the CBRFIR page says nothing.
- HxD, Ghidra, edb-debugger, xortool and XORBruteForcer were not checked on their own pages.
- Question formats come from generic wording on the LN page; the number of questions and the passing score are not published.
- Next CBRFIR version: none announced on 2026-12-22; the dates in §0.1 are an inference.
