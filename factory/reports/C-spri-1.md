# C-spri-1 — course chapters 00 and 11 to 13 (getting started, OSPF and IS-IS compared, OSPF between areas, IS-IS between levels)

Date: 2026-12-23. English only, all in `content/spri/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `00-getting-started.en.md` | none | 2,122 |
| `11-ospf-is-is-compared.en.md` | 1.1.1 | 2,155 |
| `12-ospf-multiarea-faults.en.md` | 1.2.1, 1.2.2 | 2,153 |
| `13-is-is-multilevel-faults.en.md` | 1.3.1, 1.3.2 | 2,009 |

Check: `npx tsx factory/check-cert.ts spri 00-getting-started 11-ospf-is-is-compared 12-ospf-multiarea-faults 13-is-is-multilevel-faults` → 0 problem for these chapters.

## Figures recomputed

- System ID of 10.0.0.1: 010.000.000.001 → 0100.0000.0001 (10.0.0.9: 0100.0000.0009).
- 10.10.16.0/24 to .23.0/24 → 10.10.16.0/21; 2001:db8:10:10::/64 to :17::/64 → 2001:db8:10:10::/61; the /20 ends at 10.10.31.255.
- Chapter 12, type 3 metrics: 15 on R1, 10 + 15 = 25 on R3. Table of the /21: highest costs 35 (R1) and 25 (R2), plus 10 = 45 and 35, so R2; before it, 25 against 35 (R1) and 45 against 22 (R2).
- 10.1.16.0/24 to .31.0/24 → /20; 2001:db8:1:10::/64 to :1f::/64 → /60.
- Chapter 13, leaking: 10 + 60 = 70 and 20 + 20 = 40. Summary: smallest metrics 10 and 20, plus 10 = 20 (R2) and 30 (R3); real path 10 + 40 = 50, best one 10 + 20 = 30.

## Pages read (references for `course.yaml`, not edited here)

`XRR/`, `XEI/`, `XE17/`, `TN/`: prefixes of R-cisco-33 §3.4. `ISIS/` = `TN/ip/integrated-intermediate-system-to-intermediate-system-is-is/`. `CR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/

| Chapter | Subject | URL |
|---|---|---|
| 00 | IOS XR Configuration Management Commands | https://www.cisco.com/c/en/us/td/docs/iosxr/asr9000/general-administration/command/b-general-administration-command-ios-xr-asr9000/m_yr_conf.html |
| 11, 13 | Implementing IS-IS (IOS XR 26.x) | `XRR/implementing-is-is.html` |
| 11, 13 | IS-IS Commands (ASR 9000), first part only | `CR/is-is-commands.html` |
| 11, 13 | IS-IS Commands (NCS 5000): metric, metric-style, is-type, propagate, redistribute | https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html |
| 13 | IS-IS Commands (XR 12000, release 4.1, old): outputs, `summary-prefix` | https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html |
| 11, 13 | Configure IS-IS Adjacency and Area Types | `ISIS/200293-IS-IS-Adjacency-and-Area-Types.html` |
| 11 | Understanding IS-IS Pseudonode LSP | `ISIS/49627-DIS-LSP-1.html` |
| 11, 13 | IS-IS Hello Padding Behavior | `ISIS/119399-technote-isis-00.html` |
| 13 | IS-IS route leaking (old) | `ISIS/13796-route-leak.html` |
| 11, 13 | MTU Behavior on Cisco IOS XR and Cisco IOS Routers | `TN/ios-nx-os-software/ios-xr-software/116350-trouble-ios-xr-mtu-00.html` |
| 11 | IS-IS Overview and Basic Configuration (IOS XE 17.x) | `XE17/m_irs-ovrvw-cf.html` |
| 11, 13 | Customizing IS-IS for Your Network Design (IOS XE 17.x) | `XE17/m_irs-netd-0.html` |
| 13 | IS-IS Support for IPv6; IS-IS Multitopology Support for IPv6 (IOS XE) | `XEI/m_ip6-route-isis-xe.html`, `XE17/m_ip6-route-mult-isis-xe.html` |
| 13 | Integrated IS-IS Commands L through V (IOS XE) | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_isis/command/irs-cr-book/irs-l1.html |
| 11, 12 | Implementing OSPF (IOS XR 26.x) | `XRR/implementing-ospf.html` |
| 12 | OSPFv3 Commands; RIB Commands (route codes) | `CR/ospfv3-commands.html`, `CR/rib-commands.html` |
| 12 | OSPF Commands (XR 12000, release 4.0, old): `range`, `route-policy`, outputs | https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-0/routing/command/reference/rr40xr12kbook_chapter4.html |
| 12 | OSPF Commands A through ip ospf demand-circuit (IOS XE) | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html |
| 11 to 13 | RFC 1195, 2328 (§11.1, §12.4.3, §16.2), 3101, 3509, 5120, 5302, 5305, 5308, 5340 | https://www.rfc-editor.org/ |

Chapter 00: exam facts from R-cisco-33 and `blueprint.yaml`; the eBGP policy, SR, RPL and multicast lines from R-cisco-33 §3.7 and A-spri.

## Doubts (no question may depend on them)

- **Discard route of an OSPF `range` on IOS XR**: RFC 2328 §11.1 asks for it and the IOS XE reference documents it (`Null0`, distance 110 for `area range`, 254 for `summary-address`). No IOS XR page read describes it. The chapter gives the RFC rule and IOS XE only.
- **Metric of an OSPF `area range` on IOS XE**: the reference says that `compatible rfc1583` (on by default) changes the method and gives no formula. Highest cost: IOS XR reference and RFC 2328 only. A question about IOS XE must give the `cost` keyword.
- **`set-attached-bit` or `attached-bit send always-set` on IOS XR**: the 26.x guide shows the first, the command reference says that the second replaced it in release 3.8.0. Don't ask which one is right.
- **When the attached bit is set**: Cisco says that the router sets it when it has neighbors in, or discovers, other areas. "The same area address everywhere, so no bit" is my reading of that sentence.
- **Tag lost in a summary**: documented on IOS XE (`summary-address`). On IOS XR, only the `tag` keyword of `summary-prefix` was seen.
- **Default topology mode of IOS XE for IPv6**: the pages read say that `multi-topology` turns multitopology on, without the word "default". Show the configuration of both routers in the stem.
- **IS-IS area column**: the 26.x guide prints an `Area` column in `show isis neighbors`, in an example with several L1 areas; older references don't. The exhibit of chapter 13 has the older form.
- **Several L1 areas in one IS-IS instance** are new on IOS XR (26.4.1). The chapters say that a router belongs to one area, as the exam topics suppose. Don't test the number of areas of a router.
- **`commit confirmed`**: 30 to 300 seconds on the page read; don't test the limits. The page also contradicts itself on a prompt after `abort`.
- **OSPFv3 and route policies on IOS XR**: the guide has a note saying that RPL isn't supported for OSPFv3, while the command reference lists a policy option for redistribution. Point for chapter 36.
- Exhibits (LSA extracts, IS-IS database and neighbors) are composed from headers and fields seen on the references; values are invented and coherent.

## Chapter to complete / correct

None known. If chapter 36 or 48 changes a rule quoted here (area policies, SRv6 locators in IS-IS), align the one-line mentions in chapters 11 and 12.

## Access and rules

- www.cisco.com: only WebFetch, one call per message, alone in its message, except one slip: the second read of the IOS XE IS-IS reference (`irs-l1.html`) was sent in the same message as a shell command that read local RFC files. One guessed address returned 404; the right one was found by search. No refusal.
- WebFetch returns extracts with short quotes: check a sentence on the page before quoting it. Several command references are cut before their last commands, which is why two old XR 12000 references were used for output formats.
- RFCs read with `curl` from rfc-editor.org. No instruction addressed to an AI noticed. No page saved in the repository, no git command, no sub-agent.
