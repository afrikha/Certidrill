# R-cisco-16 — Official facts and exam topics for 300-420 ENSLD (CCNP Enterprise concentration exam)

Research date: 2026-12-22. All pages and PDFs below were read on that date, except where a row says otherwise. Quotes are verbatim.
Method: Learning Network pages (`learningnetwork.cisco.com/s/...`) and the `www.cisco.com` learning pages were rendered with headless Chromium (Playwright), as in R-cisco-8; the five domains of the topics page were expanded to read their topics. Documentation pages were read with plain `curl`. Rule 7 of `factory/BRIEF-CISCO.md` still applies: Learning Network pages are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-420 ENSLD v1.1 (text revised in 2025) | `factory/sources/cisco/300-420-v1.1.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-420-ENSLD-v1.1-7-2025.pdf |

It is the link labelled "Download the ENSLD exam topics PDF" on the Learning Network page. PDF metadata: created 2025-08-06 (Acrobat PDFMaker for Word), 3 pages; footer "2025 Cisco Systems, Inc. This document is Cisco Public.".

**Trap: two different PDFs are both called "v1.1".** The first v1.1 file is still online: https://learningcontent.cisco.com/documents/marketing/exam-topics/300-420-ENSLD-v1.1.pdf (created 2023-01-18, footer 2023). Do not use it (differences in §2). It was downloaded for comparison only, like the old v1.0 PDF (https://www.cisco.com/c/dam/en_us/training-events/le31/le46/cln/marketing/exam-topics/300-420-ENSLD.pdf, created 2019-06-07). Neither is saved under `factory/sources/`. The URL pattern for `300-420-ENSLD-v1.2.pdf` and `…-v2.0.pdf` returns HTTP 403, as it does for files that do not exist.

## Certidrill code: `ensld`

The acronym and the title are unchanged: "300-420 ENSLD / Designing Cisco Enterprise Networks" (exam page, exam list, certification page, PDF).

## 0. Versions (step 1)

**Current version: v1.1 (2025 text). No newer version and no retirement is announced.** A candidate sits v1.1 on 2026-12-22, and still v1.1 in early 2027.

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Enterprise tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=1 | Table "Enterprise exam updates", "CCNP Concentration Exam Updates": "300-420 ENSLD v1.1 / ENSLD v1.1 Release Notes / Exam Topics". No "Updated" date for ENSLD (ENCOR shows "Updated March 19, 2026", ENAUTO "Updated February 3, 2026"), no later ENSLD entry, no last date. Rendered text identical to the copy of 2026-12-15 (R-cisco-12). |
| Release notes PDF (linked as "ENSLD v1.1 Release Notes", created 2026-03-18): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf | "CCNP Enterprise, Minor Update"; "Below is a summary of the changes for the CCNP Enterprise Core that will go live on March 19, 2026."; heading "300-420 Designing Cisco Enterprise Networks v1.1" followed by 1.5, 2.1 and 4.5, added words in green (§2). The version number stays v1.1. |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/ensld-exam-topics | "Prepare for the Designing Cisco Enterprise Networks (300-420 ENSLD) v1.1 exam with the official exam topics." |
| Learning Network CCNP Enterprise page: https://learningnetwork.cisco.com/s/ccnp-enterprise | "300-420 ENSLD: Designing Cisco Enterprise Networks"; "Designing Cisco Enterprise Networks v1.1 (ENSLD 300-420) is a 90-minute exam associated with the CCNP Enterprise Certification." |
| Exam topics PDF (above) | "Designing Cisco Enterprise Networks v1.1 (300-420)" |
| Earlier release notes (v1.0 → v1.1, created 2023-03-09): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_Release_Notes.pdf (R-cisco-6 copy) | "Designing Cisco Enterprise Networks / ENSLD / 300-420 / Updated to v1.1". No date in the document. |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ensld.html | Heading "300-420 ENSLD / Designing Cisco Enterprise Networks". No version, no date, no retirement notice. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Enterprise / 300-420 ENSLD / Designing Cisco Enterprise Networks / English, Japanese". No version, no new exam. |
| CCNP Enterprise certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html | "Concentration: 300-420 ENSLD"; "300-420 ENSLD: Designing Cisco Enterprise Networks". No version. |
| Career path PDF (modified 2026-10-20): https://www.cisco.com/c/dam/en_us/training-events/certifications/career-path.pdf | Lists "300-420 ENSLD" under CCNP Enterprise with no note. |
| Training overview PDF (created 2025-04-17): https://www.cisco.com/c/dam/en_us/training-events/training/courses/ensld.pdf | "This training also helps you prepare for the 300-420 ENSLD v1.1 exam." |
| Cisco Press updates page: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | "CCNP Enterprise Design ENSLD 300-420 Official Cert Guide, Second Edition", no status note. That book (https://www.ciscopress.com/store/ccnp-enterprise-design-ensld-300-420-official-cert-9780138247263) was "Published Jan 16, 2024", so before the 2025 text. |
| Cisco learning blog (blogs.cisco.com/learning) | Nothing on ENSLD found (web search restricted to blogs.cisco.com). |

- **First test date of v1.1:** not stated for ENSLD on any Cisco page fetched. Learning Network community answers (members, not Cisco notices) give **September 20, 2023** for the sibling exams of the same release: "The new version is v1.1 and the first date to test will be September 20th, 2023" (ENCOR, https://learningnetwork.cisco.com/s/question/0D56e0000CuhXtZCQU/ccnp-encore-release-and-book-publishing-timeline) and ENSDWI v1.1 "last date to test is September 19th, 2023" / v1.2 "first date to test is September 20th, 2023" (https://learningnetwork.cisco.com/s/question/0D56e0000DBmtNyCQJ/anyone-looking-to-pursue-nsdwi-300415-exam). For ENSLD it is an inference.
- **Effective date of the 2025 text of v1.1:** not stated. 2026-03-19 is probable (the release notes give that date for "the CCNP Enterprise Core" and list the ENSLD changes in the same document). Inference, same situation as ENARSI and ENSDWI.
- **Last date of v1.1:** not announced.
- **New version (v1.2 / v2.0):** not found. Where I looked: every page of the table, the PDF URL pattern, and web searches restricted to cisco.com, ciscopress.com and blogs.cisco.com.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf, created 2026-07-09) gives, as "an example of a typical yearly cycle", "Enterprise & Automation / Q2: Job task review/analysis / Q3: New blueprints published / Q4: Updated exam go live". With nothing published on 2026-12-22, a change before about 2027-03-22 would contradict the notice rule; on the yearly cycle it would come in Q4 2027. Inference, not a Cisco statement.

## 1. Facts (v1.1)

Exam page, certification page and Learning Network (LN) topics page: links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing Cisco Enterprise Networks v1.1 (300-420 ENSLD) | PDF title; same name on every page |
| Description (PDF) | "Designing Cisco Enterprise Networks v1.1 (ENSLD 300-420) is a 90-minute exam associated with the CCNP Enterprise Certification. This exam certifies a candidate's knowledge of enterprise design including advanced addressing and routing solutions, advanced enterprise campus networks, WAN, security services, network services, and SDA. The course, Designing Cisco Enterprise Networks, helps candidates to prepare for this exam." | PDF |
| Description (exam page) | "Designing Cisco Enterprise Networks (300-420 ENSLD) is a 90-minute exam that certifies a candidate's knowledge of enterprise design, including advanced addressing and routing solutions, advanced enterprise campus networks, Wide-Area Network (WAN), security services, network services, and Software-Defined Access (SDA)." | exam page |
| Duration | 90 minutes | exam page "Duration 90 minutes"; certification page "Duration: 90 minutes"; LN "Duration: 90 minutes." |
| Languages | English, Japanese. **Not offered in French.** | exam page "Languages English, Japanese"; certification page, LN page and exam list: same |
| Price | US$300 or Cisco Learning Credits | exam page "Price $US300, or use Cisco Learning Credits"; certification page "Cost: $US300, or use Cisco Learning Credits"; LN "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | pass/fail | certification page "Grading is pass/fail and results are available online within 48 hours" |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, both release notes) | — |
| Domains / weights | 1.0 Advanced Addressing and Routing Solutions 25%; 2.0 Advanced Enterprise Campus Networks 25%; 3.0 WAN for Enterprise Networks 20%; 4.0 Network Services 20%; 5.0 Automation and Artificial Intelligence 10% | PDF; the LN page shows the same domains, weights and topics |
| Topics | **27 topics x.y and 49 lettered sub-topics** (table below) | PDF (my count) |
| First / last test date | first: 2023-09-20 (inference, §0); 2025 text probably from 2026-03-19 (inference); last: not announced | §0 |
| What it earns | Cisco Certified Specialist – Enterprise Design; concentration exam of CCNP Enterprise (with the core exam 350-401 ENCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist - Enterprise Design, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Enterprise certification. Passing this exam also can be used towards your recertification goals."; certification page "Passing this exam earns you the Cisco Certified Specialist - Enterprise Design certification." |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`. (The LN "Schedule your exam" button goes to `https://cp.certmetrics.com/cisco/en/login/`, Cisco's certification tracking login.) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Advanced Addressing and Routing Solutions | 25% | 1.1–1.6 (6) | 1.5.a–e, 1.6.a–c (8) |
| 2.0 Advanced Enterprise Campus Networks | 25% | 2.1–2.5 (5) | 2.1.a–d, 2.2.a–e, 2.3.a–g (16) |
| 3.0 WAN for Enterprise Networks | 20% | 3.1–3.5 (5) | 3.1.a–f, 3.2.a–f, 3.3.a–d (16) |
| 4.0 Network Services | 20% | 4.1–4.5 (5) | 4.2.a–d, 4.3.a–c (7) |
| 5.0 Automation and Artificial Intelligence | 10% | 5.1–5.6 (6) | 5.3: two (2) |

Notes on the text (keep verbatim in topic quotes):
- **Lettering error in the PDF:** the two sub-topics of 5.3 are printed "5.4.a Periodic publication" and "5.4.b On-change publication". The LN page prints them "5.3.a" and "5.3.b": use 5.3.a and 5.3.b.
- 2.5 reads "control plan design" (sic, control plane) in the PDF and on LN; 5.4 "GRPC and GNMI" (gRPC, gNMI); 5.6 "Saas" (SaaS).
- Domain 5 is named "Automation and **Artificial Intelligence**" but no topic mentions AI. Do not invent an AI objective.
- "Security services" is in every description but there is no security domain; security appears in 1.2–1.5 ("secure" routing designs), 2.2.e, 2.4, 3.2, 3.4, 3.5 and 4.3.
- 5.5 and 5.6 (cloud connectivity, cloud service models) sit in the automation domain, not in WAN.
- Verbs: "Create" (1.1–1.5), "Determine" (1.6), "Design" (2.1–2.3, 3.2, 3.3, 4.2, 4.3, 4.5) and "Select" (4.1) for the design tasks; "Describe" for SD-Access, WAN options, SD-WAN, multicast concepts, telemetry, gRPC/gNMI and cloud; "Differentiate" for 5.1 and 5.2. Stems on the design tasks should ask for a design choice from requirements, not for CLI syntax.

## 2. Differences between versions (step 4)

No new version is announced, so there is no current/new comparison. What matters is the difference between the two "v1.1" texts, because books and older material follow the first one.

**2.1 First v1.1 text (2023) → current v1.1 text (2025).** My diff of the two PDFs; same 27 topics, 49 sub-topics and weights. "RN" = also in Cisco's 2026 release notes.

| Item | 2023 | 2025 (current) | |
|---|---|---|---|
| 1.5.d | "Route reflectors" | "Route reflectors & confederations" | RN |
| 2.1 | "Design campus networks for high availability (FHRP)" | "Design campus networks for high availability" (2.1.a stays "First Hop Redundancy Protocols") | not in RN |
| 2.1.c | "Graceful restart" | "Graceful restart, NSF, NSR" | RN |
| 4.5 | "(SSM, PIM bidirectional, MSDP)" | "(SSM, PIM bidirectional, MSDP, service-reflection)" | RN |
| 5.0 | "Automation" | "Automation and Artificial Intelligence" | not in RN |

Added subjects: BGP confederations, NSF and NSR, multicast service reflection. Removed: none.

**2.2 v1.0 → v1.1 (context).** 2023 release notes, checked against the v1.0 PDF:
- Added: 2.2.e Layer 2 security techniques; 5.4 Describe GRPC and GNMI; 5.5 cloud connectivity options; 5.6 cloud-based services model.
- Removed: v1.0 5.1 "Choose the correct YANG data model set based on requirements"; v1.0 5.5 "Compare dial-in and dial-out approaches to model-driven telemetry" (so no question whose point is dial-in against dial-out).
- Reworded: 3.1 "Compare WAN connectivity options" → "Describe WAN connectivity options for on-premises, hybrid, and cloud solutions"; 3.2 and 3.3 gained "for on-premises, hybrid, and cloud solutions"; 4.1 lost "appropriate". v1.0 5.2–5.4 became 5.1–5.3.

**2.3 Topics shared with 350-401 ENCOR v1.2** (`factory/sources/cisco/350-401-v1.2.txt`). No topic has the same wording. Subject overlaps (my reading; ENCOR explains or configures, ENSLD designs):

| ENSLD v1.1 | ENCOR v1.2 |
|---|---|
| 1.3 EIGRP designs; 1.4 OSPF designs | 3.2.a Compare routing concepts of EIGRP and OSPF; 3.2.b Configure simple OSPFv2/v3 environments |
| 1.5 BGP designs (1.5.c Attributes for path preference) | 3.2.c eBGP between directly connected neighbors (best path selection algorithm…) |
| 2.1 high availability (2.1.a FHRP, 2.1.c NSF) | 1.1.b High availability techniques such as redundancy, FHRP, and SSO; 3.3.c HSRP, VRRP |
| 2.2 campus Layer 2 (STP scalability, fast convergence, STP security) | 1.1.a 2-tier, 3-tier, fabric, and cloud; 3.1.b EtherChannels; 3.1.c RSTP, MST, root guard, BPDU guard |
| 2.3.b, 2.3.c–d, 2.3.e | 3.2.a load balancing; 3.2.b summarization and filtering; 2.2.a VRF |
| 2.4, 2.5 SD-Access architecture and design considerations | 1.3 working principles of the Cisco SD-Access solution (1.3.a, 1.3.b); 2.3 LISP, VXLAN; 5.4.d TrustSec |
| 3.2.d IPsec; 3.2.e GRE | 2.2.b GRE and IPsec tunneling |
| 3.4, 3.5 SD-WAN architecture and design considerations | 1.2 working principles of the Cisco Catalyst SD-WAN solution (1.2.a, 1.2.b) |
| 4.1, 4.2 QoS strategies and policies | 1.4 Interpret QoS configurations |
| 4.4, 4.5 multicast concepts and services | 3.3.d multicast protocols, such as RPF check, PIM SM, IGMP v2/v3, SSM, bidir, and MSDP |
| 5.1 YANG models; 5.2 NETCONF and RESTCONF | 6.3 data modeling language, such as YANG; 4.6 NETCONF and RESTCONF |
| 5.6 cloud services model | 1.1.a (cloud) only loosely |

Not in ENCOR v1.2: 1.1 addressing plans, 1.2 IS-IS, 1.6 IPv6 migration, 2.1.d BFD, 2.2.d PoE and WoL, 3.1 WAN options, 3.2.a DMVPN, 3.2.f GET VPN, 3.3 WAN high availability, 4.3 management network design, service reflection, 5.3 telemetry, 5.4 gRPC/gNMI, 5.5 cloud connectivity.

## 3. Names checked (step 5)

Below, `…/td/docs/` stands for `https://www.cisco.com/c/en/us/td/docs/`. All pages fetched 2026-12-22 unless noted.

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "SD-Access" (2.4, 2.5), "SDA" (description) | Cisco SD-Access (Software-Defined Access) | https://www.cisco.com/site/us/en/solutions/networking/sdaccess/index.html ("With Cisco SD-Access, you can manage and secure Internet of Things (IoT) devices and user network access through zero-trust workplace capabilities."; components include "Cisco Catalyst Center") |
| "automation" in 2.4 (management plane) | Cisco Catalyst Center (formerly Cisco DNA Center) | https://www.cisco.com/site/us/en/products/networking/catalyst-center/index.html ("Now available: Cisco Catalyst Center 3.2.3 release"); support page https://www.cisco.com/c/en/us/support/cloud-systems-management/dna-center/series.html lists 3.2.4 and 3.3.1 data sheets. Rename: 2026 release notes "Cisco DNA Center was changed to Cisco Catalyst Center." |
| SD-Access control plane, border, transit, wireless (2.5) | LISP control plane, now in two forms: **LISP Pub/Sub (recommended)** and LISP/BGP (the original, 2017) | `…/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html` ("Updated:July 30, 2026"; "Feature scope: Cisco Catalyst™ Center Release 2.3.7.10 and the SD-Access LISP Publisher/Subscriber (Pub/Sub) control plane architecture."): "LISP Pub/Sub is recommended for all new SD-Access implementations."; "Multicast routing over LISP Pub/Sub SD-Access transit is supported, and multicast routing over LISP/BGP SD-Access transit is not supported." |
| "over the top and fabric for wireless" (2.5) | Over-the-top (OTT) centralized wireless; fabric-enabled wireless; SD-Access Embedded Wireless Controller | same guide: "Wireless client traffic is carried “over the top” of the fabric as regular IP traffic."; "All Catalyst 9000 switches support the SD-Access embedded wireless functionality with the exception of the Catalyst 9200, 9200L, 9500X, and 9600 Series Switches." |
| "Cisco SD-WAN" (3.4, 3.5), "SD-WAN customer edge" (3.1.f) | **Cisco Catalyst SD-WAN.** The 2026 release notes say "Across all exams … Cisco SD-WAN was changed to Cisco Catalyst SD-WAN", but the ENSLD PDF and LN page still print "Cisco SD-WAN": keep it in topic quotes, write "Cisco Catalyst SD-WAN" elsewhere. | https://www.cisco.com/site/us/en/solutions/networking/sdwan/catalyst/index.html (title "Cisco Catalyst SD-WAN (Software-Defined WAN) - Cisco"); `…/td/docs/routers/sdwan/release/notes/26-x/sdwan-release-26-1-x.html` ("the Cisco SD-WAN solution has been rebranded as Cisco Catalyst SD-WAN") |
| "orchestration plane" (3.4) | SD-WAN Validator (formerly vBond) | same 26.1.x note: "Cisco vBond to Cisco Catalyst SD-WAN Validator". The design guide `…/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html` ("Updated:August 21, 2024") still has an "Orchestration Plane" section and uses Validator, Controller and Manager. |
| "management plane" (3.4) | SD-WAN Manager (formerly vManage) | same note: "vManage to Cisco Catalyst SD-WAN Manager" |
| "control plane" (3.4) | SD-WAN Controller (formerly vSmart) | same note: "Cisco vSmart to Cisco Catalyst SD-WAN Controller"; the three together are "Cisco Catalyst SD-WAN Control Components" |
| "data plane" (3.4), WAN Edge | Cisco 8000 Series Secure Routers (8100–8500), Catalyst 8000 Edge Platforms, ISR 1000… | https://www.cisco.com/site/us/en/products/networking/sdwan-routers/index.html; `…/td/docs/routers/sdwan/release/compatibility/sdwan-device-compatibility.html` ("Updated:October 5, 2026"). vEdge end of life: see R-cisco-12 §3. |
| "cloud on ramp" (5.5) | Cloud OnRamp (Cisco Catalyst SD-WAN) | `…/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide.html` ("Cisco Catalyst SD-WAN Cloud OnRamp Configuration Guide, Release 26.x and Later - Cisco") |
| "Platform abstraction techniques" (2.1.b), "Loop-free technologies" (2.2.c) | Cisco StackWise Virtual on Catalyst 9000 (VSS was the Catalyst 6500/4500 predecessor: history only; not checked on a page). The topics name no technology. | `…/td/docs/switches/lan/catalyst9500/software/release/26-x/configuration_guide/ha/b_26x_ha_9500_cg/configuring_cisco_stackwise_virtual.html`; white paper https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9000/nb-06-cat-9k-stack-wp-cte-en.html ("Updated:June 4, 2020"): "allows the clustering of two physical switches together into a single logical entity" |
| Campus switches (not named in topics) | Cisco Catalyst 9200, 9200CX, 9300, 9400, 9500, 9600 Series; **new: Cisco C9350, C9550 and C9610 Series Smart Switches** (without "Catalyst") | https://www.cisco.com/site/us/en/products/networking/switches/index.html |
| "PoE and WoL" (2.2.d) | Power over Ethernet; Wake on LAN | `…/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/int_hw/b_26x_int_and_hw_9300_cg/configuring_poe.html`; `…/td/docs/ios-xml/ios/sec_usr_8021x/configuration/xe-3e/sec-usr-8021x-xe-3e-book/sec-ieee-wake-lan-supp.html` ("IEEE 802.1X Wake on LAN Support", old release 3E; no IOS XE 26.x page on WoL found) |
| "Graceful restart, NSF, NSR" (2.1.c) | nonstop forwarding (NSF) with stateful switchover (SSO); nonstop routing | `…/catalyst9500/software/release/26-x/configuration_guide/ha/b_26x_ha_9500_cg/configuring_nsf_with_sso.html`; "Configuring OSPF NSR" in the 26.x IP Routing guide (seen in its table of contents) |
| IPv6 migration (1.6) | dual stack, tunnels, stateful NAT64 with DNS64 | `…/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html`; `…/td/docs/cloud-systems-management/network-automation-and-management/dna-center/Cisco-Validated-Solution-Profiles/b_cisco_validated_solution_ipv6.html` ("Updated:June 26, 2025"). The old "Deploying IPv6 in Campus Networks" (`…/solutions/Enterprise/Campus/CampIPv6.html`), built around ISATAP, **now redirects to the support home page**: do not cite it. |
| DMVPN, GET VPN (3.2.a, 3.2.f) | Dynamic Multipoint VPN; Cisco Group Encrypted Transport VPN (GETVPN), with G-IKEv2 as the newer key-management protocol next to GDOI | `…/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html`, `…/m_sec-get-vpn.html`, `…/m_sec-get-vpn-gikev2.html` |
| "service-reflection" (4.5) | Cisco multicast service reflection (routers, Vif interface) | `…/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_service_reflect-0.html`. The table of contents of the Catalyst 9500 26.x multicast guide has no such chapter: present it as a router feature. |
| SSM, PIM bidirectional, MSDP (4.5) | unchanged terms | 26.x Catalyst 9500 multicast guide (§4) |
| "model-driven telemetry", "GRPC and GNMI" (5.3, 5.4) | model-driven telemetry; gRPC; gNMI | `…/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/model-driven-telemetry.html` and `…/gnmi.html`; 17.18.x edition: "gNMI, gRPC, and NETCONF are the supported transport protocols." |
| "direct connect" (5.5) | generic term; AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect | provider pages, §4 |
| "Metro Ethernet" (3.1.c) | term unchanged. `www.mef.net` (the industry forum's old site) now redirects to `www.mplify.net` ("Mplify Alliance") | https://www.mplify.net/service-standards/overlay-services/ |

Software: the current documentation train is **Cisco IOS XE 26.x.x** (list: https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xe-26/products-installation-and-configuration-guides-list.html); 17.x guides remain online. The Catalyst 9300 and 9500 end-of-life listings carry notices for IOS XE 17.15.x and 17.17.x. The topics name no release: avoid release-specific facts.

**Retired or renamed since the topics were written (2023, revised 2025):**
- Cisco SD-WAN → Cisco Catalyst SD-WAN, and vBond / vSmart / vManage → Validator / Controller / Manager.
- ISR 4000: end-of-sale notices for "ISR4200, ISR4300 and select ISR4400 Series Platform" (06/Nov/2024) and "ISR4461 Series Platform" (09/May/2025), https://www.cisco.com/c/en/us/products/routers/4000-series-integrated-services-routers-isr/eos-eol-notice-listing.html. Prefer the Cisco 8000 Series Secure Routers or Catalyst 8000 in new examples (rule 3 of the brief still names ISR 4000).
- Catalyst C9500-16X: end of sale "April 30, 2026" (https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/c9500-16x-switch-nm-c9500-nm-8x-nm-2q-eol.html); C9500-12Q, 24Q and 40X: notice of 08/Nov/2024. Catalyst 9400 Supervisor 1: last order "April 30, 2025". The 9400 and 9500 families are still listed on the switches product page.
- No technology named in the topics is retired.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-22 with `curl -L`, and with headless Chromium for developer.cisco.com, openconfig.net and mplify.net. "Accepted" = host listed in `docsHosts` of the cisco entry of `lib/vendors.ts` (and, for a shared host, the path is in its `docsPaths`); the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | everything: design guides, configuration guides, tech notes, white papers | https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html; list by topic below | yes |
| `developer.cisco.com` | Catalyst Center and SD-WAN Manager APIs (5.x, optional) | https://developer.cisco.com/docs/catalyst-center/ ("Introduction - Cisco Catalyst Center API 3.1.6 - Cisco DevNet"); https://developer.cisco.com/docs/sdwan/ ("Introduction - Cisco Catalyst SD-WAN Manager API, Release 26.2 - Cisco DevNet"). `…/docs/ios-xe/` redirects to the guides list on www.cisco.com. | yes |
| `www.rfc-editor.org`, `datatracker.ietf.org` | addressing, routing, QoS, IPv6, multicast, NETCONF/RESTCONF, YANG-Push (5.3) | https://www.rfc-editor.org/info/rfc4594/ ("Configuration Guidelines for DiffServ Service Classes"); https://datatracker.ietf.org/doc/html/rfc8641 ("Subscription to YANG Notifications for Datastore Updates", periodic and on-change) | yes |
| `www.openconfig.net` | OpenConfig models, gNMI (5.1, 5.4) | https://www.openconfig.net/ ("OpenConfig"); `…/docs/gnmi/` is 404 | yes |
| `github.com` | YANG models and gNMI specification (5.1, 5.4) | **not verified**: the proxy of this session refuses GitHub repositories that are not attached to it (HTTP 403 for `YangModels/yang` and `openconfig/reference`). Not worked around. | yes for `/yangmodels/yang`, `/openconfig/public`, `/openconfig/reference` |
| `standards.ieee.org` | 802.3 (PoE), 802.1 | https://standards.ieee.org/ieee/802.3/10422/ ("IEEE SA - IEEE 802.3-2022") | yes |
| `csrc.nist.gov` | SaaS / PaaS / IaaS and deployment models (5.6) | https://csrc.nist.gov/pubs/sp/800/145/final ("SP 800-145, The NIST Definition of Cloud Computing") | yes |
| `docs.aws.amazon.com` | AWS Direct Connect (5.5) | https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html ("What is Direct Connect? - AWS Direct Connect") | host yes, **path `/directconnect/` no** |
| `learn.microsoft.com` | Azure ExpressRoute (5.5) | https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction | host yes, **path `/en-us/azure/expressroute/` no** |
| `docs.cloud.google.com` | Google Cloud Interconnect (5.5) | https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview ("Cloud Interconnect overview") | **no** |
| `www.mplify.net` | Carrier/Metro Ethernet services (3.1.c) | https://www.mplify.net/service-standards/overlay-services/ ("Overlay Services - Mplify Alliance") | **no** |

Main pages on `www.cisco.com` by topic (all answered 200). `C9500` = `…/td/docs/switches/lan/catalyst9500/software/release/26-x/configuration_guide/`; `R17` = `…/td/docs/routers/ios/config/17-x/`; `TN` = `https://www.cisco.com/c/en/us/support/docs/`.

| Topics | Page |
|---|---|
| 1.2, 1.3, 1.4, 1.5 | `C9500rtng/b_26x_rtng_9500_cg/configuring_is_is_routing.html`, `…/configuring_eigrp.html`, `…/configuring_ospf.html`, `…/configuring_bgp.html` |
| 1.3 | `TN` + `ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html` ("Updated:August 31, 2023") |
| 1.5 | `TN` + `ip/border-gateway-protocol-bgp/26634-bgp-toc.html` (case studies, "Updated:June 8, 2023"), `…/13753-25.html` (best path, "Updated:April 28, 2026"), `…/13762-40.html` (load sharing, "Updated:July 28, 2026") |
| 1.6 | NAT64 and IPv6 integration guide (§3); `C9500mpls/b_26x_mpls_9500_cg.html` (contents list 6PE and 6VPE) |
| 2.1 | StackWise Virtual and NSF chapters (§3); `C9500rtng/b_26x_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html`; `TN` + `ip/hot-standby-router-protocol-hsrp/10583-62.html` ("Updated:October 1, 2026") |
| 2.2 | `C9500lyr2/b_26x_lyr2_9500_cg/configuring_optional_spanning_tree_features.html`; `TN` + `lan-switching/spanning-tree-protocol/10556-16.html` ("Updated:September 9, 2026"); `…/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/sec/b_26x_sec_9300_cg.html` (Layer 2 security) |
| 2.1–2.3 | `…/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html` ("Updated:May 4, 2020"); `…/td/docs/solutions/Enterprise/Campus/campover.html` ("Updated:April 15, 2008"): good on design principles, old on products |
| 2.4, 2.5 | `…/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html` |
| 3.1, 3.2.b–c | `C9500mpls/b_26x_mpls_9500_cg/configuring_mpls_layer_3_vpn.html`; same guide for VPLS; `C9500vxlan/26x-bgp-evpn-vxlan-9500-cg.html` |
| 3.2.a, 3.2.f | DMVPN and GETVPN chapters (§3) |
| 3.4, 3.5 | `…/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html`; 26.x SD-WAN guides (R-cisco-12 §4) |
| 4.1, 4.2 | `R17qos/b-quality-of-service/m_qos-mqc-0.html`; `C9500qos/b_26x_qos_9500_cg/configuring_qos.html`. The old "Enterprise QoS SRND 4.0" page (`…/WAN_and_MAN/QoS_SRND_40/QoSIntro_40.html`) now redirects to a product page. |
| 4.4, 4.5 | `C9500ip_mcast_rtng/b_26x_ip_mcast_rtng_9500_cg/configuring_pim.html` (includes bidirectional PIM), `…/configuring_ssm.html`, `…/configuring___msdp.html`; service reflection (§3); `…/td/docs/ios/solutions_docs/ip_multicast/White_papers/rps.html` (rendezvous points, 2002) |
| 5.1–5.4 | `…/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg.html` (chapters NETCONF, RESTCONF, Model-Driven Telemetry, gNMI) |
| 5.5 | Cloud OnRamp guide (§3); provider pages above |

The topic-to-page mapping is mine, from titles and tables of contents; the chapters were not read in full. No page was found for 3.1.d DWDM, 3.1.e 4G/5G, 3.3 and 4.3 (I did not search for them).

Hosts the orchestrator may want to add for this exam (5.5 is the only topic that would really use them): paths `/directconnect/` on `docs.aws.amazon.com` and `/en-us/azure/expressroute/` on `learn.microsoft.com`; host `docs.cloud.google.com`. Optional: `www.mplify.net`. Without them, the Cloud OnRamp guide on www.cisco.com covers the Cisco side. The code `ensld` is not yet in the cisco `catalogOrder` of `lib/vendors.ts`.

## Remaining doubts

- No Cisco page fetched gives a test date for ENSLD v1.1. 2023-09-20 (first v1.1 text) comes from community answers about sibling exams; 2026-03-19 (2025 text) from a release note that states it for the Core only.
- The version number did not change with the 2025 text, so "v1.1" on a book or course does not say which text it follows. The Official Cert Guide, 2nd edition (January 2024), predates the 2025 text.
- The release notes say product names changed "across all exams", but the ENSLD topics still say "Cisco SD-WAN" (3.4, 3.5).
- The SD-Access design guide is written for Catalyst Center 2.3.7.10 while 3.x releases are current; interface details may differ.
- GitHub pages could not be checked from this session (see §4).
- Question formats come from generic wording on the LN page; the number of questions and the passing score are not published.
- Next ENSLD version: none announced on 2026-12-22; the dates in §0 are an inference, not a Cisco statement.
