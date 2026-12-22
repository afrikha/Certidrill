# R-cisco-14 — Official facts and exam topics for 300-620 DCACI (CCNP Data Center concentration exam)

Research date: 2026-12-22. All pages and PDFs below were downloaded on that date; where a copy downloaded on 2026-12-15 for R-cisco-10 (or for another report) was reused, the row says so. Quotes are verbatim.
Method: Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium) to read their text and PDF links; the six domains of the topics page were expanded to read their topics. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references. `www.cisco.com/site/...` answered HTTP 403 ("Access Denied") to `curl` sent with a browser User-Agent and HTTP 200 to plain `curl` with its own default User-Agent: use the default.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-620 DCACI v1.2 | `factory/sources/cisco/300-620-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-620-DCACI-v1.2.pdf |

It is the link labelled "Download Complete List of DCACI Exam Topics in PDF Format" on the Learning Network page. PDF metadata: created 2025-01-13 (Microsoft Word), 2 pages; footer "2024 Cisco Systems, Inc. This document is Cisco Public." (footer year 2024 although the file was created in January 2025, as for DCCOR).

The retired v1.1 PDF was also downloaded for the comparison in §2 (not saved under `factory/sources/`, since no one can sit v1.1 any more): https://learningcontent.cisco.com/documents/marketing/exam-topics/300-620-DCACI-v1.1.pdf (created 2022-12-20, modified 2023-01-06, 2 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public."). The same URL pattern for v1.0, v1.3 and v2.0 returns HTTP 403 (no such file).

## 0. Versions (step 1)

**Current version: v1.2, live since 2025-05-21. No newer version is announced.** A candidate sits v1.2 on 2026-12-22, and still v1.2 in early 2027 (a new blueprint would need at least 3 months' notice, see below, and none is published).

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Data Center tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=3 | Table "Data Center exam updates", "CCNP Concentration Exam Updates": "300-620 DCACI v1.2 / Updated May 21, 2025 / DCACI v1.2 Release Notes / Exam Topics". No later DCACI entry. The rendered text is identical to the copy of 2026-12-15 (R-cisco-10). Other entries of the table: "300-635 DCNAUTO v2.0 / Updated February 3, 2026", "300-640 DCAI v1.0 / Introduced February 3, 2026"; CCIE Data Center lab: "Last date to test for v3.1 is May 31, 2027. First date to test for v4.0 is June 1, 2027." (the lab, not DCACI). |
| Release notes PDF (linked as "DCACI v1.2 Release Notes"): https://learningcontent.cisco.com/documents/marketing/exam-topics/New_CCNP_DC_v1.2_Minor_Update_Notes.pdf | "CCNP Data Center, Minor Update 1.2"; "Below is a summary of the blueprint changes that will go live on May 21, 2025."; "300-620 Implementing Cisco Application Centric Infrastructure / v1.1 to v1.2" followed by 1.1, 1.6, 4.1, 5.2 and 6.3 (see §2); "300-630 Implementing Cisco Application Centric Infrastructure - Advanced / v1.1 / This exam will end on May 21, 2025." |
| Learning Network announcement, "Coming May 2025: CCNP Data Center Exam Topic Updates" (community manager, "Edited January 22, 2025"): https://learningnetwork.cisco.com/s/question/0D56e0000EBsdbCCQR/coming-may-2025-ccnp-data-center-exam-topic-updates | "Updated exam topics that reflect Version 1.2 will be available May 21, 2025, for the following: … 300-620 Implementing Cisco Application Centric Infrastructure"; "Effective May 20, 2025, Cisco will retire the 300-630 DCACIA: Implementing Cisco Application Centric Infrastructure – Advanced exam and its associated specialist certification. This is the last date to test for this exam. Learners interested in this exam are encouraged to take the 300-620 DCACI: Implementing Cisco Application Centric Infrastructure exam instead, as it is being updated to include key concepts and topics from the retired 300-630 DCACIA exam." |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/dcaci-exam-topics | Title "300-620 DCACI v1.2 Exam Topics"; "Implementing Cisco Application Centric Infrastructure v1.2 (DCACI 300-620) is a 90-minute exam that is associated with the CCNP Data Center Certification." |
| Exam topics PDF (above) | "Implementing Cisco Application Centric Infrastructure v1.2 (300-620)" |
| Earlier release notes (v1.0 → v1.1): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_DataCenter_v1.1_Release_Notes.pdf | "Candidates can expect to be tested on the new exam material for all CCNP Data Center exams starting April 20, 2023."; "300-620 DCACI / Updates to this blueprint include the addition of vzAny and EPG port bindings." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dcaci.html | Heading "300-620 DCACI / Implementing Cisco Application Centric Infrastructure"; no version number, no date. Its "View DCACI exam topics" link goes to `https://learningnetwork.cisco.com/s/dcaci-exam-topics`. |
| CCNP Data Center certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/datacenter/ccnp-data-center/index.html | "Concentration: 300-620 DCACI"; no version number. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-620 DCACI / Implementing Cisco Application Centric Infrastructure / English / CCNP Data Center". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | "CCNP Data Center ACI Implementation DCACI 300-620 Official Cert Guide / Minor exam revision. Use Cisco Exam Topics with CCNP Data Center ACI Implementation DCACI 300-620 Official Cert Guide". Nothing on a v1.3 or v2.0. |
| Cisco learning blog, 2025-05-30: https://blogs.cisco.com/learning/learn-with-cisco-at-cisco-live-2025-in-san-diego (R-cisco-10 copy, 2026-12-15) | "Now available: CCNP Data Center 1.2 exams / The CCNP Data Center exam portfolio has just undergone a minor update to ensure the domains stay aligned with today’s widely adopted technologies and solutions." A web search restricted to blogs.cisco.com on 2026-12-22 returned nothing that names DCACI. |

- **Last date of v1.1:** not stated in a quote for DCACI; v1.2 went live on 2025-05-21, so v1.1 ended the day before, 2025-05-20 (inference; the announcement gives May 20, 2025 as the last date of 300-630 DCACIA).
- **Last date of v1.2:** not announced.
- **New version (v1.3 / v2.0):** not found. Where I looked: exam page, CCNP Data Center certification page, exam list, Learning Network exam-topics page, Learning Network roadmaps (Data Center tab), release notes, Cisco Press updates page, learningcontent.cisco.com URL pattern for v1.3 and v2.0 (403), web searches restricted to cisco.com, ciscopress.com and blogs.cisco.com.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (read for R-cisco-6, quoted in R-cisco-10) gives for Data Center "Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". Even if a DCACI blueprint were published today, it could not go live before about late March 2027; on the yearly cycle a 2027 change would be published in Q2 2027 and go live in Q3 2027. This is an inference, not a Cisco statement.

## 1. Facts (v1.2)

Exam page, certification page and topics page: links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Application Centric Infrastructure v1.2 (300-620 DCACI) | PDF title "Implementing Cisco Application Centric Infrastructure v1.2 (300-620)"; exam page heading "300-620 DCACI / Implementing Cisco Application Centric Infrastructure". Same name on every page. |
| Description (PDF, same text on LN) | "Implementing Cisco Application Centric Infrastructure v1.2 (DCACI 300-620) is a 90-minute exam that is associated with the CCNP Data Center Certification. This exam certifies a candidate's knowledge of Cisco switches in ACI mode including configuration, implementation, and management." | PDF, LN page |
| Description (exam page) | "Implementing Cisco Application Centric Infrastructure (300-620 DCACI) is a 90-minute exam that certifies a candidate's knowledge of Cisco switches in Application Centric Infrastructure (ACI) mode, including configuration, implementation, and management." | exam page |
| Duration | 90 minutes | exam page: "Duration 90 minutes"; certification page: "Duration: 90 minutes" |
| Languages | English only. **Not offered in French** (nor Japanese). | exam page: "Languages English"; certification page: "Languages: English"; exam list: "English". No conflict between pages (unlike DCCOR). |
| Price | US$300 or Cisco Learning Credits | exam page: "Price $US300, or use Cisco Learning Credits"; certification page: "Cost: $US300, or use Cisco Learning Credits" |
| Question formats | Not listed for DCACI. LN page: "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." | LN page (section "Practical skills in the exam"); no "Question Types" line |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, both release notes) | — |
| Domains / weights | 1.0 ACI Fabric Infrastructure 20%; 2.0 ACI Packet Forwarding 15%; 3.0 External Network Connectivity 20%; 4.0 Integrations 15%; 5.0 ACI Management 20%; 6.0 ACI Anywhere 10% | PDF; the LN page shows the same domains, weights and topics |
| Topics | **21 topics x.y and 15 lettered sub-topics** (table below) | PDF (my count) |
| First / last test date | first: 2025-05-21; last: not announced | roadmap ("Updated May 21, 2025"), release notes ("will go live on May 21, 2025") |
| What it earns | Cisco Certified Specialist – Data Center ACI Implementation; concentration exam of CCNP Data Center (with the core exam 350-601 DCCOR) | exam page: "Passing this exam earns you the Cisco Certified Specialist - Data Center ACI Implementation certification, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Data Center certification. Passing this exam also can be used towards your recertification goals."; certification page: "Passing this exam earns you the Cisco Certified Specialist - Data Center ACI Implementation certification." |
| Prerequisites | None | certification page: "Prerequisites: None" |
| Validity | 3 years | certification page: "Valid for: 3 years" |
| Recertification | counts | certification page: "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`. (The exam page's "Schedule exam" button goes to `https://cp.certmetrics.com/cisco/en/login`, Cisco's certification tracking login.) |

Domains (weights from the PDF, which match the LN page):

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 ACI Fabric Infrastructure | 20% | 1.1–1.6 (6) | 1.1.a–b, 1.5.a–b, 1.6.a–g (11) |
| 2.0 ACI Packet Forwarding | 15% | 2.1–2.2 (2) | 0 |
| 3.0 External Network Connectivity | 20% | 3.1–3.2 (2) | 0 |
| 4.0 Integrations | 15% | 4.1–4.3 (3) | 4.1.a–b (2) |
| 5.0 ACI Management | 20% | 5.1–5.5 (5) | 5.2.a–b (2) |
| 6.0 ACI Anywhere | 10% | 6.1–6.3 (3) | 0 |

Notes on the v1.2 text (keep verbatim in topic quotes):
- 1.6.g reads "Endpoint Security groups" and 5.2.b "Nexus Dashboard insights" (capitalisation as in the original; the products are "endpoint security group (ESG)" and "Nexus Dashboard Insights").
- 3.2 excludes two subjects: "Implement Layer 3 out (excludes transit routing and VRF route leaking)". No question on them.
- 2.0 and 3.0 are 35% of the exam for only 4 topics without sub-topics: the course needs its own breakdown there (endpoint learning, L2 unknown unicast, ARP flooding, unicast routing; STP/MCP, EPG port bindings; L3Out).
- 6.1–6.3 are "Describe" only; ACI Anywhere no longer mentions cloud (cloud extensions are not in the topics).
- AI appears only in 5.2 ("Utilize traditional and AI-assisted monitoring tools").
- 4.1.a names "VMware vCenter DVS"; Cisco's current guide says "VMware VDS" (§3). No other hypervisor than VMware and Nutanix is named.

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, the change from v1.1 (retired, last day 2025-05-20) to v1.2 (current). The release notes list only 1.1, 1.6.g, 4.1, 5.2 and 6.3; the list below is **my comparison of the two PDFs**. Domains and weights are unchanged. v1.1 had 20 topics x.y and 8 lettered sub-topics; v1.2 has 21 and 15.

**Added in v1.2:**
- 1.1.b Virtual APIC (release notes)
- 1.6.g Endpoint Security groups (release notes)
- 4.1.b Nutanix VMM (release notes)
- 5.2.b Nexus Dashboard insights (release notes)
- 6.3 Describe Remote Leaf (release notes)
- 1.3 "health score", 1.6.f "preferred group", 4.2 "deployment immediacy" (not in the release notes)

**Removed in v1.2:** no whole topic. Words dropped from 1.6.f: "provider, consumer, reverse port filter, … VRF enforced" (not in the release notes; still basic contract knowledge).

**Reworded or moved (v1.1 → v1.2):**
- 1.1 "Describe ACI topology and hardware" → "Describe ACI architecture" (1.1.a "Topology and hardware")
- 1.3 "Utilize faults, event record, and audit log" → "Utilize faults, events, audit log, and health score"
- 1.6.d "Bridge domain (unicast routing, Layer 2 unknown hardware proxy, ARP flooding)" → "Bridge domain" (the settings stay in 2.2)
- 1.6.e "Endpoint groups (EPG)" → "Endpoint groups"
- 1.6.f "Contracts (filter, provider, consumer, reverse port filter, vzAny, VRF enforced)" → "Contracts (filters, vzAny, preferred group)"
- 2.2 "Implement bridge domain configuration knob (unicast routing, Layer 2 unknown hardware proxy, ARP flooding)" → "Implement bridge domain configuration settings such as unicast routing, Layer 2 unknown unicast, ARP flooding"
- 3.1 "Implement Layer 2 out (STP/MCP basics and EPG port bindings)" → "Implement Layer 2 connectivity (STP/MCP basics and EPG port bindings)"
- 4.1 "Implement VMware vCenter DVS integration" → "Implement virtual networking integration" with 4.1.a "VMware vCenter DVS"
- 4.2 "Describe resolution immediacy in VMM" → "Describe resolution and deployment immediacy in VMM"
- 5.1 "Implement out-of-band and in-band" → "Implement out-of-band and in-band management"
- 5.2 "Utilize syslog and snmp services" → "Utilize traditional and AI-assisted monitoring tools" with 5.2.a "Syslog, SNMP services"

### Topics shared with 350-601 DCCOR v1.2 (`factory/sources/cisco/350-601-v1.2.txt`)

No DCACI v1.2 topic has the same wording as a DCCOR v1.2 topic. Subject overlaps (my reading; DCCOR treats ACI as one topic, 1.4 "Apply ACI concepts", plus 5.1.b):

| DCACI v1.2 | DCCOR v1.2 |
|---|---|
| 1.1 Describe ACI architecture; 1.4 Describe ACI fabric discovery | 1.4.a Fabric setup |
| 1.5.a Access (policies) | 1.4.b Access policies |
| 4.1 Implement virtual networking integration; 4.2 resolution and deployment immediacy in VMM | 1.4.c VMM |
| 1.6.f Contracts (filters, vzAny, preferred group); 1.6.g Endpoint Security groups | 5.1.b ACI contracts and microsegmentation |
| 5.2.b Nexus Dashboard insights | 1.9 infrastructure monitoring … AI-powered tools … Cisco Nexus Dashboard; 1.11 Describe the capabilities and features of Nexus Dashboard; 1.10 network assurance concepts such as streaming telemetry |
| 5.3 Implement configuration backup (snapshot/config import export) | 1.8 Implement network configuration management |
| 5.4 Implement AAA and RBAC | 5.1.a AAA and RBAC |
| 5.5 Configure an upgrade | 1.7 Describe software updates and their impacts |
| 3.1 Layer 2 connectivity (STP/MCP basics …) | 1.2 Apply switching protocols such as RSTP+, LACP and vPC |
| 3.2 Implement Layer 3 out | 1.1.a OSPFv2 and OSPFv3; 1.1.b MP-BGP |
| 2.1 endpoint learning; 2.2 bridge domain settings | 1.3 Apply overlay protocols such as VXLAN EVPN; 1.5 Analyze packet flow (unicast, multicast, and broadcast) |

## 3. Names checked (step 5)

Below, `…/td/docs/` stands for `https://www.cisco.com/c/en/us/td/docs/`. All pages fetched 2026-12-22.

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "ACI" (all domains) | Cisco Application Centric Infrastructure (Cisco ACI), "an integral part of Cisco Nexus One" | https://www.cisco.com/site/us/en/products/networking/cloud-networking/application-centric-infrastructure/index.html: "Cisco ACI delivers an agile, secure network architecture as an integral part of Cisco Nexus One."; "The Cisco ACI solution consists of two main components: Cisco Application Policy Infrastructure Controller (APIC) and the Cisco N9000 Series spine and leaf switches for Cisco ACI." |
| APIC (1.1.b, 1.4, 5.x) and its release train | Cisco Application Policy Infrastructure Controller (APIC), support status "Active". **Latest release: 6.3(1), dated 2026-12-18, four days before this report** ("Release 6.3(1f) became available."). Previous trains still listed: 6.2(3) (2026-12-11), 6.1(6), 6.0(9). Configuration guides found for 6.0(x), 6.1(x) and 6.2(x); **no 6.3(x) configuration guide was listed yet on the APIC page** although the 6.3(1) notes refer to them. Write for 6.2(x), avoid release-specific facts. | https://www.cisco.com/c/en/us/support/cloud-systems-management/application-policy-infrastructure-controller-apic/tsd-products-support-series-home.html; `…/td/docs/dcn/aci/apic/6x/release-notes/cisco-apic-release-notes-631.html`; `…/release-notes/cisco-apic-release-notes-623.html` |
| "Cisco switches in ACI mode" (description), "Topology and hardware" (1.1.a) | Cisco Nexus 9000 Series ACI-Mode Switches; the APIC release 6.x(y) goes with the switch release **16.x(y)** (6.3(1) notes: "Cisco NX-OS / 16.3(1)"). The product page says "Cisco N9000 Series" (R-cisco-10), the guides "Cisco Nexus 9000". | `…/td/docs/dcn/aci/apic/6x/release-notes/cisco-aci-nx-os-release-notes-1631.html` (supported spine and leaf models: use it for any model name) |
| Hardware retirements (1.1.a) | From 6.3(1) "These PIDs are deprecated": N9K-C9332C, N9K-C9364C, N9K-C9508-FM-E, N9K-X9732C-EX, N9K-C93180YC-EX, N9K-C93108TC-EX (and -EX-24), and FEX N2K-C2348UPQ-10GE, N2K-C2248TP-E-1GE, B22. **Do not use EX switches as current examples.** | `…/td/docs/dcn/aci/apic/all/cisco-aci-releases-changes-in-behavior.html` ("Updated:December 17, 2026") |
| APIC appliances (1.1.a) | Current: **APIC-G5** (UCS C225 M8). APIC-M4/L4 end of sale: "The last day to order the affected product(s) is June 18, 2026", last support June 30, 2031, replacement "APIC-SERVER-G5". APIC-M3/L3 end of sale October 30, 2023, last support October 31, 2028. APIC-M2/L2 deprecated in 6.2(1). | https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/nexus-dashboard-apic-m6-appliances-eol.html; https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/application-policy-infrastructure-controller-apic/apic-m3-l3-se-node-g2-eol.html; changes-in-behavior page |
| "Virtual APIC" (1.1.b) | Cisco Virtual APIC: "Beginning with Cisco APIC release 6.0(2), you can deploy a cluster wherein all the APICs in the cluster are virtual APICs." On VMware ESXi or AWS; 6.3(1) adds OpenShift/KubeVirt. "In releases prior to Cisco ACI 6.2(1), mixed mode clusters—combining physical and virtual APICs—are not supported"; "Starting with Cisco ACI release 6.2(1), mixed mode clustering is supported." **Mini ACI** is superseded: "The concept of Mini ACI Fabric is considered superseded by the hybrid APIC Cluster." | `…/td/docs/dcn/aci/apic/kb/virtual-apic/deploying-cisco-virtual-apic-using-esxi.html`; changes-in-behavior page; 6.3(1) notes |
| "ACI Object Model" (1.2) | ACI object model; reference "Cisco APIC Management Information Model Reference Guide". Objects cannot be renamed (aliases, annotations instead). | `…/td/docs/dcn/whitepapers/cisco-aci-object-renaming.html` ("Cisco Application Centric Infrastructure (ACI) does not offer the option to rename objects after they have been created."); https://developer.cisco.com/docs/apic-mim-ref/ |
| "Endpoint Security groups" (1.6.g) | endpoint security group (ESG) | `…/td/docs/dcn/whitepapers/cisco-aci-esg-design-guide.html` ("Cisco ACI Endpoint Security Group (ESG) Design Guide") |
| "Contracts (filters, vzAny, preferred group)" (1.6.f) | unchanged terms | https://www.cisco.com/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/contract-guide.html ("Cisco ACI Contract Guide White Paper", "Updated:December 2, 2026"; the old `white-paper-c11-743951.html` URL redirects there: cite the new one) |
| "VMware vCenter DVS" (4.1.a) | "Cisco ACI with VMware VDS Integration" (VDS = vSphere Distributed Switch; the 6.3(1) notes still say "VMware Distributed Virtual Switch (DVS)"). Supported in 6.3(1): "6.5, 6.7, 7.0, 8.0, 9.0, 9.1". | `…/td/docs/dcn/aci/apic/6x/virtualization/cisco-aci-virtualization-guide-62x.html` (chapter title); 6.3(1) notes |
| "Nutanix VMM" (4.1.b) | Cisco ACI and Nutanix AHV integration: "Beginning with Cisco Application Policy Infrastructure Controller (APIC) Release 6.0(3), you can integrate Nutanix AHV with …"; resolution immediacy: "For releases earlier than 6.1(4), the Nutanix VMM domain supports only the pre-provision resolution immediacy." | `…/td/docs/dcn/aci/apic/kb/cisco-aci-nutanix-integration.html` ("Updated:September 11, 2026") |
| Other VMM integrations (not in the topics) | **SCVMM:** "VMM integration for SCVMM is not supported from Cisco APIC release 6.1(2)." (the 6.2(x) guide still has an SCVMM chapter: do not follow it). **VMware NSX-T:** deprecated in 6.2(1). **ACI Virtual Edge / Virtual Pod:** "end of support starting Cisco ACI 6.0 software release"; "Last Day of Support will be August 30, 2026". AVS is under "End-of-Sale Products" in the matrix. | https://www.cisco.com/c/dam/en/us/td/docs/Website/datacenter/aci/virtualization/matrix/virtmatrix.html; changes-in-behavior page; https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/application-policy-infrastructure-controller-apic/eol-apic-virtual-edge-pod-pb.html |
| "service graph" (4.3) | service graph, "Layer 4 to Layer 7 Services" | `…/td/docs/dcn/aci/apic/6x/l4-l7-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-62x.html` |
| "Nexus Dashboard insights" (5.2.b) | **Cisco Nexus Dashboard, one unified product since 4.1 (latest 4.3.1x, 2026-12-10)**: "The platform and its individual services have now been unified into a single product. As a result, you no longer need to deploy, configure, or upgrade services individually". The 4.3.1 documentation files these functions under "Analyze (Telemetry)" (Anomalies, Advisories, Analysis Hub). "Cisco Nexus Dashboard Insights" is still the capability name on the product page and in the APIC 6.3(1) notes; last separate content is release 6.5.1 (user content) / 6.4.1 (release notes). Keep the exam term, describe it as a capability of Nexus Dashboard, not a separate installation. | `…/td/docs/dcn/nd/4x/release-notes/cisco-nexus-dashboard-release-notes-431.html`; https://www.cisco.com/site/us/en/products/networking/cloud-networking/nexus-platform/index.html; `…/td/docs/dcn/nd/4x/collections/nd-user-content-431.html`; https://www.cisco.com/c/en/us/support/data-center-analytics/nexus-insights/series.html |
| Orchestrator behind "Multi-Site" (6.2) | Multi-Site Orchestrator (MSO) → **Cisco Nexus Dashboard Orchestrator (NDO)** → today the **Orchestration** feature of unified Nexus Dashboard ("Use the Orchestration feature through Nexus Dashboard"; "The Orchestration feature is available only for ACI fabrics."). End-of-life notices exist for MSO 1.1–3.1 and NDO 3.2–4.1. | https://www.cisco.com/c/en/us/support/cloud-systems-management/multi-site-orchestrator/series.html (URL still "multi-site-orchestrator", title "Cisco Nexus Dashboard Orchestrator - Cisco"); `…/td/docs/dcn/nd/4x/articles-431/connecting-multiple-aci-fabrics-orchestration.html` |
| "Multi-Pod" (6.1), "Multi-Site" (6.2), "Remote Leaf" (6.3) | Cisco ACI Multi-Pod, Cisco ACI Multi-Site, Cisco ACI Remote Leaf | https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/ + `white-paper-c11-737855.html` ("ACI Multi-Pod White Paper", updated May 9, 2022), `white-paper-c11-739609.html` ("Cisco ACI Multi-Site Architecture White Paper", August 10, 2024), `white-paper-c11-740861.html` ("Cisco ACI Remote Leaf Architecture White Paper", August 25, 2026) |

Behaviour changes in 6.x that contradict older books and guides (all from the changes-in-behavior page unless noted):
- 6.1(2): the NX-OS-style CLI **configuration mode** and `show running-config` on the APIC are no longer supported (EXEC mode stays): "configure" examples must use the GUI, the REST API or automation, not that CLI. "Atomic counters and latency" and the Cisco ACI App Center are deprecated.
- 6.1(2): the SNMP daemon only starts when the SNMP policy is attached to the pod profile policy and its admin state is "Enabled" (5.2.a); global AES encryption must be enabled before an upgrade (5.3, 5.5).
- 6.2(1): the APIC upgrade needs the external pre-upgrade validation rules; downgrade from 6.2(x) to an earlier release is not supported; the default standby APIC mode is "warm standby" (5.5).
- ACI software 5.2/15.2: end of sale 2024-11-22, "Last Date of Support" **December 31, 2026** (https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/application-policy-infrastructure-controller-apic/aci-software-releases-5-2-and-15-2-eol.html): do not write for 5.x.

Retired or renamed since the topics were written (January 2025): Nexus Dashboard services merged into one product; Multi-Site Orchestrator / NDO now "Orchestration"; APIC-M4/L4 end of sale; EX switches deprecated in 6.3(1); NSX-T integration deprecated; ACI Virtual Edge past its last day of support. No product named in the topics is retired.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-22 with `curl -L`, and with headless Chromium for developer.cisco.com, the Terraform Registry, GitHub, Ansible, RFC Editor, Nutanix and Broadcom. "Accepted" = host listed in `docsHosts` of the cisco entry of `lib/vendors.ts` (and, for a shared host, the path is in its `docsPaths`); the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | everything: APIC configuration guides, white papers, tech notes, release notes, Nexus Dashboard | https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x.html ("Cisco APIC Basic Configuration Guide, Release 6.2(x) - Cisco"). See the list below. | yes |
| `developer.cisco.com` | APIC REST API, object model reference (1.2), Nexus Dashboard API | https://developer.cisco.com/docs/apic-rest-api-configuration-guide/introduction/ ("Introduction - Application Policy Infrastructure Controller REST API Configuration Procedures - Cisco DevNet") and https://developer.cisco.com/docs/nexus-dashboard/v1/ ("Introduction - Nexus Dashboard API v1, Release 4.2 and later - Cisco DevNet") **answer today**. https://developer.cisco.com/docs/apic-mim-ref/ leads to the version picker of the object model reference (`/site/apic-mim-ref-api/`; that second URL, opened directly, returned HTTP 404: cite the first). `…/docs/aci/` and `…/docs/nexus-dashboard/latest/` still redirect to the DevNet home page. | yes |
| `docs.ansible.com` | cisco.aci collection (optional, no automation topic in DCACI) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/aci/index.html ("Cisco.Aci — Ansible Community Documentation") | yes |
| `registry.terraform.io` | Terraform provider CiscoDevNet/aci (optional) | https://registry.terraform.io/providers/CiscoDevNet/aci/latest/docs ("Docs overview \| CiscoDevNet/aci \| Terraform \| Terraform Registry", v2.22.0; renders with JavaScript) | yes (path `/providers/ciscodevnet/`) |
| `github.com` | provider source (optional) | https://github.com/CiscoDevNet/terraform-provider-aci | yes (path `/ciscodevnet/`) |
| `www.rfc-editor.org` | VXLAN (RFC 7348) and other protocol basics | https://www.rfc-editor.org/info/rfc7348/ | yes |
| `techdocs.broadcom.com` | VMware vSphere networking, distributed switch side of 4.1.a | https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-networking.html ("vSphere Networking") | **no**; the ACI Virtualization Guide on www.cisco.com covers 4.1.a |
| `portal.nutanix.com` | Nutanix AHV / Prism side of 4.1.b | https://portal.nutanix.com/page/documents/list?type=software ("Nutanix Support & Insights", guest access) | **no**; the Cisco ACI and Nutanix AHV integration guide covers 4.1.b |

Main pages on `www.cisco.com` by topic (all answered 200; the path is under `…/td/docs/` unless a full URL is given; 6.2(x) guides sit in `dcn/aci/apic/6x/`):

| Topics | Page |
|---|---|
| 1.1, 1.2, 1.6, 2.1 | `dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x.html`; `dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html` ("Last Updated: June 6, 2024") |
| 1.3 | `switches/datacenter/aci/apic/sw/all/faults/guide/b_APIC_Faults_Errors.html` ("Cisco APIC Faults, Events, and System Messages Management Guide") |
| 1.4 | `dcn/aci/apic/6x/getting-started/cisco-apic-getting-started-guide-62x.html` |
| 1.5, 1.6, 2.2, 5.1 | `dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x.html` |
| 3.1 | `dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x.html` |
| 3.2 | `dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x.html` |
| 4.1, 4.2 | `dcn/aci/apic/6x/virtualization/cisco-aci-virtualization-guide-62x.html`; `dcn/aci/apic/kb/cisco-aci-nutanix-integration.html` |
| 4.3 | `dcn/aci/apic/6x/l4-l7-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-62x.html` |
| 5.2, 5.3 | `dcn/aci/apic/6x/system-management-configuration/cisco-apic-system-management-configuration-guide-62x.html`; https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225786-configure-and-troubleshoot-syslog-in.html; `dcn/nd/4x/articles-431/detecting-anomalies.html` |
| 5.4 | `dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x.html` |
| 5.5 | `dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide.html` ("Updated: July 12, 2026") |
| 6.1–6.3 | the three white papers of §3; `dcn/nd/4x/articles-431/connecting-multiple-aci-fabrics-orchestration.html` |
| REST API (any "Implement" topic) | `dcn/aci/apic/all/apic-rest-api-configuration-guide/cisco-apic-rest-api-configuration-guide-42x-and-later.html` (updated September 29, 2021; newer procedures are only on developer.cisco.com) |

The topic-to-guide mapping is mine, from the guide titles and tables of contents; the chapters were not read in full. Hosts the orchestrator may want to add for this exam: none is required. Optional: `techdocs.broadcom.com` and `portal.nutanix.com`. The exam code `dcaci` is not yet in the cisco `catalogOrder` of `lib/vendors.ts`.

## Remaining doubts

- Last day of v1.1 (2025-05-20) is inferred from the v1.2 go-live date. For 300-630 DCACIA, Cisco gives two dates: "Effective May 20, 2025 … last date to test" (announcement) and "This exam will end on May 21, 2025" (release notes).
- The announcement says DCACI v1.2 includes "key concepts and topics from the retired 300-630 DCACIA exam"; the PDF shows this only through the added topics of §2, while 3.2 still excludes transit routing and VRF route leaking.
- Question formats, number of questions and passing score are not published for DCACI.
- APIC 6.3(1) came out on 2026-12-18: its configuration guides were not listed yet on the APIC page; recheck before citing 6.3(x). The exam names no release.
- 5.2.b "Nexus Dashboard insights": the separate service no longer exists in Nexus Dashboard 4.x; the exam wording dates from January 2025. Questions should hold for both (Insights functions, not installation steps).
- The changes in 1.3, 1.6.d–f, 2.2, 3.1, 4.2 and 5.1 (§2) are not in Cisco's release notes; they come from my comparison of the two PDFs.
- Next DCACI version: none announced on 2026-12-22; the dates in §0 (not before about late March 2027, more likely Q3 2027) are an inference, not a Cisco statement.
