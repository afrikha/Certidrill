# R-cisco-31 — Official facts and exam topics for 300-820 CLHCT (CCNP Collaboration concentration exam)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN) pages, the Webex App Hub and the RoomOS portal only render with JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)** = fact taken from that report, not reread.
- No mark = I read the page text myself. For `help.webex.com`, the date given is the article date shown on the page.

**Access notes**
- Every `www.cisco.com` WebFetch was alone in its message. For three PDFs (Expressway X15.5 release note, Webex Calling Preferred Architecture, Webex Messaging Security paper) the tool could not decode the text but saved the file it had downloaded; I read that file with `pdftotext`.
- No refusal (401, 403, 429) on a page I needed. Guessed PDF names on `learningcontent.cisco.com` return 403, as non-existent files do there. `help.webex.com` answered 503 a few times when read too fast; the pages answered later, except article `8dmbcr` (What's new in the Webex Suite), not read.
- No page addressed an instruction to an AI.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-820 CLHCT v2.0 | `factory/sources/cisco/300-820-v2.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-820-CLHCT-v2.0.pdf |

PDF created 2025-05-14, 2 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." The LN topics page has the same topics and weights.

## Certidrill code: `clhct`

- Title, code, acronym and version confirmed: "Implementing Cisco Collaboration Hybrid and Cloud Technologies v2.0 (300-820)", CLHCT.
- `clhct` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts`, and so is `clcor` (read, not edited).

## 0. Versions (step 1)

**Only one current version: v2.0, first test date 2026-02-03. No new version, renaming or retirement is announced.** A candidate sits v2.0 on 2026-12-23, and still v2.0 in early 2027.

**It replaces 300-820 CLCEI v1.2** (Implementing Cisco Collaboration Cloud and Edge Solutions), last tested 2026-02-02. The task file says "300-820 CLICA": that is a mix-up. CLICA was **300-810**, retired the same day with no replacement.

| Source | Quote |
|---|---|
| LN roadmaps, Collaboration tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=2 | "300-820 CLHCT v2.0 / Updated February 3, 2026 / Exam Topics". No release notes, no learning matrix, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/clhct-exam-topics | "Implementing Cisco Collaboration Hybrid and Cloud Technologies (300-820 CLHCT) v2.0 official exam topics" |
| LN certification page: https://learningnetwork.cisco.com/s/ccnp-collaboration | "v2.0 is a 90-minute exam"; no change notice |
| Learning blog (November 5, 2025): https://blogs.cisco.com/learning/the-future-of-collaboration-is-here | "Last day to test on v1.2 topics: February 2, 2026"; "First day to test on v2.0 topics: February 3, 2026" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/clhct.html | "300-820 CLHCT"; no version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/collaboration/ccnp-collaboration/index.html | No notice of a new version or retirement [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | 300-820 CLHCT, English; 300-810 and 300-835 no longer listed [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | "300-820 CLCEI", "February 2, 2026", "CCNP Collaboration", replacement "300-820 CLHCT" [WF] |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | No CLHCT book. Only "CCNP Collaboration Cloud and Edge Solutions CLCEI 300-820 Official Cert Guide". |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "Data Center, Wireless, & Collaboration": "Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". It is "an example of a typical yearly cycle".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With nothing published today, a minor change before about 2027-03-23, or a major one before about 2027-06-23, would break it. Q3 2027 is the likely earliest slot. Inference, not a Cisco statement: read the Collaboration tab again before publishing.
- Guessed PDF names with CLHCT v2.0-new, v2.1 and v1.0 return 403.

## 1. Facts (v2.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Collaboration Hybrid and Cloud Technologies v2.0 (300-820 CLHCT) | PDF title |
| Description | "This exam certifies a candidate's knowledge of collaboration cloud technologies, suite and device configuration, cloud management, suite and devices management and administration, security, and APIs and programmability. The course, Implementing Cisco Collaboration Hybrid and Cloud Technologies, helps candidates to prepare for this exam." | PDF (line breaks removed) |
| Duration | 90 minutes | LN "Duration: 90 minutes."; PDF; exam page [WF] |
| Price | US$300 or Cisco Learning Credits | LN "Price: $300 USD, or redeemable with Cisco Learning Credits"; exam page [WF] |
| Languages | **English only. Not offered in French.** | LN "Languages: English."; exam page and exam list [WF] |
| Question formats | Performance-based, multiple choice, drag-and-drop | LN "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | LN "Pass/fail results are typically available online within 48 hours." |
| First / last test date | 2026-02-03 / not announced | §0 |
| What it earns | Cisco Certified Specialist - Collaboration Hybrid and Cloud; concentration exam of CCNP Collaboration (with the core exam 350-801 CLCOR) | LN "Passing this exam earns you the Cisco Certified Specialist - Collaboration Hybrid and Cloud certification and fulfills the concentration exam requirement for the CCNP Collaboration certification." |
| Prerequisites | None | certification page [WF] |
| Validity / recertification | 3 years; counts | certification page [WF]; LN "This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (link seen on the LN page; R-cisco-10, R-cisco-21, not reopened) |
| Course | CLHCT, 29 CE credits, 25 modules, 16 labs | https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/clhct.html [WF] |

**Stale text on the exam page.** Its overview still names the old course "Implementing Cisco Collaboration Cloud and Edge Solutions" and the old title "Cisco Certified Specialist - Collaboration Cloud & Edge Implementation" [WF]. Use the LN names above.

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Suite and Devices Configuration | 25% | 1.1–1.6 (6) | 1.4.a–b (2) |
| 2.0 Cloud Management | 10% | 2.1–2.2 (2) | 2.1.a–c (3) |
| 3.0 Suite and Devices Management | 25% | 3.1–3.5 (5) | 3.2.a–g (7) |
| 4.0 Suite and Device Administration | 10% | 4.1–4.3 (3) | 4.1.a–c (3) |
| 5.0 Hybrid and Migration to the Cloud | 10% | 5.1–5.2 (2) | 5.1.a–b (2) |
| 6.0 Security | 10% | 6.1–6.3 (3) | 6.2.a–e (5) |
| 7.0 APIs and Programmability | 10% | 7.1–7.3 (3) | — |
| **Total** | **100%** | **24** | **22** |

Notes on the text:
- 5.2 reads "Configure advance dial plans" [sic]. 7.1 writes "Room OS Portal"; Cisco now writes RoomOS.
- 1.3 is limited to "cloud mail services" (Microsoft 365, Google). Expressway Calendar Connector for on-premises Exchange is useful only as contrast.
- 3.2 and CLCOR 5.4 have the same seven letters. CLHCT asks to **troubleshoot**, CLCOR to **configure**.
- The words Expressway, Jabber, Video Mesh, Edge Connect, Dedicated Instance and Cisco Meeting Server do not appear in the topics.

## 2. Differences and shared topics (step 4)

No announced version to compare with. Against the retired 300-820 CLCEI v1.2 (https://learningcontent.cisco.com/documents/marketing/exam-topics/300-820-CLCEI-v1.2.pdf), CLHCT is practically a new exam under the same number:

| CLCEI v1.2 | CLHCT v2.0 |
|---|---|
| 1.0 Key Concepts 25% (NAT, ICE/TURN/STUN, Expressway) | dropped from the text |
| 2.0 Initial Expressway Configurations 25% | dropped |
| 3.0 Mobile and Remote Access 25% | dropped |
| 4.0 Webex Technologies 25% (Video Mesh; Hybrid Services: calendar, message, video mesh; Edge and hybrid calling for devices) | only calendar survives by name (1.3) |
| — | new: SSO, directory sync, Local Gateway, survivability, Webex Calling routing, troubleshooting, AI, migration, security realms, Hybrid Data Security, APIs, macros |

**Consequence:** CLCEI books and question banks are largely unusable for CLHCT, although the exam number is the same.

**Shared with 350-801 CLCOR v2.0** (`factory/sources/cisco/350-801-v2.0.txt`)

| CLHCT | CLCOR | Remark |
|---|---|---|
| 1.1 SSO | 1.1.h, 1.4.a | configure here, troubleshoot there |
| 1.2, 2.1.a–c directory sync, SCIM, RBAC | 5.8 | CLCOR configures, CLHCT troubleshoots |
| 1.3 hybrid calendar | 5.10 Hybrid Services | CLCOR only describes |
| 1.4 Local Gateway | 4.1, 4.2, 5.4.e | dial peers and translation rules are CLCOR material |
| 1.5 site survivability | 1.1.e | CLCOR says "excludes SRST": new here |
| 2.2 bandwidth and QoS | 1.1.c, 1.1.i, 6.1–6.4 | |
| 3.1, 3.2.a–g Webex Calling | 5.2, 5.4.a–g | largest overlap |
| 3.3 meetings, 3.4 messages | 5.5, 5.6 | configure there |
| 3.5 cloud endpoint registration | 2.1 (2.1.d activation codes) | CLCOR 2.3 is limited to CUCM and CUBE |
| 5.1.a Cloud Connected UC | 5.9 | CLCOR only describes |
| 5.2 dial plans | 3.3, 5.4.f | |
| 6.1 security | 1.1.h | realms (6.2) and HDS (6.3) are new here |
| 7.3 Webex APIs | 5.7 (including webhooks) | CLHCT asks to construct |
| 4.2 AI, 4.3 migration tools, 7.1 portals, 7.2 macros | — | CLHCT only |

CLCOR 5.3 (toll fraud on Webex Calling) has no CLHCT counterpart by name; it touches 3.2.g.

**Shared with exams already in the catalogue**

| Exam | Topic | CLHCT |
|---|---|---|
| 200-901 CCNA Automation v1.1 | 2.2 webhooks; 3.4 "Cisco collaboration platforms and APIs (Webex, Webex devices, Cisco Unified Communications Manager including AXL and UDS interfaces)"; 3.9.b "Manage spaces, participants, and messages in Webex" | 7.1–7.3 |
| 300-740 SSCA v2.0 | 2.5, 2.6 SAML, SSO and user provisioning, SCIM | 1.1, 2.1.b |
| 350-701 SCOR v2.0 | SSO in the Duo item | 1.1 |
| 350-401 ENCOR v1.2 | 1.4 "Interpret QoS configurations" | 2.2 |
| 350-901 AUTOCOR v2.0 | Webex appears in the exam description only | — |

## 3. Names and versions checked (step 5)

Help article URLs below are short for `https://help.webex.com/en-us/article/<id>`.

### 3.1 Cloud services in the exam

| Name today | Fact and date | Page |
|---|---|---|
| Local Gateway | Registration-based: IOS XE 17.6.1a+; certificate-based: 17.9.1a+; 17.12.2+ recommended for both. Webex for Government: 17.12.1a+, certificate-based only. (Sep 22, 2026) | `jr1i3r` |
| Choosing the trunk type | Registration-based: CUBE only, up to 250 concurrent calls per trunk, digest authentication. Certificate-based: above 250 calls, several SBC types, FQDN and OPTIONS keepalive. (Sep 10, 2026) | `t9xctu` |
| **Certificates on LGW trunks** | Webex Calling accepts certificates with Server Authentication EKU only and does not enforce Client Authentication EKU. | `jr1i3r`, `t9xctu` |
| **Roots no longer trusted (Oct 2026)** | "Webex Calling removed trust in four root CAs": three emSign roots and AAA Certificate Services. Affected trunks are rejected, including some Sectigo chains. (Oct 28, 2026) | `nt6o4xf` |
| Site survivability | "Webex Calling Survivability Gateway features are available with Cisco IOS XE Dublin 17.12.3 version or later releases. Hunt Group, Call forward and Auto Attendant features are available from IOS 17.18.2 and later release." (Jul 6, 2026) | `d68vi1` |
| PSTN options | Cisco PSTN (Cisco Calling Plan), Cloud Connected PSTN, Premises-based PSTN. The Verify Call Routing tool simulates a call. (Sep 7, 2026) | `n0xb944` |
| Translation patterns | 1000 per organization, 500 per location; a location pattern wins over an organization pattern; not applied to emergency calls. (May 11, 2026) | `nib9o6h` |
| Call diagnostics | 21 days of history. Poor quality = "End-to-end receiving packet loss > 5% or latency > 400ms." (Nov 23, 2026) | `ni3wlvw` |
| Directory Connector | Windows Server 2016–2025, dry run (Sep 15, 2026) | `zqvufbb` |
| **SCIM with Entra ID** | The gallery-app article is now titled "Legacy SCIM provisioning with the Cisco Webex Entra ID gallery app" (SCIM 1.1). The newer way is a custom app with SCIM 2.0, or the Entra ID Wizard App (`heauzeb`, Nov 12, 2026). (Jul 30, 2026) | `6ta3gz` |
| Hybrid Calendar | Cloud-based for Microsoft 365 (Microsoft Graph API) or Google; the two cloud options cannot be used together in one organization. Calendar Connector on Expressway serves on-premises Exchange. (Nov 19, 2026) | `n6cwujdb` |
| **Hybrid Data Security** | The guide was reworked on Nov 3, 2026: "Changed master key to main key throughout the deployment guide." and "Removed the limit of one cluster per organization". (Nov 9, 2026) | `n5hs5mg` |
| Multi-Tenant HDS | Separate guide for partners (Nov 6, 2026) | `nqdxydm` |
| Cloud-Connected UC | Agent built into Unified CM since 12.5(1)SU2 (Jan 21, 2026) | `nzt6c0b`, overview `jv0u1db` |
| Migration | "Migration Insights" and Unified CM data migration, in Control Hub under Services > "Upgrades & Migrations" (Apr 27, 2026; the other article writes "Updates & Migrations"); devices and features (Aug 21, 2026) | `x974bd`, `d2lemv` |
| AI | Cisco AI Assistant for Webex, AI Assistant for administrators, AI Receptionist, AI Assistant on devices. Features and licences change monthly: ask what a feature does, never its price or licence. | `9dofjcb`, `cp79g9`, `4chov0`, `e4roeg` |
| Dedicated Instance | Current; based on Unified CM, Jabber and Webex App supported (Oct 16, 2026) | `dk3o5r` |
| Webex Edge | Edge for Devices (Dec 4, 2026) and Edge Connect (Nov 25, 2026) are current | `cy2l2z`, `n68tcpb` |
| Video Mesh | Current (Oct 23, 2026) | `2r5gv7` |
| Enhanced emergency calling | Current, RedSky portal (Dec 9, 2026) | `av6oo3` |
| Control Hub | Name unchanged (What's new: Dec 16, 2026) | `u9dlxd` |

**Hybrid Services today** (`n2q9085`, Apr 17, 2026): Calendar, Directory (Directory Connector), Message, Video Mesh, Data Security, and Hybrid Calling for Webex Devices. "Hybrid Call Service on the Call Connector architecture is End of Life" since June 30, 2021 (`6vkj1i`). Hybrid Message is still documented (interoperability with Unified CM IM and Presence); no end-of-life notice found.

**QoS values to use:** EF (46) audio, AF41 (34) video, CS0 signaling. Port reference for Webex Calling: `b2exve` (Nov 12, 2026); network requirements: `WBX000028782` (Nov 17, 2026); source port ranges of the Webex App: `3btu5u` (Apr 11, 2026).

### 3.2 On-premises products (context only: not named in the topics)

| Product | Status | Page |
|---|---|---|
| Unified CM and IM and Presence | **15SU5**, first published October 14, 2026 (15.0.1.15900-150 / 15.0.1.15900-42) | https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/rel_notes/15/SU5/cucm_b_release-notes-for-cucm-imp-15su5.html [WF] |
| Unity Connection | Release 15; latest notes 15 SU4 (June 8, 2026) | (R-cisco-30) |
| Emergency Responder | 15SU5 release notes of October 14, 2026 | https://www.cisco.com/c/en/us/support/unified-communications/emergency-responder/products-release-notes-list.html [WS] |
| Expressway | **X15.5.23**, release note "Published Date: 2026-12-09". Available, no end of sale of the product. | https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/expressway/release_note/X15-5-x/Cisco-Expressway-and-Cisco-Expressway-Select-Release-Note-X15-5-x.pdf |
| Expressway for hybrid connectors | X14.3 minimum for new connector hosts, X14.0 for existing ones (Feb 25, 2026) | `ruyceab` |
| CUBE | Configuration guide "Cisco IOS XE 17.6 Onwards", updated September 29, 2026; H.323 not supported from 17.6.1a | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book.html (R-cisco-30) |
| Unified SRST | Version 15.0 with IOS XE 26.x (R-cisco-30). "supports the colocation of a Webex Survivability configuration and a Unified SRST configuration on the same gateway" | `d68vi1` |
| Jabber | **Client not retired**; latest 15.3, October 13, 2026 (R-cisco-30). The notice covers only perpetual licence SKUs: end of sale October 14, 2021, last support October 31, 2026. Still offered with Flex plans; the notice recommends the Webex App. | https://www.cisco.com/c/en/us/products/collateral/unified-communications/jabber-windows/eos-eol-notice-c51-2412157.html [WF] |
| Cisco Meeting Server | **Software current**: 4.0.1, December 22, 2026 (R-cisco-30). Hardware 2000 M6: end of sale December 31, 2025, support to December 31, 2030. | https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meeting-server-2000-m6-eol.html [WF] |
| Prime Collaboration | Retired: end of sale 2021-10-14, support ended 2024-10-31 | https://www.cisco.com/c/en_intl/obsolete/unified-communications/cisco-prime-collaboration.html [WS] |
| Smart Licensing | Current name; "Smart Licensing" sections in the Expressway X15.5 release note | same PDF as Expressway |

### 3.3 Devices

| Device | Status | Page |
|---|---|---|
| IP Phone 7800 series | **End of life announced**: end of sale 23-JAN-2027, end of support 31-JAN-2032. Do not present as the default new phone. | https://www.cisco.com/c/en/us/support/collaboration-endpoints/unified-ip-phone-7800-series/series.html [WF] |
| IP Phone 8800 series | "Available". 8821: end of support 31-Jul-2028; 8865: 31-Jul-2030. No notice listed for 8811, 8841, 8851, 8861, 8875. | https://www.cisco.com/c/en/us/support/collaboration-endpoints/unified-ip-phone-8800-series/series.html [WF] |
| Desk Phone 9800 series | Current; needs Unified CM 12.5(1)SU9, 14SU4 or 15SU2 and later on premises | Unified CM 15SU5 release notes [WF] |
| Board, Desk and Room Series | Current. RoomOS 27.1.1.5 on Dec 8, 2026; trains "RoomOS 26 and 27" and "RoomOS 11" (Dec 17, 2026) | `6ger7db` |

### 3.4 APIs and portals (domain 7)

| Name today | Fact | Page |
|---|---|---|
| Webex for Developers | Reorganized by product in October 2026. Old links under `/docs/api/v1/` may move: use the paths below. | https://developer.webex.com/docs/introduction-to-webex-apps |
| Messages API | rooms = spaces in the API | https://developer.webex.com/messaging/docs/api/v1/messages |
| Meetings API | | https://developer.webex.com/meeting/docs/api/v1/meetings |
| Calling | | https://developer.webex.com/calling/docs/webex-calling-overview |
| People API | The page advises the SCIM 2.0 API for user management | https://developer.webex.com/admin/docs/api/v1/people |
| Events API | For a Compliance Officer, scope `spark-compliance:events_read` | https://developer.webex.com/admin/docs/api/v1/events |
| Webhooks | | https://developer.webex.com/messaging/docs/api/guides/webhooks |
| App types | Bots, Integrations, Service Apps, Embedded Apps, Agentic Apps, Playbooks. **Guest Issuer is deprecated**: no new ones since Jan 21, 2026; move to Service App guest management by Apr 30, 2027. | https://apphub.webex.com/ ; https://developer.webex.com/docs/api/changelog |
| RoomOS portal | Guides, xAPI reference, macro tutorial (JavaScript) | https://roomos.cisco.com/ ; https://roomos.cisco.com/xapi ; https://roomos.cisco.com/doc/TechDocs/MacroTutorial |
| AXL, UDS | Unified CM APIs: **not in CLHCT** (CLCOR 3.5, CCNA Automation 3.4) | — |

### 3.5 Standards

Status taken from the RFC Editor record of each RFC (`https://www.rfc-editor.org/info/rfcNNNN/`).

| Name | Use | Do not use as current |
|---|---|---|
| SIP | RFC 3261 | RFC 2543 |
| SDP | RFC 8866 | RFC 4566 |
| RTP/RTCP | RFC 3550 | RFC 1889 |
| SRTP; DTLS-SRTP | RFC 3711; RFC 5763 | — |
| DTMF events | RFC 4733 | RFC 2833 (obsolete, but CLCOR still writes "2833/4733") |
| ICE / STUN / TURN | RFC 8445 / 8489 / 8656 | RFC 5245 / 5389 / 5766 |
| **TLS 1.3** | **RFC 9846 (July 2026)** | RFC 8446 (obsoleted by 9846) and RFC 5246 |
| OAuth 2.0 | RFC 6749, updated by RFC 9700 (security best practice, January 2025) | — |
| SCIM 2.0 | RFC 7643, RFC 7644 | — |
| XMPP | RFC 6120 | RFC 3920 |
| DiffServ | RFC 2474; service classes RFC 4594; WebRTC marking RFC 8837 | — |
| Opus; iLBC | RFC 6716 (RTP payload RFC 7587); RFC 3951 | — |
| H.264 / H.265 over RTP | RFC 6184 / RFC 7798 | RFC 3984 |
| MGCP | RFC 3435 (Informational) | RFC 2705 |
| G.711, G.722, G.729, H.264, H.265, H.323, E.164 | ITU-T pages answer and list editions in force, e.g. https://www.itu.int/rec/T-REC-G.711 | — |
| SAML 2.0 | https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf ; overview https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html | — |
| AV1 | https://aomedia.org/specifications/av1/ | — |
| SCCP (Skinny) | Cisco proprietary, no RFC. CLCOR says "no Skinny"; absent from CLHCT. | — |

In CLHCT, H.323, MGCP, SCCP, AV1 and iLBC are not named: no question should depend on them. Codecs on trunks: the Preferred Architecture recommends "only G.711 codec on the Local Gateway" for Unified CM and PSTN interconnect, with Opus between Webex clients.

### 3.6 Coverage of each topic by a public Cisco guide

"Yes" = a public page covers the item. Links marked `<id>` are Help articles.

| Topic | Covered | Guide |
|---|---|---|
| 1.1 SSO | Yes | `lfu88u` (Sep 9, 2026); Entra ID `mfu88u` |
| 1.2 Directory synchronization | Yes | `zqvufbb`; ways to add users `nj34yk2` |
| 1.3 Hybrid calendar, cloud mail | Yes | `n6cwujdb`; Microsoft 365 reference `niqovwv` (May 1, 2026) |
| 1.4.a Certificate-based LGW | Yes | `jr1i3r`, `t9xctu` |
| 1.4.b Registration-based LGW | Yes | `jr1i3r`, `t9xctu` |
| 1.5 Site survivability | Yes | `d68vi1`; Preferred Architecture (below) |
| 1.6 Calling features | Yes | auto attendant `nsioxoi` (Oct 28, 2026); hot desk only devices `n6fhptq` |
| 2.1.a Directory connector | Yes | `zqvufbb`; release notes `nqvsbmq` |
| 2.1.b SCIM | Yes | `6ta3gz`, `heauzeb` |
| 2.1.c RBAC | Yes | roles `fs78p5` (Dec 8, 2026); custom roles `x7l1qbb` (Dec 16, 2026) |
| 2.2 Bandwidth and QoS | Yes | `WBX000028782`, `b2exve`, `3btu5u`, devices `51qu5cb`, CScan `y27bej` |
| 3.1 Troubleshoot Webex Calling | Yes | `frj1efb` (Oct 28, 2026), `ni3wlvw` |
| 3.2.a Operating modes | Yes | `fozeml` (Nov 7, 2025) |
| 3.2.b Locations | Yes | configuration workflow `32gfts` (Mar 20, 2025); Preferred Architecture, "Location definitions" |
| 3.2.c Numbers | Partly | `32gfts`, `n0xb944`; no single troubleshooting page found |
| 3.2.d Translation patterns | Yes | `nib9o6h` |
| 3.2.e Trunks and route groups | Yes | `n0xb944` |
| 3.2.f Dial plans | Yes | `n0xb944`, `pxtu15` (Apr 22, 2026) |
| 3.2.g Call permissions | Yes | locations `nt2lz3d`; users `q94e8c` |
| 3.3 Cloud meetings | Yes | `ni3wlvw` |
| 3.4 Cloud messages | **Thin** | `WBX9000036485` (May 20, 2025), basic user-side steps; use `WBX000028782` and the Messaging Security paper for causes |
| 3.5 Endpoint registration | Yes | `WBX000023772` (May 2, 2025), `o9j6zx` (Sep 9, 2026), onboarding `nutc0dy`, phones `n9r1aac` (Sep 1, 2026) |
| 4.1.a User management | Yes | `nj34yk2` |
| 4.1.b Organization management | Yes | domains `cd6d84` (Nov 9, 2026) |
| 4.1.c Site management | Yes | `naqlzeu` (Jul 28, 2026) |
| 4.2 AI features | Yes | `9dofjcb`, `cp79g9`, `4chov0`, `e4roeg` |
| 4.3 Migration tool options | Yes | `x974bd`, `d2lemv`, phone firmware `n19c71` |
| 5.1.a Cloud Connected UC | Yes | `jv0u1db`, `nzt6c0b` |
| 5.1.b Control Hub | Yes | `x974bd`, `nqijxlv` (Jan 14, 2026), `nqojzwt` (Apr 30, 2026) |
| 5.2 Advanced dial plans | Yes | Preferred Architecture: "Dial plans", "Call routing", case studies with Unified CM |
| 6.1 Security | Yes | best practices `0l5ajfb`; meetings paper `nhxkyce` (Jul 14, 2026); end-to-end encryption `5h5d8ab`; compliance `DOC-21569`, legal hold `nvxjt52` |
| 6.2.a Identity service | Yes | `n5hs5mg`, "Security Realm Architecture" |
| 6.2.b Key management | Yes | `n5hs5mg`; Messaging Security paper, "KMS-Based Security" |
| 6.2.c Indexing | Yes | `n5hs5mg`; Messaging Security paper, "Encrypted Search" |
| 6.2.d Compliance | Yes | `n5hs5mg` |
| 6.2.e Content server | Yes | `n5hs5mg` ("storage realm"); Messaging Security paper ("encrypted content servers") |
| 6.3 Hybrid Data Security | Yes | `n5hs5mg` |
| 7.1 App Hub, Developer Portal, Room OS Portal | Yes | the three portals in §3.4 |
| 7.2 Macros | Yes | https://roomos.cisco.com/doc/TechDocs/MacroTutorial |
| 7.3 APIs | Yes | the five API pages in §3.4 |

- Preferred Architecture for Webex Calling (Aug 2025): https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- Webex Messaging Security paper (December 2022): https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf
- **Realm wording for 6.2 and 6.3** (`n5hs5mg`): "When you deploy Hybrid Data Security, you move the security realm functions (KMS, indexing, and compliance) to your on-premises data center. The other cloud services that make up Webex (including identity and content storage) remain in Cisco’s realms."

### 3.7 Retired or renamed since the topics were written (May 2025)

| Old | Now | Source |
|---|---|---|
| Alert Center | Notifications | `u9dlxd` |
| Webex Customer Experience Essentials | Webex Calling Customer Assist | `u9dlxd` |
| Personal Insights | retired May 25, 2026 | `u9dlxd` |
| Webex Go, Cisco e-SIM (legacy) | ended April 30, 2026 | `u9dlxd` |
| Webex Entra ID gallery app (SCIM 1.1) | called legacy; SCIM 2.0 custom app | `6ta3gz` |
| HDS "master key"; one cluster per organization | "main key"; limit removed (Nov 3, 2026) | `n5hs5mg` |
| Webex Calling Detailed Call History API, legacy endpoints | retired July 31, 2026. "Only the hostname is changing." The API itself continues. | https://developer.webex.com/docs/api/changelog |
| Guest Issuer apps | deprecated, see §3.4 | developer changelog |
| emSign roots and AAA Certificate Services on LGW trunks | no longer trusted (Oct 2026) | `nt6o4xf` |
| TLS 1.3 in RFC 8446 | RFC 9846 (July 2026) | RFC Editor |

Older traps: "Webex Teams" is the Webex App; "Cisco Spark" survives only in URLs and API scopes; Hybrid Call Service ended June 30, 2021.

## 4. Documentation hosts (step 6)

Tested with `isDocsUrl` on the cisco entry of `lib/vendors.ts` (read, not edited).

| Host | What for | Example URL | Accepted? |
|---|---|---|---|
| help.webex.com | almost every topic | https://help.webex.com/en-us/article/jr1i3r/ | yes |
| www.cisco.com | Preferred Architecture, security papers, CUBE, notices | https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf | yes |
| developer.webex.com | 7.1, 7.3 | https://developer.webex.com/messaging/docs/api/v1/messages | yes |
| **roomos.cisco.com** | 7.1, 7.2, xAPI | https://roomos.cisco.com/doc/TechDocs/MacroTutorial | **NO** |
| **apphub.webex.com** | 7.1 | https://apphub.webex.com/ | **NO** |
| learningcontent.cisco.com | exam topics | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-820-CLHCT-v2.0.pdf | yes |
| www.rfc-editor.org | standards | https://www.rfc-editor.org/info/rfc3261/ | yes |
| www.itu.int | codecs, E.164 | https://www.itu.int/rec/T-REC-G.711 | yes |
| docs.oasis-open.org | SAML 2.0 | https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf | yes |
| learn.microsoft.com (`/en-us/entra/`) | SSO and SCIM with Entra ID | https://learn.microsoft.com/en-us/entra/identity/saas-apps/cisco-webex-tutorial (tested against the code only, page not opened) | yes |
| aomedia.org | AV1 | https://aomedia.org/specifications/av1/ | NO, not needed |
| blogs.cisco.com, u.cisco.com, admin.webex.com | not course references | — | NO, leave out |

**Suggested additions:** `roomos.cisco.com` (needed: 7.2 has no other equally good source) and `apphub.webex.com` (optional: 7.1 can also cite `developer.webex.com`). Both need JavaScript, so a link checker that does not render pages will see little text.

## Chapter to complete / correct

None: no CLHCT course exists yet. For the author, avoid from the start:
- presenting TLS 1.3 as RFC 8446 (source: https://www.rfc-editor.org/info/rfc9846/);
- saying "one HDS cluster per organization" or "master key" (source: https://help.webex.com/en-us/article/n5hs5mg/);
- requiring Client Authentication EKU on a Local Gateway certificate (source: https://help.webex.com/en-us/article/t9xctu/).

## Remaining doubts

- **[WS] rows** (Emergency Responder, Prime Collaboration) were not opened. Neither product is in the CLHCT topics; R-cisco-30 has more detail on on-premises products.
- **Survivability Gateway:** the Webex page says IOS XE 17.12.3, the SRST roadmap says 17.9.3a (R-cisco-30). Use 17.12.3, from the page of topic 1.5.
- **Expressway:** R-cisco-30 found X15.4 as the latest release notes; the X15.5 note above was opened and is newer.
- **Learning matrix:** Cisco publishes one for CLCOR v2.0 only. The guide table in §3.6 is my own mapping, not Cisco's.
- **3.4 and 3.2.c** have the weakest public troubleshooting sources. Keep their questions close to documented behaviour.
- **AI features (4.2)** and Control Hub menu paths change monthly. Avoid questions on exact menus, licences or availability.
- **8811 phone:** a search summary gave it an end-of-support date (July 31, 2028) that the series page does not show for it. Not settled.
- **Roadmap:** recheck the Collaboration tab before publishing, and again from April 2027.
