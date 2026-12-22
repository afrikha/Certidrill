# R-cisco-21 — Official facts and exam topics for 300-640 DCAI (CCNP Data Center concentration exam)

Research date: 2026-12-22. All pages and PDFs below were read on that date, except where a row says otherwise. Quotes are verbatim.
Method: Learning Network (LN) pages and the Intersight Help Center only render with JavaScript: they were rendered with headless Chromium (Playwright); the four domains of the topics page were expanded. `www.cisco.com` pages were read with plain `curl`. Rule 7 of `factory/BRIEF-CISCO.md` still applies: LN pages are not usable as course references.

**Access notes**
- `www.cisco.com` answered HTTP 403 to my first request (the CCNP Data Center certification page), which I had sent with a browser User-Agent. I did not fetch that page again: its quotes come from the copy R-cisco-19 downloaded the same day. The other pages were read with `curl`'s own default User-Agent, as R-cisco-14 advises, and answered 200.
- `github.com` (NVIDIA `nccl-tests`, `linux-rdma/perftest`), `www.iso.org` and `datacenters.lbl.gov` also answered 403. Not worked around; no fact below comes from them.
- One message of this task fetched two `www.cisco.com` pages instead of one (the AI/ML CVD and the Secure AI Factory FAQ). Both answered 200.

Exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-640 DCAI v1.0 | `factory/sources/cisco/300-640-v1.0.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-640-DCAI-v1.0_2025Nov5.pdf |

Verified: I downloaded the PDF again and the extracted text is **byte-identical** to the saved file, so it was not rewritten. The PDF is the link "Download Complete List of DCAI Exam Topics in PDF Format" on the LN page. Metadata: created 2025-10-16, modified 2025-11-05, 2 pages; footer "2025 Cisco Systems, Inc. This document is Cisco Public.". The expanded LN page shows the same domains, weights, topics and sub-topics.

## Certidrill code: `dcai`

Title and acronym are the same everywhere: "300-640 DCAI / Implementing Cisco Data Center AI Infrastructure". `dcai` is already in the cisco `catalogOrder` of `lib/vendors.ts`.

## 0. Versions (step 1)

**Current version: v1.0, the first and only one. No new version, renaming or retirement is announced.** A candidate sits v1.0 on 2026-12-22, and still v1.0 in early 2027.

| Source | Quote |
|---|---|
| LN certification roadmaps, Data Center tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=3 | "300-640 DCAI v1.0 / Introduced February 3, 2026 / Exam Topics". No release notes link, no later DCAI entry, no last date. |
| LN exam-topics page: https://learningnetwork.cisco.com/s/dcai-exam-topics | "300-640 DCAI v1.0 Exam Topics / First date to test is February 3, 2026" |
| Exam topics PDF (above) | "Implementing Cisco Data Center AI Infrastructure v1.0 (300-640)" |
| LN AIBIZ/AITECH page: https://learningnetwork.cisco.com/s/cisco-aibiz-aitech (R-cisco-19 copy, same day) | "February 9, 2026 – First date to test for Implementing Cisco Data Center AI Infrastructure (300-640 DCAI)." |
| LN blog, same text: https://learningnetwork.cisco.com/s/blogs/a0DQO0000063tAz2AI/new-cisco-ai-training-and-certification-programs | "February 9, 2026 – First date to test for Implementing Cisco Data Center AI Infrastructure (300-640 DCAI)." |
| LN announcement: https://learningnetwork.cisco.com/s/question/0D5Kd0000CIUykUKQT/new-ai-training-and-certification-offers-from-cisco | "The DCAI exam goes live on February 9, 2026." |
| Cisco learning blog: https://blogs.cisco.com/learning/build-the-future-of-ai-with-dcai-certification | "Testing for the 300-640 DCAI certification exam begins February 9, 2026." |
| Cisco learning blog (Cisco Live Amsterdam): https://blogs.cisco.com/learning/lead-the-ai-era-meet-learn-with-cisco-at-cisco-live-amsterdam-2026 | "Implementing Cisco Data Center AI Infrastructure (300-640 DCAI) exam begins February 9, 2026." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dcai.html | "300-640 DCAI / Implementing Cisco Data Center AI Infrastructure". No version, date or retirement notice. |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html (R-cisco-19 copy, same day) | "CCNP Data Center / 300-640 DCAI / Implementing Cisco Data Center AI Infrastructure / English". No version. |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html (R-cisco-19 copy, same day) | No DCAI entry. |
| Career path PDF (R-cisco-19 copy, "26CS6409-3 10/26") | Lists "300-640 DCAI" with no note. |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 (R-cisco-19 copy, same day) | No DCAI entry; the CCNP Data Center section lists only DCCOR and DCACI books. |

- **First test date: two dates, not reconciled by Cisco.** The two reference pages (roadmap, topics page) say **2026-02-03**; five announcements (three LN pages, two blog posts) say **2026-02-09**. Suggested wording: "available since February 2026". It makes no difference for today's candidates.
- **Last date of v1.0:** not announced.
- **Newer version:** not found on any page of the table or in web searches restricted to Cisco sites. The guessed names `300-640-DCAI-v1.1.pdf` and `…-v2.0.pdf` return 403, as non-existent files do on that host.
- **Notice period:** roadmaps FAQ: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The yearly cycle quoted in R-cisco-19 gives Data Center "Q2: New blueprints published / Q3: Updated exam go live". So a change before about 2027-03-22 would contradict the notice rule, and the cycle points to Q3 2027. Inference, not a Cisco statement.

## 1. Facts (v1.0)

Certification page (R-cisco-19 copy, same day): https://www.cisco.com/site/us/en/learn/training-certifications/certifications/datacenter/ccnp-data-center/index.html. Other links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Data Center AI Infrastructure v1.0 (300-640 DCAI) | PDF title |
| Description (PDF, LN) | "Implementing Cisco Data Center AI Infrastructure v1.0 (DCAI 300-640) is a 90-minute examination associated with the CCNP Data Center Certification. This exam certifies a candidate's knowledge in the design, implementation, monitoring, and troubleshooting of AI infrastructure, including network, compute, storage, and orchestration solutions. The courses, Operate and Troubleshoot AI Solutions on Cisco Infrastructure (DCAIAOT) and AI Solutions on Cisco Infrastructure Essentials (DCAIE), help candidates prepare for this exam." | PDF |
| Description (exam page) | "Implementing Cisco Data Center AI Infrastructure (300-640 DCAI) is a 90-minute exam that tests your knowledge of design, implementation, monitoring, and troubleshooting AI infrastructure, including network, compute, storage, and orchestration solutions." | exam page |
| Duration | 90 minutes | exam page "Duration 90 minutes"; certification page "Duration: 90 minutes" |
| Languages | **English only. Not offered in French.** | exam page "Languages English"; certification page "Languages: English"; exam list "English" |
| Price | US$300 or Cisco Learning Credits | exam page "$US300, or use Cisco Learning Credits"; certification page "Cost: $US300, or use Cisco Learning Credits" |
| Question formats | performance-based items possible; no list of formats for DCAI | LN topics page: "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." (The usual "performance-based questions, multiple choice, and drag-and-drop" sentence is not on this page.) |
| Results | pass/fail | certification page "Grading is pass/fail and results are available online within 48 hours" |
| Questions / passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Domains / weights | 1.0 AI Fundamentals and Applications 20%; 2.0 AI Infrastructure Components and Architecture 30%; 3.0 AI Infrastructure Deployment and Data Management 30%; 4.0 AI Infrastructure Operations and Troubleshooting 20% | PDF and LN page |
| Topics | **18 topics x.y and 35 lettered sub-topics** (my count) | table below |
| First / last test date | February 2026 (§0); last: not announced | §0 |
| What it earns | Cisco Certified Specialist – Data Center AI Infrastructure; concentration exam of CCNP Data Center (with the core exam 350-601 DCCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist - Data Center AI infrastructure certification, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Data Center certification. Passing this exam also can be used towards your recertification goals." |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years", "This exam can be used toward recertification"; LN: "Candidates will earn 40 Continuing Education (CE) credits for successfully passing the exam." |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco` |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 AI Fundamentals and Applications | 20% | 1.1–1.6 (6) | 1.1.a–d, 1.4.a–d, 1.5.a–f, 1.6.a–c (17) |
| 2.0 AI Infrastructure Components and Architecture | 30% | 2.1–2.5 (5) | none (0) |
| 3.0 AI Infrastructure Deployment and Data Management | 30% | 3.1–3.3 (3) | 3.1.a–d, 3.2.a–f, 3.3.a–d (14) |
| 4.0 AI Infrastructure Operations and Troubleshooting | 20% | 4.1–4.4 (4) | 4.3.a–d (4) |

Notes on the text:
- Domain 3 weighs 30% on only 3 topics, all "Configure" or "Deploy": it needs CLI, policy and GUI-level facts. Domain 2 is all "Evaluate … based on AI workload requirements": stems should give requirements and ask for a choice. Domain 1 is all "Describe".
- 3.1 reads "using Cisco Data Center" (sic, no product after it).
- Domain 3 is named "… and **Data Management**", but no topic covers data management. Do not invent one.
- 3.2 mixes server policies (power, storage, LAN connectivity) and domain policies (NTP, system QoS); in Intersight they belong to different profiles.
- **InfiniBand, NVSwitch, WRED, PFC watchdog, dynamic load balancing by name, MDS, PUE figures, Kubernetes, OpenShift, Run:ai and every benchmark name are absent from the topics.** They are ways to teach 1.5, 2.x, 3.1, 4.1, not exam wording. "Power usage effectiveness" (2.4) and "NVLink" (1.5.b) are named.
- The LN page also says "NOTE: DCAI training combines content from DCAIOT and DCAIE"; the course acronym everywhere else is DCAIAOT.

## 2. Differences (step 4)

Only v1.0 exists: no current/new comparison.

**Topics shared with 350-601 DCCOR v1.2** (`factory/sources/cisco/350-601-v1.2.txt`). No topic has the same wording. Subject overlaps (my reading):

| DCAI v1.0 | DCCOR v1.2 |
|---|---|
| 1.4.a–b Cloud, Hybrid | 1.6 Describe Cloud service and deployment models (NIST 800-145) |
| 1.5.f SAN, Fibre Channel, Block and File; 2.3 storage | 3.1 Implement Fibre Channel; 3.2 network storage systems such as NFS and iSCSI |
| 2.1 network deployment; 3.1 (PFC, ECN, ETS, RoCEv2, QoS, load distribution) | 4.3 Describe high-performance network enabling technologies for AI in data center infrastructure (the only AI topic: describe there, evaluate and configure here) |
| 2.2 compute; 3.2 UCS domain profiles and policies | 2.1 UCS Rack Servers; 2.2.c network management (…QoS); 2.2.d storage management; 2.3 UCS-X in Intersight Managed Mode |
| 3.3.a, 4.2 Nexus Dashboard | 1.9, 1.11, 3.4, 4.2.d Nexus Dashboard |
| 3.3.b APIC | 1.4 Apply ACI concepts |
| 3.3.d, 4.2 Intersight | 2.6, 4.2.g Intersight |
| 4.3.a Operational telemetry | 1.10 network assurance concepts such as streaming telemetry |

Not in DCCOR: 1.1–1.3, 1.4.c–d, 1.5.b–d, 1.6 (all), 2.4, 2.5, 3.3.c Hyperfabric, 4.1 benchmarks, 4.3.d log correlation, 4.4 as an AI topic.

## 3. Names and versions checked (step 5)

`…/td/docs/` = `https://www.cisco.com/c/en/us/td/docs/`; `…/collateral/` = `https://www.cisco.com/c/en/us/products/collateral/`. "(R-10)" and "(R-14)" = checked for R-cisco-10 (2026-12-15) and R-cisco-14 (2026-12-22), not fetched again.

### 3.1 Cisco AI solutions and management

| Name in topics | Current name and state | Page |
|---|---|---|
| AI PODs (1.6.a) | **Cisco AI PODs**, now "the foundation of the Cisco Secure AI Factory" (with NVIDIA). The FAQ gives two types: "Workload PODs: run AI workloads such as model training, optimization, and inferencing" and "Services PODs: deliver essential shared capabilities—including security, observability, and data services". | `…/collateral/servers-unified-computing/ucs-x-series-modular-system/ai-pods-ds.html` ("Updated: April 15, 2026"); https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/secure-ai-factory-nvidia-faq.html ("Updated: October 12, 2026") |
| AI Canvas (1.6.b) | **Cisco AI Canvas**, "an integrated part of Cisco Cloud Control rather than in the individual products themselves" (moved to Controlled Availability, blog of 2026-06-02). Cloud Control: "generally available for U.S. customers" (2026-08-25); it connects Nexus Dashboard, Nexus Hyperfabric and Intersight among others. **No page found says AI Canvas itself is generally available**; the 2026-12-15 notes still mention "Controlled Availability customers" for some Canvas functions. | https://blogs.cisco.com/ai/ai-canvas-controlled-availability; https://blogs.cisco.com/ai/cisco-cloud-control-us-general-availability; `…/td/docs/ai/cisco-cloud-control/release-notes/cisco-cloud-control-release-notes.html` ("Updated: December 15, 2026"): citable |
| Hyperfabric AI (1.6.c), Hyperfabric (3.3.c) | **Cisco Nexus Hyperfabric**. The data sheet is now titled "AI Solutions with Cisco Nexus Hyperfabric", with two options: "Cloud-managed networking connecting to any AI server and storage platform" and "Full-stack infrastructure option" (UCS servers with NVIDIA GPUs, partner storage such as VAST Data). Cloud-hosted controller; "Premier" tier for the full stack. "The operating model offers an on-premises approach with Cisco Nexus Dashboard and a cloud managed approach with Cisco Nexus Hyperfabric". | `…/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-ds.html` ("Updated: December 2, 2026") |
| Nexus Dashboard (3.3.a, 4.2) | **Cisco Nexus Dashboard**, one unified product, latest **4.3.1x** (2026-12-10). Fabric Controller, Insights and Orchestrator are no longer separate services (R-14). | `…/td/docs/dcn/nd/4x/release-notes/cisco-nexus-dashboard-release-notes-431.html` |
| — its AI features | Fabric types AI Data Center Routed, AI Data Center VXLAN, External AI; "In Nexus Dashboard 4.3.1, AI monitored is available as a fabric type." AI QoS and queuing policies by link speed, PFC watchdog and DLB mode in the fabric settings; adaptive routing with NVIDIA SmartNICs. AI job monitoring (Slurm integration, DCGM Exporter on the GPU servers), now with "server-NIC metrics such as CRC errors, discards, bandwidth, NACKs, CNPs, operational state, and link speed alongside GPU and switch-interface data". MCP server towards Cloud Control. | release notes above; `…/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html`; Slurm: `…/articles-431/working-with-integrations.html` (seen in search results, not fetched) |
| APIC (3.3.b) | **Cisco Application Policy Infrastructure Controller**; latest 6.3(1), 2026-12-18; guides at 6.2(x) (R-14). For AI: RoCEv2 QoS (WRED, ECN, PFC). "RoCEv2 supports only Cisco ACI QoS Level 1 or 2 inside the fabric."; DSCP-based PFC since 6.1(4); ECN buffer tuning since 6.2(2). | `…/td/docs/switches/datacenter/aci/apic/sw/kb/Cisco-APIC-and-QoS.html` ("Updated: April 19, 2026") |
| Intersight (3.3.d, 4.2) | **Cisco Intersight**. GPU metrics exist (memory utilization, power consumption, PCIe link, RX/TX bytes); "Certain GPU metrics are available only when the GPU drivers are installed on the host system." Power Groups set a common power budget. | https://intersight.com/help/saas/monitoring/monitoring_supported_metrics/monitoring_supported_metric; https://intersight.com/help/saas/configure/power_groups |
| Policies of 3.2 | Same names in Intersight: server **Power Policy** (Power Profiling, Power Priority, Power Restore, Processor Package Power Limit), **Storage Policy** (drive groups, virtual drives, M.2 RAID), **LAN Connectivity Policy** with Ethernet Network, Adapter and QoS policies (RoCE is in the **Ethernet Adapter Policy**); **UCS Domain Profile** with **NTP Policy** (1 to 4 servers) and **System QoS Policy** (Platinum, Gold, Silver, Bronze, Best Effort, Fibre Channel; "Allow Packet Drops"). | https://intersight.com/help/saas/resources/server_policies; https://intersight.com/help/saas/resources/domain_policies; https://intersight.com/help/saas/configure/fabric_interconnects |

**Trap:** the "Configuring Server Policies" chapter of the Intersight Managed Mode guide on www.cisco.com is now empty: "Effective immediately, the Cisco Intersight Managed Mode Guide will be maintained exclusively in Intersight Help Center". The domain policies and server profiles chapters still have text dated August 22, 2025. For 3.2, cite the Help Center.

### 3.2 GPU servers

| Model | State on 2026-12-22 |
|---|---|
| UCS C885A M8 | Listed "Available", **but every GPU option with a notice is past its last order date**: NVIDIA HGX H100 (notice 2025-04-25; its dates were not read), H200 and AMD MI300X (last order **2026-06-25**), AMD MI350X (last order **2026-10-15**). No page was found that shows a GPU option still orderable. |
| UCS C880A M8 | "Available", NVIDIA HGX B300; the replacement Cisco names for H200 and MI300X. |
| UCS C845A M8 | "Available", NVIDIA MGX design with 2 to 8 PCIe GPUs; the replacement named for MI350X (AMD MI350P GPUs). RTX PRO 6000 and 4500 options seen in the data-sheet search result, not fetched. |
| UCS C885L M8 | "Available" since 2025-07-14; its data sheet was not read. |
| UCS X-Series | X210c M8, X215c M8, X410c M8 compute nodes; GPUs in the **X580p PCIe Node** (up to 4 of H200 NVL, L40S, RTX PRO 6000 Blackwell or RTX PRO 4500 Blackwell) through the **X9516 X-Fabric** module, in Intersight Managed Mode. |
| Rack scale | NVIDIA GB300 NVL72 in the Hyperfabric data sheet: "18 compute trays (72x Blackwell GPUs, 36x Grace CPUs), 9 NVLink switch trays". |

Pages: status list https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-c-series-rack-servers/series.html; notices list https://www.cisco.com/c/en/us/products/servers-unified-computing/ucs-c-series-rack-servers/eos-eol-notice-listing.html; `…/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c885a-m8-rs-nvidia-hgx-h200-gpus-eol.html` and `…/ucs-c885a-m8-rs-amd-mi350x-gpus-eol.html`; `…/collateral/servers-unified-computing/ucs-x-series-modular-system/ucs-x580p-pcie-node-ds.html` ("Updated: March 16, 2026"); X-Series nodes: https://intersight.com/help/saas/supported_systems/Intersight_Managed_Mode.
The AI PODs data sheet and the CVDs below still name the C885A with H100/H200: valid as an architecture example, not as "what to order today".

### 3.3 Switches, NX-OS and lossless Ethernet

| Subject | Confirmed | Page |
|---|---|---|
| Switch names | **Cisco N9000 Series** in newer pages, "Cisco Nexus 9000" in guides. CloudScale: 9332D-GX2B, 9364D-GX2A (used in the CVDs). Silicon One G200: N9364E-SG2, new N9364E-SG2X-O ("Graphene2_X (G200_X) network processor"). N9364E-SP2 for scale-across. NVIDIA Spectrum-4: **N9100 Series**, N9164E-NS4-O. The Hyperfabric data sheet gives the N9364E-SG2X-O as "Direct replacement for legacy 6100-64ED" and plans N9364F-SG3 (1.6T) for Vera Rubin. | Hyperfabric data sheet; 10.7(1)F release notes |
| Silicon One | G-Series "AI Scale Switch", P-Series, E-Series, K-Series, A-Series; G300 presented on the page. Do not state G300 switches as shipping: availability not confirmed. | https://www.cisco.com/site/us/en/products/networking/silicon-one/index.html |
| NX-OS release | **10.7(1)F, 2026-12-18, four days before this report** (new since R-cisco-10). Latest maintenance release: 10.6(4)M, 2026-08-17. The QoS guides read are 10.6(x), "Updated: April 27, 2026"; I did not look for 10.7(x) guides. Write for 10.6(x). | https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-release-notes-list.html; `…/td/docs/dcn/nx-os/nexus9000/107x/release-notes/cisco-n9000-series-nxos-release-notes-1071F.html` |
| PFC | `priority-flow-control mode { auto \| on \| off }`; network-qos policy with `pause pfc-cos 3`, applied by `service-policy type network-qos`; `show interface priority-flow-control` | `Q106/m-configuring-priority-flow-control.html` |
| PFC watchdog | `priority-flow-control watch-dog-interval { on \| off }` ("should be configured at global and also at an interface"); `priority-flow-control watch-dog interval` 100–1000 ms; `… watch-dog shutdown-multiplier` 1–10, default 1; `priority-flow-control auto-restore multiplier`; `show queuing pfc-queue`. No-drop queues only. Not supported on every platform: check the guide's list. | same page |
| WRED and ECN | `random-detect minimum-threshold … maximum-threshold … drop-probability … weight … ecn` in a queuing policy; ECN "marks packets instead of dropping them". "AFD and WRED cannot be applied at the same time." | `Q106/m-configuring-queuing-and-scheduling.html` |
| ETS (3.1.a) | Standard IEEE 802.1Qaz. **The NX-OS queuing chapter never uses the word ETS**: it configures `bandwidth percent`, `bandwidth remaining` and priority queues. Say so in the course. | same page; https://1.ieee802.org/dcb/802-1qaz/ ("802.1Qaz – Enhanced Transmission Selection") |
| Dynamic load balancing (3.1.d) | Layer 3 ECMP DLB: `hardware profile dlb` (needs a reload), `dlb-interface`, `flowlet-aging`, `mode [ flowlet \| per-packet \| policy-driven … ]` (default flowlet), static pinning; `hardware profile spectrum-x` for NVIDIA adaptive routing. From 10.5(1)F on CloudScale, 10.5(3)F on Silicon One. Some points differ by silicon: name the platform in a stem. | `…/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html` |
| RoCEv2 | "RDMA over Converged Ethernet"; RoCEv2 is routable over IP | CVD design guide (3.4), section on RoCEv2 |

`Q106` = `…/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x`.

**Values that differ between Cisco pages:** the RoCEv2 DSCP default in Nexus Dashboard was "26" in 4.2.1 and is "24-31" in 4.3.1, while the 2023 CVD uses "a DSCP value of 24 (CS3)"; the watchdog interval range is 101–1000 ms in Nexus Dashboard and 100–1000 ms in NX-OS. A question on a value must state the product and release.

### 3.4 Interconnects, storage, benchmarks, power, containers

| Subject | Confirmed | Page |
|---|---|---|
| NVLink, NVSwitch | Unchanged names. On the C885A: "GPUs are interconnected via NVIDIA NVLink, delivering 900 GB/s of bidirectional bandwidth per node" (CVD wording: NVIDIA's own page should be checked before using "per node"). | Everpure CVD below; https://www.nvidia.com/en-us/data-center/nvlink/ ("NVLink & NVLink Switch"); https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html (NVSwitch) |
| InfiniBand vs Ethernet | "Cisco’s RoCEv2-based AI clusters match or exceed InfiniBand-based MLPerf training submissions": a **vendor claim** (MLPerf Training v4.0, 64 H100). Do not make it a fact in a question. | `…/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html` ("Updated: June 4, 2025") |
| NVMe-oF, Fibre Channel, MDS | Cisco MDS 9000 Series, NX-OS 9.x guides (most dated March 2026); the SAN Analytics guide lists 9.4(5) and "Non-Volatile Memory Express (NVMe) analytics type". Hyperfabric AI supports "RDMA, NVMe Over Fabrics (NVMeoF)". | https://www.cisco.com/c/en/us/support/storage-networking/mds-9000-nx-os-san-os-software/products-installation-and-configuration-guides-list.html; `…/td/docs/dcn/mds9000/sw/9x/configuration/san-analytics/cisco-mds-9000-san-analytics-telemetry-streaming-configuration-guide-9x/new-and-changed-information.html` |
| Storage partners | NetApp, VAST Data, Hitachi Vantara, Nutanix, and **Pure Storage, renamed Everpure in February 2026** (seen in search results, among them the vendor's own release). The March 2026 CVD and the Intersight Help Center say Everpure; the October 2026 FAQ still says Pure Storage. | FAQ (3.1); CVD below |
| `ib_write_bw` | confirmed: "391 Gbps as the average bandwidth of the ib_write_bw test through a 400 Gbps interface" | AI clusters white paper; Everpure CVD |
| NCCL tests | confirmed: "AllReduce, AlltoAll, AllGather, and ReduceScatter operations" | same |
| MLPerf | confirmed (MLPerf Training). MLCommons' table now goes up to v6.1. | same; https://mlcommons.org/benchmarks/training/ |
| fio | confirmed, but for **server disk I/O**, not in the two AI POD guides searched | `…/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c240-m6-rack-server-disk-io-characterization-wp.html` ("Updated: October 7, 2021") |
| gdsio (GPUDirect Storage) | the storage test used in the FlexPod AI POD guide | FlexPod CVD below |
| PUE | "our largest data center is designed to operate below 1.35 Power Usage Effectiveness (PUE)". Definition (total facility energy / IT equipment energy) **not found stated on a Cisco page**. | https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html ("Updated: November 30, 2022") |
| Kubernetes, OpenShift | "Supported options include Red Hat OpenShift, Nutanix Kubernetes Platform (NKP), and upstream open-source Kubernetes." The Everpure CVD validated OpenShift 4.18.26; Red Hat documentation pages exist up to 4.22 at least. | FAQ (3.1); Everpure CVD |
| Run:ai | Now **NVIDIA Run:ai** (documentation on `run-ai-docs.nvidia.com`; `docs.run.ai` redirects there). The only Cisco page on it is a white paper of March 22, 2024; the FAQ, the data sheet and the two deployment guides do not mention it. The DCAI blog names it: "specialized AI orchestration platforms like Run:ai". | `…/collateral/servers-unified-computing/ucs-x-series-modular-system/run-ai-ucs-converged-infra-wp.html` |
| Slurm, NVIDIA Base Command Manager, Splunk | Slurm and BCM 10 in the FlexPod guide; Splunk for AI POD observability | FlexPod CVD; FAQ |

**Validated designs (CVD) for AI**

| Guide | Date | URL |
|---|---|---|
| Cisco AI POD for Enterprise Training and Fine-Tuning Design Guide | January 2026 | `…/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html`: **best single source for domain 2** (backend and frontend fabrics, scale units, RoCEv2, load balancing) |
| … with Everpure Deployment Guide | March 2026 | `…/UCS_CVDs/cisco_aipod_pure.html` (NX-OS 10.4(5), H200, OpenShift, NCCL, `ib_write_bw`, MLPerf) |
| FlexPod with Cisco AI POD Deployment Guide | February 2026 | `…/UCS_CVDs/flexpod_aipod_training_manual.html` |
| Cisco AI POD with VAST Data Deployment Guide | not fetched | `…/UCS_CVDs/cisco_aipod_vast_data.html` |
| CVD for Data Center Networking Blueprint for AI/ML Applications | June 6, 2023 | `…/td/docs/dcn/whitepapers/cvd-for-data-center-networking-blueprint-for-ai.html`: good CLI examples, but **NDFC 12.1.2e and NX-OS 10.2/10.3** |
| List of data center networking designs | no date | https://www.cisco.com/site/us/en/solutions/cisco-validated/networking/data-center/index.html (the old `…/design-zone/ai-ready-infrastructure.html` redirects here) |

**Retired or renamed since the topics were written (October–November 2025):** C885A M8 GPU options past last order; "Hyperfabric AI" now "AI Solutions with Cisco Nexus Hyperfabric"; Cisco 6100 Hyperfabric switches called "legacy" in the data sheet; AI Canvas moved into Cisco Cloud Control; Pure Storage → Everpure; Intersight Managed Mode guide moved to the Help Center; NX-OS 10.7 and Nexus Dashboard 4.3 released. No product named in the topics is retired.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-22. "Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that URL; the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | NX-OS, Nexus Dashboard, APIC, UCS, MDS guides, CVDs, data sheets (all) | pages of §3 | yes |
| `intersight.com` | policies and profiles (3.2), monitoring (4.2, 4.3), telemetry API | https://intersight.com/help/saas/resources/server_policies ("Configuring UCS Server Policies — Intersight SaaS Help Center"); https://intersight.com/apidocs/introduction/hw-gpu/ | yes (`/help/`, `/apidocs/`). JavaScript-rendered: `curl` returns no text. |
| `developer.cisco.com` | Nexus Dashboard and APIC APIs | https://developer.cisco.com/docs/nexus-dashboard/v1/ ("Introduction - Nexus Dashboard API v1, Release 4.2 and later - Cisco DevNet"); https://developer.cisco.com/docs/apic-rest-api-configuration-guide/introduction/. `…/docs/intersight/` and `…/docs/hyperfabric/` redirect to the DevNet home page. | yes |
| `help.splunk.com` | AI POD observability (4.2, 4.3) | https://help.splunk.com/en ("Splunk Docs - Home") | yes |
| `docs.ansible.com`, `registry.terraform.io` | Intersight automation (optional) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/intersight/index.html; https://registry.terraform.io/providers/CiscoDevNet/intersight/latest | yes |
| `www.rfc-editor.org`, `csrc.nist.gov` | ECN (3.1.a), cloud models (1.4, 2.5) | https://www.rfc-editor.org/info/rfc3168/; https://csrc.nist.gov/pubs/sp/800/145/final | yes |
| `docs.nvidia.com` | GPU Operator, MIG, NCCL, DCGM, GPUDirect Storage, Fabric Manager (1.5, 2.2, 4.1, 4.3) | https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/index.html; https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/index.html; https://docs.nvidia.com/datacenter/dcgm/latest/index.html | **no** |
| `www.nvidia.com` | NVLink (1.5.b) | https://www.nvidia.com/en-us/data-center/nvlink/ | **no** |
| `run-ai-docs.nvidia.com` | NVIDIA Run:ai (1.5.d) | https://run-ai-docs.nvidia.com/ | **no** |
| `kubernetes.io` | GPU scheduling (1.5.c–d) | https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/ ("Schedule GPUs") | host yes, **this path no** (only two security paths) |
| `docs.redhat.com` | OpenShift (1.5.c–d) | https://docs.redhat.com/en/documentation/openshift_container_platform/4.22 | **no** |
| `1.ieee802.org` | PFC 802.1Qbb, ETS 802.1Qaz (3.1.a) | https://1.ieee802.org/dcb/802-1qbb/; https://1.ieee802.org/dcb/802-1qaz/ | **no** (`standards.ieee.org` is accepted; its page for these standards was not fetched) |
| `mlcommons.org` | MLPerf (4.1) | https://mlcommons.org/benchmarks/training/ | **no** |
| `fio.readthedocs.io` | fio (4.1) | https://fio.readthedocs.io/en/latest/fio_doc.html | **no** |
| `nvmexpress.org` | NVMe, NVMe-oF (1.5.f, 2.3) | https://nvmexpress.org/specifications/ | **no** |
| `infinibandta.org` | InfiniBand, RoCE (3.1.b) | https://infinibandta.org/ibta-specification/ | **no** |
| `slurm.schedmd.com` | Slurm (1.5.d, 4.2) | https://slurm.schedmd.com/overview.html | **no** |
| `www.thegreengrid.org`, `www.energystar.gov` | PUE, efficiency (2.4) | https://www.thegreengrid.org/; https://www.energystar.gov/products/data_center_equipment (neither page was read for a PUE definition) | **no** |
| `github.com` | `nccl-tests`, `perftest` (4.1) | **not verified** (403) | **no** for these two repositories |
| `blogs.cisco.com` | AI Canvas, Cloud Control news | https://blogs.cisco.com/ai/ai-canvas-controlled-availability | **no**: cite the Cloud Control release notes on www.cisco.com |

**Suggested additions for this exam**, most useful first: `docs.nvidia.com`; `mlcommons.org` with `/benchmarks/`; `kubernetes.io` paths `/docs/tasks/manage-gpus/` and `/docs/concepts/`; `docs.redhat.com` with `/en/documentation/openshift_container_platform/`; `1.ieee802.org` with `/dcb/`; `nvmexpress.org`; `fio.readthedocs.io`; `run-ai-docs.nvidia.com`. Without them, the Cisco CVDs and white papers cover NCCL, `ib_write_bw`, MLPerf, NVLink and RoCEv2, but not the GPU-side details, Kubernetes GPU scheduling or a definition of PUE.

## Remaining doubts

- First test date: 2026-02-03 or 2026-02-09 (§0). Cisco does not reconcile them.
- The number of questions, the passing score and the exact formats are not published.
- C885A M8: "Available" on the support page while its known GPU options are past last order. A remaining orderable configuration may exist; I did not read the data sheet or the ordering guide.
- AI Canvas: general availability not confirmed, and Cloud Control is generally available in the United States only on the pages read.
- PUE: no accepted page with the definition was found. A writer needs one for 2.4.
- The CVDs were validated on NX-OS 10.4(5), older than the 10.6(x) guides: take commands from the guides, design from the CVDs.
- NX-OS 10.7(1)F is four days old: check whether 10.7(x) configuration guides exist before writing 3.1.
- Large pages (CVDs, guides, release notes) were searched by keyword, not read in full. "Not mentioned" for Run:ai, fio or ETS rests on those searches.
- Next DCAI version: none announced; the dates in §0 are an inference.
