# R-cisco-27 — Official facts and exam topics for 300-610 DCID (CCNP Data Center concentration exam)

Research date: 2026-12-23. Pages were read on that date, except where a row says "copy". Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN), Intersight Help Center and DevNet pages only render with JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[WS]** = seen only in a web search result, page not opened.
- **(R-cisco-NN)** = fact taken from that report, not reread.

**Access notes**
- **Rule slip, once:** the WebFetch of the DCID exam page was sent in the same message as a shell command (a local file read). Every other `www.cisco.com` WebFetch was alone in its message.
- **One refusal to judge:** `github.com` answered 403 to `curl` for the gNMI specification; I then opened the same public page in Chromium, as R-cisco-20 had done for GitHub. Nothing below depends on its content, only the host table (§4).
- Reused copies, all of 2026-12-22, from R-cisco-19: exam list, retired exams, Cisco Press updates, career path. That task had downloaded its `www.cisco.com` pages with `curl`. Its copy of the CCNP Data Center certification page is a 404 page (old address), so I read the live page.
- Not reachable, not worked around: `www.t11.org` (no connection), `webstore.ansi.org` (403).
- No page addressed an instruction to this task.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-610 DCID v1.2 | `factory/sources/cisco/300-610-v1.2.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-610-DCID-v1.2.pdf |

Verified: I downloaded the PDF again and the extracted text is **byte-identical** to the saved file, so it was not rewritten. PDF created 2025-01-13, 3 pages, footer "2024 Cisco Systems, Inc. This document is Cisco Public." The expanded LN page has the same 71 items and weights, with **one difference: 2.1.b is "Bandwidth" in the PDF and "Bandwidth (oversubscription)" on the LN page.**

## Certidrill code: `dcid`

- Code and acronym confirmed. **Two titles are in use:** "Designing Cisco Data Center Infrastructure for Traditional and AI Workloads" (PDF, release notes, LN topics page) and the short "Designing Cisco Data Center Infrastructure" (exam page, exam list, certification page). The long one is the title of v1.2.
- `dcid` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one current version: v1.2, live since 2025-05-21. No new version, renaming or retirement is announced.** A candidate sits v1.2 on 2026-12-23, and still v1.2 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Data Center tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=3 | "300-610 DCID v1.2 / Updated May 21, 2025 / DCID v1.2 Release Notes / Exam Topics". No later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/dcid-exam-topics | "300-610 DCID v1.2 Exam Topics and Study Guide" |
| Release notes: https://learningcontent.cisco.com/documents/marketing/exam-topics/New_CCNP_DC_v1.2_Minor_Update_Notes.pdf | "Below is a summary of the blueprint changes that will go live on May 21, 2025."; "300-610 Designing Cisco Data Center Infrastructure for Traditional and AI Workloads / v1.1 to v1.2" (footer "Cisco Confidential", though Cisco links the file publicly) |
| LN announcement: https://learningnetwork.cisco.com/s/question/0D56e0000EBsdbCCQR/coming-may-2025-ccnp-data-center-exam-topic-updates | "The 300-610 exam has been renamed Designing Cisco Data Center Infrastructure for Traditional and AI Workloads and includes new AI exam topics."; "Updated exam topics that reflect Version 1.2 will be available May 21, 2025" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dcid.html | No version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/datacenter/ccnp-data-center/index.html | No notice of a new version or retirement [WF] |
| Exam list (copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Data Center / 300-610 DCID / Designing Cisco Data Center Infrastructure / English" |
| Retired exams (copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | 300-610 not listed. Only the older 300-160 DCID (February 23, 2020). |
| Cisco Press updates (copy): https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | DCCOR and DCACI books only: no DCID book listed |
| Learning blog (searches limited to blogs.cisco.com and other Cisco sites) | No v1.3 or v2.0 found [WS] |

- **2027 revision: possible, not announced.** The Data Center calendar is "Q2: New blueprints published / Q3: Updated exam go live" (R-cisco-10, R-cisco-19). Cisco's rule: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With nothing published today, a change before about 2027-03-23 (minor) or 2027-06-23 (major) would break that rule; Q3 2027 is the likely earliest slot. Inference, not a Cisco statement: read the roadmap again before publishing.
- The roadmap announces another change, for the CCIE **lab** only: "The CCIE Data Center practical exam is being updated from v3.1 to v4.0. Last date to test for v3.1 is May 31, 2027. First date to test for v4.0 is June 1, 2027." No effect on DCID.
- **Previous version:** v1.1, last day presumably 2025-05-20 (inferred). Its PDF still answers: https://learningcontent.cisco.com/documents/marketing/exam-topics/300-610-DCID-v1.1.pdf. Not saved, since it is no longer an exam a candidate can sit.
- **Newer PDF:** the guessed names with v1.3 and v2.0 return 403, as non-existent files do on that host.

## 1. Facts (v1.2)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing Cisco Data Center Infrastructure for Traditional and AI Workloads v1.2 (300-610 DCID) | PDF title |
| Description | "Designing Cisco Data Center Infrastructure for Traditional and AI Workloads v1.2 (DCID 300-610) is a 90-minute exam associated with the CCNP Data Center Certification. This exam certifies a candidate's knowledge of data center infrastructure design including network, compute, storage network, and automation. The course, Designing Cisco Data Center Infrastructure, helps candidates to prepare for this exam." | PDF (line breaks removed) |
| Duration | 90 minutes | PDF; exam page "90 minutes" [WF] |
| Languages | **English only. Not offered in French.** | exam page "English" [WF]; certification page "Languages: English" [WF]; exam list "English" (copy) |
| Price | US$300 or Cisco Learning Credits | exam page "$US300, or use Cisco Learning Credits" [WF] |
| Question formats | Not listed for this exam. The LN page only implies performance-based items. | "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." (LN topics page) |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | certification page "Grading is pass/fail and results are available online within 48 hours" [WF] |
| First / last test date | 2025-05-21 / not announced | §0 |
| What it earns | Cisco Certified Specialist – Data Center Design; concentration exam of CCNP Data Center (with the core exam 350-601 DCCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist - Data Center Design certification" [WF] |
| Prerequisites | None | certification page [WF] |
| Validity / recertification | 3 years; counts | certification page (3 years) [WF]; exam page "Passing this exam also can be used towards your recertification goals." [WF] |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-10, R-cisco-21, not reopened) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Network Design | 35% | 1.1–1.8 (8) | 1.1.a–e, 1.2.a–d, 1.3.a–e, 1.4.a–e, 1.7.a–c (22) |
| 2.0 Compute Design | 25% | 2.1–2.5 (5) | 2.1.a–c, 2.2.a–c, 2.3.a–c (9) |
| 3.0 Storage Network Design | 20% | 3.1–3.4 (4) | 3.2.a–b, 3.3.a–c (5) |
| 4.0 Automation Design | 20% | 4.1–4.4 (4) | 4.1.a–f, 4.2.a–d (10) |
| **Total** | **100%** | **21** | **46** |

**Notes on the text**
- **A design exam.** Verbs: "Evaluate" (16 of 21 topics), "Describe" (1.1, 2.5, 4.3), "Plan" (3.1), "Determine" (3.3). No "Configure", no "Troubleshoot". Stems should give requirements, then ask for a choice and its reason. CLI only as evidence, not as the task.
- Products named: Cisco ACI, Nexus Dashboard, Cisco VIC, UCS-X, Intersight, Intersight Cloud Orchestrator. UCS Manager is not named, but 2.3.a and 4.2 use its vocabulary (service profiles, global and local policies).
- Spelling: the topics write "ROCEv2" (standard form: RoCEv2), "Ethernet adaptor policies" (2.3.b) and "Fibre Channel adapter policies" (2.3.c). FCoE survives only as a port type in 2.2.c.
- **Best official guide to depth:** the course outline, https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/dcid.html [WF], 35 sections, "Earn 40 CE credits". Network: topologies, Layer 1 to 3 connectivity, redundancy, virtual resources, overlays. Compute: fabric interconnect connectivity, UCS server options, network design, configuration, RBAC. Storage: storage options, Fibre Channel networks and topologies, storage virtualization. AI: fundamentals, generative AI, use cases, enabling hardware, network challenges, application-level protocols, transport, compute resources, sustainability. Automation: compute management and orchestration, network orchestration, programmability, infrastructure as code.
- The course also covers data center and storage **security** and **hyperconverged systems**, which the v1.2 topics do not list. Do not write questions on them.

## 2. Differences and shared topics (step 4)

No newer version exists. For context, **v1.1 → v1.2** (my comparison of the two PDFs; items marked * are not in the release notes). Weights unchanged.
- **Added:** 1.1 (a–e), 1.2 (a–d), 1.5, 1.7.c*, 1.8, 2.4, 2.5, 4.1.f*, 4.4*.
- **Removed:** vCon placement policies, hyperconverged infrastructure, FCoE and FCIP as QoS sub-topics, Nexus Dashboard Fabric Controller (now 4.4).
- **Moved or reworded:** vPC and LACP to 1.3.e; VRF lite to 1.4.e; management and redundancy merged in 1.7; 3.3 "FCoE/ Fibre Channel interface" became "Fibre Channel interface"; 3.4 "Evaluate SAN topology options" became "Evaluate storage deployment options for traditional and high-performance networks".
- Third-party material on v1.1 is therefore out of date on HyperFlex, FCIP and NDFC, and has nothing on AI.

**Shared topics.** Only short labels are word for word the same: "Ansible", "Python" and "Terraform CLI" (DCCOR 4.2.a, b, f). DCCOR 4.1.d has nearly the same REST API line. The rest is the same subject seen from another angle (my reading): DCCOR and DCACI implement, DCID chooses.

| DCID v1.2 | DCCOR v1.2 | DCACI v1.2 | DCNAUTO v2.0 | DCAI v1.0 | ENSLD v1.1 |
|---|---|---|---|---|---|
| 1.1 AI/ML concepts | 4.3 | — | 1.3 (DPUs) | 1.1.b–c, 1.3, 1.5, 2.1, 2.4 | — |
| 1.2 high-performance technologies | 4.3 | — | — | 3.1.b, 2.1 | — |
| 1.3 Layer 2 | 1.2, 1.3 | 3.1, 4.3 | — | — | 2.2 |
| 1.4 Layer 3 | 1.1, 1.3 | 3.2, 4.3 | — | — | 2.1.a, c, d; 2.3.a, e |
| 1.5 lossless QoS | 4.3 | — | — | 3.1.a, c | 4.1, 4.2 |
| 1.6 interconnection with VXLAN EVPN | 1.3 | 6.1–6.3 | — | — | — |
| 1.7 management, redundancy | 1.9, 1.11 | 5.1, 5.2.b, 6.1, 6.2 | 3.4 | 3.3.a, 4.2 | 4.3.a–b |
| 1.8 segmentation | 1.3, 1.4, 5.1.b | 1.6 | 1.2 | — | 2.5 (SD-Access) |
| 2.1 Ethernet connectivity | 2.2.b–c | — | — | 3.2.d–e | — |
| 2.2 storage connectivity | 2.2.d | — | — | 2.3, 3.2.c | — |
| 2.3 VIC adapters | 2.2.c–d | — | — | 3.2.d | — |
| 2.4 UCS-X | 2.3 | — | — | 2.2, 3.2.a | — |
| 2.5 compute for AI | 4.3 | — | — | 1.5.b, 2.2 | — |
| 3.1 iSCSI | 3.2 | — | — | — | — |
| 3.2 storage QoS | — | — | — | 3.2.e | — |
| 3.3 FC interface | 3.1.a–b, h | — | — | — | — |
| 3.4 storage options | 3.2 | — | — | 1.5.f, 2.3 | — |
| 4.1 network automation | 4.1.d, 4.2.a–b, f–g | — | 1.1, 1.4, 2.3, 2.4, 3.1, 3.6 | 3.3.d | 5.1, 5.2, 5.4 |
| 4.2 compute automation | 2.2.c–d | — | — | 3.2.a | — |
| 4.3 Intersight workflows | 4.2.g | — | — | 3.3.d | — |
| 4.4 Nexus Dashboard deployment | 4.2.c–d | — | 3.2, 3.4, 3.5 | 3.3.a | — |

**New material needed:** InfiniBand against Ethernet as a design choice (1.2); service insertion (1.3.d, 1.4.d); disaster recovery and active/active (1.7.b); fabric interconnect modes and direct-attached storage (2.1.c, 2.2.b–c); VIC adapter policies (2.3); iSCSI design (3.1); storage QoS (3.2); SAN oversubscription (3.3.c); global against local policies (4.2.d); Intersight workflows (4.3).

## 3. Names and versions checked (step 5)

`TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `PC/` = `https://www.cisco.com/c/en/us/products/collateral/`; `ACI/` = `https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/`; `IH/` = `https://intersight.com/help/saas/`. Product versions are for the writer's orientation: the exam names no release.

### 3.1 Compute: UCS, fabric interconnects, VIC, Intersight (2.x, 4.2, 4.3)

| Name | Status today | Page |
|---|---|---|
| **Cisco UCS Manager** (service profiles) | **End of life announced 2026-09-15.** End of sale 2027-12-31, end of software maintenance 2028-12-31, last support 2030-12-31. "Cisco UCS M8 servers will be the final server generation supported by Cisco UCS Manager." Direction: Intersight Managed Mode (IMM). Current release 6.0. [WF] | `PC/servers-unified-computing/ucs-manager/ucs-manager-eol-faq.html` |
| **Cisco UCS Central** (global policies) | "Available", releases 1.x and 2.x, no end-of-life notice listed; 2.1 guides updated 18-Dec-2026 [WF]. Its old per-domain licence is out of support since 2025-09-30 [WS]. | https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-central-software/series.html |
| **Cisco Intersight** | Current. SaaS, connected or private virtual appliance. Infrastructure Services licences: Essentials and Advantage (Premier deprecated). | `PC/cloud-systems-management/intersight/intersight-ds.html` ("Updated:November 9, 2026") [WF]; `IH/getting_started/licensing_requirements/lic_infra` |
| **Intersight Cloud Orchestrator** (4.3) | **Renamed.** "In 2025, Intersight Cloud Orchestrator (ICO) was renamed to "Cisco Intersight Automation"." **The function still exists**: Workflow Designer, Task Designer, sub-workflows, scheduling, rollback, over 300 validated tasks; Advantage licence. The old name stays in some pages (API overview). | `IH/orchestration/configure`; `IH/orchestration/workflow_designer` |
| Server profiles and templates | IMM equivalents exist for server profile, vNIC and vHBA templates. "Any property modification made in the template syncs with all the derived profiles". | `IH/configure/servers`; `IH/resources/server_policies` |
| **UCS X-Series** | X9508 chassis (7RU, 8 slots, no midplane). IFM: UCSX 9108 25G and 100G. Nodes: X210c M8, X215c M8, X410c M8 (M6 and M7 still listed). PCIe nodes: **X580p** with the **X9516** X-Fabric (PCIe Gen5, second generation, IMM required), X440p with the X9416 (Gen4). [WF] | `PC/servers-unified-computing/ucs-x-series-modular-system/` + `datasheet-c78-2472574.html` (January 5, 2026; its fabric interconnect list is older than the 6600 data sheet), `ucs-9516-x-fabric-module-ds.html`, `ucs-x580p-pcie-node-ds.html` |
| UCS X-Series Direct ("X-Direct") | Current: fabric interconnect 9108 100G modules inside the chassis, up to 20 servers, IMM or UCS Manager [WF] | same folder, `ucs-x-series-direct-ds.html` (July 10, 2025) |
| **Fabric interconnects** | **6600 Series** (6652, 6664; 64G FC unified ports), 6536, 9108 100G for X-Series Direct. **6400 Series (6454, 64108): end of sale 2026-12-22, yesterday**; last support 2031-12-31; replacement 6652 or 6664. [WF] | `PC/servers-unified-computing/ucs-6600-series-fabric-interconnect-ds.html` (October 19, 2026); `PC/servers-unified-computing/ucs-6400-series-fabric-interconnects/fabric-interconnect-6400-series-eol.html` |
| **VIC 15000** | Current: 15230, 15420, 15422 (X-Series); 15425, 15427, 15235, 15237 (rack); 15411 (blade). "512 virtual adapters and interfaces". 15231, 15238, 15428 no longer sold. VIC 1400/14000 still documented; no end-of-sale notice found. [WF] | `PC/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ds.html` (October 20, 2026) |
| UCS B-Series | End of sale 2025-12-31 (R-cisco-10): do not build a new design on it | R-cisco-10 |
| AI servers and AI PODs | **Context only** for 2.5: AI PODs, UCS C885A, C880A, C845A, X580p. GPU options of the C885A are past their last order dates. | R-cisco-21 §3.1, §3.2 |

**How to handle UCS Manager:** the topics still say "service profiles" and "global policies vs. local policies". Teach those words with their UCS Manager and UCS Central meaning, and give the Intersight equivalent each time (server profile, server profile template). **Trap:** in Intersight, policies are shared objects; "global/local" has its exam meaning in UCS Central only.

### 3.2 Network (1.x, 4.4)

| Name | Status today | Page |
|---|---|---|
| Nexus 9000, NX-OS | "Cisco N9000 Series" on product pages, "Nexus 9000" in guides. Recommended 10.6(4)M; 10.7(1)F since 2026-12-18. Write for 10.6(x). | R-cisco-21 §3.3 |
| Cisco ACI, APIC | Current; APIC 6.3(1) of 2026-12-18, guides at 6.2(x). Multi-Pod, Multi-Site and Remote Leaf keep their names. | R-cisco-14 §3; `ACI/white-paper-c11-737855.html`, `white-paper-c11-739609.html`, `white-paper-c11-740861.html` |
| **Nexus Dashboard** | **One product** since 4.1, latest 4.3.1x. Fabric Controller, Insights and Orchestrator are no longer separate services. | R-cisco-14, R-cisco-21 |
| VXLAN EVPN Multi-Site | Current. Border gateways hide the site-internal VTEPs; ingress replication between sites. | `PC/switches/nexus-9000-series-switches/white-paper-c11-739942.html` [WF]: "October 22, 2026" on the page, 08/Feb/2022 in Cisco's white-paper list |
| **Cisco Nexus One** | An architecture, not a product: ACI and NX-OS fabrics joined by border gateways. New option for 1.6 and 1.8: **ACI border gateway** (from ACI 6.1(1)) in an EVPN Multi-Site with NX-OS. Later than the topics: context. | `TD/dcn/whitepapers/cisco-nexus-one-fabric-architecture-white-paper.html` (July 20, 2026) [WF] |
| VXLAN GPO (micro-segmentation) | Current; from NX-OS 10.4(3)F. A tenant VRF is "Unenforced" by default. Later than most training material on 1.8. | `TD/dcn/whitepapers/securing-datacenters-with-microsegmentation-and-vxlan-gpo.html` (August 20, 2025) [WF] |
| Nexus Hyperfabric | **Context only**: cloud-managed fabric, not in the topics | R-cisco-21 §3.1 |

### 3.3 Storage network (2.2, 3.x)

| Name | Status today | Page |
|---|---|---|
| Cisco MDS 9000 | Current. 64G directors 9706, 9710, 9718; 64G switches 9124V, 9148V, 9396V; 32G 9132T, 9148T, 9396T. No 128G model found. [WF] | `PC/storage-networking/mds-9700-series-multilayer-directors/guide-c07-738795.html` (August 15, 2025) |
| MDS NX-OS 9.x guides | Current | https://www.cisco.com/c/en/us/support/storage-networking/mds-9000-nx-os-san-os-software/products-installation-and-configuration-guides-list.html |
| MDS port types | E, F, FL, NP, TE, TF, TNP, SD, Fx, auto [WF] | `TD/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interfaces.html` |
| MDS QoS | Control traffic has high priority by default; data QoS is off until `qos enable`; zone-based QoS exists [WF] | `TD/dcn/mds9000/sw/9x/configuration/qos/cisco-mds-9000-nx-os-qos-configuration-guide-9x/configuring_qos.html` |

### 3.4 Automation (4.1)

Checked on 2026-12-23 in Ansible Galaxy and the Terraform Registry.

| Tool | Version |
|---|---|
| Ansible collections | `cisco.nxos` 14.1.0, `cisco.aci` 3.0.0, `cisco.nd` 1.5.0, `cisco.dcnm` 3.14.0, **`cisco.intersight` 2.23.0** (the Ansible documentation shows 2.21.0 [WS]), `cisco.ucs` 1.16.0 (April 2025, UCS Manager) |
| Terraform providers | `CiscoDevNet/nxos` 0.24.2, `CiscoDevNet/aci` 2.22.0, `CiscoDevNet/ndfc` 0.3.1, **`CiscoDevNet/intersight` 1.0.82**. No `CiscoDevNet/nd` or `CiscoDevNet/ucs` on the Registry. |

### 3.5 Standards

| Name | Status today | Page |
|---|---|---|
| **RoCEv2** | InfiniBand Trade Association: "The RoCE standard is defined within the overarching InfiniBand Architecture specification." The public page gives no version number (download on request). | https://infinibandta.org/ibta-specification/ |
| InfiniBand | IBTA: links "as high as 800Gb/s" | same |
| RDMA | Definition usable from Cisco's AI/ML blueprint (§3.6, 1.2.d). NVIDIA's RDMA programming manual is marked "deprecated" (moved to the DOCA documentation). | blueprint; https://networking-docs.nvidia.com/rdmaawareprogramming |
| PFC, IEEE 802.1Qbb | Approved 2011-06-16. An amendment of 802.1Q, whose active edition is 802.1Q-2022. | https://1.ieee802.org/dcb/802-1qbb/; https://standards.ieee.org/ieee/802.1Q/10323/ |
| ETS and DCBX, IEEE 802.1Qaz | Approved 2011-06-16. The page describes ETS; DCBX appears there only in the archived presentations of the same project (DCBX overview, DCBX MIB). | https://1.ieee802.org/dcb/802-1qaz/ |
| ECN, RFC 3168 | In force; updated by RFC 4301, 6040, 8311, 9768 | https://www.rfc-editor.org/info/rfc3168/ |
| DCQCN | **A paper, not a standard**: "Congestion Control for Large-Scale RDMA Deployments", ACM SIGCOMM 2015 | https://www.microsoft.com/en-us/research/publication/congestion-control-for-large-scale-rdma-deployments/ |
| **Ultra Ethernet** | **Specification 1.1, October 12, 2026** (1.0: June 11, 2025). Later than the topics: context. | https://ultraethernet.org/specification-history/ |
| iSCSI, RFC 7143 | In force; replaces RFC 3720 | https://www.rfc-editor.org/info/rfc7143/ |
| NVMe, NVMe over Fabrics, NVMe/TCP | As of August 4, 2026: Base 2.4, TCP transport 1.3, RDMA transport 1.3 | https://nvmexpress.org/specification/tcp-transport-specification/ |
| FC-NVMe | INCITS standard; FC-NVMe-3 "in progress" in a 2025 SNIA presentation, state today unknown [WS] | https://www.snia.org/sites/default/files/2025-09/SNIA-SDC25-Johnson-Jones-What-you-need-to-know-about-the-Future.pdf |
| Fibre Channel speeds | 8, 16, 32, 64GFC, then 128GFC (market 2024); 256GFC planned. The FCIA page dates from July 2023. | https://fibrechannel.org/roadmap/ |
| INCITS T11 | Renamed: "INCITS/Fibre Channel was formerly known as INCITS/T11 until January 2022." | https://www.incits.org/committees/t11 |
| VXLAN, RFC 7348 | In force, no update listed | https://www.rfc-editor.org/info/rfc7348/ |
| EVPN, RFC 7432 and 8365 | In force. 7432 updated by RFC 8584, 9161, 9572, 9573, 9746; 8365 by 9746. | https://www.rfc-editor.org/info/rfc7432/; https://www.rfc-editor.org/info/rfc8365/ |
| Graceful restart | BGP RFC 4724 (updated by 8538); OSPFv2 RFC 3623; OSPFv3 RFC 5187. **IS-IS: RFC 5306 is obsolete, use RFC 8706.** | https://www.rfc-editor.org/info/rfc4724/; https://www.rfc-editor.org/info/rfc3623/; https://www.rfc-editor.org/info/rfc8706/ |
| LACP, IEEE 802.1AX | Active edition 802.1AX-2020, amendment 802.1AXdz-2025 | https://standards.ieee.org/ieee/802.1AX/6768/ |
| NETCONF, RESTCONF, YANG 1.1 | RFC 6241, 8040, 7950, all in force | https://www.rfc-editor.org/info/rfc6241/; https://www.rfc-editor.org/info/rfc8040/; https://www.rfc-editor.org/info/rfc7950/ |
| gNMI | OpenConfig specification, on GitHub; not an IETF standard | https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md |

### 3.6 Coverage of each topic by a public Cisco design guide or white paper

**Yes** = a design guide or white paper treats it. **Partly** = treated in part, or old. **Guide only** = a product or configuration guide, no design document found. No page was read in full.

| Topic | Covered? | Page |
|---|---|---|
| 1.1.a applications and uses | Partly | `TD/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html` (**`BP`**; March 29, 2024) [WF]; use cases: R-cisco-21 |
| 1.1.b training and inference | Yes | `BP` [WF] |
| 1.1.c GPUs, DPUs / SmartNICs | Partly | AI POD training design guide `TD/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html` (R-cisco-21); DPUs in switches: R-cisco-20 §3 |
| 1.1.d network requirements | Yes | `TD/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html` (October 23, 2025) [WF]; `BP` |
| 1.1.e operational sustainability | Partly | https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html (2022; PUE figure, no definition) (R-cisco-21) |
| 1.2.a RoCEv2 | Yes | `BP`; AI challenges paper above |
| 1.2.b Ethernet | Yes | `BP`; `PC/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html` (R-cisco-21) |
| 1.2.c InfiniBand | Partly | `BP`: InfiniBand needed a separate network. No neutral Cisco comparison: the AI clusters paper is a vendor claim. |
| 1.2.d RDMA | Yes | `BP` |
| 1.3.a endpoint mobility | Yes | `TD/dcn/whitepapers/cisco-vxlan-bgp-evpn-design-and-implementation-guide.html` (**`EVPN`**; June 13, 2025) [WF] |
| 1.3.b redundancy | Yes | `EVPN`; `TD/dcn/whitepapers/nx-os_high_availability.html` (August 19, 2025; ISSU, SSO, vPC) [WF] |
| 1.3.c convergence | Partly | vPC guide (1.3.e, old); `EVPN` for the underlay |
| 1.3.d services insertion | Yes | `ACI/white-paper-c11-739971.html` (PBR service graph, **December 7, 2026**; Go-To, Go-Through, one-arm, two-arm) [WF] |
| 1.3.e vPC and LACP | Yes, old | https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf (March 2021); vPC fabric peering in `EVPN` |
| 1.4.a IP mobility | Yes | `EVPN` (distributed anycast gateway) |
| 1.4.b graceful restart, NSF | **Guide only** | `TD/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html` [WF]: stateful restart (NSR) is tried first, then graceful restart (NSF), grace period 60 s |
| 1.4.c convergence | Partly | `EVPN`; BFD in the same OSPFv2 chapter |
| 1.4.d services insertion | Yes | PBR paper above; NX-OS ePBR `PC/switches/nexus-9000-series-switches/layer4-layer7-service-redir-ply-based-redir-wp.html` (2021) [WS]; `TD/dcn/whitepapers/cisco-vxlan-multi-site-and-service-node-integration.html` (January 29, 2024) [WS] |
| 1.4.e VRF lite | Yes | `EVPN` (border leaf) |
| 1.5 QoS for lossless Ethernet | Yes | `BP` (ECN first, PFC as fail-safe, watchdog; **it does not mention ETS**); NX-OS QoS chapters in R-cisco-21 §3.3 |
| 1.6 interconnection with VXLAN EVPN | Yes | Multi-Site paper (§3.2); vPC border gateways `PC/switches/nexus-9000-series-switches/whitepaper-c11-742114.html` (2021) [WS]; Nexus One paper |
| 1.7.a in-band, out-of-band | Yes | `TD/dcn/whitepapers/nextgen-oob-datacenter-mgmt-nw-with-evpn-vxlan.html` (June 23, 2022, NDFC 12) [WS]; `TD/dcn/nd/4x/articles-431/configuring-inband-management-and-out-of-band-pnp.html` |
| 1.7.b active/active, recovery site | Partly | ACI Multi-Pod and Multi-Site papers (§3.2); `TD/unified_computing/ucs/UCS_CVDs/flexpod_esxi67_n9k_aci_metrocluster_design.html` (old) [WS]. No general disaster recovery guide found: take RPO/RTO from a neutral source. |
| 1.7.c Nexus Dashboard | Yes | Nexus One paper; Nexus Dashboard articles (4.4) |
| 1.8 segmentation, VXLAN and ACI | Yes | GPO paper (§3.2); `TD/dcn/whitepapers/cisco-aci-esg-design-guide.html` (R-cisco-14); Nexus One paper |
| 2.1.a redundancy | Partly | FlashStack X-Series design guide (**`FS`**, see 3.1) |
| 2.1.b bandwidth | Partly | `FS` (IFM uplinks, VIC bandwidth); 6600 data sheet |
| 2.1.c fabric interconnect mode, Ethernet | Yes, old | https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/unified-computing/whitepaper_c11-701962.html [WS]; IMM: `IH/resources/domain_policies` (Switch Control policy; changing the mode reboots the fabric interconnect) |
| 2.2.a bandwidth | Partly | data sheets (§3.1); SAN design paper (3.3) |
| 2.2.b fabric interconnect mode, FC | **Guide only** | `TD/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-direct-attached-storage.html` [WS]; `IH/resources/domain_policies` |
| 2.2.c direct-attached storage | **Guide only** | same guide [WS]: FC storage ports need FC switch mode. Appliance ports need Ethernet end-host mode [WS]: `TD/unified_computing/ucs/x-series-direct/hw/s9108/install/ucs-x-series-direct-9108-100g/m-connecting.html` |
| 2.3.a service profiles | **Guide only** | `TD/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_guide_6_0/m-service-profiles.html` [WS]; `IH/configure/servers` |
| 2.3.b Ethernet adapter policies | Yes | `PC/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ether-fabric-wp.html`; `victuning-wp.html` (same folder) [WS]; `IH/resources/server_policies` |
| 2.3.c FC adapter policies | Partly | https://www.cisco.com/c/dam/en/us/solutions/collateral/data-center-virtualization/unified-computing/guide-c07-730811.pdf (fNIC tunables) [WS]; `IH/resources/server_policies` |
| 2.4 UCS-X design options | Yes | `FS`; `PC/servers-unified-computing/ucs-x-series-modular-system/flex-pod-datacenter-ucs-intersight.html` [WS]; data sheets (§3.1) |
| 2.5 compute for AI/ML | Yes | AI POD training design guide (1.1.c) |
| 3.1 iSCSI (multipathing, addressing) | Partly | **`FS`** = `TD/unified_computing/ucs/UCS_CVDs/flashstack_vsi_xseries_70u2_design.html` (updated July 19, 2023) [WF]: one VLAN and one vNIC per fabric (A/B), MTU 9000, round robin, few hops, iSCSI not routed. **IP pools and port binding are not in the parts returned**: see `TD/unified_computing/ucs/UCS_CVDs/flashstack_vsi_vmware_vsphere_70.html` [WS]. |
| 3.2.a FC QoS | **Guide only** | MDS QoS chapter (§3.3) |
| 3.2.b iSCSI QoS | Partly | `FS`: storage traffic may need priority over vMotion traffic |
| 3.3.a port types | **Guide only** | MDS interfaces chapter (§3.3) |
| 3.3.b ISL | Yes, old | `https://www.cisco.com/c/dam/en/us/td/docs/dcn/whitepapers/design-a-reliable-and-highly-available-fibre-channel.pdf` (© 2017, 50 pages): core-edge recommended |
| 3.3.c oversubscription | Yes, old | same paper; slow drain: `congestion_avoidance_isolation.html` in the MDS interfaces guide [WS] |
| 3.4 storage options | Yes | same paper; `PC/switches/nexus-9000-series-switches/white-paper-c11-743772.html` (NVMe-oF, June 2020); `TD/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html` (February 1, 2023) |
| 4.1.a Intersight | Partly | Intersight data sheet (§3.1); Help Center |
| 4.1.b REST API, NX-API | **Guide only** | `TD/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x.html` (**`PG`**, R-cisco-20) |
| 4.1.c model-driven programmability | Yes, old | `PC/switches/nexus-9000-series-switches/white-paper-c11-741518.html` (2018); `white-paper-c11-744191.html` (gNMI, 2020), same folder [both seen in Cisco's list, not opened]; `PG` |
| 4.1.d Ansible | **Guide only** | `PG`; docs.ansible.com |
| 4.1.e Python | **Guide only** | `PG` |
| 4.1.f Terraform CLI | **Guide only** (not Cisco) | https://developer.hashicorp.com/terraform/cli/commands |
| 4.2.a service profile templates | **Guide only** | service profiles chapter (2.3.a) [WS]: initial and updating templates; `IH/configure/servers` |
| 4.2.b vNIC templates | **Guide only** | `IH/resources/server_policies`; UCS Manager 6.0 guides |
| 4.2.c vHBA templates | **Guide only** | same |
| 4.2.d global and local policies | **Guide only** | `TD/unified_computing/ucs/ucs-central/cli-reference-manual/2-1/b_CiscoUCSCentral-CLI-Reference-Manual-Release2-1/b_CiscoUCSCentral-CLI-Reference-Manual-Release2-0_chapter_011.html` [WS] |
| 4.3 Intersight workflows | **Guide only** | `IH/orchestration/workflow_designer`; `IH/orchestration/configure` |
| 4.4 deployment with Nexus Dashboard | Partly | `TD/dcn/nd/4x/articles-431/` + `editing-fabric-settings-data-center-vxlan.html`, `working-with-fabric-designer.html`; in-band POAP `TD/dcn/whitepapers/cisco-ndfc-zero-touch-provisioning-using-inband-poap.html` (NDFC) [WS] |

Useful index: Cisco's list of Nexus 9000 white papers, with dates, https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/white-paper-listing.html [WF].

### 3.7 Retired or renamed since the topics were written (January 2025)

- **Intersight Cloud Orchestrator → Cisco Intersight Automation** (4.3). Keep the exam name, give the new one once.
- **UCS Manager: end of life announced** (2.1.c, 2.2.b, 2.3.a, 4.2). Still sold and supported today.
- **UCS 6400 fabric interconnects: end of sale 2026-12-22.** UCS B-Series: 2025-12-31.
- Nexus Dashboard Fabric Controller, Insights and Orchestrator: merged in Nexus Dashboard (1.7.c, 4.4).
- VIC 15231, 15238, 15428 replaced by 15230, 15237, 15427 (already before the topics, July 2024).
- Intersight Workload Optimizer: end of support 2026-11-30 [WS]. Not in the topics; do not use it.
- Later than the topics: Nexus One, ACI border gateway, Ultra Ethernet 1.0 and 1.1, X580p and X9516, 6600 fabric interconnects.
- No product **named** in the topics is retired.

## 4. Documentation hosts (step 6)

"Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that URL; the file was read, not edited. All URLs answered on 2026-12-23.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | design guides, white papers, product guides (all) | `EVPN` and other pages of §3 | yes |
| `intersight.com` | IMM policies, templates, workflows (2.x, 4.1.a, 4.2, 4.3) | https://intersight.com/help/saas/resources/server_policies (JavaScript, no text with `curl`) | yes (`/help/`, `/apidocs/`) |
| `developer.cisco.com` | Nexus Dashboard and NX-OS APIs (4.1.b, 4.4) | https://developer.cisco.com/docs/nexus-dashboard/v1/; https://developer.cisco.com/docs/nx-os/ (Chromium; no answer to `curl`) | yes |
| `docs.ansible.com` | collections (4.1.d) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/intersight/index.html | yes |
| `developer.hashicorp.com`, `registry.terraform.io` | Terraform CLI, providers (4.1.f) | https://developer.hashicorp.com/terraform/cli/commands; https://registry.terraform.io/providers/CiscoDevNet/intersight/latest | yes |
| `docs.python.org` | Python (4.1.e) | https://docs.python.org/3/ | yes |
| `www.openconfig.net`, `github.com`, `grpc.io` | gNMI, models (4.1.c) | https://www.openconfig.net/; gNMI specification (§3.5; 403 to `curl`, opens in Chromium); https://grpc.io/docs/ | yes |
| `www.rfc-editor.org` | iSCSI, VXLAN, EVPN, ECN, graceful restart, NETCONF | https://www.rfc-editor.org/info/rfc7143/ | yes |
| `1.ieee802.org`, `standards.ieee.org` | PFC, ETS, link aggregation (1.3.e, 1.5) | https://1.ieee802.org/dcb/802-1qbb/; https://standards.ieee.org/ieee/802.1AX/6768/ | yes |
| `nvmexpress.org` | NVMe-oF, NVMe/TCP (3.4) | https://nvmexpress.org/specifications/ | yes |
| `docs.nvidia.com`, `networking-docs.nvidia.com` | GPU and RDMA side (1.1, 1.2) | https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/index.html | yes |
| `infinibandta.org` | InfiniBand, RoCE (1.2.a, c, d) | https://infinibandta.org/ibta-specification/ | **no** |
| `fibrechannel.org` | FC speeds (3.3, 3.4) | https://fibrechannel.org/roadmap/ | **no** |
| `ultraethernet.org` | Ultra Ethernet (context, 1.2.b) | https://ultraethernet.org/specification-history/ | **no** |
| `www.incits.org` | Fibre Channel committee | https://www.incits.org/committees/t11 | **no** |
| `www.microsoft.com`, `conferences.sigcomm.org` | DCQCN paper (1.5) | https://conferences.sigcomm.org/sigcomm/2015/pdf/papers/p523.pdf | **no** |
| `blogs.cisco.com`, `galaxy.ansible.com` | context, collection versions | https://galaxy.ansible.com/ui/repo/published/cisco/nd/ | **no**, not needed |

**Suggested additions**, most useful first: `infinibandta.org` (1.2.c has no neutral accepted source), then `fibrechannel.org`. The others are optional: `BP` explains DCQCN. Without any addition, every topic can still be sourced, but InfiniBand only from Cisco and NVIDIA pages.

## Remaining doubts

- The number of questions, the passing score and the exact formats are not published.
- 2.1.b: "Bandwidth" (PDF) or "Bandwidth (oversubscription)" (LN page). Cover oversubscription.
- The end of v1.1 (2025-05-20) is inferred. The dates of a 2027 revision are an inference too.
- UCS Central: the product page lists no end-of-life notice, but the UCS Manager notice makes its future doubtful. Check again before writing 4.2.d.
- Fibre Channel: the current editions of the INCITS standards (FC-NVMe, FC-PI) were not confirmed on an INCITS page.
- The SAN design, vPC, NVMe-oF and fabric interconnect mode papers date from 2022 or earlier: take the principles, not the models or limits.
- Pages marked [WS] must be opened before they are cited, above all those for 2.1.c, 2.2.b–c, 2.3, 3.1 (addressing) and 4.2.
- Nexus Dashboard 4.3.1 and NX-OS 10.7(1)F are less than two weeks old: check whether newer guides exist before writing 4.4.
