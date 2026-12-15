# R-cisco-8 — Official facts and exam topics for 350-701 SCOR (CCNP Security core exam)

Research date: 2026-12-15. All pages and PDFs below were downloaded on that date, except the Cisco exam list (read from the copy downloaded on 2026-12-08 for R-cisco-5); quotes are verbatim.
Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium) to read their text and PDF links. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 350-701 SCOR v2.0 | `factory/sources/cisco/350-701-v2.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-701-SCOR-v2.0.pdf |

It is the link labelled "Download the SCOR v2.0 exam topics PDF" on the Learning Network page. PDF metadata: created 2026-01-21, 3 pages; footer "2026 Cisco Systems, Inc. This document is Cisco Public." (page 2 footer has no final period, as in the original).

The retired v1.1 PDF was also downloaded for the comparison in §2 (not saved under `factory/sources/`, since no one can sit v1.1 any more): https://learningcontent.cisco.com/documents/marketing/exam-topics/350-701-SCOR-v1.1.pdf (created 2023-04-10, 4 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public.").

## 0. Versions (step 1)

**Current version: v2.0, first test date 2026-08-27 (v1.1 last test date 2026-08-26). No newer version is announced.** A candidate sits v2.0 on 2026-12-15, and still v2.0 in early 2027 unless Cisco announces a change (none found).

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Security tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=87f09 | Banner: "Updated CCNP Security exams now available for testing / As of August 27, 2026, candidates can register for the updated exams." Table "Security exam updates": "CCNP/CCIE Core Exam Updates / 350-701 SCOR v2.0 / Updated August 27, 2026 / SCOR v2.0 Release Notes / Exam Topics". No later SCOR entry. |
| Release notes PDF (linked as "SCOR v2.0 Release Notes", created 2026-01-29): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Security_v1.2_and_v2.0_Release_Notes.pdf | "The CCNP Security exam portfolio just completed an update to keep the domains closely aligned with today’s commonly adopted technologies and solutions. Below is a summary of the blueprint changes that will go live on August 27, 2026." then "350-701 Implementing and Operating Cisco Security Core Technologies / v1.1 to v2.0", followed by the full v2.0 topic list. Also: "These exams will end of life on August 27, 2026 / • 300-720 Securing Email with Cisco Secure Email Gateway / • 300-725 Securing the Web with Cisco Secure Web Appliance / • 300-730 Implementing Secure Solutions with Virtual Private Networks" |
| Cisco learning blog, 2026-08-27, "Cisco Security Certification Updates: Your Questions Answered" (Francois Caen): https://blogs.cisco.com/learning/cisco-security-certification-updates-your-questions-answered | Timeline: "August 26, 2026 / • Last day to test on all current exam versions, including SVPN, ESA, and WSA / August 27, 2026 / • First day to test on all new exams, including SCOR v2.0 and SSCA (formerly SCAZT) v2.0". Also: "SCOR v1.0 launched in February 2020, and in the six and a half years since, it has received one minor update. SCOR v2.0 is the first major revision of the blueprint." and "If you’ve been studying against v1.1 material, treat SCOR v2.0 as new content rather than a refresh." |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/scor-v2-exam-topics | "Prepare for the Implementing and Operating Cisco Security Core Technologies (350-701 SCOR) v2.0 exam with the official exam topics." |
| Exam topics PDF (above) | "Implementing and Operating Cisco Security Core Technologies v2.0 (350-701)" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/scor.html | No version number, no date. Its "View SCOR exam topics" link goes to `https://learningnetwork.cisco.com/s/scor-v2-exam-topics`. |
| CCNP Security certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html | No version number; "Explore SCOR exam topics" also links to `scor-v2-exam-topics`. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html (copy of 2026-12-08) | "CCNP Security / CCIE Security / 350-701 SCOR / Implementing and Operating Cisco Security Core Technologies / English, Japanese". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | Only CCNA news ("The first testing date for the Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0 exam is February 3, 2027."). The CCNP Security grid lists "CCNP Security Core SCOR 350-701 Official Cert Guide, Second Edition" with no status note, and still lists SVPN 300-730 books. Nothing on SCOR v2.0 or a later version. |

- **Last date of v1.1:** 2026-08-26 (blog quote above: "Last day to test on all current exam versions"; consistent with the release notes' go-live date of August 27, 2026).
- **Last date of v2.0:** not announced.
- **New version (v2.1 / v3.0):** not found. Where I looked: exam page, CCNP Security certification page, exam list, Learning Network exam-topics page, Learning Network roadmaps (Security tab), release notes, Cisco learning blog (web search restricted to blogs.cisco.com, learningnetwork.cisco.com, cisco.com and ciscopress.com returned only the v2.0 material), Cisco Press updates page.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf, read from the R-cisco-6 copy) gives as "an example of a typical yearly cycle": "Security & Cybersecurity / Q4: Job task review/analysis / Q1: New blueprints published / Q2: Updated exam go live". So a SCOR v2.x blueprint could be published in 2027 Q1, and with at least 3 months' notice it could not go live before about April 2027. This is an inference, not a Cisco statement; note that v2.0 itself went live on August 27, 2026, not in Q2.
- **Pass of v1.1 still counts** (blog): "Yes. Your v1.1 pass still combines with any Security concentration exam to award the CCNP Security certification, including if you sit that concentration exam on or after August 27, 2026." and "if you hold a valid SCOR v1.1 pass, it qualifies you for the CCIE Security lab even after the CCIE Security exam update, as long as you’re still inside your window."

## 1. Facts (v2.0)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/scor.html. Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html. Topics page: https://learningnetwork.cisco.com/s/scor-v2-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing and Operating Cisco Security Core Technologies v2.0 (350-701 SCOR) | PDF title: "Implementing and Operating Cisco Security Core Technologies v2.0 (350-701)"; exam page heading "350-701 SCOR / Implementing and Operating Cisco Security Core Technologies"; LN: "Implementing and Operating Cisco Security Core Technologies (350-701 SCOR) v2.0 official exam topics" |
| Description (PDF) | "Implementing and Operating Cisco Security Core Technologies v2.0 (SCOR 350-701) is a 120-minute exam associated with the CCNP and CCIE Security Certifications. This exam tests a candidate's knowledge of implementing and operating core security technologies including network security, cloud security, secure service edge, endpoint protection and detection, network access, visibility, and enforcements. The course, Implementing and Operating Cisco Security Core Technologies, helps candidates to prepare for this exam." | PDF |
| Description (LN) | "The Implementing and Operating Cisco Security Core Technologies (350-701 SCOR) v2.0 is a 120-minute certification exam that validates your knowledge of implementing and operating core security technologies. Passing this exam earns you the Cisco Certified Specialist - Security Core certification and satisfies the core exam requirement for the CCNP Security and CCIE Security certifications. The exam covers: Network security / Cloud security / Secure service edge / Endpoint protection and detection / Network access / Visibility / Enforcements" | LN page |
| Description (exam page, **stale**) | "Implementing and Operating Cisco Security Core Technologies (350-701 SCOR) is a 120-minute exam that tests a candidate's knowledge of implementing and operating core security technologies, including network security, cloud security, content security, endpoint protection and detection, secure network access, visibility, and enforcements." | exam page; the certification page uses the same list ("…content security, … secure network access…"). "Content security" is the v1.1 wording (v1.1 PDF description is the same list); v2.0 replaced it with "secure service edge". Use the PDF. |
| Duration | 120 minutes | exam page: "Duration 120 minutes"; certification page: "Duration: 120 minutes"; LN: "Duration: 120 minutes." |
| Languages | English, Japanese. **Not offered in French.** | exam page: "Languages English, Japanese"; certification page: "Languages: English, Japanese"; LN: "Languages: English, Japanese."; exam list: "English, Japanese" |
| Price | US$400 or Cisco Learning Credits | exam page: "Price $US400, or use Cisco Learning Credits"; certification page: "Cost: $US400, or use Cisco Learning Credits"; LN: "Price: $400 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page; LN: "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, release notes, blog) | — |
| First / last test date | first: 2026-08-27; last: not announced | roadmaps, release notes, blog (§0) |
| What it earns | Cisco Certified Specialist – Security Core; core exam of CCNP Security (plus one concentration exam); qualifying exam for the CCIE Security practical exam | exam page: "Passing this exam earns you the Cisco Certified Specialist - Security Core certification and meet the qualifying exam requirements for the Cisco Certified Network Professional (CCNP) Security and Cisco Certified Internetwork Expert (CCIE) Security certifications. Passing this exam also can be used towards recertification." (grammar as in the original). Exam page "Certifications" list: "Cisco Certified Network Professional (CCNP) Security / Cisco Certified Internetwork Expert (CCIE) Security / Cisco Certified Specialist - Security Core". Certification page: "To earn your certification, you’ll take a core exam and a concentration exam of your choice. You’ll also earn a Specialist certification for every exam you pass" and "Passing this core exam automatically earns you the Cisco Certified Specialist - Security Core certification." Blog: "SCOR remains the qualifying exam for the CCIE Security practical" and "Your written qualifying exam makes you eligible for the practical for three years from the pass date". |
| Prerequisites | None | certification page: "Prerequisites: None" |
| Validity | 3 years | certification page: "Valid for: 3 years" |
| Recertification | counts | certification page: "This exam can be used toward recertification"; LN: "Recertification: This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`; Cisco Press: "Most Cisco certification exams are delivered in a proctored environment at a Pearson VUE Authorized Test Center." (The LN "Schedule your exam" button goes to `https://cp.certmetrics.com/cisco/en/login/`, Cisco's certification tracking login.) |

CCNP Security concentration exams listed on the certification page (for context): 300-710 SNCF, 300-715 SISE, 300-740 SSCA ("Languages: English" only), 300-745 SDSI. 300-720, 300-725 and 300-730 (SVPN) reached end of life on August 27, 2026 (release notes; the blog calls them "SVPN, ESA, and WSA").

Domains (weights from the PDF, which match the LN page; 6 domains, **47 topics x.y, no lettered sub-items**):

| Domain | Weight | Topics |
|---|---|---|
| 1.0 Security Concepts | 20% | 1.1–1.10 (10) |
| 2.0 Network Security | 25% | 2.1–2.10 (10) |
| 3.0 Cloud Security | 15% | 3.1–3.7 (7) |
| 4.0 Secure Service Edge | 10% | 4.1–4.5 (5) |
| 5.0 Endpoint Protection and Detection | 15% | 5.1–5.7 (7) |
| 6.0 Network Access, Visibility, and Enforcement | 15% | 6.1–6.8 (8) |

Notes on the v2.0 text:
- 1.1 reads "man-in-the middle" (one hyphen missing in Cisco's text; keep it verbatim).
- 5.7 reads "Cisco Security Email Threat Defense"; the product page title is "Cisco Secure Email Threat Defense" (see §3). Keep the exam wording in topic quotes, use the product name elsewhere.
- 6.8 in the PDF: "Describe managing, orchestrating, and automating security information and events with Splunk"; the release notes have "orchestrating and automating" (no serial comma). The saved PDF text is the reference.
- AI appears in 1.1 ("PQC, and AI"), 1.3 (AI/LLM vulnerabilities), 4.4 ("AI guardrails") and 6.6 ("native AI/ML capabilities").

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, the change from v1.1 (retired 2026-08-26) to v2.0 (current). The release notes print only the v2.0 list (no colour marks for SCOR, unlike SNCF and SISE in the same PDF), so **the mapping below is my comparison of the two PDFs**, not a Cisco list. v1.1 had 48 topics x.y and 18 lettered sub-items.

**Domains:** 1.0 Security Concepts 25% → 20%; 2.0 Network Security 20% → 25%; 3.0 "Securing the Cloud" 15% → "Cloud Security" 15%; 4.0 "Content Security" 15% → "Secure Service Edge" 10%; 5.0 Endpoint Protection and Detection 10% → 15%; 6.0 "Secure Network Access, Visibility, and Enforcement" 15% → "Network Access, Visibility, and Enforcement" 15%.

**Added in v2.0** (no v1.1 counterpart):
- 1.3 Describe vulnerabilities in AI/LLM models (prompt injection, system prompt leakage, vector and embedding weaknesses, supply chain)
- 1.8 Describe zero trust architecture
- 1.9 Describe defense in depth strategy such as Secure Architecture for Everyone (SAFE)
- 2.5 Describe CIS benchmarks for hardening devices such as Cisco Secure Firewall (FTD) and Cisco IOS XE
- 3.4 network, application, and data security "with solutions such as Cisco Multicloud Defense and Cisco Secure Workload" (v1.1 3.4 "Implement application and data security in cloud environments" had no product)
- 4.1 Describe Security Service Edge (SSE) and Secure Access Service Edge (SASE)
- 4.2 Configure Cisco Secure Access Secure Internet Access
- 4.3 Configure Cisco Secure Access Secure Private Access
- 4.4 Configure data loss prevention and AI guardrails for secure internet access
- 4.5 Interpret Cisco Secure Access Investigate scores and indicators (v1.1 only named "Cisco Umbrella Investigate" in the 6.7 product list)
- 5.4 endpoint protection and detection with Cisco Secure Client and Cisco Secure Malware Analytics
- 5.6 Interpret Cisco Secure Endpoint malware detection events
- 6.6 visibility and enforcement using telemetry and native AI/ML capabilities with XDR and SIEM/SOAR platforms such as Splunk and Cisco XDR
- 6.7 Describe Cisco Duo in a zero-trust security architecture (Trust Monitor, MFA, Device Trust, health checks, Adaptive Access policies, SSO, and CII)
- 6.8 Describe managing, orchestrating, and automating security information and events with Splunk
- Within kept topics: PQC and AI (1.1); SQL injection, CVEs and CVSS scores (1.2); TLS, QUIC, MASQUE, post-quantum cryptography (1.5); SSL VPN, GETVPN (1.6); SGTs (2.3); Cisco Security Cloud Control (2.4); Cloud Access Security Broker (3.3); cloud security frameworks (3.2); eBPF (3.6); Infrastructure as Code security (3.7); cloud storage (6.5).

**Removed in v2.0** (no v2.0 counterpart):
- 1.7 Explain North Bound and South Bound APIs in the SDN architecture
- 1.8 Explain Cisco DNA Center APIs for network provisioning, optimization, monitoring, and troubleshooting
- 2.3 Describe the components, capabilities, and benefits of NetFlow and Flexible NetFlow records (v2.0 2.2 "Describe security monitoring and telemetry technologies" may cover it; not named)
- 2.4.a "PVLANs to segregate network traffic"; 2.4.b Device hardening of network infrastructure security devices (control plane, data plane, and management plane)
- 2.9.a Site-to-site VPN using Cisco routers and IOS; 2.9.b Remote access VPN using Cisco AnyConnect Secure Mobility client (VPN configuration is now on Cisco Secure Firewall (FTD) and Cisco Secure Client, 2.9)
- 3.2.a Patch management in the cloud; 3.2.b Security assessment in the cloud
- Whole domain 4.0 Content Security: 4.1 web proxy traffic redirection and capture; 4.2 web proxy identity and authentication; 4.3 Cisco Secure Email Gateway, Cisco Secure Email Cloud Gateway, Cisco Secure Web Appliance; 4.4 web and email security deployment methods; 4.6 Cisco Umbrella Secure Internet Gateway; 4.7 components of Cisco Umbrella; 4.8 web security controls on Cisco Umbrella (v1.1 4.5 email security features is reworded as v2.0 5.7, see below)
- 5.3 Configure and verify outbreak control and quarantines to limit infection
- 5.4 Describe justifications for endpoint-based security
- 5.6 Describe the uses and importance of a multifactor authentication (MFA) strategy (MFA is now inside 6.7 Duo)
- 5.8 Explain the importance of an endpoint patching strategy
- 6.2 WebAuth (dropped from the NAC list)
- 6.7 product list: Cisco Secure Network Analytics, Cisco Secure Cloud Analytics, Cisco pxGrid, Cisco Umbrella Investigate, Cisco Cognitive Intelligence, Cisco Encrypted Traffic Analytics, Cisco Secure Client Network Visibility Module (NVM)

**Kept, renumbered or reworded** (v1.1 → v2.0):
- 1.1 "Explain common threats against on-premises, hybrid, and cloud environments" (+ 1.1.a/1.1.b) → 1.1 "Explain attack threats against on-premises, hybrid, and cloud environments such as …" (single list; SQL injection and cross-site scripting moved to 1.2)
- 1.2 "Compare common security vulnerabilities such as …" → 1.2 "Describe security vulnerabilities and exploits such as …"
- 1.3 cryptography components → 1.5 "Describe cryptography security components such as …"
- 1.4 "Compare site-to-site and remote access VPN deployment types and components such as … DMVPN, FlexVPN, and Cisco Secure Client including high availability considerations" → 1.6 "Describe site-to-site and remote access VPN deployment types such as … SSL VPN, DMVPN, FlexVPN, and GETVPN"
- 1.5 → 1.7 (same text); 1.6 → 1.4 (same text)
- 1.9 "Interpret basic Python scripts used to call Cisco Security appliances APIs" → 1.10 "Interpret scripts used to call security appliances APIs in a language such as Python"
- 2.1 "Compare network security solutions that provide intrusion prevention and firewall capabilities" + 2.2 "Describe deployment models …" → 2.1 "Describe network security solutions and deployment models that provide intrusion prevention and firewall capabilities"
- 2.4 / 2.4.a "Configure and verify network infrastructure security methods" (Layer 2 methods) → 2.3 "Configure network infrastructure security methods (network segmentation using VLANs or SGTs; …)"
- 2.5 "Implement segmentation, access control policies, AVC, URL filtering, malware protection, and intrusion policies" → 2.8 "Implement access control policies, AVC, URL filtering, malware protection, and intrusion prevention using Cisco Secure Firewall (FTD)"
- 2.6 "Implement management options … (… cloud vs. on-premises)" → 2.4 "Select management options … (… on-premises vs. cloud with Cisco Security Cloud Control)"
- 2.7 "Configure AAA for device and network access such as TACACS+ and RADIUS" → 2.6 "Troubleshoot AAA …"
- 2.8 → 2.7 (same text)
- 2.9 "Configure and verify site-to-site and remote access VPN" → 2.9 "Configure site-to-site and remote access VPN using Cisco Secure Firewall (FTD) and Cisco Secure Client"; 2.9.c "Debug commands to view IPsec tunnel establishment and troubleshooting" → 2.10 "Troubleshoot VPN tunnel establishment on Cisco Secure Firewall (FTD)"
- 3.1 "Identify security solutions for cloud environments" (+ a/b) → 3.3 "Select security solutions for cloud environments (public; private; hybrid; community cloud; NIST 800-145 SaaS, PaaS, and IaaS; and Cloud Access Security Broker)"
- 3.2 "Compare security responsibility for the different cloud service models" → 3.1 "Describe security responsibility within common Cloud Shared Responsibility Models"
- 3.3 DevSecOps → 3.7 (adds "Infrastructure as Code security")
- 3.5 "Identify security capabilities, deployment models, and policy management to secure the cloud" → 3.2 "Select security capabilities, deployment models, cloud security frameworks, and policy management to secure the cloud"
- 3.6 "Configure cloud logging and monitoring methodologies" → 3.5 "Configure Splunk to ingest cloud logging and monitoring data from other security solutions"
- 3.7 → 3.6 (adds "including eBPF")
- 4.5 "Configure and verify email security features such as SPAM filtering, antimalware filtering, DLP, blocklisting, and email encryption" → 5.7 "Configure email security features with Cisco Security Email Threat Defense"
- 5.1 "Compare Endpoint Protection Platforms (EPP) and Endpoint Detection & Response (EDR) solutions" → 5.1 "Describe …"
- 5.2 → 5.5 (same text); 5.7 → 5.3 (same text)
- 5.5 "Describe the value of endpoint device management and asset inventory systems such as MDM" → 5.2 "Describe endpoint device management and asset inventory systems such as MDM"
- 6.1 → 6.1 (same text except serial comma: "posture assessment, and BYOD")
- 6.2 "Configure and verify network access control mechanisms such as 802.1X, MAB, WebAuth" → 6.3 "Configure network access control mechanisms such as 802.1X and MAB with Cisco Identity Services Engine"
- 6.3 "Describe network access with CoA" → 6.4 "Configure network access with CoA"
- 6.4 "Describe the benefits of device compliance and application control" → 6.2 "Describe device compliance and application control"
- 6.5 exfiltration techniques → 6.5 (adds "and cloud storage")
- 6.6 "Describe the benefits of network telemetry" → folded into 6.6 (telemetry with XDR and SIEM/SOAR)

### Topics shared with 350-401 ENCOR v1.2 (`factory/sources/cisco/350-401-v1.2.txt`)

No SCOR v2.0 topic has the same wording as an ENCOR v1.2 topic. Subject overlaps (my reading):

| SCOR v2.0 | ENCOR v1.2 |
|---|---|
| 2.6 Troubleshoot AAA for device and network access such as TACACS+ and RADIUS | 5.1 Configure and verify device access control (5.1.a Lines and local user authentication, 5.1.b Authentication and authorization using AAA) |
| 1.6 VPN deployment types (virtual tunnel interfaces, standards-based IPsec, … DMVPN …) | 2.2.b GRE and IPsec tunneling |
| 2.7 secure network management … SNMPv3, NetConf, RestConf, APIs, secure syslog, and NTP with authentication | 4.6 Configure and verify NETCONF and RESTCONF; 3.3.a NTP; 4.1 SNMP and syslog; 5.3 Describe REST API security |
| 2.3 Layer 2 security (VLANs or SGTs; port security; defenses against … STP …) | 5.4.d TrustSec and MACsec; 3.1.c Spanning Tree enhancements such as root guard and BPDU guard |
| 2.1 network security solutions that provide intrusion prevention and firewall capabilities | 5.4.a Threat defense; 5.4.c Next-generation firewall |
| 5.1 EPP and EDR solutions | 5.4.b Endpoint security |
| 1.10 Interpret scripts used to call security appliances APIs in a language such as Python | 6.1 Interpret basic Python components and scripts |
| 2.2 Describe security monitoring and telemetry technologies | 4.2 Configure and verify Flexible NetFlow (telemetry, not security-specific in ENCOR) |

## 3. Names checked (step 5)

Product names used in the v2.0 topics, with a Cisco page showing the current name (all fetched 2026-12-15):

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "Cisco Secure Firewall (FTD)" (2.5, 2.8, 2.9, 2.10) | Cisco Secure Firewall; software "Firewall Threat Defense" | https://www.cisco.com/site/us/en/products/security/firewalls/index.html (title "Cisco Secure Firewall Advanced Threat Protection - Cisco"; product lines "Secure Firewall 1200 Series", "Secure Firewall 4200 Series", "Secure Firewall 6100 Series"; "Cisco Firewall Threat Defense customers who subscribe to Splunk can ingest extra log data at no additional licensing cost (terms apply)."). **Note:** the page heading is now just "Cisco Firewall". Keep the exam wording. Management center: the page mentions "on-premises Firewall Management Center (FMC) appliance" (not named in SCOR v2.0; named in SNCF). |
| "Cisco Security Cloud Control" (2.4) | **Page now titled "Security in Cisco Cloud Control"** (URL unchanged) | https://www.cisco.com/site/us/en/products/security/security-cloud-control/index.html: "Security in Cisco Cloud Control helps you close security gaps, simplify operations, and strengthen protection across Cisco and third-party enforcement points." The ISE page still writes "Cisco Security Cloud Control" ("…reducing investigation time by 94% with Cisco ISE and Cisco Security Cloud Control."). Keep "Cisco Security Cloud Control" (exam wording). |
| "Cisco Secure Client" (2.9, 5.4) | Cisco Secure Client (including AnyConnect) | https://www.cisco.com/site/us/en/products/security/secure-client/index.html (heading "Cisco Secure Client (including AnyConnect)"; "Secure Client harnesses the powerful industry-leading AnyConnect VPN/ZTNA …") |
| "Cisco Multicloud Defense" (3.4) | Cisco Multicloud Defense | https://www.cisco.com/site/us/en/products/security/multicloud-defense/index.html ("Cisco Multicloud Defense protects all of your cloud environments using a single software-as-a-service (SaaS) control plane …") |
| "Cisco Secure Workload" (3.4) | Cisco Secure Workload | https://www.cisco.com/site/us/en/products/security/secure-workload/index.html (title "Cisco Secure Workload - Cisco") |
| "Cisco Secure Access" (4.2–4.5) | Cisco Secure Access (SSE) | https://www.cisco.com/site/us/en/products/security/secure-access/index.html: "This cloud-delivered security service edge (SSE) solution, grounded in zero trust, provides secure, seamless access from any user or device to any application, anywhere." and "Enable Secure Internet Access, VPNaaS and ZTNA to private applications with a unified and integrated Secure Service Edge (SSE) platform …" |
| Umbrella (v1.1 only; not in v2.0) | Cisco Umbrella still exists as a product | https://www.cisco.com/site/us/en/products/security/umbrella/index.html: "Cisco Umbrella is the simplest way to protect all your users, everywhere, in minutes." SCOR v2.0 uses Cisco Secure Access instead; do not write that Umbrella was renamed. |
| "Cisco Secure Malware Analytics" (5.4) | Cisco Secure Malware Analytics (formerly Threat Grid) | https://www.cisco.com/site/us/en/products/security/security-analytics/malware-analytics/index.html: "Secure Malware Analytics (formerly Threat Grid) combines advanced sandboxing with threat intelligence into one unified solution to protect organizations from malware." |
| "Cisco Secure Endpoint" (5.5, 5.6) | Cisco Secure Endpoint (formerly AMP for Endpoints) | https://www.cisco.com/site/us/en/products/security/endpoint-security/secure-endpoint/index.html (title "Cisco Secure Endpoint (Formerly AMP for Endpoints) - Cisco") |
| "Cisco Security Email Threat Defense" (5.7, sic) | **Cisco Secure Email Threat Defense** | https://www.cisco.com/site/us/en/products/security/secure-email/index.html (title and heading "Cisco Secure Email Threat Defense"; "Secure Email Threat Defense has once again set itself apart …"). Secure Email Gateway / Secure Web Appliance are not in v2.0 (their exams 300-720 / 300-725 ended on August 27, 2026). |
| "Cisco Identity Services Engine" (6.3) | Cisco Identity Services Engine (ISE) | https://www.cisco.com/site/us/en/products/security/identity-services-engine/index.html (title "Cisco Identity Services Engine (ISE)  - Cisco", two spaces in the original) |
| "Cisco XDR" (6.6) | Cisco XDR | https://www.cisco.com/site/us/en/products/security/xdr/index.html (title "Cisco XDR - Extended Detection and Response - Cisco") |
| "Splunk" (3.5, 6.6, 6.8) | Splunk (Cisco product pages pair it with Cisco security products) | firewalls page above ("Cisco Firewall Threat Defense customers who subscribe to Splunk …"); Secure Network Analytics page: "Cisco Secure Network Analytics + Splunk delivers deep visibility, optimized data management, and advanced threat detection …" |
| "Cisco Duo" (6.7) | Cisco Duo | https://www.cisco.com/site/us/en/products/security/duo/index.html (title "Cisco Duo - Cisco"; "Cisco Systems is a 2026 Customers’ Choice for the Access Management market on Gartner Peer Insights™ based on reviews submitted for Cisco Duo.") |
| Stealthwatch / Secure Cloud Analytics (v1.1 6.7 only; not in v2.0) | Cisco Secure Network Analytics (Stealthwatch) | https://www.cisco.com/site/us/en/products/security/security-analytics/secure-network-analytics/index.html: "Secure Network Analytics (Stealthwatch) helps you gain confidence in securing the digital enterprise …". Secure Cloud Analytics: no page fetched. |
| Talos (not named in v2.0) | Cisco Talos | firewalls page: "Talos analyzes 900 billion security events every day …"; Secure Endpoint page: "Built-in Talos Threat Hunting" |
| "Secure Architecture for Everyone (SAFE)" (1.9), "Cisco IOS XE" (2.5) | no separate page fetched | — |
| Catalyst Center, Catalyst SD-WAN | **not named** in the v2.0 topics (v1.1 1.8 "Cisco DNA Center APIs" was removed) | — |

## Remaining doubts

- The exam page and the CCNP Security certification page still describe SCOR with the v1.1 list ("content security, … secure network access"); the v2.0 PDF and the LN page say "secure service edge, … network access". Use the PDF.
- 5.7 "Cisco Security Email Threat Defense" (PDF and release notes) does not match the product name "Cisco Secure Email Threat Defense"; probably a typo in Cisco's text, not a rename.
- The Security Cloud Control product page now reads "Security in Cisco Cloud Control"; other Cisco pages and the exam still say "Cisco Security Cloud Control". Not stated by Cisco as a rename on the pages fetched.
- Next SCOR version: none announced on 2026-12-15. The Security yearly cycle (Q1 blueprint publication) and the 3-/6-month notice rule make a change before about April 2027 unlikely; this is an inference, not a Cisco statement.
- The v1.1 → v2.0 mapping in §2 is my comparison of the two PDFs; Cisco published no change list for SCOR.
- The v2.0 PDF was created 2026-01-21 and the release notes 2026-01-29, while the go-live date is 2026-08-27 (major update, more than 6 months' notice).
