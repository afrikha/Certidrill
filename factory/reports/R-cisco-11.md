# R-cisco-11 — Official facts and exam topics for 350-901 AUTOCOR (CCNP Automation core exam, formerly DevNet Professional DEVCOR)

Research date: 2026-12-15. All pages and PDFs below were downloaded on that date, except where a row says otherwise; quotes are verbatim.
`www.cisco.com` refuses plain `curl` ("Access Denied", Akamai) for the learning pages: they were rendered with headless Chromium (Playwright), like the Learning Network pages (`learningnetwork.cisco.com/s/...`), which only render with JavaScript. Rule 7 of `factory/BRIEF-CISCO.md` still applies: Learning Network pages are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 350-901 AUTOCOR v2.0 | `factory/sources/cisco/350-901-v2.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-901-AUTOCOR-v2.0-7-9-2025.pdf |

It is the link labelled "Download the AUTOCOR exam topics PDF" on the Learning Network page (the 2025 Cisco blog post below links to the same file). PDF metadata: created 2025-07-11, 2 pages; footer "2025 Cisco Systems, Inc. This document is Cisco Public.".

The retired DEVCOR v1.1 PDF was also downloaded for the comparison in §2 (not saved under `factory/sources/`, since no one can sit it any more): https://learningcontent.cisco.com/documents/marketing/exam-topics/350-901-DEVCOR-v1.1.pdf (created 2023-08-10, 2 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public."; its text layer drops the "ti"/"fl"/"ft" ligatures, e.g. "Applica ons").

## Proposed Certidrill code: `autocor`

Cisco now calls the exam AUTOCOR everywhere it names it:
- Exam page (https://www.cisco.com/site/us/en/learn/training-certifications/exams/autocor.html): heading "350-901 AUTOCOR / Designing, Deploying, and Managing Network Automation Systems".
- CCNP Automation page: "Core exam: 350-901 AUTOCOR".
- Learning Network: "350-901 AUTOCOR Exam Topics and Study Guide".
- Cisco Live 2025 session PSOCRT-1026 (https://www.ciscolive.com/c/dam/r/ciscolive/global-event/docs/2025/pdf/PSOCRT-1026.pdf, read from the copy downloaded on 2026-12-08 for R-cisco-5), slide "DevNet Professional migration plan": "Current … 350-901 DEVCOR … Future … 350-901 AUTOCOR".

The old Learning Network URL `https://learningnetwork.cisco.com/s/devcor-exam-topics` now shows the AUTOCOR page (same title "AUTOCOR Exam Topics", same text).

## 0. Versions and names (step 1)

**Current version: AUTOCOR v2.0, first test date 2026-02-03 (DEVCOR v1.1 last test date 2026-02-02). No newer version is announced.** A candidate sits v2.0 on 2026-12-15, and still v2.0 in early 2027 unless Cisco announces a change (none found).

Current name: **Designing, Deploying and Managing Network Automation Systems (350-901 AUTOCOR)**. The comma before "and" varies between Cisco pages (see the table).
Certification: **CCNP Automation** (formerly Cisco Certified DevNet Professional); the exam is also the core exam of **CCIE Automation** (formerly DevNet Expert).

| Source | Quote |
|---|---|
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/autocor.html | Page title "Designing, Deploying, and Managing Network Automation Systems - Cisco"; heading "350-901 AUTOCOR / Designing, Deploying, and Managing Network Automation Systems". No version number, no date. Its "View AUTOCOR exam topics" link goes to `https://learningnetwork.cisco.com/s/autocor-exam-topics`. |
| CCNP Automation page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/automation/ccnp-automation/index.html | Title "CCNP Automation Certification - Cisco". "Core exam: 350-901 AUTOCOR / Concentration: 300-435 ENAUTO / Concentration: 300-635 DCNAUTO" and "350-901 AUTOCOR: Designing, Deploying and Managing Network Automation Systems". No version number. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Automation / CCIE Automation / 350-901 AUTOCOR / Designing, Deploying and Managing Network Automation Systems / English" (same row in the copy of 2026-12-08). No version, no new exam. |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/autocor-exam-topics | "Prepare for the Designing, Deploying and Managing Network Automation Systems (350-901 AUTOCOR) v2.0 exam with the official exam topics." and "Designing, Deploying and Managing Network Automation Systems (350-901 AUTOCOR) v2.0 official exam topics". PDF link label: "download the official Designing, Deploying, and Managing Network Automation Systems (350-901 AUTOCOR) v2.0 exam topics PDF". |
| Exam topics PDF (above) | Title "Designing, Deploying and Managing Network Automation Systems v2.0 (350-901)"; "Designing, Deploying and Managing Network Automation Systems v2.0 (AUTOCOR 350-901) is a 120-minute exam associated with the CCNP and CCIE Automation Certification." |
| Learning Network certification roadmaps, Automation tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=a3372 | Table "Automation exam updates": "CCNP/CCIE Automation Core Exam Updates / 350-901 AUTOCOR v2.0 / Updated February 3, 2026 / Exam Topics / AUTOCOR v2.0 Learning Matrix". The Release Notes cell is empty for AUTOCOR (ENAUTO has one). The only future change on the tab is the CCIE lab: "The CCIE Automation Practical exam is being updated to v1.2. Last date to test for v1.1 is March 22, 2027. First date to test for v1.2 is March 23, 2027." No later AUTOCOR entry. |
| Learning Network "A new era for Cisco certifications": https://learningnetwork.cisco.com/s/a-new-era-for-cisco-certifications | "Starting February 3, 2026, DevNet certifications will evolve to an Automation track." / "Effective February 3, 2026, active DevNet certifications will automatically be migrated to CCNA, CCNP, and CCIE Automation. The CCNP Automation will include major exam topics updates. No changes will be made to the CCNA and CCIE Automation exam topics." / "View and download the Automation certifications exam topics with a first date to test of February 3, 2026." / "CCNP Automation / 350-901 v2.0 AUTOCOR: Designing, Deploying, and Managing Network Automation Systems" |
| Cisco learning blog, 2025-05-27, "Learn with Cisco: Evolving for the Age of AI, Automation, and Cloud": https://blogs.cisco.com/learning/par-merat-announces-learn-with-cisco | "On February 3, 2026, the DevNet certification track will be rebranded as CCNA, CCNP, and CCIE Automation." and "Note: Starting February 3, 2026, anyone holding an active DevNet Associate, Professional, or Expert certification will automatically be recognized as CCNA, CCNP, or CCIE Automation certified, respectively." |
| Cisco learning blog, 2025-08-06, "CCNP Automation: A Renamed Certification, Reimagined" (Quinn Snyder): https://blogs.cisco.com/learning/views-from-an-insider-on-the-ccnp-automation-track-autocor-edition | "As of February 3, 2026, the Cisco Certified DevNet Associate and the Cisco Certified DevNet Expert will become known as the CCNA Automation and CCIE Automation certifications, respectively. Same test, new names." / "However, after much thought and consideration, it was decided that the Cisco Certified DevNet Professional certification needed more than a name change." / "remember that you have until February 2, 2026, to take and pass the existing DEVCOR exam" / "The exam moved from five domains of study to four." / "Rather than testing on single-platform APIs, each task in the Network Automation section is focused on a solution that involves an automation tool, such as Ansible, Terraform, or Python." / "while you don’t want to forget everything you learned about application development and the associated lifecycle, you won’t be required to recall it on the new exam." |
| Cisco Live 2025 PSOCRT-1026 (copy of 2026-12-08, see above) | "DevNet Professional updated and rebranded to CCNP Automation"; "350-901 DEVCOR, 300-435 ENAUTO, and 300-635 DCAUTO – major changes to these exams"; "Last date to test for existing exams: Feb. 2026"; "First date to test exams is Feb 3, 2026"; "All current DevNet professional certified(including core and specialists) candidates will be migrated to CCNP Automation and relevant specialist badges on Feb. 3, 2026." |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | **Stale**: still has a "DevNet" grid with "Cisco Certified DevNet Professional DEVCOR 350-901 Official Cert Guide / No changes for the 2023 exam review cycle". Nothing on AUTOCOR. |
| Learning matrix (linked from the roadmap): https://learningcontent.cisco.com/documents/marketing/exam-topics/Automation-v2.0-Learning-Matrix.xlsx | Sheet "350-901 AUTOCOR v2.0"; its "Books" column still points to "Cisco Certified DevNet Professional DEVCOR 350-901 Official Cert Guide". |

- **Previous version:** DEVCOR v1.1, "Developing Applications using Cisco Core Platforms and APIs v1.1 (350-901)" (v1.1 PDF title; DevNet v1.1 release notes, https://learningcontent.cisco.com/documents/marketing/exam-topics/DevNet_v1.1_Release_Notes_update.pdf, read from the R-cisco-5 copy: "Developing Applications using Cisco Core Platforms and APIs / DEVCOR / 350-901 / Updated to v1.1"). Last date: 2026-02-02 (blog quote above).
- **Last date of v2.0:** not announced.
- **New version (v2.1 / v3.0):** not found. Where I looked: exam page, CCNP Automation page, exam list, Learning Network exam-topics page, Learning Network roadmaps (Automation tab), the CCIE Automation v1.2 article (https://learningnetwork.cisco.com/s/article/CCIE-Automation-Practical-Exam-Revision-1-2, dated May 20, 2026, which covers the lab only and does not name AUTOCOR), Cisco learning blog (web search restricted to Cisco hosts returned only the 2025 announcements), Cisco Press updates page.
- **Notice period and cycle:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf, read from the R-cisco-6 copy) gives as "an example of a typical yearly cycle": "Enterprise & Automation / Q2: Job task review/analysis / Q3: New blueprints published / Q4: Updated exam go live". No AUTOCOR blueprint was published in 2026 Q3, so a change before early 2027 would contradict the 3-month notice rule; the next one could come with a 2027 Q3 blueprint. This is an inference, not a Cisco statement.

## 1. Facts (v2.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing, Deploying and Managing Network Automation Systems v2.0 (350-901 AUTOCOR) | PDF title "Designing, Deploying and Managing Network Automation Systems v2.0 (350-901)"; LN "(350-901 AUTOCOR) v2.0"; exam page heading "Designing, Deploying, and Managing Network Automation Systems" (with a comma) |
| Description (PDF) | "Designing, Deploying and Managing Network Automation Systems v2.0 (AUTOCOR 350-901) is a 120-minute exam associated with the CCNP and CCIE Automation Certification. This exam certifies a candidate's knowledge of network automation systems development and design including infrastructure as code, operations, and AI in automation. Technologies included are Cisco IOS XE, Cisco ACI, Cisco Meraki, Cisco Catalyst Center, Cisco SD-WAN, Cisco Identity Services Engine and Webex Messaging. The course, Designing, Deploying and Managing Network Automation Systems, helps candidates prepare for this exam." | PDF |
| Description (exam page) | "Designing, Deploying and Managing Network Automation Systems (350-901 AUTOCOR) is a 120-minute exam that tests a candidate's knowledge of network automation systems development and design including infrastructure as code, operations, and AI in automation." | exam page |
| Description (LN) | "The Designing, Deploying and Managing Network Automation Systems (350-901 AUTOCOR) v2.0 is a 120-minute certification exam that certifies your knowledge of network automation systems development and design. Passing this exam earns you the Cisco Certified Automation Specialist – Core certification and fulfills the core exam requirement for the CCNP and CCIE Automation certifications. The exam covers: Infrastructure as code / Operations, and AI in automation" | LN page |
| In-scope platforms | Cisco IOS XE, Cisco ACI, Cisco Meraki, Cisco Catalyst Center, Cisco SD-WAN, Cisco Identity Services Engine, Webex Messaging | PDF description (above); blog: "At the top of the Exam Topics PDF, specific in-scope platforms are called out." / "Provides boundaries for the scope, so you don’t need to study every single Cisco product." |
| Duration | 120 minutes | exam page "Duration 120 minutes"; certification page "Duration: 120 minutes"; LN "Duration: 120 minutes."; PDF "120-minute exam" |
| Languages | English, Japanese (exam list: English only). **Not offered in French.** | exam page "Languages English, Japanese"; certification page "Languages: English, Japanese"; LN "Languages: English, Japanese."; exam list "English" |
| Price | US$400 or Cisco Learning Credits | exam page "Price $US400, or use Cisco Learning Credits"; certification page "Cost: $US400, or use Cisco Learning Credits"; LN "Price: $400 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page; LN "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, roadmaps, blog posts) | — |
| First / last test date | first: 2026-02-03; last: not announced | roadmaps "Updated February 3, 2026"; LN new-era page "first date to test of February 3, 2026" |
| What it earns | Cisco Certified Automation Specialist – Core (the certification page writes "Cisco Certified Specialist - Automation Core"); core exam of CCNP Automation (plus one concentration exam) and of CCIE Automation | exam page: "Passing this exam earns you the Cisco Certified Automation Specialist - Core certification, and can also be used to meet the core exam requirements for the Cisco Certified Network Professional (CCNP) Automation and Cisco Certified Internetwork Expert (CCIE) Automation certifications. Passing this exam also can be used towards recertification." Exam page "Associated certifications": "CCNP Automation / CCIE Automation / Cisco Certified Automation Specialist - Core". Certification page: "To earn your certification, you’ll take a core exam and a concentration exam of your choice. You’ll also earn a Specialist certification for every exam you pass" and "Passing this core exam automatically earns you the Cisco Certified Specialist - Automation Core certification." LN: "fulfills the core exam requirement for the CCNP and CCIE Automation certifications" (the LN intro paragraph writes "Cisco Certified Internetwork Expect (CCIE) Automation", sic). |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity | 3 years | certification page "Valid for: 3 years" |
| Recertification | counts | certification page "This exam can be used toward recertification"; LN "Recertification: This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`; Cisco Press: "Most Cisco certification exams are delivered in a proctored environment at a Pearson VUE Authorized Test Center." (The exam page "Schedule exam" button and the LN "Schedule your exam" button go to `https://cp.certmetrics.com/cisco/en/login`, Cisco's certification tracking login.) |
| Official training | course "Designing, Deploying and Managing Network Automation Systems"; Cisco U. learning path | PDF description; exam page link "View Cisco U. learning path" → https://u.cisco.com/paths/design-deploy-manage-network-automation-systems-20876 |

CCNP Automation concentration exams on the certification page (for context): 300-435 ENAUTO, 300-635 DCNAUTO. PSOCRT-1026: "SPAUTO, SAUTO, CLAUTO, and DEVOPS will EOL on Feb. 2, 2026, and no migration will be given for them."

Domains (weights from the PDF, which match the LN page; 4 domains, **24 topics x.y, 9 lettered sub-items**):

| Domain | Weight | Topics | Lettered sub-items |
|---|---|---|---|
| 1.0 Network Automation | 30% | 1.1–1.6 (6) | none |
| 2.0 Infrastructure as Code | 30% | 2.1–2.7 (7) | 2.1.a–2.1.e (5), 2.3.a–2.3.d (4) |
| 3.0 Operations | 20% | 3.1–3.6 (6) | none |
| 4.0 AI in Automation | 20% | 4.1–4.5 (5) | none |

Notes on the v2.0 text:
- 1.1–1.4 repeat the same object list: "to manage configurations such as VLANs, OSPF, asset management, interface settings, and ACLs", with Ansible (1.1), Terraform (1.2), RESTCONF (RFC 8040) "given the YANG model" (1.3) and Python (1.4).
- 2.7 is printed "YANG-" / "based" across a line break in the PDF ("YANG-based data model"); the learning matrix has "YANGbased".
- AI: 4.1–4.5, including "Construct an MCP server to provide network information to an AI-agent using Python FastMCP" (4.3) and "Construct a conversational agent that leverages LLMs for network automation" (4.4).
- Tools named: Ansible, Terraform, RESTCONF (RFC 8040), YANG, Python, Git, GitLab CE CI/CD, Cisco Modeling Labs (CML), Docker Compose, syslog, webhooks, pyATS CLI tools, Python FastMCP. Telemetry is "model-driven telemetry" (3.1), no tool named. "Source of truth" (2.6) names no product.

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, the change from DEVCOR v1.1 (retired after 2026-02-02) to AUTOCOR v2.0 (current). Cisco published no release notes for this change (empty cell on the roadmap), so **the mapping below is my comparison of the two PDFs**, helped by the 2025 blog post. DEVCOR v1.1 had 5 domains at 20% each (Software Development and Design; Using APIs; Cisco Platforms; Application Deployment and Security; Infrastructure and Automation), 41 topics x.y and 9 lettered sub-items.

**Domains:** five domains of 20% → four: 1.0 Network Automation 30%, 2.0 Infrastructure as Code 30%, 3.0 Operations 20%, 4.0 AI in Automation 20%.

**Added in v2.0** (no v1.1 counterpart):
- 1.4 Construct a network automation solution with Python to manage configurations such as VLANs, OSPF, asset management, interface settings, and ACLs (v1.1 had platform scripts only, 3.5 UCS and 3.6 DNA Center)
- 2.1.b git cherry-pick; "including squash" in 2.1.a
- 2.3 Construct a GitLab CE CI/CD pipeline to deploy a network automation solution including stages for: 2.3.a build, 2.3.b prevalidation, 2.3.c deploy, 2.3.d post-validation
- 2.4 Construct a network simulation with Cisco Modeling Labs (CML) to test the network automation solution
- 2.6 Integrate source of truth into a network automation solution
- 2.7 Construct a YAML or JSON representation of a network configuration given a YANG-based data model
- 3.4 Implement change validation for a network automation solution using pyATS CLI tools
- Whole domain 4.0 AI in Automation: 4.1 benefits and risks of AI-assisted code development (data privacy, IP ownership, code validation); 4.2 security risks in an AI-based network automation solution; 4.3 MCP server with Python FastMCP; 4.4 conversational agent that leverages LLMs; 4.5 evaluate the accuracy of AI recommendations
- In-scope platform list in the description (Cisco IOS XE, Cisco ACI, Cisco Meraki, Cisco Catalyst Center, Cisco SD-WAN, Cisco Identity Services Engine, Webex Messaging)

**Removed in v2.0** (no v2.0 counterpart):
- 1.1 distributed applications (front-end, back-end, load balancing); 1.2–1.6 evaluate an application design (scalability and modularity; high availability and resiliency; latency and rate limiting; maintainability; observability)
- 1.8 database types; 1.9 architectural patterns (monolithic, services oriented, microservices, event driven); 1.11 release packaging and dependency management; 1.12 sequence diagram that includes API calls
- 2.2 control flow of consumer code for unrecoverable REST API errors (partly kept as "error handling" in 1.6); 2.3 HTTP cache controls
- Whole domain 3.0 Cisco Platforms: 3.1 chatops with Webex API; 3.2 Firepower device management (FDM); 3.3.a Meraki Dashboard APIs to enable an SSID, 3.3.b Meraki location APIs; 3.4 Intersight; 3.5 UCS APIs; 3.6 Cisco DNA Center APIs for wireless health; 3.7 AppDynamics; 3.8 custom dashboard from Cisco APIs (blog: "Rather than testing on single-platform APIs, …"). Intersight, UCS, Firepower/FDM and AppDynamics are no longer in scope at all.
- 4.2 prebuilt CD environment with Docker and Kubernetes; 4.3 continuous testing and static code analysis; 4.4 containerize an application with Docker (Docker remains only as 2.5 Docker Compose); 4.5 "12-factor app"; 4.7 data privacy in storage and transmission; 4.10 OWASP threats (XSS, CSRF, SQL injection); 4.11 end-to-end encryption for APIs
- 5.5 hosting an application on a network device (Catalyst 9000, Cisco IOx)

**Kept, renumbered or reworded** (v1.1 → v2.0):
- 1.10 "Utilize advanced version control operations with Git" (10.a Merge a branch, 10.b Resolve conflicts, 10.c git reset, 10.d git checkout, 10.e git revert) → 2.1 "Use version control operations with Git" (2.1.a Merge a branch including squash and conflict resolution, 2.1.b git cherry-pick, 2.1.c git reset, 2.1.d git checkout, 2.1.e git revert)
- 1.7 "Diagnose problems with an application given logs related to an event" → 3.3 "Diagnose problems with network automation given logs and output related to an event"
- 2.1 error handling for timeouts and rate limits + 2.4 pagination + 2.5 OAuth2 three-legged authorization code grant → 1.6 "Construct a network automation solution that consumes REST APIs including extended API attributes (such as pagination, complex authentication workflows, and rate limiting), error handling, and persistent authentication" (OAuth2 is no longer named)
- 4.1 "Diagnose a CI/CD pipeline failure (such as missing dependency, incompatible versions of components, and failed tests)" → 2.2 "Diagnose a GitLab CE CI/CD pipeline failure such as …" (same examples)
- 4.6 "Describe an effective logging strategy for an application" → 3.2 "Implement a logging strategy for a network automation solution targeting destinations such as syslog or webhooks"
- 4.8 "Identify the secret storage approach relevant to a given scenario" → 3.6 "Implement secure coding practices into a network automation solution to meet input validation, authentication, and secret management requirements"
- 4.9 "Configure application specific SSL certificates" → 3.5 "Describe the process to obtain and deploy CA-signed TLS certificates"
- 5.1 "Explain considerations of model-driven telemetry (including data consumption and data storage)" → 3.1 "Describe architectural components of model-driven telemetry"
- 5.2 "Utilize RESTCONF to configure a network device including interfaces, static routes, and VLANs (IOS XE only)" → 1.3 "Construct a network automation solution with RESTCONF (RFC 8040), given the YANG model, …" (no longer IOS XE only; OSPF and ACLs instead of static routes)
- 5.3.a Ansible playbook → 1.1; 5.3.b Terraform → 1.2
- 5.4 "Identify a configuration management solution to achieve technical and business requirements" → 1.5 "Select the network automation approach to achieve technical and business requirements considering options such as infrastructure as code framework, low code/no code, and custom applications"
- 4.4 "Utilize Docker to containerize an application" → 2.5 "Interpret a Docker Compose file including services, networks, volumes, and links" (loose link)

### Topics shared with 200-901 CCNAAUTO v1.1 (`factory/sources/cisco/200-901-v1.1.txt`, Certidrill `ccna-auto`)

No AUTOCOR v2.0 topic has the same wording as a CCNAAUTO v1.1 topic. Subject overlaps (my reading; CCNAAUTO mostly "Describe/Interpret", AUTOCOR mostly "Construct/Implement"):

| AUTOCOR v2.0 | CCNAAUTO v1.1 |
|---|---|
| 1.1 Ansible solution | 5.6 capabilities of Ansible, Terraform, and Cisco NSO; 5.8 interpret an Ansible playbook |
| 1.2 Terraform solution | 5.6 |
| 1.3 RESTCONF (RFC 8040) given the YANG model; 2.7 YAML/JSON representation of a YANG-based model | 3.8 model driven programmability (YANG, RESTCONF, and NETCONF); 5.10 interpret RESTCONF or NETCONF query results; 5.11 interpret basic YANG models; 1.1 compare XML, JSON, and YAML |
| 1.4 Python solution | 2.9 Python script with the requests library; 5.7 workflow of a Python script that uses Cisco APIs (ACI, Meraki, Catalyst Center, RESTCONF) |
| 1.5 select the automation approach (IaC framework, low code/no code, custom applications) | 5.5 principles of infrastructure as code; 5.2 controller-level vs device-level management |
| 1.6 consume REST APIs (pagination, authentication workflows, rate limiting, error handling) | 2.1 construct a REST API request; 2.3 constraints when consuming APIs; 2.5 troubleshoot given the HTTP response code; 2.7 basic, custom token, and API keys |
| 2.1 Git (merge with squash and conflict resolution, cherry-pick, reset, checkout, revert) | 1.8 common Git operations (1.8.f Merge and handling conflicts) |
| 2.2, 2.3 GitLab CE CI/CD pipeline | 4.4 CI/CD pipeline components; 5.4 CI/CD pipeline in infrastructure automation |
| 2.4 Cisco Modeling Labs; 3.4 pyATS CLI tools | 5.3 network simulation and test tools (such as Cisco Modeling Labs and pyATS) |
| 2.5 Docker Compose file | 4.6 interpret a Dockerfile; 4.7 Docker images |
| 3.1 model-driven telemetry | 5.1 value of model driven programmability |
| 3.2 logging to syslog or webhooks | 2.2 webhooks usage patterns |
| 3.5 CA-signed TLS certificates; 3.6 secure coding, secret management | 4.8 secret protection, encryption, data handling; 4.10 OWASP threats |
| 4.1–4.5 AI in Automation | none (CCNAAUTO v1.1 has no AI topic) |

## 3. Names checked (step 5)

Names used in the v2.0 topics and description, with a Cisco page showing the current name (fetched 2026-12-15 unless said otherwise):

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "Cisco Catalyst Center" (description) | Cisco Catalyst Center (formerly Cisco DNA Center); API "Cisco Catalyst Center API 3.1.6" | https://www.cisco.com/site/us/en/products/networking/catalyst-center/index.html (title "Cisco Catalyst Center - Cisco"; "Now available: Cisco Catalyst Center 3.2.3 release"); https://developer.cisco.com/docs/catalyst-center/ (title "Introduction - Cisco Catalyst Center API 3.1.6 - Cisco DevNet"; "Note: Cisco DNA Center is now Catalyst Center. During this transition, you might encounter both names in different materials, but they refer to the same product."). The Python SDK and the Ansible collection keep the old name: `dnacentersdk` ("dnacentersdk — dnacentersdk 2.11.5 documentation"), Ansible `cisco.dnac` ("Cisco.Dnac — Ansible Community Documentation"); the Terraform provider is `CiscoDevNet/catalystcenter`. |
| "Cisco SD-WAN" (description) | **Cisco Catalyst SD-WAN**; manager "Cisco Catalyst SD-WAN Manager" (formerly vManage) | https://www.cisco.com/site/us/en/solutions/networking/sdwan/catalyst/index.html (title "Cisco Catalyst SD-WAN (Software-Defined WAN) - Cisco"); https://developer.cisco.com/docs/sdwan/ (title "Introduction - Cisco Catalyst SD-WAN Manager API, Release 26.2 - Cisco DevNet"; "Cisco Catalyst SD-WAN Manager API is a Representational State Transfer Application Programming Interface (REST API) for controlling, configuring, and monitoring the Cisco devices in an overlay network."). Renames in the CCNP Enterprise release notes (R-cisco-6): "Cisco SD-WAN was changed to Cisco Catalyst SD-WAN." and "Cisco vManager was changed to SD-WAN Manager." Keep the exam wording in topic quotes, "Cisco Catalyst SD-WAN" elsewhere. |
| "Cisco Meraki" (description) | Cisco Meraki; "Meraki Dashboard API" (v1) | https://developer.cisco.com/meraki/api-v1/ (title "Introduction - Meraki Dashboard API v1 - Cisco Meraki Developer Hub"; "The Meraki Dashboard API (referred to as Meraki API) is a RESTful API interface that allows you to programmatically manage and monitor Meraki networks at scale."); https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/How_to_Use_the_Cisco_Meraki_Dashboard_API ("How to Use the Cisco Meraki Dashboard API - Cisco Meraki Documentation"). The guessed product page `https://www.cisco.com/site/us/en/products/meraki/index.html` is a 404. |
| "Webex Messaging" (description) | Webex Messaging (Webex for Developers) | https://developer.webex.com/messaging/docs/getting-started (title "Webex Messaging \| Webex for Developers"; "The Webex APIs give you easy access to the Webex Platform to build Bots or Integrations."). The DevNet v1.1 release notes already said "Webex Teams is now Webex." |
| "Cisco Identity Services Engine" (description) | Cisco Identity Services Engine (ISE); "Cisco Identity Services Engine API v1" | https://developer.cisco.com/docs/identity-services-engine/latest/ (title "Cisco ISE API Framework - Cisco Identity Services Engine API v1 - Cisco DevNet"); product page https://www.cisco.com/site/us/en/products/security/identity-services-engine/index.html (title "Cisco Identity Services Engine (ISE)  - Cisco", read from the R-cisco-8 copy of 2026-12-15) |
| "Cisco ACI" (description) | Cisco Application Centric Infrastructure (Cisco ACI) | https://developer.cisco.com/docs/aci/ (title "Application Centric Infrastructure (ACI) REST API Guide - Application Centric Infrastructure (ACI) Programmability - Cisco DevNet"); product page and "Cisco Nexus One" umbrella name: see R-cisco-10 §3 |
| "Cisco IOS XE" (description) | Cisco IOS XE (17.x guides) | Programmability Configuration Guide, Cisco IOS XE 17.18.x: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg.html (title "Programmability Configuration Guide, Cisco IOS XE 17.18.x - Cisco"), listed on https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xe-17/products-installation-and-configuration-guides-list.html (`https://developer.cisco.com/docs/ios-xe/` now redirects there) |
| "Cisco Modeling Labs (CML)" (2.4) | Cisco Modeling Labs, version 2.11 | https://www.cisco.com/site/us/en/learn/training-certifications/training/modeling-labs/index.html (title "Cisco Modeling Labs - Cisco"; "Cisco Modeling Labs (CML) is our premier platform for network simulation." / "What’s new in CML version 2.11"); https://developer.cisco.com/docs/modeling-labs/ ("Introduction - Cisco Modeling Labs v2.11 - Cisco DevNet") |
| "pyATS CLI tools" (3.4) | pyATS & Genie | https://developer.cisco.com/pyats/ (title "Accelerating your DevOps with pyATS & Genie - pyATS & Genie - Cisco DevNet"; "pyATS is an end-to-end DevOps automation ecosystem."); docs https://pubhub.devnetcloud.com/media/pyats/docs/ ("pyATS Documentation"; menu "Command Line Tools") |
| YANG (1.3, 2.7) — YANG Suite not named | Cisco YANG Suite | https://developer.cisco.com/yangsuite/ (title "YANG Suite - Cisco DevNet"; "Cisco YANG Suite provides a set of tools and plugins to learn, test, and adopt YANG programmable interfaces such as NETCONF, RESTCONF, gNMI and more.") |
| Ansible (1.1), Terraform (1.2) | Ansible collections `cisco.ios`, `cisco.meraki`, `cisco.dnac`, `cisco.ise`, `cisco.aci`; Terraform providers `CiscoDevNet/iosxe`, `CiscoDevNet/catalystcenter` | docs.ansible.com `/projects/ansible/latest/collections/cisco/<name>/index.html` (titles "Cisco.Ios — …", "Cisco.Meraki — …", "Cisco.Dnac — …", "Cisco.Ise — …", "Cisco.Aci — Ansible Community Documentation"); https://registry.terraform.io/providers/CiscoDevNet/iosxe/latest/docs ("Docs overview \| CiscoDevNet/iosxe \| Terraform \| Terraform Registry"); https://github.com/CiscoDevNet/terraform-provider-iosxe ("Terraform Cisco IOS-XE Provider") |
| Python FastMCP (4.3) | FastMCP; MCP official Python SDK | https://gofastmcp.com/getting-started/welcome → `https://gofastmcp.com/docs/getting-started/welcome` ("FastMCP: The Framework for MCP - FastMCP"); https://github.com/modelcontextprotocol/python-sdk ("The official Python SDK for Model Context Protocol servers and clients"). Not Cisco pages. |
| "DevNet" (not in the AUTOCOR text) | Developer site still branded "Cisco DevNet" | developer.cisco.com page titles end in "- Cisco DevNet"; the Learning Network community link is still `…/devnet-certifications-community` (label "Join the Automation certifications community"). Use "Cisco DevNet" only for the developer site, never for the certification. |
| NSO (not in AUTOCOR v2.0; in CCNAAUTO 3.2, 5.6) | **"Cisco Crosswork NSO"** on the NSO documentation site | https://nso-docs.cisco.com/ (title "Welcome \| Cisco Crosswork NSO Documentation"; "NSO 6.8 is here!"); https://developer.cisco.com/docs/nso/ still titled "NSO Documentation Home - Cisco Network Services Orchestrator (NSO) - Cisco DevNet". The CCIE Automation v1.2 article says v1.2 "modernizes infrastructure management by replacing Cisco NSO with Cisco Network as Code (NaC) for ACI and SD-WAN environments" (lab only). |
| Intersight, UCS, Firepower (FDM), AppDynamics, Secure Firewall / FMC | **not named** in v2.0 (they were in DEVCOR v1.1 domain 3) | — |

Renamed or retired, as seen on the pages fetched: Cisco SD-WAN is "Cisco Catalyst SD-WAN" (the PDF of July 2025 still writes "Cisco SD-WAN"; the rename date is not on the pages fetched); the NSO documentation site now says "Cisco Crosswork NSO" (not an AUTOCOR topic; no rename date found). No product named by AUTOCOR is retired.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-15 (HTTP status and page title) with `curl -L`, or with headless Chromium where curl is refused (www.cisco.com, developer.hashicorp.com, registry.terraform.io, github.com). "Accepted" = host listed in `docsHosts` of the cisco entry of `lib/vendors.ts` (and, for a shared host, the path is in its `docsPaths`); the file was read, not edited.

**developer.cisco.com now answers.** Earlier on 2026-12-15 (R-cisco-9, R-cisco-10) its `/docs/...` pages redirected to the DevNet home page. In this run they return their own content: `/docs/catalyst-center/` (Catalyst Center API 3.1.6), `/docs/sdwan/` (Catalyst SD-WAN Manager API 26.2), `/docs/identity-services-engine/latest/` (ISE API v1), `/docs/aci/` (ACI REST API Guide), `/docs/modeling-labs/` (CML v2.11), `/docs/pyats/`, `/docs/nso/`, `/meraki/api-v1/`, `/yangsuite/`, `/pyats/`, `/codeexchange/`. Still not usable: `/docs/webex/` (404, DevNet home page) and `/docs/ios-xe/` (redirects to the www.cisco.com IOS XE 17 guides list). Recheck a page before citing it, since the earlier redirects may come back.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | IOS XE RESTCONF/NETCONF, YANG and model-driven telemetry (1.3, 2.7, 3.1); CML product page (2.4); Catalyst Center / Catalyst SD-WAN / ISE product pages | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg.html ("Programmability Configuration Guide, Cisco IOS XE 17.18.x - Cisco"); also 17.15.x `…/1715/b_1715_programmability_cg.html` | yes |
| `developer.cisco.com` | Catalyst Center, Catalyst SD-WAN Manager, ISE, ACI and Meraki Dashboard APIs (description, 1.4, 1.6), CML API (2.4), pyATS (3.4), YANG Suite (1.3, 2.7) | https://developer.cisco.com/docs/catalyst-center/ ("Introduction - Cisco Catalyst Center API 3.1.6 - Cisco DevNet"); others in the paragraph above | yes (readable again, see above) |
| `pubhub.devnetcloud.com` | pyATS documentation, CLI tools (3.4) | https://pubhub.devnetcloud.com/media/pyats/docs/ ("pyATS Documentation — pyATS Documentation") | yes |
| `developer.webex.com` | Webex Messaging API (description) | https://developer.webex.com/messaging/docs/getting-started ("Webex Messaging \| Webex for Developers"). `…/docs/api/getting-started` now redirects to `…/admin/docs/getting-started` ("Webex Admin"). | yes |
| `documentation.meraki.com` | Meraki Dashboard API (description) | https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/How_to_Use_the_Cisco_Meraki_Dashboard_API (200 with curl). The home page `https://documentation.meraki.com/` returned 403 (CloudFront) to headless Chromium. | yes |
| `docs.ansible.com` | Ansible collections (1.1) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/ios/index.html ("Cisco.Ios — Ansible Community Documentation"); also `cisco/meraki`, `cisco/dnac`, `cisco/ise`, `cisco/aci` | yes |
| `developer.hashicorp.com` | Terraform language and CLI (1.2) | https://developer.hashicorp.com/terraform/language ("Overview - Configuration Language \| Terraform \| HashiCorp Developer", Chromium) | yes |
| `registry.terraform.io` | Cisco Terraform providers (1.2) | https://registry.terraform.io/providers/CiscoDevNet/iosxe/latest/docs ("Docs overview \| CiscoDevNet/iosxe \| Terraform \| Terraform Registry"); `…/CiscoDevNet/catalystcenter/latest/docs` also answers | **no** (listed for another vendor, not for cisco) |
| `github.com` | Provider and SDK repositories | https://github.com/CiscoDevNet/terraform-provider-iosxe (Chromium 200); https://github.com/meraki/dashboard-api-python ("Official Dashboard API library (SDK) for Python") | yes for `/ciscodevnet/` and `/meraki/dashboard-api-python`; **no** for `/modelcontextprotocol/python-sdk` (4.3) |
| `docs.gitlab.com` | GitLab CE CI/CD (2.2, 2.3) | https://docs.gitlab.com/ci/yaml/ ("CI/CD YAML syntax reference \| GitLab Docs") | yes |
| `git-scm.com` | Git operations (2.1) | https://git-scm.com/docs/git-cherry-pick ("Git - git-cherry-pick Documentation") | yes |
| `docs.docker.com` | Docker Compose file (2.5) | https://docs.docker.com/reference/compose-file/ ("Compose file reference \| Docker Docs") | yes |
| `docs.python.org`, `requests.readthedocs.io`, `ncclient.readthedocs.io`, `dnacentersdk.readthedocs.io` | Python (1.4, 1.6), logging (3.2), NETCONF client, Catalyst Center SDK | https://docs.python.org/3/library/logging.html ("logging — Logging facility for Python — Python 3.15.3 documentation"); https://requests.readthedocs.io/en/latest/ ("Requests 2.34.2 documentation"); https://ncclient.readthedocs.io/en/latest/; https://dnacentersdk.readthedocs.io/en/latest/ ("dnacentersdk 2.11.5 documentation") | yes |
| `www.rfc-editor.org` | RESTCONF RFC 8040 (1.3), YANG 1.1 RFC 7950 (1.3, 2.7), NETCONF RFC 6241, HTTP Semantics RFC 9110 and RFC 6585 (429 Too Many Requests) (1.6), OAuth 2.0 RFC 6749 (1.6), JSON RFC 8259 (2.7), Syslog RFC 5424 (3.2), ACME RFC 8555 (3.5) | https://www.rfc-editor.org/rfc/rfc8040 → `https://www.rfc-editor.org/info/rfc8040/` ("RFC 8040: RESTCONF Protocol \| RFC Editor"); the other eight RFCs answer the same way | yes (`datatracker.ietf.org` also accepted, not fetched) |
| `spec.openapis.org` | OpenAPI (API documentation for 1.6; not named in the topics) | https://spec.openapis.org/oas/latest.html ("OpenAPI Specification v3.2.1") | **no** |
| `modelcontextprotocol.io` | MCP (4.3) | https://modelcontextprotocol.io/docs/getting-started/intro → `https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro` ("What is the Model Context Protocol (MCP)? - Model Context Protocol") | **no** (listed for another vendor, not for cisco) |
| `gofastmcp.com` | Python FastMCP (4.3) | https://gofastmcp.com/getting-started/welcome → `https://gofastmcp.com/docs/getting-started/welcome` ("FastMCP: The Framework for MCP - FastMCP") | **no** |
| `genai.owasp.org`, `owasp.org` | AI security risks (4.2), secure coding and input validation (3.6) | https://genai.owasp.org/llm-top-10/ ("LLMRisks Archive - OWASP Gen AI Security Project") | yes |
| `nso-docs.cisco.com` | not needed (NSO is not an AUTOCOR topic) | https://nso-docs.cisco.com/ ("Welcome \| Cisco Crosswork NSO Documentation") | yes |

Hosts the orchestrator may want to add for this exam: `modelcontextprotocol.io` and `gofastmcp.com` (4.3 names "Python FastMCP"; no Cisco or accepted page documents it), and the path `/modelcontextprotocol/` on github.com. Optional: `registry.terraform.io` (Cisco provider docs; developer.hashicorp.com and github.com `/ciscodevnet/` cover most needs) and `spec.openapis.org`.

## Remaining doubts

- Name punctuation: "Designing, Deploying and Managing" (PDF, certification page, exam list, LN page text) vs "Designing, Deploying, and Managing" (exam page title and heading, LN PDF link label, LN "new era" page). Use the PDF form.
- Specialist name: "Cisco Certified Automation Specialist - Core" (exam page, LN with an en dash) vs "Cisco Certified Specialist - Automation Core" (certification page).
- Languages: "English, Japanese" (exam page, certification page, LN) vs "English" (exam list). French is offered nowhere, so English only either way.
- The PDF writes "Cisco SD-WAN" where current Cisco pages say "Cisco Catalyst SD-WAN".
- The learning matrix sheet "350-901 AUTOCOR v2.0" lists, under domain 1, six rows that are not in the v2.0 PDF (1.7 "Diagnose problems with an application given logs related to an event", 1.8 database types, 1.9 architectural patterns, 1.11 release packaging, 1.12 sequence diagram; these are DEVCOR v1.1 topics). Its book column still names the DEVCOR Official Cert Guide. The PDF and the LN page are the reference.
- No AUTOCOR release notes exist (empty roadmap cell); the v1.1 → v2.0 mapping in §2 is my comparison of the two PDFs and the 2025 blog post.
- Next AUTOCOR version: none announced on 2026-12-15. On the Enterprise & Automation yearly cycle (Q3 blueprint, Q4 go-live) and the 3-/6-month notice rule, a change before about Q4 2027 is unlikely; this is an inference, not a Cisco statement. The CCIE Automation lab moves to v1.2 on 2027-03-23 without, on the pages fetched, any AUTOCOR change.
- developer.cisco.com documentation redirected earlier the same day and answered in this run; recheck any developer.cisco.com page before citing it.
