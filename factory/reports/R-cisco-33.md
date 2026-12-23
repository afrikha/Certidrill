# R-cisco-33 — Official facts and exam topics for 300-510 SPRI (CCNP Service Provider concentration exam)

Research date: 2026-12-23. Pages were read on that date. Text in quotation marks is verbatim, except on `[WF]` and `[WS]` rows (see below).
Method: Learning Network (LN) pages need JavaScript: read with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl`. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence. Long chapters were read only in part.
- **[TOC]** = chapter seen in the table of contents of a guide I opened; the chapter itself was not opened.
- **[WS]** = seen only in a web search result, page not opened. Open it before citing it.
- **(R-cisco-NN)** = fact taken from that report, not reread.
- No mark = page read directly (`curl` or Chromium).

**Access notes**
- **Rule slip, one message:** a `www.cisco.com` WebFetch (IOS XR support page) was sent in the same message as two web searches. Every other `www.cisco.com` WebFetch was alone.
- Refusals, not worked around: `www.iso.org` (403, page of ISO/IEC 10589). `curl` to `home.pearsonvue.com` failed on certificate verification. Guessed PDF names on `learningcontent.cisco.com` return 403, as non-existent files do there.
- 404 on two guessed IOS XE guide addresses; the real ones were found by search.
- No page addressed an instruction to an AI.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-510 SPRI v1.1 | `factory/sources/cisco/300-510-v1.1.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-510_SPRI_v1.1.pdf |

PDF created 2024-05-13, 3 pages. Its footer says "This document is Cisco Confidential", although Cisco links it publicly from the LN page. The LN page has the same topics.

## Certidrill code: `spri`

- Code, title and version confirmed. PDF title: "Implementing Cisco Service Provider Advanced Routing Solutions v1.1 (300-510)".
- The PDF names the course "Implementing Cisco Service Provider Routing Solutions"; the course page says "Implementing Cisco Service Provider **Advanced** Routing Solutions (SPRI)" [WF].
- `spri` (and `spcor`) are **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited). The list ends with `"wlcor", "wlsi", "clcor", "clhct"`.

## 0. Versions (step 1)

**Only one version: v1.1, live since 2024-09-20. No new version, renaming or retirement is announced.** A candidate sits v1.1 on 2026-12-23, and still v1.1 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Service Provider tab (under "More"): https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=a9b02 | "300-510 SPRI v1.1 / Updated September 20th, 2024 / SPRI v1.1 Release Notes / Exam Topics". No later entry, no learning matrix for SPRI. |
| LN topics page: https://learningnetwork.cisco.com/s/spri-exam-topics | "300-510 SPRI v1.1 Exam Topics and Study Guide" |
| Release notes: https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_SP_v1.1_Minor_Update_Release_Notes_032026.pdf (created 2026-03-13) | "Below is a summary of the blueprint changes that will go live on September 20, 2024."; "300-535 SPAUTO – The exam reached end-of life on February 2, 2026" (another exam of the track) |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/spri.html | "300-510 SPRI". No version, date or retirement notice [WF] |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | SPRI, CCNP Service Provider, "English". No notice [WF] |
| Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/service-provider/ccnp-service-provider/index.html | Core 350-501 SPCOR plus one of 300-510 SPRI, 300-515 SPVI, 300-540 SPCNI. No notice of change [WF] |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html | SPRI is absent [WF] |
| Learning blog: https://blogs.cisco.com/learning | No Service Provider post on the index, in the feed or in a search |
| Cisco Press updates: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | For CCNP Service Provider, only the SPCOR 350-501 book. No SPRI book listed. |

- **When Cisco reviews this track:** the roadmap at-a-glance (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf) gives for "CCNA & Service Provider": "Q3: Job task review/analysis / Q4: New blueprints published / Q1: Updated exam go live". It is "an example of a typical yearly cycle".
- **Notice rule** (roadmaps FAQ): "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." Exams "will be updated only if necessary".
- **Inference, not a Cisco statement:** with nothing published today, a minor change could not go live before about 2027-03-23, a major one before about 2027-06-23. We are in the publication quarter (Q4): **reread the Service Provider tab just before publishing the course.**

## 1. Facts (v1.1)

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Service Provider Advanced Routing Solutions v1.1 (300-510 SPRI) | PDF title |
| Description | "This exam tests a candidate's knowledge of implementing service provider advanced routing technologies including routing protocols, policy language, MPLS, and segment routing. The course, Implementing Cisco Service Provider Routing Solutions, helps candidates to prepare for this exam." | PDF (line breaks removed) |
| Duration | 90 minutes | PDF "is a 90-minute exam associated with the CCNP Service Provider Certification"; exam page [WF] |
| Price | US$300 or Cisco Learning Credits | exam page "$US300, or use Cisco Learning Credits" [WF] |
| Languages | **English only. Not offered in French.** | exam page, exam list and certification page [WF] |
| Question formats | Performance-based (lab) items are named; the other formats are **not listed** on the SPRI pages | LN "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." |
| Number of questions, passing score | **not published** | same LN quote; nothing on the exam page [WF] or in the PDF |
| Results | pass/fail, within 48 hours | certification page [WF] |
| First / last test date | 2024-09-20 / not announced | §0 |
| What it earns | Cisco Certified Specialist - Service Provider Advanced Routing Implementation; concentration exam of CCNP Service Provider (with 350-501 SPCOR) | exam page [WF] |
| Prerequisites | None listed | certification page [WF] |
| Validity / recertification | 3 years; counts | certification page, exam page [WF] |
| Delivery | Pearson VUE | https://home.pearsonvue.com/cisco (R-cisco-10, R-cisco-21, not reopened) |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Unicast Routing | 35% | 1.1–1.7 (7) | 1.2.a–b (2), 1.3.a–b (2), 1.4.a–b (2), 1.5.a–j (10), 1.6.a–e (5), 1.7.a–g (7) = 28 |
| 2.0 Multicast Routing | 15% | 2.1–2.4 (4) | 2.1.a–c (3), 2.2.a–f (6), 2.3.a–d (4), 2.4.a–b (2) = 15 |
| 3.0 Routing Policy and Manipulation | 25% | 3.1–3.4 (4) | 3.2.a–j (10), 3.3.a–b (2), 3.4.a–b (2) = 14 |
| 4.0 MPLS and Segment Routing | 25% | 4.1–4.4 (4) | 4.1.a–e (5), 4.2.a–d (4), 4.3.a–e (5), 4.4.a–d (4) = 18 |
| **Total** | **100%** | **19** | **75** |

Notes on the text:
- 1.1 and 3.1 have no lettered sub-topic.
- Verbs: *Troubleshoot* 1.2, 1.3, 1.5, 2.4, 3.3, 3.4, 4.1; *Implement* 1.7, 2.3, 4.2, 4.3, 4.4; *Describe* 1.4, 1.6, 2.2, 3.2; *Compare* 1.1, 2.1, 3.1. Twelve topics out of 19 ask for configuration or troubleshooting: questions need outputs and configurations.
- The topics name no operating system. 3.1, 3.2.d, 3.2.g and 3.2.j (RPL, sets, parameters) and 4.2.d (`sr-prefer`) are IOS XR words; "route maps" is IOS XE.
- The official course (https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/spri.html [WF]) adds nothing outside the topics; its labs include ODN, Flexible Algorithm, TI-LFA and SRv6.

## 2. Differences and shared topics (step 4)

No new version, so no differences with a future one. For information, **v1.0 → v1.1** (release notes, 2024-09-20):

- Added: 1.5.j FlowSpec; 1.6.d IPv6 policy enforcement; 1.6.e NAT64 and MAP-T; 2.2.f IGMP, IGMPv3 and MLD; "Phantom RP" in 2.3.a; 4.3.d SRLG; 4.3.e Tree SID; 4.4.c Flexible algorithm; 4.4.d Locator, micro-segment, encapsulation, and interworking gateway.
- Verb changed from Describe to Implement: 4.3 and 4.4. Removed: nothing.

**Shared with other exams.** The overlap is by subject; the verbs and the depth differ. My comparison of the saved topic files:

| SPRI v1.1 | SPCOR v1.1 (`350-501-v1.1.txt`) | ENARSI v1.1 (`300-410-v1.1.txt`) | ENCOR v1.2 (`350-401-v1.2.txt`) |
|---|---|---|---|
| 1.1 OSPF / IS-IS | 2.1, 2.2 | OSPF only: 1.10 | OSPF only: 3.2.a |
| 1.2 OSPF multiarea | 2.2, 2.6 | 1.10.a–d, 1.5 | 3.2.b |
| 1.3 IS-IS multilevel | 2.1, 2.6 | — | — |
| 1.4 BGP scalability | 2.4 (in part) | 1.11.d (route reflector; confederations are excluded) | — |
| 1.5.a, b, d, i | 2.3, 2.4, 2.6 | 1.11 (1.11.d excludes multiple route reflectors) | 3.2.c (eBGP, directly connected) |
| 1.5.c confederations, 1.5.h dynamic neighbors | — | excluded by 1.11.d | — |
| 1.5.e TTL security, inter-domain security | 1.5.b, 1.5.e | — | — |
| 1.5.f maximum prefix, 1.5.g dampening | — | — | — |
| 1.5.j FlowSpec | 1.5.f | — | — |
| 1.6.a–b tunnels | — | 2.3.a (GRE/mGRE, neighbouring subject) | 2.2.b (GRE and IPsec, neighbouring subject) |
| 1.6.c 6PE | — | 2.1, 2.2 (MPLS base) | — |
| 1.6.d IPv6 policy enforcement | 1.7.b (ACLs) | 3.2.b, 1.6 | 3.2.d, 5.2.a |
| 1.6.e NAT64, MAP-T | 2.7 | — | — |
| 1.7.a BFD | 2.8.c | 1.8 | — |
| 1.7.b–c NSF, NSR | 2.8.a, 2.8.b | — | — |
| 1.7.e, g PIC, add-path | 2.4.g, 2.4.h | — | — |
| 1.7.f LFA | 3.2.c, 3.3.d (neighbouring) | — | — |
| 2.x Multicast | 4.4, 4.1.d (mVPN) | — | 3.3.d (RPF, PIM-SM, IGMPv2/v3, SSM, bidir, MSDP) |
| 3.x Policy | 2.5 | 1.2, 1.3, 1.4, 1.11.e (route maps, no RPL) | 3.2.b filtering (in part) |
| 4.1 MPLS | 3.1, 3.2 | 2.1 (describe) | — |
| 4.2 Segment routing | 3.3.a, b, d | — | — |
| 4.3 SR-TE | 3.3.c, 3.3.e | — | — |
| 4.4 SRv6 | 1.1.a, 3.3.f, 3.3.g | — | — |

- **Closest exam: SPCOR.** It *describes* segment routing (3.3); SPRI *implements* it. Write SPRI questions on configuration and faults, not on definitions, to avoid duplicates.
- Only in SPRI among these four: confederations, dynamic neighbors, maximum prefix, dampening, 6to4, 6PE, phantom RP, anycast RP, Tree SID, SRLG, mapping server.

## 3. Names and versions checked (step 5)

### 3.1 IOS XR

| Name | Status on 2026-12-23 | Page |
|---|---|---|
| Current release | **26.4.1** (release notes updated December 11, 2026) | https://www.cisco.com/c/en/us/td/docs/routers/iosxr/release-notes/26xx/cisco-asr-9000-series-routers-release-notes-2641.html [WF] |
| Releases listed | 26.4.1, 26.3.1, 26.2.2, 26.2.1, 26.1.2, 26.1.1, 25.4.2, 25.4.1. End-of-life notices exist for 25.3 (16-Sep-2026), 25.2 (19-Jun-2026), 25.1 (31-Mar-2026), 24.4 (18-Dec-2025), 7.11 (06-Dec-2024) | https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xr-software/series.html [WF] |
| New in 26.4.1 | BGP route leak prevention with roles and OTC; several Level-1 areas in one IS-IS instance; SRv6 multicast VPN with MoFRR | release notes above [WF] |
| Removed in 26.4.1 | Telnet, small servers, source routing. Deprecated: plain-text and Type 7 passwords in OSPF, BGP, IS-IS, LDP (use a keychain or Type 6) | release notes above [WF] |
| Numbering | New scheme (year.quarter) since 24.1.1. The 32-bit IOS XR ended with 6.9.2 | https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xr-software/222669-recommended-releases-for-ios-xr-routers.html [WS] |

### 3.2 IOS XE and hardware

| Name | Status on 2026-12-23 | Page |
|---|---|---|
| IOS XE | Release notes 26.2.x (16-Dec-2026), 26.1.x (23-Nov-2026), 17.18.x (21-Dec-2026), 17.15.x | https://www.cisco.com/c/en/us/support/routers/catalyst-8500-series-edge-platforms/series.html [WF] |
| Catalyst 8500 | End of sale announced: 31-Jul-2027; end of support 31-Jul-2032 | same page [WF] |
| ASR 1000 | **End of sale 31-Jul-2026**; end of support 31-Jul-2031; notes up to 17.18.x | https://www.cisco.com/c/en/us/support/routers/asr-1000-series-aggregation-services-routers/series.html [WF] |
| ASR 9000 RSP 880 card | End of support 27-Oct-2026 (other cards continue) | end-of-life notice of the RSP 880 [WS] |

Do not tie a question to a hardware model or a release number, except for a documented behaviour change.

### 3.3 Path Computation Element and controllers

- **SR-PCE** is the current name: the IOS XR stateful PCE, fed by the IGP or BGP-LS, talking PCEP to the PCCs. IOS XRv 9000 is the recommended platform. `XRS/configure-sr-pce.html` [WF].
- **Crosswork Network Controller 7.2** is the current controller that uses SR-PCE: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/crosswork-network-controller/7-2/Release-Notes/release-notes-for-cisco-crosswork-network-controller-release-7-2-0.html [WS].
- **WAN Automation Engine (WAE)** has an end-of-sale notice (2026; last support 2028) and Crosswork Planning as successor: https://www.cisco.com/c/en/us/products/collateral/routers/wan-automation-engine/wan-automation-engine-eol.html [WS, exact dates to read on the page]. Not in the topics.

### 3.4 Guide addresses used below

| Prefix | Full address | Guide |
|---|---|---|
| `XR/` | https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ | ASR 9000 guides, IOS XR 26.1.x–26.4.x (CGv6: up to 26.3.x) |
| `XRR/` | `XR/`routing/configuration/guide/b-routing-cg-asr9000-26xx/ | Routing |
| `XRS/` | `XR/`segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/ | Segment routing |
| `XRM/` | `XR/`mpls/configuration/guide/b-mpls-cg-asr9000-26xx/ | MPLS |
| `XRC/` | `XR/`multicast/configuration/guide/b-multicast-cg-asr9k-26xx/ | Multicast |
| `XRG/` | `XR/`cgnat/configuration/guide/b-cgnat-cg-asr9k-26xx/ | CGv6 (NAT64, MAP-T) |
| `XEI/` | https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/ | IOS XE IP routing (September 28, 2026) |
| `XE17/` | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/ | IOS XE 17.x IP routing |
| `XEC/` | https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/ | IOS XE multicast (April 21, 2026) |
| `XES/` | https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/ | IOS XE segment routing (September 28, 2026) |
| `XEM/` | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/ | IOS XE 17.x MPLS (November 5, 2022) |
| `XEA/` | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/ | IOS XE 17.x IP addressing |
| `TN/` | https://www.cisco.com/c/en/us/support/docs/ | Tech notes |

The tables of contents of the XR routing, segment routing, MPLS and multicast guides, of the CGv6 guide and of `XEI/`, `XEC/`, `XES/` and `XEM/` were opened [WF]. `XE17/` and `XEA/` were seen only in searches [WS].

Command references, IOS XR: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html and `routing-policy-language-commands.html` in the same folder [WS]. IOS XE: the command references already cited by the ENARSI and ENCOR courses (`iro-cr-book`, `irg-cr-book`, `irs-cr-book`, `mp-cr-book`).

### 3.5 Coverage of each topic by a public Cisco guide

**Yes** = a guide or tech note treats it. **Partly** = treated in part, or old, or on one system only when both matter. File names are chapters under the prefixes of §3.4. Chapters without a mark are **[TOC]**, except these, opened with WebFetch (long ones in part) and so **[WF]**:
- `XRR/`: `implementing-bgp`, `implementing-bgp-flowspec`, `implementing-is-is`, `implementing-ospf`, `implementing-routing-policy`, `ipv4-ipv6-loop-free-alternate-fast-reroute`;
- `XRS/`: `configure-sr-for-is-is-protocol`, `configure-sr-mapping-server`, `configure-sr-pce`, `configure-sr-te-policies`, `configure-sr-tree-sid`, `configure-srv6-micro-sid`, `configure-ti-lfa`;
- `XRM/implementing-mpls-te`; `XRC/Implementing-layer3-multicast`;
- `XES/m_seg-routing-isis`, `XES/m_srv6`.

`XE17/` chapters are **[WS]**.

| Topic | Covered? | IOS XR | IOS XE, tech note |
|---|---|---|---|
| 1.1 OSPF and IS-IS compared | Partly | `XRR/implementing-ospf.html`, `XRR/implementing-is-is.html` | No official comparison page found (only community posts): compare from the two chapters and RFC 2328, RFC 1195 |
| 1.2.a route advertisement | Yes | `XRR/implementing-ospf.html` | `XEI/m_ip6-route-ospfv3-xe.html`; `TN/ip/open-shortest-path-first-ospf/7112-26.html` [WS] |
| 1.2.b summarization | Yes | `XRR/implementing-ospf.html` | `XEI/m_ip6-route-ospfv3-xe.html` |
| 1.3.a route advertisement | Yes | `XRR/implementing-is-is.html` | `XEI/m_ip6-route-isis-xe.html`; `TN/ip/integrated-intermediate-system-to-intermediate-system-is-is/13796-route-leak.html` [WS, old] |
| 1.3.b summarization | Partly | `XRR/implementing-is-is.html` (summary part not in the extract read) | https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr3-fwd/isis/is-is-configuration-guide/is-is-route-tags.html [WS] |
| 1.4.a confederations | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-int-features-0.html` |
| 1.4.b route reflectors | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-int-features-0.html`, `XEI/m_irg-multicluster-id.html` |
| 1.5.a route advertisement | Yes | `XRR/implementing-bgp.html` | `XE17/m_irg-bgp4.html`; `TN/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html` [WS] |
| 1.5.b route reflectors | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-int-features-0.html` |
| 1.5.c confederations | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-int-features-0.html` |
| 1.5.d multihoming | Partly | No chapter by that name | `TN/ip/border-gateway-protocol-bgp/13762-40.html` (load sharing, single and multihomed) [WS] |
| 1.5.e TTL security, inter-domain security | Yes | TTL: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html [WS]; RPKI, OTC: `XRR/implementing-bgp.html` | `XE17/m_irg-neighbor-0.html` (TTL); `XEI/m_irg-origin-as-0.html` (RPKI) |
| 1.5.f maximum prefix | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-max-prefix.html` |
| 1.5.g dampening | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-int-features-0.html` |
| 1.5.h dynamic neighbors | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-bgp-dynamic-neighbors.html` |
| 1.5.i communities | Yes | `XRR/implementing-bgp.html`, `XRR/implementing-routing-policy.html` | `XE17/m_irg-bgp4.html` |
| 1.5.j FlowSpec | Yes | `XRR/implementing-bgp-flowspec.html` | `XEI/m_bgp-flow-specification-client.html`, `XEI/m_flowspec-route-reflection.html` |
| 1.6.a static IPv6-in-IPv4 tunnels | Partly | none found | `XEI/m_ip6-man-tunls-xe.html` |
| 1.6.b 6to4 | Partly | none found | `XEI/m_ip6-6to4-tunls-xe.html` |
| 1.6.c 6PE | Yes | https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/711x/l3vpn/configuration/guide/b-l3vpn-cg-asr9000-711x/implementing-ipv6-VPN-provider-edge-transport-over-mpls.html [WS, release 7.11] | `XEM/m_ip6-mpls-pe-rtr-xe.html` |
| 1.6.d IPv6 policy enforcement | Partly | `XR/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx.html` (access lists; chapter to find) | `XEI/m_ip6-pbr-xe.html` |
| 1.6.e NAT64, MAP-T | Yes | `XRG/cgipv6-without-service-modules.html` [WS], `XRG/carrier-grade-map-t-exception-handling-with-vsm.html` [TOC] | `XEA/m_ip-nat-divi-v4v6.html` (MAP-T), `XEA/m_iadnat-stateful-nat64.html` [WS] |
| 1.7.a BFD | Yes | `XRR/implementing-bfd.html` | `XEI/m_irb-bi-fwd-det-0.html`, `XEI/m_irg-sup-for-bfd.html` |
| 1.7.b NSF | Yes | `XRR/implementing-is-is.html`, `XRR/implementing-ospf.html`, `XRR/implementing-bgp.html` | `XEI/m_irg-nsf-awareness.html`, `XEI/m_irg-grace-restart-neighbor.html` |
| 1.7.c NSR | Yes | same three chapters | `XEI/m_iro-nsr-ospf-0.html`, `XEI/m_iro-ospfv3-nsr.html`, `XEI/m_irg-nsr-ibgp.html` |
| 1.7.d timers | Partly | spread over the IS-IS, OSPF and BGP chapters; best practices `TN/ios-nx-os-software/ios-xr-software/IOS-XR-Best-Practices/IOSXR-Deployment-BestPractices.html` [WF] | command references |
| 1.7.e BGP PIC edge and core | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-bgp-mp-pic-0.html` |
| 1.7.f LFA / IPFRR | Yes | `XRR/ipv4-ipv6-loop-free-alternate-fast-reroute.html` (IS-IS), `XRR/implementing-ospf.html` | `XEI/m_iro-lfa-frr-0.html`, `XEI/m_iro-ipfrr-lfa.html`, `XEI/m_iri-ip-lfa-frr.html` |
| 1.7.g additional and backup path | Yes | `XRR/implementing-bgp.html` | `XEI/m_irg-additional-paths.html`, `XEI/m_irg_diverse_path.html` |
| 2.1.a domains, trees, IGMP | Yes | `XRC/Implementing-layer3-multicast.html` | `XEC/m_imc_tech_oview-0.html` |
| 2.1.b ASM and SSM | Yes | same chapter | `XEC/m_imc_tech_oview-0.html`, `XEC/m_imc_ssm.html` |
| 2.1.c intra- and inter-domain | Yes | same chapter (MSDP part not read) | `XEC/m_imc_msdp_im_pim_sim.html` |
| 2.2.a IP to MAC mapping | Yes | not in the XR chapter | https://www.cisco.com/c/en/us/td/docs/ios/solutions_docs/ip_multicast/White_papers/mcst_ovr.html [WS, old]; RFC 1112, RFC 2464 |
| 2.2.b multiprotocol BGP | Yes | named in the multicast chapter; `XRR/implementing-bgp.html` | `XEI/m_ip6-mbgp-ext-xe.html`, `XEI/m_ip6-mcast-add-sup-mbgp-xe.html` |
| 2.2.c PIM-SM | Yes | `XRC/Implementing-layer3-multicast.html` | `XEC/m_imc_tech_oview-0.html`, `XEC/m_ip6-mcast-pim-sm-0.html` |
| 2.2.d MSDP | Yes | same chapter [TOC for this part] | `XEC/m_imc_msdp_im_pim_sim.html` |
| 2.2.e mLDP / P2MP | Yes | same chapter ("Configuring MLDP MVPN", "MVPN Static P2MP TE") | `XEC/m_imc_mldp-based_mvpn.html`, `XEC/m_imc-inband.html` |
| 2.2.f IGMP, IGMPv3, MLD | Yes | same chapter; `XRC/Implementing-mld-snooping.html` | `XEC/m_imc_customizing_igmp-0.html`, `XEC/m_ipv6-mcast-mld-xe.html` |
| 2.3.a Auto-RP, BSR, anycast RP, phantom RP | **Partly** | Auto-RP and BSR: same chapter; anycast RP only in a note; phantom RP not named | `XEC/m_imc_basic_cfg-0.html`, `XEC/m_ip6-mcast-bsr.html`, `XEC/m_ip6-pimv6-anycast-rp-xe.html`. **Phantom RP: no official page found** |
| 2.3.b BIDIR-PIM | Yes | same chapter | `XEC/m_imc_basic_cfg-0.html`, `XEC/m_ip6-bidir-pim.html` |
| 2.3.c SSM | Yes | same chapter | `XEC/m_imc_ssm.html`, `XEC/m_imc_ssm_map-0.html` |
| 2.3.d MSDP | Yes | same chapter [TOC for this part] | `XEC/m_imc_msdp_im_pim_sim.html` |
| 2.4.a single domain | Yes | same chapter | `XEC/m_imc_verify.html`; `TN/ip/ip-multicast/16450-mcastguide0.html` [WS] |
| 2.4.b multidomain | Yes | `TN/ip/multicast/217600-configure-and-troubleshoot-mvpn-extranet.html` [WS] | `XEC/m_imc_msdp_im_pim_sim.html` |
| 3.1 RPL and route maps | Partly | `XRR/implementing-routing-policy.html` (RPL side) | `XEI/m_irg-route-map-continue.html` (route-map side). No comparison page found |
| 3.2.a operations | Yes | `XRR/implementing-routing-policy.html` | command references (route maps) |
| 3.2.b semantics | Yes | `XRR/implementing-routing-policy.html` | command references (route maps) |
| 3.2.c regular expressions | Yes | `XRR/implementing-routing-policy.html` | command references (`ip as-path access-list`) |
| 3.2.d policy sets | Yes | `XRR/implementing-routing-policy.html` | none: IOS XR notion |
| 3.2.e tags | Yes | `XRR/implementing-routing-policy.html` | IS-IS route tags page (see 1.3.b) |
| 3.2.f ACLs | Partly | `XRR/implementing-routing-policy.html` | command references; the XR chapter works with sets, not ACLs |
| 3.2.g prefix lists and prefix sets | Yes | `XRR/implementing-routing-policy.html` | command references (prefix lists) |
| 3.2.h route types | Yes | `XRR/implementing-routing-policy.html` | command references (route maps) |
| 3.2.i BGP attributes and communities | Yes | `XRR/implementing-routing-policy.html` | `XE17/m_irg-bgp4.html` |
| 3.2.j hierarchical and parameterized structures | Yes | `XRR/implementing-routing-policy.html` | none: IOS XR notion |
| 3.3.a IS-IS | Yes | `XRR/implementing-is-is.html`, `XRR/implementing-routing-policy.html` | IS-IS route tags page (see 1.3.b) |
| 3.3.b OSPF | Yes | `XRR/implementing-ospf.html`, `XRR/implementing-routing-policy.html` | `XEI/m_iro-inbound-0.html` |
| 3.4.a route filtering | Yes | `XRR/implementing-routing-policy.html`, `XRR/implementing-bgp.html` | `XE17/m_irg-bgp4.html` |
| 3.4.b traffic steering | Yes | same chapters | `TN/ip/border-gateway-protocol-bgp/13762-40.html` [WS] |
| 4.1.a LDP | Yes | `XRM/implementing-mpls-ldp.html`; `TN/multiprotocol-label-switching-mpls/ldp/222219-troubleshoot-ldp-neighborship-issue-on-a.html` [WS] | `XEM/m_mp-ldp-overview.html`, `XEM/m_mp-ldp-igp-synch.html`, `XEM/m_mp-ldp-sessn-prot.html` |
| 4.1.b LSP | Yes | `XRM/implementing-mpls-oam.html`, `XRM/implementing-mpls-forwarding.html` | `XEM/m_mp-ldp-te-lsp-vccv-0.html`; `TN/multiprotocol-label-switching-mpls/mpls/23565-troubleshoot-mpls-vpn.html` [WS] |
| 4.1.c Unified BGP | Yes | `TN/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html` [WF] | `XEM/m_mp-vpn-connect-ipv4.html`; `TN/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html` [WS] |
| 4.1.d BGP-free core | **Partly** | No page names it (community posts only) | Build it from the LDP and BGP next-hop chapters and RFC 4364 |
| 4.1.e RSVP TE tunnels | Yes | `XRM/implementing-mpls-te.html`, `XRM/implementing-rsvp.html` (no troubleshooting section) | `XEM/m_mp-te-enhance-xe.html`, `XEM/m_mp-te-frr-node-prot-0.html`, `XEM/m_mp-te-path-prot-0.html` |
| 4.2.a protocol extensions | Yes | `XRS/configure-sr-for-is-is-protocol.html`, `XRS/configure-sr-for-ospf-protocol.html`, `XRS/configure-sr-for-bgp.html` | `XES/m_seg-routing-isis.html` [WF], `XES/m_sr-ospf.html`, `XES/m_sr-bgp-pfx-redbn.html` |
| 4.2.b SRGB, SRLB | Yes | `XRS/configure-srgb-srlb.html` | `XES/m_intro-seg-routing.html`, `XES/m_seg-routing-isis.html` [WF] (SRGB) |
| 4.2.c TI-LFA | Yes | `XRS/configure-ti-lfa.html` | `XES/m_isis-tilfa-frr.html`, `XES/m_ospfv2-link-protection-ti-lfa-frr.html` |
| 4.2.d SR prefer, mapping server | Yes | `XRS/configure-sr-mapping-server.html`, `XRS/configure-sr-for-is-is-protocol.html` | `XES/m_seg-routing-isis.html` [WF] (`sr-label-preferred`, SRMS) |
| 4.3.a automated steering, coloring | Yes | `XRS/configure-sr-te-policies.html` | `XES/m_sr-te-on-demand-next-hop.html`, `XES/m_bgp-dynamic-sr-te.html` |
| 4.3.b policies | Yes | `XRS/configure-sr-te-policies.html` | `XES/m_seg-routing-te-isis.html`, `XES/m_sr-te-ospf.html` |
| 4.3.c PCE | Yes | `XRS/configure-sr-pce.html` | `XES/m_sr-pcep.html`, `XES/m-sr-te-dynamic-pcc.html`, `XES/m-pce-delegated-asr-sr.html` |
| 4.3.d SRLG | Yes | `XRS/configure-ti-lfa.html`, `XRS/configure-sr-pce.html`, `XRM/implementing-mpls-te.html` | `XEM/m_mp-te-shared-risk.html` |
| 4.3.e Tree SID | Yes, IOS XR only | `XRS/configure-sr-tree-sid.html` | none |
| 4.4.a control plane | Yes | `XRS/configure-srv6-micro-sid.html` | `XES/m_srv6.html` [WF] |
| 4.4.b data plane | Yes | `XRS/configure-srv6-micro-sid.html`, `XRS/using-sr-oam.html` | `XES/m_srv6.html` [WF] |
| 4.4.c Flexible algorithm | Yes | `XRS/enabling-sr-flexible-algorithm.html`, `XRS/configure-srv6-micro-sid.html` | `XES/m-sr-flex-algo.html`, `XES/m-srv6-flex-algo-with-ti-lfa-and-uloop-avoidance.html` |
| 4.4.d locator, micro-segment, encapsulation, interworking gateway | Yes; gateway on IOS XR only | `XRS/configure-srv6-micro-sid.html` | `XES/m_srv6.html` [WF] (locator, micro-SID; gateway **not supported**) |

### 3.6 Standards

RFC numbers and "obsoletes" links were read in the RFC Editor index (2026-12-23). Page form: `https://www.rfc-editor.org/info/rfcNNNN/`.

| Subject | Current reference |
|---|---|
| OSPF | OSPFv2 2328; OSPFv3 5340, address families 5838; NSSA 3101; graceful restart 3623, 5187 |
| IS-IS | 1195; two-level route leaking 5302; wide metrics 5305; IPv6 5308; multi-topology 5120; restart **8706 (obsoletes 5306)**. ISO/IEC 10589: page refused, cite the RFCs |
| BGP | 4271; multiprotocol 4760; route reflection 4456; confederations 5065; communities 1997, 4360, 8092; add-path 7911; diverse path 6774; graceful restart 4724, 8538; graceful shutdown 8326; default eBGP policy 8212 |
| Dampening | 2439, updated advice 7196 |
| Inter-domain security | GTSM 5082; TCP-AO 5925; RPKI origin validation 6811 (updated by 8481, 8893), RTR protocol 8210; BGPsec 8205; roles and OTC 9234; **10102 (November 2026)**: avoid carrying validation states in BGP attributes |
| FlowSpec | **8955, 8956 (obsolete 5575)**; redirect to IP **10085 (December 2026)** |
| BGP PIC | still a draft: `draft-ietf-rtgwg-bgp-pic` |
| IPv6 | tunnels 4213; 6to4 3056, its anycast relay deprecated by 7526; 6PE 4798; NAT64 6146, 7915, 6052; MAP-T 7599 |
| Fast convergence | BFD 5880–5883; LFA 5286; remote LFA 7490 |
| Multicast | PIM-SM 7761; BIDIR 5015; SSM 4607; BSR 5059; anycast RP 4610 (PIM), 3446 (MSDP); MSDP 3618 (Experimental); IGMPv2 2236; **IGMPv3 9776 (obsoletes 3376)**; **MLDv2 9777 (obsoletes 3810)**; mLDP 6388, in-band 6826; mVPN 6513, 6514; **8815 deprecates ASM between domains**. Auto-RP is Cisco's: no RFC |
| MPLS | 3031, 3032; LDP 5036; LDP-IGP sync 5443; OAM 8029; RSVP-TE 3209; fast reroute 4090; labeled BGP **8277 (obsoletes 3107)**; L3VPN 4364 |
| Segment routing | 8402; MPLS data plane 8660; LDP interworking (mapping server) 8661; OSPF 8665; OSPFv3 8666; IS-IS 8667; BGP prefix SID 8669; **TI-LFA 9855 (October 2025, no longer a draft)** |
| SR-TE | SR policy 9256; BGP 9830, 9831; PCEP 5440, 8231, 8281, 8664; BGP-LS **9552 (obsoletes 7752)**; replication segment (Tree SID) 9524 |
| SRv6 | 8986; SRH 8754; IS-IS 9352; OSPFv3 9513; BGP services 9252; OAM 9259; **micro-SID (compressed SID) 9800 (June 2025)** |
| Flexible Algorithm | 9350; IP Flex-Algo 9502 |

### 3.7 Traps for the writer (facts read on the pages)

**BGP and IGP**
- IOS XR: an eBGP neighbor without a policy exchanges no route: "If no policy is configured, no routes are accepted from the neighbor, nor are any routes advertised to it." iBGP is not concerned [WF].
- IOS XR: since 7.3.1 there is **no default maximum prefix**; the default warning threshold is 75% (BGP command reference [WS]). Older guides give default limits (1048576 for IPv4 unicast): do not reuse them.
- Dampening: penalty of 1000 per flap; default suppress limit 2000 (IOS 15M&T guide) [WS]. The IOS XR defaults were not seen.
- IOS XE: TTL security is not used with `ebgp-multihop` [WS]. IOS XR pages disagree on this point: do not test it on XR.
- IOS XR: IS-IS IPv6 uses multitopology "unless single topology is explicitly configured" [WF].
- An IS-IS tag can be lost when the route is summarised without a tag [WS].

**RPL** [WF]
- Default action is drop: "All route policies have a default action to drop the route under evaluation".
- A policy is checked when it is attached: a test on BGP communities is refused at an OSPF attach point.

**Multicast on IOS XR** [WF]
- Auto-RP is not supported on VRF interfaces; anycast RP is not supported with PIM bidirectional; PIM-Bidir is not supported on MVPN.
- SSM is 232.0.0.0/8 by default; no MSDP SA is accepted, generated or forwarded in that range.

**Unified MPLS on IOS XR** [WF]
- On the ABR that reflects labeled unicast: `allocate-label`, next hop set to itself, **and** `ibgp policy out enforce-modifications`, otherwise the next-hop change is not applied to iBGP.

**Segment routing**
- Mapping server: the client role is on by default; the server does not flood across levels unless told to (IOS XE `domain-wide`) [WF].
- The preference command differs: `sr-prefer` on IOS XR, `sr-label-preferred` on IOS XE [WF].
- **TI-LFA tiebreakers read in opposite ways for IS-IS and OSPF on the XR page: do not test the priority value.**
- `on-demand color … dynamic sid-algorithm` is deprecated since 7.9.1; use `constraints segments sid-algorithm` [WF].
- Tree SID needs an SR-PCE; IOS XR only [WF].
- SRv6: an IS-IS address family carries SR-MPLS or SRv6, not both; Flex-Algo numbers are 128–255; micro-SID format F3216. The MPLS/SRv6 interworking gateway exists on IOS XR and is **not supported on IOS XE** [WF].

### 3.8 Retired or renamed since the topics were written (May 2024)

- TI-LFA draft → RFC 9855; micro-SID draft → RFC 9800 ("compressed SID"); IGMPv3 and MLDv2 have new RFC numbers (9776, 9777).
- 300-535 SPAUTO retired on 2026-02-02: the track now has three concentration exams.
- ASR 1000 no longer sold; WAE at end of sale.
- Telnet removed from IOS XR 26.4.1; plain-text and Type 7 protocol passwords deprecated there. Use a keychain in the examples.
- No function named in the topics was found retired. Two are obsolete in practice: 6to4 through anycast relays (RFC 7526) and ASM between domains (RFC 8815). They remain in the exam (1.6.b, 2.1.c, 2.3.d).

## 4. Documentation hosts (step 6)

"Accepted" = result of `isDocsUrl` for the cisco entry of `lib/vendors.ts` on a URL of that host; the file was read, not edited. All example URLs answered on 2026-12-23.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | configuration guides, command references, tech notes (all) | `XRR/implementing-routing-policy.html` and other [WF] pages of §3 | yes |
| `www.rfc-editor.org` | standards | https://www.rfc-editor.org/info/rfc8986/ | yes |
| `datatracker.ietf.org` | RFC text, BGP PIC draft | https://datatracker.ietf.org/doc/html/rfc7761 | yes |
| `sec.cloudapps.cisco.com` | IOS XR hardening (1.5.e) | https://sec.cloudapps.cisco.com/security/center/resources/Cisco-IOS-XR-HardeningGuide | yes |
| `learningcontent.cisco.com` | exam topics | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-510_SPRI_v1.1.pdf | yes |
| `www.iana.org` | multicast address registry (2.1.b, 2.2.a) | https://www.iana.org/assignments/multicast-addresses/multicast-addresses.xhtml | **no**, replaceable by RFC 4607 and RFC 1112 |
| `www.ripe.net` | dampening advice (1.5.g) | https://www.ripe.net/publications/docs/ripe-580/ | **no**, replaceable by RFC 7196 |
| `xrdocs.io` | Cisco design articles (4.1.c, 4.x) | https://xrdocs.io/design/blogs/latest-converged-sdn-transport-ig | **no**, not needed |
| `www.segment-routing.net` | segment routing tutorials | https://www.segment-routing.net | **no**, not needed |

No API reference is needed: automation is not in the topics. **No host has to be added.** Only `spri` is missing, in `catalogOrder`.

## Chapter to complete / correct

None: no SPRI course exists yet.

## Remaining doubts

- The number of questions and the passing score are not published. The SPRI pages do not list the question formats other than performance-based.
- **A new blueprint could be published at any time in this quarter** (Q4 is the publication quarter of the track). Nothing seen on 2026-12-23. The dates of a 2027 revision are an inference.
- **Phantom RP (2.3.a):** no official page found, only a community article (not usable). Write it from RFC 5015 (the RP address need not belong to a router) and the longest-match rule; keep questions few.
- **Partly covered:** 1.1, 1.3.b, 1.5.d, 1.6.a, 1.6.b, 1.6.d, 1.7.d, 2.3.a, 3.1, 3.2.f, 4.1.d.
- **1.6.d "IPv6 policy enforcement"** is vague: read here as IPv6 access lists and policy-based routing. No Cisco page defines it.
- 1.6.a–b: no IOS XR page found for these tunnels. Ask about them on IOS XE only.
- The MSDP, MLD and part of the BGP and IS-IS sections of the IOS XR chapters were not reached by the extracts. Open them before writing 1.3.b, 2.2.d, 2.2.f and 2.3.d.
- The IOS XR FlowSpec chapter still cites RFC 5575; cite RFC 8955.
- `XEM/` (MPLS on IOS XE) dates from 2022; no newer edition was found.
- Pages marked [WS] or [TOC] must be opened before they are cited.
