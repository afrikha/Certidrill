# R-cisco-15 — Official facts and exam topics for 300-710 SNCF (CCNP Security concentration exam)

Research date: 2026-12-22. All pages and PDFs below were downloaded on that date; where a copy downloaded on 2026-12-15 for R-cisco-8 or R-cisco-9 was reused, the row says so. Quotes are verbatim.
Method: Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium), and the four domains of the topics page were expanded. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references. Other pages were read with plain `curl`.
**Access refused:** `docs.xdr.security.cisco.com` showed the headless browser a "Vercel Security Checkpoint" page ("Failed to verify your browser"). I did not work around it; no fact below comes from that host.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 300-710 SNCF v1.2 | `factory/sources/cisco/300-710-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-710-SNCF-v1.2.pdf |

It is the link labelled "Download the SNCF v1.2 exam topics PDF" on the Learning Network page. PDF metadata: created 2026-01-21 (Acrobat PDFMaker 25 for Word), 2 pages; footer "2026 Cisco Systems, Inc. This document is Cisco Public."

The retired v1.1 PDF was also downloaded for the comparison in §2 (not saved under `factory/sources/`, since no one can sit v1.1 any more): https://learningcontent.cisco.com/documents/marketing/exam-topics/300-710-SNCF-v1.1.pdf (created 2023-04-10, 2 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public."). The same URL pattern for v1.0, v1.3 and v2.0 returns HTTP 403, as it does for versions that do not exist.

## 0. Versions (step 1)

**Current version: v1.2, first test date 2026-08-27 (v1.1 last test date 2026-08-26). It is a minor update. No newer version is announced.** A candidate sits v1.2 on 2026-12-22, and still v1.2 in early 2027 (a new blueprint would need at least 3 months' notice, and none is published). This confirms what R-cisco-9 reported.

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Security tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=87f09 | Banner: "Updated CCNP Security exams now available for testing / As of August 27, 2026, candidates can register for the updated exams." Table "Security exam updates", "CCNP Concentration Exam Updates": "300-710 SNCF v1.2 / Updated August 27, 2026 / SNCF v1.2 Release Notes / Exam Topics". No later SNCF entry. The rendered text is identical to the copy of 2026-12-15. |
| Release notes PDF (linked as "SNCF v1.2 Release Notes", R-cisco-8 copy): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Security_v1.2_and_v2.0_Release_Notes.pdf | "Below is a summary of the blueprint changes that will go live on August 27, 2026." then "300-710 Securing Networks with Cisco Firewalls / v1.1 to v1.2", followed by the changed topics with colour marks (red strike-through = removed, green = added; read from the rendered page). |
| Learning Network blog, "Cisco CCNP Security Gets a Major Upgrade: What You Need to Know" (Francois Caen, R-cisco-9 copy): https://learningnetwork.cisco.com/s/blogs/a0DQO000004N0jN2AS/cisco-ccnp-security-gets-a-major-upgrade-what-you-need-to-know | "Securing Networks with Cisco Firewalls (300-710 SNCF v1.2) remains focused on Cisco Secure Firewall managed by Cisco Secure Firewall Management Center, and now includes Cisco Security Cloud Control management, Splunk integration, and AI-driven threat intelligence. Expect deeper firewall troubleshooting scenarios." Timeline: "February 9, 2026: Official announcement; exam topics for SCOR, SNCF, and SISE post online."; "Calendar Q4 2026: Full training releases for SNCF and SCAZT (instructor-led and e-learning on Cisco U.)." Also: "If you're mid-certification, you have until August 26, 2026, to test on current exam versions and retiring exams." |
| Cisco learning blog, 2026-08-27, "Cisco Security Certification Updates: Your Questions Answered" (Francois Caen): https://blogs.cisco.com/learning/cisco-security-certification-updates-your-questions-answered | "August 26, 2026 / • Last day to test on all current exam versions, including SVPN, ESA, and WSA / August 27, 2026 / • First day to test on all new exams, …". On SNCF: "No. The exam is only a minor update; the training is what changed." and "On the exam: SNCF was already Secure Firewall-focused. If you’ve been preparing, you’re on the right track. Do make sure you’re working with Firepower 10, the current code version." On the retired SVPN exam, "Where the topics live now": "SNCF (firewall concentration): VPN configuration on FTD firewalls". |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/sncf-v1-2-exam-topics (title "SNCF v1.2 Exam Topics") | "Prepare for the Securing Networks with Cisco Firewalls (300-710 SNCF) v1.2 exam with the official exam topics." |
| Exam topics PDF (above) | "Securing Networks with Cisco Firewalls v1.2 (300-710)" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/sncf.html | Heading "300-710 SNCF / Securing Networks with Cisco Firewalls"; no version number, no date. The browser title is still the old one: "Securing Networks with Cisco Firepower - Cisco". Its "View SNCF exam topics" link goes to `https://learningnetwork.cisco.com/s/sncf-v1-2-exam-topics`. |
| CCNP Security certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html | "Concentration: 300-710 SNCF / 300-710 SNCF: Securing Networks with Cisco Firewalls"; no version number. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-710 SNCF / Securing Networks with Cisco Firewalls / English, Japanese / CCNP Security". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | "CCNP Security Cisco Secure Firewall and Intrusion Prevention System Official Cert Guide / Minor exam revision. Use Cisco Exam Topics with CCNP Security Cisco Secure Firewall and Intrusion Prevention System Official Cert Guide". Nothing on a later SNCF version. |

- **Last date of v1.1:** 2026-08-26 (both blogs; consistent with the go-live date of the release notes).
- **Last date of v1.2:** not announced.
- **New version (v1.3 / v2.0):** not found. Where I looked: every source of the table, the learningcontent.cisco.com URL pattern for v1.3 and v2.0 (403), and a web search restricted to cisco.com and ciscopress.com.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." So nothing can go live before about late March 2027; this is an inference, not a Cisco statement.

## 1. Facts (v1.2)

Exam page, certification page and topics page: links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Securing Networks with Cisco Firewalls v1.2 (300-710 SNCF) | PDF title; exam page heading; LN: "Securing Networks with Cisco Firewalls (300-710 SNCF) v1.2 official exam topics". The old name "Securing Networks with Cisco Firepower" survives only in the exam page's browser title. |
| Description (PDF) | "Securing Networks with Cisco Firewalls v1.2 (SNCF 300-710) is a 90-minute exam associated with the CCNP Security Certification. This exam tests a candidate's knowledge of Cisco Secure Firewall and Cisco Secure Firewall Management Center, including policy configurations, integrations, deployments, management, and troubleshooting." | PDF |
| Description (exam page) | "Securing Networks with Cisco Firewalls (300-710 SNCF) is a 90-minute exam that tests a candidate's knowledge of Cisco Secure Firewall (formerly Cisco Firepower) and Cisco Secure Firewall Management Center (formerly Cisco Firepower Management Center), including policy configurations, integrations, deployments, management, and troubleshooting." | exam page; same sentence on the certification page |
| Duration | 90 minutes | exam page: "Duration 90 minutes"; certification page: "Duration: 90 minutes"; LN: "Duration: 90 minutes." |
| Languages | **English** (exam page, LN) or **English, Japanese** (certification page, exam list): the Cisco pages disagree, as for SISE. **Not offered in French** on any page. | exam page: "Languages English"; LN: "Languages: English."; certification page: "Languages: English, Japanese"; exam list: "English, Japanese" |
| Price | US$300 or Cisco Learning Credits | exam page: "Price $US300, or use Cisco Learning Credits"; certification page: "Cost: $US300, or use Cisco Learning Credits"; LN: "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page; LN: "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF, release notes, both blogs) | — |
| Domains / weights | 1.0 Deployment 30%; 2.0 Configuration 30%; 3.0 Management and Troubleshooting 25%; 4.0 Integration 15% | PDF; the LN page shows the same domains, weights and topics |
| Topics | **23 topics x.y and 25 lettered sub-topics** (table below) | PDF (my count) |
| First / last test date | first: 2026-08-27; last: not announced | roadmaps, release notes, blogs (§0) |
| What it earns | Cisco Certified Specialist – Securing Networks with Cisco Firewalls; concentration exam of CCNP Security (with the core exam 350-701 SCOR) | exam page: "Passing this exam earns you the Cisco Certified Specialist - Securing Networks with Cisco Firewalls certification, and can also be used to meet the concentration exam requirements for the Cisco Certified Network Professional (CCNP) Security certification. Passing this exam also can be used towards recertification."; certification page: same Specialist name. The LN page gives another name: "Cisco Certified Specialist - Network Security Firewalls". |
| Prerequisites | None | certification page: "Prerequisites: None" |
| Validity | 3 years | certification page: "Valid for: 3 years" |
| Recertification | counts | certification page: "This exam can be used toward recertification"; LN: "Recertification: This exam can be used toward recertification requirements." |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`. (The "Schedule your exam" button goes to `https://cp.certmetrics.com/cisco/en/login/`, Cisco's certification tracking login.) |
| Training | New single course "SNCF", not seen as released yet | LN: "Official SNCF training will be available December 2026."; blog: "New, consolidated SNCF training replaces SFWIPA & SFWIPF" (late 2026). The exam page still recommends the two old courses, SFWIPF then SFWIPA. |

Domains (weights from the PDF, which match the LN page and are unchanged from v1.1):

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Deployment | 30% | 1.1–1.4 (4) | 1.1.a–b, 1.2.a–b, 1.3.a–e (9) |
| 2.0 Configuration | 30% | 2.1–2.6 (6) | 2.3.a–d, 2.4.a–b, 2.5.a–c (9) |
| 3.0 Management and Troubleshooting | 25% | 3.1–3.5 (5) | 3.3.a–d, 3.5.a–c (7) |
| 4.0 Integration | 15% | 4.1–4.8 (8) | 0 |

Notes on the v1.2 text (keep verbatim in topic quotes):
- 2.5.a reads "platform setting" (singular) and 2.5.c "zero trust network access, and VPN" (extra comma).
- The verb matters in domain 4.0: 4.1 and 4.2 are "Configure", 4.3 is "Implement", 4.4–4.8 are "Describe". 1.4, 2.6 and 3.5 are "Describe" too.
- The exam is about Threat Defense managed by the **Management Center**. Device Manager and Security Cloud Control appear only in 3.5 (and cloud management in 1.4). ASA is not named.
- AI appears only in 4.8 ("Splunk integration and AI-driven threat intelligence"); the text does not say which Cisco feature is meant.

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, the change from v1.1 (retired 2026-08-26) to v1.2 (current): my diff of the two PDFs, checked against the colour-marked release notes. v1.1 had 22 topics x.y and 35 lettered sub-topics; v1.2 has 23 and 25. Domains, names and weights are unchanged.

**Added in v1.2:**
- 4.8 Describe Splunk integration and AI-driven threat intelligence (release notes: green)
- 3.3.c Firewall engine debug; 3.3.d System Support Trace (green)
- Within kept topics: "network analysis policy" (2.2), "health policy" (2.5.a), "zero trust network access" (2.5.c), the event list and "network map" (3.4) (green)

**Removed in v1.2:**
- 3.5.a Cisco Defense Orchestrator (red strike-through)
- The list 2.2.a–g (access control, intrusion, malware & file, DNS, identity, decryption, prefilter), replaced by one sentence. Access control, DNS and identity stay named; **intrusion, malware & file, decryption and prefilter policies are no longer named** in 2.2. The new wording is "such as", so they remain possible; intrusion rules (2.4.b), Malware Defense (4.1) and EVE (2.3.d) stay.

**Reworded or merged, shown in the release notes:**
- 2.2 "Configure policies in Secure Firewall Management Center" → "Configure security policies such as access control, DNS, identity, and network analysis policy in Secure Firewall Management Center"
- 2.5.a–g (device management, NAT, VPN, QoS, platform settings, certificates, routing) → three groups: 2.5.a "Device management such as certificates, platform setting, and health policy", 2.5.b "Network settings such as NAT, QoS, and routing", 2.5.c "Secure access such as zero trust network access, and VPN"
- 3.3 "Troubleshoot using:" → "Troubleshoot Firewall Threat Defense using tools:"
- 3.4 "Analyze risk and standard reports" → adds "such as events (connection, discovery, intrusion, malware, and unified) and network map"
- 3.5.b "Cloud-delivered Firewall Management Center" → 3.5.a "Cisco Security Cloud Control Firewall Management (formerly Cloud-delivered Firewall Management Center)"

**Reworded, not in the release notes (found only by comparing the PDFs):**
- 1.4 "Describe virtual appliance on-premises and cloud **deployment**" → "… cloud **management**"
- 2.6 "Describe the use of Snort within Secure Firewall Threat Defense" → "Describe Snort within Secure Firewall Threat Defense"
- 4.1 and 4.2 drop "(formerly AMP for Networks)" and "(formerly AMP for Endpoints)"; the description drops "(formerly Cisco Firepower)"
- 4.4 "Describe using Cisco **SecureX** for security investigations" → "Describe using Cisco **XDR** for security investigations"

Same wording in both versions: 1.1–1.3 with their sub-topics, 2.1, 2.3 with a–d (capitals aside), 2.4 with a–b, 3.1, 3.2, 3.3.a–b (capitals aside), 4.3, 4.5, 4.6, 4.7.

### Topics shared with 350-701 SCOR v2.0 (`factory/sources/cisco/350-701-v2.0.txt`)

No SNCF v1.2 topic has the same wording as a SCOR v2.0 topic. Subject overlaps (my reading):

| SNCF v1.2 | SCOR v2.0 |
|---|---|
| 1.1 firewall modes; 1.2 NGIPS modes | 2.1 Describe network security solutions and deployment models that provide intrusion prevention and firewall capabilities |
| 2.2 security policies; 2.3.b application detectors; 2.4.b intrusion rules; 4.1 Malware Defense | 2.8 Implement access control policies, AVC, URL filtering, malware protection, and intrusion prevention using Cisco Secure Firewall (FTD) |
| 2.5.c zero trust network access, and VPN | 2.9 Configure site-to-site and remote access VPN using Cisco Secure Firewall (FTD) and Cisco Secure Client; 1.8 Describe zero trust architecture; 1.6 VPN deployment types |
| 3.1, 3.3 troubleshooting on Threat Defense | 2.10 Troubleshoot VPN tunnel establishment on Cisco Secure Firewall (FTD) |
| 1.4 on-premises and cloud management; 3.5 device management tools | 2.4 Select management options for network security solutions (… on-premises vs. cloud with Cisco Security Cloud Control) |
| 2.5.a platform settings, certificates | 2.7 secure network management (SNMPv3, … secure syslog, and NTP with authentication); 2.5 CIS benchmarks for … Cisco Secure Firewall (FTD) |
| 4.2 Secure Endpoint integration | 5.5 Configure endpoint antimalware protection using Cisco Secure Endpoint; 5.6 malware detection events |
| 4.3 Threat Intelligence Director | 1.7 Describe security intelligence authoring, sharing, and consumption |
| 4.4 Cisco XDR; 4.8 Splunk integration | 6.6 … XDR and SIEM/SOAR platforms such as Splunk and Cisco XDR; 6.8 … Splunk; 3.5 Configure Splunk to ingest cloud logging and monitoring data |
| 4.5 pxGrid; 4.6 Rapid Threat Containment | 6.3 network access control with Cisco Identity Services Engine; 6.4 Configure network access with CoA |

## 3. Names checked (step 5)

Below, `…/td/docs/` stands for `https://www.cisco.com/c/en/us/td/docs/`. All pages fetched 2026-12-22 unless said otherwise.

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "Secure Firewall Threat Defense" (2.6), "Firewall Threat Defense" (3.3) and its release train | Cisco Secure Firewall Threat Defense (support status "Available"). **Latest release: 10.1.5, dated 2026-12-16, six days before this report**; before it 10.1.1 (2026-10-28), 10.1.0 (2026-09-21), 10.0.3 (2026-10-28), 10.0.0 (2025-12-03). "Version 10 begins a new release numbering scheme and cadence." The exam's author says to work with version 10 (§0). | `…/td/docs/security/secure-firewall/release-notes/threat-defense/100/management-center-release-notes-10-0.html` ("Release Notes for Cisco Secure Firewall Threat Defense with Firewall Management Center, Version 10"); https://www.cisco.com/c/en/us/support/security/firepower-ngfw/series.html |
| Suggested release (not in the topics) | **7.6.6**, not 10.x: "The current suggested release is Version 7.6.6." Many networks still run 7.x, with other menus: "Redesigned menus for the Firewall Management Center" came in 10.0.0. | `…/td/docs/security/secure-firewall/compatibility/management-center-compatibility.html` ("Updated:December 18, 2026") |
| "Secure Firewall Management Center" (most topics) | Cisco Secure Firewall Management Center; new documentation shortens it to "Firewall Management Center". The marketing page of the whole line now says "Cisco Firewall" (R-cisco-8). | https://www.cisco.com/site/us/en/products/security/firewalls/firewall-management-center/index.html; https://www.cisco.com/c/en/us/support/security/defense-center/series.html |
| Management Center hardware (not in the topics) | Current: **1800, 2800, 4800**. The 1700/2700/4700 went off sale two days ago: "The last day to order the affected product(s) is December 20, 2026"; last support December 31, 2031. | https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/fmc-x700-1700-2700-4700-eol.html |
| "Cisco Security Cloud Control Firewall Management (formerly Cloud-delivered Firewall Management Center)" (3.5.a) | **The exam merges two things that the documentation keeps apart.** (1) "Security Cloud Control Firewall Management (formerly Cisco Defense Orchestrator) is a cloud-based security policy manager that simplifies and unifies policy across your Cisco firewalls and other devices." (2) "Cloud-Delivered Firewall Management Center" is still the name of the service enabled inside it. Do not write a question whose answer depends on which one was renamed. | `…/td/docs/security/cdo/security_cloud_control_firewall_management/g-wrapper-get-started_firewall_scc/c_about-security-cloud-control.html`; https://docs.manage.security.cisco.com/cdfmc/t-enable-cdfmc-in-security-cloud-control.html ("Enable Cloud-Delivered Firewall Management Center in Security Cloud Control") |
| Security Cloud Control, product page | Page titled "Security in Cisco Cloud Control"; it speaks of "Firewall management in Cisco Cloud Control". The support page and the guides still say "Cisco Security Cloud Control": use the exam's name. | https://www.cisco.com/site/us/en/products/security/security-cloud-control/index.html; https://www.cisco.com/c/en/us/support/security/security-cloud-control/series.html (the old `defense-orchestrator` support URL redirects there) |
| Cisco Defense Orchestrator (v1.1 only) | Renamed (row above). The CDO licence is off sale: "The last day to order the affected product(s) is October 31, 2026"; last support October 31, 2029. | https://www.cisco.com/c/en/us/products/collateral/security/firewalls/defense-orchestrator-license-eol.html |
| "Secure Firewall Device Manager" (3.5.b) | Cisco Secure Firewall Device Manager, still documented for version 10.x | `…/td/docs/security/firepower/10-0/fdm/fptd-fdm-config-guide-10-0.html` ("Cisco Secure Firewall Device Manager Configuration Guide, Version 10.x") |
| "Snort" (2.6) | **Snort 3 only from 7.7.** "Version 7.6.0 is the last major version that supports Snort 2."; "Snort 2 is deprecated in Version 7.7+ and prevents Firewall Threat Defense upgrade." Teach Snort 3; Snort 2 only as history or migration. | compatibility guide (above); `…/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies.html`; https://www.snort.org/snort3 |
| "Encrypted Visibility Engine" (2.3.d) | Encrypted Visibility Engine (EVE). **Changed in 10.0.0**: "Configuration moved from the access control policy advanced settings to the main access control policy page", "New monitor and protect modes", and "Five-level threat confidence scale now only two levels: high and very high." 10.1.0 adds SSH and STUN fingerprints. | `…/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html`; version 10 release notes |
| "zero trust network access" (2.5.c) | Two models: "Clientless Zero Trust Network Access" (browser, SAML identity provider) and "Universal Zero Trust Network Access" (client-based, with Secure Access for remote users) | `…/device-config/100/management-center-device-config-10-0/ztna-overview.html` |
| "Cisco Secure Firewall Malware Defense" (4.1) | malware defense: "this feature is called malware defense, formerly called AMP for Firepower". The interface and guide still say "AMP cloud" ("Change AMP options"). | `…/device-config/100/management-center-device-config-10-0/advanced-access-file.html` |
| Secure Malware Analytics (not named; dynamic analysis behind 4.1) | "Secure Malware Analytics (formerly Threat Grid)" | https://www.cisco.com/site/us/en/products/security/security-analytics/malware-analytics/index.html |
| "Cisco Secure Endpoint" (4.2) | Cisco Secure Endpoint (formerly AMP for Endpoints) | https://www.cisco.com/site/us/en/products/security/endpoint-security/secure-endpoint/index.html (title "Cisco Secure Endpoint (Formerly AMP for Endpoints) - Cisco") |
| "Threat Intelligence Director" (4.3) | Secure Firewall Threat Intelligence Director (TID), still in the 10.x guide (TAXII feeds, URL sources, local files) | `…/device-config/100/management-center-device-config-10-0/advanced-access-tid.html` |
| "Cisco XDR" (4.4); SecureX (v1.1) | Cisco XDR. **SecureX is retired**: "As of July 31, 2024, Cisco SecureX will be phased out and no longer available." Never use SecureX except as history. "Cisco XDR is a separately licensed product." | https://www.cisco.com/site/us/en/products/security/xdr/index.html (the old SecureX product URL redirects there); `…/td/docs/security/secure-firewall/integrations/consolidated-integration-guide/integration-overview.html`; `…/admin/100/management-center-admin-10-0/analysis-external-tools.html` |
| "pxGrid" (4.5), ISE (not named) | Cisco Platform Exchange Grid (pxGrid) and pxGrid Cloud. In 10.x: identity source "ISE/ISE-PIC" ("pxGrid 2.0 is the default for supported ISE/ISE-PIC versions") and "pxGrid Cloud Identity (ISE 3.4 and Later)". ISE current release 3.5 (R-cisco-9). | `…/device-config/100/management-center-device-config-10-0/identity-ise.html` and `identity-pxgrid.html`; https://developer.cisco.com/site/pxgrid/ |
| "Rapid Threat Containment (RTC)" (4.6) | The 10.x guide does not use this name in its remediation chapter. It describes correlation remediations through ISE: "Cisco ISE Adaptive Network Control (ANC): Applies or clears ANC policies configured in Cisco ISE when a correlation policy violation occurs." The same chapter still calls the procedure "ISE EPS remediations" (quarantine, unquarantine, shutdown; module "pxGrid Mitigation(v1.0)") and says "ISE PIC cannot perform ISE EPS remediations". | `…/admin/100/management-center-admin-10-0/correlation-remediations.html` |
| "Cisco Security Analytics and Logging" (4.7) | Cisco Security Analytics and Logging (SAL), on-premises and SaaS. Two old SaaS licences (Logging and Analytics; Total Network Analytics) ended sale on November 13, 2023, but "SAL SaaS product is still supported and orderable." | https://www.cisco.com/site/us/en/products/security/security-analytics/security-analytics-logging/index.html; https://www.cisco.com/c/en/us/products/collateral/security/security-analytics-logging/select-sec-analytics-log-saas-eol.html |
| "Splunk integration" (4.8) | New in 10.0.0: "A new Splunk integration wizard (Integrations > Splunk) and updated logging options in access control make it easier to send security events to Splunk (or any other SIEM via syslog)." On the Splunk side: **Cisco Security Cloud app**. "The Secure Firewall App for Splunk … has reached end-of-life as of July 15, 2024." The 10.x admin guide still mentions that old app and eStreamer: prefer the wizard and the Cisco Security Cloud app. | version 10 release notes; `…/td/docs/security/cisco-secure-cloud-app/user-guide/cisco-security-cloud-user-guide.html`; `…/td/docs/security/firepower/splunk/Cisco_Firepower_App_for_Splunk_User_Guide.html` (end-of-life note) |
| "AI-driven threat intelligence" (4.8) | No Cisco product has this name. Documented features that fit: SnortML ("Training on this data, the SnortML detection engine automatically blocks patterns associated with zero-day attacks.") and EVE's machine learning, both fed by Cisco Talos. This reading is mine. | https://www.cisco.com/site/us/en/products/security/firewalls/index.html; https://www.cisco.com/c/en/us/products/collateral/security/firewalls/detecting-zero-days-with-snortml-wp.html |
| Cisco Talos (not named) | Cisco Talos ("Talos threat intelligence distills 900 billion security events into threat protection services for Cisco Firewall") | firewalls page above; https://talosintelligence.com/ |
| "Firewall engine debug", "System Support Trace" (3.3.c–d) | CLI commands `system support firewall-engine-debug` and `system support trace`, run in the Threat Defense CLI (CLISH). The tech notes are older than version 10: check sample output before copying it. | https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/212321-clarify-the-firepower-threat-defense-acc.html ("Updated:June 5, 2026"); https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/214577-firepower-data-path-troubleshooting-phas.html |

Other version 10 changes that contradict older books (version 10 release notes): external access to the Management Center database is "no longer supported" (10.0.0); the walkthroughs (how-tos) "are no longer available" (10.1.0); VMware ESXi 6.5, 6.7 and 7.0 are no longer supported (10.0.0).

Retired or renamed since the topics were written (January 2026): no product named in v1.2 is retired. Around them: SecureX is gone, Cisco Defense Orchestrator is Security Cloud Control Firewall Management, the Secure Firewall App for Splunk is replaced by the Cisco Security Cloud app, Snort 2 is unsupported from 7.7, and Security Cloud Control is being rebranded "Cisco Cloud Control" on the product pages.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-22 (`curl -L`, plus headless Chromium for the JavaScript sites). "Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that URL; the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | everything: Management Center and Device Manager guides, release notes, command reference, integration guides, tech notes, REST API guide | `…/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0.html` ("Cisco Secure Firewall Management Center Device Configuration Guide, 10.x - Cisco"). See the list below. | yes |
| `docs.manage.security.cisco.com` | Security Cloud Control, cloud-delivered Management Center (1.4, 3.5.a) | https://docs.manage.security.cisco.com/ ("Cisco Security Cloud Control: Secure Firewall Management") | yes |
| `developer.cisco.com` | Secure Firewall APIs, pxGrid API | https://developer.cisco.com/secure-firewall/ ("Cisco Secure Firewall APIs - Secure Firewall - Cisco DevNet"); https://developer.cisco.com/docs/pxgrid/. `…/docs/secure-firewall/` is 404. | yes |
| `docs.amp.cisco.com` | Secure Endpoint (4.2) | https://docs.amp.cisco.com/ answers but **redirects to `https://console.amp.cisco.com/docs`** | yes for the first address, **no** for `console.amp.cisco.com` |
| `docs.xdr.security.cisco.com` | Cisco XDR (4.4) | https://docs.xdr.security.cisco.com/ returned HTTP 200, but the browser check refused the headless browser: content not read | yes, but not verifiable from here; use the XDR integration guide on www.cisco.com |
| `www.snort.org` | Snort 3 (2.4.b, 2.6) | https://www.snort.org/documents ("Snort Setup Guides for Emerging Threats Prevention") | yes |
| `docs.snort.org` | Snort 3 Rule Writing Guide (2.4.b) | https://docs.snort.org/start/ ("Getting Started with Snort 3 - Snort 3 Rule Writing Guide") | **no** |
| `talosintelligence.com`, `blog.talosintelligence.com` | Talos intelligence, reputation (2.2, 4.8) | https://talosintelligence.com/reputation_center; https://blog.talosintelligence.com/ | yes |
| `help.splunk.com` | Splunk side of 4.8 | https://help.splunk.com/en ("Splunk Docs - Home") | yes |
| `splunkbase.splunk.com` | Cisco Security Cloud app page (4.8) | https://splunkbase.splunk.com/app/7404 ("Cisco Security Cloud \| Splunkbase") | **no**; the user guide on www.cisco.com covers it |
| `secure.cisco.com` | "Secure Firewall Docs": how-to guides from Cisco's firewall team, up to v10.1 (integrations, policies) | https://secure.cisco.com/secure-firewall/docs/cisco-security-cloud-integration ("Cisco Security Cloud Integration") | **no** |
| `oasis-open.github.io` | STIX/TAXII for Threat Intelligence Director (4.3) | https://oasis-open.github.io/cti-documentation/ | yes (path `/cti-documentation/`) |
| `www.rfc-editor.org` | protocol basics (NAT, IPsec, routing) | https://www.rfc-editor.org/rfc/rfc4787.html | yes |

**Hosts to consider adding:** `docs.snort.org` is the useful one (2.4.b intrusion rules, 2.6 Snort). `secure.cisco.com` (path `/secure-firewall/`) is optional. None is strictly required. The exam code `sncf` is already in the cisco `catalogOrder` of the working copy of `lib/vendors.ts`.

Main pages on `www.cisco.com` by topic (all answered 200). DC = `…/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/`, AD = `…/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/`:

| Topics | Page |
|---|---|
| 1.1, 1.2 | DC `get-started-tfw.html` (transparent or routed mode); DC `interfaces-settings-ifcs-ips.html` (inline sets and passive interfaces) |
| 1.3 | DC `interfaces-settings-ifcs-firewall.html`, `ha-scale-high-availability.html`, `routing-ecmp.html`, `routing-static.html`, `ha-scale-cluster.html` |
| 1.4, 3.5 | `…/td/docs/security/cdo/cloud-delivered-firewall-management-center-in-cdo/managing-firewall-threat-defense-services-with-cisco-defense-orchestrator/cdfmc-overview.html`; `…/td/docs/security/firepower/10-0/fdm/fptd-fdm-config-guide-10-0.html` |
| 2.1 | AD `system-config.html` |
| 2.2 | DC `access-policies.html`, `advanced-access-dns.html`, `identity-policies.html`, `advanced-access-prefilter.html`; network analysis policy: `…/td/docs/security/secure-firewall/management-center/snort3/snort3-custom-policies.html` |
| 2.3 | DC `discovery-policies.html`, `discovery-app-detection.html`, `encrypted-traffic-eve.html`; AD `correlation-policies.html` |
| 2.4, 2.6 | DC `objects-object-mgmt.html`, `access-intrusion.html`; the Snort 3 guide above; `…/td/docs/security/secure-firewall/snort3-inspectors/snort-3-inspector-reference.html` |
| 2.5 | DC `interfaces-settings-platform.html`, `objects-certs.html`, `network-policies-nat.html`, `network-policies-qos.html`, `ztna-overview.html`, `secure-connections-s2s.html`, `secure-connections-remote-access.html`; AD `health-health.html` |
| 3.1, 3.3 | AD `health-troubleshoot.html` (packet capture, Packet Tracer); the two tech notes of §3; `…/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense.html` |
| 3.2, 3.4 | AD `health-dashboards.html`, `report-reports.html`, `analysis-unified-events.html`, `analysis-network-map.html` |
| 4.1, 4.2 | DC `advanced-access-file.html` |
| 4.3 | DC `advanced-access-tid.html` |
| 4.4, 4.7, 4.8 | AD `analysis-external-tools.html`; `…/td/docs/security/secure-firewall/integrations/xdr/secure-firewall-threat-defense-and-xdr-integration-guide.html` (dated September 16, 2024); `…/td/docs/security/secure-firewall/integrations/consolidated-integration-guide/integration-overview.html` |
| 4.5, 4.6 | DC `identity-ise.html`, `identity-pxgrid.html`; AD `correlation-remediations.html` |
| API (not in the topics) | `…/td/docs/security/firepower/10-1/API/REST/secure_firewall_management_center_rest_api_quick_start_guide_10_1.html` |

The topic-to-page mapping is mine, from the chapter titles and tables of contents; the chapters were not read in full.

## Remaining doubts

- **Languages:** the exam page and the LN page say "English"; the certification page and the exam list say "English, Japanese". French is not offered either way (Certidrill: English only).
- **Specialist name:** "Securing Networks with Cisco Firewalls" (exam and certification pages) against "Network Security Firewalls" (LN page). Use the exam page's name.
- **3.5.a:** the exam says Security Cloud Control Firewall Management was "formerly Cloud-delivered Firewall Management Center"; Cisco's documentation says it was formerly Cisco Defense Orchestrator (§3).
- **Which release to write for:** the exam names none. The exam's author says version 10; the suggested release is 7.6.6. Write for 10.x, and avoid questions whose answer is a menu path or a default that changed in 10.0 or 10.1 (EVE modes and thresholds, menus).
- 10.1.5 came out on 2026-12-16; the support page's version filter still stops at 10.1.1. The guides fetched are titled "10.x".
- **4.8 "AI-driven threat intelligence"** and **4.6 "Rapid Threat Containment"**: the 10.x chapters I read do not use either name; my mappings in §3 are readings, not Cisco statements.
- The new SNCF course was announced for December 2026; the course page address I guessed from the pattern of the old ones (`…/training/courses/sncf.html`) was 404 on 2026-12-22. Recheck, since its outline would settle several scope questions.
- The rewordings listed as "not in the release notes" in §2 come from my comparison of the two PDFs. The release notes also number 3.5 differently (they keep the struck-out Cisco Defense Orchestrator as 3.5.a) and miss "as" in 2.5.b. The saved PDF text is the reference.
- Next SNCF version: none announced on 2026-12-22; the "not before about late March 2027" date in §0 is an inference.
