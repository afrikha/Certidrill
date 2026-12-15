# R-cisco-7 — Official facts and exam topics for 300-410 ENARSI (CCNP Enterprise concentration exam)

Research date: 2026-12-15. All pages and PDFs below were downloaded on that date; quotes are verbatim.
Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium) to read their text and PDF links. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-410 ENARSI v1.1 (current text, 2025 revision) | `factory/sources/cisco/300-410-v1.1.txt` | https://learningcontent.cisco.com/documents/300-410-ENARSI-v1.1.7-2025.pdf |

That PDF is the link on the Learning Network ENARSI page. Its link label is wrong on Cisco's side: "Download the CCNA exam topics PDF" (sic), but it points to the ENARSI file. PDF metadata: created 2026-02-24, 2 pages; footer "2025 Cisco Systems, Inc. This document is Cisco Public."

An older copy of the v1.1 topics still exists at https://learningcontent.cisco.com/documents/marketing/exam-topics/300-410-ENARSI-v1.1.pdf (created 2023-01-18, footer "2023 Cisco Systems, Inc. This document is Cisco Confidential."). It is **not** saved: it is superseded by the 2025 text (differences in §2). A third URL seen in search results, `.../marketing/exam-topics/300-410-ENARSI-v1.1-7-2025.pdf`, returned 403.

## 0. Versions (step 1)

**Current version: v1.1 (topics text revised in 2025–2026 without a version change). No new version is announced.** A candidate sits v1.1 on 2026-12-15, and still v1.1 in early 2027 unless Cisco announces a change (none found).

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Enterprise tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=1 | "CCNP Concentration Exam Updates … 300-410 ENARSI v1.1 / ENARSI v1.1 Release Notes / Exam Topics". No date and no later ENARSI entry (ENCOR shows "Updated March 19, 2026", ENAUTO "Updated February 3, 2026"; ENARSI shows no "Updated" line). Same content as the copy read for R-cisco-6 on 2026-12-08. |
| Release notes PDF (linked as "ENARSI v1.1 Release Notes", created 2026-03-18): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf | Title "CCNP Enterprise, Minor Update"; "Below is a summary of the changes for the CCNP Enterprise Core that will go live on March 19, 2026."; ENARSI section heading: "300-410 Implementing Cisco Enterprise Advanced Routing and Services v1.1" (the version number stays v1.1). |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/enarsi-exam-topics | "Prepare for the Implementing Cisco Enterprise Advanced Routing and Services (300-410 ENARSI) v1.1 exam with the official exam topics." |
| Exam topics PDF (above) | "Implementing Cisco Enterprise Advanced Routing and Services v1.1 (300-410)" |
| Earlier release notes (v1.0 → v1.1, created 2023-03-09): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_Release_Notes.pdf | "Implementing Cisco Enterprise Advanced Routing and Services / ENARSI / 300-410 / Updated to v1.1" and "Compared to v1.0, all 4 domains (Layer 3, VPN, Infrastructure Security, and Infrastructure Services) remain identical. The technologies that were added to EIGRP are VRF and global routing modes. VRF-Lite and unicast routing were added to BGP." No date in the document. |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/enarsi.html | No version number, no date. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-410 ENARSI / Implementing Cisco Enterprise Advanced Routing and Services / English, Japanese / CCNP Enterprise". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | Book grid, CCNP Enterprise: "CCNP Enterprise Advanced Routing ENARSI 300-410 Official Cert Guide, Second Edition" with no revision note. The page's news covers only CCNA ("The first testing date for the Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0 exam is February 3, 2027."). Nothing on a new ENARSI version. |

- **First test date of v1.1:** not stated on any Cisco page fetched (the 2023 release notes carry no date). The 2025 text changes (telemetry, IPFIX, NetFlow v5 removed, Catalyst Center) appear in the release notes whose only date is "March 19, 2026", stated for "the CCNP Enterprise Core"; the notes do not give a separate date for ENARSI. Treat 2026-03-19 as the probable effective date of the revised ENARSI text — an inference, not a Cisco statement.
- **Last date of v1.1:** not announced.
- **New version (v1.2 / v2.0):** not found. Where I looked: exam page, CCNP Enterprise certification page, exam list, Learning Network exam-topics page, Learning Network roadmaps (Enterprise tab), both CCNP Enterprise release notes, Cisco Press updates page, web searches restricted to cisco.com, blogs.cisco.com, learningnetwork.cisco.com, learningcontent.cisco.com and ciscopress.com ("300-410 ENARSI new version v1.2 OR v2.0 exam topics 2027", "CCNP Enterprise exam updates 2027 ENARSI"): no announcement. A search-engine summary claimed a Cisco document "names v1.2" for ENARSI; neither downloaded ENARSI PDF contains "v1.2" (checked), so that claim is false.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With no blueprint published as of 2026-12-15, an ENARSI change before about mid-March 2027 is unlikely (inference, not a Cisco statement).

## 1. Facts (v1.1)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/enarsi.html. Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html. Topics page: https://learningnetwork.cisco.com/s/enarsi-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Enterprise Advanced Routing and Services v1.1 (300-410 ENARSI) | PDF title: "Implementing Cisco Enterprise Advanced Routing and Services v1.1 (300-410)"; exam page heading "300-410 ENARSI / Implementing Cisco Enterprise Advanced Routing and Services" (same name on all pages) |
| Description (exam page) | "Implementing Cisco Enterprise Advanced Routing and Services (300-410 ENARSI) is a 90-minute exam that certifies a candidate's knowledge for implementation and troubleshooting of advanced routing technologies and services including Layer 3, Virtual Private Network (VPN) services, infrastructure security, infrastructure services, and infrastructure automation." | exam page |
| Description (PDF) | "Implementing Cisco Enterprise Advanced Routing and Services v1.1 (ENARSI 300-410) is a 90-minute exam associated with the CCNP Enterprise Certification. This exam certifies a candidate's knowledge for implementation and troubleshooting of advanced routing technologies and services including Layer 3, VPN services, infrastructure security, infrastructure services, and infrastructure automation. The course, Implementing Cisco Enterprise Advanced Routing and Services, helps candidates to prepare for this exam." | PDF |
| Duration | 90 minutes | exam page: "Duration 90 minutes"; certification page: "Duration: 90 minutes"; LN: "Duration: 90 minutes." |
| Languages | English, Japanese. **Not offered in French.** | exam page: "Languages English, Japanese"; certification page: "Languages: English, Japanese"; LN: "Languages: English, Japanese."; exam list: "English, Japanese" |
| Price | US$300 or Cisco Learning Credits | exam page: "Price $US300, or use Cisco Learning Credits"; certification page: "Cost: $US300, or use Cisco Learning Credits"; LN: "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page; LN: "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF) | — |
| First / last test date | not stated (see §0); last: not announced | — |
| What it earns | Cisco Certified Specialist – Enterprise Advanced Infrastructure Implementation; concentration exam of CCNP Enterprise (with the core exam 350-401 ENCOR) | exam page: "Passing this exam earns you the Cisco Certified Specialist - Enterprise Advanced Infrastructure Implementation, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Enterprise certification. Passing this exam also can be used towards your recertification goals." Exam page "Certifications" list: "Cisco Certified Network Professional (CCNP) Enterprise / Cisco Certified Specialist - Enterprise Advanced Infrastructure Implementation". Certification page: "To earn your certification, you’ll take a core exam and a concentration exam of your choice. You’ll also earn a Specialist certification for every exam you pass" and "Passing this exam earns you the Cisco Certified Specialist – Enterprise Advanced Infrastructure Implementation certification." LN: "Passing this exam earns you the Cisco Certified Specialist - Enterprise Advanced Infrastructure Implementation certification and fulfills the concentration exam requirement for the CCNP Enterprise certification." |
| Prerequisites | None | certification page (ENARSI block): "Prerequisites: None" |
| Validity | 3 years | certification page (ENARSI block): "Valid for: 3 years" |
| Recertification | counts | certification page: "This exam can be used toward recertification"; LN: "Recertification: This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`; Cisco Press: "Most Cisco certification exams are delivered in a proctored environment at a Pearson VUE Authorized Test Center." (The LN "Schedule your exam" button goes to `https://cp.certmetrics.com/cisco/en/login/`, Cisco's certification tracking login.) |

Domains (weights from the PDF, which match the LN page; 4 domains, 25 objectives x.y, 26 lettered sub-items, 4 roman sub-sub-items under 1.10.c, **45 leaf topics** = objectives without sub-items (19) + lettered sub-items (26), counted as in R-cisco-6):

| Domain | Weight | Objectives |
|---|---|---|
| 1.0 Layer 3 Technologies | 35% | 1.1–1.11 (EIGRP 1.9, OSPF 1.10, BGP 1.11) |
| 2.0 VPN Technologies | 20% | 2.1–2.3 (MPLS, MPLS L3 VPN, DMVPN) |
| 3.0 Infrastructure Security | 20% | 3.1–3.4 |
| 4.0 Infrastructure Services | 25% | 4.1–4.7 |

Notes on the v1.1 text:
- **"Infrastructure automation" is announced but has no domain or topic.** The PDF description, the exam page and the certification page all list "infrastructure automation", and the LN page lists "Infrastructure automation" among what "The exam covers"; but the PDF and the LN page show only four domains ("1.0 Layer 3 Technologies 35% / 2.0 VPN Technologies 20% / 3.0 Infrastructure Security 20% / 4.0 Infrastructure Services 25%", total 100%), and no objective is about automation (closest: 4.3 "telemetry", 4.5 IP SLA "tracking objects"). Write questions from the topics only.
- Verbs: most items are "Troubleshoot"; "Configure and verify" for 1.6 PBR, 1.7 VRF-Lite, 2.3 DMVPN; "Describe" for 1.8 BFD, 2.1 MPLS, 2.2 MPLS L3 VPN, 3.4 IPv6 First Hop security.
- Typos in Cisco's text, keep verbatim when quoting: 1.11.b "mulithop"; 1.11 "VRF-lite" (lower-case l, while 1.7 has "VRF-Lite"); 4.6 "Ipfix".
- 2.3 DMVPN is limited to "(single hub)"; 1.11.d excludes "multiple route reflectors, confederations, dynamic peer".

## 2. Differences between versions (step 4)

No new version is announced, so there is no current/new comparison. For context, the changes inside v1.1 between the 2023 text and the current 2025 text (diff of the two PDFs' `pdftotext -layout` output; the release notes https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf list 4.3 and 4.6, with "v5" in red and "telemetry" and "Ipfix" in green — colours read from the PDF: red (1,0,0), green (0,0.69,0.314). The notes only say "The tasks highlighted in red were removed"; green marks additions throughout that document, e.g. ENSDWI 4.4 "including AI-driven Predictive Path Recommendation"):

**Added (2025 text):**
- 4.3 "telemetry" added: "Troubleshoot network problems using logging (local, syslog, debugs, conditional debugs, timestamps, telemetry)".
- 4.6 "Ipfix" added: "Troubleshoot NetFlow (v9, flexible NetFlow, Ipfix)".

**Removed (2025 text):**
- 4.6 "v5" (2023: "Troubleshoot NetFlow (v5, v9, flexible NetFlow)").

**Reworded:**
- 4.7 2023: "Troubleshoot network problems using Cisco DNA Center assurance (connectivity, monitoring, device health, network health)" → 2025: "Troubleshoot network problems using Cisco Catalyst Center Assurance (formerly Cisco DNA Center) (connectivity, monitoring, device health, network health)". Release notes: "Cisco DNA Center was changed to Cisco Catalyst Center."
- 1.11 2023: "Troubleshoot BGP (Internal and External, unicast, and VRF-Lite)" → 2025: "Troubleshoot BGP (Internal and External; unicast and VRF-lite)" (punctuation only; not in the release notes).
- 1.10.c sub-items numbered "1.10.c.i … 1.10.c.iv" (2023) → "1.10.c (i) … 1.10.c (iv)" (2025); text unchanged.
- Footer "Cisco Confidential" (2023) → "Cisco Public" (2025). Weights unchanged.

Earlier history (v1.0 → v1.1, 2023 release notes): 1.9 "Troubleshoot EIGRP (classic and named mode)" → "(classic and named mode; VRF and global)"; 1.11 "Troubleshoot BGP (Internal and External)" → "(Internal and External; unicast and VRF-Lite)".

### Topics shared with 350-401 ENCOR v1.2 (`factory/sources/cisco/350-401-v1.2.txt`)

No ENARSI item is worded identically to an ENCOR item. The overlap is by technology, usually at a deeper level in ENARSI (ENCOR "Describe/Compare/Configure simple" vs ENARSI "Troubleshoot"):

| ENARSI v1.1 | ENCOR v1.2 |
|---|---|
| 1.6 Configure and verify policy-based routing | 3.2.d Describe policy-based routing |
| 1.7 Configure and verify VRF-Lite; 1.9 EIGRP "VRF and global"; 1.11 BGP "VRF-lite" | 2.2.a VRF |
| 1.9 Troubleshoot EIGRP (1.9.c loop-free path selections, 1.9.e load balancing, 1.9.f metrics) | 3.2.a Compare routing concepts of EIGRP and OSPF (… load balancing, path selection, path operations, metrics, and area types) |
| 1.10 Troubleshoot OSPF (v2/v3) (1.10.b neighbor relationship, 1.10.c network types, area types); 1.5 summarization | 3.2.b Configure simple OSPFv2/v3 environments, including multiple normal areas, summarization, and filtering (neighbor adjacency, point-to-point, and broadcast network types, and passive-interface); 3.2.a area types |
| 1.11 Troubleshoot BGP (1.11.b neighbor relationship, 1.11.c path preference) | 3.2.c Configure and verify eBGP between directly connected neighbors (best path selection algorithm and neighbor relationships) |
| 2.3 DMVPN: 2.3.a GRE/mGRE, 2.3.c IPsec | 2.2.b GRE and IPsec tunneling |
| 3.1 Troubleshoot device security using IOS AAA (TACACS+, RADIUS, local database); 4.1.a Console and VTY | 5.1 Configure and verify device access control: 5.1.a Lines and local user authentication, 5.1.b Authentication and authorization using AAA |
| 3.2.a IPv4 access control lists (standard, extended, time-based) | 5.2.a ACLs |
| 3.3 Troubleshoot control plane policing (CoPP) | 5.2.b CoPP |
| 4.2 Troubleshoot SNMP; 4.3 logging (syslog, debugs, conditional debugs) | 4.1 Diagnose network problems using such as debugs, conditional debugs, traceroute, ping, SNMP, and syslog |
| 4.5 Troubleshoot network performance issues using IP SLA | 4.4 Configure and verify IPSLA |
| 4.6 Troubleshoot NetFlow (v9, flexible NetFlow, Ipfix) | 4.2 Configure and verify Flexible NetFlow |
| 4.7 Cisco Catalyst Center Assurance | 4.5 Describe how Cisco Catalyst Center (formerly Cisco DNA Center) is used to apply network configuration, monitoring, and management … |

ENARSI-only (no ENCOR counterpart): 1.1 administrative distance, 1.2 route maps, 1.3 loop prevention, 1.4 redistribution, 1.8 BFD, 2.1–2.2 MPLS / MPLS L3 VPN, 2.3 DMVPN/NHRP, 3.2.b IPv6 traffic filter, 3.2.c uRPF, 3.4 IPv6 First Hop security, 4.1.b–c device management protocols (Telnet, HTTP(S), SSH, SCP, (T)FTP), 4.4 DHCP (IPv4/IPv6).

## 3. Names checked (step 5)

The v1.1 topics name only one current Cisco product:

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "Cisco Catalyst Center Assurance (formerly Cisco DNA Center)" (4.7) | Cisco Catalyst Center; feature "Catalyst Center Assurance" | https://www.cisco.com/site/us/en/products/networking/catalyst-center/index.html (title "Cisco Catalyst Center - Cisco"; "Now available: Cisco Catalyst Center 3.2.3 release"; FAQ "What is Catalyst Center Assurance?" — "Catalyst Center Assurance combines Cisco telemetry, personalized baselines, and topology context to correlate issues, isolate likely causes, and recommend remediation."). Rename also in the release notes: "Cisco DNA Center was changed to Cisco Catalyst Center." |
| "IOS AAA", "IOS DHCP server" (3.1, 4.4) | software name, not a product rename; no page fetched | — |
| Catalyst SD-WAN, ISE, Secure Firewall / Firewall Threat Defense, Secure Firewall Management Center, Secure Endpoint, Secure Email, Secure Web Appliance, Umbrella / Secure Access, Duo, Secure Network Analytics / Secure Cloud Analytics, Talos, Meraki, ThousandEyes | **not named** anywhere in the v1.1 topics; no page fetched (fetch budget). RADIUS/TACACS+ appear only as protocols (3.1). | — |

Other names in the topics are protocols and IOS XE features (EIGRP, OSPF, BGP, BFD, MPLS/LDP, DMVPN/NHRP, uRPF, CoPP, RA guard, SNMP, IP SLA, NetFlow/IPFIX), not product names.

## Remaining doubts

- First test date of v1.1 and the effective date of the 2025 text are not on any Cisco page fetched (2026-03-19 is inferred from the release notes, which state it for the Core).
- "Infrastructure automation" is in every description but in no domain (see §1); if Cisco adds an automation domain, it would come with a new blueprint and notice.
- The LN download link label says "CCNA" for the ENARSI PDF (Cisco page error); the file itself is ENARSI v1.1.
