# Q-encor-1b — ENCOR questions, domain architecture (1.2.2, 1.3.1, 1.3.2)

Date: 2026-12-08. 61 standalone questions, English only, `status: draft`, in `content/encor/questions/architecture/encor-1b-*.yaml`.

## Counts

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 1.2.2 Benefits and limitations of Catalyst SD-WAN | 21 | 15 | 4 | 1 | 1 |
| 1.3.1 SD-Access control and data plane elements | 20 | 13 | 4 | 2 | 1 |
| 1.3.2 Traditional campus interoperating with SD-Access | 20 | 17 | 2 | 1 | 0 |
| Total | 61 | 45 | 10 | 4 | 2 |

Difficulty: 14 easy / 32 medium / 15 hard. Exhibits: 20 of 61. Correct options of `single`: a 10, b 11, c 12, d 12.
Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-1b-` → 61 files, 0 problem(s); `npm run content:validate -- --cert encor --prefix encor-1b-` → 0 problem(s), 0 warning(s).
Type mix is one `single` above the task's 44 (1.3.2 needed 20 questions without an ordering item).

## Sources (all fetched with WebFetch; www.cisco.com answers "Access Denied" to curl)

- Design Zone - Software-Defined Access - Cisco (SD-Access design guide): planes, roles, border types, extended/policy extended nodes, Fabric in a Box, anycast gateway, MTU (50 bytes, 1550 minimum, 9100), LAN Automation IS-IS, LISP Pub/Sub, transits, SGT loss on IP handoffs, SXP/inline tagging, VRF-aware and non-VRF-aware peers, shared services options, Layer 2 border handoff rules, Layer 2 flooding, migration strategies.
- Cisco SD-Access Fabric Troubleshooting Guide - Cisco: layouts of `show lisp site instance-id`, `show lisp instance-id … ethernet map-cache`, `show ip cef vrf … detail`, `show cts role-based counters` (values and addresses adapted, layout kept).
- Design Zone - Software-Defined Access Macro Segmentation Deployment Guide - Cisco: fusion device definition and its configuration (subinterfaces with `encapsulation dot1Q`/`vrf forwarding`, `import/export ipv4 unicast map`, route maps, `address-family ipv4 vrf` BGP neighbor).
- IOS XE BGP import (16.9) and export (17.x) configuration guides: direction of `import`/`export ipv4 unicast map`, global prefixes must be in the BGP table for import.
- RFC 9301 (LISP control plane messages, negative map-reply), RFC 7348 (24-bit VNI, VTEPs must not fragment).
- Catalyst SD-WAN design guide (benefits, NAT recommendations, GRE and PAT, colors and `restrict`, tunnel groups, TLOC extension, pairwise keys, 8 tunnel interfaces, cloud-hosted control needs internet reachability, OMP graceful restart 12 h, no STP, Manager clustering 4 ms, hub-and-spoke saves tunnel capacity), High Availability guide (Manager/Validator failure does not affect data traffic, 2 Controllers per router, cluster of 3 or 6), Getting Started guide (solution overview; bring-up order), Policies guide (application-aware routing: no-SLA behavior, `strict`, 10 min × 6), Cloud OnRamp for SaaS 17.3.1a+ (probes, DIA/gateway, restrictions).

## Doubts and choices

- WebFetch returns summaries, not verbatim text, for long Cisco pages. Facts were kept only when a quoted sentence or an unambiguous summary supported them; unverified chapter facts (CMD EtherType, LISP Extranet, Loopback 0 /32 RLOC rule, SGACL enforcement direction, VTP transparent mode on the Layer 2 border, the allowed VLAN list) were not used.
- `encor-1b-sdwan-aar-slow-reaction`: the "last hour" window (10-minute poll × multiplier 6) comes from Cisco's AAR page as quoted in a search summary; the explanation's mention of Enhanced application-aware routing reacting in seconds rests on the same kind of summary (10-second default poll with Enhanced AAR).
- `encor-1b-sdwan-cloud-hosted-reach`: the design guide states that cloud-hosted control components need internet reachability from the sites; reaching them through the MPLS network to an HQ internet exit is the natural reading, not a quoted Cisco design.
- `encor-1b-sda-shared-services-vrf-leak`: Cisco's guide says "inter-VRF route leaking" for shared services in their own VRF; the question does not name the mechanism (route targets), to stay within what was verified.
- `encor-1b-sda-fusion-import-map` / `-export-map-fix`: `rd 1:4099` was added to the fusion VRF (the macro-segmentation excerpt shows none; RD 1:4099 appears for VRF Campus in a Cisco deployment guide per search results; an RD is needed for BGP in the VRF).
- SD-Access reference title: "Design Zone - Software-Defined Access - Cisco" (www.cisco.com title per WebFetch and search); a cisco-apps.cisco.com mirror shows "Cisco SD-Access Solution Design Guide (CVD) - Cisco".
- Fabric wireless (fabric WLC/APs, OTT) was left out: wireless is out of the v1.2 scope (profile).
- Extended and policy extended nodes are tested in 1.3.1 (fabric roles, drag-and-drop), not in 1.3.2.
- Exhibits that are not device output are labelled notes (engineer's notes, design draft, requirements), as instructed.
