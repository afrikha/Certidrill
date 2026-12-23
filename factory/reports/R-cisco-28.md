# R-cisco-28 — Official facts and exam topics for 350-101 WLCOR (core exam of CCNP Wireless and CCIE Wireless)

Research date: 2026-12-23. Pages were read on that date, except where a row says "copy". Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN) pages only render with JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[TOC]** = chapter seen in the table of contents of a guide I opened; the chapter itself was not opened.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)** = fact taken from that report, not reread.

**Access notes**
- **Rule slips, twice:** two `www.cisco.com` WebFetches were not alone in their message. The training overview PDF (`wlcor.pdf`) went with a local shell command, and the CMX support page went with a WebSearch. Every other one was alone.
- **Refusals, not retried:** `www.fcc.gov` (403), `support.apple.com` (429), `github.com` (403 to `curl`), `www.ecfr.gov` (redirected to a "Request Access" page). For the US rules I read the Cornell Law School copy of 47 CFR 15.407, requested in the same batch.
- Reused copies of 2026-12-22 from R-cisco-19 (which had downloaded them with `curl`): exam list, retired exams, Cisco Press updates.
- No page addressed an instruction to this task.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 350-101 WLCOR v1.0 | `factory/sources/cisco/350-101-v1.0.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-101-WLCOR-v1.0.pdf |

PDF created 2025-08-06, 2 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." The expanded LN page has the same 49 items, word for word, with **one difference: domain 1.0 weighs 15% in the PDF and 10% on the LN page.** The PDF weights add up to 100%, the LN ones to 95%: **use 15%**.

## Certidrill code: `wlcor`

- Title, code and acronym confirmed: "Implementing and Operating Cisco Wireless Core Technologies", 350-101, WLCOR.
- `wlcor` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one version exists: v1.0, live since 2026-03-19. No new version, renaming or retirement is announced.** A candidate sits v1.0 on 2026-12-23, and still v1.0 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Wireless tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=76c52 | "350-101 WLCOR v1.0 / Introduced March 19, 2026 / Exam Topics / WLCOR v1.0 Learning Matrix". No release notes, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/wlcor-exam-topics | "Implementing and Operating Cisco Wireless Core Technologies (350-101 WLCOR) v1.0 official exam topics" |
| LN announcement: https://learningnetwork.cisco.com/s/new-wireless-certifications | "Updated March 19, 2026"; "Wireless topics currently covered in the CCNP Enterprise Core (ENCOR) exam will be incorporated into a new exam: Implementing and Operating Cisco Wireless Core Technologies (350-101 WLCOR) v1.0." |
| Learning blog: https://blogs.cisco.com/learning/a-dedicated-wireless-certification-track-is-on-the-horizon | "The first date to test for the new wireless exams is March 19, 2026."; "the CCNP Enterprise core exam will no longer cover wireless concepts" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/wlcor.html | No version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/wireless/ccnp-wireless/index.html | No notice of a new version or retirement [WF] |
| Exam list (copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Wireless CCIE Wireless / 350-101 WLCOR / Implementing and Operating Cisco Wireless Core Technologies / English" |
| Retired exams (copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | 350-101 not listed. "300-425 ENWLSD March 18, 2026 CCNP Wireless 300-110 WLSD" and "300-430 ENWLSI March 18, 2026 CCNP Wireless 300-120 WLSI". |
| Cisco Press updates (copy): https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | No WLCOR book. Only the older ENWLSD/ENWLSI guide, second edition. |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "Data Center, Wireless, & Collaboration": "Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". It is "an example of a typical yearly cycle".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With nothing published today, a minor change before about 2027-03-23, or a major one before about 2027-06-23, would break it. Q3 2027 is the likely earliest slot. Inference, not a Cisco statement: read the Wireless tab again before publishing.
- The guessed PDF names with v1.1, v2.0 and v1.0-1 return 403, as non-existent files do on that host.

## 1. Facts (v1.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing and Operating Cisco Wireless Core Technologies v1.0 (350-101 WLCOR) | PDF title |
| Description | "This exam tests a candidate's knowledge of implementing core wireless technologies including radio frequency fundamentals, 802.11 technology fundamentals, client connectivity, wireless monitoring and management, automation and AI." | PDF (line breaks removed) |
| Duration | 120 minutes | PDF; LN page; exam page [WF] |
| Languages | **English and Japanese** (exam and certification pages); English only on the exam list and the LN page. **Not offered in French.** | exam page "English, Japanese" [WF]; LN "Languages: English." |
| Price | US$400 or Cisco Learning Credits | LN "Price: $400 USD, or redeemable with Cisco Learning Credits."; exam page [WF] |
| Question formats | Performance-based, multiple choice, drag-and-drop | LN "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." The training overview says only "The multiple-choice format". |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | LN "Pass/fail results are typically available online within 48 hours." |
| First / last test date | 2026-03-19 / not announced | §0 |
| What it earns | Cisco Certified Specialist – Wireless Core; core exam of CCNP Wireless (plus one of 300-110 WLSD or 300-120 WLSI); core exam of CCIE Wireless (plus the practical exam v1.1) | LN topics page; LN announcement |
| Older credits | "Candidates that have passed 300-425 ENWLSD and 300-430 ENWLSI exams within the past 3 years, can choose to take the new 350-101 WLCOR exam to achieve CCNP Wireless certification" | LN announcement |
| Prerequisites | None. The course Understanding Cisco Wireless Foundations (WLFNDU) is "highly recommended". | certification page [WF]; LN announcement |
| Validity / recertification | 3 years; counts | certification page [WF]; LN "This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-10, R-cisco-21, not reopened) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 RF Fundamentals | 15% | 1.1–1.4 (4) | 1.2.a–d (4) |
| 2.0 802.11 Technology Fundamentals | 10% | 2.1–2.3 (3) | 2.1.a–c, 2.2.a–c, 2.3.a–e (11) |
| 3.0 Wireless Network Implementation | 10% | 3.1–3.3 (3) | 3.1.a–d (4) |
| 4.0 Wireless Network Operation | 20% | 4.1–4.5 (5) | — |
| 5.0 Client Connectivity Configuration | 20% | 5.1–5.5 (5) | — |
| 6.0 Wireless Monitoring and Management | 15% | 6.1–6.4 (4) | — |
| 7.0 Automation and AI | 10% | 7.1–7.6 (6) | — |
| **Total** | **100%** | **30** | **19** |

**Notes on the text**
- **Two halves.** Domains 1 and 2, plus 3.1, 5.4, 6.4, 7.2 and 7.4–7.6, only "Describe". The rest is hands-on: Implement (3.2, 3.3, 4.2, 4.3), Configure (4.1, 4.4, 4.5, 5.1–5.3, 5.5, 6.2), Manage (6.1), Troubleshoot (6.3), Interpret (7.1, 7.3).
- **Several platforms.** 4.5 names "WLC, Dashboard, Catalyst Center, ISE, Spaces, and mobile device management"; 3.1.d and 3.3 add the cloud and "dashboard management access". The Meraki dashboard is examined, not only the 9800.
- **Not named in the topics:** FlexConnect (reached through 4.3 AP modes), mobility groups and high availability (5.4 and 6.1 at most), AFC and 6 GHz (2.2), WPA3 and OWE (5.2), URWB, ThousandEyes, CMX, Prime Infrastructure, mDNS, QoS. FlexConnect, QoS and multicast have their own domains in WLSI. Give them the space the topic needs, no more.
- **Best official guides to depth**, both public:
  - Training overview, https://www.cisco.com/c/dam/en_us/training-events/training/courses/wlcor.pdf (32 CE credits). It adds "the latest 802.11ax/be protocols", packet capture analysis, "AP join failures", and labs on the "Catalyst 9800 WLC", dashboard access, local and external authentication, guest networking, Catalyst Center and "Wireless API Functionality". It names "Cisco Meraki platforms".
  - Learning matrix, https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Wireless_Learning_Matrix.xlsx, sheet "WLCOR 350-101": one reference per topic. It points to the **IOS XE 17.18.x** configuration guide for the 9800 topics.
- **7.4 and 7.5 are vague.** "AI Analytics" and "AI Operations" are not product names. For **both**, the learning matrix points to the *AI Endpoint Analytics* chapter of the Catalyst Center 3.1.x guide. The closest product names are Cisco AI Network Analytics (7.4) and issue detection, the Machine Reasoning Engine and AI Assistant (7.5). That split is my reading: cover all of them and do not ask "which one is AI Operations?".

## 2. Differences and shared topics (step 4)

No newer version exists, so there is nothing to compare. WLCOR is new; its topics come from the wireless part removed from ENCOR in March 2026 plus wider RF, client and AI topics.

**Shared topics.** Only 7.1 is word for word the same as another exam ("Interpret basic Python components and scripts", ENCOR 6.1). The rest is the same subject from another angle (my reading).

| WLCOR v1.0 | ENCOR v1.2 | CCNA v2.0 (`content/ccna/objectives.yaml`) | SISE v1.2 | SCOR v2.0 |
|---|---|---|---|---|
| 1.1–1.4 RF | — | 1.5.2 RF characteristics, 1.5.4 cause of interference | — | — |
| 2.2 channels and power | — | 1.5.1 band and channel selection | — | — |
| 3.1.a fabric | 1.3 SD-Access | — | — | — |
| 3.2 physical connections | 3.1.a–b | 2.2.2 switch ports for access points | — | — |
| 3.3 management access | 5.1 | — | 7.1, 7.2 TACACS+ | 2.6, 2.7 |
| 4.5 client policies | 4.5 | — | 2.7, 4.1–4.4, 6.1–6.3 | 5.2, 5.3, 6.1, 6.2 |
| 5.1 authentication outside the controller | — | 1.5.3 security protocols | **2.3 wireless 802.1X**, 2.1, 2.2, 2.5 | 6.3, 6.4 |
| 5.2 WLAN authentication | — | 1.5.3 | 2.3 | 6.3 |
| 5.3 operating systems | — | **1.6.1** client connectivity on Windows, macOS, Linux | 5.2 BYOD | — |
| 5.5 guest | — | — | **3.1–3.3** web authentication, guest, sponsor portals | 6.1 |
| 6.3 client troubleshooting | 4.1 | 1.6.1 | 6.1 | 2.6 |
| 6.4 integrations | 4.5 | — | — | — |
| 7.1 Python | **6.1 (same words)** | — | — | 1.10 |
| 7.2 NETCONF/YANG | 4.6, 6.3 | — | — | 2.7 |
| 7.3 APIs | 5.3, 6.4, 6.5 | — | — | 1.10 |
| 7.4, 7.5 AI in Catalyst Center | 4.5 "traditional and AI-powered workflows" | — | — | — |

**New material needed:** RF mathematics and antennas (1.3, 1.4); governance, EIRP and 6 GHz rules (2.1, 2.2); 802.11 modulation, MLO and frame types (2.3); mesh and cloud architectures (3.1.b, d); the 9800 configuration model, AP join and AP modes (4.1–4.4); roaming (5.4); 9800 and dashboard monitoring (6.x); AI-RRM (7.6).

## 3. Names and versions checked (step 5)

`TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/`; `PC/` = `https://www.cisco.com/c/en/us/products/collateral/`; `CG/` = `TD/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `TR/` = `TD/wireless/controller/9800/technical-reference/`; `CA/` = `TD/cloud-systems-management/network-automation-and-management/`; `MW/` = `https://documentation.meraki.com/Wireless/`. The exam names no release.

### 3.1 Controllers and IOS XE

| Name | Status today | Page |
|---|---|---|
| **IOS XE for wireless** | **Recommended: 17.18.5 with APSP2** for all 9800 and CW9800 models. 17.15.6 for the 17.15 train. 26.1.2 and 26.2.1 (GA) exist but are not the general recommendation. **Write for 17.18.x**, the release of the learning matrix. | `SD/catalyst-9800-series-wireless-controllers/214749-tac-recommended-ios-xe-builds-for-wirele.html` ("Updated:December 18, 2026") [WF] |
| Same, end of life | 17.18.x: announced 2026-10-30, end of software maintenance 2028-04-29, last support 2030-03-30 | `PC/ios-nx-os-software/ios-xe-17/ios-xe-17-18-x-eol.html` [WF] |
| IOS XE 26.2.x | Numbering went from 17.x to 26.x. 26.2 drops 802.11ac Wave 2 access points; 26.1 drops the C9117. | `TD/wireless/controller/9800/26-2/release-notes/rn-26-2-x-9800.html` ("Updated:December 17, 2026") [WF]; recommended releases page above |
| **CW9800L, CW9800M, CW9800H1, CW9800H2** | **Current appliances.** CW9800L needs 17.18.2 or later. | same pages [WF] |
| Catalyst **9800-40, 9800-80** | **End of sale 2025-12-31**, last support 2030-12-31. Replaced by CW9800M (9800-40), CW9800H1 and H2 (9800-80). | `PC/wireless/catalyst-9800-series-wireless-controllers/catalyst-c9800-wireless-lan-controller-eol.html` [WF] |
| Catalyst **9800-L** | **End of life announced 2026-12-18.** End of sale 2027-06-30, last support 2032-06-30. Replaced by CW9800L. | `…/catalyst-9800-l-wireless-controller-eol.html`, same folder [WF] |
| Catalyst **9800-CL** (cloud, virtual) | Current | release notes above [WF] |
| Embedded wireless on Catalyst 9000 switches | Current, for SD-Access fabric | release notes above [WF]; the scope is stated in the notice below |
| Embedded Wireless Controller (EWC) **on access points** | **End of sale 2024-11-29.** Last software 17.15.x, last support 2029-11-30. Cisco advises converting the APs to CAPWAP. | `PC/wireless/embedded-wireless-controller-catalyst-access-points/wireless-ewc-access-point-eol.html` [WF] |
| **Campus Gateway** (CW9800H1-MCG, CW9800L-MCG) | Current: gateway hardware for a cloud-managed campus. A CW9800H1 or CW9800L can be converted, "a one-way process". Cisco's pages disagree on its scale: quote no figure. | `https://www.cisco.com/site/us/en/products/collateral/networking/wireless/campus-gateway-ds.html` [WS]; `MW/Operate_and_Maintain/How_Tos/Features_and_Integrations/Convert_the_CW9800H1_and_CW9800L_WLC_to_Campus_Gateway_Operation` |

### 3.2 Access points and management modes

| Name | Status today | Page |
|---|---|---|
| **Wi-Fi 7** (Cisco Wireless 9170 series) | CW9171, CW9172I/H, CW9174I/E, CW9176I/D1/ISEC, CW9178I, CW9179F; outdoor CW9177I/D/E | https://www.cisco.com/site/us/en/products/networking/wireless/access-points/index.html [WF] |
| Wi-Fi 6E | C9136I, CW9162I, CW9164I, CW9166I/D1, CW9163E (outdoor), MR57 | same [WF] |
| **Wi-Fi 6 indoor** (C9105, C9115, C9120, C9130; Meraki MR36, MR44, MR46) | **End of sale 2026-12-31** (C9120AXE/AXP 2026-07-10, C9120AXI 2026-07-31, C9130AXI 2026-11-23 already passed). Last support 2031-12-31. C9124AX, MR28, MR76, MR78, MR86 are excluded. | `PC/wireless/catalyst-9100ax-access-points/meraki-wi-fi-6-indoor-access-points-eol.html` [WF] |
| Aironet 1800, 2800, 3800, 4800 | Still join up to 26.1, not 26.2 | §3.1 pages [WF] |
| **Global Use access points** (CW917x) | One product number for all countries and both management modes: **Meraki mode or WLC mode**. The AP tries the cloud first, then controller discovery by DHCP, DNS or broadcast. The country comes from GPS/GNSS, neighbours, the dashboard, or a regulatory activation file. | `TD/wireless/access_point/technical-reference/global-use-ap-dg.html` ("Updated:November 24, 2026") [WF] |

**Trap:** "AP mode" (local, FlexConnect, monitor, sniffer, bridge: topic 4.3) and "management mode" (Meraki or WLC) are two different things.

### 3.3 Management platforms

| Name | Status today | Page |
|---|---|---|
| **Cisco Catalyst Center** (formerly DNA Center) | Current: 3.3.2, 2026-10-27. Packages: AI Network Analytics, AI Endpoint Analytics, AI Assistant. | `CA/catalyst-center/3-3-x/release-notes/3-3-2/cisco-catalyst-center-release-notes-3-3-2.html` [WF] |
| AI Endpoint Analytics | Still shipped. Only its **security sensor** is being deprecated (removal in 3.5.1, "No alternative is available."). | `CA/dna-center/tech_notes/catalyst-center-deprecated-features.html` ("Updated:September 8, 2026") [WF] |
| Catalyst Assurance user guide 3.3.x | Trends, heatmaps, peer comparison, baselines, AI-enhanced RRM dashboard | `CA/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01101.html` ("Updated: October 27, 2026") [WF] |
| **AI-Enhanced RRM** (7.6 "AI-RRM") | Name in use. DCA, TPC, FRA and DBS run in the Cisco AI Analytics Cloud through Catalyst Center; fast functions (coverage hole, DFS) stay on the controller. Minimum: Catalyst Center 2.3.3.7, IOS XE 17.7.1. | `TR/ai-enhanced-rrm-dg.html` [WF] |
| Same, on the dashboard | "AI-RRM". The older name AutoRF is going: "Cisco is transitioning from AutoRF to a unified Cisco Radio Resource Management (RRM) framework." | `MW/Operate_and_Maintain/User_Guides/Radio_Settings/AI_-_RRM`; `MW/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Auto_RF%3A__Wi-Fi_Channel_and_Power_Management` |
| **Meraki dashboard** | Current. Product pages now say "Cisco Wireless" for the access points; the documentation still says "Meraki dashboard" or "dashboard". | `MW` home page |
| Cloud Monitoring for Wireless | Current: a 9800 seen in the dashboard, configuration stays on the controller | `MW/Cloud-Managed_Hybrid_Operating_Mode_for_Catalyst_Wireless_LAN_Controllers` |
| **Meraki Systems Manager** (4.5 "mobile device management") | **End of sale 2026-06-03**, support until 2029-06-03. Cisco leaves the MDM market and points to Ivanti Neurons for MDM. **Teach MDM as a function** (Intune, Ivanti) and mention Systems Manager as no longer sold. | `https://documentation.meraki.com/Platform_Management/SM_-_Endpoint_Management/Product_Information/FAQ:_Meraki_Systems_Manager_(SM)_End-of-Sale` |
| **Cisco Spaces** (formerly DNA Spaces) | Current name. Some guide URLs still say `dna-spaces`. | https://spaces.cisco.com/; `TD/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_wlc-config.html` [WS] |
| Cisco ISE | 3.5 (R-cisco-9) | R-cisco-9 §3 |
| ThousandEyes | Not in the topics. A 9800 chapter exists (`CG/m_thousandeyes-integration-enhancements.html` [TOC]): at most an example for 6.4. | R-cisco-24 |

### 3.4 Retired platforms (do not write exercises on them)

| Platform | Dates | Page |
|---|---|---|
| **AireOS** controllers (3504, 5520, 8540, vWLC) | Software maintenance ended 2023-05-01, security fixes 2025-01-30. **Last support 2027-01-31**, in five weeks. | `SD/wireless-lan-controller-software/200046-tac-recommended-aireos.html` [WF] |
| **Prime Infrastructure** | End of sale 2023-09-29, end of support 2028-09-30. Cisco points to Catalyst Center or the Meraki dashboard. | https://www.cisco.com/c/en/us/support/cloud-systems-management/prime-infrastructure/series.html [WF] |
| **CMX** (Connected Mobile Experiences) | **Not retired:** "Available", release 11.1.1 (2026-02). CMX 10.6.3 and the 3375 appliance: end of sale 2023-11-29 [WS]. The strategic product is Cisco Spaces. | https://www.cisco.com/c/en/us/support/wireless/connected-mobile-experiences/series.html [WF]; `PC/wireless/mobility-services-engine/cmx-3375-eol.html` [WS] |

### 3.5 Standards

| Name | Status today | Page |
|---|---|---|
| **IEEE 802.11** | Active edition **802.11-2024** (published 2025-04-28). It absorbs 802.11ax-2021, now "Superseded", so "802.11ax" is still the right everyday name but no longer a separate active standard. | https://standards.ieee.org/ieee/802.11/10548/; https://standards.ieee.org/ieee/802.11ax/7180/ |
| **802.11be** (Wi-Fi 7) | 802.11be-2024, active, approved 2024-09-26, published 2025-07-22 | https://standards.ieee.org/ieee/802.11be/7516/ |
| 802.11i, k, r, v, w, u, s | Amendments of 2004 (i), 2008 (k, r), 2009 (w), 2011 (v, u, s), all merged into later editions of 802.11 | https://www.ieee802.org/11/Reports/802.11_Timelines.htm |
| 802.11bn (Wi-Fi 8) | Draft. Context only. | same page; https://www.wi-fi.org/wi-fi-macphy |
| **Wi-Fi Alliance: WPA3, Enhanced Open, PMF** | "WPA3 is mandatory for Wi-Fi CERTIFIED devices". Enhanced Open is the programme name, OWE the protocol. | https://www.wi-fi.org/security |
| Wi-Fi 6 and Wi-Fi 7 features | OFDMA, TWT, 1024-QAM; 320 MHz, multi-link operation, 4K QAM | https://www.wi-fi.org/wi-fi-macphy |
| WPA3 rules for 6 GHz and Wi-Fi 7 | WPA2 not permitted in 6 GHz; PMF mandatory; SAE with H2E; no OWE transition mode in 6 GHz | `MW/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide` |
| IEEE 802.1X | 802.1X-2020, active | https://standards.ieee.org/ieee/802.1X/7345/ |
| EAP | RFC 3748; EAP-TLS RFC 5216, updated by RFC 9190 for TLS 1.3; EAP-FAST RFC 4851 and EAP-TTLS RFC 5281 (informational). **TEAP: RFC 7170 is obsolete, use RFC 9930.** PEAP has no RFC (own knowledge, no page checked). | https://www.rfc-editor.org/info/rfc3748/; …/rfc5216/; …/rfc9190/; …/rfc4851/; …/rfc5281/; …/rfc9930/ |
| RADIUS | RFC 2865, RADIUS for EAP 3579, change of authorization 5176, RadSec 6614 (experimental) | https://www.rfc-editor.org/info/rfc2865/; …/rfc3579/; …/rfc5176/; …/rfc6614/ |
| OWE | RFC 8110 (informational), updated by RFC 9672, which moves OWE to IEEE 802.11 | https://www.rfc-editor.org/info/rfc8110/ |
| **CAPWAP** | RFC 5415, 802.11 binding RFC 5416. UDP 5246 (control) and 5247 (data). | https://www.rfc-editor.org/info/rfc5415/; …/rfc5416/ |
| mDNS, DNS-SD | RFC 6762, 6763. Not in the WLCOR topics. | https://www.rfc-editor.org/info/rfc6762/ |
| NETCONF, RESTCONF, YANG 1.1 | RFC 6241, 8040, 7950, all current | https://www.rfc-editor.org/info/rfc6241/; …/rfc8040/; …/rfc7950/ |

**US 6 GHz limits** (47 CFR 15.407, https://www.law.cornell.edu/cfr/text/47/15.407), useful as the "regional EIRP limitation examples" of 2.2.a:

| Access point class | Band | Maximum EIRP | Maximum density | AFC |
|---|---|---|---|---|
| Standard power | 5.925–6.425 and 6.525–6.875 GHz | 36 dBm | 23 dBm/MHz | **required** |
| Low-power indoor | 5.925–7.125 GHz | 30 dBm | 5 dBm/MHz | no |
| Geofenced variable power | same bands as standard power | 24 dBm | 11 dBm/MHz | no (geofencing instead; own reading) |
| Very low power | 5.925–7.125 GHz | 14 dBm | −5 dBm/MHz | no |

The geofenced class is recent: Cisco's RF reference guide (April 2024) lists only low power and standard power. The European values were not checked: the ETSI page found is general. Take them from a Cisco or Meraki page, with the country and date.

### 3.6 Coverage of each topic by a public Cisco guide

**Yes** = a guide or tech note treats it. **Partly** = treated in part, or old. No page was read in full.

| Topic | Covered? | Page |
|---|---|---|
| 1.1 propagation | Partly, old | `TR/wireless-rf-reference-guide.html` (**`RF`**, April 18, 2024) [WF]; mesh guide named by the learning matrix, `TD/wireless/technology/mesh/8-0/design/guide/mesh80/m_site-preparation-and-planning.html` |
| 1.2.a signal strength | Yes, old | `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/23231-powervalues-23231.html` [WS] |
| 1.2.b interference, noise, rogue AP | Yes | `CG/m-clean-air.html`, `CG/m_manage_rogue.html`, `CG/m_classify_rogue_aps_ewlc.html` [TOC] |
| 1.2.c device capabilities | Partly | `CG/m_device_ecosystem.html` (Device Analytics) [TOC]; `RF` for MIMO |
| 1.2.d SNR | Partly | `RF` mentions it only; Meraki signal and SNR articles |
| 1.3 RF mathematics | Yes, old | RF power values tech note (1.2.a); `https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/RFDesign.html` [WS] |
| 1.4 antennas | Yes | `RF`; `PC/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html` [WS] |
| 2.1.a regulatory bodies | Partly | `CG/m_countries_and_regulations.html` [TOC]; `MW/Operate_and_Maintain/User_Guides/Radio_Settings/MR_Regulatory_Domains` |
| 2.1.b IEEE 802.11 | Not by Cisco | IEEE pages (§3.5) |
| 2.1.c Wi-Fi Alliance | Not by Cisco | https://www.wi-fi.org/security |
| 2.2.a regional EIRP limits | Partly | `RF` (US low power and standard power); `CG/m_afc.html` [TOC]; table above |
| 2.2.b frequency bands | Yes | `RF`; `CG/m_6-ghz_band_operations.html` [TOC]; `MW/Design_and_Configure/Architecture_and_Best_Practices/Channel_Planning_Best_Practices` |
| 2.2.c RRM | Yes | `CG/m_rrm_c9800.html` [TOC] |
| 2.3.a modulation | Yes | `MW/Design_and_Configure/Architecture_and_Best_Practices/802.11_Fundamentals:_Modulation` |
| 2.3.b channel width | Yes | Meraki channel planning page (2.2.b); `CG/m_rrm_c9800.html` [TOC] |
| 2.3.c MIMO, MU-MIMO, MLO | Yes | `RF` (MIMO, MU-MIMO); `CG/m_wi-fi-7_operations.html` (MLO) [TOC] |
| 2.3.d wireless topologies | Partly, old | `RFDesign.html` (1.3) [WS] |
| 2.3.e frame types | Yes | `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/80211/200527-Fundamentals-of-802-11-Wireless-Sniffing.html` [WS] |
| 3.1.a fabric | Yes | `CG/m_software_defined_access_wireless.html` [TOC]; `TD/solutions/CVD/Campus/cisco-sda-design-guide.html` [WS] |
| 3.1.b mesh | Yes | `CG/m_mesh_ewlc.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/215100-join-mesh-aps-to-catalyst-9800-wireless.html` [WS] |
| 3.1.c local | Yes | `TD/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html` (2020) [WS] |
| 3.1.d cloud | Yes | `MW`; Campus Gateway data sheet (§3.1) [WS] |
| 3.2 physical connections | Yes | Campus guide (3.1.c) [WS]; `PC/networking/wireless/wifi7-future-of-wireless-dg.html` (PoE, multigigabit) [WS]; `CG/m_lacp_pagp.html` [TOC] |
| 3.3 management access | Yes | `CG/m_config-wmi.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/214490-configure-radius-and-tacacs-for-gui-and.html` [WS] |
| 4.1 initial setup | Yes | `CG/m_config_model.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/213911-understand-catalyst-9800-wireless-contro.html` [WS]; `TR/c9800-best-practices.html` [WS] |
| 4.2 AP discovery and join | Yes | `SD/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html` (October 24, 2025; states, ports, discovery methods, debugs) [WF]; global use guide (§3.2) |
| 4.3 AP modes | Yes | `CG/m-sniffer-cg.html` ("Access Points Modes") [WF, first part only: sniffer, monitor, FlexConnect] |
| 4.4 WLAN access | Yes | `CG/m_wlan_9800.html`, `CG/m_wlan_security_9800.html` [TOC]; `MW/Design_and_Configure/Configuration_Guides/Access_Control` |
| 4.5 client policies on several platforms | Partly | One page per platform: `CG/m_native_profile_ewlc.html` [TOC]; Meraki Access Control; ISE 3.5 guide (R-cisco-9); Spaces guide (§3.3) [WS]; Intune Wi-Fi profiles https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-wifi |
| 5.1 authentication outside the controller | Yes | `SD/catalyst-9800-series-wireless-controllers/213919-configure-802-1x-authentication-on-catal.html` [WS]; `…/222721-configure-eap-tls-on-9800-wlc-with-ise-i.html`, same folder [WS]; `CG/m_secure_ldap.html` [TOC] |
| 5.2 authentication on the controller | Yes | `CG/m_wpa3.html`, `CG/local-extensible-auth-protocol.html`, `CG/m_pvt_psk_ewlc.html`, `CG/m_vewlc_sec_webauth_cg.html` [TOC] |
| 5.3 client operating systems | **Mostly not Cisco** | `MW/Operate_and_Maintain/How_Tos/Encryption_and_Authentication/Enabling_WPA2-Enterprise_in_Windows`; `MW/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA2_Enterprise_Profile_Setup_on_Android`; vendor pages (§4) |
| 5.4 roaming | Yes | `SD/catalyst-9800-series-wireless-controllers/221671-understand-802-11r-11k-11v-fast-roams-on.html` (May 20, 2026; r, k, v only) [WF]; `PC/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html` (OKC, FT; 2021) [WS]; `CG/m_vewlc_mobility.html` (between controllers) [TOC] |
| 5.5 guest networking | Yes | `CG/m_pol_guest_foreign_vewlc.html`, `CG/m_vewlc_central_web_authentication.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html` [WS]; Meraki `CWA_-_Central_Web_Authentication_with_Cisco_ISE` and `Sponsored_Guest` (same folder as the WPA3 guide, §3.5) |
| 6.1 maintenance | Yes | `CG/m_issu.html`, `CG/m_smu_ewlc.html`, `CG/m_predwnld_image_ap_ewlc.html`, `CG/m_hitless_upgrade.html`, `CG/m_vewlc_high_availability.html` [TOC] |
| 6.2 client monitoring | Yes | `CG/m_ewlc_networking_monitoring.html` [TOC]; Assurance guide (§3.3); `MW/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Network_Service_Health` and `…/Client_Roaming_Analytics` |
| 6.3 client troubleshooting | Yes | `CG/m_debug_ra_ewlc.html`, `CG/m_embedded_packet_capture.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/213949-wireless-debugging-and-log-collection-on.html` [WS] |
| 6.4 integrations | Partly | `CG/m_cmx_cloud.html` (Spaces), `CG/m_cloud-monitoring.html` [TOC]; `MW/Operate_and_Maintain/How_Tos/Features_and_Integrations/Seamless_Meraki_Integration_with_Cisco_Spaces`; ISE with Catalyst Center: no page checked |
| 7.1 Python | Not by Cisco | https://docs.python.org/3/; https://ncclient.readthedocs.io/en/latest/ |
| 7.2 NETCONF/YANG | Yes | `TR/catalyst-9800-programmability-telemetry-deployment-guide.html` (2024) [WS]; `TD/wireless/controller/9800/programmability-guide/b_c9800_programmability_cg/cisco-catalyst-9800-series-wireless-controller-programmability-guide.html` [WS] |
| 7.3 wireless APIs | Yes | https://developer.cisco.com/meraki/api-v1/; https://developer.cisco.com/docs/catalyst-center/ (both answer to `curl`, content needs JavaScript) |
| 7.4 AI Analytics | Yes | Assurance guide, chapter 01101 (§3.3) [WF]; "About Cisco AI Network Analytics", same guide, `b_cisco_catalyst_assurance_3_2_x_ug_chapter_010.html` [TOC] |
| 7.5 AI Operations | Partly | Same guide, `b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/g_assurance_issues.html` (Assurance, AI and MRE issues) [WS]; `PC/networking/catalyst-center-3-3-1-ds.html` (AI Assistant, MRE) [WF] |
| 7.6 AI-RRM | Yes | `TR/ai-enhanced-rrm-dg.html` [WF]; Meraki AI-RRM (§3.3) |

The 17.18 guide has no chapter named "802.1X", "802.11k" or "initial setup" in the extract returned: use the tech notes above, and `CG/m_assisted_roam_9800.html` for 802.11k [TOC].

### 3.7 Retired or renamed since the topics were written (August 2025)

- **Wi-Fi 6 indoor access points: last order day 2026-12-31.** Use CW917x and CW916x models in new material.
- **9800-40 and 9800-80 no longer sold; 9800-L end of life announced five days ago.** The software and the commands are the same on the CW9800 models.
- **Meraki Systems Manager no longer sold** (4.5).
- **AireOS: last support 2027-01-31.** Many RF and roaming notes still show AireOS screens: take the principle, not the command.
- AutoRF → RRM on the dashboard. IOS XE 17.x → 26.x.
- Later than the topics: CW9174, CW9177, CW9800L, IOS XE 26.x, Catalyst Center 3.3.
- No product **named** in the topics is retired; "mobile device management" is a function, not a product name.

## 4. Documentation hosts (step 6)

"Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that URL; the file was read, not edited. All URLs answered on 2026-12-23 unless noted.

| Host | What for (topics) | Example URL | Accepted? |
|---|---|---|---|
| `www.cisco.com` | 9800 guides, tech notes, Catalyst Center, ISE, Spaces guides (all) | §3 | yes |
| `documentation.meraki.com` | dashboard, WPA3, RRM, guest, modulation (2.x, 3.1.d, 4.4, 5.x, 6.x, 7.6) | https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Access_Control | yes |
| `developer.cisco.com` | Meraki and Catalyst Center APIs (7.3) | https://developer.cisco.com/meraki/api-v1/ | yes |
| `www.rfc-editor.org` | CAPWAP, EAP, RADIUS, OWE, NETCONF | https://www.rfc-editor.org/info/rfc5415/ | yes |
| `standards.ieee.org`, `www.ieee802.org` | 802.11, 802.1X (2.1.b) | https://standards.ieee.org/ieee/802.11/10548/ | yes |
| `www.wi-fi.org` | WPA3, Wi-Fi generations, AFC (2.1.c, 2.2, 2.3) | https://www.wi-fi.org/security | yes |
| `docs.python.org`, `ncclient.readthedocs.io`, `requests.readthedocs.io`, `catalystcentersdk.readthedocs.io` | scripts (7.1–7.3) | https://catalystcentersdk.readthedocs.io/en/latest/ | yes |
| `github.com` | YANG models (7.2) | https://github.com/YangModels/yang (403 to `curl`, see access notes) | yes |
| `learn.microsoft.com` | Windows client, Intune (4.5, 5.3) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan | yes |
| `support.google.com` | Android client (5.3) | https://support.google.com/android/answer/9075847 | yes |
| `support.apple.com` | iOS and macOS clients (5.3) | under `/guide/` (429 today, not checked) | yes |
| `www.wireshark.org` | 802.11 display filters (2.3.e, 6.3) | https://www.wireshark.org/docs/dfref/w/wlan.html | yes |
| `www.law.cornell.edu` | US 6 GHz and EIRP rules (2.1.a, 2.2.a) | https://www.law.cornell.edu/cfr/text/47/15.407 | **no** |
| `www.etsi.org` | European regulation (2.1.a) | https://www.etsi.org/technologies/wireless-mobile-technologies/ | **no** |
| `www.fcc.gov`, `www.ecfr.gov` | US regulator (2.1.a) | refused today | **no** |
| `spaces.cisco.com` | Spaces setup guides (4.5, 5.5, 6.4) | https://spaces.cisco.com/setupguide/app-captive-portals/ | **no** |
| `networkmanager.dev`, `w1.fi` | Linux client (5.3) | https://networkmanager.dev/docs/api/latest/nmcli.html; https://w1.fi/wpa_supplicant/ | **no** |
| `source.android.com` | Android Wi-Fi stack | https://source.android.com/docs/core/connect/wifi-overview | **no**, not needed |
| `www.ciscolive.com`, `blogs.cisco.com` | sessions named by the learning matrix, context | https://www.ciscolive.com/c/dam/r/ciscolive/emea/docs/2024/pdf/BRKEWN-3004.pdf | **no**, not needed |

**Suggested additions**, most useful first: `www.law.cornell.edu` limited to `/cfr/text/47/` (exact US limits), `www.etsi.org` limited to `/technologies/`, `networkmanager.dev` limited to `/docs/` (Linux in 5.3), `spaces.cisco.com` limited to `/setupguide/`. Without any addition every topic can still be sourced, but the regulatory figures only at second hand from Cisco and Meraki pages.

## Chapter to complete / correct

None: no WLCOR course exists yet.

## Remaining doubts

- The number of questions and the passing score are not published.
- Weight of domain 1.0: 15% (PDF) or 10% (LN page). 15% is the only value that adds up to 100%.
- Japanese: offered according to the exam and certification pages, not mentioned on the exam list or the LN page. No effect on Certidrill.
- 7.4 and 7.5: Cisco does not define "AI Analytics" and "AI Operations". See §1.
- AI Assistant and AI Canvas in Catalyst Center: search results give contradictory statuses (beta, available). Do not state one.
- 4.3: only the first part of the "Access Points Modes" chapter was returned. Check local, bridge, Flex+Bridge, rogue detector and SE-Connect, and which of them recent access points still support, before writing.
- The recommended releases page contradicts itself on the 17.15 train (17.15.5, 17.15.6, 17.15.7). Do not write a question on a recommended release.
- The European EIRP limits were not checked, nor was the ISE integration of Catalyst Center (6.4).
- Pages marked [WS] or [TOC] must be opened before they are cited. Several RF pages are very old (Enterprise Mobility 3.0, mesh 8.0): take the principles only.
- The date of a 2027 revision is an inference.
