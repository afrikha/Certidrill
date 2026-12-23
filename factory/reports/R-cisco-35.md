# R-cisco-35 — Official facts and exam topics for 300-110 WLSD (CCNP Wireless concentration exam)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN) pages only render with JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl` or WebFetch. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence. "(part)" = the page was too long and only a part was read.
- **[TOC]** = chapter seen in the table of contents of a guide I opened; the chapter itself was not opened.
- **[LM]** = page named for this topic by Cisco's learning matrix, not opened.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)**, **(C-xxx-N)** = fact taken from that report, not reread.

**Access notes**
- **Rule slip, once:** one `www.cisco.com` WebFetch (first part of the 9800 best practices guide) was not alone in its message: a WebFetch of `www.hamina.com` went with it. Every other one was alone.
- **User-Agent:** `blogs.cisco.com` was read once with `curl` and a browser User-Agent string. It had not refused anything; it should have been a plain client. Not repeated.
- **Refusals, not retried:** `support.ekahau.com` and `support.oscium.com` answer 403 (robot check); `support.metageek.com` redirects to the second one. `digital-strategy.ec.europa.eu` answered 429. `help.ekahau.com` and `help.hamina.com` gave no answer.
- Guessed PDF names (v1.2-2, v1.3, v2.0) return 403 on `learningcontent.cisco.com`, as non-existent files do there.
- **Instructions addressed to an AI, seen and ignored:** the pages of `docs.hamina.com` and its `llms.txt` carry an "Agent Instructions" block that asks agents to use their question interface. Not followed.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-110 WLSD v1.2 | `factory/sources/cisco/300-110-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-110-WLSD-v1.2-1.pdf |

PDF created 2026-03-19, 2 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." The LN page has the same topics, sub-topics and weights. An older file, `300-110-WLSD-v1.2.pdf` (created 2025-08-06), still answers: apart from spacing, only the course name differs ("Designing Cisco Wireless Networks" there, "Designing Cisco Enterprise Wireless Networks" in the current file).

## Certidrill code: `wlsd`

- Title, code, acronym and version confirmed: "Designing Cisco Wireless Networks v1.2 (300-110)", WLSD.
- `wlsd` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one current version: v1.2, live since 2026-03-19. No new version, renaming or retirement is announced.** A candidate sits v1.2 on 2026-12-23, and still v1.2 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Wireless tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=76c52 | "300-110 WLSD v1.2 / Introduced March 19, 2026 / Exam Topics / WLSD v1.2 Learning Matrix". No release notes, no later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/wlsd-exam-topics | "Designing Cisco Wireless Networks (300-110 WLSD) v1.2 official exam topics" |
| LN announcement ("Updated March 19, 2026"): https://learningnetwork.cisco.com/s/new-wireless-certifications | "Designing Cisco Enterprise Wireless Networks v1.1 (ENWLSD 300-425)" is replaced by "Designing Cisco Wireless Networks v1.2 (WLSD 300-110)"; last date of the old exam March 18, 2026 |
| Learning blog: https://blogs.cisco.com/learning/a-dedicated-wireless-certification-track-is-on-the-horizon | "Designing Cisco Wireless Networks (300-110 WLSD) v1.2"; "The first date to test for the new wireless exams is March 19, 2026." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/wlsd.html | No version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/wireless/ccnp-wireless/index.html | No notice of a new version or retirement [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-110 WLSD", "Designing Cisco Wireless Networks", "English" [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | "300-425 ENWLSD / March 18, 2026 / CCNP Wireless / 300-110 WLSD" [WF]. 300-110 is there only as the replacement. |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | No WLSD book. Only "CCNP Enterprise Wireless Design and Implementation ENWLSD 300-425 and ENWLSI 300-430 Official Cert Guide, Second Edition". |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "Data Center, Wireless, & Collaboration": "Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". It is "an example of a typical yearly cycle".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." With nothing published today, a minor change before about 2027-03-23, or a major one before about 2027-06-23, would break it. Q3 2027 is the likely earliest slot. Inference, not a Cisco statement: read the Wireless tab again before publishing.

## 1. Facts (v1.2)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing Cisco Wireless Networks v1.2 (300-110 WLSD) | PDF title |
| Description | "This exam certifies a candidate's knowledge of wireless network design including site surveys, wired and wireless infrastructure, mobility and WLAN high availability. The course, Designing Cisco Enterprise Wireless Networks, helps candidates prepare for this exam." | PDF (line breaks removed) |
| **Duration** | **90 minutes** (settled, see below) | PDF "90-minute exam"; LN "Duration: 90 minutes."; certification page 90 minutes [WF]. Exam page: "120-minute exam" [WF] |
| **Price** | **US$300** or Cisco Learning Credits (settled, see below) | LN "Price: $300 USD, or redeemable with Cisco Learning Credits."; certification page US$300 [WF]. Exam page: "$US400" [WF] |
| Languages | **English and Japanese** (LN page, exam page); English only on the exam list and the certification page. **Not offered in French.** | LN "Languages: English, Japanese." |
| Question formats | Performance-based, multiple choice, drag-and-drop | LN "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail, within 48 hours | LN "Pass/fail results are typically available online within 48 hours." |
| First / last test date | 2026-03-19 / not announced | §0 |
| What it earns | Cisco Certified Specialist - Wireless Design; concentration exam of CCNP Wireless (with the core exam 350-101 WLCOR) | LN "Passing this exam earns you the Cisco Certified Specialist - Wireless Design certification and fulfills the concentration exam requirement for the CCNP Wireless certification." |
| Older credits | 300-425 **and** 300-430 passed in the past 3 years, plus WLCOR, give CCNP Wireless | LN announcement: "Candidates that have passed 300-425 ENWLSD and 300-430 ENWLSI exams within the past 3 years, can choose to take the new 350-101 WLCOR exam to achieve CCNP Wireless certification" |
| Prerequisites | None | certification page [WF] |
| Validity / recertification | 3 years; counts | certification page [WF]; LN "This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-10, R-cisco-21, not reopened) |

**Duration and price settled.** Checked again today: the exam page still says 120 minutes and US$400, alone against the PDF, the LN page and the certification page. Those are the values of the core exam WLCOR; R-cisco-29 found the same error on the WLSI page. It looks like a copy (my reading). Use 90 minutes and US$300.

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Wireless Site Survey | 25% | 1.1–1.7 (7) | 1.1.a–e (5) |
| 2.0 Wired and Wireless Infrastructure | 30% | 2.1–2.6 (6) | 2.3.a–c, 2.4.a–c, 2.6.a–c (9) |
| 3.0 Mobility | 25% | 3.1–3.4 (4) | — |
| 4.0 WLAN High Availability | 20% | 4.1–4.2 (2) | 4.1.a–c, 4.2.a–c (6) |
| **Total** | **100%** | **19** | **20** |

**Notes on the text**
- **A design exam.** Verbs: "Design" (6 of 19), "Perform" (4), "Determine" (2), "Describe" (2), then "Collect", "Utilize", "Apply", "Optimize", "Validate". Stems should give a site, its constraints and requirements, and ask for a choice; commands are secondary.
- **Mobility weighs 25% for four topics without sub-topics:** the highest weight per topic. The bank must go deep there.
- 3.4 "Describe Site Tags" is about scale and roaming domains (§3.2), not only the definition of a tag.
- **Not named in the topics:** Meraki, SD-Access, FlexConnect, WPA3, 6 GHz, AFC, Wi-Fi 7, Prime Infrastructure, AirMagnet. 6 GHz still belongs in 1.x and 2.x, since current access points have it.
- **Learning matrix** (one reference per topic): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Wireless_Learning_Matrix.xlsx, sheet "WLSD 300-110", saved by Cisco on 2026-03-16. **Weak for this exam:** almost every topic points to the Campus LAN and WLAN Design Guide of May 4, 2020, whose text (nearly all read) has no site survey, attenuation, RSSI or overlap value; 2.3.c RxSOP has no reference; the 2.6 row repeats the title of 2.4; 4.2.c points to a discontinued option (§3.7). Use the pages of §3.
- **Training course:** ENWLSD, https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/enwlsd.html (40 CE credits) [WF]. 15 sections, from design methodology to survey processes and validation. Labs name Ekahau only: predictive survey, survey report, data design, voice and data in a hospital, voice added to a data design, warehouse with directional antennas, live survey review, post-installation survey, Layer 1 data. **Good scenario ideas for the questions.**

## 2. Differences and shared topics (step 4)

No newer version exists. For context, **300-425 ENWLSD v1.1 → 300-110 WLSD v1.2** (my comparison with https://learningcontent.cisco.com/documents/marketing/exam-topics/300-425-ENWLSD-v1.1.pdf, created 2023-01-18, not saved since the exam is retired). Domains and weights are identical.

- **Added:** 3.4 "Describe Site Tags".
- **Tools (1.7):** "Ekahau, AirMagnet, PI, Chanalyzer, Spectrum Analyzer" → "Ekahau, Hamina, Chanalyzer, Spectrum Analyzer". AirMagnet and Prime Infrastructure are out, Hamina is in.
- **Reworded or widened:** 1.1.c adds "(including antenna type)"; 2.3.a adds "(Including Cisco Catalyst Center AI-Enhanced RRM)"; 2.3.b "RF profiles" → "RF/Radio profiles"; 2.4.c adds "(including Cisco Spaces)"; 4.1.c "Anchor controller priority and redundancy" → "Controller priority and redundancy (including Anchor)".
- **Consequence:** third-party material on ENWLSD v1.1 is still largely valid, except for its tools, EWC and older AireOS values.

**Shared topics.** No line is word for word the same as another exam. Same subject seen from another angle (my reading):

| WLSD v1.2 | WLCOR v1.0 | WLSI v1.2 | ENSLD v1.1 |
|---|---|---|---|
| 1.1 requirements, 1.1.e security | 5.1, 5.2 | 6.3 client security | 4.1, 4.2 (QoS part of 1.1.b) |
| 1.2 attenuation, antennas | **1.1, 1.2, 1.4** | — | — |
| 1.3–1.7 surveys and tools | — | 7.3 interferers | — |
| 2.1 power, cabling, switch ports | 3.2 physical connections | — | **2.2.d PoE** |
| 2.2 licensing | — | — | — |
| 2.3 RRM, RF profiles, RxSOP | **2.2.c, 7.6** (RRM, AI-Enhanced RRM) | — | — |
| 2.4.b voice and video | — | 2.1–2.2 QoS | 4.1, 4.2 |
| 2.4.c location | 4.5, 6.4 (Spaces) | **4.x, 5.x** | — |
| 2.5 high density | — | — | — |
| 2.6 mesh, WGB | 3.1.b mesh | — | — |
| 3.1–3.3 mobility | **5.4 roaming, 5.5 guest anchor** | 1.2.a groups and roaming | 2.4, 2.5 (SD-Access wireless) |
| 3.4 site tags | 4.x configuration model | **1.2.a** (site tag = FlexConnect group) | — |
| 4.1 SSO, LAG, N+1 | 6.1 | 5.4 (of the location services only) | 2.1 campus high availability |
| 4.2 AP priority, fallback, EWC | 4.2 AP join | — | — |

**New material needed:** surveys and tools (1.3–1.7), licensing (2.2), RX-SOP and RF profiles as design choices (2.3), high density (2.5), mesh and WGB (2.6), mobility as a design (3.x), the whole of domain 4 in depth. Reusable: RF and antenna chapters of WLCOR (14, 15, 21, 22), location chapters of WLSI.

## 3. Names and versions checked (step 5)

`TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/`; `PC/` = `https://www.cisco.com/c/en/us/products/collateral/`; `CG/` = `TD/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `CA/` = `TD/cloud-systems-management/network-automation-and-management/`; `MW/` = `https://documentation.meraki.com/Wireless/`.

Most used pages:
- **`BP`** = `TD/wireless/controller/9800/technical-reference/c9800-best-practices.html` (September 4, 2026) [WF, nearly all]
- **`HD`** = `SD/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html` (large public networks, March 3, 2026) [WF, part]
- **`RF`** = `TD/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html` (April 18, 2024) [WF]
- **`SURV`** = `SD/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html` (November 14, 2023) [WF]
- **`PH`** = https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf (Wireless Phone 9821, modified 2026-08-04)
- **`CVD`** = `TD/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html` (May 4, 2020) [WF, nearly all]
- **`N1`** = https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf

### 3.1 Controllers, access points, management

| Name | Status today | Page |
|---|---|---|
| **Catalyst 9800, IOS XE** | Recommended 17.18.5 with APSP2. **Write for 17.18.x.** | R-cisco-29 §3.1 |
| 9800 models | 9800-40 and 9800-80: end of sale 2025-12-31. 9800-L: end of sale 2027-06-30. Current: CW9800L, CW9800M, CW9800H1, CW9800H2, 9800-CL | R-cisco-28 |
| Access points | Wi-Fi 7: CW917x. Wi-Fi 6E: CW916x, C9136. Wi-Fi 6 indoor: end of sale 2026-12-31 (outdoor C9124 not included) | R-cisco-28 §3.2 |
| Catalyst Center | Current 3.3.2 (former DNA Center) | R-cisco-28 |
| Cisco Spaces | Current name (former DNA Spaces) | R-cisco-29 |

### 3.2 Features, by topic

| Topic | Fact | Page |
|---|---|---|
| **1.3 Layer 1 survey** | "Spectrum walkthrough" before the survey. On the 9800: CleanAir and the Spectrum Analysis chapter. | `SURV` [WF]; `CG/m-clean-air.html`, `CG/m_spectrum_analysis.html` [TOC] |
| **1.4–1.6 survey types** | Passive, active (on a BSSID or on an SSID) and predictive surveys, then a validation after installation. A predictive survey must be verified on site; a visit is "the bare minimum". | `SURV`, `HD` [WF] |
| **1.4 AP used for the survey** | **Site Survey mode** on Wi-Fi 6E and 7 APs, without a controller: `ap site-survey` on the AP, address 10.0.23.1, survey SSID on the three bands, back with `ap capwap`. The AP must have joined a 9800 once. On 17.9 and the 9136 the command is `ap-type site-survey` [WS]. | `TD/wireless/access_point/technical-reference/cw9176-dg.html` (December 13, 2024) [WF]; `TD/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_access_points_survey_mode.html` [WS] |
| **2.1 power** | See §3.3. | |
| **2.1 mounting** | CW9176I: ceiling bracket AIR-AP-BRACKET-1 by default; CW9176D1 (directional): AIR-AP-BRACKET-2, "primarily designed for wall mounting". Typical 10–15 ft from users; test above 18 ft. | `cw9176-dg.html` [WF] |
| **2.1 grounding** | Outdoor AP: ground the AP and antenna, lightning arrestor where a cable enters the building, drip loops, shielded Ethernet. | `RF` [WF]; `MW/Design_and_Configure/Architecture_and_Best_Practices/Outdoor_Access_Points:_Deployment,_Environmental,_and_Grounding_Guidance`; `TD/wireless/access_point/9124ax/install-guide/b-hig-9124ax/installation-overview.html` [WS] |
| **2.3.a RRM** | DCA interval 10 minutes by default, `BP` advises 4–6 hours; FRA interval at least equal to DCA; band select not with voice. | `BP` [WF]; `CG/m_rrm_c9800.html`, `CG/m_chd_ewlc.html` [TOC] |
| **2.3.a AI-Enhanced RRM** | 9800 only, IOS XE 17.7.1 and Catalyst Center 2.3.3.7 at least; Cisco AI Network Analytics enabled. Configured in an **AI RF profile**; computed every 30 minutes; busy hours with Low, Medium (default) or High sensitivity; insights; simulator. | `TD/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html` (R-cisco-28; details [WS]) |
| **2.3.b RF and radio profiles** | Two objects. The **RF profile** holds the RF settings of one band (data rates, TPC range, RX-SOP…); the RF tag "Binds the 6-GHz, 5-GHz and 2.4-GHz profiles to the AP." The **radio profile** (`wireless profile radio`) holds radio hardware settings: antenna count, beam selection, mesh backhaul; it is attached to a slot in the RF tag. | `BP` [WF]; radio profile: `TD/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_config_model.html`, `TD/wireless/controller/9800/17-12/config-guide/b_wl_17_12_cg/m_mesh_ewlc.html` [WS] |
| **2.3.c RX-SOP** | Weaker frames are not decoded, so a **higher threshold makes a smaller cell**. 5 GHz: high −76, medium −78, low −80 dBm. 2.4 GHz: high −79, medium −82, low −85 dBm. Also auto and custom. Per band or in the RF profile. Modes: Local, FlexConnect, Bridge, Flex+Bridge. | `CG/m_rx_sop_ewlc.html` [WF] |
| **2.5 high density** | 20 MHz channels ("_highly_ recommended for all high-density deployments"); lowest mandatory rate 24 Mbps (12 in low density); plan far below the maximum (200 clients per radio on Wi-Fi 6, 400 on 6E; example 75); directional antennas; coverage hole detection off; RX-SOP per RF profile. | `HD` [WF] |
| **2.5 stadium antennas** | C9104 has no RRM (static channel and power). Current stadium AP: CW9179F. | `HD` [WF] |
| **2.6.a mesh** | Bridge and Flex+Bridge; root AP (RAP) and mesh AP (MAP). Recommended children: 20 per RAP, 10 per MAP. Bridge group name up to 10 characters. Convergence: standard, fast, very fast, noise-tolerant fast. | `CG/m_mesh_ewlc.html` [WF, part] |
| **2.6.a capacity** | About 50% of the throughput lost at each hop, no more than one hop recommended (**Meraki guidance**) | `MW/Design_and_Configure/Deployment_Guides/Mesh_Deployment_Guide` |
| **2.6.b Ethernet bridging** | Off by default. Enable it on the RAP, the MAP and each parent between; turn VLAN transparent mode off to use VLAN tags. | `CG/m_mesh_ewlc.html` [WF, part] |
| **2.6.c WGB** | Up to 20 wired clients; the SSID needs Aironet IE; Universal WGB for a non-Cisco root, one wired client, not on Wi-Fi 6 APs. C9105/9115/9120 from 17.8.1, C9124/9130 from 17.10.1. Roaming: `configure wgb mobile period …`, scan channel list, 802.11r. | `CG/m_ewlc_wgb.html` [WF] |
| **3.1 mobility group** | "A mobility group can contain up to 24 members, while a mobility list can include up to 72 entries." Anchor = original controller; foreign = controller after a Layer 3 roam. Point of presence and point of attachment are defined there. Set the mobility MAC address by hand on an SSO pair. | `CG/m_vewlc_mobility.html` [WF] |
| **3.2 roaming** | Layer 2: the client entry moves. Layer 3: the client keeps its address, traffic goes through the anchor. Same mobility group for fast roaming (C-wlcor-7). "Seamless roaming is not supported across policy profiles with different anchor points." | same; `BP` [WF] |
| **3.3 tunnels** | Control UDP **16666**, DTLS always on by default. Data UDP **16667**, DTLS optional. DTLS 1.2. Check with `show wireless mobility summary`. The chapter names no `mping` command. | `CG/m_vewlc_mobility.html` [WF] |
| **3.4 site tags** | Custom tags, not the default one. **500 APs per tag recommended** in local mode; maximum 1600 (9800-80, H1, H2, larger CL) or 800 (9800-40, CW9800M). FlexConnect: 100, or 300 with PMK propagation. A tag is tied to one WNCD process: 8 on 9800-80, H1, H2; 5 on 9800-40, CW9800M; 1 on 9800-L. Automatic load balancing from 17.12. | `BP` [WF] |
| **4.1.a LAG** | "Link aggregation (LAG) mode is the preferred mode of operation". LACP and PAgP. | `BP` [WF]; `CG/m_lacp_pagp.html` [TOC] |
| **4.1.b SSO** | Same model or template, same software, same mode. Client SSO only for clients in RUN state. Redundancy port: 80 ms round trip, 60 Mbps, MTU 1500. Subsecond failover for a failed box, up to 8 s for a lost gateway. | `CG/m_vewlc_high_availability.html` [WF, part]; `N1` |
| **4.1.c N+1** | Works over Layer 3; model and release may differ; **nothing is synchronized**; 45–60 s. Keep the same WLANs, tags and mobility group. Can back up SSO pairs. | `N1` |
| **4.1.c anchor redundancy** | Three levels: primary, secondary, tertiary (default). Traffic goes to the highest level, "in round-robin fashion among controllers that share the same priority value". **On AireOS: "1=Highest priority and 3=Lowest priority(default)."** The 9800 text gives no numbers: see doubts. | `SD/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html` (June 22, 2026) [WF]; `TD/wireless/controller/9800/config-guide/ConfiguringIRCM/b-configuring-inter-release-controller-mobility-in-wireless-deployments-supporting-aireos-and-catalyst-9800-controllers/m-configuring-guest-anchor-for-guest-access-services-with-catalyst-9800-and-aireos-ircm-controllers.html` [WF] |
| **4.2.a AP priority** | 1 to 4, **4 is the highest**, 1 the default. Matters only when more APs join than the controller can hold. | `CG/m_set_ap_priority.html` [WF] |
| **4.2.b fallback** | Primary, secondary, tertiary saved on the AP; then backup primary and secondary. **Fallback applies to the primary only.** | `BP` [WF]; `N1` |
| **4.2.c EWC** | See §3.7. | |

### 3.3 Power, from Cisco's AP power note

`SD/catalyst-9100-access-points/215467-cisco-access-point-power-requirements-qu.html` (October 22, 2026) [WF]

| AP | Maximum draw | With 802.3at (30 W) | With 802.3af (15 W) |
|---|---|---|---|
| CW9171 | 30 W | full | 1 Gbps, 2.4 GHz 1x1 |
| CW9172I / CW9172H | 32 / 41 W | reduced / USB off | radios off |
| CW9174 | 37 W | 2.5 Gbps, USB off | 1 Gbps, 2.4 GHz 1x1 |
| CW9176 | 39 W | 2.4 GHz 2x2, 2.5 Gbps, USB off | radios off |
| CW9178, CW9179F | 47 W | radios reduced | radios off |
| CW9162 | 25.5 W | full | reduced |
| CW9164 / CW9166 | 30 / 30.5 W | USB off | radios off |
| C9136 | 47.3 W | radios reduced | radios off |
| C9130 | 30.5 W | full (from 17.10) | radios 1x1 |

- **"The Wi-Fi 7 APs only support standard-based PoE"**: they need 802.3bt for full operation, not Cisco's proprietary UPOE. The page calls 802.3bt "UPoE+". **Other pages blur it:** the CW9176 guide writes "802.3bt (PoE++/UPOE, Class 6)". In a question, write "802.3bt".
- Power above 802.3af needs CDP or LLDP on the port. Injectors give 1 Gbps at most, except CW-INJ-8 (up to 10 Gbps).
- PoE class of the CW9176: 5 in the data sheet, 6 in the deployment and Meraki guides [data sheet: WS]. Do not ask it.

### 3.4 Licensing (2.2)

| Fact | Page |
|---|---|
| **The controller needs no licence; each AP does.** | ordering guide `PC/wireless/catalyst-9800-series-wireless-controllers/nb-06-wrles-dna-sub-lic-og-cte-en.html` (October 26, 2026) [WF] |
| **Cisco Networking Subscription**: Cisco Wireless Essentials (LIC-CW-E) and Advantage (LIC-CW-A), the same for on-premises and cloud management. "Unified licenses are required for Wi-Fi 7 APs." Needs IOS XE 17.15.2 or later. | same [WF] |
| Former **DNA** licences (AIR-DNA-E, AIR-DNA-A; 3, 5, 7 years): Wi-Fi 6E and older APs, which can also take the unified ones. No end-of-sale date found. | same [WF] |
| With DNA licences, one Network and one DNA licence per AP; same level for all APs of a controller; a level change needs a reboot. A controller used only for N+1 failover needs none. | FAQ `PC/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html` (January 8, 2026) [WF] |
| **Smart Licensing Using Policy (SLUP)** is the model since 17.3.2a and 17.4.1: no registration before use; usage is reported. | `CG/m_slup.html`; same FAQ [WF] |
| N+1 is in the Essentials level | `N1` |

### 3.5 Regulatory facts

| Fact | Page |
|---|---|
| **US, 6 GHz.** Standard power (SP): 36 dBm EIRP, 23 dBm/MHz, only in U-NII-5 and U-NII-7, under AFC. Low power indoor (LPI): 30 dBm, 5 dBm/MHz, whole band. Very low power (VLP): 14 dBm, −5 dBm/MHz. Geofenced variable power: 24 dBm, 11 dBm/MHz. | https://www.law.cornell.edu/cfr/text/47/15.407 (47 CFR 15.407) |
| **EU, 5945–6425 MHz.** LPI 23 dBm EIRP, 10 dBm/MHz; VLP 14 dBm. No SP class there. | ECC Decision (20)01, https://docdb.cept.org/download/4576 (R-cisco-28, C-wlcor-2); a VLP emission limit was relaxed by Decision (EU) 2025/913, https://eur-lex.europa.eu/eli/dec_impl/2025/913/oj/eng [WS] |
| **AFC at Cisco.** IOS XE 17.12.3, Catalyst Center 2.3.7.x, MR 30.7. All Wi-Fi 6E and 7 APs. **Outdoor APs cannot use LPI: SP is required.** At least one AP with GNSS per switch, plus one spare. | `PC/networking/wireless/access-points/automated-frequency-coordination-faq.html` (November 20, 2026) [WF] |
| If the AFC grant is not renewed: an indoor AP falls back to low power, an outdoor AP turns its 6 GHz radio off | `MW/Design_and_Configure/Deployment_Guides/Automatic_Frequency_Coordination` |
| A survey rig on battery may not use SP: it "must not be used to represent final SP performance" | `MW/Design_and_Configure/Architecture_and_Best_Practices/GNSS_Validation_in_Site_Survey_Mode` |
| **DFS (US):** 5.25–5.35 and 5.47–5.725 GHz. Listen 60 s before use; leave within 10 s after a radar; stay off for at least 30 minutes. | 47 CFR 15.407(h) |

### 3.6 Values that sources give differently

"Current" = the newest Cisco page that gives a number. **A question must name the design (voice, data, location) and never oppose two values of the same row.**

| Value | Sources | Current |
|---|---|---|
| **Cell overlap, voice** | `PH`: "a 15% to 20% overlap with adjacent AP cells". `SURV`: about 20%. Voice over WLAN troubleshooting guide (March 17, 2015): 20% at 2.4 GHz, 15–20% at 5 GHz (`TD/wireless/technology/vowlan/troubleshooting/vowlan_troubleshoot/8_Site_Survey_RF_Design_Valid.html`) [WF]. `RF`: cells "slightly overlap", no figure. | **15–20%** (`PH`) |
| Cell overlap, data | No figure found on a Cisco page | none: do not ask |
| **RSSI, voice** | **−67 dBm**: `PH`, `SURV`, 2015 guide, Meraki. `RF`: "-66 dBm is a better number" for newer devices and Wi-Fi phones. | **−67 dBm** (`PH`) |
| RSSI, data | `BP`: 5 GHz survey with −67 dBm at the edge. Meraki: a −67 dBm voice design is "generally sufficient for normal data clients" (`MW/…/Conducting_Site_Surveys_with_MR_Access_Points`). No separate Cisco data value found. | −67 dBm (`BP`) |
| **RSSI, location** | Meraki: −67 dBm and SNR 25 to **three APs** everywhere (`MW/Design_and_Configure/Deployment_Guides/Location_Deployment_Guidelines`). 2014 MSE guide: −75 dBm (C-wlsi-5). Hyperlocation 8.8: −65 dBm [WS], retired. | −67 dBm, three APs (**Meraki only**) |
| **SNR** | Voice 25 dB: `PH`, `SURV`, 2015 guide, Meraki. Data 20 dB: Meraki only (`MW/…/Signal-to-Noise_Ratio_SNR_and_Wireless_Signal_Strength`). `BP`: 25 or better for a good link. `HD`: 30 as a target for large venues. | **25 dB** (voice) |
| **Retry rate** | Only the 2015 guide: "Retransmissions should be kept under 20 percent" (with loss under 1%, jitter under 100 ms) | 20%, old: name the source |
| **Channel utilization** | `PH`: below 40%. `SURV`: under 105 of 255 (about 41%). 2015 guide and Meraki voice guide: under 50%. `HD`: more than 10% without clients suggests RX-SOP tuning. | **below 40%** for voice (`PH`) |
| Noise floor | −92 dBm at most: `SURV` and 2015 guide | same |
| **Channel width** | `BP`: 40 MHz as a safe choice at 5 GHz, 20 MHz in high density. `HD`: 20 MHz. | depends on density: state it |
| **SSIDs** | `BP`: 1–3 per band, 1 in high density. `HD`: up to 4 per radio. | `BP` |
| **APs per site tag** | `CVD` (2020): 400. `BP` (2026): 500 recommended, 800 or 1600 maximum. | **500** (`BP`) |
| Clients per AP, high density | `HD`: example 75 per radio. Meraki: about 25 per radio. | no single value: give the figure in the stem |
| Wall losses | `RF`: brick 10, concrete 12, drywall 3 dB, "typical". Tools use their own tables. | `RF`; say "typical" |

### 3.7 Embedded Wireless Controller (4.2.c)

**The topic names a product that is no longer sold.**

| Form | Status | Page |
|---|---|---|
| **EWC on Catalyst access points** (C9105, 9115, 9117, 9120, 9124, 9130) | End of sale **2024-11-29**; last release IOS XE 17.15.x; end of software maintenance 2027-03-31; **last day of support 2029-11-30**. No direct replacement: convert to CAPWAP mode with a 9800-L or 9800-CL; Cisco suggests its cloud offers for new sites. Never offered on Wi-Fi 6E or 7 APs (not in the list). | `PC/wireless/embedded-wireless-controller-catalyst-access-points/wireless-ewc-access-point-eol.html` [WF] |
| Scale of that form | up to 100 APs and 2,000 clients (C9120, C9130); 50 and 1,000 (C9115, C9117). Layer 2 roaming only, no mobility group, no anchor. | `CVD` [WF] |
| **On Catalyst 9000 switches, SD-Access** | **Still supported**: "is not affected by this bulletin" | same end-of-life page [WF] |
| On Catalyst 9000 switches, without SD-Access | Ended: "17.3.x is the last supported release" | `PC/wireless/catalyst-9800-series-wireless-controllers/guide-c07-744299.html` (April 30, 2021) [WF]. This is the matrix's reference for 4.2.c. |

**Advice:** teach the principle (an active and a standby AP hold the controller; the network survives the loss of one AP) and say it is end of sale. Never present it as a choice for a new site.

### 3.8 Third-party tools (1.7)

| Tool | Today | Official site |
|---|---|---|
| **Ekahau** | Owned by **Accenture** since 2026-06-17, through the purchase of Ookla ("This acquisition closed on June 17, 2026", https://newsroom.accenture.com/news/2026/accenture-to-acquire-ookla-to-strengthen-network-intelligence-and-experience-with-data-and-ai-for-enterprises). Names: **Ekahau AI Pro** (design, former Ekahau Pro), Survey, Analyzer, Optimizer, **Sidekick 2** (measuring device). | https://www.ekahau.com/products/ answers. Support site: 403. |
| **Hamina** | Hamina Wireless (Finland). Names: Network Planner, Onsite (survey), Live. Works in the browser. | https://docs.hamina.com/hamina answers: surveys, AP-on-a-stick, walls, mesh and capacity planning |
| **Chanalyzer** | MetaGeek now belongs to **Oscium** (October 2024 [WS]); `www.metageek.com` redirects there. Still sold; needs a Wi-Spy adapter (current: **Wi-Spy Lucid**, 2.4, 5 and 6 GHz). | https://www.oscium.com/products/chanalyzer/ answers. Support site: 403. |
| **Spectrum analyzer** | A type of tool. Cisco side: CleanAir and Spectrum Analysis on the AP. Cisco Spectrum Expert is only in old notes. | `CG/m-clean-air.html` |
| Link with Cisco | Catalyst Center imports an Ekahau project (walls, planned APs). Maps: 2D heatmap at 3 ft above the floor, planned and operational. | `CA/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html` [WF, part] |

**Advice:** ask what a tool is for (predictive design, Layer 1 view, survey) and how to read a metric, never its menus, prices or owner.

### 3.9 Is each topic covered by a public Cisco guide?

| Topic | Covered? | Best page |
|---|---|---|
| 1.1 requirements | yes, spread | `BP`, `HD` |
| 1.1.a client density | yes | `HD` |
| 1.1.b real-time applications | yes | `PH` |
| 1.1.c AP and antenna type | yes | `RF`; `PC/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html` (C-wlcor-2); AP data sheets, such as `PC/wireless/catalyst-9100ax-access-points/wireless-9178-series-access-point-ds.html` [WS] |
| 1.1.d deployment type | partly: voice yes, location on Meraki, **no recent guide for video** | `PH`; Meraki location guide |
| 1.1.e security | yes | WLCOR chapters; `BP` |
| 1.2 attenuation | partly: three materials | `RF` |
| 1.3 Layer 1 survey | partly | `SURV`; `CG/m-clean-air.html` |
| 1.4, 1.5, 1.6 surveys | partly: principles, no method for predictive surveys | `SURV`; `cw9176-dg.html`; Hamina docs for the method |
| 1.7 tools | **not on Cisco pages** | §3.8 |
| 2.1 physical | yes | power note 215467; mounting `TD/wireless/access_point/mounting/guide/apmount.html` [WS]; AP installation guides |
| 2.2 licensing | yes | ordering guide, FAQ (§3.4) |
| 2.3.a RRM, AI-Enhanced RRM | yes | `CG/m_rrm_c9800.html` [TOC]; `ai-enhanced-rrm-dg.html` |
| 2.3.b RF and radio profiles | yes, no chapter of that name seen in the 17.18 contents | `BP`; `CG/m_config_model.html` [TOC] |
| 2.3.c RxSOP | yes | `CG/m_rx_sop_ewlc.html` |
| 2.4.a data | yes, spread | `BP` |
| 2.4.b voice and video | voice yes, video weak | `PH` |
| 2.4.c location, Spaces | yes | Meraki location guide; Catalyst Center maps (periphery, staggered, density); WLSI chapters |
| 2.5 high density | yes | `HD`; `MW/…/High_Density_Wi-Fi_Deployments` |
| 2.6.a, 2.6.b mesh, bridging | yes | `CG/m_mesh_ewlc.html` |
| 2.6.c WGB | yes | `CG/m_ewlc_wgb.html` |
| 3.1, 3.2, 3.3 mobility | yes | `CG/m_vewlc_mobility.html`; `BP` |
| 3.4 site tags | yes | `BP`; `CG/m-auto-wncd-lb.html` [TOC] |
| 4.1.a LAG | yes | `BP`; `CG/m_lacp_pagp.html` [TOC] |
| 4.1.b SSO | yes | `CG/m_vewlc_high_availability.html` |
| 4.1.c controller priority, anchor | yes | `N1`; note 226071 |
| 4.2.a, 4.2.b AP priority, fallback | yes | `CG/m_set_ap_priority.html`; `BP` |
| 4.2.c EWC | only old pages | §3.7 |

### 3.10 Retired or renamed

| Old name | Today |
|---|---|
| 300-425 ENWLSD | Last day 2026-03-18; replaced by 300-110 WLSD |
| AireOS controllers | Last support 2027-01-31 (R-cisco-28). Many design notes still show AireOS commands: keep the principle only. |
| EWC on access points | End of sale 2024-11-29 (§3.7) |
| Prime Infrastructure | End of sale 2023-09-29, support to 2028-09-30 (R-cisco-28); out of the topics |
| AirMagnet | Out of the topics; still named in old Cisco notes |
| Hyperlocation | Removed from ENWLSD at v1.1 |
| DNA Center, DNA Spaces, DNA licences | Catalyst Center, Cisco Spaces, Cisco Networking Subscription |
| FlexConnect group, AP group (AireOS) | Site tag, policy tag and RF tag |

## 4. Documentation hosts (step 6)

Checked with the function `isDocsUrl` of `lib/vendors.ts` (cisco entry).

| Host | Example that answers | Accepted? |
|---|---|---|
| www.cisco.com | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html | yes |
| documentation.meraki.com | https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Location_Deployment_Guidelines | yes |
| learningcontent.cisco.com | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-110-WLSD-v1.2-1.pdf | yes |
| www.law.cornell.edu (`/cfr/text/47/`) | https://www.law.cornell.edu/cfr/text/47/15.407 | yes |
| standards.ieee.org | https://standards.ieee.org/ieee/802.11/10548/ | yes |
| www.rfc-editor.org | https://www.rfc-editor.org/rfc/rfc5415 (CAPWAP) | yes |
| spaces.cisco.com (`/setupguide/`) | https://spaces.cisco.com/setupguide/ | yes |
| eur-lex.europa.eu | https://eur-lex.europa.eu/eli/dec_impl/2025/913/oj/eng (not opened today; gave a robot check in C-wlcor-2) | yes |
| **docs.hamina.com** | https://docs.hamina.com/hamina | **no** |
| **www.ekahau.com** | https://www.ekahau.com/products/ | **no** |
| **www.oscium.com** | https://www.oscium.com/products/chanalyzer/ | **no** |
| **docdb.cept.org** | https://docdb.cept.org/download/4576 | **no** |

**To decide before writing 1.7:** without the three tool hosts, chapters on 1.6 and 1.7 have no direct source. I suggest `docs.hamina.com`, `www.ekahau.com` and `www.oscium.com` (path `/products/`), for this subject only. The WLCOR chapter 21 already teaches the EU 6 GHz values from the CEPT decision; `docdb.cept.org` is optional.

## Chapter to complete / correct

None: no WLSD course exists yet. One existing doubt can be updated: C-wlcor-7 listed the anchor priority number as open. The AireOS part is settled ("1=Highest priority and 3=Lowest priority(default).", IRCM guest anchor page, §3.2 row 4.1.c); the 9800 part is not. The WLCOR sentence (`content/wlcor/course/chapters/56-guest-networking.en.md`, "The available anchor with the highest priority receives the guests; anchors with the same priority share them in turn.") uses no number and agrees with note 226071: nothing to change.

## Remaining doubts

- **Anchor priority numbers on the 9800:** the pages read give primary, secondary, tertiary (default) and an example `priority 3`, but do not say that 1 is the highest there. Ask with the three names, not the numbers.
- **Location values** come from Meraki or from old guides. I found no current RSSI value on a Catalyst or Cisco Spaces page. The Catalyst Center map guide confirms the placement rules only.
- **Retry rate, 20%:** a single source, from 2015.
- **Mobility keepalive:** the same 17.18 chapter gives 1–30 s in the CLI and 3–20 s in the GUI. Do not ask the range.
- **Radio profile:** read in search results of the 17.9 and 17.12 guides only. Open the 17.18 chapter before writing 2.3.b.
- **Not read to the end:** `HD`, the SSO chapter, the mesh chapter and the Catalyst Center maps chapter. A missing value may be there.
- **EU power values:** not reread today.
- **SSO and N+1 times** come from a white paper for 17.4. Say "under a second" and "about a minute", not exact figures.
- **Regulation, licence names, AP end-of-sale dates and tool owners** move quickly. Read them again before publishing.
