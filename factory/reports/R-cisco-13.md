# R-cisco-13 — Official facts and exam topics for 300-435 ENAUTO (CCNP Automation and CCNP Enterprise concentration exam)

Research date: 2026-12-22. All pages and PDFs below were read on that date, except where a row says otherwise; quotes are verbatim.
The Learning Network pages (`learningnetwork.cisco.com/s/...`) and the `www.cisco.com` learning pages were rendered with headless Chromium (Playwright), as in R-cisco-11. Rule 7 of `factory/BRIEF-CISCO.md` still applies: Learning Network pages are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-435 ENAUTO v2.0 | `factory/sources/cisco/300-435-v2.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-435-ENAUTO-v2.0-updated-7-9-2025.pdf |

It is the link labelled "Download the ENAUTO exam topics PDF" on the Learning Network page. PDF metadata: created 2025-10-30 (Microsoft Word), 2 pages; footer "2025 Cisco Systems, Inc. This document is Cisco Public.".

Two other PDFs were downloaded for comparison and are **not** saved under `factory/sources/`:
- First v2.0 file (created 2025-07-11), still online and still linked from the 2025 blog post: https://learningcontent.cisco.com/documents/marketing/exam-topics/300-435-ENAUTO-v2.0-7-9-2025.pdf. A `diff` of the two texts shows that only the exam name changed ("Automating Cisco Enterprise Solutions v2.0" → "Automating **and Programming** Cisco Enterprise Solutions v2.0", in the title and the description). Topics and weights are identical.
- Retired v1.1: https://learningcontent.cisco.com/documents/marketing/exam-topics/300-435-ENAUTO-v1.1.pdf (created 2023-01-18, 3 pages), used in §2.

The same URL pattern for `300-435-ENAUTO-v2.0.pdf`, `…-v2.1.pdf` and `…-v3.0.pdf` returns HTTP 403 (no such file).

## Proposed Certidrill code: `enauto`

The acronym did not change: exam page "300-435 ENAUTO", Learning Network "300-435 ENAUTO Exam Topics and Study Guide", exam list "300-435 ENAUTO".

## 0. Versions (step 1)

**Current version: ENAUTO v2.0, first test date 2026-02-03. The 2026-02-03 date is confirmed. No newer version is announced.** A candidate sits v2.0 on 2026-12-22, and still v2.0 in early 2027.

| Source | Quote |
|---|---|
| Cisco learning blog, 2025-08-25 (Quinn Snyder): https://blogs.cisco.com/learning/views-from-an-insider-on-the-ccnp-automation-track-enauto-2-0 | "Effective February 3, 2026, the 300-435 ENAUTO exam will be updated to v2.0 and renamed “Automating and Programming Cisco Enterprise Solutions.”" |
| Learning Network certification roadmaps, Automation tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=a3372 | "CCNP Automation Concentration Exam Updates / 300-435 ENAUTO v2.0 / Updated February 3, 2026 / ENAUTO v2.0 Release Notes / Exam Topics / ENAUTO v2.0 Learning Matrix". No later ENAUTO entry. Rendered text identical to the copy of 2026-12-15 (R-cisco-11). The Enterprise tab (R-cisco-12 copy of 2026-12-15) shows the same line. |
| Release notes PDF (linked as "ENAUTO v2.0 Release Notes", created 2026-03-18): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf | "300-435 Automating Cisco Enterprise Solutions v2.0 / Major revision – new blueprint below.", followed by the whole blueprint (old name, no weights). The date in this document, "March 19, 2026", is stated for "the CCNP Enterprise Core", not for ENAUTO. |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/enauto-exam-topics | "Prepare for the Automating and Programming Cisco Enterprise Solutions (300-435 ENAUTO) v2.0 exam with the official exam topics." |
| Exam topics PDF (above) | "Automating and Programming Cisco Enterprise Solutions v2.0 (300-435)" |
| Learning Network "A new era for Cisco certifications" (R-cisco-11 copy of 2026-12-15): https://learningnetwork.cisco.com/s/a-new-era-for-cisco-certifications | "View and download the Automation certifications exam topics with a first date to test of February 3, 2026." / "300-435 v2.0 ENAUTO: Automating and Programming Cisco Enterprise Solutions" |
| Training overview PDF (created 2026-07-17): https://www.cisco.com/c/dam/en_us/training-events/training/courses/enauto.pdf | "This training prepares you for the 300-435 ENAUTO v2.0 exam." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/enauto.html | Heading "300-435 ENAUTO / Automating and Programming Cisco Enterprise Solutions". No version, no date. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-435 ENAUTO / Automating and Programming Cisco Enterprise Solutions / English, Japanese", listed under CCNP Enterprise and CCNP Automation. No version, no new exam. Text identical to the copy of 2026-12-15. |
| Career path PDF (modified 2026-10-20): https://www.cisco.com/c/dam/en_us/training-events/certifications/career-path.pdf | Lists "300-435 ENAUTO" under CCNP Enterprise and CCNP Automation without any note. Its two footnotes, "Refreshed CCNA exam goes live February 3, 2027" and "First date to test February 3, 2027", are attached to 200-301 CCNA and 810-115 OTSEC (checked by the position of the markers), **not** to ENAUTO. |
| Cisco Live 2025 PSOCRT-1026 (copy of 2026-12-08, see R-cisco-11) | "350-901 DEVCOR, 300-435 ENAUTO, and 300-635 DCAUTO – major changes to these exams"; "Last date to test for existing exams: Feb. 2026"; "First date to test exams is Feb 3, 2026" |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | **Stale** for automation: a "DevNet" grid only, nothing on ENAUTO. |

- **Previous version:** v1.1, "Automating Cisco Enterprise Solutions v1.1 (300-435)". Its last test date is not stated for ENAUTO by name: Cisco Live says "Feb. 2026", and the AUTOCOR blog post gives February 2, 2026 for DEVCOR. 2026-02-02 is therefore an inference for ENAUTO.
- **Last date of v2.0:** not announced.
- **New version (v2.1 / v3.0):** not found on any page of the table, nor in a web search restricted to Cisco hosts ("300-435 ENAUTO exam update 2027 new version v2.1 announced last date to test").
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With nothing published on 2026-12-22, a change before about 2027-03-22 would contradict this rule. This is an inference, not a Cisco statement.

## 1. Facts (v2.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Automating and Programming Cisco Enterprise Solutions v2.0 (300-435 ENAUTO) | PDF title. Former name: "Automating Cisco Enterprise Solutions" (still in the release notes, the first v2.0 PDF and the exam page's overview text). |
| Description (PDF) | "Automating and Programming Cisco Enterprise Solutions v2.0 (ENAUTO 300-435) is a 90-minute exam associated with the CCNP Enterprise Certification and CCNP Automation Certification. This exam certifies a candidate's knowledge of implementing Enterprise automated solutions, including device level and controller-based network automation, operations, and AI in Automation. Technologies included are Cisco IOS XE, Cisco Meraki, Cisco Catalyst Center, Cisco SD-WAN, Cisco Identity Services Engine and Cisco ThousandEyes. The course, Automating Cisco Enterprise Solutions, helps candidates prepare for this exam." | PDF |
| Description (LN) | "The Automating and Programming Cisco Enterprise Solutions (300-435 ENAUTO) v2.0 is a 90-minute certification exam that certifies your knowledge of implementing enterprise automated solutions. […] The exam covers: Device-level and controller-based network automation / Operations / AI in automation" | LN page |
| Description (exam page) | **Still the v1.1 wording**: "Automating Cisco Enterprise Solutions (300-435 ENAUTO) is a 90-minute exam that certifies a candidate's knowledge of implementing enterprise automated solutions, including programming concepts, Python programming, APIs, controllers and automation tools." Do not use it. | exam page |
| In-scope platforms | Cisco IOS XE, Cisco Meraki, Cisco Catalyst Center, Cisco SD-WAN, Cisco Identity Services Engine, Cisco ThousandEyes | PDF description. Blog: "there are two platforms that are completely new to the automation track, Cisco Identity Services Engine (ISE) and Cisco ThousandEyes." |
| Duration | 90 minutes | exam page "Duration 90 minutes"; both certification pages "Duration: 90 minutes"; LN "Duration: 90 minutes." |
| Languages | English, Japanese. **Not offered in French.** | exam page "Languages English, Japanese"; both certification pages, LN page and exam list: same |
| Price | US$300 or Cisco Learning Credits | exam page "Price $US300, or use Cisco Learning Credits"; LN "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification pages |
| Questions / passing score | **not published** (checked: exam page, both certification pages, LN page, PDF, release notes, training overview, blog) | — |
| First / last test date | first: 2026-02-03; last: not announced | §0 |
| What it earns | Cisco Certified Automation Specialist - Enterprise Automation and Programmability; concentration exam of CCNP Automation (with core 350-901 AUTOCOR) and of CCNP Enterprise (with core 350-401 ENCOR) | LN: "Passing this exam earns you the Cisco Certified Automation Specialist - Enterprise Automation and Programmability certification and fulfills the concentration exam requirement for the CCNP Enterprise and Automation certifications." The CCNP Automation page uses the same specialist name; other names are listed under "Remaining doubts". |
| Prerequisites | None | certification pages "Prerequisites: None" |
| Validity | 3 years | certification pages "Valid for: 3 years" |
| Recertification | counts | certification pages "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco` (the "Schedule your exam" buttons go to `https://cp.certmetrics.com/cisco/en/login`, Cisco's certification tracking login) |
| Official training | "Automating and Programming Cisco Enterprise Solutions (ENAUTO)"; Cisco U. path https://u.cisco.com/paths/automating-programming-cisco-enterprise-solutions-20943 (LN link; the exam page still links to an older path, `…/implementing-automation-cisco-enterprise-solutions-20`) | training overview PDF, LN page |

Certification pages: CCNP Automation https://www.cisco.com/site/us/en/learn/training-certifications/certifications/automation/ccnp-automation/index.html; CCNP Enterprise https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html.

Domains (weights from the PDF, which match the LN page; 5 domains, **28 topics x.y, no lettered sub-topics**):

| Domain | Weight | Topics |
|---|---|---|
| 1.0 Network Automation Foundation | 10% | 1.1–1.5 (5) |
| 2.0 Device-Level Network Automation | 25% | 2.1–2.7 (7) |
| 3.0 Controller-Based Network Automation | 30% | 3.1–3.6 (6) |
| 4.0 Operations | 20% | 4.1–4.6 (6) |
| 5.0 AI in Automation | 15% | 5.1–5.4 (4) |

Notes for writers:
- **Take the topics from the PDF only.** The LN page's HTML contains a hidden sixth block, "6.1 Explain how automation impacts network management" to "6.7 Recognize components of JSON-encoded data": it is not shown on the page, is not in the PDF or the release notes, and looks like a leftover of the CCNA automation domain. Search engines pick it up. Visible LN wording also differs in 3.1 ("Day-0 provisionings") and 3.5 ("network segmentations"); release notes 4.2 says "the use of simulations" where the PDF says "the use of network topology simulations".
- 2.5 is written "Day 0", 3.1 "Day-0"; the title says "device level" in the description and "Device-Level" in domain 2 (as in the original).
- Tools named: YANG Suite, pyang (1.3, 1.4), RFC8340 trees (1.5), Netmiko (2.1), ncclient (2.2), RESTCONF (2.3), Ansible (2.4, 3.4), EEM, guest shell, on-box Python (2.7), Jinja2 (3.3), FastMCP (5.4). **Not named:** Terraform, Git, CI/CD, Docker, pyATS, Cisco Modeling Labs, gNMI, ZTP, PnP.
- Domains 3 and 4 name no controller. The in-scope list in the description bounds them. Cisco's training overview shows how Cisco reads them: "Explore how to perform Day-0 operations with PnP in Cisco Catalyst Center" (3.1), "Manage Cisco Catalyst SD-WAN Devices with Ansible", "Manage Cisco Meraki Networks with Ansible" (3.4), "Enforce Group-Based Access Control with Cisco Catalyst Center APIs", "API-Driven Segmentation and Policy Enforcement with Meraki" (3.5), "Learn how to use Catalyst Center and SD-WAN APIs to automate Software Image Management" (4.3), "Python-Based ZTP for Cisco IOS XE Devices" (2.5), "Explain how to use AI capabilities in Cisco Catalyst Center, Cisco Catalyst SD-WAN Manager, and Meraki dashboard" (5.1).
- Blog, scope of the two new platforms: ISE: "learners will not be expected to configure ISE, but it is in scope to be able to use ISE APIs as part of a segmentation or policy enforcement automation within the campus switches and routers."; ThousandEyes: "You should be able to understand how to query specific APIs from the ThousandEyes cloud platform for metrics" and "you don’t need to create the tests but know how to interpret the data and results from tests as a pre- and post-change validation to your automation."
- Blog, 4.2: "Network automation engineers should be fluent in Cisco Modeling Labs and the idea of digital twins as a testbed for their automation before implementation into production." CML is thus the simulation tool to use, although the topic does not name it.

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, v1.1 (retired in February 2026) → v2.0 (current). Cisco's release notes only say "Major revision – new blueprint below."; **the mapping is my comparison of the two PDFs**, helped by the blog post.

**Domains:** v1.1 had six: Network Programmability Foundation 10%, Automate APIs and Protocols 10%, Network Device Programmability 20%, Cisco DNA Center 20%, Cisco SD-WAN 20%, Cisco Meraki 20%. The three product domains are gone; controllers are now treated together in 3.0 and 4.0.

**Added in v2.0:**
- 2.7 Construct on-box automations using EEM, guest shell, and on-box Python
- 3.3 Construct advanced network configuration templates using Jinja2 constructs such as loops, conditionals, output modifiers, and filters (v1.1 4.5.b only applied a template by API)
- 3.4 Construct a controller-based network automation solution with Ansible to manage configurations
- 3.5 Construct security automation solutions such as policy enforcement, compliance monitoring, and network segmentation
- 4.1 Describe the use of Cisco platform APIs for the testing and validation phase of a network automation solution
- 4.2 Describe the use of network topology simulations related to enterprise operations
- 4.3 Construct a controller-based network automation solution to manage device software versions
- Whole domain 5.0 AI in Automation (5.1–5.4)
- Cisco ISE and Cisco ThousandEyes as in-scope platforms

**Removed in v2.0:**
- 1.1 git operations; 1.2 API styles (REST and RPC); 1.3 synchronous and asynchronous API patterns; 1.4 interpret Python scripts; 1.5 Python virtual environments; 1.6 benefits of Ansible and Terraform (Terraform is no longer named)
- 3.6 publication versus subscription telemetry models (periodic, on-change); 3.7 benefits of telemetry data in troubleshooting
- 4.1 traditional versus software-defined networks; 4.2 features of Cisco DNA Center; 4.4 the lists of Intent, Command Runner, Site and SDA APIs as such
- 5.1, 5.3 vManage API features and Administration APIs
- 6.1 Meraki Location Scanning, MV Sense and External Captive Portal APIs

**Kept, renumbered or reworded (v1.1 → v2.0):**
- 2.1, 2.2 "Identify the JSON / XML instance based on a YANG model (including YANG Suite)" → 1.3, 1.4 "Construct a JSON / the XML payload based on a YANG model using tools such as YANG Suite and pyang" (harder verb, pyang added)
- 2.3 "Interpret a YANG module tree generated per RFC8340" → 1.5 (same wording)
- 2.4 compare OpenConfig, IETF, and native YANG models → 1.1 "Describe …"; 2.5 compare NETCONF and RESTCONF → 1.2 "Describe …"
- 3.1 NetMiko → 2.1; 3.2 ncclient → 2.2 (no longer "IOS XE device" in the topic); 3.3 RESTCONF with the Python requests library → 2.3 (requests no longer named); 3.4 Ansible → 2.4
- 3.5 model driven telemetry subscription → 4.5 (same task, "a Cisco IOS XE device")
- 3.8 "Describe Day 0 provisioning methods" (iPXE, PnP, ZTP) → 2.5 and 3.1 "Construct …" (methods no longer named)
- 4.4, 4.5, 5.2, 5.4, 6.2, 6.3 API requests to configure through DNA Center, vManage and Meraki → 3.2 "Construct a controller-based network automation solution with Python to manage and monitor configurations"
- 4.6, 5.6 troubleshoot with Intent / vManage APIs → 3.6 "Troubleshoot network automation solutions based on REST APIs"; 2.6 is the device-level counterpart (RESTCONF, NETCONF, YANG)
- 4.2.a network assurance APIs, 5.5 vManage Monitoring APIs → 4.4 "… to monitor network health"
- 4.3 DNA Center event outbound webhooks, 6.1.d and 6.4 Meraki alert webhooks → 4.6 "Implement webhook-based monitoring using controllers"

### Topics shared with 350-901 AUTOCOR v2.0 (`factory/sources/cisco/350-901-v2.0.txt`)

One topic has the same wording: **ENAUTO 5.4 = AUTOCOR 4.3** "Construct an MCP server to provide network information to an AI agent using Python FastMCP" (AUTOCOR writes "AI-agent"). The blog confirms it is deliberate: "This task is intentionally written in the same verbiage as that from the AUTOCOR exam topics." The rest are subject overlaps (my reading):

| ENAUTO v2.0 | AUTOCOR v2.0 |
|---|---|
| 5.4 MCP server with Python FastMCP | 4.3 (same text) |
| 5.3 Describe the security risks in a given AI-based network automation solution | 4.2 Interpret the security risks in a given AI-based network automation solution (only the verb differs) |
| 5.2 AI-assisted code development | 4.1 benefits and risks of AI-assisted code development |
| 2.4, 3.4 Ansible | 1.1 Ansible solution |
| 2.3 Python using RESTCONF | 1.3 RESTCONF (RFC 8040), given the YANG model |
| 2.1, 2.2, 3.2 Python solutions (Netmiko, ncclient, controllers) | 1.4 Python solution; 1.6 consume REST APIs |
| 1.3, 1.4 JSON / XML payload based on a YANG model | 2.7 YAML or JSON representation given a YANG-based data model |
| 3.6, 2.6 troubleshoot automation solutions | 3.3 diagnose problems with network automation; 1.6 error handling |
| 4.1 platform APIs for testing and validation | 3.4 change validation with pyATS CLI tools; 2.3.b, 2.3.d prevalidation and post-validation stages |
| 4.2 network topology simulations | 2.4 network simulation with Cisco Modeling Labs (CML) |
| 4.5 configure a telemetry subscription | 3.1 architectural components of model-driven telemetry |
| 4.6 webhook-based monitoring | 3.2 logging strategy targeting syslog or webhooks |

No AUTOCOR counterpart: 1.1, 1.2, 1.5, 2.5, 2.7, 3.1, 3.3, 3.5, 4.3, 4.4, 5.1.

## 3. Names checked (step 5)

Read on 2026-12-22 unless said otherwise.

| Name in topics | Current name | Page |
|---|---|---|
| "Cisco Catalyst Center" (description) | Cisco Catalyst Center (formerly Cisco DNA Center) | https://www.cisco.com/site/us/en/products/networking/catalyst-center/index.html ("Now available: Cisco Catalyst Center 3.2.3 release"); https://developer.cisco.com/docs/catalyst-center/ ("Note: Cisco DNA Center is now Catalyst Center."; API 3.1.6 documentation). The release notes list already has "Release Notes for Cisco Catalyst Center, Release 3.3.2 27/Oct/2026": https://www.cisco.com/c/en/us/support/cloud-systems-management/dna-center/products-release-notes-list.html |
| "Cisco SD-WAN" (description) | **Cisco Catalyst SD-WAN**; controller "Cisco Catalyst SD-WAN Manager" (formerly vManage) | https://www.cisco.com/site/us/en/solutions/networking/sdwan/catalyst/index.html; https://developer.cisco.com/docs/sdwan/authentication/ ("Authentication - Cisco Catalyst SD-WAN Manager API, Release 26.2 - Cisco DevNet"). Release notes PDF: "Cisco SD-WAN was changed to Cisco Catalyst SD-WAN." Keep the exam wording in topic quotes only. |
| "Cisco Meraki" (description) | Cisco Meraki; "Meraki Dashboard API v1" | https://developer.cisco.com/meraki/api-v1/; webhooks https://developer.cisco.com/meraki/webhooks/ ("Meraki Webhook API") |
| "Cisco Identity Services Engine" (description) | Cisco Identity Services Engine (ISE) | https://www.cisco.com/site/us/en/products/security/identity-services-engine/index.html; https://developer.cisco.com/docs/identity-services-engine/latest/ ("Cisco ISE API Framework"; documents the External Restful Services (ERS) APIs) |
| "Cisco ThousandEyes" (description) | Cisco ThousandEyes; "ThousandEyes API v7" | https://developer.cisco.com/docs/thousandeyes/ (`https://developer.thousandeyes.com/` redirects there); https://docs.thousandeyes.com/ |
| "Cisco IOS XE" (description, 4.5) | Cisco IOS XE. **New release train "Cisco IOS XE 26" (26.1.1)** next to 17.18.x | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg.html ("Programmability Configuration Guide, Cisco IOS XE 26.x.x"), listed on https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xe-26/products-installation-and-configuration-guides-list.html. 17.18.x guide: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg.html. The exam names no release. |
| "RESTCONF", "NETCONF" (1.2, 2.2, 2.3, 4.5) | unchanged; both guides have chapters "NETCONF Protocol", "RESTCONF Protocol", also "gNMI Protocol" (not in the topics) | guides above; RFC 8040, RFC 6241 |
| "guest shell", "on-box Python", "EEM" (2.7) | Guest Shell; "Python API"; "EEM Python Module"; Embedded Event Manager | same guides, chapters `guest_shell.html`, `python_api.html`, `eem_python_module.html`. The Python version in Guest Shell depends on the image: the 17.18.x chapter says "CentOS supports only Python 3.6." and "CentOS 9 supports Python 3.9.". EEM applets: System Management Configuration Guide, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/syst-mgmt/b-system-management/m_eem-policy-cli.html |
| Day 0 provisioning (2.5, 3.1) | Zero-Touch Provisioning (with "Secure ZTP") on the device; Plug and Play (PnP) in Catalyst Center | guides above, chapter `zero-touch-provisioning.html` ("Guest Shell runs the downloaded Python script and applies an initial configuration to the device."); PnP: training overview quote in §1 |
| "model driven telemetry" (4.5) | Model-driven telemetry | guides above, chapter `model-driven-telemetry.html` |
| "YANG Suite" (1.3, 1.4) | Cisco YANG Suite | https://developer.cisco.com/yangsuite/; https://developer.cisco.com/docs/yangsuite/ |
| "pyang" (1.3, 1.4) | pyang 2.7.1 | https://github.com/mbj4668/pyang (project page; no documentation site found: the Read the Docs and GitHub Pages addresses tried are 404) |
| "OpenConfig" (1.1) | OpenConfig | https://www.openconfig.net/ |
| "Netmiko" (2.1) | Netmiko 4.8.0 | https://github.com/ktbyers/netmiko; API reference https://ktbyers.github.io/netmiko/docs/netmiko/index.html |
| "ncclient" (2.2) | ncclient 0.7.2 | https://ncclient.readthedocs.io/en/latest/ |
| "Jinja2" (3.3) | The project calls itself **Jinja** (package `Jinja2` 3.1.6) | https://jinja.palletsprojects.com/en/stable/templates/ ("Template Designer Documentation — Jinja Documentation (3.1.x)") |
| "Ansible" (2.4, 3.4) | Collections `cisco.ios`, `cisco.meraki`, `cisco.catalystcenter`, `cisco.ise`, `cisco.catalystwan` and `cisco.sdwan` — see the renames below | https://docs.ansible.com/projects/ansible/latest/collections/cisco/index.html |
| "FastMCP" (5.4) | FastMCP 4.2.11 | https://gofastmcp.com/docs/getting-started/welcome; repository now https://github.com/PrefectHQ/fastmcp; protocol https://modelcontextprotocol.io/docs/getting-started/intro |
| Network simulation (4.2, no tool named) | Cisco Modeling Labs (CML) 2.11 | https://www.cisco.com/site/us/en/learn/training-certifications/training/modeling-labs/index.html; https://developer.cisco.com/docs/modeling-labs/ |
| "AI in controller-based platforms" (5.1, no product named) | Cisco AI Assistant in Catalyst Center and in the Meraki dashboard; AI PCAP Analyzer | Catalyst Center product page above ("Troubleshoot faster with Cisco AI Assistant"); https://documentation.meraki.com/Platform_Management/AgenticOps_for_Networking/Cisco_Networking_Platform_AI_Features ("Cisco Networking Platform AI Features") |
| Terraform (not in v2.0; was in v1.1 1.6) | not needed | — |

Package versions come from pypi.org on 2026-12-22; do not write them into exam content.

**Renamed or retired since the topics were written (check these before writing 2.4, 3.2 and 3.4):**
- **Ansible `cisco.dnac` is deprecated in favour of `cisco.catalystcenter`.** Repository https://github.com/cisco-en-programmability/dnacenter-ansible: "DEPRECATED: This collection is deprecated and will be removed in a future release. Please migrate to cisco.catalystcenter, which provides the same functionality under the updated Cisco Catalyst Center branding." The Ansible documentation page for it now only says "This collection has been removed from Ansible 14." New collection: https://github.com/cisco-en-programmability/catalystcenter-ansible (install with `ansible-galaxy collection install cisco.catalystcenter`).
- **Ansible `cisco.ise` is no longer in the Ansible package** ("This collection has been removed from Ansible 12.") but is not deprecated: it is still published on Galaxy (3.3.0, updated 2026-10-14) and at https://github.com/CiscoISE/ansible-ise. Its docs.ansible.com page has no module list any more.
- `cisco.catalystwan` (0.3.2) and `cisco.sdwan` (0.3.5) exist on Galaxy only (last updated 2024-11-29), repositories under https://github.com/cisco-en-programmability/ (`ansible-collection-catalystwan`, `ansible-collection-sdwan`).
- **Python SDK: `catalystcentersdk`** (3.2.3.0.5, https://catalystcentersdk.readthedocs.io/en/latest/) next to the older `dnacentersdk` (2.11.5). The page `https://dnacentersdk.readthedocs.io/en/latest/` now carries an immediate HTML redirect (meta refresh) to the catalystcentersdk site: curl still shows a 200, a reader lands on the new SDK. Existing course links to it should be reviewed.
- vManage → Cisco Catalyst SD-WAN Manager; Python SDK `catalystwan` (https://github.com/cisco-en-programmability/catalystwan-sdk).
- **Cisco now ships MCP servers of its own**, useful context for 5.1 and 5.4 (the topic itself is about building one with FastMCP): blog of 2026-08-10 https://blogs.cisco.com/cisco-devnet/build-agentic-networking-experiences-with-meraki-and-catalyst-center-mcp-servers; Meraki (hosted) https://developer.cisco.com/meraki/api-v1/mcp-server/; Catalyst Center (open source) https://github.com/cisco-en-programmability/catc-mcp-oss, which warns that the server "does not add an authorization layer or enforce read-only access" (useful for 5.3); ThousandEyes https://docs.thousandeyes.com/product-documentation/integration-guides/thousandeyes-mcp-server.

No platform named in the description is retired.

## 4. Documentation hosts (step 6)

Status on 2026-12-22 (HTTP status and page title), with headless Chromium, or `curl -L` for www.rfc-editor.org and documentation.meraki.com. "Accepted" = host listed in `docsHosts` of the cisco entry of `lib/vendors.ts` and, for a shared host, path listed in its `docsPaths`; the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | IOS XE programmability (1.2, 2.2–2.7, 4.5), EEM (2.7), Catalyst Center guides (3.1–3.6, 4.3, 4.4, 4.6, 5.1), SD-WAN guides | `…/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/netconf_protocol.html` (also `restconf_protocol`, `guest_shell`, `eem_python_module`, `zero-touch-provisioning`, `model-driven-telemetry`). Webhooks: SD-WAN https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-monitoring/network-monitoring-guide/m-alarms-events-logs.html. Catalyst Center user, Assurance and Platform guides list: https://www.cisco.com/c/en/us/support/cloud-systems-management/dna-center/products-user-guide-list.html | yes |
| `developer.cisco.com` | Catalyst Center, SD-WAN Manager, Meraki, ISE and ThousandEyes APIs (3.x, 4.x), YANG Suite (1.3), CML (4.2) | https://developer.cisco.com/docs/catalyst-center/, https://developer.cisco.com/docs/sdwan/authentication/, https://developer.cisco.com/meraki/api-v1/, https://developer.cisco.com/meraki/webhooks/, https://developer.cisco.com/docs/identity-services-engine/latest/, https://developer.cisco.com/docs/thousandeyes/, https://developer.cisco.com/docs/modeling-labs/cml-users-guide/ | yes, **but unreliable** (see below) |
| `documentation.meraki.com` | Meraki Dashboard API, AI features (3.x, 5.1) | https://documentation.meraki.com/Platform_Management/AgenticOps_for_Networking/Cisco_Networking_Platform_AI_Features (200 with curl, 403 in headless Chromium) | yes |
| `docs.ansible.com` | `cisco.ios`, `cisco.meraki` collections, playbooks (2.4, 3.4) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/ios/index.html | yes (not usable for cisco.dnac or cisco.ise, §3) |
| `github.com` | `cisco.catalystcenter`, `cisco.catalystwan` collections, catalystwan SDK, catc-mcp-oss (3.2, 3.4, 5.4) | https://github.com/cisco-en-programmability/catalystcenter-ansible | **no** (path `/cisco-en-programmability/` not listed) |
| `github.com` | `cisco.ise` collection (3.4, 3.5) | https://github.com/CiscoISE/ansible-ise | **no** (path `/ciscoise/` not listed) |
| `github.com` | Netmiko (2.1), pyang (1.3–1.5) | https://github.com/ktbyers/netmiko, https://github.com/mbj4668/pyang | **no** (paths not listed) |
| `github.com` | Cisco DevNet samples, MCP Python SDK, YANG and OpenConfig models (1.1, 5.4) | https://github.com/CiscoDevNet/cisco-meraki-mcp-official/ | yes for `/ciscodevnet/`, `/modelcontextprotocol/python-sdk`, `/openconfig/public`, `/openconfig/reference`, `/yangmodels/yang` |
| `ktbyers.github.io` | Netmiko API reference (2.1) | https://ktbyers.github.io/netmiko/docs/netmiko/index.html ("netmiko API documentation") | **no** |
| `jinja.palletsprojects.com` | Jinja2 templates (3.3) | https://jinja.palletsprojects.com/en/stable/templates/ | **no** |
| `docs.thousandeyes.com` | ThousandEyes tests, webhooks, MCP server (4.1, 4.4, 4.6) | https://docs.thousandeyes.com/product-documentation/integration-guides/custom-webhooks ("Custom Webhooks \| ThousandEyes Documentation") | **no** (the API reference on developer.cisco.com is accepted) |
| `catalystcentersdk.readthedocs.io` | Catalyst Center Python SDK (3.2) | https://catalystcentersdk.readthedocs.io/en/latest/ | **no** (`dnacentersdk.readthedocs.io`, the older SDK, is) |
| `ncclient.readthedocs.io`, `ciscoisesdk.readthedocs.io`, `requests.readthedocs.io`, `docs.python.org` | ncclient (2.2), ISE SDK (3.5), RESTCONF and REST calls (2.3, 3.2, 3.6) | https://ncclient.readthedocs.io/en/latest/, https://ciscoisesdk.readthedocs.io/en/latest/, https://requests.readthedocs.io/en/latest/, https://docs.python.org/3/library/json.html | yes |
| `www.rfc-editor.org` | RESTCONF RFC 8040, NETCONF RFC 6241, YANG 1.1 RFC 7950, YANG tree diagrams RFC 8340 (1.5), YANG notifications RFC 8639 and RFC 8641 (4.5), Secure ZTP RFC 8572 (2.5) | https://www.rfc-editor.org/rfc/rfc8340 → `https://www.rfc-editor.org/info/rfc8340/` ("RFC 8340: YANG Tree Diagrams \| RFC Editor"); the others answer the same way | yes |
| `www.openconfig.net` | OpenConfig models (1.1) | https://www.openconfig.net/ ("OpenConfig") | yes |
| `gofastmcp.com`, `modelcontextprotocol.io` | MCP server (5.4) | https://gofastmcp.com/docs/getting-started/welcome, https://modelcontextprotocol.io/docs/getting-started/intro | yes |
| `genai.owasp.org`, `csrc.nist.gov` | AI security risks (5.2, 5.3) | https://genai.owasp.org/llm-top-10/, https://csrc.nist.gov/projects/ssdf | yes |

**developer.cisco.com is unreliable for automatic checks.** In this run the landing pages above answered, but `/docs/sdwan/` returned 404, then 503, then the DevNet home page, and deeper pages such as `/docs/catalyst-center/event-management/`, `/docs/catalyst-center/swim/` and `/meraki/api-v1/action-batches/` gave a 404 or the DevNet home page (HTTP 200, title "Cisco DevNet: APIs, SDKs, Sandbox, and Community…"). A link check on the HTTP status alone does not see this: check the title too. Where a www.cisco.com guide covers the point, cite it instead (for example, for Catalyst Center webhooks, the Platform User Guide 3.3.x: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-01/c_about_events_notifications_services.html).

Hosts the orchestrator may want to add:
- **Needed**, because the topics name the tool and no accepted page documents it: `jinja.palletsprojects.com` (3.3); `ktbyers.github.io` with path `/netmiko/` and/or `github.com/ktbyers/netmiko` (2.1); `github.com/mbj4668/pyang` (1.3, 1.4); `github.com/cisco-en-programmability/` (3.4, since `cisco.dnac` is gone from docs.ansible.com).
- **Useful:** `docs.thousandeyes.com` (4.1, 4.4), `catalystcentersdk.readthedocs.io` (3.2), `github.com/ciscoise/` (3.5).

## Remaining doubts

- Specialist name varies: "Cisco Certified Automation Specialist - Enterprise Automation and Programmability" (exam page list, CCNP Automation page, LN), "Cisco Certified Specialist - Enterprise Automation and Programmability" (CCNP Enterprise page), "Cisco Certified Specialist - Enterprise Automation" (training overview). The first is the most frequent.
- The exam page is partly outdated: overview with the v1.1 description, "Cisco Certified DevNet Professional" instead of CCNP Automation, and "Cisco Certified Internetwork Expert (CCIE) Automation" in its certification list. No other page read links ENAUTO to CCIE Automation (its qualifying exam is 350-901 AUTOCOR): do not repeat it.
- Course name: the PDF says "Automating Cisco Enterprise Solutions"; the current training is "Automating and Programming Cisco Enterprise Solutions (ENAUTO)".
- Exact last test date of v1.1 (2026-02-02) is inferred, §0.
- The PDF writes "Cisco SD-WAN" where current Cisco pages say "Cisco Catalyst SD-WAN".
- Status of Cisco's Meraki and Catalyst Center MCP servers: search results showed one Cisco Community post saying they are generally available and older text saying beta; the community page could not be opened (403). Do not state a status.
- `cisco.catalystcenter`: the Ansible documentation site has no page for it (404). Whether it will join the Ansible package is unknown.
- The course and lab titles used in §1 to interpret domains 3–5 come from Cisco's training overview, not from the exam topics.
