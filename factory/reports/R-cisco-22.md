# R-cisco-22 — Official facts and exam topics for 300-740 SSCA (CCNP Security concentration exam, formerly SCAZT)

Research date: 2026-12-22. Pages and PDFs were read on that date, except where a row says otherwise.
Method: certification pages (exam page, exam list, CCNP Security page, retired exams, roadmaps, SSCA topics page, release notes, blog Q&A) are the copies downloaded the same day for R-cisco-19, or on 2026-12-15 for R-cisco-8, 9 and 15. The other `www.cisco.com` pages were read with WebFetch, one at a time; other sites with `curl` or headless Chromium.
**Caution on quotes:** WebFetch returns extracts chosen by a tool, not the raw page. Quotes marked **[WF]** must be checked on the page before being copied into content. **[WS]** = seen only in a web search result, page not opened.
**Access refused, not worked around:** `www.cisa.gov` (403), `lantern.splunk.com` (403).

| Exam | File | Source PDF |
|---|---|---|
| 300-740 SSCA v2.0 | `factory/sources/cisco/300-740-v2.0.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-740-SSCA-v2.0-1.pdf |

Verified: the PDF was downloaded again and is identical to the copy of R-cisco-19; the saved text is its unchanged `pdftotext -layout` output. PDF created 2026-08-07, 3 pages. It is the "Download the SSCA exam topics PDF" link of the Learning Network (LN) page, and the five weights match that page.
The retired v1.0 PDF was read for §2 and not saved under `factory/sources/`: https://learningcontent.cisco.com/documents/marketing/exam-topics/300-740-SCAZT-v1.0.pdf (created 2023-04-13, 3 pages).

## Certidrill code: `ssca`

Title, code and acronym confirmed: "300-740 SSCA / Designing and Implementing Secure Cloud Access for Users and Endpoints" (exam page). Only the acronym changed.

## 0. Versions (step 1)

**Current version: v2.0, first test date 2026-08-27. No newer version, renaming or retirement is announced.** A candidate sits v2.0 on 2026-12-22, and still v2.0 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Security tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps | "300-740 SSCA v2.0 / Updated August 27, 2026 and acronym changed from SCAZT to SSCA. / Exam Topics". No release notes are linked for this exam. |
| LN topics page: https://learningnetwork.cisco.com/s/ssca-v2-exam-topics | "NOTE: On August 27, 2026, the former acronym SCAZT has changed to SSCA."; "Official SSCA training will be available January 2027." |
| Blog, 2026-08-27: https://blogs.cisco.com/learning/cisco-security-certification-updates-your-questions-answered | "August 26, 2026 / Last day to test on all current exam versions"; "August 27, 2026 / First day to test on all new exams, including SCOR v2.0 and SSCA (formerly SCAZT) v2.0"; "The exam number and title are unchanged"; "The new focus: SSCA concentrates on SSE and Cisco Secure Access, getting endpoints and users, wherever they are, to the applications they need, securely." |
| Blog, March 2026: https://blogs.cisco.com/learning/ccnp-security-news-march-2026 | "The v1.0 version of this exam was heavily focused on the architectural framework"; "The v2.0 update is a strategic pivot from theory to execution". It still says "SCAZT v2.0", as do other pages written before August 2026. |
| LN blog: https://learningnetwork.cisco.com/s/blogs/a0DQO000004N0jN2AS/cisco-ccnp-security-gets-a-major-upgrade-what-you-need-to-know | "UPDATED August 27, 2026 - The updated CCNP Security certification exams are available for testing. Also, the acronym SCAZT has changed to SSCA." |
| Release notes: https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Security_v1.2_and_v2.0_Release_Notes.pdf | "This exam has major blueprint changes coming end of March 2026 / 300-740 …". They do not list the changes. |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ssca.html | Heading "300-740 SSCA". No version, date or retirement notice. |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "CCNP Security / 300-740 SSCA / … / English". No other version. |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | No line for 300-740. |
| Cisco Press updates page (copy of 2026-12-15) | R-cisco-8 found only CCNA news there. |

- **v1.0 (SCAZT):** last test date 2026-08-26. Any book or course named SCAZT covers v1.0.
- **Next version:** none found. Roadmaps FAQ: 3 months' notice for a minor update, 6 for a major one; typical Security cycle "Q1: New blueprints published / Q2: Updated exam go live" (R-cisco-8 §0). So no change before about 2027-03-22, and a major one not before about 2027-06-22. Inference, not a Cisco statement.

## 1. Facts (v2.0)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing and Implementing Secure Cloud Access for Users and Endpoints v2.0 (300-740 SSCA) | PDF title |
| Description | "Designing and Implementing Secure Cloud Access for Users and Endpoints v2.0 (SSCA 300-740) is a 90-minute exam associated with the CCNP Security Certification. This exam certifies a candidate's knowledge of zero-trust frameworks, identity management with Cisco Duo, and the deployment of policies through SSE, ZTNA, and microsegmentation. The exam evaluates skills in cloud operations, including viability, telemetry analysis, and the integration of Cisco Secure Access with XDR and Splunk." | PDF ("viability" is in the original; probably "visibility") |
| **Stale description** | Exam page and CCNP Security page still describe v1.0: "cloud security architecture, user and device security, network and cloud security, application and data security, visibility and assurance, and threat response". **Use the PDF.** | exam page |
| Duration | 90 minutes | exam page "Duration / 90 minutes" |
| Languages | **English only. Not offered in French.** | exam page "Languages / English"; same on the LN page, exam list and CCNP Security page |
| Price | US$300 or Cisco Learning Credits | exam page "$US300, or use Cisco Learning Credits" |
| Question formats | performance-based, multiple choice, drag-and-drop | LN page "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." |
| Number of questions, passing score | **not published** (exam page, certification page, LN page, PDF) | — |
| Results | pass/fail | CCNP Security page "Grading is pass/fail and results are available online within 48 hours" |
| First / last test date | 2026-08-27 / not announced | §0 |
| What it earns | A specialist certification and the concentration requirement of **CCNP Security** (core 350-701 SCOR) | LN page "Passing this exam earns you the Cisco Certified Specialist - Security Secure Cloud Access certification and satisfies the concentration exam requirement for the CCNP Security certification." The exam page text says "Cisco Certified Specialist - Secure Cloud Access". |
| Prerequisites | None | CCNP Security page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | same page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN scheduling link to `https://home.pearsonvue.com/cisco` (R-cisco-8 §1; not reopened) |

**29 topics x.y and 21 lettered sub-topics** (my count):

| Domain | Weight | Topics | Lettered |
|---|---|---|---|
| 1.0 Concepts | 10% | 1.1–1.6 (6) | 1.3.a–d, 1.4.a–c (7) |
| 2.0 Identity | 20% | 2.1–2.6 (6) | under 2.6 (2) |
| 3.0 Policies | 30% | 3.1–3.7 (7) | under 3.6 (2), 3.7.a–e (5) |
| 4.0 Access | 30% | 4.1–4.6 (6) | 4.5.a–b, 4.6.a–c (5) |
| 5.0 Operations | 10% | 5.1–5.4 (4) | — |

Notes on the text:
- **Numbering errors in the PDF:** the sub-topics of 2.6 are printed "2.5.a SCIM", "2.5.b SAML"; those of 3.6 are printed "3.5.a", "3.5.b". Attach them to 2.6 and 3.6.
- Wording slips to keep only in verbatim quotes: "attacker, tactics, and techniques" (1.2), "such AI Access" (3.4), "Data Loss Protection" (4.3; the product says Data Loss Prevention), "Thousand Eyes" (4.6.b), "SDWAN" (3.6.b), "multi-cloud defense" (1.3.b; may mean the product or the idea).
- Verbs: "Configure" 2.5, 2.6 and all of domain 4; "Implement" 2.2–2.4; "Determine" 3.6, 3.7; "Interpret" 5.2, 5.3; "Integrate" 5.4; "Select" 1.2, 5.1; "Describe" for the rest.
- **Not named:** Umbrella, Hypershield, SAFE, OIDC, FIDO2, passkeys, Isovalent, Secure Endpoint, Secure Malware Analytics, Secure Network Analytics, Secure Cloud Analytics, Splunk Cloud, Secure Application, Security Cloud Control, KMS. Multicloud Defense is at most alluded to (1.3.b).

## 2. Differences and shared topics (step 4)

No newer version exists, so the useful comparison is v1.0 (SCAZT) → v2.0. Cisco publishes no change list: **the mapping is mine**, from the two PDFs. v1.0 had 6 domains, 30 topics and 30 lettered sub-topics.

**Domains:** v1.0 = Cloud Security Architecture 10%, User and Device Security 20%, Network and Cloud Security 20%, Application and Data Security 25%, Visibility and Assurance 15%, Threat Response 10%. v2.0 = Concepts 10%, Identity 20%, Policies 30%, Access 30%, Operations 10%.

**Removed** (do not teach as exam content)
- 1.1 Cisco Security Reference Architecture; 1.2 integrated architecture use cases, including "Cisco SecureX telemetry and orchestration".
- 1.4, 1.5 the **SAFE** framework, key, Places in the Network, Secure Domains; **DISA** in 1.3.
- 2.4 **OIDC** (only SAML and SCIM remain named).
- 3.1.c protocol blocking, 3.1.d direct internet access, 3.1.f reverse proxy; the **ASA** in 3.4.b.
- 5.2 automation use cases; 5.3 OpenTelemetry and Secure Network Analytics; all of 5.5 (Secure Network Analytics, Secure Cloud Analytics, Secure Cloud Insights, Security Analytics and Logging); firewall logs, Duo and **Umbrella** as verification tools in 5.6.
- **All of domain 6, Threat Response** (contain, report, remediate, reinstantiate; response automation; audit reports). The blog says the old exam mixed two personas, cloud access and incident response.

**Added**
- 1.3.d shared responsibility; 1.4 cloud operations (visibility, infrastructure, consumption models); 1.5 private cloud, VMware, Kubernetes; **1.6 eBPF, Cilium, Tetragon**.
- **2.1 identity intelligence**; phishing-resistant MFA and "Cisco Duo" by name (2.3); **SCIM** (2.6).
- 3.1 encryption in transit and at rest; 3.2 IPS, DLP and malware protection for private access; **3.3 AI Defense; 3.4 AI Access and AI Guardrails**; Meraki and Catalyst as SD-WAN devices (3.6.b); 3.7.c–e vulnerability assessment, discovery, policy lifecycle.
- **Domain 4 as configuration work in Secure Access**: 4.1 DNS security, 4.2 SWG, 4.3 DLP, 4.4 CASB, 4.5 resource connectors, IPsec backhaul and branches, 4.6.a VPNaaS with ISE RADIUS, 4.6.b experience monitoring, 4.6.c ZTA with QUIC and MASQUE.
- 5.3 Secure Access dashboards; 5.4 integration with XDR and Splunk Enterprise.

**Kept or reworded**

| v1.0 | v2.0 |
|---|---|
| 1.3 NIST, CISA, DISA | 1.1 NIST SP 800-207 and CISA ZTMM v2.0, precisely |
| 2.1; 2.3; 2.5 | 2.2; 2.4; 2.5: same text |
| 2.2 MFA | 2.3 (phishing resistant, Duo) |
| 2.4 SAML/SSO and OIDC with an IdP | 2.6 SSO and provisioning (SCIM, SAML) |
| 3.1.a URL filtering, web and DNS layers | 4.1, 4.2 ("Determine" → "Configure") |
| 3.1.b app control, 3.2 SaaS applications | 4.4 CASB |
| 3.1.e, 4.3 WAF and DDoS | 3.5 |
| 3.3 VPN or application-based remote access | 4.6 |
| 3.4 SSE; Secure Firewall (FTD and ASA) | 3.6 SSE; SD-WAN devices (FTD, Meraki, Catalyst) |
| 4.1, 4.2 MITRE ATT&CK, cloud attack tactics | 1.2 ATT&CK for IdPs, SaaS, IaaS |
| 4.4 Secure Workload | 3.7 (two sub-topics → five) |
| 4.5 AWS, Azure, Google Cloud policies | 1.3 ("Determine" → "Describe") |
| 5.4 Validate traffic flow and telemetry reports | 5.2 Interpret |
| 5.1 XDR, 5.3 SIEM | 5.4 |
| 5.7 application dependencies | 3.7.d |

### Topics shared with SCOR v2.0 and SISE v1.2 (my reading)

**No SSCA topic has the same wording as a SCOR or SISE topic.** Same subject:

| SSCA v2.0 | SCOR v2.0 | SISE v1.2 |
|---|---|---|
| 1.1 zero trust frameworks | 1.8 | — |
| 1.3, 1.4 public cloud, shared responsibility, service models | 3.1, 3.2, 3.3, 3.4 | — |
| 1.5 VMware, Kubernetes | 3.7 (container orchestration) | — |
| 1.6 eBPF, Cilium, Tetragon | 3.6 (eBPF only) | — |
| 2.1 identity intelligence | 6.7 (CII) | — |
| 2.2 certificates | 1.5, 6.3 | 2.2.c, 2.3, 2.4, 5.3 |
| 2.3 MFA with Duo | 6.7 | 2.2.d |
| 2.4 endpoint posture | 5.3, 6.1, 6.2 | 6.1–6.3 (posture in ISE, not in Secure Access) |
| 2.5, 2.6 SAML, SSO, SCIM | 6.7 (SSO) | — |
| 3.1 encryption | 1.5, 1.6 | — |
| 3.2 IPS, DLP, malware | 2.8, 4.3, 4.4 | — |
| 3.4 AI Access, AI Guardrails | 4.4 (AI guardrails) | — |
| 3.6 SSE, SD-WAN devices | 2.8, 4.1 | — |
| 3.7 Secure Workload | 3.4 | 2.6 (TrustSec, another method) |
| 4.1–4.4 DNS, SWG, DLP, CASB | 3.3, 4.2, 4.4 | — |
| 4.5, 4.6 private access | 2.9 (VPN on FTD), 4.3 | 2.7, 4.3, 7.1 (RADIUS, CoA) |
| 5.2–5.4 telemetry, XDR, Splunk | 2.2, 3.5, 6.6, 6.8 | — |

**No real counterpart, new material needed:** 3.3 (AI Defense), 3.5 (WAF and DDoS), 4.5.a (resource connectors), 4.6.b (experience monitoring), SCIM, Cilium and Tetragon, 5.3. SCOR stays general on Secure Access (4.2, 4.3), while SSCA configures each function.

## 3. Names and versions checked (step 5)

`P` = `https://www.cisco.com/site/us/en/products/security/`. `CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`. Versions change: do not write them into exam content.

### 3.1 Secure Access and Umbrella

| Name in topics | What it means today | Page |
|---|---|---|
| "Cisco Secure Access" | **Cisco Secure Access**, Cisco's SSE. Packages: "Secure Internet Access (SIA) … (includes DNS Defense capability)", "Secure Private Access (SPA)", "DNS Defense"; each "Essentials" or "Advantage" [WF]. Activated through Cisco Security Cloud Control. | https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html ("Updated:November 17, 2026"); `CSA`introduction-secure-access-intro/welcome_to_cisco_secure_access.html |
| "AI Access" (3.4) | Secure Access capability for employees' use of **third-party** AI: "Enables employees to safely use generative AI applications and model repositories" [WF]. It includes AI Supply Chain Risk Management and MCP inspection. | data sheet above |
| "AI Guardrails" (3.4) | "Establishes guardrails to mitigate toxic content and prompt injection attacks from popular LLMs" [WF]. **Configured inside DLP:** topic "Add an AI Guardrails Rule to the Data Loss Prevention Policy", with "AI Guardrails Data Classifications". | data sheet; `CSA`ai-guardrails-data-classification-intro/manage-ai-guardrail-classifications.html; https://securitydocs.cisco.com/docs/csa/olh/118847.dita |
| "AI Defense" (3.3) | **Cisco AI Defense, a separate product** for AI applications the organization **builds**. Components in the data sheet: AI Inventory, AI Supply Chain Risk Management, AI Red Teaming, AI Runtime Protection [WF]. Older texts list AI Access inside AI Defense: do not test that boundary. | https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html ("Updated:October 26, 2026"); user guide https://securitydocs.cisco.com/docs/ai-def/user/97384.dita |
| DNS security, SWG, DLP, CASB (4.1–4.4) | All in Secure Access. Rules are "Internet Access Rules" and "Private Access Rules"; DLP has real-time, SaaS API, email, endpoint and AI Guardrails rules. CASB functions are spread over App Risk Profiles, SaaS API DLP, Cloud Malware Protection and app reports. | `CSA`access-policies-intro.html, `internet-access-rules-intro.html`, `data-loss-prevention-intro.html`, `app-risk-profiles-intro.html`, `cloud-malware-protection-intro.html` |
| "Resource connector or IPsec backhaul" (4.5.a) | "Resource Connectors and Connector Groups"; "Network Tunnel Groups" for IPsec | `CSA`resource-connectors-groups-intro.html; `CSA`manage-network-infrastructure-intro/manage-network-tunnel-groups.html |
| "Branch connectivity" (4.5.b) | Network tunnels by device; Catalyst SD-WAN and Meraki SD-WAN integrations | `CSA`network-tunnels-by-device-intro.html; `CSA`secure-access-integrations-intro/integrate-catalyst-sd-wan.html |
| "VPN as a service with ISE as a RADIUS server" (4.6.a) | VPNaaS in Secure Access. Tech note "Configure Secure Access for RA-VPNaaS with Duo SSO and Posture Assessment with ISE": the RADIUS group needs authorization, and CoA mode for posture [WS]. **Different subject:** the ISE integration through pxGrid Cloud shares SGTs; "RA-VPNs do not receive SGT mappings directly through RADIUS" [WF]. | https://www.cisco.com/c/en/us/support/docs/security/secure-access/221887-configure-secure-access-for-ra-vpnaas-wi.html; `CSA`vpns-and-proxies-intro/manage-virtual-private-networks.html; `CSA`secure-access-integrations-intro/integrate-ise.html |
| "Digital experience monitoring using Thousand Eyes" (4.6.b) | **Experience Insights** in Secure Access, "integrated with Cisco ThousandEyes" [WF]. "The final hop to the application is viewable for organizations with a ThousandEyes Essentials or Advantage license." [WF] | `CSA`experience-insights-intro/about-experience-insights.html ("December 17, 2026") |
| "Zero-trust access (clientless and client-based)" (4.6.c) | Documentation terms: **browser-based** and **client-based** Zero Trust Access. "Utilizes QUIC and MASQUE protocols" [WF, data sheet]. Fallback to HTTP/2 when QUIC is blocked [WS]; requirements list TCP and UDP 443 [WS]. Client-based access needs enrollment (SAML or certificate). | `CSA`zero-trust-access-intro/manage-client-based-zta-overview.html; `CSA`network-requirements-intro/zero-trust-network-requirements.html; https://www.cisco.com/c/dam/en/us/products/collateral/security/secure-access/universal-ztna-handbook.pdf |
| (not named) **Umbrella** | **Being replaced by Secure Access.** "The last day to order the affected product(s) is January 31, 2027. The last day to renew or add to an existing subscription is January 31, 2028."; end of support January 2029. DNS customers move to "Secure Access – DNS Defense", SIG customers to Secure Access. It is a migration, not a rename. | https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html (R-cisco-18 copy) |
| Roaming module | **Trap: the client module keeps the Umbrella name.** Secure Access help: "the Cisco Secure Client with the Umbrella (Roaming Security) module" [WF]. The feature is "Internet Security on Cisco Secure Client". The old standalone Umbrella Roaming Client has an end-of-life notice (2024-04-01). | `CSA`internet-security-secure-client-intro.html |

### 3.2 Identity

| Name in topics | What it means today | Page |
|---|---|---|
| "Cisco Duo" | **Cisco Duo, now also an identity provider**: "Duo isn't just a multi-factor authentication product any more". Duo Directory hosts users. Duo SSO is "a cloud-hosted SAML 2.0 identity provider (IdP) and OIDC provider (OP)". Older material presenting Duo as a second factor only is out of date. | https://duo.com/docs/duo-directory; https://duo.com/docs/sso |
| Phishing-resistant MFA (2.3) | Passkeys (platform authenticators, FIDO2 security keys). "Proximity verification also qualifies as phishing-resistant authentication because it includes cryptographic origin binding through Duo Desktop." "Standard Duo Push does not protect against phishing proxy attacks." **Verified Duo Push alone (typed code) is not in that category.** | https://duo.com/docs/authentication-methods-security-guide; https://duo.com/docs/passwordless |
| Device trust, posture (2.4, 2.5) | Duo Desktop, Trusted Endpoints, Duo policies; in Secure Access, posture profiles for ZTA and for VPN | https://duo.com/docs/duo-desktop; https://duo.com/docs/trusted-endpoints; `CSA`zero-trust-access-intro/manage_zero_trust_access_posture_profiles.html |
| "identity intelligence across IDPs" (2.1) | **Cisco Identity Intelligence (CII)**, "a multi-sourced, vendor-agnostic solution that works across your existing identity stack", included in Duo Advantage and Premier. The Duo feature is "Duo Identity Security … powered by Cisco Identity Intelligence". Secure Access uses its user trust level. **Its documentation is still on the domain of the acquired company:** `docs.oort.io`. | https://duo.com/docs/identity-security; https://docs.oort.io/; `CSA`secure-access-integrations-intro/integrate-cisco-identity-intelligence.html |
| SCIM (2.6) | Duo Automated Provisioning, "using SCIM" (users and groups to SAML and OIDC applications); inbound and outbound SCIM 2.0 | https://duo.com/docs/automated-provisioning |
| Duo with Secure Access | "Cisco Secure Access with Duo SSO" and a separate guide for Secure Access VPN | https://duo.com/docs/sso-cisco-secure-access; https://duo.com/docs/sso-cisco-secure-access-vpn (link seen, not opened) |
| "Cisco Secure Client" | Cisco Secure Client (including AnyConnect), 5.1.22.661 of 2026-12-21. AnyConnect 4.x: end of support 2027-03-31. Modules include Zero Trust Access, Umbrella Roaming Security, ISE Posture, Secure Firewall Posture (formerly HostScan), Network Visibility Module, ThousandEyes Endpoint Agent. | https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/release/notes/release-notes-cisco-secure-client-5-1.html |
| "ISE" | Cisco Identity Services Engine, current release 3.5 | R-cisco-9 §3 (2026-12-15) |

### 3.3 Workloads, firewalls and cloud

| Name | Status today | Page |
|---|---|---|
| "Cisco Secure Workload" (3.7) | Current (formerly Tetration). Release **4.0** for SaaS and on-premises (4.0.5.5, 2026-11-02). Cisco's Security Help Center still links to the 3.10 guides: use the 4.0 ones. | https://www.cisco.com/c/en/us/support/security/tetration/products-release-notes-list.html; https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/landing-page/secureworkload_docs.html |
| "multi-cloud defense" (1.3.b) | Product: **Cisco Multicloud Defense**, current: controller 26.12 (2026-12-15), recommended gateway 25.02-12 (2026-12-04); AWS, Azure, GCP, OCI [WF]. The June 2026 end of sale concerned the old **CDO-SEC-SUB licence**, replaced by separate subscriptions, not the product. **Trap for 3.3 and 3.5:** "Support for features such as AI Guardrail and L7 Denial-of-Service is being deprecated." (controller 26.08, 2026-09-01) [WF]. Its Web Application Firewall remains. | https://www.cisco.com/c/en/us/td/docs/security/cdo/multicloud-defense/release_notes/cisco-multicloud-defense-release-notes/m-controller-and-gateway-releases.html; https://www.cisco.com/c/en/us/products/collateral/security/firewalls/defense-orchestrator-saas-license-cdo-sec-sub-eol.html |
| "Cisco Secure Firewall (FTD)" (3.6.b) | Cisco Secure Firewall Threat Defense, version 10.x; virtual versions run in public clouds. The ASA is no longer in this topic. | R-cisco-15 §3 (same day) |
| "Meraki", "Catalyst" (3.6.b) | Meraki MX (Meraki SD-WAN); Cisco Catalyst SD-WAN | R-cisco-12 §3; `CSA`secure-access-integrations-intro.html |
| "Cilium", "Tetragon" (1.6) | Open-source eBPF projects. Cilium: networking and network policy, with Hubble for observability (documentation 1.20.6). Tetragon: "eBPF-based Security Observability and Runtime Enforcement". Commercial versions come from **Isovalent, part of Cisco**: Isovalent Enterprise Platform, Isovalent Runtime Security. | https://docs.cilium.io/en/stable/overview/intro/; https://tetragon.io/docs/overview/; https://isovalent.com/ |
| (not named) Hypershield | Cisco Hypershield, separate product, generally available since 2026-08-21 (v10.0.0.0). Its Tesseract agent builds on Tetragon [WS]. | R-cisco-20 §3; https://www.cisco.com/c/en/us/products/collateral/security/hypershield/hypershield-so.html |
| VMware, Kubernetes (1.5) | VMware vSphere, documentation now at **Broadcom** (9.0 and 8.0); Kubernetes documentation 1.38 | https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0.html; https://kubernetes.io/docs/concepts/overview/ |

### 3.4 Operations

| Name | Status today | Page |
|---|---|---|
| "Cisco XDR" (5.4) | Current, 2.80 (2026-12-16). The Secure Access integration uses an API key and offers Investigate, Reports, Deployments and Policies. | https://docs.xdr.security.cisco.com/Content/Integrations/cisco-secure-access-integration.htm |
| "Splunk Enterprise" (5.4) | Splunk Enterprise 10.9; Splunk Cloud Platform is the hosted version. **Secure Access has its own pair: "Cisco Secure Access App for Splunk" (Splunkbase 5558) and "Cisco Secure Access Add-On for Splunk" (7569)**, which reads logs exported to an AWS S3 bucket. Push Security Events is a second route, by webhook. **Trap:** the "Cisco Security Cloud" app (7404), right for Secure Firewall, does not list Secure Access among its products. | https://help.splunk.com/en/splunk-enterprise/release-notes-and-updates/release-notes; https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-add-on-for-splunk/; https://developer.cisco.com/docs/cloud-security/secure-access-api-reference-admin-splunk-push-security-events-overview/ |
| "Thousand Eyes" (4.6.b) | Cisco ThousandEyes, Endpoint Agents | https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents |
| (v1.0 only) Secure Cloud Analytics | **"Cisco Secure Cloud Analytics (now part of Cisco XDR)"**, "Not Orderable", end of sale 2023-11-13 | https://www.cisco.com/c/en/us/support/security/stealthwatch-cloud/series.html |
| (not named) Secure Application | A feature of **Splunk AppDynamics** (formerly Cisco AppDynamics): "Splunk AppDynamics with Secure Application" | https://help.splunk.com/en/appdynamics-saas/application-security-monitoring |

### 3.5 Frameworks and standards

| Name | Current version | Page |
|---|---|---|
| NIST SP 800-207 (1.1) | August 2020, final. SP 800-207A adds cloud-native applications in multicloud environments. | https://csrc.nist.gov/pubs/sp/800/207/final; `…/207/a/final` |
| CISA Zero Trust Maturity Model v2.0 (1.1) | v2.0 (April 2023), five pillars, four stages; no later version found [WS; the site refused direct access] | https://www.cisa.gov/zero-trust-maturity-model |
| MITRE ATT&CK, cloud (1.2) | v20.1 (R-cisco-17). Cloud matrix platforms: **Office Suite, Identity Provider, SaaS, IaaS**. **Tactics "Stealth" and "Defense Impairment" replace "Defense Evasion"**, and prompt injection now appears as a technique. | https://attack.mitre.org/matrices/enterprise/cloud/ |
| SAFE | named in v1.0 and SCOR 1.9, **not in SSCA v2.0**; not checked | — |
| SAML 2.0 (2.5, 2.6) | OASIS standard | https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html |
| SCIM 2.0 (2.6) | RFC 7643, RFC 7644 (updated by RFC 9865 and RFC 9967) | https://www.rfc-editor.org/info/rfc7644/ |
| OIDC (not named) | OpenID Connect Core 1.0, errata set 2 | https://openid.net/specs/openid-connect-core-1_0.html |
| FIDO2 (not named) | W3C WebAuthn plus FIDO Alliance CTAP. **WebAuthn Level 3 is a W3C Recommendation, dated 2026-08-25**; Level 4 is a draft. | https://www.w3.org/TR/webauthn-3/; https://fidoalliance.org/specifications/ |
| MASQUE, QUIC (4.6.c) | RFC 9298 (UDP in HTTP), RFC 9484 (IP in HTTP); QUIC RFC 9000 | https://www.rfc-editor.org/info/rfc9298/; `…/rfc9484/`; `…/rfc9000/` |
| TLS (3.1) | TLS 1.3 is now **RFC 9846**: "This RFC is now obsolete, see RFC 9846" (page of RFC 8446) | https://www.rfc-editor.org/info/rfc8446/ |
| Phishing-resistant authentication | NIST SP 800-63B-4 (July 2025) | https://csrc.nist.gov/pubs/sp/800/63/b/4/final |

### 3.6 Cloud provider services implied by 1.3, 1.4, 3.1 and 3.5

| Function | AWS | Azure | Google Cloud |
|---|---|---|---|
| Network filtering | security groups (and network ACLs) | network security groups | VPC firewall rules (Cloud NGFW) |
| Web application firewall | AWS WAF | Azure Web Application Firewall | Google Cloud Armor |
| DDoS protection | AWS Shield | Azure DDoS Protection | Google Cloud Armor |
| Keys | AWS KMS | Azure Key Vault | Cloud KMS |
| Posture | AWS Security Hub CSPM (**"Security Hub" is now a wider service**) | Microsoft Defender for Cloud | Security Command Center (**Enterprise tier "will shut down on May 21, 2027"**) |
| Identity | IAM | Microsoft Entra ID, Azure RBAC | IAM |
| Monitoring | CloudWatch, CloudTrail | Azure Monitor | Cloud Monitoring, Cloud Logging |
| Shared responsibility | Shared Responsibility Model | Shared responsibility in the cloud | "Shared responsibilities and shared fate" |

Pages: §4. The topics name the three providers but none of these services: keep them to "Describe" level.

**Retired, ending or renamed around the topics:** Umbrella (end of sale 2027-01-31); Secure Cloud Analytics (in XDR); SecureX (gone since 2024); AnyConnect 4.x (end of support 2027-03-31); CDO-SEC-SUB licence; AI Guardrail and L7 DoS features of Multicloud Defense; RFC 8446; ATT&CK "Defense Evasion". No product named in the v2.0 topics is retired.

## 4. Documentation hosts (step 6)

`isDocsUrl` was run for the cisco entry of `lib/vendors.ts` on each URL. **The file was modified by someone else at 21:26 UTC, during this task** (additions for ENCC): the results are those of the version of 21:27 UTC. I did not edit it.

### 4.1 Accepted

| Host | What for (topics) | Example URL that answers |
|---|---|---|
| `www.cisco.com` | **Secure Access help (domain 4, 3.2, 3.4, 5.3)**, Secure Client, Secure Workload, Multicloud Defense, AI Defense data sheet | pages of §3 |
| `securitydocs.cisco.com` | same Secure Access help (`/docs/csa/olh/…`), AI Defense user guide, resiliency guides | https://securitydocs.cisco.com/secure-access-sub-landing-page |
| `developer.cisco.com` | Secure Access APIs, Splunk guides (5.4), AI Defense API (3.3) | https://developer.cisco.com/docs/cloud-security/; https://developer.cisco.com/docs/ai-defense-inspection/introduction/ (need a browser: `curl` gets the home page) |
| `docs.xdr.security.cisco.com` | XDR integration (5.4) | §3.4 |
| `docs.manage.security.cisco.com` | Multicloud Defense guide (1.3.b, 3.5) | https://docs.manage.security.cisco.com/multicloud/c-ingress.html |
| `duo.com` (`/docs/`) | domain 2 | §3.2 |
| `help.splunk.com` | Splunk (5.4) | §3.4 |
| `docs.thousandeyes.com` | 4.6.b | §3.4 |
| `documentation.meraki.com` | Meraki side of 3.6.b, 4.5.b | https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Solution_Overview/Secure_Connect_to_Secure_Access_Manual_Migration_Guide (link seen, not opened) |
| `ebpf.io`, `kubernetes.io` (`/docs/concepts/`) | 1.5, 1.6 | https://ebpf.io/what-is-ebpf/; https://kubernetes.io/docs/concepts/services-networking/network-policies/ |
| `csrc.nist.gov`, `attack.mitre.org`, `www.cisa.gov` | 1.1, 1.2 | §3.5 (`www.cisa.gov` refuses automated access) |
| `www.rfc-editor.org`, `www.w3.org` (`/TR/`) | SCIM, QUIC, MASQUE, TLS, WebAuthn | §3.5 |
| `docs.aws.amazon.com` (`/vpc/`, `/iam/`, `/awscloudtrail/`, `/network-firewall/`), `aws.amazon.com` (`/compliance/`) | 1.3, 1.4 | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html; https://aws.amazon.com/compliance/shared-responsibility-model/ |
| `learn.microsoft.com` (`/en-us/azure/virtual-network/`, `/en-us/azure/security/fundamentals/`, `/en-us/azure/azure-monitor/fundamentals/`, `/en-us/entra/`) | 1.3, 1.4, 2.6 | https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview; https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility; https://learn.microsoft.com/en-us/entra/identity/app-provisioning/use-scim-to-provision-users-and-groups |
| `docs.cloud.google.com` (`/firewall/docs/`, `/architecture/`, `/logging/docs/`) | 1.3, 1.4 | https://docs.cloud.google.com/firewall/docs/firewalls; https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate |

### 4.2 Not accepted: complete list

**Hosts not accepted at all**

| Host | Reason (topics) | Example URL | Advice |
|---|---|---|---|
| `docs.cilium.io` | Cilium, network policy, Hubble (1.6, named) | https://docs.cilium.io/en/stable/overview/intro/ | **add** |
| `tetragon.io` | Tetragon, tracing policies, enforcement (1.6, named) | https://tetragon.io/docs/overview/ | **add**, `/docs/` |
| `docs.oort.io` | Cisco Identity Intelligence knowledge base: checks, posture scores, user trust level (2.1) | https://docs.oort.io/ | **add**; Cisco's own documentation despite the domain, which may change |
| `techdocs.broadcom.com` | VMware vSphere (1.5, named) | https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0.html | add, `/us/en/vmware-cis/` |
| `fidoalliance.org` | FIDO2, CTAP, phishing-resistant MFA (2.3) | https://fidoalliance.org/specifications/ | add, `/specifications/` |
| `openid.net` | OIDC, context only: no longer in the topics (2.6) | https://openid.net/specs/openid-connect-core-1_0.html | optional, `/specs/` |
| `splunkbase.splunk.com` | pages of the Secure Access app and add-on (5.4) | https://splunkbase.splunk.com/app/7569 | not needed: DevNet guides cover them |
| `isovalent.com` | commercial Cilium and Tetragon (1.6) | https://isovalent.com/blog/post/isovalent-runtime-security-1-20 | not needed; `docs.isovalent.com` requires a login |
| `help.okta.com` | example of a third-party IdP with SCIM (2.6) | https://help.okta.com/en-us/content/topics/apps/apps_app_integration_wizard_scim.htm | not needed: Duo and Entra ID suffice |
| `lantern.splunk.com` | Secure Access use case linked by DevNet (5.4) | none: 403 | do not add: cannot be checked |
| `community.cisco.com` | "What's New" and release notes of Secure Access, linked by the help center | https://community.cisco.com/t5/secure-access-announcements/tkb-p/secure-access-announcements (not opened) | do not add: forum |
| `umbrella.cisco.com` | Umbrella to Secure Access upgrade page | R-cisco-18 copy | not needed: use the end-of-life notice |
| `blogs.cisco.com` | certification and product news | §0 | not needed |

**Paths missing on hosts that are already accepted**

| Host and path | Reason (topics) | Example URL |
|---|---|---|
| `docs.oasis-open.org` `/security/saml/` | **SAML 2.0 (2.5, 2.6, named)** | https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html |
| `docs.aws.amazon.com` `/waf/` | AWS WAF and AWS Shield (3.5) | https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html |
| `docs.aws.amazon.com` `/kms/` | encryption at rest (3.1) | https://docs.aws.amazon.com/kms/latest/developerguide/overview.html |
| `docs.aws.amazon.com` `/securityhub/` | posture and compliance (1.3.c) | https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub-v2.html |
| `docs.aws.amazon.com` `/config/` | compliance (1.3.c) | https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html |
| `docs.aws.amazon.com` `/guardduty/` | threat detection (1.4.a), optional | https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html |
| `docs.aws.amazon.com` `/AmazonCloudWatch/` | monitoring (1.4.a) | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html |
| `learn.microsoft.com` `/en-us/azure/web-application-firewall/` | WAF (3.5) | https://learn.microsoft.com/en-us/azure/web-application-firewall/overview |
| `learn.microsoft.com` `/en-us/azure/ddos-protection/` | DDoS (3.5) | https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview |
| `learn.microsoft.com` `/en-us/azure/key-vault/` | keys (3.1) | https://learn.microsoft.com/en-us/azure/key-vault/general/overview |
| `learn.microsoft.com` `/en-us/azure/defender-for-cloud/` | posture and compliance (1.3.c) | https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction |
| `learn.microsoft.com` `/en-us/azure/role-based-access-control/` | access control (1.3.a) | https://learn.microsoft.com/en-us/azure/role-based-access-control/overview |
| `docs.cloud.google.com` `/armor/docs/` | WAF and DDoS (3.5) | https://docs.cloud.google.com/armor/docs/cloud-armor-overview |
| `docs.cloud.google.com` `/kms/docs/` | keys (3.1) | https://docs.cloud.google.com/kms/docs/key-management-service |
| `docs.cloud.google.com` `/docs/security/` | default encryption at rest (3.1) | https://docs.cloud.google.com/docs/security/encryption/default-encryption |
| `docs.cloud.google.com` `/security-command-center/docs/` | posture and compliance (1.3.c) | https://docs.cloud.google.com/security-command-center/docs/security-command-center-overview |
| `docs.cloud.google.com` `/iam/docs/` | access control (1.3.a) | https://docs.cloud.google.com/iam/docs/overview |
| `docs.cloud.google.com` `/monitoring/docs/` | monitoring (1.4.a) | https://docs.cloud.google.com/monitoring/docs/monitoring-overview |
| `docs.cloud.google.com` `/vpc-service-controls/docs/` | data perimeter (1.3.b), optional | https://docs.cloud.google.com/vpc-service-controls/docs/overview |
| `github.com` `/cisco-ai-defense/` | AI Defense SDK (3.3), optional | https://github.com/cisco-ai-defense/ai-defense-python-sdk (link seen, not opened) |

**Suggested order:** (1) `docs.cilium.io`, `tetragon.io`, `docs.oasis-open.org` `/security/saml/`, `docs.oort.io`: named topics with no accepted reference page of their own; (2) the WAF, DDoS and key management paths of the three clouds; (3) `techdocs.broadcom.com`, `fidoalliance.org`; (4) posture, access control and monitoring paths; (5) the optional ones.

## Remaining doubts

- **Official SSCA training is not out** ("January 2027"): nothing from Cisco shows the depth expected per topic. Check it when it appears.
- Number of questions and passing score: not published. Next version: the dates in §0 are an inference.
- **AI Defense and Multicloud Defense disagree:** the AI Defense API introduction still offers "an AI Defense Gateway or Cisco Multicloud Defense" for runtime protection, while Multicloud Defense 26.08 deprecates its AI Guardrail feature. Do not write a question on this link.
- The border between AI Access, AI Guardrails and AI Defense moved between documents (2025–2026). Safe distinction: use of third-party AI by employees (Secure Access) versus protection of AI applications the organization builds (AI Defense).
- MASQUE fallback order, RADIUS and CoA settings of VPNaaS, and the CISA model come from search results: read the pages before writing 4.6 and 1.1.
- Splunk Cloud Platform's current version was not checked; the topic names only Splunk Enterprise. Tetragon's current version was not established.
- The app and add-on list Splunk platform versions up to 10.8 (app page), while Splunk Enterprise 10.9 is out.
- Whether 1.3.b means the product Multicloud Defense is unknown.
- Large pages were searched by keyword, not read in full; two long Cisco pages were read only in part.
