# R-cisco-23 — Official facts and exam topics for 300-440 ENCC (CCNP Enterprise concentration exam)

Research date: 2026-12-22. Pages were read on that date, except where a row says "copy of" an earlier date. Text in quotation marks is verbatim.
Method: Learning Network (LN) pages only render with JavaScript: rendered with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`, by this task. AWS, Azure, Google Cloud, Megaport, Equinix, NIST and RFC pages were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Access notes**
- **Rule slip:** the task asks for each `www.cisco.com` WebFetch to be alone in its message. Six of mine were sent together with other calls (searches or shell commands): the SD-WAN 26.2.x release notes, the C8300-2N2S/C8200 end-of-life notice, the Catalyst 8000V support page, a guessed 8000V release-notes address (404), the Secure Access tunnel article and the IOS XE 26 support page. No message held two `www.cisco.com` fetches, and none was refused.
- WebFetch returns a summary with quotes, not the raw page. Facts from it without quotation marks are paraphrases: a writer must reread the page before quoting.
- Reused copies: R-cisco-19 (2026-12-22: exam page, certification page, exam list, retired list), R-cisco-12 and Q-ensdwi-1c (2026-12-15: SD-WAN guides, release notes 26.1.x, end-of-life notices), R-cisco-17 (Umbrella notice). Those tasks had downloaded their `www.cisco.com` pages with `curl`.
- "Search result" means the page itself was not opened.
- `www.iso.org` answered 403 (browser check). Not worked around.
- `docs.megaport.com` carries text aimed at AI agents ("Fetch the complete documentation index at: /llms.txt"). Ignored.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-440 ENCC v1.0 (July 2025 text) | `factory/sources/cisco/300-440-v1.0.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-440-ENCC-v1.0-7-2025.pdf |

Verified: I downloaded the PDF again and the extracted text is **byte-identical** to the saved file, so it was not rewritten. Metadata: created and modified 2025-08-06, 2 pages, footer "2025 Cisco Systems, Inc. This document is Cisco Public." The expanded LN page shows the same domains, weights, topics and sub-topics; only 2.1 and 2.2 differ ("Recommend the connectivity model", PDF "a connectivity model").

## Certidrill code: `encc`

- Title to use: **Designing and Implementing Secure Cloud Connectivity**. The task's title, without "Secure", is the 2023 one. The HTML title of Cisco's exam page still shows the old name.
- `encc` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one version number exists: v1.0. Its topics were reworded in July 2025 and the exam was renamed, without a new number. No new version or retirement is announced.** A candidate sits v1.0 on 2026-12-22, and still v1.0 in early 2027.

| Source | Quote |
|---|---|
| LN exam-topics page: https://learningnetwork.cisco.com/s/encc-exam-topics | "Prepare for the Designing and Implementing Secure Cloud Connectivity (300-440 ENCC) v1.0 exam with the official exam topics." |
| LN roadmaps, Enterprise tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps | "300-440 ENCC v1.0 / ENCC v1.0 Release Notes / Exam Topics". No date, no later entry. |
| LN first dates: https://learningnetwork.cisco.com/s/certification-exam-topics | "300-440 ENCC NEW EXAM / First date to test: September 20, 2023" |
| Exam topics PDF (above) | "Designing and Implementing Secure Cloud Connectivity v1.0 (300-440)" |
| Release notes: https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf | Changes listed under "300-440 Designing and Implementing Secure Cloud Connectivity v1.0" |
| Exam page (R-cisco-19 copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/encc.html | "300-440 ENCC / Designing and Implementing Secure Cloud Connectivity". No version, date or retirement notice. |
| Exam list (R-cisco-19 copy): https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "300-440 ENCC / Designing and Implementing Secure Cloud Connectivity / English, Japanese" |
| Retired exams (https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html) and Cisco Press updates (https://www.ciscopress.com/promotions/new-cisco-certifications-142035), R-cisco-19 copies | No ENCC entry |

- **Last date of v1.0:** not announced.
- **Newer PDF:** the guessed names `300-440-ENCC-v1.1.pdf`, `-v1.2.pdf` and `-v2.0.pdf` return 403, as non-existent files do on that host. Searches limited to cisco.com and ciscopress.com found no new version.
- **Do not confuse:** a Cisco learning path for ENCC is labelled "v1.1 updated May, 2026" (search result). That is the course, not the exam.
- **Notice period:** LN roadmaps FAQ: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The Enterprise cycle quoted in R-cisco-19 is "Q3: New blueprints published / Q4: Updated exam go live". Inference: no change before about Q4 2027.

## 1. Facts (v1.0)

Certification page (R-cisco-19 copy): https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html. Other links in §0.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Designing and Implementing Secure Cloud Connectivity v1.0 (300-440 ENCC) | PDF title |
| Description (PDF) | "Designing and Implementing Secure Cloud Connectivity v1.0 (ENCC 300-440) is a 90-minute exam associated with the CCNP Enterprise Certification. This exam certifies a candidate's knowledge of designing and implementing cloud connectivity, including architecture models, IPsec, SD-WAN, operation, and design." | PDF (line breaks removed) |
| Description (exam page) | "Designing and Implementing Secure Cloud Connectivity (300-440 ENCC) is a 90-minute exam that certifies a candidate's knowledge of designing and implementing cloud connectivity, including architecture models, IPsec, Software-Defined Wide Area Network (SD-WAN), operation, and design." | exam page |
| Duration | 90 minutes | exam page "Duration 90 minutes"; LN "Duration: 90 minutes." |
| Languages | English and Japanese. **Not offered in French.** | exam page "Languages English, Japanese"; LN "Languages: English, Japanese." |
| Price | US$300 or Cisco Learning Credits | exam page "Price $US300, or use Cisco Learning Credits"; LN "Price: $300 USD, or redeemable with Cisco Learning Credits." |
| Question formats | performance-based, multiple choice, drag-and-drop | LN "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." |
| Results | pass/fail, within 48 hours | certification page "Grading is pass/fail and results are available online within 48 hours" |
| Questions / passing score | **not published** on the exam page, certification page, LN page or PDF | — |
| Topics | **17 topics x.y and 15 lettered sub-topics** (my count) | table below |
| First / last test date | 2023-09-20; last: not announced | §0 |
| What it earns | Cisco Certified Specialist – Enterprise Cloud Connectivity; concentration exam of CCNP Enterprise (with the core exam 350-401 ENCOR) | exam page "Passing this exam earns you the Cisco Certified Specialist – Enterprise Cloud Connectivity certification, and can also be used to meet the concentration exam requirements for the Cisco Certified Networking Professional (CCNP) Enterprise certification. Passing this exam also can be used towards your recertification goals." |
| Prerequisites | None | certification page "Prerequisites: None" |
| Validity / recertification | 3 years; counts | certification page "Valid for: 3 years", "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN link "Schedule your exam"; https://home.pearsonvue.com/cisco |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Architecture Models | 15% | 1.1–1.3 (3) | 1.1.a–b, 1.2.a–c, 1.3.a–d (9) |
| 2.0 Design | 15% | 2.1–2.4 (4) | none (0) |
| 3.0 IPsec Cloud Connectivity | 25% | 3.1–3.3 (3) | none (0) |
| 4.0 SD-WAN Cloud Connectivity | 25% | 4.1–4.3 (3) | 4.3.a–c (3) |
| 5.0 Operation | 20% | 5.1–5.4 (4) | 5.4.a–c (3) |
| **Total** | **100%** | **17** | **15** |

**Notes on the text** (keep the official wording, explain it in the course):
- 1.3 calls AWS, Azure and Google Cloud "SaaS cloud providers". They are mainly IaaS/PaaS; Cisco's Cloud OnRamp for SaaS targets applications such as Microsoft 365 and Webex.
- 4.2 "Catalyst SD-WAN OnRamp" is the product Cloud OnRamp for SaaS.
- 2.4 "inbound connectivity to the internet" most likely means inbound connectivity **from** the internet (my reading).
- 3.3 and 5.2 name OSPF, but the native cloud endpoints read here use BGP or static routes. OSPF belongs on the on-premises side (redistributed into BGP) or inside a tunnel between two Cisco routers (3.2).
- 1.1.a and 3.2 say "IPsec"; 3.1 says "GRE/IPsec". GRE matters for AWS Transit Gateway Connect and for some secure internet gateways.

## 2. Differences and shared topics (step 4)

### 2.1 Text of 2023 → text of July 2025 (same number, v1.0)

My comparison of `300-440-ENCC-v1.0.pdf` (created 2023-03-09, still online) with the current PDF. **No topic added or removed; weights unchanged.** Books and courses from 2023–2024 follow the old text.

| Topic | 2023 | July 2025 |
|---|---|---|
| Title | "Designing and Implementing Cloud Connectivity" | "Designing and Implementing **Secure** Cloud Connectivity" |
| 1.1.b | "Cisco SD-WAN internet connectivity" | "Cisco Catalyst SD-WAN cloud connectivity" |
| 2.4 | "cloud-native security policies" | "cloud security policies" |
| 3.1 | "IPsec" | "**GRE**/IPsec", and adds "or to a secure internet gateway" |
| 4.1, 5.3 | "Cisco SD-WAN" | "Cisco Catalyst SD-WAN", and adds "or for a secure internet gateway" |
| 5.1 | — | adds "or to a secure internet gateway" |
| 4.2, 4.3, 5.4 | "Cisco SD-WAN" | "Cisco Catalyst SD-WAN" |
| 2.1, 2.2 | "the connectivity model" | "a connectivity model" |

The real new content is the **secure internet gateway** (SIG, now SSE) in 3.1, 4.1, 5.1 and 5.3, and **GRE** in 3.1. Cisco's release notes print two items differently (1.1.b "internet cloud connectivity", 2.4 still "cloud-native"): the PDF prevails. They also state the renaming: "Cisco vBond was changed to SD-WAN Validator", "Cisco vManager was changed to SD-WAN Manager", "Cisco vSmart was changed to SD-WAN Controller".

### 2.2 Topics shared with exams already in the catalogue

No topic has identical wording. Overlap by subject:

| ENCC | ENSDWI v1.2 (300-415) | ENCOR v1.2 (350-401) |
|---|---|---|
| 1.1.b, 4.1, 4.2 | 1.3 Cloud OnRamp (SaaS, IaaS, Colocation, Multicloud) | 1.2 SD-WAN principles |
| 1.3.a | 4.5 Direct Internet Access | 3.3.b NAT/PAT |
| 1.3.b, 3.1, 4.1, 5.1, 5.3 (SIG) | 5.3 Cloud security integration (DNS security, SIG) | — |
| 2.1, 2.2 | 5.4 QoS (2.2 only) | 1.1 design principles, cloud and high availability; 1.4 QoS |
| 3.1, 3.2 | 1.1.d IPsec and GRE | 2.2.a VRF, 2.2.b GRE and IPsec tunneling |
| 3.3, 5.2 | 3.5.b OSPF, 3.5.c BGP | 3.2.b OSPF, 3.2.c eBGP |
| 4.3.a, 5.4.a | 5.1 service insertion, 5.2 security features | 5.4.c next-generation firewall |
| 4.3.b, 5.4.b | 4.1 control policies, 4.3 segmentation | — |
| 4.3.c, 5.4.c | 4.2 data policies, 4.4 application-aware routing | — |
| 5.1–5.4 | 6.1 troubleshooting | 4.1 diagnostics, 4.4 IP SLA |

**Specific to ENCC:** private connectivity (1.2), dedicated SaaS connectivity (1.3.d), choice of a model for SLA or compliance (2.1, 2.3), cloud security policies (2.4), native AWS, Azure and Google Cloud IPsec endpoints (3.1, 5.1).

## 3. Names and versions checked (step 5)

### 3.1 Cisco Catalyst SD-WAN

| Name in 2023 material | Current name or state | Page |
|---|---|---|
| Cisco SD-WAN, Viptela; vManage, vSmart, vBond, vAnalytics | **Cisco Catalyst SD-WAN**; SD-WAN **Manager, Controller, Validator, Analytics**; together "Control Components". Since IOS XE SD-WAN 17.12.1a / SD-WAN 20.12.1. | Read Me First chapter of the Cloud OnRamp guide below (updated 2026-09-22) |
| Releases 17.x / 20.x (two numbers) | **26.x**, one number for both. 26.2.x is the latest (26.2.1, 26.2.2); before it 26.1.x and 17.18.x / 20.18.x | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/release/notes/26-x/sdwan-release-26-2-x.html (updated 2026-09-27) |
| IOS XE 17.x | **IOS XE 26**: 26.1.1 (2026-06-03) and 26.2.1 (2026-08-31). 17.18.x and 17.15.x are still updated for the 8000V. | https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xe-26/series.html |
| **Cloud OnRamp for IaaS** | **End of life.** "Cisco Catalyst SD-WAN Release 26.1.x is the final version that supports this feature." Use Cloud OnRamp for Multicloud. | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/release/notes/26-x/sdwan-release-26-1-x.html (copy of 2026-12-15) |
| vEdge hardware and vEdge Cloud | End of life (R-cisco-12, §3) | R-cisco-12 |
| Feature and device templates | Configuration groups are the recommended path; **no end-of-life notice found for templates** | https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/222297-quick-start-guide-simplified-configura.html (updated 2026-11-04) |
| Centralized policy (control, data, AAR) | Policy groups and Topology; the classic policy still works | same page |

**Templates against groups** (Quick Start Guide, same page), needed for 4.1–4.3 and 5.4:
- "The first step is that devices need to be migrated from Device Templates to Configuration Groups." Policy groups and topology come after.
- "Topology is the latest iteration of Control Policies."
- A device on configuration groups can use a centralized policy or a policy group, "but not both at the same time for the same application."
- "AppQoE Optimization (TCP Opt and DRE) and Loss Correction (FEC and Pkt Dup) continue to use legacy templates/policies."
- "Cloud OnRamp for SaaS continues to use the legacy Templates/Policies." **This contradicts the 26.x Cloud OnRamp guide**, which documents Cloud OnRamp for SaaS with policy groups from 20.15.1. Prefer the guide and do not ask a question on this point.
- Conversion tool: "The tool currently provides conversion support for 20.12 through 26.1."

Guides: Policy Groups 26.x https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide.html; Policies 26.x https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide.html; topology https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology.html (titles and addresses from copies of 2026-12-15).

### 3.2 Cloud OnRamp (guide for releases 26.x and later, copies of 2026-12-15)

Base: `https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/`. Menu: **Configuration > Cloud OnRamp for Multicloud**. From 17.16.x / Manager 20.16.1, one dashboard holds cloud and interconnect: Add Gateway, Cloud Connections, Interconnect Connections, Manage Accounts. Vocabulary: **cloud gateway** (in the cloud), **interconnect gateway** (at an SDCI partner).

| Service | What the guide shows | Chapter |
|---|---|---|
| AWS | Five cloud gateway types: Transit Gateway – VPN based (IPsec, transit VPC), Transit Gateway – Connect based (GRE, transit VPC), Transit Gateway – Branch-connect (IPsec straight from the branch, no 8000V in AWS), Cloud WAN – VPN based, Cloud WAN – Connect based. Cloud WAN since 17.12.1a/20.12.1. Existing transit gateway since 17.18.1a/20.18.1. | `cloud-onramp-multi-cloud-aws.html` |
| Azure | Catalyst 8000V as a network virtual appliance **inside the Virtual WAN hub** (vHub). ExpressRoute to the appliance since 17.8.1a/20.8.1. | `cloud-onramp-multi-cloud-azure.html` |
| Google Cloud | 2 to 8 Catalyst 8000V per cloud gateway, Network Connectivity Center; site-to-cloud and site-to-site. One gateway per region. | `cloud-onramp-multi-cloud-google-cloud.html` |
| Megaport (SDCI) | Interconnect gateway; connections to AWS (hosted VIF, hosted connection), Google Cloud Router, Azure ExpressRoute (private and Microsoft peering) | `sdwan-cloud-interconnect-megaport.html` (17.15.x and earlier) |
| Equinix (SDCI) | Interconnect gateway on Catalyst 8000V since 17.12.1a/20.12.1. AWS: hosted connections only, "Hosted VIFs are not supported". | `sdwan-cloud-interconnect-equinix.html` (17.15.x and earlier) |
| Multicloud and interconnect, new workflow | Same services, 17.16.x / 20.16.1 and later | `cloud-onramp-for-multicloud.html` |
| SaaS | 20.15.1 and later: guided workflow, policy groups, 14 predefined application groups; user-defined probe endpoints (17.18.1a/20.18.1); **SSE tunnel support** and Webex/Microsoft 365 telemetry settings (26.1.1) | `cloud-onramp-saas.html`; older releases: `cor-saas.html` |
| Troubleshooting (5.3) | — | `cloud-onramp-troubleshooting.html` |

The guide still writes "Azure Active Directory" (now Microsoft Entra ID).

### 3.3 Secure internet gateway, SSE

| Name | State | Page |
|---|---|---|
| **Cisco Umbrella SIG and DNS** | **End of life announced 2026-09-01**: end of sale **2027-01-31**, last renewal 2028-01-31, last support 2029-01-31. Successor: **Cisco Secure Access**. | https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html (updated 2026-09-02, R-cisco-17 copy) |
| Cisco Secure Access with SD-WAN | Since 17.13.1a/20.13.1, through the SSE policy group: "choose Cisco Secure Access as the provider in the SSE policy group" | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-cisco-secure-access-integration.html (updated 2026-01-12) |
| Zscaler | Since 17.14.1a/20.14.1 in the same workflow, IPsec and GRE | same page |
| SIG and Umbrella chapters, 26.x | Already cited by ENSDWI | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html; `…/umbrella-integration.html` |
| IOS XE router to Secure Access (3.1, 5.1) | "Configure Secure Access IOS XE Tunnel via BGP and ECMP", updated 2026-07-10, on C8000V 17.9.4a. IKEv2 with AES-GCM-256, groups 19 and 20; `tunnel mode ipsec ipv4`; eBGP multihop, `maximum-paths 2`; "1 Gbps per single tunnel". Checks: `show crypto ikev2 sa`, `show crypto ipsec sa`, `show ip bgp summary`. | https://www.cisco.com/c/en/us/support/docs/security/secure-access/222485-configure-network-tunnel-between-cisco-s.html |

Write 3.1, 4.1, 5.1 and 5.3 around **SIG/SSE with Secure Access**, and mention Umbrella SIG as the product being replaced.

### 3.4 Routers

**Catalyst 8000 Edge Platforms: every hardware model in the SD-WAN compatibility list is under an end-of-life notice.** They can still be ordered on 2026-12-22. Notices under `https://www.cisco.com/c/en/us/products/collateral/networking/sdwan-routers/catalyst-8000-edge-platforms/`, all updated 2026-10-19:

| Models | End of sale | Last support | Replacement | File |
|---|---|---|---|---|
| C8500L-8S4X, C8300-1N1S-4T2X, C8300-1N1S-6T | **2027-01-31** | 2032-01-31 | C8475-G2 (C8500L), C8375-E-G2 (C8300) | `catalyst-c8500l-8s4x-4t2x-c8300-1n1s-6t-eol.html` |
| C8500-12X, C8500-12X4QC | **2027-01-31** | 2032-01-31 | C8550-G2, C8570-G2 | `catalyst-c8500-12x-c8500-12x4qc-eol.html` |
| C8500-20X6C | 2027-07-31 | 2032-07-31 | C8650-G2 | `catalyst-c8500-20x6c-eol.html` |
| C8300-2N2S-4T2X, C8300-2N2S-6T, C8200-1N-4T, C8200L-1N-4T | 2027-07-31 | 2032-07-31 | none for the C8300-2N2S; C8235-E-G2; C8231-E-G2 | `catalyst-c8300-2n2s-4t2x-6t-1n-4t-c8200l-eol.html` |

- Successors: Cisco 8100 to 8600 Series **Secure Routers**. Do not base a question on a hardware model.
- **Catalyst 8000V: current** ("Available"), the cloud-hosted IOS XE router of 3.2. It replaces the **CSR 1000v**, which old guides and Azure's device list still name. Support page: https://www.cisco.com/c/en/us/support/routers/catalyst-8000v-edge-software/series.html.
- 8000V in the clouds, 26.1.1 and 26.2.1: AWS t3, c5, c5n, c6in; Azure Dsv5, Dv5, Dsv2, Dv2, Fsv2; Google Cloud N4 and N2, "BYOL only". https://www.cisco.com/c/en/us/td/docs/routers/C8000V/config/c8000v-installation-configuration-guide/compatibility-matrix-for-cisco-catalyst-8000v-in-public-and-sovereign-iaas-clouds/compatibility-matrix-c8000v.html
- FN72510 (listed on the 8000V support page, 2026-01-20): weak cryptographic algorithms are not allowed by default on recent IOS XE. Old samples with 3DES, MD5 or DH group 2 must not be copied.

### 3.5 Cisco guides for IPsec, BGP and OSPF

**Two searches limited to cisco.com found no Cisco guide for a native IPsec tunnel from IOS XE to AWS, Azure or Google Cloud** (only ASA/FTD guides for Azure). The cloud vendors' pages are therefore the main source for 3.1 and 5.1, and most of them are not accepted yet (§4).

| Use | Page |
|---|---|
| IKEv2, FlexVPN (3.1, 3.2) | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html (already cited in the catalogue) |
| IPsec virtual tunnel interface | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html (already cited) |
| Multi-SA VTI (policy-based peers) | https://www.cisco.com/c/en/us/support/docs/security-vpn/ipsec-negotiation-ike-protocols/214728-configure-multi-sa-virtual-tunnel-interf.html (already cited) |
| Catalyst 8000V on AWS, transit gateway | https://www.cisco.com/c/en/us/td/docs/routers/C8000V/AWS/deploying-c8000v-on-amazon-web-services/deploy-transit-vpc-with-transit-gateway-aws.html (search result) |
| Catalyst 8000V on Azure | https://www.cisco.com/c/en/us/td/docs/routers/C8000V/Azure/deploying-cisco-catalyst-8000v-on-microsoft-azure/deploy-transit-vnet-dmvpn-solution.html (search result; the same guide's IPsec sample uses 3DES and MD5: do not copy it) |
| Catalyst 8000V on Google Cloud | https://www.cisco.com/c/en/us/td/docs/routers/C8000V/GCP/c8000v-deployment-guide-for-google-cloud-platform.html (2025-08-15, address from the support page) |
| BGP | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html; best path https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html (cited in `encor`, not reread) |
| OSPF | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html (cited in `encor` and `enarsi`, not reread) |

BGP features seen on the cloud pages: eBGP over the tunnel's inside addresses, eBGP multihop where the device needs it (Azure; AWS Transit Gateway Connect), ECMP over several tunnels, AS-path length and MED (Cloud Router), BFD (ExpressRoute, Cloud Router; **not supported** on Transit Gateway Connect), MD5 (Cloud Router, Direct Connect). Support differs between services: check each vendor's page before writing a rule for all three.

### 3.6 AWS

| Name | State on 2026-12-22 | Page |
|---|---|---|
| Site-to-Site VPN | Current. Two tunnels per connection; ends on a virtual private gateway, a transit gateway or Cloud WAN. **1.25 Gbps per tunnel, or up to 5 Gbps with a Large Bandwidth Tunnel** (transit gateway or Cloud WAN only, since 2025-09-25). VPN Concentrator since 2025-11-15. | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html |
| Cisco IOS samples and diagnosis (3.1, 5.1) | Generic samples state the minimum: AES128, SHA1, DH group 2 "in most AWS Regions"; the reader must raise them | https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-dynamic-routing-examples.html; `…/Cisco_Troubleshooting.html`; `…/CGRequirements.html` |
| Route limits | 100 routes from the customer gateway on a virtual private gateway, 1,000 on a transit gateway | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html |
| Transit Gateway, Transit Gateway Connect | Current. Connect = GRE and BGP. New in 2025–2026: encryption support, policy-based routing, 1:1 NAT. | https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html; `…/tgw-connect.html`; `…/doc-history.html` |
| Cloud WAN | Current. Direct attachment of a Direct Connect gateway since 2024-11-25. | https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html |
| Direct Connect | **Private, public and transit** virtual interfaces; Direct Connect gateway (global) to virtual private gateways, transit gateways or a Cloud WAN core network. Resiliency Toolkit models: **Maximum resiliency, High resiliency, Development and test**. SiteLink; 400 Gbps since 2024-07-18. | https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html; `…/direct-connect-gateways-intro.html`; `…/resiliency_toolkit.html` |
| **AWS Interconnect** (new) | Interconnect – multicloud (private links to other clouds) and – last mile. The Azure option became generally available in November 2026 (three regions). Not in the topics: context only. | https://docs.aws.amazon.com/interconnect/latest/userguide/what-is-interconnect.html; https://aws.amazon.com/about-aws/whats-new/2026/11/aws-announces-AWS-interconnect-multicloud-azure-ga/ |
| Security groups, network ACLs, Network Firewall (2.4) | Current | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html; https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html |

### 3.7 Azure

| Name | State on 2026-12-22 | Page |
|---|---|---|
| VPN Gateway | **SKUs changed.** "Effective November 1, 2025: You can no longer create new VPN gateways (VpnGw1-5 SKUs) that aren't supported by an availability zone": use VpnGw1AZ–5AZ. Standard and High Performance SKUs retired. No BGP on Basic. | https://learn.microsoft.com/en-us/azure/vpn-gateway/gateway-sku-consolidation; `…/about-gateway-skus`; `…/whats-new` |
| BGP | Default ASN 65515; custom APIPA range 169.254.21.0–169.254.22.255; with APIPA the on-premises router must start the session | https://learn.microsoft.com/en-us/azure/vpn-gateway/configure-bgp |
| IPsec parameters, Cisco devices | Default IKE phase 1 uses DH group 2; stronger groups need a custom policy. The validated list still names ASR, **CSR**, ISR and "vEdge (Viptela OS)", with old IOS releases. | https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-devices; `…/vpn-gateway-about-compliance-crypto` |
| ExpressRoute | "New ExpressRoute circuits can include two independent peerings: Private peering and Microsoft peering." **Public peering no longer exists.** | https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings |
| Global Reach, ExpressRoute Metro, ExpressRoute Direct | Global Reach links on-premises sites through their circuits. Resiliency levels: **Maximum, High (= Metro), Standard**. Direct: dual 10, 100 or 400 Gbps. | https://learn.microsoft.com/en-us/azure/expressroute/expressroute-global-reach; `…/design-architecture-for-resiliency`; `…/expressroute-erdirect-about` |
| Virtual WAN, virtual hub | Basic (site-to-site VPN only) and Standard. Cisco Catalyst 8000V is a supported appliance in the hub, listed as "Cisco SD-WAN" (`ciscosdwan`). Some pages still write "Cisco Viptela". | https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about; `…/about-nva-hub`; `…/whats-new` |
| Security (2.4) | Azure Firewall; secured virtual hub (needs routing intent between branches and hubs); network security groups. **New virtual networks default to private subnets** with API versions after 2026-03-31: outbound internet must be explicit. | https://learn.microsoft.com/en-us/azure/firewall/overview; https://learn.microsoft.com/en-us/azure/firewall-manager/secured-virtual-hub; https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access |

### 3.8 Google Cloud

Base `https://docs.cloud.google.com/network-connectivity/docs/`. The documentation host changed: `docs.cloud.google.com`, not `cloud.google.com`.

| Name | State on 2026-12-22 | Page |
|---|---|---|
| HA VPN | Current; 99.99% SLA with a tunnel on each interface; dynamic routing (BGP) only | `vpn/concepts/overview`; `vpn/concepts/topologies` |
| **Classic VPN** | "Dynamic routing or Border Gateway Protocol (BGP) for Classic VPN tunnels is deprecated on August 1, 2025". Static routing remains. | `vpn/deprecations/classic-vpn-deprecation` |
| IKE ciphers, Cisco interoperability | "If your VPN gateway runs Cisco IOS XE, make sure that you're running version 16.6.3 (Everest) or later." | `vpn/concepts/supported-ike-ciphers`; `vpn/how-to/interop-guides` |
| Cloud Router | BGP, BFD, MD5, route policies, custom learned routes. No OSPF on the page. | `router/concepts/overview`; `router/concepts/bfd` |
| Cloud Interconnect | **Dedicated, Partner, Cross-Cloud, Partner Cross-Cloud, Cross-Site.** 400 Gbps generally available 2026-03-03. | `interconnect/concepts/overview`; `interconnect/release-notes` |
| Cross-Cloud Interconnect | To AWS, Azure, Oracle Cloud and Alibaba Cloud. Partner Cross-Cloud: AWS generally available 2026-04-14, Azure in public preview 2026-11-16. | `interconnect/concepts/cci-overview` |
| Network Connectivity Center (NCC) | Current. VPC spokes, hybrid spokes (HA VPN tunnels, VLAN attachments, router appliances such as the 8000V), **NCC Gateway** for third-party SSE. | `network-connectivity-center/concepts/overview`; `…/concepts/ra-overview` |
| Firewall (2.4) | Now **Cloud NGFW** (Cloud Next Generation Firewall); the old VPC firewall page redirects there | https://docs.cloud.google.com/firewall/docs/about-firewalls |

### 3.9 SaaS connectivity and compliance

| Name | State | Page |
|---|---|---|
| Microsoft 365 over ExpressRoute (1.3.d) | "We do not recommend ExpressRoute for Microsoft 365 because it doesn't provide the best connectivity model for the service in most circumstances. As such, Microsoft authorization is required to use this connectivity model." | https://learn.microsoft.com/en-us/microsoft-365/networking/azure-expressroute |
| Microsoft 365 principles (1.3.a, 1.3.c) | Local internet and DNS egress, avoid hairpins. The address moved from `/microsoft-365/enterprise/` to `/microsoft-365/networking/`. | https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-network-connectivity-principles |
| AWS PrivateLink (1.3.d) | Private access to services, including partner SaaS | https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html |
| NIST SP 800-53 (2.3) | Rev. 5, Release 5.2.0 (August 2025, R-cisco-17) | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final |
| NIST SP 800-77 (2.3, 3.0) | Rev. 1, Guide to IPsec VPNs | https://csrc.nist.gov/pubs/sp/800/77/r1/final |
| FedRAMP (printed "FEDRAMP") | Process being replaced in 2026 (FedRAMP 20x; R-cisco-17). Ask what it is for, not its steps. | https://www.fedramp.gov/ |
| ISO (2.3 names no standard) | ISO/IEC 27001:2022 with Amendment 1:2024 (R-cisco-17, from search results; **page not read**, 403) | https://www.iso.org/standard/27001 |

### 3.10 Retired or renamed since the topics were written (2023)

- **Renamed:** vManage, vSmart, vBond, vAnalytics; Cisco SD-WAN → Cisco Catalyst SD-WAN; the exam itself; Azure Active Directory → Microsoft Entra ID; Google VPC firewall documentation → Cloud NGFW.
- **Retired or closing:** Cloud OnRamp for IaaS (last in 26.1.x); Umbrella SIG and DNS (end of sale 2027-01-31); vEdge; CSR 1000v (replaced by Catalyst 8000V); the listed Catalyst 8200/8300/8500 models (end of sale 2027); Azure VPN Gateway SKUs without availability zones; ExpressRoute public peering; BGP on Google Classic VPN.
- **New since 2023:** 26.x releases, policy groups and topology, SSE integration, Secure Routers, AWS Large Bandwidth Tunnel and AWS Interconnect, ExpressRoute Metro, Partner Cross-Cloud Interconnect, NCC Gateway.

## 4. Documentation hosts (step 6)

"Accepted" is the result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on that address. The file was not edited. Every address below answered 200 on 2026-12-22, except where the row says otherwise.

### 4.1 Accepted

| Host | What for (topics) | Example URL |
|---|---|---|
| `www.cisco.com` | SD-WAN, IOS XE, 8000V, notices (all) | pages of §3 |
| `developer.cisco.com` | SD-WAN Manager API | https://developer.cisco.com/docs/sdwan/ |
| `securitydocs.cisco.com` | Secure Access and Umbrella (1.3.b, 3.1, 4.1). `docs.sse.cisco.com` (accepted) redirects here. | https://securitydocs.cisco.com/secure-access-sub-landing-page |
| `docs.aws.amazon.com`: `/directconnect/`, `/vpc/` | Direct Connect, Transit Gateway, security groups, PrivateLink (1.2, 1.3.d, 2.1, 2.4) | https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html |
| `learn.microsoft.com`: `/en-us/azure/expressroute/` | ExpressRoute (1.2, 2.1) | https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings |
| `docs.cloud.google.com`: `/network-connectivity/docs/interconnect/` | Cloud Interconnect (1.2) | https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview |
| `csrc.nist.gov`, `nvlpubs.nist.gov`, `www.fedramp.gov` | compliance (2.3) | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final |
| `www.rfc-editor.org` | IKEv2, BGP | https://www.rfc-editor.org/info/rfc7296/ |

### 4.2 Not accepted: complete list

**Paths missing on hosts that are already accepted**

| Host and path | Reason (topics) | Example URL |
|---|---|---|
| `docs.aws.amazon.com` `/vpn/` | native IPsec endpoint, Cisco samples, diagnosis (1.1.a, 3.1, 5.1) | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html |
| `docs.aws.amazon.com` `/network-manager/` | Cloud WAN (4.1) | https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html |
| `docs.aws.amazon.com` `/network-firewall/` | cloud security policies (2.4) | https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html |
| `docs.aws.amazon.com` `/whitepapers/` | comparison of VPC connectivity options (2.1, 2.2) | https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/introduction.html |
| `docs.aws.amazon.com` `/interconnect/` | AWS Interconnect, context only | https://docs.aws.amazon.com/interconnect/latest/userguide/what-is-interconnect.html |
| `learn.microsoft.com` `/en-us/azure/vpn-gateway/` | native IPsec endpoint, BGP, device list (1.1.a, 3.1, 3.3, 5.1) | https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways |
| `learn.microsoft.com` `/en-us/azure/virtual-wan/` | Virtual WAN and hub used by Cloud OnRamp (4.1) | https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about |
| `learn.microsoft.com` `/en-us/azure/firewall/`, `/en-us/azure/firewall-manager/` | east/west and internet filtering, secured hub (2.4) | https://learn.microsoft.com/en-us/azure/firewall/overview; https://learn.microsoft.com/en-us/azure/firewall-manager/secured-virtual-hub |
| `learn.microsoft.com` `/en-us/azure/virtual-network/` | network security groups, route tables, outbound access (2.4) | https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview |
| `learn.microsoft.com` `/en-us/microsoft-365/networking/` | SaaS access models (1.3.a, 1.3.c, 1.3.d) | https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-network-connectivity-principles |
| `learn.microsoft.com` `/en-us/azure/route-server/` | BGP between a Catalyst 8000V and a virtual network (3.2, 3.3) | https://learn.microsoft.com/en-us/azure/route-server/overview |
| `learn.microsoft.com` `/en-us/azure/architecture/`, `/en-us/azure/networking/` | choice of a hybrid model (2.1, 2.2) | https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/hybrid-connectivity-options; https://learn.microsoft.com/en-us/azure/networking/hybrid-connectivity/hybrid-connectivity |
| `learn.microsoft.com` `/en-us/azure/compliance/` | Azure and FedRAMP (2.3) | https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-fedramp |
| `docs.cloud.google.com` `/network-connectivity/docs/vpn/` | HA VPN (1.1.a, 3.1, 5.1) | https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview |
| `docs.cloud.google.com` `/network-connectivity/docs/router/` | Cloud Router, BGP, BFD (3.3, 5.2) | https://docs.cloud.google.com/network-connectivity/docs/router/concepts/overview |
| `docs.cloud.google.com` `/network-connectivity/docs/network-connectivity-center/` | NCC used by Cloud OnRamp (4.1) | https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview |
| `docs.cloud.google.com` `/vpc/docs/`, `/firewall/docs/`, `/nat/docs/` | VPC routes, Cloud NGFW, internet egress (2.4) | https://docs.cloud.google.com/vpc/docs/vpc; https://docs.cloud.google.com/firewall/docs/about-firewalls; https://docs.cloud.google.com/nat/docs/overview |
| `docs.cloud.google.com` `/architecture/` | hybrid and multicloud designs (2.1, 2.2) | https://docs.cloud.google.com/architecture/network-hybrid-multicloud |
| `github.com` `/GoogleCloudPlatform/community` | Google's Cisco ASR guide; repository archived, page not opened | not needed |

**Hosts not accepted at all**

| Host | Reason (topics) | Example URL | Advice |
|---|---|---|---|
| `docs.megaport.com` | SDCI partner: virtual edge with Catalyst 8000V (1.2.b, 1.2.c) | https://docs.megaport.com/mve/cisco | add (still writes "vManage") |
| `docs.equinix.com` | SDCI partner: Network Edge, Fabric (1.2.b, 1.2.c) | https://docs.equinix.com/network-edge/ | add |
| `aws.amazon.com` | FedRAMP scope, service announcements (2.3) | https://aws.amazon.com/compliance/fedramp/ | optional, `/compliance/` only |
| `cloud.google.com` | FedRAMP scope (2.3) | https://cloud.google.com/security/compliance/fedramp | optional, `/security/compliance/` only |
| `www.iso.org` | ISO/IEC 27001 (2.3) | https://www.iso.org/standard/27001 (**403**) | do not add: cannot be checked |
| `docs.umbrella.com` | Umbrella SIG (1.3.b) | redirects to https://securitydocs.cisco.com/umbrella-sub-landing-page | not needed |
| `help.salesforce.com` | example of another SaaS provider (1.3) | https://help.salesforce.com/s/ (home page only) | not needed |
| `blogs.cisco.com` | certification news | https://blogs.cisco.com/learning (not opened by this task) | not needed |

**Suggested additions, most useful first:**
1. `docs.aws.amazon.com` `/vpn/`; `learn.microsoft.com` `/en-us/azure/vpn-gateway/`; `docs.cloud.google.com` `/network-connectivity/docs/` (replaces the narrower interconnect path). Without them, 3.1 and 5.1 (in the domains worth 25% and 20%) have no source for the cloud side.
2. `learn.microsoft.com` `/en-us/azure/virtual-wan/`; `docs.aws.amazon.com` `/network-manager/`.
3. For 2.4: `/network-firewall/` (AWS); `/en-us/azure/firewall/`, `/en-us/azure/firewall-manager/`, `/en-us/azure/virtual-network/` (Azure); `/firewall/docs/`, `/vpc/docs/`, `/nat/docs/` (Google Cloud).
4. `learn.microsoft.com` `/en-us/microsoft-365/networking/`.
5. `docs.megaport.com`, `docs.equinix.com`.
6. For 2.1–2.3: `/whitepapers/`, `/en-us/azure/architecture/`, `/en-us/azure/networking/`, `/en-us/azure/route-server/`, `/en-us/azure/compliance/`, `/architecture/`.

## Remaining doubts

- Number of questions and passing score: not published.
- Next ENCC version: none announced; "not before about Q4 2027" is an inference.
- The exam may still show CSR 1000v, vManage, Cloud OnRamp for IaaS or Umbrella SIG, because the topics were not rewritten in depth. Teach the current names and give the old ones once.
- Cloud OnRamp for SaaS with policy groups: two Cisco pages disagree (§3.1).
- The Cloud OnRamp guides, Umbrella notice and 26.1.x release notes come from copies up to a week old.
- No Cisco guide for native IPsec from IOS XE to each cloud was found in two searches; one may exist.
- Azure's device list tests old IOS releases, and AWS's generic samples use weak minimum settings. Take the parameters from the cloud pages and the syntax from the IOS XE guides, with strong algorithms.
- "Every Catalyst 8000 Edge model is under a notice" covers the models of the SD-WAN compatibility list; other part numbers were not checked.
- Oracle Cloud and Alibaba Cloud appear in some pages but not in the topics: leave them out.
- Large guides were searched by keyword, not read in full.
