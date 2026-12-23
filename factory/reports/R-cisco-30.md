# R-cisco-30 — Official facts and exam topics for 350-801 CLCOR (CCNP and CCIE Collaboration core exam)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN) pages, `developer.webex.com`, `developer.cisco.com` and `roomos.cisco.com` need JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. `help.webex.com` and other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[TOC]** = chapter seen in the table of contents of a guide I opened; the chapter itself was not opened.
- **[LM]** = page named for this topic by Cisco's learning matrix, not opened.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)** = fact taken from that report, not reread.
- No mark = page read directly (`curl` or Chromium).

**Access notes**
- **Rule slips, three messages:** in one, two `www.cisco.com` WebFetches went together (retired-exams list and CLCOR course page); in two others a `www.cisco.com` WebFetch went with a Bash call (CUCM support page; list of old design guides). Every other one was alone.
- Refusals, not worked around: `www.webex.com` (403), `community.cisco.com` (403), `www.fcc.gov` (403), one `github.com/CiscoDevNet` page (403). One `curl` to `home.pearsonvue.com` failed on certificate verification. Guessed PDF names on `learningcontent.cisco.com` return 403, as non-existent files do there.
- 404 on guessed addresses: one design guide on `www.cisco.com`, the SXML and Unity Connection pages of `developer.cisco.com`, two pages of `developer.webex.com`.
- No page addressed an instruction to an AI.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 350-801 CLCOR v2.0 | `factory/sources/cisco/350-801-v2.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0-new.pdf |

PDF created 2025-07-29, 4 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." The LN page has the same topics and weights, with one typing error (3.5 "Cisco USM APIs" for "Cisco UCM APIs").

## Certidrill code: `clcor`

- Code, acronym and version confirmed. Title on the PDF: "Implementing and Operating Cisco Collaboration Core Technologies v2.0 (350-801)". The exam list still shows the older "Implementing Cisco Collaboration Core Technologies" [WF], which is also the name of the course.
- `clcor` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited). The list ends with `"wlcor", "wlsi"`.

## 0. Versions (step 1)

**Only one current version: v2.0, live since 2026-02-03. No new version, renaming or retirement is announced.** A candidate sits v2.0 on 2026-12-23, and still v2.0 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Collaboration tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=2 | "350-801 CLCOR v2.0 / Updated February 3, 2026 / Exam Topics / CLCOR v2.0 Learning Matrix". No release notes link, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/clcor-exam-topics | "The Implementing and Operating Cisco Collaboration Core Technologies (350-801 CLCOR) v2.0 is a 120-minute exam" |
| Learning blog (November 5, 2025): https://blogs.cisco.com/learning/the-future-of-collaboration-is-here | "Last day to test on v1.2 topics: February 2, 2026 First day to test on v2.0 topics: February 3, 2026"; "Cisco is introducing a 50/50 split between cloud and on-premises collaboration content" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/clcor.html | "350-801 CLCOR". No version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/collaboration/ccnp-collaboration/index.html | "350-801 CLCOR: Implementing and Operating Cisco Collaboration Core Technologies". No notice of change [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "350-801 CLCOR", CCNP and CCIE Collaboration, "English" [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | CLCOR is absent. 300-810 CLICA, 300-815 CLACCM, 300-820 CLCEI and 300-835 CLAUTO retired on February 2, 2026 [WF] |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | "CCNP and CCIE Collaboration Core CLCOR 350-801 Official Cert Guide, Second Edition", written for v1.x. No v2.0 book listed. |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "Data Center, Wireless, & Collaboration": "Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". It is "an example of a typical yearly cycle".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." Exams "will be updated only if necessary". With nothing published today, a minor change before about 2027-03-23, or a major one before about 2027-06-23, would break the rule. Q3 2027 is the likely earliest slot. Inference, not a Cisco statement: read the Collaboration tab again before publishing.

## 1. Facts (v2.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing and Operating Cisco Collaboration Core Technologies v2.0 (350-801 CLCOR) | PDF title |
| Description | "This exam certifies a candidate's knowledge of implementing core collaboration technologies including infrastructure and design, protocols, and endpoints, Cisco IOS XE gateway and media resources, Call Control, QoS, and collaboration applications. The course, Implementing Cisco Collaboration Core Technologies, helps candidates to prepare for this exam." | PDF (line breaks removed) |
| Duration | 120 minutes | PDF "120-minute exam"; LN "Duration: 120 minutes."; exam page and certification page [WF] |
| Price | US$400 or Cisco Learning Credits | LN "$400 USD, or redeemable with Cisco Learning Credits."; exam page "$US400" [WF] |
| Languages | **English only. Not offered in French.** | LN "Englis." (typing error on the page); "English" on the exam page, exam list and certification page [WF] |
| Question formats | Performance-based, multiple choice, drag-and-drop | LN "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | LN "Pass/fail results are typically available online within 48 hours." |
| First / last test date | 2026-02-03 / not announced | §0 |
| What it earns | Cisco Certified Specialist – Collaboration Core; core exam of CCNP Collaboration (with one concentration exam: 300-815 CLACC, 300-820 CLHCT or 300-830 CLCCE); qualifying exam of CCIE Collaboration | LN "Cisco Certified Specialist - Collaboration Core"; PDF "associated with the CCNP and CCIE Collaboration Certifications" |
| Prerequisites | None | certification page [WF] |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years" [WF]; LN "This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-10, R-cisco-21, not reopened) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Infrastructure and Design | 15% | 1.1–1.5 (5) | 1.1.a–i (9), 1.4.a–e (5), 1.5.a–e (5) = 19 |
| 2.0 Protocols and Endpoints | 10% | 2.1–2.3 (3) | 2.1.a–e (5), 2.2.a–d (4) = 9 |
| 3.0 On-Premises Call Control | 30% | 3.1–3.7 (7) | 3.3.a–g (7), 3.5.a–c (3), 3.6.a–c (3), 3.7.a–b (2) = 15 |
| 4.0 Voice Gateways and Session Border Controllers | 10% | 4.1–4.3 (3) | 4.1.a–e (5) |
| 5.0 Cloud and Hybrid Services | 25% | 5.1–5.10 (10) | 5.4.a–g (7), 5.7.a–c (3) = 10 |
| 6.0 Media and QoS | 10% | 6.1–6.4 (4) | — |
| **Total** | **100%** | **32** | **58** |

**Notes on the text**
- **Exclusions written in the topics:** SRST (1.1.e), Skinny and Jabber (2.1), H.323 dial peers (4.1.d). Do not write questions on them, and do not use them as more than a distractor.
- "CSR/PA" (1.1) = Collaboration Systems Release and Preferred Architecture. The PA 15 Design Overview (§3.7) is therefore the reference of 1.1.
- The verbs matter: domain 5 is Describe / Configure / Implement; the matching CLHCT topics say Troubleshoot. In domain 1, 1.4 and 1.5 are Troubleshoot.
- "RFC 2833/4733" (2.2.c, 4.1.a): RFC 4733 replaces RFC 2833. Cisco screens still say 2833.
- **The official course is older than the topics.** https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/clcor.html still lists H.323, MGCP, SCCP, IM and Presence and Jabber [WF]. Follow the topics, not the course.
- **Learning matrix:** https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Collaboration_v2.0_Learning_Matrix.xlsx (sheet "CCNP Collab Core 2.0"). Many of its links are old (CUCM 4.0 and 11.5, Unity Connection 10.x, IOS 15M&T, SRND 12). For 5.3 it names the spam-call article, which is not about toll fraud (§3.3).
- **Releases to write for:** the CCIE Collaboration v3.1 equipment list (https://learningcontent.cisco.com/documents/marketing/exam-topics/CCIE-Collab-31-equipment-SW_15x.pdf) names Unified CM 15.x, Unity Connection 15.x, Expressway 15.x, IOS XE 17.12.x and the latest Webex App. Good hint for CLCOR too (my reading).

## 2. Differences and shared topics (step 4)

No announced version to compare with. For information, my comparison of v2.0 with the previous v1.2 (https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v1.2.pdf), useful because most third-party material still follows v1.2:

| | v1.2 | v2.0 |
|---|---|---|
| Domains | Infrastructure and Design 20; Protocols, Codecs, and Endpoints 20; IOS XE Gateway and Media Resources 15; Call Control 25; QoS 10; Collaboration Applications 10 | 15 / 10 / 30 / 10 / 25 (cloud and hybrid, new) / 10 |
| **Added** | — | 1.1.a deployment offerings; 1.1.d codec features; default security features (1.1.h); 1.3 cluster upgrade; 1.4 troubleshooting of SSO, OAuth and SRTP; 2.1.e Webex App; SRTP in SDP (2.2.b); registration on CUBE (2.3); route groups and lists, time-of-day, FAC, urgent priority (3.3); 3.4 monitoring tools; 3.5 UCM APIs; routing rules (3.6.c); RBAC (3.7.b); 4.1.e redundancy; SIP profiles and tenants (4.2); 5.1–5.3; operating modes, translation patterns, trunks and route groups (5.4); 5.5, 5.7, 5.9, 5.10; SCIM and RBAC (5.8); 6.1 as troubleshooting |
| **Removed** | Licensing (1.1.a); TFTP and HTTP (1.3.f); SNMP (1.5.a); SIP OAuth as a topic (2.5); choice of a codec for a scenario (2.2); SIP route patterns (4.3.e); ILS and URI calling (4.3.f); MRA as a topic (4.4); class models (5.3); list of DiffServ values (5.4); location-based CAC (5.6) | — |
| **Reworded or moved** | "digit analysis process" (4.1); certificates: configure (1.3.g); DHCP, CDP, LLDP: configure (1.3); Control Hub features (1.6), Directory Connector (1.5.c), Webex Calling dial plan features (4.5), Webex App deployment (6.4); hybrid local gateway (3.4) | "call routing process" (3.1); x.509: troubleshoot (1.4.b); DHCP, CDP/LLDP: troubleshoot (1.5); spread over 5.4, 5.6 and 5.8; "on-premises and cloud calling" (4.1) |

A removed topic can still be needed as background (codecs, CAC and DSCP values are in the PA that 1.1 refers to).

**Shared with ENCOR 350-401 v1.2** (`factory/sources/cisco/350-401-v1.2.txt`): the overlap is small.

| CLCOR | ENCOR | Remark |
|---|---|---|
| 6.2, 6.3, 6.4 | 1.4 "Interpret QoS configurations" | ENCOR reads QoS; CLCOR configures LLQ and adds the voice trust boundary |
| 1.5.b | 3.3.a (NTP and PTP) | CLCOR troubleshoots NTP for Unified CM |
| 3.5, 5.7 | 5.3 REST API security; 6.5 REST response codes | same principles, other products |

Other courses of the catalogue that overlap: CCNA (NTP, DNS, DHCP, CDP/LLDP), WLSI 2.x (wireless QoS, for 6.2), CCNA Automation 200-901 (2.2 webhooks, 3.4 and 3.9.b Webex APIs).

**Shared with 300-820 CLHCT v2.0** (`factory/sources/cisco/300-820-v2.0.txt`): large overlap in domain 5. Agree on facts with the CLHCT course.

| CLCOR v2.0 | CLHCT v2.0 |
|---|---|
| 1.4.a SSO (troubleshoot) | 1.1 SSO (configure) |
| 2.1.d, 2.1.e, 2.3 (onboarding, Webex App, registration) | 3.5 registration to the cloud |
| 4.1 gateways for cloud calling | 1.4.a–b certificate-based and registration-based local gateways |
| **5.4.a–g call routing (configure)** | **3.2.a–g, the same seven items (troubleshoot)**; 5.2 advanced dial plans |
| 5.1, 5.2 | 3.1 |
| 5.5 meetings, 5.6 messaging | 3.3, 3.4; 4.1.c |
| 5.7 cloud APIs | 7.1, 7.3 |
| 5.8 Directory Connector, SCIM, RBAC | 1.2, 2.1.a–c, 4.1.a |
| 5.9 Cloud Connected UC | 5.1.a |
| 5.10 Hybrid Services | 1.3 hybrid calendar, 6.3 hybrid data security |
| 6.1, 6.2 | 2.2 bandwidth and QoS |

Only in CLHCT: survivability, Control Hub calling features, AI features, migration tools, security realm, macros.

## 3. Names and versions checked (step 5)

Short forms: `TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `UC/` = `TD/voice_ip_comm/`; `SG/` = `UC/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/`; `FG/` = `UC/cucm/admin/cucm_b_feature-configuration-guide-for-15/`; `AG/` = `UC/cucm/admin/15/adminGd/cucm_b_administration-guide-15/`; `UG/` = `UC/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/`; `CB/` = `TD/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/`; `CX/` = `UC/connection/15/administration/guide/b_15cucsag/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/`; `SU/` = `https://www.cisco.com/c/en/us/support/`; `WX/` = `https://help.webex.com/en-us/article/`.

### 3.1 On-premises applications

| Product | Current state on 2026-12-23 | Page |
|---|---|---|
| **Cisco Unified Communications Manager** | Release **15** (16-Oct-2023); latest update **15SU5** (notes of 14-Oct-2026). Release 14: not orderable, end of support **30-Apr-2027**, latest 14SU6. 12.5 ended 31-Aug-2025, 11.5 ended 31-May-2024. | `SU/unified-communications/unified-communications-manager-callmanager/series.html` [WF] |
| 15SU5 release notes | Public CAs stop issuing the **Client Authentication EKU** by March 2027: 15SU5 separates server and client certificates and can ignore the client EKU. Not supported in 15: Call Control Discovery via SAF, 32-bit TSP, Remote Call Control with Lync. Desk Phone 9800 needs 12.5(1)SU9, 14SU4 or later, or 15SU2 or later. | `UC/cucm/rel_notes/15/SU5/cucm_b_release-notes-for-cucm-imp-15su5.html` [WF] |
| **IM and Presence Service** | Active, released with Unified CM (15SU5). **Not named in the topics.** Optional in Dedicated Instance. | same; `WX/dk3o5r/Introduction-to-Dedicated-Instance` |
| **Cisco Unity Connection** | Release 15; latest notes 15 SU4 (08-Jun-2026) | `SU/unified-communications/unity-connection-version-15/model.html` [WF] |
| **Cisco Expressway** (C and E) | X15.4 release notes (13-Apr-2026); **X15.5** guides published (Administrator Guide 17-Apr-2026). X12.x no longer supported. | support series page [WF]; `UC/expressway/admin_guide/X15-5/exwy_b_cisco-expressway-administrator-guide-x155.html` [TOC] |
| **Cisco Emergency Responder** | 15SU5 (14-Oct-2026). Not named in the topics. | `UC/cer/15su5/english/release_notes/guide/cer0_b_cisco-emergency-responder-release-notes-15SU5.html` [WS] |
| **Cisco Meeting Server** | **Active**: 4.0 (30-Nov-2026), 4.0.1 (22-Dec-2026). CMS 1000 and 2000 M6 end of sale; new Small M7 and Medium M8. Not named in the topics. | `SU/conferencing/meeting-server/series.html` [WF] |
| **Cisco Prime Collaboration** (Provisioning, Assurance) | **Retired**: end of sale 2021-10-14, end of support 2024-10-31. PA 15 still names it for bandwidth management: do not teach it. | https://www.cisco.com/c/en/us/obsolete/unified-communications/cisco-prime-collaboration-provisioning-12-6.html [WS] |
| **Prime Collaboration Deployment (PCD)** | **Different product, still used**: upgrades and migrations to 15 "require PCD Release 15". Needed for topic 1.3. | `UG/cucm_m_planning-the-upgrade-15.html` [WF] |
| **Licensing** | Cisco Smart Software Manager (Smart Licensing); licence reservation for closed networks. No longer a topic. | PA 15 (§3.7); `SG/cucm_b_system-configuration-guide-14_chapter_01.html` [TOC] |

**Cluster upgrade, topic 1.3** (`UG/cucm_m_planning-the-upgrade-15.html`, [WF]): release 15 has direct standard upgrades (12.5 and 14) and no direct refresh upgrade; older sources need PCD Migration or Fresh Install with Data Import. Tools: Unified OS Administration, CLI, PCD. The new version is installed on the inactive partition, then switched. Switch the Unified CM publisher first, then subscribers, then IM and Presence nodes, and wait for database replication. 14SU4 must go to 15SU2 or later. An upgrade-readiness COP file is recommended first.

### 3.2 Gateways and session border controller

| Product | Current state | Page |
|---|---|---|
| **Cisco Unified Border Element (CUBE)** | Guide "Cisco IOS XE 17.6 Onwards", updated September 29, 2026 | `TD/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book.html` [WF] |
| What changed | **H.323 not supported from 17.6.1a**; TLS 1.3 from 17.15.1a; warnings for old TLS and weak ciphers in 17.18.2; dual certificates and TLS compliance controls in 26.1.1; new Secure Routers in 26.2.1 | `CB/cube_m_newnchanged_info.html` [WF] |
| **Unified SRST** | Version 15.0 with IOS XE 26.x (roadmap updated September 29, 2026). Excluded by 1.1.e. | `UC/cusrst/admin/sccp_sip_srst/configuration/guide/SCCP_and_SIP_SRST_Admin_Guide/srst_roadmap.html` [WF, first part] |
| **Webex Calling Survivability Gateway** | "available with Cisco IOS XE Dublin 17.12.3 version or later releases" (the SRST roadmap says from 17.9.3a). A CLHCT topic, not CLCOR. | `WX/d68vi1/Site-Survivability-for-Webex-Calling` |
| **Local Gateway** | Registration-based: "require Cisco IOS XE 17.6.1a or later versions. Cisco IOS 17.12.2 or later is recommended." Certificate-based: mutual TLS, port 5062; registration-based: port 8934. | `WX/jr1i3r/Configure-Local-Gateway-on-Cisco-IOS-XE-for-Webex-Calling` |

### 3.3 Webex

| Name | Current state | Page |
|---|---|---|
| **Webex Calling** | Current name. PSTN options: **Cisco PSTN (Cisco Calling Plan), Cloud Connected PSTN, premises-based PSTN (Local Gateway)** | `WX/n0xb944/Configure-trunks,-route-groups,-and-dial-plans-for-Webex-Calling` |
| **Webex Calling Dedicated Instance** | Active, 15SU4a for all applications. Unified CM, Unity Connection, Expressway, Emergency Responder (Americas), IM and Presence and SME optional | `WX/dk3o5r/Introduction-to-Dedicated-Instance` (October 16, 2026); `WX/rdmb0/What's-new-in-Webex-Calling` |
| **Cloud Connected PSTN (CCP)** | Current name | `WX/n0xb944/…`; for Dedicated Instance: `WX/nw3ygtq` (title "Cloud Connected PSTN for Dedicated Instance") |
| **Webex App** | Formerly Webex Teams. Version 46.12 (December 2026) | `WX/ne3khsm` |
| **Cisco Jabber** | **Still supported**: 15.3 (13-Oct-2026). 12.8 and 12.9 have an end-of-life notice (14-Jan-2026). No end of life for the whole client. Excluded by 2.1. | `SU/unified-communications/jabber-windows/series.html` [WF] |
| **Control Hub** | Current name | `WX/u9dlxd` (what's new, December 16, 2026) |
| **Webex Meetings** | Current; managed in Control Hub | `WX/naqlzeu`; `WX/ov50hy` |
| **Webex Edge** | Edge Audio, Edge Connect, Video Mesh are current | `WX/b6vrdc`; `WX/13d11e/Webex-Edge-Connect` (already cited in the catalogue); PA list (§3.7) |
| **Hybrid Services** | Directory, Calendar, Hybrid Calling for Webex Devices, Message, Data Security, Video Mesh, Serviceability Connector | `WX/ngcto76` (April 17, 2026) |
| **Hybrid Call Service (Call Connector on Expressway)** | **Retired: end of life June 30, 2021.** Only Hybrid Calling for Webex devices (Device Connector) remains. | `WX/6vkj1i`; `WX/n2q9085` |
| **Cloud-Connected UC** | "a suite of Webex cloud services with a single global view to manage on-premises UC and Unified CM cloud services". Webex writes the hyphen; the exam writes "Cloud Connected UC". | `WX/jv0u1db`; requirements `WX/55mug2` |
| **E911** | Enhanced Emergency Calling for Webex Calling (RedSky). Not named in the topics. | `WX/av6oo3/Enhanced-Emergency-Calling-for-Webex-Calling` |
| **AI functions** | AI Assistant and AI Receptionist for Webex Calling exist. **Not named in CLCOR** (CLHCT 4.2 is). | `WX/rdmb0/What's-new-in-Webex-Calling` |

**Facts for domain 5**
- **Operating modes** (5.4.a): schedules or manual modes that change call forwarding (Day, Night, Holiday). They apply to auto attendant, call queue and hunt group. `WX/fozeml/Call-routing-based-on-operating-modes-in-Webex-Calling`; comparison of the routing methods: `WX/upg0eu/Comparison-of-call-routing-methods`.
- **Trunks and dial plans** (5.4.e–f): a trunk belongs to one location; a route group has up to 10 trunks; dial plans are global. Control Hub has a Verify Call Routing tool. `WX/n0xb944/…`.
- **Translation patterns** (5.4.d): outbound calls only; location patterns come before organization patterns; not applied to emergency calls. `WX/nib9o6h/Translation-patterns-for-outbound-calls`.
- **Call permissions** (5.4.g, 5.3): Allow, Block, Require Authorization Code, or transfer to a number. International and Premium are blocked by default. Digit patterns take precedence over the call type. Local and long distance are now merged into **National**. `WX/nt2lz3d/Outgoing-Calling-Permissions-for-Webex-Calling-Locations`.
- **Toll fraud (5.3) is outgoing permissions, digit patterns and authorization codes.** The page of the learning matrix, `WX/8j6te9/Spam-or-fraud-call-indication-in-Webex-Calling`, treats inbound spam and caller ID signing: do not mix the two.
- **Users** (5.8): Directory Connector (one per Active Directory domain) `WX/zqvufbb/Deployment-Guide-for-Directory-Connector`; Entra ID with SCIM 2.0 `WX/3211gv` (the older gallery application, SCIM 1.1, is in `WX/6ta3gz`); roles `WX/fs78p5/Assign-organization-account-roles-in-Control-Hub`.
- **Messaging** (5.6): external messaging `WX/agrt8`; file sharing `WX/pesuw`; retention `WX/nqmr56k` and `WX/nwiba54` (Pro Pack sets custom periods; new default 360 days for messages).

### 3.4 Endpoints

| Product | Current state | Page |
|---|---|---|
| **Cisco Desk Phone 9800** (9811, 9841, 9851, 9861, 9871), Video Phone 8875 | Current, recommended by PA 15 | PA 15 (§3.7); `WX/qkwt4j` |
| **IP Phone 8800** | Being retired model by model: notices for 8845 (06-Mar-2024), 8865 (14-May-2025), 8821 (14-Dec-2025), white 8832 (08-May-2026) | 8800 end-of-life notices page [WF] |
| **IP Phone 7800** | End of sale **23-Jan-2027**, end of support 31-Jan-2032 | `SU/collaboration-endpoints/unified-ip-phone-7800-series/series.html` [WF] |
| **Room, Board and Desk Series** | Current; **RoomOS 27** (27.1.1.5, December 8, 2026) | `WX/6ger7db` |

Write questions on principles, not on a phone model. If one is needed, use the 9800.

### 3.5 APIs

| API | Type, authentication, use | Page |
|---|---|---|
| **AXL** (3.5) | SOAP/XML over HTTPS, Basic authentication, role "Standard AXL API Access". Reads and writes the configuration database. | https://developer.cisco.com/docs/axl/ and https://developer.cisco.com/docs/axl/authentication/ |
| **UDS** (3.5) | REST, for end users: directory, own devices, settings | https://developer.cisco.com/docs/user-data-services/ |
| Unity Connection **CUPI** | REST | `UC/connection/REST-API/CUPI_API/b_CUPI-API.html` [WS] |
| **xAPI** (devices) | Commands, statuses, configurations, events. Not named in CLCOR (CLHCT 7.x). | https://roomos.cisco.com/xapi |
| **Webex REST APIs** (5.7) | REST/JSON with an OAuth 2.0 bearer token | https://developer.webex.com/messaging/docs/basics |
| Authentication (5.7.b) | Personal token (tests only); **integration** (acts for a user); **bot**; **service app** (machine account approved by an admin) | https://developer.webex.com/admin/docs/integrations ; https://developer.webex.com/messaging/docs/bots ; https://developer.webex.com/admin/docs/service-apps |
| **Webhooks** | HTTPS POST of JSON to `targetUrl`; optional secret and signature header | https://developer.webex.com/messaging/docs/webhooks |

Old `developer.webex.com/docs/…` addresses redirect to the new tree.

### 3.6 Standards

RFC status read in the RFC Editor index on 2026-12-23.

| Subject | Current reference |
|---|---|
| SIP | RFC 3261; offer/answer 3264; locating servers 3263; REFER 3515; Replaces 3891; call flow examples 3665 |
| SDP | **RFC 8866** (replaces 4566) |
| RTP, RTCP | RFC 3550, profile 3551 |
| SRTP | RFC 3711; keys in SDP 4568; DTLS-SRTP 5763 and 5764 |
| DTMF in RTP | **RFC 4733** (replaces 2833) |
| STUN, TURN, ICE | **RFC 8489, 8656, 8445** (replace 5389, 5766, 5245) |
| TLS | **TLS 1.3 is now RFC 9846**, which replaces 8446; TLS 1.2 was 5246 |
| X.509; OAuth 2.0; SCIM | RFC 5280; RFC 6749 (updated by 9700); RFC 7643 and 7644 |
| SAML 2.0 | https://docs.oasis-open.org/security/saml/v2.0/ |
| DNS SRV, DHCP, NTP, LDAP | RFC 2782; 2131 and 2132; 5905; 4511 |
| DiffServ | RFC 2474, 2475, 3246 (EF), 4594 (service classes) |
| XMPP | RFC 6120, 6121 (background only) |
| Codecs | Opus RFC 6716; iLBC RFC 3951 (experimental); G.711, G.722, G.729, H.264, H.265 on `https://www.itu.int/rec/T-REC-G.711` and the like; AV1 https://aomediacodec.github.io/av1-spec/ |
| E.164; one-way delay | https://www.itu.int/rec/T-REC-E.164 ; https://www.itu.int/rec/T-REC-G.114 |
| LLDP | https://standards.ieee.org/ieee/802.1AB/6047/ |
| H.323, MGCP, SCCP | Not needed: H.323 and Skinny are excluded, MGCP is not named. SCCP is still the link between Unified CM and an IOS XE DSP farm (4.3) [WS]. |

Webex codecs: audio is mainly Opus, G.711 is universal, and a device with G.729 only is not supported (`WX/gm3pa0`); Webex App video uses H.264 (`WX/nckc1aeb`). DSCP and ports of Webex Calling: `WX/b2exve/Port-Reference-Information-for-Cisco-Webex-Calling` (audio EF, video AF41).

### 3.7 Design guides

| Guide | Page |
|---|---|
| List of Preferred Architectures (December 21, 2026) | `UC/uc_system/design/guides/PAdocs.html` [WF] |
| **PA 15 Design Overview** (December 2026) | https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf (read) |
| Validated design 15, by chapter | `TD/solutions/CVD/Collaboration/enterprise/15/PA_CVD_15_index.html` [WS]; PDF chapters `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/enterprise/15/` + `control.pdf`, `security.pdf`, `sizing.pdf`, `edge.pdf` … |
| Sizing guide 15 | https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/size/sizing15.pdf |
| Webex Calling PA; bandwidth management | https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf ; https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/AltDesigns/BWM-Wbx.pdf |
| SRND 12.x (old, still named as foundational) | `UC/cucm/srnd/collab12/collab12/dialplan.html` |

The four PDFs other than the Design Overview were seen in lists, not opened.
Facts of PA 15 for the topics: audio EF, desktop and room video AF41, Jabber, mobile and remote access and Edge video AF42 (opportunistic video); +E.164 routing with translation patterns for dialing habits; SIP OAuth preferred to mixed mode; public CA certificate on Expressway-E; toll fraud by partitions and CSS, time-of-day routing, Block OffNet to OffNet Transfer, FAC, call policy on Expressway-E, trusted IP list on CUBE.

### 3.8 Coverage of each topic by a public Cisco guide

**Yes** = a guide or tech note treats it. **Partly** = treated in part, or old. No long page was read in full, except PA 15. "chapter_NN" stands for `cucm_b_system-configuration-guide-14_chapter_NN.html` under `SG/`.

| Topic | Covered? | Page |
|---|---|---|
| 1.1.a deployment offerings | Yes | PA 15; PA list [WF] |
| 1.1.b sizing | Yes | sizing guide 15 |
| 1.1.c bandwidth | Yes | PA 15; bandwidth guide; `SG/` chapter_01101 (locations CAC) [TOC] |
| 1.1.d codec features | Yes | PA 15; `CB/m_cube-codec-basic.html` [TOC]; `WX/gm3pa0`; `WX/nckc1aeb` |
| 1.1.e high availability | Yes | PA 15 |
| 1.1.f disaster recovery | Yes | `AG/cucm_m_back-up-the-system-14.html`, `AG/cucm_m_restore-the-system.html` [TOC] |
| 1.1.g dial plan | Yes | PA 15; SRND 12 dial plan chapter |
| 1.1.h security | Yes | PA 15; `UC/cucm/security/15_0/cucm_b_security-guide-release-15.html`; `SG/` chapter_0101 [TOC] |
| 1.1.i QoS | Yes | PA 15; bandwidth guide |
| 1.2 edge devices | Yes | PA 15; `CB/voi-cube-overview.html` [TOC]; MRA guide `UC/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152.html` [TOC] |
| 1.3 cluster upgrade | Yes | `UG/cucm_m_planning-the-upgrade-15.html` [WF]; `UG/cucm_m_upgrade-tasks.html` [TOC] |
| 1.4.a SSO | Yes | `SD/unified-communications/unified-communications-manager-callmanager/213293-troubleshoot-sso-in-cucm.html` [WS]; `AG/cucm_b_test-adminguide_chapter_01110.html` [TOC] |
| 1.4.b x.509 | Yes | `SD/unified-communications/unified-communications-manager-version-15/225746-troubleshoot-common-issues-with.html` [WS]; `AG/cucm_b_test-adminguide_chapter_01111.html` [TOC] |
| 1.4.c OAuth | Partly | `FG/cucm_m_sip-oauth-mode-on-unified.html` [TOC]: configuration. No troubleshooting page located. |
| 1.4.d TCP/TLS handshake | Partly | `CB/m_sip_tls_support_cube.html` [TOC]; RFC 9846. No page on reading a handshake located. |
| 1.4.e SRTP | Yes | `CB/cube_m_srtp-srtp-interworking.html`, `CB/m_voi-srtp-rtp-int.html` [TOC] |
| 1.5.a DNS | Yes | `CB/configure-and-troubleshoot-dns-lookup-on-cube.html` [TOC]; PTR: Partly |
| 1.5.b NTP | Yes | `SD/ip/network-time-protocol-ntp/116161-trouble-ntp-00.html` [LM] |
| 1.5.c LDAP | Yes | `SG/` chapter_011011 [TOC]; `SD/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html` [LM] |
| 1.5.d DHCP | Yes | `SD/ip/dynamic-address-allocation-resolution/226237-operate-a-robust-ios-xe-dhcp-server.html` (already in the catalogue); TFTP option 150: `SG/` chapter_011111 [TOC] |
| 1.5.e CDP/LLDP | Yes | `TD/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_lldp__lldp_med__and_wired_location_service.html` (already in the catalogue) |
| 2.1.a manual | Yes | `SG/` chapter_011101 [TOC] |
| 2.1.b self-provisioning | Yes | `SG/` chapter_0100010 [TOC]; `SD/unified-communications/unified-communications-manager-callmanager/214228-configure-self-provisioning-feature-on-c.html` [WS] |
| 2.1.c bulk provisioning | Yes | `UC/cucm/bat/15/cucm_b_bulk-administration-guide-15.html`; cloud: `WX/n9r1aac/Configure-and-manage-Webex-Calling-devices` |
| 2.1.d activation codes | Yes | `SG/` chapter_0100000 [TOC]; cloud: `WX/n9r1aac/…` |
| 2.1.e Webex App | Yes | `WX/nj8v6wg` (Calling in Webex App with Unified CM); `WX/ne3khsm` |
| 2.2.a call set-up | **Partly** | RFC 3261, RFC 3665; CUBE trace `CB/m_voip-trace-for-cube.html` [TOC] |
| 2.2.b SDP and SRTP | **Partly** | RFC 8866, 3264, 4568; `CB/m_do-to-eo.html` (early offer) [TOC] |
| 2.2.c DTMF | Yes | `SD/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html` [LM]; `CB/dtmf-relay.html` [TOC] |
| 2.2.d hold, resume, transfer | **Partly** | `CB/m_voi-cube-midcall-reinvite.html`, `CB/m_voi-cub-sip-dyn-refer-handling.html` [TOC]; RFC 3264, 3515 |
| 2.3 endpoint registration | Partly | `SG/` chapter_0100001 (autoregistration) [TOC]; `CB/cube_m_sip-registration-in-cube.html` [TOC]; older troubleshooting guide 12.5(1) under `UC/cucm/trouble/12_5_1/` [WS] |
| 3.1 call routing process | Yes | `SG/` chapter_010010 [WF]; SRND 12 dial plan chapter |
| 3.2 toll fraud | Yes | PA 15; `SG/` chapter_010010 [WF]; `FG/` chapter "External Call Transfer Restrictions" [TOC] |
| 3.3.a route patterns, groups, lists | Yes | `SG/` chapter_010010 [WF] |
| 3.3.b translation and transformation patterns | Yes | same [WF]; `SG/` chapter_010110 (calling party normalization) [TOC] |
| 3.3.c local route group | Yes | `SG/` chapter_010010 [WF] |
| 3.3.d time-of-day | Yes | same [WF]; `SD/voice-unified-communications/unified-communications-manager-callmanager/109588-tod-routing-example00.html` [LM] |
| 3.3.e partitions and CSS | Yes | `SG/` chapter_010000 [TOC] |
| 3.3.f FAC | Yes | `FG/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html` [TOC]; `SD/voice-unified-communications/unified-communications-manager-callmanager/81541-fac-config-ex.html` [WS] |
| 3.3.g urgent priority | Yes | `SD/unified-communications/unified-communications-manager-callmanager/200477-Urgent-Priority-Configuration-on-Directo.html` [WS] |
| 3.4 monitoring tools | Yes | Dialed Number Analyzer: `SG/` chapter_010010 [WF]; RTMT: `UC/cucm/service/15/rtmt/cucm_b_cisco-unified-rtmt-administration-15.html` |
| 3.5.a–c UCM APIs | Yes | DevNet AXL and UDS pages (§3.5) |
| 3.6.a mailbox and MWI | Yes | `CX/b_15cucsag_chapter_011.html`, `CX/b_15cucsag_chapter_0110.html` [TOC] |
| 3.6.b SIP integration | Yes | `UC/connection/15/integration/cucm_sip/b_15cucintcucmsip.html` |
| 3.6.c call handlers, routing rules | Yes | `CX/b_15cucsag_chapter_0111.html` [TOC] |
| 3.7.a LDAP | Yes | `SG/` chapter_011011 [TOC] |
| 3.7.b RBAC | Yes | `AG/cucm_b_test-adminguide_chapter_010.html` (Manage User Access) [TOC] |
| 4.1.a DTMF | Yes | as 2.2.c |
| 4.1.b translation rules and profiles | Yes | `SD/voice/call-routing-dial-plans/61083-voice-transla-rules.html` [LM] |
| 4.1.c codec preference list | Yes | `CB/m_voi-negt-aud-code.html` [TOC] |
| 4.1.d dial peers | Yes | `CB/m_cube-dp.html` [TOC]; POTS: Local Gateway guide, step on the TDM trunk, `WX/jr1i3r/…` |
| 4.1.e redundancy | Yes | `CB/multiple-server-groups.html`, `CB/m_oodo-ping-group.html`, `CB/m_voi-sip-rfc-compl.html` [TOC] |
| 4.2 IOS XE dial plans | Yes | `CB/m_voi-inbnd-dp-match-uri.html`, `CB/m_voi-sip-param-mod.html`, `CB/m_voi-cube-multi-tenants.html` [TOC] |
| 4.3 media resources | Yes | `CB/m_transcoding.html`, `SG/` chapter_01011 [TOC]; `TD/routers/access/isr4400/software/configuration/xe-17/isr4400-sw-config-xe-17/support_for_software_media_termination_point.html` [WS] |
| 5.1 Webex Suite | Yes | `WX/32gfts/Webex-Calling-Configuration-Workflow`; `WX/ov50hy`; Webex Calling PA |
| 5.2 call routing process | Yes | `WX/n0xb944/…`; `WX/upg0eu/…` |
| 5.3 toll fraud | Yes | `WX/nt2lz3d/…` (not `WX/8j6te9`, see §3.3) |
| 5.4.a operating modes | Yes | `WX/fozeml/…` |
| 5.4.b locations | Yes | `WX/njvdjf2/Configure-Webex-Calling-for-your-organization` |
| 5.4.c numbers | Yes | `WX/wkj3f0/Manage-phone-numbers-in-Control-Hub` |
| 5.4.d translation patterns | Yes | `WX/nib9o6h/…` |
| 5.4.e trunks and route groups | Yes | `WX/n0xb944/…` |
| 5.4.f dial plans | Yes | `WX/n0xb944/…` |
| 5.4.g call permissions | Yes | `WX/nt2lz3d/…` |
| 5.5 meetings | Yes | `WX/ov50hy`; `WX/naqlzeu`; `WX/xtcjlg` |
| 5.6 messaging | Yes | `WX/agrt8`; `WX/pesuw`; `WX/nqmr56k` |
| 5.7.a–c cloud APIs | Yes | `developer.webex.com` pages (§3.5) |
| 5.8 user management | Yes | `WX/zqvufbb/…`; `WX/3211gv`; `WX/fs78p5/…` |
| 5.9 Cloud Connected UC | Yes | `WX/jv0u1db`; `WX/55mug2` |
| 5.10 Hybrid Services | Yes | `WX/ngcto76`; `WX/n5hs5mg` (data security); `WX/2r5gv7` (Video Mesh) |
| 6.1 media quality | Yes | `SD/unified-communications/unified-border-element/214622-troubleshoot-no-audio-issues-with-hairpi.html` [LM]; `SD/switches/catalyst-9300-series-switches/220655-troubleshoot-network-related-audio-issue.html` [WS]. Video artifacts: Partly, `SD/conferencing/telepresence-server/118431-technote-telepresence-00.html` [WS], old |
| 6.2 QoS wired and wireless | Yes | PA 15; `WX/b2exve/…`; wireless: QoS chapter of the 9800 guide (R-cisco-29) |
| 6.3 trust boundaries | Yes | `TD/switches/lan/c9000/qos/quality-of-service-configuration-guide/m-quality-of-service.html` [WS]; `TD/switches/lan/catalyst9300/software/release/17-12/configuration_guide/qos/b_1712_qos_9300_cg/configuring_qos.html` (already in the catalogue) |
| 6.4 LLQ | Yes | `TD/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-mqc-0.html` (already in the catalogue); `TD/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-llq-pps.html` [WS] |

### 3.9 Retired or renamed since the topics were written (July 2025)

- Webex Calling call types: local and long distance merged into **National**. Webex Customer Experience Essentials → **Webex Calling Customer Assist**.
- Later than the topics: Unified CM 15SU5, Expressway X15.5, Cisco Meeting Server 4.0, RoomOS 26 and 27, IOS XE 26.x, RFC 9846 (TLS 1.3), end of the client EKU in public certificates.
- IP Phone 7800: end of sale 2027-01-23. Several 8800 models too.
- Older changes to respect everywhere: Webex Teams → Webex App; Hybrid Call Service retired (2021); Prime Collaboration Provisioning and Assurance retired (2024); H.323 gone from CUBE (17.6.1a).
- **No product named in the topics is retired.**

## 4. Documentation hosts (step 6)

"Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on a URL of that host; the file was read, not edited. All example URLs answered on 2026-12-23.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | Unified CM, Unity Connection, Expressway, CUBE, QoS, design guides (1, 2, 3, 4, 6) | `UG/cucm_m_planning-the-upgrade-15.html` and other [WF] pages of §3 | yes |
| `help.webex.com` | Webex Calling, Control Hub, Meetings, Messaging, hybrid (2.1, 4.1, 5) | `WX/n0xb944/Configure-trunks,-route-groups,-and-dial-plans-for-Webex-Calling` | yes |
| `developer.webex.com` | cloud APIs, webhooks (5.7) | https://developer.webex.com/messaging/docs/webhooks (content needs JavaScript) | yes |
| `developer.cisco.com` | AXL, UDS (3.5) | https://developer.cisco.com/docs/axl/ (content needs JavaScript) | yes |
| `www.rfc-editor.org`, `datatracker.ietf.org` | SIP, SDP, RTP, SRTP, DTMF, TLS, OAuth, SCIM, DiffServ | https://www.rfc-editor.org/info/rfc3261/ | yes |
| `www.itu.int` (`/rec/`) | codecs, E.164, G.114 | https://www.itu.int/rec/T-REC-G.711 | yes |
| `docs.oasis-open.org` | SAML 2.0 (1.4.a) | https://docs.oasis-open.org/security/saml/v2.0/ | yes |
| `standards.ieee.org` | LLDP (1.5.e) | https://standards.ieee.org/ieee/802.1AB/6047/ | yes |
| `learn.microsoft.com` | Entra ID and AD FS as identity provider (1.4.a, 5.8) | https://learn.microsoft.com/en-us/entra/identity/saas-apps/cisco-webex-provisioning-tutorial | yes |
| `roomos.cisco.com` | xAPI, macros (CLHCT 7.1, 7.2; not named in CLCOR) | https://roomos.cisco.com/xapi | **no** |
| `aomediacodec.github.io` | AV1 (1.1.d) | https://aomediacodec.github.io/av1-spec/ | **no**, not needed |
| `xmpp.org` | XMPP | https://xmpp.org/rfcs/ | **no**, not needed (RFCs) |

**Suggested addition:** `roomos.cisco.com` limited to `/xapi` and `/doc`, for CLHCT. Every CLCOR topic can be sourced without it.

## Chapter to complete / correct

None: no CLCOR course exists yet.

## Remaining doubts

- The number of questions and the passing score are not published.
- **Partly covered topics:** 1.4.c, 1.4.d, 2.2.a, 2.2.b, 2.2.d, 2.3 and the video part of 6.1. Searches gave mostly community posts. Write them from the RFCs and the CUBE chapters.
- **End of the client EKU:** Cisco pages differ on the date (May 2026 or March 2027). Teach the principle (mutual TLS needs a certificate valid for client authentication), not the date.
- Survivability Gateway: 17.12.3 on the Webex page, 17.9.3a in the SRST roadmap. Outside the topics.
- Expressway: the support page lists X15.4 as the latest release notes while X15.5 guides exist. Name "X15" only.
- Webex pages change every month. Avoid limits (number of patterns, trunks, retention maximum) in questions, or check them on the day of writing.
- Webex retention: maximum values were not compared between the two pages.
- 5.4.a: the topics say "Operating modes"; older pages teach schedules and auto attendant hours. Use the current page.
- CUCM chapter file names keep "14" or "12-0" in guides for release 15: this is normal, the guide is the one for 15.
- Pages marked [WS], [LM] or [TOC] must be opened before they are cited. PDF chapters of the validated design were not opened.
- The date of a 2027 revision is an inference.
