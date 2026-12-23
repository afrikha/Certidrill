# R-cisco-26 — Official facts and exam topics for 300-615 DCIT (CCNP Data Center concentration exam)

Research date: 2026-12-23. Text in quotation marks is verbatim.
Method: Learning Network (LN) and Intersight help pages only render with JavaScript: rendered with headless Chromium (Playwright). `www.cisco.com` pages were read with WebFetch, never `curl`. Other sites were read with `curl` or the same browser. Rule 7 of `factory/BRIEF-CISCO.md` applies: LN pages are not usable as course references.

**Reading marks**
- **[WF]** = read with WebFetch, which returns extracts chosen by a tool. Check the wording on the page before copying a quote, and do not treat "not mentioned" as proof of absence.
- **[WS]** = seen only in a web search result, page not opened.
- **R-cisco-NN** = fact taken from that report, not reread.

**Access notes**
- **Rule slip, once:** the task asks for each `www.cisco.com` WebFetch to be alone in its message. The DCIT course page was fetched in the same message as one web search. All the others were alone.
- **Refused or unreachable, not worked around:** `www.t11.org` (connection reset), `webstore.ansi.org` and `community.cisco.com` (403). `github.com` answers 403 to `curl` here; the Ansible UCS repository page had already been rendered in the browser.
- No page addressed an instruction to an AI, as far as I noticed. WebFetch only returns extracts, so this is not proven for `www.cisco.com`.

Exam-topics text (`pdftotext -layout`, unchanged):

| Exam | File | Source PDF |
|---|---|---|
| 300-615 DCIT v1.2 | `factory/sources/cisco/300-615-v1.2.txt` (saved by R-cisco-19) | https://learningcontent.cisco.com/documents/marketing/exam-topics/300-615-DCIT-v1.2.pdf |

Verified: I downloaded the PDF again and the extracted text is **byte-identical** to the saved file, so it was not rewritten. PDF created 2025-01-13, 3 pages, footer "2024 Cisco Systems, Inc. This document is Cisco Public." The five expanded domains of the LN page show the same weights and topics.

## Certidrill code: `dcit`

- Title, code and acronym confirmed: "300-615 DCIT" / "Troubleshooting Cisco Data Center Infrastructure" (exam page [WF]).
- `dcit` is **missing from the cisco `catalogOrder`** of `lib/vendors.ts` (read, not edited).

## 0. Versions (step 1)

**Only one current version: v1.2, live since 2025-05-21. No new version, renaming or retirement is announced.** A candidate sits v1.2 on 2026-12-23, and still v1.2 in early 2027.

| Source | Quote |
|---|---|
| LN roadmaps, Data Center tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=3 | "300-615 DCIT v1.2 / Updated May 21, 2025 / DCIT v1.2 Release Notes / Exam Topics". No later entry. |
| LN topics page: https://learningnetwork.cisco.com/s/dcit-exam-topics | "300-615 DCIT v1.2 Exam Topics and Study Guide" |
| Exam topics PDF (above) | "Troubleshooting Cisco Data Center Infrastructure v1.2 (300-615)" |
| Release notes: https://learningcontent.cisco.com/documents/marketing/exam-topics/New_CCNP_DC_v1.2_Minor_Update_Notes.pdf | "Below is a summary of the blueprint changes that will go live on May 21, 2025."; "300-615 Troubleshooting Cisco Data Center Infrastructure / v1.1 to v1.2" |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dcit.html [WF] | No version, date or retirement notice. |
| Exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html [WF] | "300-615 DCIT", "Troubleshooting Cisco Data Center Infrastructure", "English". No notice. |
| Retired exams: https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html [WF] | 300-615 is not listed. |

**A 2027 revision is possible, not announced.**
- Yearly cycle (R-cisco-19), https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf, for Data Center: "Q2: New blueprints published / Q3: Updated exam go live". This is a general cycle, not a statement about DCIT.
- Roadmaps FAQ: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice."
- My inference: with nothing published today, a change before about 2027-03-23 would contradict the notice rule, and the cycle points to Q3 2027.
- **Not to be confused:** the roadmaps banner "Major updates coming to CCIE Data Center / First date to test using v4.0 exam topics is June 1, 2027." concerns the CCIE lab, not DCIT.

**Traps in search results**
- An older exam **300-180 DCIT** retired on February 23, 2020 (retired exams page [WF]). Same acronym, different exam.
- The v1.1 PDF still answers (`…/300-615-DCIT-v1.1.pdf`, footer 2023). It is the previous version; not saved.
- Guessed v1.3 and v2.0 PDF names answer 403, as non-existent files do on that host. This proves nothing either way.
- An older release-notes file (`CCNP_DC_v1.2_Minor_Update_Notes.pdf`) gives April 20, 2025 [WS]. The newer file and the roadmaps both say May 21, 2025.

## 1. Facts (step 3)

| Fact | Value | Source |
|---|---|---|
| Official name | Troubleshooting Cisco Data Center Infrastructure (300-615 DCIT) | Exam page [WF], PDF |
| Description | "This exam certifies a candidate's knowledge of troubleshooting a data center infrastructure including network, compute platforms, storage network, automation, management and operations." | PDF |
| Duration | 90 minutes: "is a 90-minute exam associated with the CCNP Data Center Certification" (line break in the PDF removed) | PDF; exam page [WF] |
| Languages | **English only. No French, no Japanese listed.** | Exam page and exam list [WF] |
| Price | "$US300, or use Cisco Learning Credits" | Exam page [WF] |
| Question formats | Not published for this exam | Not found on the pages read |
| Number of questions | Not published: "As a result, the number of questions on your exam may vary." | LN topics page |
| Passing score | Not published | Not found on the pages read |
| Domains and weights | 25 / 25 / 15 / 15 / 20 % (table below) | PDF, LN topics page |
| Topics | **19 topics (x.y), 44 lettered sub-topics** | My count of the PDF |
| First test date of v1.2 | 2025-05-21 | Release notes, roadmaps |
| Last test date of v1.2 | None announced | Same pages |
| Last test date of v1.1 | 2025-05-20 (inferred from the date above) | — |
| Earns | "Passing this exam earns you the Cisco Certified Specialist - Data Center Operations certification," | Exam page [WF] |
| Counts for | CCNP Data Center concentration requirement (with core 350-601 DCCOR); "Passing this exam also can be used towards your recertification goals." | Exam page [WF] |
| Prerequisites | None | CCNP Data Center page [WF]: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/datacenter/ccnp-data-center/index.html |
| Validity | 3 years | Same page [WF] |
| Result | Pass or fail, online within 48 hours | Same page [WF] |
| Delivery | Pearson VUE | LN link "Schedule an exam" → https://home.pearsonvue.com/cisco |
| Official Cert Guide | None found: the CCNP Data Center section of https://www.ciscopress.com/promotions/new-cisco-certifications-142035 lists DCCOR and DCACI books only | Read 2026-12-23 |

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Network | 25% | 4 (1.1–1.4) | 10 |
| 2.0 Compute Platforms | 25% | 5 (2.1–2.5) | 8 |
| 3.0 Storage Network | 15% | 2 (3.1–3.2) | 8 |
| 4.0 Automation | 15% | 2 (4.1–4.2) | 9 |
| 5.0 Management and Operations | 20% | 6 (5.1–5.6) | 9 |
| **Total** | **100%** | **19** | **44** |

**Notes on the text**
- **2.5 and 5.1 have the same wording** ("Troubleshoot firmware upgrades, packages, and interoperability"). Cisco does not explain the difference. My reading: 2.5 = UCS (domain 2), 5.1 = switches and fabrics (NX-OS, ACI, MDS). To be confirmed by whoever writes the plan.
- "RSTP+" is Cisco's wording. The NX-OS feature is called Rapid PVST+.
- 5.3.c puts port security (Ethernet) with "dynamic ARP", which means Dynamic ARP Inspection. **5.3.a "Fabric binding and port security" is the Fibre Channel pair**, listed again as 5.6.b and 5.6.c.
- No product release is named anywhere in the topics. "UCS Manager" and "MDS" are not named either.
- The official course outline [WF] (https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/dcit.html) still covers FCoE and FEX. FCoE left the exam topics in v1.2, so do not use the outline as a scope list.

## 2. Differences and shared topics (step 4)

### 2.1 v1.1 → v1.2

There is no newer version to compare. This is the last change, useful for spotting old study material. Weights are unchanged.

| v1.1 | v1.2 | In the release notes? |
|---|---|---|
| 2.4.a covers CNA and port expanders | 2.4.a VIC Adapters | Yes |
| 2.4.c mentions FEX | "I/O modules" only | Yes |
| 3.2 FCoE / Unified Fabric | **Removed** | Yes |
| 4.2 programmability | "programmability **and orchestration**"; adds 4.2.f Terraform CLI and 4.2.g Intersight | Yes |
| — | 5.3.d MACsec added | Yes |
| 3.1 Fibre Channel, eight sub-topics | Split into 3.1 physical infrastructure and 3.2 services | No, my PDF comparison |
| 1.1.d "FHRP (HSRP, VRRP)" | "FHRP" | No, my PDF comparison |
| 1.4.e "Packet flow" | "Packet forwarding" | No, my PDF comparison |

### 2.2 Shared with the other Data Center exams

My reading of the saved topic files. The verb matters: DCIT is "Troubleshoot" throughout, so shared courses can be a base, but questions must be about diagnosis.

| DCIT | DCCOR `350-601-v1.2.txt` | DCACI `300-620-v1.2.txt` | DCNAUTO `300-635-v2.0.txt` | DCAI `300-640-v1.0.txt` |
|---|---|---|---|---|
| 1.1 Routing | 1.1.a–d, same list ("Apply") | — | — | — |
| 1.2 RSTP+, LACP, vPC | 1.2, same list | 3.1 (STP/MCP, in part) | — | — |
| 1.3 VXLAN EVPN | 1.3 | — | — | — |
| 1.4 ACI | 1.4.a–c (setup, access, VMM), 1.5 packet flow | **Best match:** 1.4, 1.5.a, 1.6, 2.1–2.2, 3.1–3.2, 4.1–4.2 | 1.2 (objects only) | 3.3.b (APIC, in part) |
| 2.1–2.2 UCS rack and blade | 2.1, 2.2.a–e, 2.3 | — | — | 3.2.a–e (IMM policies, in part) |
| 2.3 Server to fabric | 1.5, 2.2.c (in part) | — | 4.7 (Linux side, in part) | 3.2.d (in part) |
| 2.4 Interoperability | none direct | — | — | — |
| 2.5 / 5.1 Firmware | 2.4, 1.7, 3.3 | 5.5 | — | — |
| 3.1 / 3.2 Fibre Channel | 3.1.a, c, d, e, g, h, i. **Buffer credit starvation is not there** | — | — | 1.5.f (named only) |
| 4.1 EEM, Scheduler | 4.1.a, 4.1.b | — | — | — |
| 4.2.a–d Bash, API, JSON/XML, Python | 4.1.c, 4.1.d, 4.1.e, 4.2.b | — | 3.1, 3.3.a, 3.3.b, 3.6 | — |
| 4.2.e–f Ansible, Terraform | 4.2.a, 4.2.f ("Evaluate") | — | **2.3, 2.4, 2.5 ("Troubleshoot")** | — |
| 4.2.g / 5.2 Intersight, Nexus Dashboard | 4.2.g, 4.2.d, 1.11, 2.6 | 5.2.b | 3.4, 3.5 | 3.3.a, 3.3.d, 4.2 |
| 5.3 Network security | 5.1.a, 5.1.c, 5.1.e; 5.3.b–c for fabric binding | — | — | — |
| 5.4 ACI security domains | — | 5.4 | — | — |
| 5.5 Compute security | 5.2.a. **Key management is not there** | — | — | — |
| 5.6 Storage security | 5.3.a–c, same list | — | — | — |

**Specific to DCIT, nothing to reuse:** hardware interoperability (2.4), buffer credit starvation (3.1.b), compute key management (5.5.b), and the troubleshooting angle nearly everywhere.

## 3. Names and versions (step 5)

For the writer's orientation. No release is exam content, and pages change: recheck before quoting a number.

### 3.1 Products

| Product | State on 2026-12-23 | Page |
|---|---|---|
| **NX-OS on Cisco N9000** | Recommended: **10.6(4)M and 10.5(6)M**. Latest: 10.7(1)F, 2026-12-18 (R-cisco-20, R-cisco-21). | See R-cisco-21 |
| NX-OS lifecycle | **"Long-lived release" no longer exists:** "Previously, Cisco NX-OS releases were designated as either a long-lived or a short-lived release." / "Now all major releases will be treated equally". F = feature, M = maintenance. 10.2(x) is out of support (last date Feb 28 or Aug 31, 2025); 10.4(x) left software maintenance on Feb 28, 2026; 10.5(x) leaves it on Feb 28, 2027; 10.6(x) on Feb 29, 2028. | [WF, updated 2026-10-09] https://www.cisco.com/c/en/us/products/collateral/ios-nx-os-software/nx-os-software/guide_c07-658595.html |
| **ACI / APIC** | Latest 6.3(1), 2026-12-18; write for 6.2(x). APIC NX-OS-style CLI configuration removed in 6.1(2). SCVMM, NSX-T and AVE integrations are gone (R-cisco-14). | See R-cisco-14 |
| **Nexus Dashboard** | One unified product, 4.x, latest 4.3.1. NDFC, Insights and Orchestrator are merged into it. DCNM 11 support ended 2026-04-30 (R-cisco-10, R-cisco-14). | [WF, updated 2026-08-22] https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/troubleshooting.html |
| **MDS 9000 NX-OS** | Recommended **9.4(5)** (FICON directors 9.4(3b)). Latest 9.5(1), release notes of 2026-12-20/21. 9.4(5a) dated 2026-09-01. | [WF] https://www.cisco.com/c/en/us/td/docs/switches/datacenter/mds9000/sw/b_MDS_NX-OS_Recommended_Releases.html and https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/release-notes/cisco-mds-9000-nx-os-release-notes-951.html |
| **UCS Manager** | Release 6.0, notes updated 2026-12-10. **End of life announced 2026-09-15** (3.4). | [WF] https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-manager/ucs-manager-release-6-0-eol.html |
| **UCS Central** | "Available"; release 2.1, notes updated 2026-12-18. No end-of-life notice on the page. Not named in the topics. | [WF] https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-central-software/series.html |
| **C-Series, CIMC** | CIMC 6.0 guides [WS]; faults reference, edition of 2026-10-01 | https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/fault/reference/guide/Cisco_UCS_C-Series_Servers_CIMC_Faults/CIMC_Faults.html |
| **Fabric interconnects** | 6652 and 6664 (6600 Series, current); 6536 "Available", no notice on its page; UCSX-S9108-100G (X-Series Direct); 6454 and 64108 end of sale (3.4) | [WF] https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-6600-series-fabric-interconnect-ds.html and https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-6500-series-fabric-interconnects/series.html |
| **Chassis, IOM and IFM** | X9508 with IFM 9108-25G or 9108-100G is current. 5108 with IOM 2204XP, 2208XP, 2304, 2408 is the older generation (3.4). | Intersight IMM page below |
| **VIC** | 1400/14000 and 15000 series "Available". 15231, 15238 and 15428 replaced by 15230, 15237 and 15427 [WS]. | [WF] https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-virtual-interface-card/series.html |
| **Intersight** | SaaS help center. IMM accepts FIs 6652, 6664, 6536, 64108, 6454 and UCSX-S9108-100G; **not 6200 or 6300**. Servers: X-Series M6–M8, C-Series M5–M8, B-Series M5–M6. | https://intersight.com/help/saas/supported_systems/Intersight_Managed_Mode |
| Intersight policies, firmware, HCL | Server policies, firmware by mode, "Compliance with Hardware Compatibility List (HCL)" | https://intersight.com/help/saas/resources/server_policies , https://intersight.com/help/saas/resources/domain_policies , https://intersight.com/help/saas/resources/servers |

### 3.2 What changed on NX-OS since 10.2

Base `N9K-PROG` = `https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/`
Base `N9K-SYS` = `https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/`

| Feature | Points useful for troubleshooting [WF] | Page |
|---|---|---|
| Guest shell | 2.11 (CentOS 7) from 10.2(1). **4.x is Rocky Linux 9 with Python 3.9 and no Python 2**, default from 10.2(8), 10.3(5), 10.4(3) and 10.5(1). An NX-OS upgrade does not upgrade the guest shell. `guestshell upgrade` destroys and recreates it, so customizations are lost. Defaults: 1% CPU, 400 MB RAM, 200 MB storage. Check with `show guestshell detail`. | `N9K-PROG` m-guest-shell.html |
| Bash | `feature bash-shell` plus the dev-ops or network-admin role, then `run bash`. A user with `username … shelltype bash` lands in Bash at login even without the feature. Consent token on: NX-API, NETCONF and RESTCONF do not work. | `N9K-PROG` m-bash.html |
| NX-API | HTTPS 443 on by default, HTTP 80 off (since 9.2(1)). TLS 1.2 only by default; TLS 1.3 from 10.2(4)M. Errors: 400, 401, 405 (mode mismatch), 413 (too many or too large), 429, 500 (includes an interactive prompt: use `terminal dont-ask`), 501. JSON above 1 MB comes back as XML. | `N9K-PROG` m-nx-api-cli.html |
| EEM | Without `action … event-default`, a matched CLI command is blocked. `collect` must be the first action. `event policy-default disable` from 10.4(3)F. Check with `show event manager history events` and `show event manager policy-state`. | `N9K-SYS` m-configuring-eem.html (2026-04-27) |
| Scheduler | Off by default. A job without a time never starts. Jobs cannot be interactive or edited (delete and recreate). Remote users need `scheduler aaa-authentication`. Log 16 KB by default. Check with `show scheduler logfile`. | `N9K-SYS` m-configuring-the-scheduler-10x.html |

### 3.3 Automation tools and standards

Versions read on Galaxy and the Terraform Registry on 2026-12-23.

| Platform | Ansible collection | Terraform provider |
|---|---|---|
| NX-OS | `cisco.nxos` 14.1.0 (2026-12-16) | `CiscoDevNet/nxos` 0.24.2 (2026-12-22) |
| ACI | `cisco.aci` 3.0.0 (2026-11-03) | `CiscoDevNet/aci` 2.22.0 (2026-11-26) |
| UCS Manager | `cisco.ucs` 1.16.0 (**2025-04-08**, not marked deprecated) | **None found**: `CiscoDevNet/ucsm` is not on the Registry |
| Intersight | `cisco.intersight` 2.23.0 (2026-10-12) | `CiscoDevNet/intersight` 1.0.82 (2026-11-19) |
| Nexus Dashboard | `cisco.nd` 1.5.0, `cisco.dcnm` 3.14.0, `cisco.mso` 3.0.0 | `CiscoDevNet/ndfc` 0.3.1, `CiscoDevNet/mso` 3.2.0 |

Pages: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/index.html (same pattern for `aci`, `ucs`, `intersight`) and https://registry.terraform.io/providers/CiscoDevNet/intersight/latest/docs (same pattern for `nxos`, `aci`).

| Standard | State on 2026-12-23 | Page |
|---|---|---|
| OSPFv2, OSPFv3 | RFC 2328 and RFC 5340, current | https://www.rfc-editor.org/info/rfc2328/ , https://www.rfc-editor.org/info/rfc5340/ |
| MP-BGP | RFC 4760, current | https://www.rfc-editor.org/info/rfc4760/ |
| EVPN | RFC 7432 and RFC 8365 (updated by RFC 9746), current | https://www.rfc-editor.org/info/rfc7432/ , https://www.rfc-editor.org/info/rfc8365/ |
| VXLAN | RFC 7348, Informational | https://www.rfc-editor.org/info/rfc7348/ |
| PIM-SM | RFC 7761, current | https://www.rfc-editor.org/info/rfc7761/ |
| HSRP | RFC 2281, Informational | https://www.rfc-editor.org/info/rfc2281/ |
| VRRPv3 | **RFC 9568 (May 2024) replaces RFC 5798** | https://www.rfc-editor.org/info/rfc9568/ |
| IGMPv3, if needed | **RFC 9776 replaces RFC 3376** | https://www.rfc-editor.org/info/rfc9776/ |
| LACP | IEEE 802.1AX-2020, active | https://standards.ieee.org/ieee/802.1AX/6768/ |
| MACsec | IEEE 802.1AE-2018, with amendment 802.1AEdk-2023; a revision is in progress [WS] | https://standards.ieee.org/ieee/802.1AE/7154/ |
| Fibre Channel | The committee is now **INCITS/Fibre Channel**, formerly INCITS/T11 (until January 2022) | https://www.incits.org/committees/t11 |
| FC-FS, FC-SW, FC-GS | Latest completed: FC-FS-6, FC-SW-8 (INCITS 568-2025 [WS]), FC-GS-9 (INCITS 570-2024 [WS]) | https://www.broadcom.com/support/fibre-channel-networking/san-standards/fc-standards |

### 3.4 Retired, end of sale or renamed since the topics were written

| Item | Fact | Page |
|---|---|---|
| **UCS Manager** | Announced 2026-09-15. Last order 2027-12-31, last support **2030-12-31**. Replacement: Intersight. "Cisco UCS M8 servers will be the final server generation supported by Cisco UCS Manager." | [WF] EoL page in 3.1; https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-manager/ucs-manager-eol-faq.html |
| **UCS 5108 chassis, B200 M6** | Announced 2025-04-02. Last order **2025-12-31**, last support 2030-12-31. Replacement: X9508, X210c M7/M8. | [WF] https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/ucs-b200-m6-5108-blade-server-chassis-eol.html |
| **IOM 2408, VIC 1440, VIC 1480** | End of sale 2026-04-10 | [WF] https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/select-ucs-ucsx-hci-accessories-eol.html |
| IOM 2304V2 | End of sale 2024-11-05 | [WF] https://www.cisco.com/c/en/us/products/servers-unified-computing/ucs-c-series-rack-servers/select-ucs-accessories-eol15409.html |
| **FI 6400 (6454, 64108)** | Announced 2026-06-23. Last order **2026-12-22**, last support 2031-12-31. Replacement: 6652, 6664. | [WF] https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-6400-series-fabric-interconnects/fabric-interconnect-6400-series-eol.html |
| FI 6300 | End of sale 2025-01-30, support ends 2030-12-31 | [WF] https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-6300-series-fabric-interconnects/series.html |
| FI 6200 | End of sale 2019-05-31, support ended 2024-05-31 | [WF] https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/eos-eol-notice-c51-742066.html |
| UCS Central per-domain license | License only: end of sale 2023-09-04, support ended 2025-09-30 [WS]. The product itself is available. | https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/ucs-central-domain-lic-eol.html |
| DCNM, NDFC, Insights, Orchestrator | Merged into Nexus Dashboard (3.1) | R-cisco-10, R-cisco-14 |
| FCoE | Still documented on N9000 and MDS, but **out of the exam topics** since v1.2 | 2.1 |
| MDS NX-OS 9.x | MD5 for FC-SP removed since 9.4(2). LUN, read-only and broadcast zones unsupported. | [WF] 9.5(1) release notes in 3.1 |

**Consequence for the course (my recommendation).** The topics say "blade chassis", "IOM" and "templates", which is the UCS Manager and 5108 vocabulary. A v1.2 candidate can meet it, so teach it. Say that UCS Manager is supported until the end of 2030, and add the Intersight Managed Mode equivalent (domain profile, server profile, IFM) each time.

### 3.5 Coverage of each topic by a public Cisco guide

Bases (add the file name):

| Base | Address |
|---|---|
| `N9K-TS` | `https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/` (troubleshooting guide, 2025-12-14 [WF]) |
| `N9K-CFG` | `https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/` |
| `N9K-SEC` | `N9K-CFG` + `security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/` (2026-04-27 [WF]) |
| `N9K-SAN` | `N9K-CFG` + `san-switching/cisco-nexus-9000-series-nx-os-san-switching-configuration-guide-106x/` (2025-12-14 [WF]) |
| `ACI-TN` | `https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/` (troubleshooting notes) |
| `UCS-TS` | `https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ts/guide/UCSTroubleshooting/` (**updated 2019-07-29**: method valid, screens and hardware old) |
| `UCSM` | `https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/` |
| `IS` | `https://intersight.com/help/saas/` |
| `MDS` | `https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/` |
| `MDS-FAB`, `MDS-IF`, `MDS-SYS`, `MDS-SEC` | `MDS` + `fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/`, `interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/`, `system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/`, `security/cisco-mds-9000-nx-os-security-configuration-guide-9x/` |

"TS" = a troubleshooting guide or note covers it. "CFG" = only a configuration guide was found, with verification commands. Most pages below were located in tables of contents or search results; open each one before citing it.

| Topic | Coverage | Pages |
|---|---|---|
| 1.1.a OSPFv2, OSPFv3 | TS | `N9K-TS` m-troubleshooting-routing.html; `N9K-CFG` unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html; adjacency states (Nexus 7000, old) https://www.cisco.com/c/en/us/support/docs/switches/nexus-7000-series-switches/116422-technote-ospf-00.html |
| 1.1.b MP-BGP | TS, general | `N9K-TS` m-troubleshooting-routing.html; EVPN side: see 1.3 |
| 1.1.c PIM | TS for Auto-RP and general method | https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/225888-troubleshoot-multicast-auto-rp-on-nexus.html ; https://www.cisco.com/c/en/us/support/docs/ip/ip-multicast/16450-mcastguide0.html (IOS). No PIM chapter in `N9K-TS`. |
| 1.1.d FHRP | **CFG** | HSRP, 9.x guide: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/9-x/unicast/configuration/guide/l3_cli_nxos/l3_hsrp.html . No Nexus 9000 FHRP troubleshooting page found; the 10.6(x) and VRRP addresses were not captured. |
| 1.2 RSTP+, LACP, vPC | TS | `N9K-TS` m-troubleshooting-stp.html, m-troubleshooting-vpcs.html, m-troubleshooting-ports.html, m-troubleshooting-vlans.html; vPC inconsistency https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/nx-os-software/217989-troubleshoot-vpc-inconsistency-issues-on.html |
| 1.3 VXLAN EVPN | TS (notes, no chapter in `N9K-TS`) | https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/118978-config-vxlan-00.html ; Multi-Site https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/215780-troubleshoot-evpn-vxlan-in-multisite-env.html |
| 1.4.a Fabric discovery | TS | `ACI-TN` 218031-troubleshoot-aci-fabric-discovery-init.html |
| 1.4.b Access policies | TS, read [WF], 2022-08-05 | `ACI-TN` 218029-troubleshoot-aci-access-policies.html |
| 1.4.c VMM domain | TS | `ACI-TN` 218032-troubleshoot-aci-vmm-integration.html |
| 1.4.d Tenant policies | TS (contracts) | `ACI-TN` 218030-troubleshoot-aci-security-policies-con.pdf |
| 1.4.e Packet forwarding | TS | `ACI-TN` 218035-, 218037-, 218013- and 217995-troubleshoot-aci-intra-fabric-forwarding.html; multicast https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/217712-configure-the-l2-multicast-in-aci.html |
| 1.4.f External connectivity | TS | `ACI-TN` 218046-troubleshoot-aci-external-forwarding.html |
| 2.1 Rack servers | TS, partly old | CIMC faults reference (3.1); diagnostics https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/integrated-management-controller/215965-how-to-run-ucs-c-series-diagnostics-tool.html ; UCS Manager direct connect https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c-series_integration/ucsm4-3/b_c-series-integration_ucsm4-3/m_lbmr1_directconnect.html . No single current CIMC troubleshooting guide found. |
| 2.2.a Chassis, power, IOM | TS | `UCS-TS` UCSTroubleshooting_chapter_01001.html (IOM), _0111.html (hardware); `IS` troubleshooting (chassis discovery) |
| 2.2.b Network | TS | `UCS-TS` UCSTroubleshooting_chapter_0100.html; `UCSM` Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0.pdf; `IS` troubleshooting (native VLAN mismatch, uplink pinning) |
| 2.2.c Storage | TS | `UCS-TS` UCSTroubleshooting_chapter_0110.html; https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-b-series-blade-servers/115764-ucs-san-tshoot-00.html |
| 2.2.d Server pools, boot policies | TS for boot; pools CFG | `UCS-TS` _0110.html; https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/unified-computing-system/222553-configure-boot-from-san-in-ucs-manager.html |
| 2.3 Server to fabric | CFG and white paper | https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/unified-computing/whitepaper_c11-701962.html (end-host mode, pinning); `IS` troubleshooting |
| 2.4.a VIC | TS in part | `IS` troubleshooting (adapter slot warning); `IS` resources/servers (HCL) |
| 2.4.b Firmware | CFG | Cross-version support https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/release/notes/b_cross-version-fw-support.html |
| 2.4.c I/O modules | TS | `UCS-TS` _01001.html; IMM page (3.1) for supported pairs |
| 2.4.d Fabric interconnects | CFG | IMM page and 6600 data sheet (3.1); HCL tool https://ucshcltool.cloudapps.cisco.com/public/ |
| 2.5 UCS firmware | TS | `UCS-TS` _01010.html; `UCSM` Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/m-guidelines-and-prerequisites.html; `IS` troubleshooting (firmware upgrade unsuccessful) |
| 3.1.a Fabric initialization | TS for ISLs, CFG for the rest | https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9706-multilayer-director/217690-troubleshoot-mds-trunk-port-channel-li.html ; `MDS-SYS` configuring_domain_parameters.html |
| 3.1.b Buffer credit starvation | TS | https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9000-nx-os-san-os-software/226524-understanding-mds-congestion-counters.html ; `MDS-IF` configuring_interface_buffers.html, congestion_avoidance_isolation.html |
| 3.1.c NPV and NPIV | CFG | `MDS-IF` configuring_npv.html |
| 3.1.d VSAN | CFG | `MDS-FAB` configuring_and_managing_vsans.html; `N9K-SAN` n900_configuring_and_managing_vsans.html |
| 3.2.a FCID | CFG | `MDS-SYS` configuring_domain_parameters.html; `MDS-FAB` managing_flogi.html |
| 3.2.b Zoning | CFG | `MDS-FAB` configuring_and_managing_zones.html |
| 3.2.c Device Alias | CFG | `MDS-FAB` distributing_device_alias_services.html |
| 3.2.d Cisco Fabric Services | CFG | `MDS-SYS` using_the_cfs_infrastructure.html |
| 4.1.a EEM | CFG, read [WF] | `N9K-SYS` m-configuring-eem.html |
| 4.1.b Scheduler | CFG, read [WF] | `N9K-SYS` m-configuring-the-scheduler-10x.html |
| 4.2.a Bash and guest shell | CFG, with troubleshooting points, read [WF] | `N9K-PROG` m-bash.html, m-guest-shell.html |
| 4.2.b REST API | TS | `N9K-TS` m-troubleshooting-nx-api.html; `N9K-PROG` m-nx-api-cli.html |
| 4.2.c JSON and XML | CFG | `N9K-PROG` m-nx-api-cli.html; https://www.rfc-editor.org/info/rfc8259/ |
| 4.2.d Python | TS | `N9K-TS` m-troubleshooting-the-python-api.html |
| 4.2.e Ansible | TS (Ansible's guide) | https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_debug_troubleshooting.html ; `N9K-PROG` m-using-ansible-with-cisco-nx-os.html |
| 4.2.f Terraform CLI | TS (HashiCorp's guide) | https://developer.hashicorp.com/terraform/internals/debugging ; https://developer.hashicorp.com/terraform/cli/commands/plan |
| 4.2.g Intersight | TS | `IS` troubleshooting; API keys https://developer.cisco.com/docs/intersight/authentication/ |
| 5.1 Firmware, switches and fabrics | TS | `N9K-TS` m-troubleshooting-installations-upgrades-and-reboots.html; MDS https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9000-nx-os-san-os-software/118952-technote-mds9k-00.html |
| 5.2 Nexus Dashboard, Intersight | TS | Nexus Dashboard page (3.1): `acs health`, re-registering a fabric after an APIC import; `IS` troubleshooting: Device Connector, DNS, NTP, proxy |
| 5.3.a Fabric binding, port security | CFG, fabric binding read [WF] | `MDS-SEC` configuring_fabric_binding.html, configuring_port_security.html. Not in `N9K-SAN`. |
| 5.3.b AAA and RBAC | CFG | `N9K-SEC` m-configuring-aaa.html, m-configuring-tacacs.html, m-configuring-user-accounts-and-rbac.html |
| 5.3.c First-hop security | CFG | `N9K-SEC` m-configuring-dai.html, m-configuring-dhcp.html, m-configuring-port-security.html |
| 5.3.d MACsec | CFG | `N9K-SEC` m-configuring-macsec.html |
| 5.4 ACI security domains, role mapping | CFG | https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-60x/user-access-authentication-and-accounting-60x.html (the 6.2(x) page is only an index) |
| 5.5.a Compute AAA and RBAC | TS for Intersight, CFG for UCS Manager | https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/intersight/222719-troubleshoot-organizations-and-resource.html ; `UCSM` Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-role-based-access-configuration.html |
| 5.5.b Key management | CFG | `UCSM` Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_gui_sed_management.html; `IS` resources/server_policies (Drive Security Policy); rack servers https://www.cisco.com/c/en/us/support/docs/content-networking/certificates/216517-configure-remote-key-management-on-stand.pdf |
| 5.6.a Storage AAA and RBAC | CFG | `MDS-SEC` configuring_users_and_common_roles.html, configuring_security_features_on_external_aaa_server.html |
| 5.6.b Port security | CFG | `MDS-SEC` configuring_port_security.html |
| 5.6.c Fabric binding | CFG, read [WF] | `MDS-SEC` configuring_fabric_binding.html |

**Summary:** every lettered sub-topic has at least one public page. The weak points are FHRP, the Fibre Channel services and 5.3–5.6, where only configuration guides were found. **There is no current MDS troubleshooting guide:** Cisco's list (https://www.cisco.com/c/en/us/support/storage-networking/mds-9000-nx-os-san-os-software/products-troubleshooting-guides-list.html [WF]) holds only technical notes, and the full guide still found by search is for SAN-OS 3.x.

**Fabric binding and port security on MDS** [WF], easy to mix up:

| | Fabric binding | Port security |
|---|---|---|
| Level | Switch (sWWN) | Interface |
| CFS distribution | No | Yes |
| Learning | None | Auto-learning |
| Scope | Per VSAN | Per VSAN |

A fabric binding violation isolates the ISL in that VSAN. Check with `show fabric-binding status` and `show fabric-binding violations`.

## 4. Documentation hosts (step 6)

Tested with `isDocsUrl` of `lib/vendors.ts` (read, not edited) on the example URLs.

**4.1 Already accepted**

| Host | Example that answers |
|---|---|
| www.cisco.com | https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ts/guide/UCSTroubleshooting.html |
| intersight.com (`/help/`, `/apidocs/`) | https://intersight.com/help/saas/troubleshooting |
| developer.cisco.com | https://developer.cisco.com/docs/intersight/authentication/ |
| docs.ansible.com | https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_debug_troubleshooting.html |
| developer.hashicorp.com | https://developer.hashicorp.com/terraform/internals/debugging |
| registry.terraform.io (`/providers/ciscodevnet/`) | https://registry.terraform.io/providers/CiscoDevNet/intersight/latest/docs |
| github.com (`/ciscodevnet/`) | https://github.com/CiscoDevNet/ansible-ucs (browser only here) |
| www.rfc-editor.org | https://www.rfc-editor.org/info/rfc9568/ |
| standards.ieee.org | https://standards.ieee.org/ieee/802.1AX/6768/ |
| docs.python.org | https://docs.python.org/3/library/json.html |
| www.w3.org (`/tr/`) | https://www.w3.org/TR/xml/ |
| techdocs.broadcom.com (`/us/en/vmware-cis/`) | https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-networking.html |

**4.2 Not accepted**

| Host | Example | Worth adding? |
|---|---|---|
| www.incits.org | https://www.incits.org/committees/t11 | Optional: the only official Fibre Channel page that answers. The standards themselves are sold, and the MDS guides cover the exam. |
| www.broadcom.com | https://www.broadcom.com/support/fibre-channel-networking/san-standards/fc-standards | No: another vendor's list |
| 1.ieee802.org outside `/dcb/` | https://1.ieee802.org/security/802-1ae/ | No: standards.ieee.org has 802.1AE |
| ucshcltool.cloudapps.cisco.com | https://ucshcltool.cloudapps.cisco.com/public/ | No: a search tool, nothing to quote. The Intersight HCL page explains it. |
| docs.oasis-open.org outside the listed paths | https://docs.oasis-open.org/kmip/kmip-spec/v2.1/os/kmip-spec-v2.1-os.html | Optional: KMIP, for 5.5.b |
| github.com/CiscoUcs | https://github.com/CiscoUcs/ucsmsdk | No |
| blogs.cisco.com | https://blogs.cisco.com/datacenter/cisco-ucs-manager-celebrating-the-legacy-shaping-the-future-with-cisco-intersight | No: the end-of-life page is better |
| galaxy.ansible.com | https://galaxy.ansible.com/ui/repo/published/cisco/nd/ | No: docs.ansible.com |
| webstore.ansi.org, community.cisco.com | Refuse access (403) | No |

**No host has to be added to write this course.**

## Remaining doubts

- **2.5 and 5.1** have identical wording. The UCS / switch split is my reading.
- **Weight of UCS Manager against Intersight** in the questions is not published. The topics name Intersight (4.2.g, 5.2), not UCS Manager.
- **[WF] pages** (most of `www.cisco.com`) were seen as extracts. The absence of a notice on the exam page rests on that, but the LN roadmaps, read in full, agree.
- **Not captured:** Nexus 9000 10.6(x) pages for HSRP, VRRP, PIM and OSPFv3. The guides exist; find the chapters in their table of contents.
- **MDS buffer credit defaults** were seen only in search results and depend on the platform. Check `MDS-IF` configuring_interface_buffers.html before writing any number.
- **ACI troubleshooting notes** come from a book based on ACI 4.x. The method holds; screens and some options are old.
- **FC-FS-6:** INCITS number not confirmed.
