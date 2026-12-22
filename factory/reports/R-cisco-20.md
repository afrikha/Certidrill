# R-cisco-20 — Official facts and exam topics for 300-635 DCNAUTO (CCNP Data Center and CCNP Automation concentration exam)

Research date: 2026-12-22. All pages and PDFs below were read on that date, except where a row says otherwise; quotes are verbatim.
Method: `www.cisco.com` pages were read with plain `curl`, one at a time. The Learning Network (LN) topics page was rendered with headless Chromium (Playwright) and its five domains expanded. The exam page, exam list, certification pages, career path PDF and LN roadmaps are the copies R-cisco-19 downloaded the same day. LN pages are not usable as course references (rule 7 of `factory/BRIEF-CISCO.md`).
**Access refused:** the first DCAUTO topics PDF on www.cisco.com (`…/marketing/exam-topics/300-635-DCAUTO.pdf`) returned HTTP 403 "Access Denied". It was not requested again; the v1.1 PDF and the v1.1 release notes on learningcontent.cisco.com were used instead (§2). The GitHub API was also refused; README files were read from raw.githubusercontent.com and project pages in Chromium.

Saved exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-635 DCNAUTO v2.0 | `factory/sources/cisco/300-635-v2.0.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-635-DCNAUTO-v2.0-7-9-2025.pdf |

Verified: the file is identical to the text of that PDF, which is the "Download the DCNAUTO exam topics PDF" link of the LN page. PDF created 2025-07-11, 2 pages. Every topic has the same text on the LN page.

**Trap: the LN page prints a wrong weight.** It shows "5.0 AI in Automation 15%"; its weights add up to 105%. The PDF says **10%** and adds up to 100%. Use the PDF.

## Certidrill code: `dcnauto`

Code, acronym and title confirmed: "300-635 DCNAUTO / Automating Cisco Data Center Networking Solutions" (exam page, exam list, certification pages); "Automating Cisco Data Center Networking Solutions v2.0 (300-635)" (PDF).

## 0. Versions (step 1)

**Current version: v2.0, first test date 2026-02-03. No newer version, renaming or retirement is announced.** A candidate sits v2.0 on 2026-12-22, and still v2.0 in early 2027.

| Source | Quote |
|---|---|
| LN certification roadmaps, Automation tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps | "300-635 DCNAUTO v2.0 / Updated February 3, 2026", with "Exam Topics" and "DCNAUTO v2.0 Learning Matrix". No release notes are linked for this exam. |
| Same page, Data Center tab | "300-635 DCNAUTO v2.0 / Updated February 3, 2026 / Exam Topics" |
| Cisco learning blog: https://blogs.cisco.com/learning/views-from-an-insider-on-the-ccnp-automation-track-dcnauto-2-0-edition | "Effective February 3, 2026, the 300-635 DCNAUTO exam will be updated to v2.0 and renamed, “Automating Cisco Data Center Networking Solutions v2.0.”" |
| LN page on the Automation certifications (copy of 2026-12-15, R-cisco-11) | "View and download the Automation certifications exam topics with a first date to test of February 3, 2026."; "300-635 v2.0 DCNAUTO: Automating and Programming Cisco Data Center Networking Solutions" (title variant found only there) |
| LN exam-topics page: https://learningnetwork.cisco.com/s/dcnauto-exam-topics | "Prepare for the Automating Cisco Data Center Networking Solutions (300-635 DCNAUTO) v2.0 exam with the official exam topics." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dcnauto.html | Heading "300-635 DCNAUTO / Automating Cisco Data Center Networking Solutions". No version, date or retirement notice. |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | Listed under "CCNP Automation" and "CCNP Data Center". No version, no new exam. |
| Training overview PDF (created 2026-07-17): https://www.cisco.com/c/dam/en_us/training-events/training/courses/dcnauto.pdf | "This training prepares you for the 300-635 DCNAUTO v2.0 exam." |
| Career path PDF (modified 2026-10-20): https://www.cisco.com/c/dam/en_us/training-events/certifications/career-path.pdf | Lists "300-635 DCNAUTO" with no note. |
| Retired exams page (R-cisco-19 copy) | No line for 300-635, DCAUTO or DCNAUTO. |
| Cisco Press updates page: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | Nothing on this exam: no Official Cert Guide found there. |

- **Previous version:** v1.1, "Automating Cisco Data Center Solutions v1.1 (300-635)", acronym **DCAUTO**. Its last test date is not stated on the pages read; 2026-02-02 is an inference from the v2.0 date.
- **Next version:** `300-635-DCNAUTO-v2.1.pdf` on learningcontent returns 403, as it does for files that do not exist. Web searches restricted to Cisco and Cisco Press sites found nothing.
- **Notice period:** roadmaps FAQ: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The yearly cycle for "Enterprise & Automation" is "Q3: New blueprints published / Q4: Updated exam go live" (R-cisco-16 §0). Nothing is published on 2026-12-22, so a change before about 2027-03-22 would contradict the notice rule; on the cycle, Q4 2027 is the likely date. Inference, not a Cisco statement.

## 1. Facts (v2.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Automating Cisco Data Center Networking Solutions v2.0 (300-635 DCNAUTO) | PDF title |
| Description (PDF) | "Automating Cisco Data Center Networking Solutions v2.0 (DCNAUTO 300-635) is a 90-minute exam associated with the CCNP Data Center Certification and CCNP Automation Certification. This exam certifies a candidate's knowledge of implementing Data Center automated solutions, including infrastructure as code, network element programmability, operations, and AI in automation. Technologies included are Cisco NX-OS, Cisco Nexus Dashboard, Cisco ACI (network-centric mode) and Cisco Nexus Hyberfabric. The course, Automating Cisco Data Center Networking Solutions, helps candidates to prepare for this exam." | PDF |
| Duration | 90 minutes | exam page "Duration / 90 minutes" |
| Languages | **English and Japanese. Not offered in French.** | "English, Japanese": exam page, LN page, CCNP Automation page. "English" only: exam list, CCNP Data Center page. Neither list has French. |
| Price | US$300 or Cisco Learning Credits | exam page "$US300, or use Cisco Learning Credits" |
| Question formats | performance-based, multiple choice, drag-and-drop | LN page "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." |
| Number of questions, passing score | **not published** (checked: exam page, both certification pages, LN page, PDF, training overview) | — |
| Results | pass/fail | CCNP Automation page "Grading is pass/fail and results are available online within 48 hours" |
| Domains and weights | 1.0 Network Automation Foundation 15%; 2.0 Infrastructure as Code 25%; 3.0 Network Element Programmability 25%; 4.0 Operations 25%; 5.0 AI in Automation 10% | PDF (see the trap above) |
| Topics | **26 topics x.y and 2 lettered sub-topics** (3.3.a Bash, 3.3.b Python Scripting) | PDF, my count |
| First / last test date | 2026-02-03 / not announced | §0 |
| What it earns | A specialist certification, and the concentration requirement of **CCNP Data Center** (core 350-601 DCCOR) and **CCNP Automation** (core 350-901 AUTOCOR) | exam page "Passing this exam earns you the Cisco Certified Automation Specialist - Data Center Automation and Programmability, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Data Center and Cisco Certified Network Professional Automation certifications." |
| Prerequisites | None | CCNP Automation page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | same page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN scheduling link to `https://home.pearsonvue.com/cisco` (R-cisco-16 §1; not reopened) |

| Domain | Weight | Topics | Lettered |
|---|---|---|---|
| 1.0 Network Automation Foundation | 15% | 1.1–1.5 (5) | — |
| 2.0 Infrastructure as Code | 25% | 2.1–2.5 (5) | — |
| 3.0 Network Element Programmability | 25% | 3.1–3.6 (6) | 3.3.a, 3.3.b |
| 4.0 Operations | 25% | 4.1–4.7 (7) | — |
| 5.0 AI in Automation | 10% | 5.1–5.3 (3) | — |

Notes on the text:
- "Cisco Nexus **Hyberfabric**" is a typo in the PDF; the product is Cisco Nexus **Hyperfabric** (§3). It appears only in the description: no topic names it.
- ACI is limited to "network-centric mode" (description, 1.2).
- Tools named: YANG Suite, pyang (1.5), Jinja2 (2.2), Ansible (2.3, 2.5), Terraform (2.4, 2.5), ncclient (3.1), POAP (3.2), Bash and Python on NX-OS (3.3), Nexus Dashboard (3.4, 3.5, 4.6), NX-API (3.6), pyATS CLI tools (4.2). **Not named:** guest shell, EEM, iPXE, RESTCONF, Cisco Modeling Labs, NetBox, Nautobot, FastMCP, MCP, Hypershield, any collection or provider.
- Verbs: "Construct" 1.5, 2.2–2.4, 3.1, 3.2, 3.5, 4.6; "Implement" 3.3, 4.2; "Configure" 4.4; "Integrate" 4.5; "Troubleshoot" 2.5, 4.7; "Describe" for the rest, including all of domain 5. Unlike AUTOCOR and ENAUTO, this exam does not ask to build an MCP server.
- Cisco's training overview clarifies the intended tools (it is not the exam scope): "Capture and Compare Network State with pyATS CLI", "Simulate Data Center Network with Cisco Modeling Labs", "Cisco ACI Simulator", "Construct gRPC Payload", "Create NDFC Fabric with Ansible", "Automate NDFC with Terraform", "Retrieve NX-OS Health Data Using Cisco Nexus Dashboard", "Troubleshoot Linux Container Connectivity". It also covers Guest Shell and RESTCONF, which the topics do not name.
- The DCNAUTO learning matrix (https://learningcontent.cisco.com/documents/marketing/exam-topics/Automation-v2.0-Learning-Matrix.xlsx, sheet "300-635 DCNAUTO v2.0") maps each topic to Cisco Live sessions, for example 1.3 BRKDCN-2643, 3.5 BRKDCN-2602, 4.7 BRKDCN-2635. Some links are plainly wrong for this exam (IOS XE for POAP, NSO for gNMI): use it as a pointer only.

## 2. Differences and shared topics (step 4)

No new version is announced, so there is no current/new comparison. What matters is v1.1 (DCAUTO) → v2.0, because older books and courses follow v1.x.

Sources: my comparison with https://learningcontent.cisco.com/documents/marketing/exam-topics/300-635-DCAUTO-v1.1.pdf (created 2022-12-20; not saved under `factory/sources/`), and the blog of §0. Cisco publishes no v2.0 release notes.

**Removed**
- Whole compute domain (v1.1 4.0, 30%): UCS PowerTool, UCS Python SDK, Ansible for UCS, Intersight API and Terraform provider. Blog: "we decided to drop the compute automation completely".
- ACI application work (v1.1 2.1, 2.2–2.4, 2.6): App Center, API Inspector, Python with the ACI REST API, Cobra SDK, ACI CNI plugin. Blog: "we removed many of the specific API and SDK tasks as they pertain to ACI".
- Foundation topics (v1.1 1.1–1.5): Git operations, REST and RPC API styles, synchronous and asynchronous API use, reading Python scripts, virtual environments. Blog: assumed knowledge or covered in the core exam.
- iPXE (3.1.b), Linux containers on the switch (3.2.b), guest shell (3.2.c), EEM (3.2.d), comparison of telemetry with SNMP, NetFlow and syslog (3.3).

**Added**
- 1.2 ACI network-centric mode; 1.3 DPUs in switches; 1.4 gNMI and gNOI (with NETCONF and gRPC); 1.5 gRPC payload from a YANG module.
- 2.1 IaC and GitOps; 2.2 Jinja2; 2.5 troubleshooting Ansible and Terraform.
- 3.4, 3.5 Nexus Dashboard templates and policies.
- 4.1 topology simulation; 4.2 pyATS CLI; 4.5 source of truth; 4.6 health data by Python; 4.7 container packet flows on Linux hosts.
- Domain 5.0, all three topics.

**Reworked**
- 2.5 / 3.5.c Ansible and 2.7 Terraform → 2.3 and 2.4 "with controller and device collections / providers".
- 3.1.a Cisco POAP (Describe) → 3.2 (Construct). 3.2.a, 3.2.e → 3.3.a, 3.3.b.
- 3.5.b NETCONF → 1.1 and 3.1 (ncclient). 3.5.a NX-API REST and CLI (Implement) → 3.6 (Describe).
- 3.4 script consuming telemetry → 4.3 components and 4.4 subscription (gNMI and gRPC).
- 4.2 "Nexus Dashboard Fabric Controller API" → "Nexus Dashboard" in 3.4, 3.5, 4.6.

### Topics shared with exams already in the catalogue

**Same wording**

| DCNAUTO v2.0 | Identical topic |
|---|---|
| 1.1 OpenConfig, IETF, and native YANG models | ENAUTO 1.1 |
| 3.1 Python using ncclient | ENAUTO 2.2 |
| 4.2 change validation … pyATS CLI tools | AUTOCOR 3.4 |
| 4.3 architectural components of model-driven telemetry | AUTOCOR 3.1 |
| 5.1 AI-assisted code development | ENAUTO 5.2 |
| 5.2 security risks in a given AI-based network automation solution | ENAUTO 5.3 (AUTOCOR 4.2 has "Interpret") |

**Same subject, different wording or platform** (my reading)

| DCNAUTO v2.0 | AUTOCOR v2.0 | ENAUTO v2.0 | DCCOR v1.2 | DCACI v1.2 |
|---|---|---|---|---|
| 1.2 ACI network-centric mode | — | — | 1.4 | 1.2, 1.6 |
| 1.4 NETCONF, gNMI, gRPC, gNOI | — | 1.2 (NETCONF) | — | — |
| 1.5 gRPC payload, YANG Suite, pyang | 2.7 | 1.3, 1.4 | — | — |
| 2.1 IaC, GitOps | 1.5, 2.1–2.3 | — | — | — |
| 2.2 Jinja2 | — | 3.3 (near-identical) | — | — |
| 2.3 Ansible | 1.1 | 2.4, 3.4 | 4.2.a | — |
| 2.4 Terraform | 1.2 | — | 4.2.f | — |
| 2.5 troubleshoot Ansible and Terraform | 3.3 | 2.6, 3.6 (REST, RESTCONF, NETCONF) | — | — |
| 3.2 POAP | — | 2.5 (IOS XE) | 4.2.c | — |
| 3.3 Bash, Python on NX-OS | — | 2.7 (IOS XE) | 4.1.c, 4.1.e | — |
| 3.4, 3.5 Nexus Dashboard templates | — | — | 1.11, 4.2.d | — |
| 3.6 NX-API | — | — | 4.1.d | — |
| 4.1 topology simulation | 2.4 (CML) | 4.2 | — | — |
| 4.4 telemetry subscription | — | 4.5 (IOS XE) | 1.10 | — |
| 4.5 source of truth | 2.6 | — | — | — |
| 4.6 health data from NX-OS and Nexus Dashboard | 1.4, 1.6 | 4.4 | 1.9 | 5.2.b |
| 5.3 AI agents | 4.3, 4.4 | 5.1, 5.4 | — | — |

**No counterpart in these four exams:** 1.3 (DPUs) and 4.7 (Linux container networking). These need entirely new material, as do gNOI and the NX-OS side of gNMI.

## 3. Names and versions checked (step 5)

`…/td/docs/` stands for `https://www.cisco.com/c/en/us/td/docs/`. Versions change: do not write them into exam content.

### Platforms

| Name in topics | Current name and release | Page |
|---|---|---|
| "Cisco NX-OS" | **Recommended releases: 10.6(4)M and 10.5(6)M**, for hardware supported with 10.5(x) and 10.6(x). **10.7(1)F came out on 2026-12-18**, four days ago; it is not in the recommended list. Write for 10.6(x). Product name "Cisco N9000 Series" on newer pages, "Cisco Nexus 9000 Series" in the 10.6(x) guides. | `…/td/docs/switches/datacenter/nexus9000/sw/recommended_release/b_Minimum_and_Recommended_Cisco_NX-OS_Releases_for_Cisco_Nexus_9000_Series_Switches.html` ("Updated: October 1, 2026"); https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-release-notes-list.html |
| "Cisco Nexus Dashboard" | **One unified product, latest 4.3.1x.** "The platform and its individual services have now been unified into a single product. As a result, you no longer need to deploy, configure, or upgrade services individually". Fabric Controller, Insights and Orchestrator are now functions of it; see R-cisco-14 §3. | `…/td/docs/dcn/nd/4x/release-notes/cisco-nexus-dashboard-release-notes-431.html` (R-cisco-14 copy, same day) |
| Templates and policies (3.4, 3.5) | "Manage > Template Library". Policy templates have content type TEMPLATE_CLI, PYTHON or PYTHON_CLI; an applied template is a "Policy Template Instance or PTI". **"Beginning with Nexus Dashboard 4.1.1, users will not be able to Create, Edit, or Import any templates in the Template Library by default."** A super-admin must enable it. | `…/td/docs/dcn/nd/4x/articles-431/managing-template-library-lan.html`; policies: `…/articles-431/working-with-configuration-policies-for-lan-ipfm-fabrics.html` (answers; only its title was checked) |
| Nexus Dashboard API (4.6) | "Nexus Dashboard API v1, Release 4.2 and later": Infra, Manage, One Manage, Analyze and Orchestration. **The former NDFC (LAN, SAN), Insights and Nexus Dashboard APIs are "Legacy APIs": "This release continues to support these Legacy APIs for backward compatibility, but Cisco has deprecated them."** | https://developer.cisco.com/docs/nexus-dashboard/v1/ |
| "Cisco ACI" | Cisco ACI; latest APIC release 6.3(1), 2026-12-18. R-cisco-14 found no 6.3(x) configuration guides yet: write for 6.2(x). | R-cisco-14 §3 (same day) |
| "Cisco Nexus Hyberfabric" | **Cisco Nexus Hyperfabric**, cloud-managed (SaaS) fabric controller. Fabrics use Cisco 6000, N9100 or N9300 Series Switches; "the Cisco 6000 Switches do not run Cisco ACI or NX-OS software". API: "RESTful API … designed to be compatible with OpenAPI specifications". | https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-faq.html ("Updated: November 9, 2026") |
| (not named) Cisco Nexus One | Umbrella name for ACI, NX-OS, SONiC, Nexus Dashboard and Hyperfabric | same FAQ; https://blogs.cisco.com/datacenter/cisco-nexus-one-next-generation-data-center-networking-architecture |
| "DPUs in data center network switches" (1.3) | **Cisco N9300 Series Smart Switches**: a Cisco Silicon One NPU plus AMD DPUs. "By default, the DPU is powered down until Cisco Hypershield services are enabled." The NPU side is managed with NX-OS or Nexus Dashboard, the DPU side with the Hypershield controller or Cisco Cloud Control. First use case: L3/L4 stateful segmentation. | https://www.cisco.com/c/en/us/products/collateral/switches/9300-series-smart-switches/n9300-series-smart-switch-faq.html ("Updated: September 1, 2026") |
| DPU configuration | "DPU security mode", introduced in NX-OS 10.6(3s)F; VRF or VLAN traffic is redirected to the DPU | `…/td/docs/dcn/nx-os/nexus9000/106x/configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x.html` ("Updated : August 23, 2026") |
| Hypershield | **Cisco Hypershield**, name unchanged, a separate product and licence. "Cisco Hypershield v10.0.0.0 is the initial generally available" release (2026-08-21); the same notes call v10.0.0.4 (2026-12-11) "The first generally available patch release". Older text saying "when available" is out of date. | `https://www.cisco.com/c/dam/en/us/td/docs/security/hypershield/v10-0-0/release-notes/hypershield-release-notes.html` |

### NX-OS programmability

Chapters of the Programmability Guide, Release 10.6(x): `…/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/<file>`. Chapter files other than Telemetry were read from copies made on 2026-12-15.

| Topic | Name | File or page, points for writers |
|---|---|---|
| 4.3, 4.4 | Telemetry (dial-out) | `chapter-3.html` ("Updated: August 17, 2026"). Four elements: Data Collection, Data Encoding, Data Transport, Telemetry Receiver. Sources: DME, NX-API, YANG. "gRPC is the default transport protocol. GPB is the default encoding." |
| 4.4 | gNMI (dial-in) | `m-gnmi.html`: "gNMI subscription is commonly referred to as dial-in telemetry." **Trap:** telemetry chapter: "In the telemetry context, gRPC refers to a specific proprietary .proto. Please don’t confuse with the “gRPC Agent” which hosts the standard gNMI/gNOI services." |
| 1.4 | gRPC Agent; gNOI; NETCONF Agent | `m-grpc-agent.html`; `gnoi---operation-interface.html`; `m-netconf-agent.html` |
| 3.6 | NX-API CLI; NX-API REST; NX-API Developer Sandbox | `m-nx-api-cli.html`; `m-nx-api-rest.html`; `m-nx-api-developer-sandbox.html` |
| 3.3 | Bash; Python API | `m-bash.html` ("Shells and Scripting"); `m-python-api.html` |
| (3.3 context) | Guest Shell 4.x, default package from 10.5(1), based on Rocky Linux 9 | `m-guest-shell.html`. Older material describes the CentOS 7 based 2.x. |
| 3.2 | PowerOn Auto Provisioning (POAP) | Fundamentals guide 10.6(x): `…/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html`. Secure POAP (HTTPS script download, DHCP option 43 for IPv4 and 17 for IPv6) since 10.2(3)F. |

`m-te.html` in that guide is the ThousandEyes agent, not telemetry.

### Ansible collections (2.3) — Galaxy and Ansible documentation, 2026-12-22

| Collection | Version | Status |
|---|---|---|
| `cisco.nxos` | 14.1.0 (Galaxy, 2026-12-16); 13.0.0 in the Ansible package | Current. Modules marked deprecated: `nxos_vrf`, `nxos_hsrp`, `nxos_vrf_interface`. The `paramiko` backend is deprecated in favour of `ansible-pylibssh`. |
| `cisco.aci` | 3.0.0 (2026-11-03) | Current, major version changed in November 2026: recheck module options. |
| `cisco.mso` | 3.0.0 (2026-10-30) | Current, for Orchestrator; several modules marked DEPRECATED. |
| `cisco.nd` | 1.5.0 (2026-03-15) | Current. Nexus Dashboard 4.x support added in 1.4.0. |
| `cisco.dcnm` | 3.14.0 (2026-12-10) | **Maintained, not deprecated, no replacement announced.** README: "Cisco Nexus® Dashboard Fabric Controller (NDFC) (formerly Cisco Data Center Network Manager (DCNM))"; supports Nexus Dashboard 4.1.1g, 4.2.1 and 4.3.1 "Unified Nexus Dashboard (Legacy APIs)", which Cisco has deprecated. |
| `cisco.nac_dc_vxlan` | 0.10.0 (2026-12-10) | Network as Code for VXLAN fabrics, optional |

**`cisco.nd` and `cisco.dcnm` are not in the Ansible 15.1.0 package**, and their docs.ansible.com pages return 404. They install with `ansible-galaxy collection install`; their documentation is on Galaxy and GitHub (`CiscoDevNet/ansible-nd`, `CiscoDevNet/ansible-dcnm`). No Hyperfabric collection was found on Galaxy, although the Hyperfabric FAQ mentions Ansible support.

### Terraform providers (2.4) — Terraform Registry, 2026-12-22

| Provider | Version | Status |
|---|---|---|
| `CiscoDevNet/nxos` | 0.24.2 (2026-12-22) | Current. Uses NX-API REST; needs `feature nxapi`. Tested with 10.5(6) and 10.6(4). |
| `CiscoDevNet/aci` | 2.22.0 (2026-11-26) | Current |
| `CiscoDevNet/mso` | 3.2.0 (2026-12-02) | Current (Orchestrator) |
| `CiscoDevNet/ndfc` | 0.3.1 (2026-04-20) | The provider for Fabric Controller functions; changelog marks every release "Pre Release" |
| `CiscoDevNet/dcnm` | 1.2.7 (**2022-11-24**) | No release for four years. No deprecation notice found, but do not use it in new examples: use `ndfc`. |
| `CiscoDevNet/nd` | **not on the Registry** ("provider not found") | Repository https://github.com/CiscoDevNet/terraform-provider-nd exists, with no tag or release |
| `CiscoDevNet/hyperfabric` | not on the Registry | Repository https://github.com/CiscoDevNet/terraform-provider-hyperfabric exists, no tag; must be built from source |

### Tools

| Name | Current | Page |
|---|---|---|
| YANG Suite (1.5) | Cisco YANG Suite, 3.0.14 on PyPI | https://developer.cisco.com/yangsuite/ ; https://developer.cisco.com/docs/yangsuite/ |
| pyang (1.5) | 2.7.1 | https://github.com/mbj4668/pyang |
| Jinja2 (2.2) | the project is named Jinja; package 3.1.6 | https://jinja.palletsprojects.com/en/stable/templates/ |
| ncclient (3.1) | 0.7.2 | https://ncclient.readthedocs.io/en/latest/ |
| pyATS CLI tools (4.2) | pyATS and Genie 26.11. The pages read show `pyats run`, `pyats validate`, `pyats shell`… and `genie learn`, `genie parse`, `genie diff` (written with `genie`, not `pyats`) | https://pubhub.devnetcloud.com/media/pyats/docs/cli/index.html ; https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_diff.html |
| Topology simulation (4.1, no tool named) | Cisco Modeling Labs 2.11 | https://www.cisco.com/site/us/en/learn/training-certifications/training/modeling-labs/index.html (R-cisco-13 copy, same day) |
| Source of truth (4.5, no tool named) | NetBox 4.7.8: "The Premier Network Source of Truth"; Nautobot 3.3.1: "the open source Network Source of Truth and Network Automation Platform". Both current. | https://netboxlabs.com/docs/netbox/ ; https://docs.nautobot.com/projects/core/en/stable/ ; Ansible `netbox.netbox` |

### AI agents and MCP servers (5.3)

- **Nexus Dashboard has an official MCP server since 4.3.1**: `…/td/docs/dcn/nd/4x/articles-431/working-with-mcp-server.html` ("Updated August 22, 2026"). It is read-only: "The MCP server exposes tools exclusively through GET API operations only. It does not perform configuration changes or write operations." Access uses an API key and the RBAC of that user; "In Nexus Dashboard 4.3.1, MCP server supports only LAN deployments." The page also says to "Always verify AI-generated output against Nexus Dashboard data." This is the best source for 5.3, and useful for 5.2.
- **Cisco Cloud Control**: "AI agents inside Cisco Cloud Control’s AI Canvas leverage the MCP server API on Nexus One controllers (Nexus Dashboard and Nexus Hyperfabric)" (Nexus One blog above). No Hyperfabric MCP documentation page was found.
- **Community servers, not supported products**: https://github.com/CiscoDevNet/cisco_nd_mcp_community and https://github.com/CiscoDevNet/mcp_server_cisco_aci_community. Both say: "This is a community based project and is not officially supported by any Cisco Business or Technical entity." Both can change configuration, unlike the official server.
- No official Cisco MCP server for NX-OS switches or APIC was found.

**Retired or renamed since the topics were written (July 2025):** separate Nexus Dashboard services merged into one product; NDFC and Insights APIs deprecated as "Legacy"; template editing disabled by default; DCNM 11 past end of support since 2026-04-30 (R-cisco-10); Terraform `dcnm` dormant. No technology named in the exam description is retired.

## 4. Documentation hosts (step 6)

Every example URL answered on 2026-12-22, except where noted. "Accepted" = result of `isDocsUrl` in `lib/vendors.ts` for the cisco entry, or host read in that file (not edited).

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | NX-OS programmability, POAP, telemetry, Nexus Dashboard, ACI, DPUs, MCP (1.2–1.4, 3.x, 4.3, 4.4, 4.6, 5.3) | `…/td/docs/dcn/nd/4x/articles-431/managing-template-library-lan.html` | yes |
| `developer.cisco.com` | Nexus Dashboard API, YANG Suite, Open NX-OS, APIC REST API (1.5, 3.6, 4.6) | https://developer.cisco.com/docs/nexus-dashboard/v1/ ; https://developer.cisco.com/docs/nx-os/ ; https://developer.cisco.com/docs/apic-rest-api-configuration-guide/introduction/ | yes, **but unreliable**: `/docs/modeling-labs/` answered earlier the same day (R-cisco-13) and now redirects to the DevNet home page. Check the title, not only the status. |
| `pubhub.devnetcloud.com` | pyATS and Genie CLI (4.2); NX-OS model reference 10.4(3) | https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_diff.html | yes |
| `docs.ansible.com` | `cisco.nxos`, `cisco.aci`, `cisco.mso`, `netbox.netbox` (2.3, 4.5) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html | yes (404 for `cisco.nd`, `cisco.dcnm`) |
| `registry.terraform.io` | Cisco providers (2.4) | https://registry.terraform.io/providers/CiscoDevNet/nxos/latest/docs | yes (`/providers/ciscodevnet/`) |
| `developer.hashicorp.com` | Terraform (2.4, 2.5) | https://developer.hashicorp.com/terraform/cli/commands/plan | yes |
| `github.com` | `cisco.nd`, `cisco.dcnm`, providers, MCP servers, YANG Suite | https://github.com/CiscoDevNet/ansible-nd (Chromium) | yes (`/ciscodevnet/`) |
| `github.com` | gNMI specification (1.4) | https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md | yes (`/openconfig/reference`) |
| `github.com` | pyang (1.5); gNMI and gNOI protos (1.4) | https://github.com/mbj4668/pyang ; https://github.com/openconfig/gnmi ; https://github.com/openconfig/gnoi | **no** (paths not listed) |
| `www.openconfig.net` | OpenConfig models (1.1) | https://www.openconfig.net/ | yes |
| `www.rfc-editor.org` | NETCONF RFC 6241, YANG RFC 7950 (1.1, 1.4) | https://www.rfc-editor.org/rfc/rfc7950 | yes |
| `jinja.palletsprojects.com` | Jinja2 (2.2) | https://jinja.palletsprojects.com/en/stable/templates/ | yes |
| `ncclient.readthedocs.io` | ncclient (3.1) | https://ncclient.readthedocs.io/en/latest/manager.html | yes |
| `netboxlabs.com`, `docs.nautobot.com` | source of truth (4.5) | https://netboxlabs.com/docs/netbox/ ; https://docs.nautobot.com/projects/core/en/stable/ | yes |
| `man7.org` | veth, bridge, `ip link` (4.7) | https://man7.org/linux/man-pages/man4/veth.4.html ; https://man7.org/linux/man-pages/man8/bridge.8.html ; https://man7.org/linux/man-pages/man8/ip-link.8.html | yes |
| `docs.kernel.org` | bonding modes (4.7) | https://docs.kernel.org/networking/bonding.html | **no** |
| `docs.docker.com` | container bridge networks (4.7) | https://docs.docker.com/engine/network/drivers/bridge/ | yes |
| `docs.gitlab.com` | GitOps (2.1) | https://docs.gitlab.com/user/clusters/agent/gitops/ | yes |
| `opengitops.dev` | GitOps principles (2.1) | https://opengitops.dev/ | **no** |
| `grpc.io`, `protobuf.dev` | gRPC, protocol buffers (1.4, 1.5) | https://grpc.io/docs/what-is-grpc/introduction/ ; https://protobuf.dev/overview/ | **no** |
| `modelcontextprotocol.io`, `gofastmcp.com` | MCP (5.3) | https://modelcontextprotocol.io/docs/getting-started/intro | yes |
| `genai.owasp.org`, `csrc.nist.gov` | AI risks (5.1, 5.2) | https://genai.owasp.org/llm-top-10/ ; https://csrc.nist.gov/projects/ssdf | yes |
| `galaxy.ansible.com` | `cisco.nd`, `cisco.dcnm` | https://galaxy.ansible.com/ui/repo/published/cisco/nd/ | **no** (GitHub covers it) |
| `blogs.cisco.com` | context only | Nexus One blog, §3 | **no** |

Hosts the orchestrator may want to add:
- **Needed:** `grpc.io` (1.4 and 1.5 name gRPC and no accepted page documents it independently of a product); `docs.kernel.org` with path `/networking/` (4.7 names bond interfaces); `github.com` paths `/mbj4668/pyang` (1.5 names it) and `/openconfig/gnoi` (1.4).
- **Useful:** `opengitops.dev` (2.1), `github.com/openconfig/gnmi`, `protobuf.dev`.

The code `dcnauto` is not yet in the cisco `catalogOrder` of `lib/vendors.ts`.

## Remaining doubts

- **Languages:** Cisco pages disagree on Japanese (§1). No effect here: French is offered nowhere, so the exam is English only in Certidrill.
- **Specialist name varies:** "Cisco Certified Automation Specialist - Data Center Automation and Programmability" (exam page, CCNP Automation page, LN), "Cisco Certified Specialist - Data Center Automation and Programmability" (CCNP Data Center page), "Cisco Certified Specialist - Data Center Networking Automation" (training overview). Use the first.
- **3.4, 3.5, 4.6 and Nexus Dashboard releases:** the topics date from July 2025. Since then the product was unified and the NDFC and Insights APIs became legacy. The exam names no release and no API: questions should hold for 4.x and avoid old endpoint paths.
- **2.4 "controller providers":** the topics name none. `aci` is the safest example; `ndfc` is still pre-release.
- **4.4:** "gNMI and gRPC" is read here as gNMI dial-in and gRPC dial-out, the two methods of the NX-OS guide. Cisco does not say so in the topics.
- **NX-OS 10.7(x):** the first release is four days old; its guides were not looked for. Recheck before citing it.
- **Hyperfabric** is in the description but in no topic; its weight on the exam is unknown.
- The end of v1.1 (2026-02-02), the next review date and the v1.1 → v2.0 list are my inference or comparison, not Cisco statements.
