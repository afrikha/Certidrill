# R-cisco-24 — Official facts and exam topics for 300-445 ENNA (CCNP Enterprise concentration exam)

Research date: 2026-12-22. Pages were read on that date, except where a row says "copy of" another task. Text in quotation marks is verbatim.
Method: Learning Network (LN) pages only render with JavaScript: rendered with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, one per message, never `curl`, by this task. ThousandEyes, Meraki, Webex, Splunk, PagerDuty, OpenTelemetry, RFC and ITU pages were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Access notes**
- WebFetch returns a summary with quotes, not the raw page. Facts from `www.cisco.com` guides without quotation marks are paraphrases: a writer must reread the page before quoting. Two long pages were only partly read (Secure Client release notes: first 100,000 of about 220,000 characters).
- Reused copies: R-cisco-19 (2026-12-22: certification page, exam list, retired list, Cisco Press page), which that task had downloaded.
- "Search result" means the page itself was not opened.
- Refused, not worked around: `www.thousandeyes.com` (403), `www.cisa.gov` (403), `manrs.org` (403), `github.com/thousandeyes/…` (403), `docs.webex.com` (connection failed).
- `docs.thousandeyes.com` pages carry a note aimed at AI agents (use `llms.txt` and the `.md` versions). Ignored: the normal HTML pages were read.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-445 ENNA v1.0 | `factory/sources/cisco/300-445-v1.0.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-445-ENNA-v1.0-041524.pdf |

Verified: I downloaded the PDF again and the extracted text is **byte-identical** to the saved file, so it was not rewritten. Metadata: created and modified 2024-04-15, 2 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public." The expanded LN page shows the same domains, weights and topics.

## Certidrill code: `enna`

- Title to use: **Designing and Implementing Enterprise Network Assurance** (exam page, exam list and PDF agree).
- `enna` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one version exists: v1.0. No new version, renaming or retirement is announced.** A candidate sits v1.0 on 2026-12-22, and still v1.0 in early 2027.

| Source | Quote |
|---|---|
| LN exam-topics page: https://learningnetwork.cisco.com/s/enna-exam-topics | "Prepare for the Designing and Implementing Enterprise Network Assurance (300-445 ENNA) v1.0 exam with the official exam topics." |
| LN roadmaps, Enterprise tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps | "300-445 ENNA v1.0 / Exam Topics". No date, no release-notes link, no later entry. |
| Release notes: https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf | "300-445 Designing and Implementing Enterprise Network Assurance v1.0 / No changes were made." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/enna.html | "300-445 ENNA", "Designing and Implementing Enterprise Network Assurance". No version, date or retirement notice. |
| Exam list (R-cisco-19 copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Enterprise / 300-445 ENNA / Designing and Implementing Enterprise Network Assurance / English" |
| First date, Cisco blog: https://blogs.cisco.com/learning/embrace-the-multicloud-era-with-cisco-learning-and-certifications-atcisco-live-amsterdam | "Designing and Implementing Enterprise Network Assurance (300-445 ENNA) 1.0 will be available for testing on May 20, 2024" |
| Launch blog: https://blogs.cisco.com/learning/meet-enna-the-new-cisco-enterprise-network-assurance-enna-specialist-certification | "The new ENNA specialist certification exam is scheduled to launch at the end of May 2024." |
| Course overview PDF: https://www.cisco.com/c/dam/en_us/training-events/training/courses/enna.pdf | "This training prepares you for the 300-445 ENNA v1.0 exam." |
| Retired exams (https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html) and Cisco Press updates (https://www.ciscopress.com/promotions/new-cisco-certifications-142035), R-cisco-19 copies; LN https://learningnetwork.cisco.com/s/certification-exam-topics; front page of https://blogs.cisco.com/learning | No ENNA entry |

- **Last date of v1.0:** not announced.
- **Two PDFs with the same number:** `…/300-445-ENNA-v1.0.pdf` (created 2023-12-18) is still online. Only topic **1.5** differs: it says "ThousandEyes, vManage Cisco Catalyst Manager, Webex Control Hub, Meraki, …". Use the April 2024 file above.
- **Newer PDF:** the guessed names `300-445-ENNA-v1.1.pdf` and `-v2.0.pdf` return 403, as non-existent files do on that host. Searches limited to cisco.com and ciscopress.com found no new version.
- **Do not confuse:** the Cisco U. learning path is labelled "v1.1", updated February 2026 (search result). That is the course; it still names the v1.0 exam.
- **Notice period:** LN roadmaps FAQ: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The Enterprise cycle quoted in R-cisco-19 is "Q3: New blueprints published / Q4: Updated exam go live". Inference: no change before about Q4 2027.

## 1. Facts (v1.0)

Certification page (R-cisco-19 copy): https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html. Other links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing and Implementing Enterprise Network Assurance v1.0 (300-445 ENNA) | PDF title "Designing and Implementing Enterprise Network Assurance v1.0 (300-445)" |
| Description (PDF) | "Designing and Implementing Enterprise Network Assurance v1.0 (ENNA 300-445) is a 90-minute exam associated with the CCNP Enterprise Certification. This exam certifies a candidate’s knowledge of network assurance design and implementation, including platforms and architecture, data collection and implementation, data analysis, and insights and alerts." | PDF (line breaks removed) |
| Description (exam page) | "Designing and Implementing Enterprise Network Assurance (300-445 ENNA) is a 90-minute exam that assesses your knowledge of network assurance design and implementation, covering platforms and architecture, data collection and analysis, and more." | exam page |
| Duration | 90 minutes | certification page "Duration: 90 minutes"; LN "Duration: 90 minutes." |
| Languages | English only. **Not offered in French.** | certification page "Languages: English"; LN "Languages: English." |
| Price | US$300 or Cisco Learning Credits | certification page "Cost: $US300, or use Cisco Learning Credits"; LN "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | performance-based, multiple choice, drag-and-drop | LN "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." (The course PDF only says "The multiple-choice format".) |
| Results | pass/fail, within 48 hours | certification page "Grading is pass/fail and results are available online within 48 hours" |
| Questions / passing score | **not published** on the exam page, certification page, LN page or PDF | — |
| Topics | **23 topics x.y and 4 lettered sub-topics** (my count) | table below |
| First / last test date | 2024-05-20; last: not announced | §0 |
| What it earns | Cisco Certified Specialist – Enterprise Network Assurance; concentration exam of CCNP Enterprise (with the core exam 350-401 ENCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist – Enterprise Network Assurance certification, and can also be used to meet the concentration exam requirements for the Cisco Certified Networking Professional (CCNP) Enterprise certification. Passing this exam also can be used towards your recertification goals." |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN link "Schedule your exam"; https://home.pearsonvue.com/cisco (address taken from R-cisco-23, not opened) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Platforms and Architecture | 20% | 1.1–1.8 (8) | none (0) |
| 2.0 Data Collection Implementation | 25% | 2.1–2.6 (6) | 2.3.a–d (4) |
| 3.0 Data Analysis | 30% | 3.1–3.4 (4) | none (0) |
| 4.0 Insights and Alerts | 25% | 4.1–4.5 (5) | none (0) |
| **Total** | **100%** | **23** | **4** |

**Notes on the text** (keep the official wording, explain it in the course):
- 1.1 "synthetic user agent, scripting agent, and local collection agent" are not ThousandEyes product names. ThousandEyes has Cloud, Enterprise and Endpoint Agents. Give a correspondence and say it is ours, not Cisco's.
- 2.2 "Mac" and "Room OS": macOS and RoomOS. 2.3 "Meraki Insights": the product is **Meraki Insight**.
- 1.7 "ITSM" and "open telemetry" are the only names given: ServiceNow, PagerDuty, Splunk and AppDynamics do not appear in the PDF.
- 4.1 writes "internet insights" in lower case. Traffic Insights is not named, but "NetFlow" fits it.
- 2.6 lists digest authentication: see §3.2.

**Scope clues.** The launch blog says "ThousandEyes plays a crucial role in the exam. Candidates should demonstrate their ability to determine the right monitoring strategy, recognize appropriate monitoring techniques, and configure integrations for alerts, API, OTEL, and more." The course outline has modules on Catalyst Center Assurance, Splunk AppDynamics, Catalyst SD-WAN Assurance, ThousandEyes (most modules), Meraki Network Assurance and Meraki Insight.

## 2. Differences and shared topics (step 4)

No second version, so no differences other than topic 1.5 (§0). No topic of the four other exams has identical wording. Closest subjects:

| Exam | Its topics | ENNA topics |
|---|---|---|
| ENCOR v1.2 | 4.1 (debug, traceroute, ping, SNMP, syslog), 4.2 (Flexible NetFlow), 4.4 (IP SLA), 4.5 (Catalyst Center) | 1.3, 1.5, 3.1, 4.1 |
| ENCOR v1.2 | 1.2 (SD-WAN), 1.4 (QoS), 3.2.c (eBGP), 5.3 (REST API security), 6.4–6.5 (APIs) | 1.5, 1.7, 3.4, 4.5 |
| ENSDWI v1.2 | 4.4 (application-aware routing, Predictive Path Recommendation) | 1.4, 4.5 |
| ENSDWI v1.2 | 5.4 (QoS), 5.5 (AppQoE), 6.1–6.3 (monitoring, REST API) | 1.5, 1.7, 3.1, 4.5 |
| ENAUTO v2.0 | 4.1 (platform APIs), 4.4 (network health), 4.5 (telemetry), 4.6 (webhooks), 3.6 (REST troubleshooting) | 1.7, 2.3, 4.1, 4.4 |
| ENCC v1.0 | 1.3 (SaaS access), 2.1–2.2 (connectivity model), 5.1–5.4 (diagnosis), 3.3 and 5.2 (BGP) | 1.2, 3.1, 3.2, 3.4, 4.5 |

**Specific to ENNA** (new content needed): agent types and placement; RFC 7276 and 7799; metric baseline; platform choice; synthetic web tests and web authentication; browser waterfalls; end-device diagnosis; DDoS, DNS hijack, BGP hijack and route-leak identification; alert design and validation; dashboards per audience.

## 3. Names and versions checked (step 5)

`P` = https://docs.thousandeyes.com/product-documentation. ThousandEyes is a cloud service without a platform release number; its changelog is https://docs.thousandeyes.com/whats-new/changelog (read back to October 2025).

### 3.1 ThousandEyes agents

| Name | State | Page |
|---|---|---|
| **Cloud, Enterprise, Endpoint Agents** | Current: "ThousandEyes provides three types of agent." Cloud Agents: "over 200 cities"; no web-layer tests through a proxy | `P/global-vantage-points`; `P/global-vantage-points/cloud-agents` |
| Enterprise Agent forms | Linux package, Docker, Virtual Appliance (TEVA), Physical Appliance (TEPA), Cisco devices. "Docker running on Windows and Mac is not currently supported." Page load and transaction tests need BrowserBot | `P/global-vantage-points/enterprise-agents`; `…/enterprise-agents/what-is-browserbot` |
| **Catalyst 9000** | 9300 (IOS XE 17.3+; 9300L 17.6.1+), 9400 (17.16.1+), 9400X and 9350 (17.18.1+), C9550 (26.2.1+), IE3500/IE9300. DNA Advantage on 9300/9400: "an entitlement equivalent to 22 ThousandEyes units per month" | `…/enterprise-agents/installing/cisco-devices/supported-cisco-switching-platforms` |
| Same, CLI | IOx, `app-hosting appid`, `app-vnic AppGigabitEthernet trunk`, `app-resource docker`, `TEAGENT_ACCOUNT_TOKEN` | https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/prog/b-programmability-cg/m_prog_thousandeyes.html (updated 2026-07-17) |
| **Catalyst 8000 and other routers** | Catalyst 8200, 8300, 8500; Secure Routers 8100–8400 G2; ISR 1000/4000; ASR 1000. From SD-WAN Manager 20.6.1 / IOS XE 17.6.1a, later for some models | `…/cisco-devices/supported-cisco-routing-platforms`; https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/integrations/integrations-guide/monitoring-with-thousandeyes/supported-devices-for-extended-visibility-cisco-sd-wan-manager-and-thousandeyes.html (updated 2026-12-17) |
| Same, deployment | Configuration group: a ThousandEyes feature in an "Other" profile, with Account Group Token, VPN, IP and proxy | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/integrations/integrations-guide/monitoring-with-thousandeyes/configure-thousandeyes-enterprise-agent-using-config-group.html (updated 2026-12-17; its menu links to prerequisites, restrictions, CLI and troubleshooting) |
| **Meraki MX** | MX67 to MX450 with MX 18.104+; C8111, C8121, C8455-G2-MX with MX 26.1+. NAT mode only; no page load or transaction tests; no vMX; licence SD-WAN+ (Advanced Security: installation only) | `…/cisco-devices/meraki`; https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Product_Information_and_Configuration/Meraki_MX_ThousandEyes_Configuration_Guide |
| **Endpoint Agent** | Windows and macOS; latest client seen 2.69.0 (2026-12-03). Added since the topics: ChromeOS, Android, PhoneOS, Catalyst and Meraki access points | `P/global-vantage-points/endpoint-agents` |
| **RoomOS** | Activated in Control Hub with a connection string; RoomOS 11.7.1.6 or higher; FIPS mode off; one Endpoint licence per device | `…/endpoint-agents/installing/cisco-devices/install-roomos`; https://help.webex.com/en-us/article/gg3kd3 (2026-11-02) |
| **Secure Client module** | "ThousandEyes Endpoint Agent Module"; "Cisco Secure Client version CSC 5.0.04032 or higher for Windows, and CSC 5.0 MR5 or higher for macOS" | `…/endpoint-agents/installing/cisco-devices/secure-client-integration` |
| Same, current release | Secure Client **5.1.22.661** (page updated 2026-12-21), which ships the module in version 2.57.0 | https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/release/notes/release-notes-cisco-secure-client-5-1.html |

### 3.2 ThousandEyes features

| Name | State | Page |
|---|---|---|
| **WAN Insights** | Current name in ThousandEyes. Recommendations use SD-WAN Analytics data; applying them needs SD-WAN Manager 20.12+ | `P/wan-insights`; Cisco side in §3.3 |
| **Internet Insights** | Current: network and application outages. Provider Intelligence added 2026-04-27 | `P/internet-insights` |
| **Traffic Insights** | Current: "combines network flow data from your devices with synthetic test data from Cloud Agents and Enterprise Agents". NetFlow v9, IPFIX, SNMP, NBAR | `P/traffic-insights` |
| **Device Layer** | Current: "uses Enterprise Agents to poll your network devices using the Simple Network Management Protocol (SNMP)"; discovery comes first | `P/device-layer`; alerts: `P/alerts/creating-and-editing-alert-rules/alert-rules-for-devices` |
| Event Detection, Cloud Insights | Exist; not named in the topics. Cloud Insights (AWS, Azure) is an optional add-on | `P/event-detection`; `P/cloud-insights` |
| **Path Visualization** | Current | `P/internet-and-wan-monitoring/path-visualization` |
| **Tests** | BGP; Agent to Server, Agent to Agent; DNS Server, DNS Trace, DNSSEC; HTTP Server, Page Load, **Transaction**, FTP Server, API; SIP Server, RTP Stream | `P/tests` |
| **Templates** | Current. Custom templates must move to API v7 "by March 17, 2027" | `P/tests/templates`; changelog |
| MOS in RTP Stream tests | "ranging from 1 to 5" | `P/tests/voice-tests/using-the-rtp-stream-view`; metric definitions: `P/tests/thousandeyes-metrics-what-do-your-results-mean` |
| Waterfalls (3.3) | Current | `P/browser-synthetics/navigating-waterfall-charts-for-page-load-and-transaction-tests` |
| **Web authentication (2.6)** | HTTP Server test schemes: Basic, Kerberos, OAuth. Transaction tests: SSO (SAML, OpenID Connect, OAuth 2.0) and TOTP; not push apps, WebAuthn, client certificates | `P/tests/http-server-tests`; `P/browser-synthetics/transaction-test-sso-support` |
| **Alerts** | Current; dynamic baselines (1.6), adaptive alerting, default rules. Default rules: "Severity is set to Minor." | `P/alerts`; `…/creating-and-editing-alert-rules/dynamic-baselines`; `…/adaptive-alerting`; `…/alert-metrics-reference`; `P/alerts/default-alert-rules` |
| RPKI in BGP alerts (3.4, 4.1) | Status Valid, Invalid, NotFound | `P/tests/bgp-tests/bgp-alerts/rpki` |
| **Dashboards** | Current | `P/dashboards` |
| **OpenTelemetry streaming** | Current: metrics, traces, logs; data model v2; "All ThousandEyes for OpenTelemetry streaming integrations now use Integrations 2.0." (2026-12-15) | `P/integration-guides/opentelemetry` |
| **API v7** | Current and the only one left | https://developer.cisco.com/docs/thousandeyes/ |
| **ServiceNow, PagerDuty** | Current integrations for alert notifications | `P/integration-guides/custom-built-integrations/servicenow-for-alert-notifs/incident-management`; `…/pagerduty-for-alert-notifs` |

- **Digest authentication:** no ThousandEyes page I read offers it. Teach it from RFC 7616 as a method, and do not write that a ThousandEyes test supports it.
- **Syslog (4.1):** no ThousandEyes alert on syslog was found in the pages read. Treat it with the network platforms or Splunk.

**ThousandEyes items retired or changed since the topics were written** (changelog):

| Item | Date | Replacement |
|---|---|---|
| API v6 and earlier | "permanently retired on May 27, 2026" | API v7 |
| Recorder IDE | "Functional End of Life (EOL) date is July 26, 2026" | Google Chrome Recorder |
| Labels | "Labels have been replaced by tags" (2026-03-31) | Tags |
| Basic Authentication tokens (API) | "Support for legacy Basic Authentication tokens ends March 31, 2027" | API Keys, OAuth bearer tokens |
| NTLM in tests | "By January 2027, ThousandEyes will end support for NTLM authentication used by Enterprise Agents and Endpoint Agents." | Kerberos |
| SSO settings of the platform | Migration to the Cisco Identity admin portal by 2027-03-31 | — |
| API tests and BrowserBot | Dependency being removed: rollout from 2026-08-27, agent 1.242.0 or later | Page load and transaction tests still need BrowserBot |
| Endpoint option "ICMP + TCP Connect" | Deprecated | Auto-detect |
| Classic design and menu names | Being sunsetted: menus now "Network & App Synthetics", "Endpoint Experience" | Describe the function rather than the menu path |

### 3.3 Other Cisco products

| Name | State | Page |
|---|---|---|
| **Meraki Insight** | Name still current (Web App Health, WAN Health, VoIP Health, Internet Outages), but **no separate licence any more**: "standalone Meraki Insight (MI) license/functionality will now be available only within SD-WAN Plus licensing tier, beginning on July 26, 2024". HTTP/HTTPS applications only; "not currently supported on C8000-series devices" | https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight; `…/Product_Information_and_Configuration/Meraki_Insight_Introduction` |
| **Catalyst Center Assurance** | Guide "Cisco Catalyst Assurance User Guide, Release 3.3.x" (formerly Cisco DNA Center). Baselines: chapter AI Network Analytics (updated 2026-10-27) | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_010/c_about_cisco_ai_network_analytics.html |
| Same, ThousandEyes integration | "System > Settings > External Services > ThousandEyes Integration"; "provides ThousandEyes agent test data in the Application Health dashboard" (updated 2026-12-09) | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/admin-guide/cisco-catalyst-center-admin-guide-3-3-x/configure-external-services/t_configure-thousandeyes-integration.html |
| Same, installing agents and application health | Chapter "Monitor Application Health", read in Release 3.2.x (updated 2026-05-05); the 3.3.x guide has the same chapter (link seen, not opened) | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-2-x/cisco-catalyst-assurance-user-guide-3-2-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01000.html |
| **Catalyst SD-WAN Manager and Analytics** | Renamed: "Cisco vManage is now Cisco Catalyst SD-WAN Manager, and Cisco vAnalytics is now Cisco Catalyst SD-WAN Analytics." Release 26.2.x is the latest (R-cisco-23) | `P/wan-insights`; API: https://developer.cisco.com/docs/sdwan/ |
| **Predictive Path Recommendations** | "Predictive Path Recommendations (PPR) powered by ThousandEyes WAN Insights"; "The PPR feature in Cisco SD-WAN Analytics is referred as WAN Insights in ThousandEyes." Six applications or lists per fabric included with DNA Advantage+; closed-loop automation from SD-WAN Manager 20.12.1. No retirement notice on the page | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/vAnalytics/vAnalytics-book/vAnalytics.html (updated 2025-12-23) |
| **Webex Control Hub** | Current; ThousandEyes data in Troubleshooting | https://help.webex.com/en-us/article/nymfj2d/Integrate-ThousandEyes-with-Troubleshooting-in-Control-Hub |
| **AppDynamics** | Renamed **Splunk AppDynamics**; docs moved to `help.splunk.com`. ThousandEyes notifications cover Cloud/Enterprise Agent and BGP alerts only | https://help.splunk.com/en/appdynamics-saas/get-started/26.12.0/appdynamics-essentials; `P/integration-guides/custom-built-integrations/appdynamics-for-alert-notifs` |
| **Splunk, Splunk Observability Cloud** | Current; ThousandEyes app for Splunk, OpenTelemetry stream, Splunk Synthetic Monitoring integration (generally available 2026-10-28) | https://help.splunk.com/en/splunk-observability-cloud; `P/integration-guides/custom-built-integrations/splunk-app`; `P/integration-guides/splunk-synthetic-monitoring-integration` |

- The older address `…/ios-xe-17/systems-interfaces-book-xe-sdwan/sdwan-thousandeyes.html`, linked from other pages, now shows only the guide's table of contents. Cite the 26.x integrations guide instead.

### 3.4 Standards

RFC status from rfc-editor.org (address pattern `https://www.rfc-editor.org/info/rfcNNNN/`).

| Subject (topic) | Reference | Status |
|---|---|---|
| OAM overview (1.3) | **RFC 7276** | June 2014, Informational |
| Active, passive and hybrid metrics (1.3) | **RFC 7799** | May 2016, Informational |
| TWAMP (1.3, 2.3.a) | **RFC 5357** | October 2008, Proposed Standard, updated several times. RFC 8762 STAMP (March 2020) is a newer, simpler protocol; it does not obsolete it |
| TCP throughput testing (2.3.a, 3.1) | **RFC 6349** | August 2011, Informational |
| E-model, MOS (2.3.c) | **ITU-T G.107** (06/15) | In force: https://www.itu.int/rec/T-REC-G.107 |
| Basic, Digest (2.6) | **RFC 7617**, **RFC 7616** | September 2015, Proposed Standards; both replace RFC 2617. Framework: RFC 9110 |
| Bearer tokens (2.6) | **RFC 6750** | October 2012, updated by 8996 and 9700 |
| OAuth 2.0 (2.6) | **RFC 6749** | October 2012, updated by 8252, 8996, 9700 (security best practice, January 2025) |
| SAML 2.0 (2.6) | OASIS technical overview | https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html |
| BGP (3.4, 4.1) | RFC 4271 | January 2006, updated many times |
| RPKI (3.4) | RFC 6480, 6811, 9582 | 9582 (May 2024) replaces 6482 for ROAs |
| Route leaks (3.4) | RFC 7908, RFC 9234 | classification (2016); prevention with BGP roles (2022) |
| IPFIX, NetFlow v9 (4.1) | RFC 7011, RFC 3954 | Internet Standard; Informational |
| SNMP, syslog (4.1) | RFC 3411, RFC 5424 | Internet Standard; Proposed Standard (replaces RFC 3164) |
| OpenTelemetry (1.7) | OTLP Specification 1.12.0 | https://opentelemetry.io/docs/specs/otlp/ |

**None of the standards named in the task is obsolete.**

## 4. Documentation hosts (step 6)

"Accepted" is the result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that address. The file was not edited. Every address below answered 200 on 2026-12-22, except where the row says otherwise.

### 4.1 Accepted

| Host | What for (topics) | Example URL |
|---|---|---|
| `docs.thousandeyes.com` | **main source** (all domains) | https://docs.thousandeyes.com/product-documentation/tests |
| `www.cisco.com` | Catalyst Center, SD-WAN, Secure Client, IOS XE (1.4–1.6, 2.1, 2.2, 4.1, 4.5) | pages of §3 |
| `developer.cisco.com` | ThousandEyes API v7, Catalyst Center, SD-WAN and Meraki APIs (1.7) | https://developer.cisco.com/docs/thousandeyes/; https://developer.cisco.com/meraki/api-v1/ |
| `documentation.meraki.com` | Meraki Insight, MX agent (1.5, 2.3) | https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight |
| `help.webex.com` | Control Hub, RoomOS (1.5, 2.2) | https://help.webex.com/en-us/article/nymfj2d/Integrate-ThousandEyes-with-Troubleshooting-in-Control-Hub |
| `help.splunk.com` | Splunk, Observability Cloud, AppDynamics (1.7, 1.8) | https://help.splunk.com/en/splunk-observability-cloud/digital-experience-monitoring/synthetic-monitoring |
| `www.rfc-editor.org` | standards (1.3, 2.6, 3.4, 4.1) | https://www.rfc-editor.org/info/rfc7799/ |
| `docs.oasis-open.org` `/security/saml/` | SAML 2.0 (2.6) | https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html |
| `www.w3.org` `/TR/` | page-load timings (3.3) | https://www.w3.org/TR/navigation-timing-2/ |
| `csrc.nist.gov` | BGP security and DDoS (800-189), DNS (800-81) (3.4) | https://csrc.nist.gov/pubs/sp/800/189/r1/ipd (draft); https://csrc.nist.gov/pubs/sp/800/81/r3/final |
| `securitydocs.cisco.com` | Secure Access, if needed (3.2) | https://securitydocs.cisco.com/secure-access-sub-landing-page |
| `www.cisa.gov` | DNS hijacking directive 19-01 (3.4) | https://www.cisa.gov/news-events/directives/ed-19-01-mitigate-dns-infrastructure-tampering (**403**: accepted, but cannot be checked) |

### 4.2 Not accepted

| Host | Reason (topics) | Example URL | Advice |
|---|---|---|---|
| `opentelemetry.io` `/docs/` | OpenTelemetry signals and OTLP (1.7) | https://opentelemetry.io/docs/what-is-opentelemetry/ | **add** |
| `www.itu.int` `/rec/` | G.107, P.800, MOS (2.3.c) | https://www.itu.int/rec/T-REC-G.107 | **add** |
| `developer.chrome.com` `/docs/devtools/` | waterfalls, Recorder that replaces the Recorder IDE (2.5, 3.3) | https://developer.chrome.com/docs/devtools/network; https://developer.chrome.com/docs/devtools/recorder | **add** |
| `docs.pagerduty.com` | incidents (1.7). `support.pagerduty.com` moved here | https://docs.pagerduty.com/incident-management/incidents/overview | optional |
| `developer.mozilla.org` | HTTP authentication (2.6) | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication | optional; the RFCs cover it |
| `openid.net` | OpenID Connect (2.6, SSO) | https://openid.net/specs/openid-connect-core-1_0.html | optional |
| `rpki.readthedocs.io`, `www.arin.net` | RPKI explained (3.4) | https://rpki.readthedocs.io/en/latest/; https://www.arin.net/resources/manage/rpki/ | optional; the RFCs cover it |
| `registry.terraform.io` `/providers/thousandeyes/` | ThousandEyes provider; not in the topics | https://registry.terraform.io/providers/thousandeyes/thousandeyes/latest/docs | not needed |
| `www.servicenow.com` `/docs/` | ITSM (1.7) | https://www.servicenow.com/docs/ | do not add: almost no text without JavaScript. Cite the ThousandEyes integration page |
| `roomos.cisco.com` | RoomOS | https://roomos.cisco.com/ | not needed: `help.webex.com` covers it |
| `www.thousandeyes.com` | blog, outage analyses | https://www.thousandeyes.com/ (**403**) | do not add: cannot be checked |
| `manrs.org` | routing security | https://manrs.org/netops/ (**403**) | do not add |
| `status.thousandeyes.com`, `blogs.cisco.com`, `u.cisco.com` | status, news, training | https://blogs.cisco.com/learning | not needed |

**The hosts already accepted are enough for almost all the course.** Suggested additions, most useful first: `opentelemetry.io` `/docs/`, `www.itu.int` `/rec/`, `developer.chrome.com` `/docs/devtools/`, then `docs.pagerduty.com`.

## Remaining doubts

- Number of questions and passing score: not published.
- Next ENNA version: none announced; "not before about Q4 2027" is an inference.
- The exam may still show older items (vManage, vAnalytics, AppDynamics without "Splunk", Labels, Recorder IDE, NTLM), because the topics date from 2023–2024. Teach the current names and give the old ones once.
- How Cisco maps the three agent types of 1.1 to products is not documented in the pages read.
- The Secure Client 5.1 release notes ask for "ThousandEyes Endpoint Agent version 6.3 or newer" for Zero Trust Access, while the module versions listed on the same page are 1.x and 2.x. Do not quote that number.
- The ThousandEyes router page gives SD-WAN Manager "27.0.3" and "27.1.1" for some Secure Routers, above the latest known release (26.2.x). Use Cisco's 26.x table instead. In that table, the minimum releases of the Catalyst 8200, ISR 4000 and ASR 1000 rows were not clear through WebFetch.
- Licence details (units, SD-WAN+ quotas) change often: avoid questions on numbers.
- Large guides were searched by keyword, not read in full.
