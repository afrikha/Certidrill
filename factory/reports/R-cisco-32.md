# R-cisco-32 — Official facts and exam topics for 350-501 SPCOR (CCNP / CCIE Service Provider core exam)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` rows (see below).
Method: Learning Network (LN) pages only render with JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- No mark = I read the page or record text myself.

**Access notes**
- **Two rule slips.** 52 `www.cisco.com` WebFetch calls were made; two of them shared their message with other calls: the "recommended releases" page (with 5 web searches) and the ASR 1000 series page (with 1 web search). The other 50 were alone. There were never two `www.cisco.com` fetches in one message.
- Refusals, not retried with another client: `www.iso.org` 403 (ISO/IEC 10589, IS-IS), `library.cablelabs.com` 403 (DOCSIS), the gNMI specification on `github.com` 403. `iosxr.cisco.com` answered 502. Guessed PDF names on `learningcontent.cisco.com` return 403, as non-existent files do there.
- No page addressed an instruction to an AI. `nso-docs.cisco.com` advertises an `llms.txt` index and `.md` page versions; not used.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 350-501 SPCOR v1.1 | `factory/sources/cisco/350-501-v1.1.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-501_SPCOR_v.1.1.pdf |

PDF created 2024-05-13, 4 pages, footer "2024 Cisco Systems, Inc. This document is Cisco Public." The LN topics page has the same weights; topic 3.3.g reads "Locator, micro-segment, encapsulation, interworking gateway" there, without the word "SRv6".

## Certidrill code: `spcor`

- Title, code, acronym and version confirmed: "Implementing and Operating Cisco Service Provider Network Core Technologies v1.1 (350-501)", SPCOR.
- `spcor` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one version is current: v1.1, first test date 2024-09-20. No new version, renaming or retirement is announced.** A candidate sits v1.1 on 2026-12-23, and still v1.1 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Service Provider tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=a9b02 | "350-501 SPCOR v1.1 / Updated September 20th, 2024 / SPCOR v1.1 Release Notes / Exam Topics / SPCOR v1.1 Learning Matrix". No later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/spcor-exam-topics | "350-501 SPCOR v1.1 Exam Topics and Study Guide" |
| Release notes (PDF created 2026-03-13): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_SP_v1.1_Minor_Update_Release_Notes_032026.pdf | "Below is a summary of the blueprint changes that will go live on September 20, 2024." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/spcor.html | "350-501 SPCOR"; no version, date or retirement notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/service-provider/ccnp-service-provider/index.html | No notice of a new version or retirement [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | 350-501 SPCOR, English [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | 350-501 absent. 300-535 SPAUTO retired February 2, 2026, no replacement [WF] |
| Learning blog, search "service provider": https://blogs.cisco.com/learning | No SPCOR announcement. The latest related article (October 26, 2026) is about 300-540 SPCNI v1.0. |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | Lists "CCNP SPCOR 350-501 Official Cert Guide"; no version announcement |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "CCNA & Service Provider": "Q3: Job task review/analysis / Q4: New blueprints published / Q1: Updated exam go live". It is "an example of a typical yearly cycle". **This quarter is the publication slot for this track.**
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." Also: "On certain occasions, the review cycle may not yield any updates". With nothing published today, a minor change before about 2027-03-23, or a major one before about 2027-06-23, would break the rule. Inference, not a Cisco statement: read the Service Provider tab again before publishing.
- **Trap, course version is not exam version.** The Cisco course and learning path are labelled "SPCOR v1.2" (updated January 2025) and that page says it prepares for exam v1.0 [WS]: https://learningnetworkstore.cisco.com/on-demand-e-learning/implementing-and-operating-cisco-service-provider-network-core-technologies-spcor-v1.2/CSCU-LP-SPCOR-V1-028371.html . No exam v1.2 exists.
- **Stale text on LN:** the CCIE Service Provider page still writes "v1.0 (SPCOR 350-501)" (https://learningnetwork.cisco.com/s/ccie-service-provider).
- Guessed PDF names for v1.2 and v2.0 return 403.

## 1. Facts (v1.1)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing and Operating Cisco Service Provider Network Core Technologies v1.1 (350-501 SPCOR) | PDF title |
| Description | "This exam tests a candidate's knowledge of implementing core service provider network technologies including core architecture, services, networking, automation, quality of services, security, and network assurance. The course, Implementing and Operating Cisco Service Provider Network Core Technologies, helps candidates to prepare for this exam." | PDF (line breaks removed) |
| Duration | 120 minutes | PDF: "is a 120-minute exam associated with the CCNP and CCIE Service Provider Certifications"; exam page "120 minutes" [WF] |
| Languages | **English only. Not offered in French.** | Exam page "English"; exam list [WF] |
| Price | US$400 or Cisco Learning Credits | Exam page "$US400, or use Cisco Learning Credits" [WF] |
| Question formats | No list published. Performance-based items are mentioned. | LN topics page: "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." |
| Number of questions | **Not published** | Same sentence |
| Passing score | **Not published** | Certification page: "Grading is pass/fail and results are available online within 48 hours" [WF] |
| First / last test date | 2024-09-20 / none announced | LN roadmaps, release notes |
| Prerequisites | None | Certification page "Prerequisites: None" [WF] |
| Earns alone | Cisco Certified Specialist - Service Provider Core | Exam page "Passing this exam earns you the Cisco Certified Specialist - Service Provider Core certification" [WF] |
| Counts towards | CCNP Service Provider (with one concentration exam: 300-510 SPRI, 300-515 SPVI or 300-540 SPCNI); qualifying exam for the CCIE Service Provider practical exam; recertification | LN https://learningnetwork.cisco.com/s/ccnp-service-provider ; exam page "can be used towards recertification" [WF] |
| Validity | 3 years | Certification page "Valid for: 3 years" [WF] |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (link on the LN pages) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Architecture | 15% | 7 | 30 |
| 2.0 Networking | 30% | 8 | 22 |
| 3.0 MPLS and Segment Routing | 20% | 3 | 15 |
| 4.0 Services | 20% | 5 | 14 |
| 5.0 Automation and Assurance | 15% | 10 | 0 |
| **Total** | **100%** | **33** | **81** |

PDF caveat to repeat in the course: "The following topics are general guidelines for the content likely to be included on the exam. However, other related topics may also appear on any specific delivery of the exam."

**Verbs matter.** "Describe": 1.1–1.4, 1.6, 2.3, 2.7, 3.2, 3.3, 4.1, 5.1, 5.3–5.6. "Configure and verify", "Configure" or "Implement": 1.5, 1.7, 2.1, 2.2, 2.4, 2.5, 2.8, 3.1, 4.2–4.5, 5.7–5.10. "Troubleshoot": 2.6. "Interpret": 5.2. So segment routing, traffic engineering, EVPN, Inter-AS, CSC and mVPN are asked at description level.

Spelling in the PDF, to be corrected in our text: "control plan security" (control plane), "BGP sec" (BGPsec), "TI-LFa" (TI-LFA), "Network Services Orchestration (NSO)" (the product is Network Services **Orchestrator**).

**Not named in the topics:** 6RD, MAP-E, OpenStack, ETSI MANO, MSDP, RPKI, 6PE/6VPE, Crosswork, WAN Automation Engine, model-driven telemetry (only through gRPC and gNMI in 5.7), SD-WAN, Meraki.

## 2. Differences and shared topics (step 4)

### 2.1 v1.0 to v1.1 (release notes)

There is no newer version to compare with. Changes that went live on 2024-09-20:

| Topic | Change |
|---|---|
| 1.1.a | SRTE and SRv6 added |
| 1.1.b | "Optical" replaced by DWDM |
| 1.1.c | "4G and 5G" replaced by "5G vRAN and ORAN transport" |
| 1.1.d | Routed optical network added |
| 1.3.c, 1.3.d | OpenStack replaced by Containers; Application hosting added |
| 1.7.d | MACsec added |
| 2.4.g, 2.4.h | Additional Paths and PIC added |
| 2.7 | "NAT44, NAT64, 6RD, MAP, and DS Lite" became "NAT44, NAT64, CGNAT, MAP-T and DS Lite" |
| 3.3.b | "IGP control plane" became "SR control plane (BGP, OSPF, IS-IS)" |
| 3.3.f, 3.3.g | Flexible algorithm and SRv6 added |
| 5.5 | Chef, Puppet and SaltStack dropped; Ansible and Terraform kept |
| 5.6 | Data analytics and model-driven telemetry replaced by Secure ZTP |
| 5.7 | "dial-in/out telemetry streams using gRPC" became "dial-in/out, TCP, TLS and mTLS certificates using gRPC and gNMI" |

Consequence: OpenStack, 6RD, MAP-E, Chef, Puppet and SaltStack are background at most. No question should depend on them.

### 2.2 Shared with ENCOR, ENARSI and SPRI

Compared with `350-401-v1.2.txt` and `300-410-v1.1.txt` in `factory/sources/cisco/`. For SPRI I read the v1.1 PDF; `300-510-v1.1.txt`, saved by the other agent, is now in the same folder.

| SPCOR topic | ENCOR 350-401 v1.2 | ENARSI 300-410 v1.1 | SPRI 300-510 v1.1 |
|---|---|---|---|
| 1.4, 4.5 QoS | 1.4 (interpret) | – | – |
| 1.5.a LPTS, CoPP | 5.2.b (CoPP) | 3.3 (CoPP) | – |
| 1.5.b TTL security, authentication | – | 1.10.b, 1.11.b (authentication) | 1.4–1.5 BGP |
| 1.5.f BGP flowspec | – | – | 1.5.j |
| 1.6.b AAA, TACACS+ | 5.1.b | 3.1 | – |
| 1.6.c REST API security | 5.3 | – | – |
| 1.7.a uRPF, 1.7.b ACLs | 5.2.a (ACLs) | 3.2.a–c | – |
| 1.7.d MACsec | 5.4.d (describe) | – | – |
| 2.1 IS-IS | – | – | 1.3 |
| 2.2 OSPF | 3.2.a, 3.2.b | 1.10 | 1.2 |
| 2.3, 2.4 BGP | 3.2.c (eBGP) | 1.11 | 1.4, 1.5 |
| 2.5 RPL and route maps | – | 1.2, 1.4 (route maps, redistribution) | 3.1–3.4 |
| 2.6 Troubleshoot routing | 4.1 (tools) | 1.10, 1.11 | 1.2–1.5 |
| 2.7 IPv6 transition | 3.3.b (NAT/PAT) | – | 1.6.e (NAT64, MAP-T) |
| 2.8 NSF, NSR, BFD, link aggregation | 1.1.b (redundancy, SSO), 3.1.b (EtherChannel) | 1.8 (BFD) | 1.7 |
| 3.1 MPLS, LDP | – | 2.1 (describe) | 4.1 |
| 3.2 Traffic engineering | – | – | 4.1 (RSVP-TE), 1.7 (LFA) |
| 3.3 Segment routing, SRv6 | – | – | 4.2, 4.3, 4.4 (4.4.d uses the same words as 3.3.g) |
| 4.3 L3VPN | 2.2.a (VRF) | 1.7 (VRF-Lite), 2.2 (describe) | – |
| 4.4 Multicast | 3.3.d (describe) | – | 2.x |
| 5.2 REST scripts | 6.1, 6.2, 6.5 | – | – |
| 5.4 YANG | 6.3 | – | – |
| 5.5 Ansible, Terraform | 6.7 (agent or agentless) | – | – |
| 5.8 NetFlow/IPFIX | 4.2 | 4.6 | – |
| 5.9 NETCONF, RESTCONF | 4.6 | – | – |
| 5.10 SNMP | 4.1 | 4.2 | – |

- **SPCOR only** (none of the three): 1.1 transport and mobility, 1.2 IOS XR architecture, 1.3 NFV, 1.4.a–b, 1.5.c–e, 1.6.a, 1.6.d, 1.7.c RTBH, 4.1, 4.2, 5.3, 5.6, 5.7.
- **SPRI only, do not teach as SPCOR scope:** route dampening, MSDP, Auto-RP/BSR, SRLG, Tree SID, SR mapping server, 6PE, 6to4.
- ENCOR and ENARSI are IOS XE. SPCOR needs IOS XR syntax too: do not copy their configurations without the XR version.

## 3. Names and versions checked (step 5)

### 3.1 IOS XR

| Point | State on 2026-12-23 | Source |
|---|---|---|
| Latest release | **26.4.1** (page updated December 11, 2026): ASR 9000, NCS 540, 560, 5500, Cisco 8000, XRd, XRv 9000 | https://www.cisco.com/c/en/us/td/docs/routers/iosxr/release-notes/26xx/cisco-asr-9000-series-routers-release-notes-2641.html [WF]; list https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xr-software/products-release-notes-list.html [WF] |
| Release Cisco recommends | 25.2.21 (July 27, 2026) for Cisco 8000, 64-bit ASR 9000, NCS 540/560/5500/5700, XRv 9000, XRd | https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xr-software/222669-recommended-releases-for-ios-xr-routers.html [WF] |
| Generations | "32-bit Cisco IOS XR is also referred to as cXR (Classic XR)."; "64-bit Cisco IOS XR is referred to as eXR (Evolved XR)."; 6.9.2 is the last release for 32-bit-only routers | Same page [WF] |
| XR7 | Named in the NCS 540 setup guides ("Setup Cisco NCS 540 Series Routers with XR7 OS") | https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-setup/77x/b-system-setup-cg-77x-ncs540/medium-xr-routers-overview.html [WS] |
| 25.2 end of life | Announced June 19, 2026; end of sale December 18, 2026; end of support December 31, 2029 | https://www.cisco.com/c/en/us/products/collateral/ios-nx-os-software/ios-xr-software/ios-xr-software-release-25-2-eol.html [WS] |

**Recent IOS XR changes that contradict older courses and guides:**

| Release | Change | Topic |
|---|---|---|
| 26.4.1 [WF] | "removes support for Telnet client and server functionality, TCP/UDP small servers, and IPv4/IPv6 source routing" | 1.6 |
| 26.4.1 [WF] | "SNMPv1, SNMPv2c, and legacy SNMPv3 configurations require the optional snmp-insecure RPM."; "SNMP secure-v3 remains available in the base image." | 5.10 |
| 26.4.1 [WF] | "gRPC requests are denied by default unless access is explicitly authorized through supported mechanisms."; "The router now creates only explicitly configured named servers and enables only their assigned services." | 5.7 |
| 26.3.1 [WF] | **Provider Backbone Bridging removed**, "including IEEE 802.1ah PBB, PBB-VPLS, and PBB-EVPN related configuration" | 4.2.b |
| 26.3.1 [WF] | Legacy SNMP: "deprecated but remain supported", with a warning every 30 days; "SNMP secure-v3 enforces authentication and encryption for every configured user." | 5.10 |
| 25.4.1 [WF] | gRPC certificate location `/misc/config/grpc/` deprecated in favour of SSL profiles; warnings on insecure features start | 5.7 |

Sources: 26.4.1 notes above; 26.3.1 https://www.cisco.com/c/en/us/td/docs/routers/iosxr/release-notes/26xx/cisco-asr-9000-series-routers-release-notes-2631.html ; SNMP https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/system-management/configuration-guide/system-management-configuration-guide-for-cisco-8000-series-routers-cisco-ios-xr-releases/simple-network-management-protocol/security-models-and-levels-for-snmpv1-snmpv2-snmpv3.html ; insecure features and their replacements (March 9, 2026) https://www.cisco.com/c/en/us/products/collateral/ios-nx-os-software/ios-xr-software/ios-xr-resilient-infrastructure-pb.html .

### 3.2 IOS XE and IOS

- **IOS XE latest: 26.2.x** (26.2.1, 26.2.2; page updated December 16, 2026): https://www.cisco.com/c/en/us/td/docs/routers/cloud_edge/c8500/release-notes/releasenotes-c8500-edge-26-2-x.html [WF]. "Proxy ARP is disabled by default across all routed interfaces, SVIs, and subinterfaces."; "EVPN VPWS over SRv6" is new; the web server is off by default, so the Web UI and RESTCONF need `ip http secure-server`.
- **IOS XE 26.1.x:** "all insecure CLI commands are blocked by default" unless `system mode insecure` is set: https://www.cisco.com/c/en/us/td/docs/routers/cloud_edge/c8500/release-notes/releasenotes-c8500-edge-26-1-x.html [WF].
- **SNMPv2c on IOS XE 26.2.x:** "These configurations are not supported in secure mode." Type 0, 5 and 7 passwords are "considered insecure"; types 6, 8 and 9 are recommended: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/resilient-infrastructure-playbook/routing-sd-wan-resilient-infrastructure.html (updated March 22, 2026) [WF].
- IOS XE 17.18.x: end of sale April 30, 2027 [WS] https://www.cisco.com/c/en/us/products/collateral/ios-nx-os-software/ios-xe-17/ios-xe-17-18-x-eol.pdf
- Classic IOS 15.9(3)M: end of sale July 28, 2026, last support July 31, 2031 [WS] https://www.cisco.com/c/en/us/products/collateral/ios-nx-os-software/ios-15-3m-t/15-9-3-m-software-release-eol.html . Topic 1.2.a still asks for IOS.

### 3.3 Platforms

| Platform | State | Source |
|---|---|---|
| ASR 9000 | Current (IOS XR) | https://www.cisco.com/c/en/us/support/routers/asr-9000-series-aggregation-services-routers/products-installation-and-configuration-guides-list.html [WF] |
| NCS 540, 560, 5500, 5700 | Current (IOS XR). NCS 540 **Fronthaul** models: end of sale August 2, 2026, no replacement | https://www.cisco.com/c/en/us/products/collateral/routers/network-convergence-system-500-series-routers/ncs-540-fronthaul-routers-eol.html [WS] |
| NCS 520, 5000, 6000 | End of sale | Category page [WS] |
| Cisco 8000 Series Routers | Current (IOS XR, Silicon One) | https://www.cisco.com/site/us/en/products/networking/sdwan-routers/8000-series/index.html [WS] |
| **Naming trap** | "Cisco 8000 Series **Secure** Routers" are another family (IOS XE, SD-WAN) | https://www.cisco.com/site/us/en/products/networking/sdwan-routers/8000-secure-routers/index.html [WS] |
| **ASR 1000** | **End of sale July 31, 2026**, end of support July 31, 2031 | https://www.cisco.com/c/en/us/support/routers/asr-1000-series-aggregation-services-routers/series.html [WF] |
| **Catalyst 8500** | Named successor of the ASR 1000, **itself end-of-life announced**. C8500-12X and C8500-12X4QC: announced July 29, 2026, last order January 31, 2027, support to January 31, 2032; replaced by C8550-G2 and C8570-G2 | https://www.cisco.com/c/en/us/products/collateral/networking/sdwan-routers/catalyst-8000-edge-platforms/catalyst-c8500-12x-c8500-12x4qc-eol.html [WF]. The series page gives July 31, 2027 / July 31, 2032 for the series: https://www.cisco.com/c/en/us/support/routers/catalyst-8500-series-edge-platforms/series.html [WF] |
| ASR 920 | End of sale March 31, 2027, support to March 31, 2032; ASR 903 and 907 marked EOL | https://www.cisco.com/c/en/us/support/routers/asr-920-series-aggregation-services-router/series.html [WS] ; https://www.cisco.com/c/en/us/support/routers/asr-903-series-aggregation-services-routers/series.html [WS] |
| XRv 9000 (vPE, vBNG) and XRd vRouter licences | Announced July 17, 2026; end of sale January 15, 2027; support to December 31, 2030; "There is no replacement available"; "IOS XR 26.2.2 is the last XR release that will be supported" | https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/xrv9000-vpe-bng-xrd-vrtr-license-eol.html [WF] |
| CSR 1000v | End of support; successor Catalyst 8000V (successor not checked today) | Category page [WS] |
| cBR-8 (DOCSIS) | Last order April 11, 2026, support to April 30, 2031, no replacement | https://www.cisco.com/c/en/us/products/collateral/video/cbr-series-converged-broadband-routers/cbr-8-hardware-eol.html [WS] |
| Routed PON (XGS-PON OLT pluggable) | Current, in NCS 540/5500/5700 10G ports | https://www.cisco.com/c/en/us/td/docs/iosxr/pon/guides/b-cisco-pon-solution/m-cisco-pon-controller-and-transceiver-module.html [WS] |

Advice: name families only when a topic needs it, and never present ASR 1000 as the current IOS XE edge router. The topics name no platform.

### 3.4 NFV, automation and optical

| Name | State | Source |
|---|---|---|
| **NSO** | Current **6.8** (2026-11-19); 6.7.5 (2026-11-30). Full name: Cisco Crosswork Network Services Orchestrator | https://nso-docs.cisco.com/releases ; https://nso-docs.cisco.com/releases/software-lifecycle-support-statement |
| Crosswork Network Controller | 7.2.1 SP (updated November 14, 2026), with NSO 6.4.12 and SR-PCE on XRv 9000 25.4.2 | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/crosswork-network-controller/7-2-1-SP/Release-Notes/release-notes-for-cisco-crosswork-network-controller-release-7-2-1-sp.html [WF] |
| Crosswork Planning | 7.2.1-SP (August 20, 2026) | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/crosswork-planning/7-2-1-sp/release-notes/cisco-crosswork-planning-7-2-1-sp-release-notes.html [WS] |
| **WAN Automation Engine (WAE)** | **Retired:** announced May 19, 2026, end of sale November 15, 2026, last support May 31, 2028. Replaced by Crosswork Planning | https://www.cisco.com/c/en/us/products/collateral/routers/wan-automation-engine/wan-automation-engine-eol.html [WF] |
| **Virtualized Infrastructure Manager (Cisco VIM)** | **Retired:** end of sale June 6, 2025, last support June 30, 2027; moved to HCL | https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/virtualized-infrastructure-manager/virtualized-infrastructure-manager-eol.html [WF] |
| Elastic Services Controller | 5.x and 6 supported | https://www.cisco.com/c/en/us/support/cloud-systems-management/elastic-services-controller-esc/series.html [WS] |
| Routed Optical Networking | Solution Guide release 4.0 (modified May 5, 2026): ZR/ZR+, PLE, Crosswork Hierarchical Controller | https://www.cisco.com/c/en/us/td/docs/optical/ron/4-0/solution/guide/ron-solution-guide-40.html [WS] |
| ETSI NFV MANO | GS NFV-MAN 001 and GS NFV 002 answer (host path not accepted, see section 4) | https://www.etsi.org/deliver/etsi_gs/NFV-MAN/001_099/001/01.01.01_60/gs_NFV-MAN001v010101p.pdf |
| OpenStack | 2026.2 current. Out of the v1.1 topics | https://docs.openstack.org/2026.2/ |
| Ansible `cisco.iosxr`, Terraform `CiscoDevNet/iosxr` | Pages answer | https://docs.ansible.com/projects/ansible/latest/collections/cisco/iosxr/index.html ; https://registry.terraform.io/providers/CiscoDevNet/iosxr/latest |
| MEF | Renamed **Mplify** | https://www.mplify.net/service-standards/underlay-services/carrier-ethernet/ |

**RESTCONF is documented for IOS XE, not IOS XR.** The IOS XR 26.x programmability guide has NETCONF, gRPC/gNMI and YANG chapters and no RESTCONF chapter [WF]; the DevNet matrix shows a dash for XR [WS] (https://developer.cisco.com/site/standard-network-devices/). Teach 5.9 with NETCONF on both systems and RESTCONF on IOS XE only.

**gRPC on IOS XR** [WF]: port 57400 in the examples; `grpc`, `port`, `no-tls`, `tls-mutual`, `certificate-authentication`. From 26.4.1 the documented form is explicitly configured named servers.

### 3.5 Standards

Read from the RFC Editor records on 2026-12-23. URL form: `https://www.rfc-editor.org/info/rfcNNNN/`.

| Area | Current documents |
|---|---|
| IS-IS | RFC 1195, 5120 (multi-topology), 5302, 5305, 5308, 5304 and 5310 (authentication), 8706 (restart) |
| OSPF | RFC 2328, 5340, 3623 and 5187 (graceful restart) |
| BGP | RFC 4271, 4456, 4760, 5065, 7911 (additional paths), 4724 (graceful restart), 9494, 8212, 9234 (roles, OTC) |
| BGP security | RFC 5082 (GTSM), 5925 (TCP-AO), 6811 (origin validation), 8205 (BGPsec), 8955 and 8956 (flowspec), 5635 (RTBH with uRPF), 2827 and 3704, 7454 |
| BGP PIC | Still an Internet-Draft, expires 5 May 2027: https://datatracker.ietf.org/doc/draft-ietf-rtgwg-bgp-pic/ |
| BFD | RFC 5880, 5881, 5883, 7130 (LAG) |
| MPLS, LDP, TE | RFC 3031, 5036, 5443 (LDP-IGP sync), 8277 (labelled unicast), 8029 (LSP ping), 3209, 4090, 3630, 5286, 5462 (EXP renamed Traffic Class) |
| MPLS QoS | RFC 3270 (uniform, pipe, short pipe), 3443, 4124 (DS-TE), 4125 (MAM) and 4127 (RDM), both Experimental |
| Segment routing | RFC 8402, 8660, 8665, 8667, 8669, 9256 (SR Policy), 9830 (SR Policy in BGP), 9350 (Flex-Algo), **9855 (TI-LFA, October 2025)** |
| SRv6 | RFC 8754, 8986, 9252, 9352, **9800 (compressed SIDs, June 2025; NEXT-C-SID is the micro-SID)** |
| PCE | RFC 5440, 8231, 8281, 8664 |
| VPN | RFC 4364, 4659, 4761, 4762, 7432 (EVPN), 8214 (EVPN-VPWS), 8365, 9136, 6513 and 6514 (mVPN), 6388 (mLDP) |
| Multicast | RFC 7761, 5015, 4607, **9776 (IGMPv3, March 2025)**, **9777 (MLDv2)**, 2236, 1112 |
| QoS | RFC 2474, 2475, 2597, 3246, 1633, 2205, 4594, 2697, 2698, 6437 (flow label) |
| IPv6 transition | RFC 6888 (CGN), 6146 (NAT64), 7915, 7599 (MAP-T), 6333 (DS-Lite), 6598 (100.64.0.0/10) |
| Automation | RFC 6241, 6242, 8040, 7950, **8572 (SZTP)**, 7011 (IPFIX), 3954 (NetFlow v9) |
| Management | RFC 3411, 3414–3416 (SNMPv3), 1901 (SNMPv2c, **Historic**), 8907 (TACACS+), 9887 (TACACS+ over TLS 1.3), **9846 (TLS 1.3, July 2026)** |

**Obsoleted, do not cite as current:** 3376 (→9776), 3810 (→9777), 4601 (→7761), 3107 (→8277), 4379 (→8029), 5306 (→8706), 8446 (→9846), 2385 (→5925), 2598 (→3246), 6145 (→7915), 7810 (→8570), 6482 (→9582).

- ITU-T: G.8032/Y.1344 (03/20) in force, with corrigenda of 02/22 and 08/26 (https://www.itu.int/rec/T-REC-G.8032); G.8013/Y.1731 (06/23) with amendment 05/25; G.694.1 (DWDM grid), G.984.1 (GPON), G.9807.1 (XGS-PON) and J.122 (DOCSIS) pages answer.
- IEEE: 802.1ad and 802.1ah are now part of 802.1Q (https://standards.ieee.org/ieee/802.1Q/10323/ ; history https://www.ieee802.org/1/pages/802.1ad.html and https://www.ieee802.org/1/pages/802.1ah.html). MACsec: 802.1AE-2018 with 802.1AEdk-2023 (https://1.ieee802.org/security/802-1ae/).

### 3.6 Coverage of each lettered sub-topic

URL bases (chapter names below are appended to them):

| Mark | Base |
|---|---|
| R | `https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/` (IOS XR) |
| R-rt | R + `routing/configuration/guide/b-routing-cg-asr9000-26xx/` |
| R-mpls | R + `mpls/configuration/guide/b-mpls-cg-asr9000-26xx/` |
| R-sr | R + `segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/` |
| R-l2 | R + `l2vpn/configuration/guide/b-l2vpn-cg-asr9000-26xx/` |
| R-l3 | R + `l3vpn/configuration/guide/b-l3vpn-cg-asr9000-26xx/` |
| R-mc | R + `multicast/configuration/guide/b-multicast-cg-asr9k-26xx/` |
| R-qos | R + `qos/configuration/b-qos-cg-asr9k-26xx/` |
| R-sec | R + `system-security/configuration/guide/b-system-security-cg-asr9000-26xx/` |
| R-ip | R + `ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/` |
| R-if | R + `interfaces/configuration/guide/b-interfaces-hardware-component-cg-asr9000-26xx/` |
| R-prog, R-tel | R + `programmability/configuration/guide/b-programmability-cg-asr9000-26xx/`, `…/b-telemetry-cg-asr9000-26xx/` |
| R-nf, R-cgn | R + `netflow/configuration/guide/b-netflow-cg-asr9k-26xx/`, `cgnat/configuration/guide/b-cgnat-cg-asr9k-26xx/` |
| X | `https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/` (IOS XE 26) |
| X-mpls, X-rt, X-sec | X + `mpls/mpls/`, `ip-routing/b-ip-routing/`, `security-vpn/security-vpn/` |
| X17 | `https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/` (IOS XE 17) |

The chapter lists come from the books' tables of contents [WF], except entries marked [WS]. **Not every chapter was opened: open it before citing it.** The `X-sec` base was rebuilt from the book URL; check it on first use.

**1.0 Architecture**

| Sub-topic | IOS XR | IOS XE or other |
|---|---|---|
| 1.1.a Core architectures | R-l2 `carrier-ethernet-model.html`; R-sr `about-segment-routing.html` | Unified MPLS: see 3.1.d |
| 1.1.b Transport | R-if `configuring-dense-wavelength-division-multiplexing-controllers.html`; Routed PON guide [WS] | ITU-T pages above. **No Cisco router guide for xDSL or DOCSIS basics** |
| 1.1.c Mobility | 5G xHaul page [WS]: https://www.cisco.com/site/us/en/solutions/service-provider/5g-network-architecture/5g-transport/converged-5g-xhaul-transport/index.html | 3GPP and O-RAN hosts not accepted |
| 1.1.d Routed optical network | R-if `configuring-400G-digital-coherent-optics.html`; RON Solution Guide 4.0 [WS] | – |
| 1.2.a–c IOS, IOS XE, IOS XR | "Recommended releases" page (3.1) | IOS XE 26 guides list: https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xe-26/products-installation-and-configuration-guides-list.html |
| 1.3.a, 1.3.b NFV | Elastic Services Controller page [WS] | https://www.etsi.org/technologies/nfv |
| 1.3.c, 1.3.d Containers, hosting | https://www.cisco.com/c/en/us/td/docs/iosxr/asr9000/app-hosting/b-application-hosting-configuration-guide-asr9000.html | IOS XE programmability guide (5.9) |
| 1.4.a MPLS QoS models | "Modular QoS Deployment Scenarios" (7.11.x) [WS]: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/711x/qos/configuration/guide/b-qos-cg-asr9k-711x/modular-qos-deployment-scenarios.html | X-mpls `m_mp-diffserv-tun-mode.html` |
| 1.4.b MAM, RDM, CBTS, PBTS, DS-TE | R-mpls `implementing-mpls-te.html` (MAM, RDM, PBTS; **no CBTS**) | X-mpls `m_mp-te-diffserv-aw.html`, `m_mp-te-tun-select-xe.html` (CBTS) |
| 1.4.c DiffServ, IntServ | R-qos `modular-qos-overview.html` | RFC 2475, 1633 |
| 1.4.d Trust boundaries | R-qos `config-mod-qos-service-packet-classification.html` (nearest) | X `quality-of-service/quality-of-service.html` |
| 1.4.e IPv6 flow label | **None found** | RFC 6437 |
| 1.5.a LPTS, CoPP | R-ip `implementing-lpts.html` | X17 `qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html` [WS] |
| 1.5.b TTL security, authentication | GTSM [WS]: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html ; R-sec `implementing-keychain-management.html` | `neighbor ttl-security hops` [WS]: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-16-12/irg-xe-16-12-book/configuring-bgp-neighbor-session-options.html |
| 1.5.c "BGP prefix suppression" | **No Cisco feature found under this name** | Only OSPF prefix suppression: X-rt `m_iro-pref-supp-v3.html` |
| 1.5.d LDP security | R-mpls `implementing-mpls-ldp.html` | X-mpls `m_mp-ldp-md5-global.html`, `m_mp-ldp-inbound-filtr.html`, `m_mp-ldp-alloc-filter.html` |
| 1.5.e BGPsec | **No Cisco configuration page found.** R-rt `implementing-bgp.html` covers RPKI origin validation, which is not BGPsec | RFC 8205; X-rt `m_irg-origin-as-0.html` (origin validation) |
| 1.5.f Flowspec | R-rt `implementing-bgp-flowspec.html` | X-rt `m_bgp-flow-specification-client.html`, `m_flowspec-route-reflection.html` |
| 1.6.a Traceback | **Ambiguous** | Cisco uses "traceback" for following attack traffic back to its source [WS]: https://sec.cloudapps.cisco.com/security/center/resources/guide_ddos_defense.html |
| 1.6.b AAA, TACACS+ | R-sec `configuring-aaa-services.html` | X-sec `m_sec-cfg-tacacs-0.html`, `m_sec-cfg-authentifcn-0.html` |
| 1.6.c REST API security | R-sec `implementing-management-plane-protection.html` (nearest) | RFC 8040; RESTCONF chapter (5.9) |
| 1.6.d DDoS | R-sec `implementing-asr9000-vddos-mitigation.html` | https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening ; https://sec.cloudapps.cisco.com/security/center/resources/Cisco-IOS-XR-HardeningGuide |
| 1.7.a uRPF | R-rt `implementing-data-plane-security.html` or R-ip `Implementing-cisco-express-forwarding.html` (which one holds uRPF not checked) | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/sec_data_urpf/configuration/xe-16/sec-data-urpf-xe-16-book/cfg-unicast-rpf.pdf [WS] |
| 1.7.b ACLs | R-ip `Implementing-access-lists-and-prefix-lists.html` | X-sec `m_sec-access-list-ov-0.html` |
| 1.7.c RTBH | [WS] https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/remotely-triggered-blackhole-filtering.html ; older ASR 9000 note https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116386-configure-asr9000-00.html | IOS, IOS XE and IOS XR in IPv6 [WS]: https://sec.cloudapps.cisco.com/security/center/resources/ipv6_remotely_triggered_black_hole |
| 1.7.d MACsec | R-sec `implementing-macsec-encryption.html` | X-sec `m_wan_macsec_MKA_support_enhancements.html` |

**2.0 Networking**

| Sub-topic | IOS XR | IOS XE or other |
|---|---|---|
| 2.1.a–d IS-IS | R-rt `implementing-is-is.html` | X-rt `m_ip6-route-mult-isis-xe.html` (multitopology); book X `ip-routing/b-ip-routing.html` |
| 2.2.a–d OSPF | R-rt `implementing-ospf.html` | X-rt `m_ip6-route-ospfv3-xe.html`; same book |
| 2.3, 2.4.d Path selection | [WS] https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html | Same book |
| 2.4.a–c, e, f | R-rt `implementing-bgp.html` | Same book |
| 2.4.g, 2.4.h Additional Paths, PIC | R-rt `implementing-bgp.html` | X-rt `m_irg-additional-paths.html`, `m_irg-bgp-mp-pic-0.html` |
| 2.5 RPL, route maps | R-rt `implementing-routing-policy.html` | Same book (route maps) |
| 2.6.a, 2.6.b Troubleshoot | "Verify" and troubleshooting parts of the chapters above | Same |
| 2.7 IPv6 transition | R-cgn `cgipv6-over-vsm.html` (NAT44, NAT64, DS-Lite, MAP-T), `cgipv6-without-service-modules.html` | X17 `ip-addressing/b-ip-addressing/` `m_iadnat-cgn.html`, `m_iadnat-stateful-nat64.html`, `m_ip-nat-divi-v4v6.html` [WS]. **DS-Lite found on IOS XR only** |
| 2.8.a, 2.8.b NSF, NSR | R-rt `implementing-bgp.html`, `implementing-ospf.html`, `implementing-is-is.html` | X-rt `m_irg-nsf-awareness.html`, `m_irg-nsr-sso-0.html`, `m_iro-nsr-ospf-0.html`, `m_ip6-route-ospfv3-gr-rest-xe.html` |
| 2.8.c BFD | R-rt `implementing-bfd.html` | X-rt `m_irb-bi-fwd-det-0.html` |
| 2.8.d Link aggregation | R-if `configuring-link-bundling.html` | X `lan-wan/lan-wan.html` |

**3.0 MPLS and Segment Routing**

| Sub-topic | IOS XR | IOS XE or other |
|---|---|---|
| 3.1.a–c LDP | R-mpls `implementing-mpls-ldp.html` | X-mpls `m_mp-ldp-igp-synch.html`, `m_mp-ldp-sessn-prot.html`, `m_mp-ldp-overview.html` |
| 3.1.d Unified MPLS | [WS] https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html | [WS] https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html . No guide chapter |
| 3.1.e MPLS OAM | R-mpls `implementing-mpls-oam.html` | X-mpls `m_mp-em-lsp-ping-atom.html` |
| 3.2.a IGP extensions | R-mpls `implementing-mpls-te.html` | X-mpls `m_mp-te-enhance-xe.html`; RFC 3630, 5305 |
| 3.2.b RSVP | R-mpls `implementing-rsvp.html` | RFC 3209 |
| 3.2.c FRR | R-mpls `implementing-mpls-te.html`; R-rt `ipv4-ipv6-loop-free-alternate-fast-reroute.html` | X-mpls `m_mp-te-frr-node-prot-0.html` |
| 3.3.a Segment types | R-sr `about-segment-routing.html`, `configure-srgb-srlb.html` | X `segment-routing/segment-routing-guide.pdf` [WS] |
| 3.3.b Control plane | R-sr `configure-sr-for-is-is-protocol.html`, `configure-sr-for-ospf-protocol.html`, `configure-sr-for-bgp.html` | Same PDF |
| 3.3.c SR-TE | R-sr `configure-sr-te-policies.html` | Same PDF |
| 3.3.d TI-LFA | R-sr `configure-ti-lfa.html` | Same PDF; RFC 9855 |
| 3.3.e PCE-PCC | R-sr `configure-sr-pce.html` | RFC 5440, 8231 |
| 3.3.f Flexible algorithm | R-sr `enabling-sr-flexible-algorithm.html` | RFC 9350 |
| 3.3.g SRv6 | R-sr `configure-srv6-micro-sid.html`, `configure-srv6-full-length-sid.html`, `configure-srv6-traffic-engineering.html` | [WS] https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/seg_routing/configuration/xe-17/segrt-xe-17-book/m_srv6.html |

SRv6 wording in the micro-SID chapter [WF]: uN is "A short notation for the NEXT-CSID (Compressed SID) End behavior."; "H.Encaps—SR Headend Behavior with Encapsulation in an SRv6 Policy". It has an SRv6/MPLS L3 Service Interworking Gateway section.

**4.0 Services**

| Sub-topic | IOS XR | IOS XE or other |
|---|---|---|
| 4.1.a EVPN | R-l2 `evpn-features.html`, `configure-evpn-irb.html`, `evpn-virtual-private-wire-service.html` | X-mpls `m-bgp-evpn-mpls.html`, `m-ce-evpn-single-homing.html`, `m-ce-evpn-multihoming.html` |
| 4.1.b Inter-AS VPN | R-l3 `implementing-mpls-layer-3-VPNs.html` | X-mpls `m_mp-vpn-connect-asbr.html` (B), `m_mp-vpn-connect-ipv4.html` (C), `m_mp-vpn-ias-optab.html` (AB) |
| 4.1.c CSC | Same R-l3 chapter | X-mpls `m_mp-carrier-ldp-igp.html`, `m_mp-carrier-bgp.html` |
| 4.1.d mVPN | R-mc `Implementing-layer3-multicast.html` | [WS] https://www.cisco.com/c/en/us/support/docs/ip/multicast/200512-Configure-mVPN-Profiles-within-Cisco-IOS.html |
| 4.2.a Ethernet services | R-l2 `carrier-ethernet-model.html` (all four), `m-implement-point-to-point-layer-2-services.html`, `implementing-multipoint-layer-2-services.html` | X-mpls `m_mp-any-transport-xe.html` (E-Line), `m-mp-vpls.html` (E-LAN). **No E-Tree or E-Access chapter found** |
| 4.2.b 802.1ad | R-l2 `carrier-ethernet-model.html` | IEEE pages above |
| 4.2.b **802.1ah** | **Removed in 26.3.1.** Last guides, 24.x [WS]: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/24xx/l2vpn/configuration/guide/b-l2vpn-cg-asr9000-24xx/m-implement-provider-backbone-bridge.html | https://www.ieee802.org/1/pages/802.1ah.html |
| 4.2.b G.8032 | R-l2 `implementing-multipoint-layer-2-services.html` | ASR 900 only [WS]: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/lanswitch/configuration/xe-3s/asr903/17-1-1/b-lanswitch-ethernet-channel-xe-17-1-asr900/itu_t_g_8032_ethernet_ring_protection_switching.html |
| 4.2.c Ethernet OAM | R-if `configuring-ethernet-oam.html` | X17 `application-services/b-application-services/` `m_ce-cfm-ieee-xe.html`, `m_ce-cfm-y1731-ieee.html` [WS] |
| 4.2.d VLAN tags | R-l2 `carrier-ethernet-model.html` (push, pop, rewrite) | – |
| 4.3.a Intra-AS VPN | R-l3 `implementing-mpls-layer-3-VPNs.html` | [WS] https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mp_l3_vpns/configuration/xe-17/mp-l3-vpns-xe-17-book/mpls-virtual-private-networks.html |
| 4.3.b Shared services | **Thin:** same chapter for route targets; no extranet chapter seen | Same IOS XE book (Internet access from a VRF) [WS] |
| 4.4.a, 4.4.b Multicast | R-mc `Implementing-layer3-multicast.html` | X `ip-multicast/ip-multicast.html` |
| 4.5.a Classification, marking | R-qos `config-mod-qos-service-packet-classification.html` | X `quality-of-service/quality-of-service.html` |
| 4.5.b Avoidance, policing, shaping | R-qos `config-modular-qos-congestion-avoidance.html`, `config-mod-qos-congestion-management.html` | Same |

Service definitions in the Carrier Ethernet chapter [WF]: "An E-Line is a point-to-point Ethernet service that connects exactly 2 UNIs."; "An E-Access Service is an OVC-based service with at least one UNI OVC End Point and one ENNI End Point."

**5.0 Automation and Assurance** (no lettered sub-topics)

| Topic | IOS XR | IOS XE or other |
|---|---|---|
| 5.1, 5.4 APIs, YANG | R-prog `drive-network-automation-using-programmable-yang-data-models.html`, `unified-data-models.html` | https://www.openconfig.net/docs/ ; https://developer.cisco.com/yangsuite/ |
| 5.2 REST script | – (no RESTCONF chapter) | RESTCONF [WS]: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_restconf.pdf |
| 5.3 NSO | https://nso-docs.cisco.com/ | https://developer.cisco.com/docs/nso/ |
| 5.5 Ansible, Terraform | Ansible and Terraform pages in 3.4 | Same hosts |
| 5.6 Secure ZTP | [WS] https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/system-setup/24xx/b-system-setup-cg-24xx-ncs540/configure-secure-ztp.html | RFC 8572 |
| 5.7 gRPC, gNMI, dial-in/out | R-prog `use-grpc-protocol-to-define-network-operation-with-data-models.html`; R-tel `dial-out-telemetry-session-from-router-to-destination.html`, `dial-in-telemetry-session-from-destination-to-router.html` | IOS XE 26 guide: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg.html |
| 5.8 NetFlow, IPFIX | R-nf `configuring-netflow.html`, `ipfix.html` | RFC 7011 |
| 5.9 NETCONF, RESTCONF | R-prog `use-netconf-protocol-to-define-network-operation-with-data-models.html` (NETCONF only) | IOS XE 26 guide |
| 5.10 SNMP | Cisco 8000 SNMP page in 3.1. The ASR 9000 26.x system management guide has no SNMP chapter [WF] | X `system-management/system-management.html` |

### 3.7 Thin or uncovered sub-topics

1. **1.5.c "BGP prefix suppression":** no Cisco feature by that name. Do not write a question on such a command.
2. **1.5.e BGPsec:** describe from RFC 8205 only, and do not present RPKI origin validation as BGPsec.
3. **1.6.a Traceback:** undefined by Cisco in the topics. The security meaning (tracing attack traffic to its source) fits, but that is my reading.
4. **4.2.b 802.1ah:** still in the topics, removed from IOS XR 26.3.1. Teach the concept (MAC-in-MAC), not a current configuration.
5. **1.1.b** xDSL, DOCSIS, TDM; **1.4.d**, **1.4.e**, **4.3.b** on IOS XR; **4.2.a** E-Tree and E-Access on IOS XE: general or standards sources only.

### 3.8 Retired, renamed or changed since the topics were written (2024-05)

- WAN Automation Engine → Crosswork Planning.
- Cisco Virtualized Infrastructure Manager → moved to HCL.
- ASR 1000: end of sale. Catalyst 8500-12X/12X4QC: end of sale announced, replaced by 8500 Series Secure Routers.
- cBR-8 and ASR 920/903/907: end-of-life announced or past.
- XRv 9000 vPE/vBNG and XRd vRouter licences: end of sale January 15, 2027.
- MEF → Mplify.
- 300-535 SPAUTO exam: retired February 2, 2026.
- IOS XR numbering went from 24.x/25.x to 26.x; IOS XE from 17.18 to 26.x.
- IOS XR: Telnet and PBB removed; SNMPv2c needs an extra RPM. IOS XE 26: insecure commands blocked by default.

## 4. Documentation hosts (step 6)

Each URL below answered 200 on 2026-12-23 (`www.cisco.com` through WebFetch) unless noted. Acceptance was tested with `isDocsUrl(url, VENDORS.cisco)`, read only.

| Host | Example | Accepted |
|---|---|---|
| www.cisco.com | https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/interfaces/configuration/guide/b-interfaces-hardware-component-cg-asr9000-26xx.html | Yes |
| sec.cloudapps.cisco.com | https://sec.cloudapps.cisco.com/security/center/resources/Cisco-IOS-XR-HardeningGuide | Yes |
| nso-docs.cisco.com | https://nso-docs.cisco.com/releases | Yes |
| developer.cisco.com | https://developer.cisco.com/yangsuite/ | Yes |
| learningcontent.cisco.com | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-501_SPCOR_v.1.1.pdf | Yes |
| www.rfc-editor.org | https://www.rfc-editor.org/info/rfc8402/ | Yes |
| datatracker.ietf.org | https://datatracker.ietf.org/doc/draft-ietf-rtgwg-bgp-pic/ | Yes |
| standards.ieee.org | https://standards.ieee.org/ieee/802.1Q/10323/ | Yes |
| www.ieee802.org | https://www.ieee802.org/1/pages/802.1ah.html | Yes |
| 1.ieee802.org | https://1.ieee802.org/security/802-1ae/ | **No** (only `/dcb/`) |
| www.itu.int | https://www.itu.int/rec/T-REC-G.8032 | Yes (`/rec/`) |
| www.mplify.net | https://www.mplify.net/service-standards/underlay-services/carrier-ethernet/ | Yes |
| www.openconfig.net | https://www.openconfig.net/docs/ | Yes |
| github.com | https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md (403 from here; link listed on openconfig.net) | Yes |
| grpc.io | https://grpc.io/docs/ (not opened) | Yes |
| docs.ansible.com | https://docs.ansible.com/projects/ansible/latest/collections/cisco/iosxr/index.html | Yes |
| registry.terraform.io | https://registry.terraform.io/providers/CiscoDevNet/iosxr/latest | Yes |
| www.etsi.org | https://www.etsi.org/technologies/nfv (redirects to a general page) | Yes (`/technologies/`) |
| www.etsi.org | https://www.etsi.org/deliver/etsi_gs/NFV/001_099/002/01.02.01_60/gs_NFV002v010201p.pdf | **No** |
| www.o-ran.org | https://www.o-ran.org/specifications | **No** |
| www.3gpp.org | https://www.3gpp.org/technologies/5g-system-overview | **No** |
| docs.openstack.org | https://docs.openstack.org/2026.2/ | **No** (not needed in v1.1) |
| xrdocs.io | https://xrdocs.io/design/blogs/latest-converged-sdn-transport-hld | **No** |
| www.segment-routing.net | https://www.segment-routing.net/ | **No** |
| www.iso.org | 403 | **No** |

Additions worth a decision by the orchestrator:
- `www.etsi.org` path `/deliver/etsi_gs/` (1.3.a–b: the accepted ETSI page is now too general).
- `1.ieee802.org` path `/security/` (1.7.d MACsec).
- `www.o-ran.org` and `www.3gpp.org` (1.1.c).
- `spcor` in `catalogOrder`.

`xrdocs.io` is optional: useful Cisco engineering designs, but blog format. For IS-IS, RFC 1195 replaces the ISO page.

## Chapter to complete / correct

No SPCOR course exists yet in `content/`, so there is no chapter or sentence to correct. For the author of the new course:

| Chapter to write | Sentence to avoid | Correct statement | Source |
|---|---|---|---|
| Presentation | "The exam is SPCOR v1.2" | The exam is v1.1; v1.2 is the course | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-501_SPCOR_v.1.1.pdf |
| Carrier Ethernet (4.2) | "Configure 802.1ah PBB on current IOS XR" | PBB was removed in IOS XR 26.3.1 | https://www.cisco.com/c/en/us/td/docs/routers/iosxr/release-notes/26xx/cisco-asr-9000-series-routers-release-notes-2631.html |
| SNMP (5.10) | "SNMPv2c works by default on every release" | IOS XR 26.4.1 needs the snmp-insecure RPM; IOS XE 26.2.x does not support it in secure mode | https://www.cisco.com/c/en/us/td/docs/routers/iosxr/release-notes/26xx/cisco-asr-9000-series-routers-release-notes-2641.html |
| Management plane (1.6) | "Enable Telnet on IOS XR" | Telnet was removed in IOS XR 26.4.1 | Same page |
| gRPC (5.7) | "Any authenticated gRPC request is accepted" | From IOS XR 26.4.1 requests are denied unless explicitly authorized | Same page |
| RESTCONF (5.9) | "Configure RESTCONF on IOS XR" | Documented for IOS XE; use NETCONF or gNMI on IOS XR | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg.html |
| MPLS TE QoS (1.4.b) | "CBTS on IOS XR" | PBTS is the IOS XR feature, CBTS the IOS XE one | https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html |
| Automation | "WAE is Cisco's planning tool" | Retired, replaced by Crosswork Planning | https://www.cisco.com/c/en/us/products/collateral/routers/wan-automation-engine/wan-automation-engine-eol.html |
| BGP security (1.5) | "RPKI origin validation is BGPsec" | Two separate mechanisms | https://www.rfc-editor.org/info/rfc8205/ |
| Multicast, TLS, TI-LFA | RFC 3376, 3810, 8446 or a TI-LFA draft as current | RFC 9776, 9777, 9846, 9855 | https://www.rfc-editor.org/info/rfc9776/ |

For questions on release-dependent behaviour, name the release in the question. Prefer behaviour common to 24.x–26.x: the topics date from 2024 and Cisco does not say which release the exam uses.

## Remaining doubts

1. **Next version.** This quarter is the publication slot in Cisco's example cycle. Nothing is published on 2026-12-23; check the Service Provider tab again before release.
2. **Software releases used in the exam** are not published.
3. **1.5.c and 1.6.a** have no Cisco definition (section 3.7).
4. **gRPC on IOS XR:** the extract I got did not settle whether TLS is on by default. Read the page before writing a question on it.
5. **GTSM with eBGP multihop on IOS XR:** older documents say not supported; the Cisco 8000 page seems to show both together [WS]. No question on this.
6. **XR7:** no Cisco page opened that defines it against eXR.
7. **Catalyst 8500 end of sale:** January 31, 2027 (two models) on the notice, July 31, 2027 on the series page. The notice is the more specific source.
8. **XRv 9000:** the end-of-sale notice covers vPE/vBNG licences and does not mention route-reflector or SR-PCE use.
9. **Crosswork Planning 8.0** is mentioned in a November 2026 xrdocs.io article; its release date was not found.
10. **[WS] rows** were not opened; most of the IOS XE 17 chapters are in that group.
11. **SNMP on IOS XR** is sourced from the Cisco 8000 guide, not an ASR 9000 one.
