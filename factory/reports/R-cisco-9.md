# R-cisco-9 — Official facts and exam topics for 300-715 SISE (CCNP Security concentration exam)

Research date: 2026-12-15. Pages and PDFs below were downloaded on that date; quotes are verbatim. Pages already downloaded on 2026-12-15 for R-cisco-8 (Learning Network roadmaps, CCNP Security certification page, release notes PDF, Cisco learning blog Q&A, Cisco Press updates page, the ISE, Secure Client and Duo product pages) and for R-cisco-7 (Cisco exam list) were reused, not fetched again.
Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium) to read their text and PDF links. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-715 SISE v1.2 | `factory/sources/cisco/300-715-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-715-SISE-v1.2.pdf |

It is the link labelled "Download the SISE v1.2 exam topics PDF" on the Learning Network page. PDF metadata: created 2026-01-21 (Acrobat PDFMaker 25 for Word), 2 pages; footer "2026 Cisco Systems, Inc. This document is Cisco Public."

The retired v1.1 PDF was also downloaded for the comparison in §2 (not saved under `factory/sources/`, since no one can sit v1.1 any more, as in R-cisco-8): https://learningcontent.cisco.com/documents/marketing/exam-topics/300-715-SISE-v1.1.pdf (created 2023-04-10, 2 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public.").

## 0. Versions (step 1)

**Current version: v1.2, first test date 2026-08-27 (v1.1 last test date 2026-08-26). It is a minor update (dot release). No newer version is announced.** A candidate sits v1.2 on 2026-12-15, and still v1.2 in early 2027 unless Cisco announces a change (none found).

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Security tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=87f09 | Table "Security exam updates", "CCNP Concentration Exam Updates": "300-715 SISE v1.2 / Updated August 27, 2026 / SISE v1.2 Release Notes / Exam Topics". "SISE v1.2 Release Notes" links to the release notes PDF below; "Exam Topics" to `https://learningnetwork.cisco.com/s/sise-v1-2-exam-topics`. No later SISE entry. |
| Release notes PDF (created 2026-01-29): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Security_v1.2_and_v2.0_Release_Notes.pdf | "Below is a summary of the blueprint changes that will go live on August 27, 2026." then "300-715 Implementing and Configuring Cisco Identify Services Engine / v1.1 to v1.2" ("Identify" sic), followed by the changed topics only, with colour marks (red strike-through = removed, green = added; read from the rendered pages). |
| Learning Network blog, "Cisco CCNP Security Gets a Major Upgrade: What You Need to Know" (Francois Caen; header "UPDATED August 27, 2026"): https://learningnetwork.cisco.com/s/blogs/a0DQO000004N0jN2AS/cisco-ccnp-security-gets-a-major-upgrade-what-you-need-to-know | "Implementing and Configuring Cisco Identity Services Engine (300-715 SISE v1.2) stays centered on ISE and sees minor updates to strengthen identity-driven security with enhanced coverage of BYOD lifecycle management and the ISE Posture Work Center for compliance operations." Timeline: "February 9, 2026: Official announcement; exam topics for SCOR, SNCF, and SISE post online." / "February 26, 2026: SISE training is fully available (instructor-led and e-learning on Cisco U.)." / "August 27, 2026: Updated exams launch; legacy exams (SESA 300-720, SWSA 300-725, SVPN 300-730) retire." Also: "If you're mid-certification, you have until August 26, 2026, to test on current exam versions and retiring exams." |
| Cisco learning blog, 2026-08-27, "Cisco Security Certification Updates: Your Questions Answered" (Francois Caen): https://blogs.cisco.com/learning/cisco-security-certification-updates-your-questions-answered | Timeline: "Already completed: / • SISE training release. Now covers ISE 3.4 / 3.5 / August 26, 2026 / • Last day to test on all current exam versions, including SVPN, ESA, and WSA / August 27, 2026 / • First day to test on all new exams, including SCOR v2.0 and SSCA (formerly SCAZT) v2.0". Also: "In contrast, if you’re already studying Implementing and Configuring Cisco Identity Services Engine (SISE) or Designing Cisco Security Infrastructure(SDSI), carry on as planned. SDSI is unchanged, and SISE is a light refresh with current training already live." |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/sise-v1-2-exam-topics (title "SISE v1.2 Exam Topics") | "Prepare for the Implementing and Configuring Cisco Identity Services Engine (300-715 SISE) v1.2 exam with the official exam topics." |
| Exam topics PDF (above) | "Implementing and Configuring Cisco Identity Services Engine v1.2 (300-715)" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/sise.html | No version number, no date. Its "View SISE exam topics" link goes to `https://learningnetwork.cisco.com/s/sise-v1-2-exam-topics`. |
| CCNP Security certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html | "Concentration: 300-715 SISE / 300-715 SISE: Implementing and Configuring Cisco Identity Services Engine"; no version number. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-715 SISE / Implementing and Configuring Cisco Identity Services Engine / English, Japanese / CCNP Security". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | CCNP Security grid: "CCNP Security Identity Management SISE 300-715 Official Cert Guide / Minor exam revision. Use / Cisco Exam Topics with / CCNP Security Identity Management SISE 300-715 Official Cert Guide". Nothing on a later SISE version. |

- **Last date of v1.1:** 2026-08-26 (both blogs above; consistent with the release notes' go-live date of August 27, 2026).
- **Last date of v1.2:** not announced.
- **New version (v1.3 / v2.0):** not found. Where I looked: exam page, CCNP Security certification page, exam list, Learning Network exam-topics page, Learning Network roadmaps (Security tab), release notes, both blogs above, Cisco Press updates page; web searches restricted to blogs.cisco.com, learningnetwork.cisco.com, cisco.com and ciscopress.com returned only the v1.2 material.
- **Notice period** (roadmaps FAQ): "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." Same FAQ: "Minor updates are called dot releases. For example, 2.1 or 2.2 (dot release) refers to a minor blueprint update with less than 20% changes, whereas 3.0 refers to a major blueprint update with more than 20% changes." So no SISE change can go live before about mid-March 2027 (3 months from today, if announced now); this is an inference, not a Cisco statement.

## 1. Facts (v1.2)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/sise.html. Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html. Topics page: https://learningnetwork.cisco.com/s/sise-v1-2-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing and Configuring Cisco Identity Services Engine v1.2 (300-715 SISE) | PDF title: "Implementing and Configuring Cisco Identity Services Engine v1.2 (300-715)"; exam page heading "300-715 SISE / Implementing and Configuring Cisco Identity Services Engine"; LN: "Implementing and Configuring Cisco Identity Services Engine (300-715 SISE) v1.2 official exam topics" |
| Description (PDF) | "Implementing and Configuring Cisco Identity Services Engine v1.2 (SISE 300-715) is a 90-minute exam associated with the CCNP Security Certification. This exam tests a candidate's knowledge of Cisco Identity Services Engine (ISE), including architecture and deployment, policy enforcement, Web Auth and guest services, profiler, BYOD, endpoint compliance, and network access device administration. The course, Implementing and Configuring Cisco Identity Services Engine, helps candidates to prepare for this exam." | PDF (same text as v1.1 except the version number) |
| Description (exam page) | "Implementing and Configuring Cisco Identity Services Engine (300-715 SISE) is a 90-minute exam that tests a candidate's knowledge of Cisco Identity Services Engine (ISE), including architecture and deployment, policy enforcement, Web Auth and guest services, profiler, Bring Your Own Device (BYOD), endpoint compliance, and network access device administration." | exam page; the certification page has the same list ("This exam tests your knowledge of Cisco Identity Services Engine (ISE), including architecture and deployment, …"). |
| Description (LN) | "The Implementing and Configuring Cisco Identity Services Engine (300-715 SISE) v1.2 is a 90-minute certification exam that validates your knowledge of Cisco Identity Services Engine (ISE). Passing this exam earns you the Cisco Certified Specialist - Security Identity Management certification and satisfies the concentration exam requirement for the CCNP Security certification. The exam covers: Architecture and deployment / Policy enforcement / Web Auth and guest services / Profiler / BYOD / Endpoint compliance / Network access device administration" | LN page (it drops "Implementation" from the Specialist name; see "What it earns") |
| Duration | 90 minutes | exam page: "Duration 90 minutes"; certification page: "Duration: 90 minutes"; LN: "Duration: 90 minutes." |
| Languages | **English** (exam page, LN) or **English, Japanese** (certification page, exam list): the Cisco pages disagree. **Not offered in French** on any page. | exam page: "Languages English"; LN: "Languages: English."; certification page: "Languages: English, Japanese"; exam list: "English, Japanese" |
| Price | US$300 or Cisco Learning Credits | exam page: "Price $US300, or use Cisco Learning Credits"; certification page: "Cost: $US300, or use Cisco Learning Credits"; LN: "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page; LN: "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, release notes, both blogs) | — |
| First / last test date | first: 2026-08-27; last: not announced | roadmaps, release notes, blogs (§0) |
| What it earns | Cisco Certified Specialist – Security Identity Management Implementation; counts as the concentration exam of CCNP Security (with the core exam 350-701 SCOR) | exam page: "Passing this exam earns you the Cisco Certified Specialist - Security Identity Management Implementation certification, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Security certification. Passing this exam also can be used towards recertification." Exam page "Certifications" list: "Cisco Certified Network Professional (CCNP) Security / Cisco Certified Specialist - Security Identity Management Implementation". Certification page: "Passing this exam earns you the Cisco Certified Specialist - Security Identity Management Implementation certification." and "To earn your certification, you’ll take a core exam and a concentration exam of your choice." SCOR blog: "Your v1.1 pass still combines with any Security concentration exam to award the CCNP Security certification, including if you sit that concentration exam on or after August 27, 2026." Not a CCIE qualifying exam (only SCOR is). |
| Prerequisites | None | certification page: "Prerequisites: None" |
| Validity | 3 years | certification page: "Valid for: 3 years" |
| Recertification | counts | certification page: "This exam can be used toward recertification"; LN: "Recertification: This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`. (The exam page "Schedule exam" and LN "Schedule your exam" buttons go to `https://cp.certmetrics.com/cisco/en/login`, Cisco's certification tracking login.) |
| Training | Course "Implementing and Configuring Cisco Identity Services Engine"; Cisco U. learning path | exam page link `https://u.cisco.com/paths/implementing-configuring-cisco-identity-services-engine-11`; LN "SISE Learning Path on Cisco U." → `https://u.cisco.com/paths/implementing-configuring-cisco-identity-services-engine-21111`. SCOR blog: "SISE training release. Now covers ISE 3.4 / 3.5". |

Domains (weights from the PDF, which match the LN page and are unchanged from v1.1; 7 domains, **27 topics x.y and 12 lettered sub-topics**):

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Architecture and Deployment | 10% | 1.1–1.4 (4) | — |
| 2.0 Policy Enforcement | 25% | 2.1–2.7 (7) | 2.2.a–e (5), 2.4.a–d (4) |
| 3.0 Web Auth and Guest Services | 15% | 3.1–3.3 (3) | — |
| 4.0 Profiler | 15% | 4.1–4.4 (4) | — |
| 5.0 BYOD | 15% | 5.1–5.4 (4) | 5.1.a–c (3) |
| 6.0 Endpoint Compliance | 10% | 6.1–6.3 (3) | — |
| 7.0 Network Access Device Administration | 10% | 7.1–7.2 (2) | — |

Notes on the v1.2 text:
- 2.3 "Configure wireless network access using 802.1X" and 2.4 "… using 802.1X and IBNS 2.0" write "802.1X" (capital X) in the PDF; the release notes write "802.1x" and "Configured wired network access" (typo). The saved PDF text is the reference.
- 5.2 "Configure BYOD device on-boarding using internal CA with Cisco switches and Cisco wireless LAN controllers" names no product line (no "Catalyst").
- No AI, cloud, pxGrid, Duo, Secure Client or Catalyst Center topic: SISE v1.2 names only "Cisco TrustSec" (2.6) and "Cisco ISE Posture Work Center" (6.3) as products besides ISE itself.

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, the change from v1.1 (retired 2026-08-26) to v1.2 (current), from my diff of the two PDFs, checked against the colour-marked release notes. v1.1 had 29 topics x.y and 13 lettered sub-topics; v1.2 has 27 and 12. Domains, names and weights are unchanged.

**Added in v1.2:**
- 2.4.d Host mode (release notes: green)
- 5.4 Implement BYOD device lifecycle operations (release notes: green)
- 6.3 Configure posture services with the Cisco ISE Posture Work Center (release notes show it as v1.1 6.4 reworded: "Configure posture ~~agents and operational modes~~ services with the Cisco ISE Posture Work Center")

**Removed in v1.2:**
- 2.2.f SAML IDP; 2.2.g Rest ID (release notes: red strike-through)
- 5.4 Configure block list/allow list (red)
- 6.3 Configure the compliance module (red)
- 6.4 Configure posture agents and operational modes (replaced by the new 6.3 above)
- 6.5 Describe supplicant, supplicant options, authenticator, and server (red)

**Reworded (not marked in the release notes; found only by comparing the PDFs):**
- 7.1 "Compare AAA protocols" → "Describe AAA protocols"
- 7.2 "Configure TACACS+ device administration and command authorization" → "Configure TACACS+ device administration, command authorization, and accounting"

Every other topic (1.1–1.4, 2.1, 2.2.a–e, 2.3, 2.4.a–c, 2.5–2.7, 3.1–3.3, 4.1–4.4, 5.1 with a–c, 5.2, 5.3, 6.1, 6.2) has the same wording in v1.1 and v1.2.

### Topics shared with 350-701 SCOR v2.0 (`factory/sources/cisco/350-701-v2.0.txt`)

No SISE v1.2 topic has the same wording as a SCOR v2.0 topic. Subject overlaps (my reading):

| SISE v1.2 | SCOR v2.0 |
|---|---|
| 2.3 wireless and 2.4 wired network access using 802.1X; 2.5 Implement MAB | 6.3 Configure network access control mechanisms such as 802.1X and MAB with Cisco Identity Services Engine |
| 4.3 Implement CoA | 6.4 Configure network access with CoA |
| 3.2 guest access services; 4.1 profiler services; 5.1 BYOD; 6.1 posture services | 6.1 Describe identity management and secure network access concepts such as guest services, profiling, posture assessment, and BYOD |
| 6.1–6.3 endpoint compliance and posture | 5.3 Describe endpoint posture assessment solutions to ensure endpoint security; 6.2 Describe device compliance and application control |
| 7.1 Describe AAA protocols; 7.2 Configure TACACS+ device administration, command authorization, and accounting | 2.6 Troubleshoot AAA for device and network access such as TACACS+ and RADIUS |
| 2.6 Configure Cisco TrustSec | 2.3 Configure network infrastructure security methods (network segmentation using VLANs or SGTs; …) |
| 2.2.c PKI; 5.3 Configure certificates for BYOD | 1.5 cryptography security components such as … PKI, … certificate-based authorization |
| 2.2.d Multifactor authentication | 6.7 Describe Cisco Duo in a zero-trust security architecture (… MFA, …) |

## 3. Names checked (step 5)

Product names in the v1.2 topics, and the names the task asked about, with a Cisco page showing the current name (fetched 2026-12-15 unless said otherwise):

| Name | In SISE v1.2? | Current name confirmed | Cisco page |
|---|---|---|---|
| Cisco Identity Services Engine (ISE) | exam title, 6.3 "Cisco ISE" | Cisco Identity Services Engine (ISE); **current release 3.5** (GA 2025-09-22; cumulative patch 5 GA 2026-12-14). No ISE 3.6 listed. | Product page https://www.cisco.com/site/us/en/products/security/identity-services-engine/index.html (title "Cisco Identity Services Engine (ISE)  - Cisco"; "ISE 3.5 Release / Use the latest patch in Cisco ISE 3.5 release-train to experience new features, and fixes."). Release notes list https://www.cisco.com/c/en/us/support/security/identity-services-engine/products-release-notes-list.html (newest: "Release Notes for Cisco Identity Services Engine, Release 3.5"). Release notes https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/release_notes/cisco-ise-release-notes-35.html, table "New and changed information": "2026-12-14 / General availability of Cisco ISE release 3.5 cumulative patch 5." … "2025-09-22 / General availability of Cisco ISE release 3.5." Training covers "ISE 3.4 / 3.5" (SCOR blog). |
| "Cisco ISE Posture Work Center" (6.3) | yes | menu "Work Centers > Posture" in ISE 3.5 | ISE 3.5 Administrator Guide, Compliance chapter: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_compliance.html ("Work Centers > Posture > Posture Policy"). |
| Compliance module, posture agents (v1.1 6.3, 6.4; removed from the topics) | no | still ISE features | Same Compliance chapter ("Compliance Module", "Create a Posture Agent Profile", "Configure Agent Stealth Mode Workflow", "Configure Cisco Temporal Agent Workflow"); release notes: "For osquery condition support, you must use compliance module 4.3.3394 or later and Cisco Secure Client 5.1.7 or later versions." |
| "Cisco TrustSec" (2.6), Security Group Tags | yes (SGTs not named) | Cisco TrustSec Software-Defined Segmentation; security group tags | https://www.cisco.com/site/us/en/solutions/networking/trustsec/index.html (title "Cisco TrustSec Software-Defined Segmentation - Cisco"; "Policy is defined through security groups." and "Use Cisco ISE to manage TrustSec security group tags and share information with other group-based policy schemes."). ISE 3.5 admin guide chapter is named "Segmentation". |
| "IBNS 2.0" (2.4) | yes | "Identity Based Networking Services" in IOS XE guides | Security Configuration Guide, Cisco IOS XE 17.15.x (Catalyst 9300 Switches): https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg.html (chapters "Identity Based Networking Services Overview", "Configuring Identity Control Policies", "Configuring IEEE 802.1x Port-Based Authentication") |
| "Cisco switches" (5.2) → Catalyst 9000 | generic only | Cisco Catalyst 9000 switching family | https://www.cisco.com/site/us/en/products/networking/switches/catalyst-9000-switches/index.html (title "Cisco Catalyst 9000 Switching Family  - Cisco"; "Help ensure a more secure experience and bring exceptional speed and scale with our new Catalyst 9000X models.") |
| "Cisco wireless LAN controllers" (5.2) → Catalyst 9800 | generic only | **Cisco 9800 Series Wireless Controllers**: new models are named "CW9800" (CW9800H2, CW9800H1, CW9800M, CW9800L) next to "Catalyst 9800-CL"; documentation still says "Cisco Catalyst 9800 Series Wireless Controller" | WLC page (the Catalyst 9800 URL redirects here): https://www.cisco.com/site/us/en/products/networking/wireless/wireless-lan-controllers/index.html ("Explore our Cisco 9800 Series Wireless Controllers and Cisco Campus Gateways"; "Twice the capacity of the base Catalyst 9800-L controller"). Config guide: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg.html (title "Cisco Catalyst 9800 Series Wireless Controller Software Configuration Guide, Cisco IOS XE 17.15.x - Cisco"). Write "Cisco wireless LAN controller" / "Catalyst 9800" as the topics allow; AireOS controllers are history. |
| Cisco Secure Client (formerly AnyConnect) | not named (posture agent) | Cisco Secure Client (including AnyConnect); **AnyConnect Secure Mobility Client v4.x: "Status: Not Orderable", "End-of-Support Date: 31-Mar-2027"**; "Secure Client 5 / Status: Available / Release Date: 31-May-2022" | Product page https://www.cisco.com/site/us/en/products/security/secure-client/index.html (heading "Cisco Secure Client (including AnyConnect)"); support page https://www.cisco.com/c/en/us/support/security/anyconnect-secure-mobility-client/series.html (title "Cisco Secure Client (including AnyConnect) - Cisco"). The ISE 3.5 Compliance chapter still has one old note "Stealth mode requires AnyConnect version 4.4 and later." Use "Cisco Secure Client". |
| Cisco pxGrid | not named | Cisco pxGrid (Platform Exchange Grid); pxGrid Cloud; pxGrid Direct | ISE product page: "Share context with more than 70 third-party security, identity, mobility, asset, and operations tools through pxGrid and open APIs."; ISE 3.5 release notes: "It also adds a pxGrid Endpoint topic, expands pxGrid Cloud to more regions …"; ISE 3.5 admin guide chapter "Cisco pxGrid". |
| Catalyst Center (formerly DNA Center) | not named | Cisco Catalyst Center | https://www.cisco.com/site/us/en/products/networking/catalyst-center/index.html (title "Cisco Catalyst Center - Cisco"; "Now available: Cisco Catalyst Center 3.2.3 release"). Rename "Cisco DNA Center was changed to Cisco Catalyst Center" (CCNP Enterprise release notes, see R-cisco-6). |
| Cisco Duo | not named (2.2.d "Multifactor authentication") | Cisco Duo | https://www.cisco.com/site/us/en/products/security/duo/index.html (title "Cisco Duo - Cisco", R-cisco-8 copy); Duo doc "Duo Multifactor Authentication and Identity Sync for Cisco ISE" (below). |
| Microsoft Active Directory / Entra ID (2.1, 2.2.b) | "AD" | ISE 3.5 uses "Microsoft Entra ID" (formerly Azure AD) | ISE 3.5 release notes: "certificate-based authentication with Microsoft Entra ID attributes for authorization" and "continuous access evaluation based on Microsoft Entra ID risk signals". |
| Cisco Security Cloud Control | not named | (see R-cisco-8: page now titled "Security in Cisco Cloud Control") | — |
| Hardware (1.3) | "hardware and virtual machine performance specifications" | Cisco Secured Network Server (SNS) 3700 and 3800 series appliances | ISE 3.5 Installation Guide: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/g_systemrequirements/r_hardwareandvirtualappliancerequirements.html ("Cisco SNS-3700 Series Appliance Hardware Installation Guide", "Cisco SNS-3800 Series Appliance Hardware Installation Guide") |

Retired or renamed since the topics were written: none of the names the v1.2 topics use (ISE, TrustSec, Posture Work Center, IBNS 2.0) has been renamed. Around them: AnyConnect is now Cisco Secure Client (AnyConnect 4.x end of support 31-Mar-2027); DNA Center is Catalyst Center; Azure AD is Microsoft Entra ID; new 9800 controllers are branded "CW9800".

## 4. Documentation hosts (step 6)

Hosts a SISE writer will need, with one example URL that answered on 2026-12-15, and whether the `cisco` entry of `lib/vendors.ts` accepts it (`isDocsUrl`: host in `docsHosts`, and path in `docsPaths` when the host has one). File read, not edited.

| Host | Use | Example URL (answered) | Accepted by `lib/vendors.ts` (cisco)? |
|---|---|---|---|
| `www.cisco.com` | ISE 3.5 admin, install and release notes; IOS XE 802.1X / IBNS 2.0 / TrustSec / TACACS+ guides for Catalyst 9000; Catalyst 9800 configuration guide; tech notes (`/c/en/us/support/docs/...`) | https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_compliance.html; tech note https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/220997-create-ise-network-devices-using-ers-api.html (title "Create ISE Network Devices Using ERS API - Cisco") | yes |
| `developer.cisco.com` | pxGrid API (and ISE ERS / OpenAPI) | https://developer.cisco.com/docs/pxgrid/ (renders with JavaScript; title "pxGrid Cloud - Cisco pxGrid API - Cisco DevNet") | yes. **But** the ISE API pages (`https://developer.cisco.com/docs/identity-services-engine/latest/`, `…/latest/open-api/`, `…/latest/setting-up/`, `https://developer.cisco.com/identity-services-engine/`) all landed on the DevNet home page on 2026-12-15 (headless browser and fetch), so they are not usable as references today; use the ISE admin guide or the tech note above for ERS/OpenAPI facts. |
| `ciscoisesdk.readthedocs.io` | Python SDK for the ISE APIs | https://ciscoisesdk.readthedocs.io/en/latest/ (title "ciscoisesdk — ciscoisesdk 2.1.2 documentation") | yes |
| `duo.com` (`/docs/`) | Duo MFA with ISE (2.2.d) | https://duo.com/docs/ciscoise-api (title "Duo Multifactor Authentication and Identity Sync for Cisco ISE \| Cisco Duo") | yes (path `/docs/`). Note `https://duo.com/docs/cisco-ise-radius` and `/docs/ise` are 404; the RADIUS guide is `https://duo.com/docs/ciscoise-radius` (from search, not fetched). |
| `www.rfc-editor.org` | RADIUS, CoA (RFC 5176), TACACS+ (RFC 8907), EAP | https://www.rfc-editor.org/rfc/rfc8907.html (title "RFC 8907: The Terminal Access Controller Access-Control System Plus (TACACS+) Protocol"); https://www.rfc-editor.org/rfc/rfc5176.html | yes |
| `standards.ieee.org` | IEEE 802.1X | https://standards.ieee.org/ieee/802.1X/7345/ (title "IEEE SA - IEEE 802.1X-2020") | yes |
| `learn.microsoft.com` | Active Directory, Entra ID (2.1, 2.2.b) | https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview (title "Active Directory Domain Services overview \| Microsoft Learn") | yes, via `docsPaths` (`/en-us/windows-server/identity/`, `/en-us/entra/`); `vendorOfUrl` attributes it to Microsoft first, as for the other Cisco exams |
| `github.com/cisco-pxgrid/...` | pxGrid sample code | not tested (GitHub is not reachable from this session) | **no**: only `/meraki/dashboard-api-python` and `/ciscodevnet/` are allowed on github.com. Not needed: developer.cisco.com covers pxGrid. |

No new host is needed for SISE; every source a writer needs is on hosts the cisco entry already accepts.

## Remaining doubts

- **Languages:** the exam page and the LN page say "English"; the CCNP Security certification page and the exam list say "English, Japanese". French is not offered either way (Certidrill: English only).
- **Specialist name:** exam page and certification page say "Cisco Certified Specialist - Security Identity Management Implementation"; the LN page says "Cisco Certified Specialist - Security Identity Management". Use the exam page's name.
- The release notes do not mark the 7.1 ("Compare" → "Describe") and 7.2 (+ "accounting") changes, and number the new Posture Work Center topic 6.4 while the v1.2 PDF numbers it 6.3. The saved PDF text is the reference.
- The release notes' title reads "Cisco Identify Services Engine" and 2.4 "Configured wired network access": typos in Cisco's text, not in the PDF.
- Next SISE version: none announced on 2026-12-15. With the 3-month notice rule for minor updates, nothing can go live before about mid-March 2027; this is an inference, not a Cisco statement.
- The DevNet ISE API documentation (`developer.cisco.com/docs/identity-services-engine/...`) redirected to the DevNet home page on 2026-12-15; it may be a temporary site change (DevNet blog posts mention "Rebuilding PubHub"). Recheck before citing it.
- ISE 3.5 is the release the official training covers ("ISE 3.4 / 3.5"); the exam topics name no release. Write for ISE 3.5 and avoid patch-5-only features (released 2026-12-14) as exam content.
