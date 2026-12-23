# R-cisco-29 — Official facts and exam topics for 300-120 WLSI (CCNP Wireless concentration exam)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN) pages only render with JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[TOC]** = chapter seen in the table of contents of a guide I opened; the chapter itself was not opened.
- **[LM]** = page named for this topic by Cisco's learning matrix, not opened.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)** = fact taken from that report, not reread.

**Access notes**
- **Rule slips, twice:** two `www.cisco.com` WebFetches were not alone in their message. The ENWLSI course page went with a WebFetch of `blogs.cisco.com`, and the third part of the 9800 best practices guide went with a WebSearch. Every other one was alone.
- No refusal (401, 403, 429) on a page I needed. Two guessed `www.cisco.com` addresses returned 404. Guessed PDF names on `learningcontent.cisco.com` return 403, as non-existent files do there.
- No page addressed an instruction to this task.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-120 WLSI v1.2 | `factory/sources/cisco/300-120-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-120-WLSI-v1.2-1.pdf |

PDF created 2026-03-19, 2 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." The expanded LN page has the same topics, sub-topics and weights.

## Certidrill code: `wlsi`

- Title, code, acronym and version confirmed: "Implementing Cisco Wireless Advanced Solutions v1.2 (300-120)", WLSI.
- `wlsi` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one current version: v1.2, live since 2026-03-19. No new version, renaming or retirement is announced.** A candidate sits v1.2 on 2026-12-23, and still v1.2 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Wireless tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=76c52 | "300-120 WLSI v1.2 / Introduced March 19, 2026 / Exam Topics / WLSI v1.2 Learning Matrix". No release notes, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/wlsi-exam-topics | "Implementing Cisco Wireless Advanced Solutions (300-120 WLSI) v1.2 official exam topics" |
| Learning blog (August 26, 2025): https://blogs.cisco.com/learning/a-dedicated-wireless-certification-track-is-on-the-horizon | "The first date to test for the new wireless exams is March 19, 2026."; "Implementing Cisco Wireless Advanced Solutions (WLSI 300-120) v1.2" [WF] |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/wlsi.html | No version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/wireless/ccnp-wireless/index.html | No notice of a new version or retirement [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-120 WLSI", "Implementing Cisco Wireless Advanced Solutions", "English" [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | "300-430 ENWLSI / March 18, 2026 / CCNP Wireless / 300-120 WLSI" [WF]. 300-120 is there only as the replacement. |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | No WLSI book. Only "CCNP Enterprise Wireless Design and Implementation ENWLSD 300-425 and ENWLSI 300-430 Official Cert Guide, Second Edition". |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "Data Center, Wireless, & Collaboration": "Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". It is "an example of a typical yearly cycle".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With nothing published today, a minor change before about 2027-03-23, or a major one before about 2027-06-23, would break it. Q3 2027 is the likely earliest slot. Inference, not a Cisco statement: read the Wireless tab again before publishing.
- Guessed PDF names with v1.3, v2.0 and v1.2-2 return 403.

## 1. Facts (v1.2)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Wireless Advanced Solutions v1.2 (300-120 WLSI) | PDF title |
| Description | "This exam certifies a candidate's knowledge of wireless network implementation including FlexConnect, QoS, Multicast, advanced location services, security for client connectivity, monitoring and device hardening. The course, Implementing Cisco Enterprise Wireless Networks, helps candidates prepare for this exam." | PDF (line breaks removed) |
| **Duration** | **90 minutes** (settled, see below) | PDF "90-minute exam"; LN "Duration: 90 minutes."; certification page "90 minutes" [WF]. Exam page: "120 minutes" [WF] |
| **Price** | **US$300** or Cisco Learning Credits (settled, see below) | LN "Price: $300 USD, or redeemable with Cisco Learning Credits."; certification page "$US300" [WF]. Exam page: "$US400" [WF] |
| Languages | **English and Japanese** (LN page, exam page); English only on the exam list and the certification page. **Not offered in French.** | LN "Languages: English, Japanese." |
| Question formats | Performance-based, multiple choice, drag-and-drop | LN "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | LN "Pass/fail results are typically available online within 48 hours." |
| First / last test date | 2026-03-19 / not announced | §0 |
| What it earns | Cisco Certified Specialist – Wireless Advanced Solutions; concentration exam of CCNP Wireless (with the core exam 350-101 WLCOR). The LN page calls the title "Cisco Certified Specialist - Wireless Advanced Solutions Implementation". | exam page [WF]; LN topics page |
| Older credits | A pass of 300-430 ENWLSI in the past 3 years plus WLCOR also gives CCNP Wireless | LN announcement (R-cisco-28) |
| Prerequisites | None | certification page [WF] |
| Validity / recertification | 3 years; counts | certification page [WF]; LN "This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-10, R-cisco-21, not reopened) |

**Duration and price settled.** The exam page is the only one to say 120 minutes and US$400, and those are exactly the WLCOR values on the certification page. That page gives 90 minutes and US$300 for WLSI, like the PDF and the LN page. The exam page looks like a copy of the core exam's values (my reading). Use 90 minutes and US$300.

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 FlexConnect | 15% | 1.1–1.3 (3) | 1.2.a–d (4) |
| 2.0 QoS on a Wireless Network | 10% | 2.1–2.3 (3) | — |
| 3.0 Multicast | 10% | 3.1–3.5 (5) | — |
| 4.0 Location Services | 10% | 4.1–4.2 (2) | 4.2.a–e (5) |
| 5.0 Advanced Location Services | 10% | 5.1–5.5 (5) | 5.1.a–e (5) |
| 6.0 Security for Wireless Client Connectivity | 20% | 6.1–6.4 (4) | 6.2.a–d (4) |
| 7.0 Monitoring | 15% | 7.1–7.4 (4) | 7.2.a–b, 7.3.a–b, 7.4.a–c (7) |
| 8.0 Device Hardening | 10% | 8.1–8.3 (3) | — |
| **Total** | **100%** | **29** | **25** |

**Notes on the text**
- **An implementation exam.** Verbs: "Implement" (18 of 29), "Deploy" (3), "Troubleshoot" (3), "Configure", "Manage", "Utilize". Only 3.2 is "Describe". Stems should show a configuration, a `show` output or a symptom.
- **Three consoles.** Domain 7 asks for the same task on the WLC, ISE and Catalyst Center. 6.3 and 6.4 say "different wireless architectures" without naming them: local mode, FlexConnect and fabric at least; the Meraki dashboard is a possible fourth (my reading).
- **"WLC" means the Catalyst 9800** in practice: AireOS loses support in five weeks (§3.3). No controller model or release is named.
- 4.2.a "client tracking" and 4.2.e "Clients" overlap; both are in the PDF and on the LN page. Treat them as one subject.
- **Not named in the topics:** WPA3, OWE, posture, TrustSec, mesh, workgroup bridge, Meraki, RRM, high availability of the controller, Prime Infrastructure, MSE, Hyperlocation, Fastlane. Give them only the space a topic needs.
- **Learning matrix** (one reference per topic): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Wireless_Learning_Matrix.xlsx, sheet "WLSI 300-120", saved by Cisco on 2026-03-16. **Trap: for 1.3, 2.x, 4.2, 5.2, 5.3, 6.3, 6.4, 7.2 (first line) and 8.3 it points to AireOS pages** (8.5, 8.7, 8.10 guides, "CPU ACL" note). Take the principle there and the commands from the 9800 guide.
- **Training course:** ENWLSI, https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/enwlsi.html (40 CE credits) [WF]. It still teaches Prime Infrastructure, and its labs run IOS XE 17.6.3 and DNA Center 2.3.3: older than the topics. Labs match the exam: secure management access, AP authentication, AAA for FlexConnect, guest with ISE, BYOD, radioactive trace, QoS for voice and video, AVC, Catalyst Center reports.

## 2. Differences and shared topics (step 4)

No newer version exists. For context, **300-430 ENWLSI v1.1 → 300-120 WLSI v1.2** (my comparison of the PDFs):

- Cisco published **two texts under "v1.1"**: 2023 (https://learningcontent.cisco.com/documents/marketing/exam-topics/300-430-ENWLSI-v1.1.pdf) and September 2025 (https://learningcontent.cisco.com/documents/marketing/exam-topics/300-430-ENWLSI-v1.1-9-2025.pdf). Not saved, since the exam is retired.
- **September 2025 → v1.2: topics and weights are identical.** Only the title, the code, the certification name and the course name changed.
- **2023 → v1.2, removed:** Fastlane (2.3 "Implement AVC including Fastlane (only on WLC)"), Cisco Hyperlocation (5.3), Prime Infrastructure (7.1, 7.2.b, 7.3.b, 7.4.c).
- **2023 → v1.2, reworded:** 5.2 "Facebook Wi-Fi" → "social media Wi-Fi"; 5.4 now adds "Cisco Spaces Connector high availability"; 5.5 and 7.x DNA Center → Catalyst Center; 6.3 "802.1X and AAA" → "client security".
- **Consequence:** third-party material on ENWLSI v1.1 is still largely valid. Material older than 2023 uses MSE and "CPU ACLs", both replaced in v1.1 (release notes, https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_Release_Notes.pdf).

**Shared topics.** No line is word for word the same as another exam. Same subject seen from another angle (my reading):

| WLSI v1.2 | WLCOR v1.0 | ENCOR v1.2 | CCNA v2.0 (`content/ccna/objectives.yaml`) | SISE v1.2 | SCOR v2.0 |
|---|---|---|---|---|---|
| 1.1–1.3 FlexConnect, OfficeExtend | 4.3 AP modes, 5.4 roaming | — | 2.2.2 switch ports for access points | — | — |
| 2.1–2.3 QoS, AVC | — | 1.4 QoS configurations | — | — | 2.8 AVC (on a firewall) |
| 3.1–3.3, 3.5 multicast | — | 3.3.d multicast protocols | — | — | — |
| 3.4 mDNS | — | — | — | — | — |
| 4.x, 5.1–5.4 location | 4.5 and 6.4 (Spaces) | — | — | — | — |
| 5.5 wIPS | 1.2.b rogue AP | — | — | — | — |
| 6.1 client profiling | 4.5 | — | — | **4.1–4.4** profiler | 6.1 |
| 6.2.a, 6.2.b CWA, LWA | 5.5 guest | — | — | **3.1–3.3** web authentication, guest, portals | 6.1 |
| 6.2.c supplicant provisioning | 4.5 | — | — | **5.1–5.4** BYOD | 6.1 |
| 6.2.d certificates | — | — | — | 5.3 | 1.5 |
| 6.3 client security | 5.1, 5.2 | — | 1.5.3 security protocols | **2.3** wireless 802.1X, 2.5 MAB | 6.3, 6.4 |
| 6.4 identity-based networking | 4.5 | — | — | 2.6, 2.7 | 6.4 |
| 7.1 Catalyst Center reports | 6.2 | 4.5 | — | — | — |
| 7.2, 7.3 rogues, interferers | 1.2.b | — | 1.5.4 cause of interference | — | — |
| 7.4 client troubleshooting | **6.3 "Troubleshoot client connectivity"** | 4.1 | 1.6.1 | — | 2.6 |
| 8.1 device access | 3.3 | 5.1 | 4.1.1 | **7.1, 7.2** TACACS+ | 2.6 |
| 8.2 AP authentication | 4.2 AP join | — | — | 2.4 wired 802.1X (switch side) | 6.3 |
| 8.3 control plane ACLs | — | **5.2.b CoPP**, 5.2.a | — | — | — |

SISE posture (6.x) has no counterpart in the WLSI topics.

**New material needed:** FlexConnect in depth (1.x); the wireless side of QoS and AVC (2.x); multicast over CAPWAP, mDNS gateway, Media Stream (3.x); all of CMX and Spaces (4.x, 5.x); aWIPS and rogue policies (5.5, 7.2); reports (7.1); the AP as 802.1X supplicant (8.2). Reusable: ISE chapters of SISE for domain 6, CoPP of ENCOR for 8.3.

## 3. Names and versions checked (step 5)

`TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/`; `PC/` = `https://www.cisco.com/c/en/us/products/collateral/`; `CG/` = `TD/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `CA/` = `TD/cloud-systems-management/network-automation-and-management/`; `SP/` = `TD/wireless/spaces/`; `MW/` = `https://documentation.meraki.com/Wireless/Design_and_Configure/`. The exam names no release. Controllers, access points and Meraki are detailed in **R-cisco-28 §3.1–3.2**; only what changes a WLSI topic is repeated here.

### 3.1 Controllers and access points

| Name | Status today | Page |
|---|---|---|
| **Catalyst 9800, IOS XE** | Recommended: 17.18.5 with APSP2. 26.1.x and 26.2.x exist, not the general recommendation. **Write for 17.18.x.** | `SD/catalyst-9800-series-wireless-controllers/214749-tac-recommended-ios-xe-builds-for-wirele.html` (December 18, 2026) [WF] |
| Configuration guides | 17.12.x to 17.18.x and 26.x, all updated September–October 2026 | https://www.cisco.com/c/en/us/support/wireless/catalyst-9800-series-wireless-controllers/products-installation-and-configuration-guides-list.html [WF] |
| **What 26.x drops** | 26.2: no Wave 2 access points, so **no Aironet 4800** (the Hyperlocation model). 26.x: no mobility with AireOS (IRCM), no Prime Infrastructure. | `TD/wireless/compatibility/matrix/compatibility-matrix.html` [WF] |
| ISE with the 9800 | Same matrix: ISE 3.1–3.4 for 17.18.4a to 17.18.6 and 26.1; **3.5 only from 26.2** | same [WF] |
| Access points | Wi-Fi 7: CW917x. Wi-Fi 6E: CW916x, C9136. Wi-Fi 6 indoor (C9105, 9115, 9120, 9130): end of sale 2026-12-31 | same [WF]; R-cisco-28 §3.2 |

### 3.2 Features of the topics on IOS XE 17.18

| Topic | Fact | Page |
|---|---|---|
| **1.1–1.3 FlexConnect** | One chapter, "Access Points Modes", holds switching modes, connected and standalone modes, split tunneling, VLAN-based central switching, ACLs and OfficeExtend. **There is no chapter called FlexConnect.** | `CG/m-sniffer-cg.html` [WF] |
| 1.2.a groups and roaming | The FlexConnect group is now the **site tag**. 100 APs per site; **300 APs and 3000 802.1X clients in high scale mode** (PMK propagation, off by default). "Fast roaming is not supported with the default site tag." | same [WF]; `TD/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html` (**`FXG`**, December 4, 2024) [WF] |
| 1.2.c VLAN-based central switching | If the VLAN exists on the AP, it wins and traffic is switched locally. Not supported with MAC filtering or with CWA enabled in the flex profile. | `CG/m-sniffer-cg.html` [WF] |
| **1.2.d Smart AP image upgrade** | Old name. The 9800 guide says **"Efficient Image Upgrade"**; `FXG` uses both. One AP per model downloads from the controller, then serves the others of the site. | `CG/m_eff_image_upgrade_ewlc.html` [TOC]; `FXG` [WF] |
| 1.3 OfficeExtend | DTLS data encryption on, rogue detection off by default | `CG/m-sniffer-cg.html` [WF] |
| **2.1 wired to wireless mapping** | The 9800 trusts **DSCP**, not the 802.11 user priority. Default map by blocks of eight (0–7 → UP 0 … 56–63 → UP 7) with exceptions (46 → UP 6, 48 → UP 7). **It is not the RFC 8325 table** (AF21: UP 3 in the RFC). Read the table on the page before any mapping question. | `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html` [WF]; https://www.rfc-editor.org/rfc/rfc8325.txt |
| 2.1 metal profiles | Platinum, Gold, Silver (default), Bronze. "The main purpose of the Metal QoS profile is to limit the maximum DSCP allowed on the network." Not pushed to APs in FlexConnect local switching: use custom policies there. | same; `TD/wireless/controller/9800/technical-reference/c9800-best-practices.html` (**`BP`**, September 4, 2026) [WF] |
| 2.x Auto QoS | Current: chapter "Wireless Auto-QoS" | `CG/m_wireless_autoqos_cg_vewlc.html` [TOC] |
| 2.3 AVC | Enabled in the policy profile. "AVC inspection may have a performance impact of up to 30%". One AVC profile per AP in FlexConnect. | `BP` [WF] |
| **3.1–3.3 multicast** | Multicast over unicast only on the smallest 9800-CL template; elsewhere multicast over multicast (CAPWAP group). In FlexConnect local switching the controller does not process multicast; IGMP snooping happens on the AP. | `CG/m-vewlc-multicast-cg.html` [WF] |
| **3.4 mDNS** | Gateway off by default, both globally and per WLAN; a WLAN **bridges** by default. Service policy = one IN list and one OUT list. Location filter by default: LSS. | `CG/m_mdns_gateway.html` [WF] |
| 3.4, campus-wide | Wide Area Bonjour with Catalyst Center and Catalyst 9000 switches (the chapter keeps the name "Cisco DNA Service for Bonjour") | same [WF] |
| **3.5 Multicast Direct** | Called **Media Stream** on the 9800 (VideoStream on AireOS): multicast turned into unicast over the air, with acknowledgements. Command `wireless media-stream multicast-direct`. Disable the 802.11 band first. | `CG/m_ewlc_videostream.html` [WF] |
| **5.5 aWIPS** | Integrated in Catalyst Center (profiles, thresholds, forensic capture). Off by default on the controller. Alarms only. Not on Cisco IOS access points. | `CG/m_awips.html` [WF] |
| 5.5, licences | Rogue Management: Essentials. aWIPS: Advantage. The package is not installed by default. | `CA/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.html` (**`RQ`**) [WS] |
| **8.2 AP authentication** | The AP is an 802.1X supplicant of the switch: EAP-FAST (user and password), EAP-PEAP or EAP-TLS (both need an LSC certificate), set in the AP join profile. In FlexConnect local switching the switch port needs `authentication host-mode multi-host`. | `SD/catalyst-9800-series-wireless-controllers/217848-configure-802-1x-supplicant-for-access-p.html` (September 19, 2024) [WF] |
| **8.3 control plane ACLs** | **No 9800 chapter has this name, and "CPU ACL" is the AireOS term.** Closest text: an ACL on a physical interface "also restricts traffic on the controller management plane, along with SVI interface application". IOS XE also has control plane policing (CoPP). | `CG/m_dns_based_acls.html` [WF]; CoPP: `TD/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html` (used by ENCOR, not reopened) |

### 3.3 Management, location and identity products

| Name | Status today | Page |
|---|---|---|
| **Cisco Spaces** (formerly DNA Spaces) | Current. Apps renamed: "Right Now is now called Live Occupancy, and Behavior Metrics is renamed Visitor Trends." Location Analytics, Detect and Locate and Captive Portals keep their names. | `SP/config-guide/ciscospaces-configuration-guide/m-cisco-spaces_apps.html` (June 4, 2026) [WF] |
| **Cisco Spaces Connector** | **Connector 3**, release 3.3 (July 2026). Connector 2.x: last support 2024-10-31 [WS]. 9800 supported from 17.6.8. | `SP/connector/releasenotes/b-cisco-connector-rn/m-conn-release-3x.html` (July 22, 2026) [WF] |
| **Connector high availability** (5.4) | **VIP-paired:** VRRP, same VLAN, one virtual address, not in AWS or Azure. **Active-active:** two tokens, two addresses, services provisioned again after a failover, no failover for Hyperlocation. IoT services need VIP-paired. | `SP/connector/config/b_connector_30/m-vip-paired.html` (August 3, 2026) [WF] |
| **CMX** | **Not retired.** Release 11.1.1 (guide updated August 14, 2026), needs 9800 IOS XE 17.15.2 or later. Services: Detect & Locate, Analytics, Manage, System. High availability kept. | `TD/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/cmx_getting_started11-1-1.html` [WF] |
| CMX 3375 appliance and CMX 10.6.3 | End of sale 2023-11-29; software support ended 2025-11-30; hardware until 2028-11-30. The appliance can run CMX 11.x. | `PC/wireless/mobility-services-engine/cmx-3375-eol.html` [WF] |
| **CMX Connect and Presence Analytics** | **Retired:** end of sale 2018-07-28, last support 2021-07-31, replaced by CMX Engage (today in Cisco Spaces, my reading). So 5.1.c, 5.1.d and 5.2 are **Cisco Spaces** subjects. | `PC/wireless/mobility-services-engine/eos-eol-notice-c51-740798.html` [WF] |
| MSE | 3365 appliance: last support 2024-05-31. MSE aWIPS: 2023-10-31. | `PC/wireless/mobility-services-engine/eos-eol-notice-c51-741601.html`, `mobility-services-engine-awips-eol.pdf` (same folder) [WS] |
| Social sign-in (5.2) | Cisco Spaces supports Facebook, Twitter (the page's word) and LinkedIn. Meraki stopped Facebook login on 2023-06-12 [WS]. | `SP/config-guide/ciscospaces-configuration-guide/m_captive-portals.html` (August 7, 2025) [WF] |
| **Hyperlocation, FastLocate** | Still documented (17.18, 26.x, Spaces). Hyperlocation needs 3600, 3700 or 4800 access points [WS]; the last one, the 4800, is dropped by IOS XE 26.2. Teach RSSI accuracy first (about 10 m [WS]), FastLocate next. | `CG/m_vewlc_hyperlocation_cg.html`, `CG/m_fastlocate.html` [TOC]; `SP/detect-and-locate/b-cisco-cle/m_fastlocate.html`, `m_hyperlocation.html` [WS] |
| **Catalyst Center** | 3.3.2 (2026-10-27); guides 3.3.x. The learning matrix still points to 2.3.7. | https://www.cisco.com/c/en/us/support/cloud-systems-management/dna-center/products-user-guide-list.html [WF]; release: R-cisco-28 |
| **Reports** (7.1) | Chapter of the *Platform* user guide. Wireless reports: access point, client, rogue and aWIPS, network devices. | `CA/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x.html` [WF] |
| **ISE** | 3.5, 3.4 and 3.3 available; 3.1 and 3.2 no longer sold, support until 2027-11-30 | https://www.cisco.com/c/en/us/support/security/identity-services-engine/series.html [WF] |
| **AireOS** controllers | "As of May 1, 2023, AireOS is End of Software Maintenance." Security fixes until 2025-01-30. **Last support 2027-01-31.** | `SD/wireless-lan-controller-software/200046-tac-recommended-aireos.html` [WF] |
| **Prime Infrastructure** | End of sale 2023-09-29, last support 2028-09-30, moved to Catalyst Center. No longer in the topics. | `PC/cloud-systems-management/prime-infrastructure/prime-infrast-gen-appliance-lic-eol.html` [WF] |
| Meraki wireless | Current; not named in the topics. Useful for "different architectures": QoS and Fast Lane, Bonjour forwarding, CWA with ISE. | `MW/Architecture_and_Best_Practices/Wireless_QoS_and_Fast_Lane`; `MW/Configuration_Guides/Client_Addressing_and_Bridging/Bonjour_Forwarding`; `MW/Configuration_Guides/Encryption_and_Authentication/CWA_-_Central_Web_Authentication_with_Cisco_ISE` |

### 3.4 Standards

| Name | Status today | Page |
|---|---|---|
| IEEE 802.11 | Active edition 802.11-2024 (published 2025-04-28); 802.11be-2024 is an active amendment. 802.11e was merged into the base standard long ago (own knowledge, no page checked). | https://standards.ieee.org/ieee/802.11/10548/; https://standards.ieee.org/ieee/802.11be/7516/ |
| WMM | Wi-Fi Alliance: voice, video, best effort, background; also WMM-Power Save, WMM-Admission Control and the newer Wi-Fi QoS Management | https://www.wi-fi.org/network-management |
| **DSCP to user priority** | RFC 8325, standards track; updated by RFC 8622 and **RFC 9956 (May 2026)**. EF → UP 6 (voice), AF4x → UP 4 (video), CS1 → UP 1 (background). | https://www.rfc-editor.org/info/rfc8325/ |
| mDNS, DNS-SD | RFC 6762 in force; RFC 6763 updated by RFC 8553 | https://www.rfc-editor.org/info/rfc6762/; https://www.rfc-editor.org/info/rfc6763/ |
| **IGMPv3** | **RFC 3376 is obsolete, use RFC 9776** (March 2025). IGMP snooping: RFC 4541 (informational). | https://www.rfc-editor.org/info/rfc9776/; https://www.rfc-editor.org/info/rfc4541/ |
| CAPWAP | RFC 5415, in force | https://www.rfc-editor.org/info/rfc5415/ |
| IEEE 802.1X | 802.1X-2020, active | https://standards.ieee.org/ieee/802.1X/7345/ |
| EAP types | EAP RFC 3748; EAP-TLS RFC 5216, updated by RFC 9190; EAP-FAST RFC 4851 (informational); **TEAP: RFC 7170 is obsolete, use RFC 9930** (February 2026) | https://www.rfc-editor.org/info/rfc5216/; https://www.rfc-editor.org/info/rfc4851/; https://www.rfc-editor.org/info/rfc9930/ |
| RADIUS, change of authorization | RFC 2865; RFC 5176 (informational) | https://www.rfc-editor.org/info/rfc2865/; https://www.rfc-editor.org/info/rfc5176/ |
| TACACS+ | RFC 8907 (informational), updated by **RFC 9887** (over TLS 1.3, December 2025) | https://www.rfc-editor.org/info/rfc8907/ |
| WPA3, OWE | "WPA3 is mandatory for Wi-Fi CERTIFIED devices". Enhanced Open is the programme, OWE the protocol: RFC 8110, updated by RFC 9672, which transfers it to IEEE 802.11. | https://www.wi-fi.org/security; https://www.rfc-editor.org/info/rfc8110/ |

### 3.5 Coverage of each topic by a public Cisco guide

**Yes** = a guide or tech note treats it. **Partly** = treated in part, or old. No long page was read in full.

| Topic | Covered? | Page |
|---|---|---|
| 1.1 switching and operating modes | Yes | `CG/m-sniffer-cg.html` [WF]; `FXG` [WF] |
| 1.2.a groups and roaming | Yes | `FXG` (CCKM, OKC, PMK caching); `CG/m_dot11r.html` [TOC] |
| 1.2.b split tunneling, fault tolerance | Yes | split tunneling: `CG/m-sniffer-cg.html`; fault tolerance: `FXG` |
| 1.2.c VLAN-based central switching, Flex ACL | Yes | both pages; downloadable ACL: `CG/m_dACL.html` [TOC] |
| 1.2.d Smart AP image upgrade | Yes | `CG/m_eff_image_upgrade_ewlc.html` [TOC]; `FXG` |
| 1.3 OfficeExtend | Yes | `CG/m-sniffer-cg.html`; `SD/catalyst-9800-series-wireless-controllers/215967-9800-with-flexconnect-oeap-with-split-tu.html` [WS] |
| 2.1 QoS schemes, mapping | Yes | QoS chapter (§3.2) [WF]; `BP` |
| 2.2 QoS for clients | Yes | QoS chapter; `CG/m_wireless_autoqos_cg_vewlc.html` [TOC] |
| 2.3 AVC | Yes | `CG/m_avc_ewlc.html` [TOC]; `BP` |
| 3.1 multicast components | Yes | `CG/m-vewlc-multicast-cg.html` [WF] |
| 3.2 effects of multicast | Partly | same; https://www.cisco.com/c/en/us/products/collateral/wireless/unified-wireless-network-sg.html [LM] |
| 3.3 multicast on a WLAN | Yes | `CG/m-vewlc-multicast-cg.html` [WF] |
| 3.4 mDNS | Yes | `CG/m_mdns_gateway.html` [WF] |
| 3.5 Multicast Direct | Yes | `CG/m_ewlc_videostream.html` [WF]; FlexConnect: `FXG` |
| 4.1 CMX and Spaces deployment | Yes | CMX 11.1.1 guide (§3.3) [WF]; `SP/config-guide/ciscospaces-configuration-guide/m_wlc-config.html` [WS]; `CG/m_cmx_cloud.html`, `CG/m_ewlc_nmsp.html` [TOC] |
| 4.2.a, 4.2.e clients | Yes | `SP/detect-and-locate/b-cisco-cle/m_devicetracking.html` [WS] |
| 4.2.b RFID tags | Yes | same [WS]; `wireless rfid` (on by default, active tags only): `TD/wireless/controller/9800/17-6/config-guide/b_wl_17_6_cg/m_ewlc_nmsp.pdf` [WS] |
| 4.2.c interferers | Yes | `m_devicetracking.html` [WS]; `CG/m-clean-air.html` [TOC] |
| 4.2.d rogue APs | Yes | `m_devicetracking.html` [WS]; `CG/m_manage_rogue.html` [TOC] |
| 5.1.a detect and locate | Yes | same Spaces guide; CMX: `TD/wireless/mse/11-0-1/cmx-config/b_cg_cmx1101/the_cisco_cmx_detect_and_locate_service.html` [WS] |
| 5.1.b analytics | Yes | `SP/config-guide/ciscospaces-configuration-guide/m-location-analytics-app.html` [WS] |
| 5.1.c presence services | **Partly** | No current page uses "presence services". Old CMX: `TD/wireless/mse/10-5/cmx_config/b_cg_cmx105/the_cisco_cmx_connect_and_engage_service.html` [WS]; today's Spaces apps page (§3.3) [WF] |
| 5.1.d captive portals | Yes | `m_captive-portals.html` (§3.3) [WF]; `SD/dna-spaces/215423-dna-spaces-captive-portal-with-9800-cont.html` [WS] |
| 5.1.e connectors | Yes | `SP/connector/config/b_connector_30/m_ewlc_9800.html` [WS]; release notes (§3.3) [WF] |
| 5.2 custom portal, social sign-in | Yes | `m_captive-portals.html` [WF, first part only] |
| 5.3 location accuracy | Partly | `m_fastlocate.html`, `m_hyperlocation.html` (§3.3) [WS]; `CG/m_ap_location.html` [TOC]. The older deployment guides are AireOS. |
| 5.4 high availability of CMX and Connector | Yes for the Connector, partly for CMX | Connector page (§3.3) [WF]; `connectorctl ha` commands: `TD/wireless/cisco-dna-spaces/connector/connector3/b_connector_cli30/high-availability-commands.html` [WS]; CMX 11.1.1 guide |
| 5.5 wIPS with Catalyst Center | Yes | `CG/m_awips.html` [WF]; `RQ` [WS] |
| 6.1 client profiling | Yes | `CG/m_native_profile_ewlc.html` [TOC]; ISE: `TD/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_asset_visibility.html` (used by SISE) |
| 6.2.a CWA, self-registration | Yes | `CG/m_vewlc_central_web_authentication.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html` and `TD/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_guest.html` (used by SISE) |
| 6.2.b LWA | Yes | `CG/m_vewlc_sec_webauth_cg.html` [TOC]; `SD/catalyst-9800-l-wireless-controller/220405-configure-local-web-authentication-with.html` (used by SISE) |
| 6.2.c native supplicant provisioning | Yes | `SD/catalyst-9800-series-wireless-controllers/222841-configure-ise-byod-with-single-and-dual.html` (used by SISE); ISE 3.5 guide, `b_ISE_admin_byod.html` |
| 6.2.d certificates on the controller | Yes | `CG/m-pki-management.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/213917-generate-csr-for-third-party-certificate.html` [WS] |
| 6.3 client security, ISE | Yes | `SD/catalyst-9800-series-wireless-controllers/213919-configure-802-1x-authentication-on-catal.html` (used by SISE); `CG/m_wlan_security_9800.html`, `CG/m_wpa3.html` [TOC]; FlexConnect: `CG/m-sniffer-cg.html` |
| 6.4 identity-based networking | Yes | `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wlan-security/217043-configure-dynamic-vlan-assignment-with-c.html` (used by SISE); `CG/m_dACL.html` [TOC]; QoS by AAA: QoS chapter [WF] |
| 7.1 reports | Yes | Platform guide 3.3.x, chapter `b-dnac-platform-ug-3-3-x-chapter-0110.html` [TOC] |
| 7.2.a rogues on the WLC | Yes | `CG/m_manage_rogue.html`, `CG/m_classify_rogue_aps_ewlc.html` [TOC]; `SD/catalyst-9800-series-wireless-controllers/221688-identify-and-locate-a-rogue-ap-client-on.html` [LM] |
| 7.2.b rogues in Catalyst Center | Yes | `RQ` [WS] |
| 7.3.a interferers on the WLC | Yes | `CG/m-clean-air.html`, `CG/m_si_vewlc.html` [TOC]; `BP` [WF] |
| 7.3.b interferers in Catalyst Center | **Partly** | No page by that name. Spectrum analysis: `CG/m_spectrum_analysis.pdf` [WS]; Intelligent Capture: `CA/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01110.html` [TOC] |
| 7.4.a client problems, WLC | Yes | `SD/catalyst-9800-series-wireless-controllers/218395-troubleshoot-catalyst-9800-client-connec.html` [LM] |
| 7.4.b client problems, ISE | Yes | `SD/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html` [LM] |
| 7.4.c client problems, Catalyst Center | Yes | Assurance guide 3.3.x, chapter `b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111.html` [TOC] |
| 8.1 device access, RADIUS and TACACS+ | Yes | `SD/catalyst-9800-series-wireless-controllers/214490-configure-radius-and-tacacs-for-gui-and.html` [LM]; `BP` (SSH, HTTPS) |
| 8.2 AP authentication | Yes | 217848 (§3.2) [WF]; EAP-TLS with LSC: `SD/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html` [WS] |
| 8.3 control plane ACLs | **Partly** | See §3.2. The page named by the learning matrix, `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wlan-security/71978-acl-wlc.html`, is AireOS. |

### 3.6 Retired or renamed since the topics were written (September 2025)

- AireOS: last support 2027-01-31. CMX 10.6.3: software support ended 2025-11-30.
- Cisco Spaces apps: Right Now → Live Occupancy, Behavior Metrics → Visitor Trends.
- Older renames to use everywhere: DNA Center → Catalyst Center, DNA Spaces → Cisco Spaces, VideoStream → Media Stream, Smart AP image upgrade → efficient image upgrade, FlexConnect group → site tag with a flex profile.
- Later than the topics: IOS XE 26.x, Catalyst Center 3.3, Connector 3.3, CMX 11.1.1, RFC 9930, RFC 9956.
- **No product named in the topics is retired.** CMX is alive, but its Connect and Presence functions are not.

## 4. Documentation hosts (step 6)

"Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that URL; the file was read, not edited. All URLs answered on 2026-12-23.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | 9800, Spaces, CMX, ISE, Catalyst Center guides (all) | `CG/m-sniffer-cg.html` and other pages of §3 | yes |
| `documentation.meraki.com` | second architecture (2.1, 3.4, 6.2, 6.3) | `MW/Architecture_and_Best_Practices/Wireless_QoS_and_Fast_Lane` | yes |
| `developer.cisco.com` | Catalyst Center API, only if needed | https://developer.cisco.com/docs/catalyst-center/ (content needs JavaScript) | yes |
| `www.rfc-editor.org`, `datatracker.ietf.org` | DSCP mapping, mDNS, IGMP, CAPWAP, EAP, RADIUS, TACACS+ | https://www.rfc-editor.org/info/rfc8325/ | yes |
| `standards.ieee.org`, `www.ieee802.org` | 802.11, 802.1X | https://standards.ieee.org/ieee/802.11/10548/ | yes |
| `www.wi-fi.org` | WMM, WPA3, Enhanced Open | https://www.wi-fi.org/network-management | yes |
| `spaces.cisco.com` | Spaces setup guides (4.1, 5.1, 5.2) | https://spaces.cisco.com/setupguide/app-captive-portals/ | **no** |
| `1.ieee802.org` | 802.1X project page (accepted for `/dcb/` only) | https://1.ieee802.org/security/802-1x/ | **no**, not needed |
| `developers.facebook.com` | social app settings (5.2) | https://developers.facebook.com/docs/facebook-login/ | **no**, not needed |
| `www.ciscolive.com`, `u.cisco.com` | sessions and course named by the learning matrix | https://www.ciscolive.com/c/dam/r/ciscolive/emea/docs/2025/pdf/BRKENS-2500.pdf | **no**, not needed |

**Suggested addition:** `spaces.cisco.com` limited to `/setupguide/` (R-cisco-28 suggests it too). Without it every topic can still be sourced, because the Spaces configuration guide is on `www.cisco.com`.

## Chapter to complete / correct

None: no WLSI course exists yet.

## Remaining doubts

- The number of questions and the passing score are not published.
- Duration and price: the exam page contradicts three other Cisco sources (§1). Check it again before publishing the certification page.
- Japanese: offered according to the LN and exam pages, not on the exam list or the certification page. No effect on Certidrill.
- **8.3:** Cisco does not say what "Control Plane ACLs" means on the 9800. Teach ACLs on the management path and CoPP as principles, and do not ask for a 9800-specific CoPP command before finding a Cisco page.
- **5.1.c "Presence services":** the function it named was retired in 2021. Do not write a question on a CMX Presence screen.
- **2.1:** the custom QoS map text of the 17.18 guide contradicts itself on the default. Take the default mapping from the table on the page only.
- FlexConnect scale: 100 or 300 APs depends on the mode and the release. Always state the mode.
- 7.3.b: the Catalyst Center view of interferers was not located in the 3.3.x guides.
- ISE 3.5 with IOS XE 17.18: the compatibility matrix lists ISE up to 3.4 for that train. Name no pair of releases in a question.
- CMX licences and tiers of Cisco Spaces (See, Extend, Act or the newer names) vary from page to page: avoid them.
- Pages marked [WS], [LM] or [TOC] must be opened before they are cited.
- The date of a 2027 revision is an inference.
