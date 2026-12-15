# A-enarsi — architect report (2026-12-15)

Cisco CCNP Enterprise concentration exam, Implementing Cisco Enterprise Advanced Routing and Services v1.1 (300-410 ENARSI), code `enarsi`, English only.

## Files written

- `content/enarsi/objectives.yaml`: 4 domains (`layer3`, `vpn`, `security`, `services`), 25 groups (the numbered topics), **45 objectives** (26 lettered sub-items + 19 topics without sub-items; matches R-cisco-7's count of 45 leaf topics), text verbatim from `factory/sources/cisco/300-410-v1.1.txt` (line breaks joined, page footers ignored; "mulithop", "VRF-lite" in 1.11, "Ipfix" kept). 1.10.c is one objective (1.10.3) with its four roman items appended verbatim: "Network types, area types, and router types: (i) …; (ii) Area type: …; (iii) …; (iv) Virtual link".
- `content/enarsi/blueprint.yaml`: version `300-410 ENARSI v1.1`, 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, all-or-nothing scoring, typeMix and difficultyMix as encor (0.25/0.5/0.25), no case study or series, `maxPerObjective: 4`, readiness and progression values copied from `content/encor/blueprint.yaml` (diff checked: identical), 10 new level titles (Route map writer, Distance referee, Redistribution tamer, Feasible successor, Virtual link builder, BGP path selector, DMVPN hub builder, Control plane guardian, Service level tracker, Advanced routing professional).
- `content/enarsi/course/course.yaml`: 5 modules (`intro` + 4 domains, titles verbatim), **23 chapters** (`00-getting-started` + 22), `00` and `11-administrative-distance-redistribution` free, all draft, `references: []`.
- `factory/plans/enarsi.json`: `level: professional`, `bankTotal: 683` (= ceil(65 × 10 × 1.05) = ceil(682.5)); each of the 45 objectives in exactly one chapter, in a chapter of its own domain (checked by script), `00-getting-started` empty.
- `factory/profiles/enarsi.md` (499 words by `wc -w`).

## Checks

- `npx tsx factory/check-cert.ts enarsi`: `referential OK: enarsi v300-410 ENARSI v1.1, 4 domains, 45 objectives`; 68 course problems, all expected (23 chapter files missing + 45 objectives covered by no section).
- `npm run -s content:validate -- --cert enarsi`: the same 68 expected course problems only; no blueprint or objectives problem, no unknown code, vendor or host message.

## Decisions and unusual points

- **maxPerObjective 4, not 2.** The task's formula on the largest domain gives ceil(65 × 0.35 / 23) + 1 = 2 (layer3 has many objectives), but the smaller domains need more: security ceil(65 × 0.20 / 6) + 1 = 4, vpn 3, services 3. The task says "at least", so the maximum over domains (4) is kept, as encor did; explained in a blueprint comment.
- **Chapter plan (23 incl. 00)**, single-digit ids per section, so section 1 has exactly nine chapters (11–19):
  - 11 = 1.1 administrative distance + 1.4 redistribution (task's example).
  - 12 = 1.2 route maps + 1.3 loop prevention + **1.5 summarization** (three objectives; summarization joined here to keep two chapters each for EIGRP, OSPF and BGP within nine).
  - 13 = 1.6 PBR + 1.7 VRF-Lite + 1.8 BFD (three objectives).
  - EIGRP: 14 (1.9.a address families, 1.9.b neighbors/authentication, 1.9.d stubs), 15 (1.9.c loop-free path selection, 1.9.e load balancing, 1.9.f metrics).
  - OSPF: 16 (1.10.a, 1.10.b), 17 (1.10.c types and virtual link, 1.10.d path preference).
  - BGP: 18 (1.11.a, 1.11.b neighbors, 1.11.d route reflector), 19 (1.11.c path preference, 1.11.e policies).
  - VPN: 21 MPLS + MPLS L3 VPN (both "Describe"), 22 DMVPN GRE/mGRE + NHRP, 23 DMVPN IPsec + dynamic neighbor + spoke-to-spoke.
  - Security: 31 AAA, 32 IPv4 ACLs + IPv6 traffic filter + uRPF (topic 3.2), 33 CoPP, 34 IPv6 First Hop security.
  - Services: 41 device management (4.1.a–c), 42 SNMP + logging (as encor's chapter 41), 43 DHCP, 44 IP SLA, 45 NetFlow, 46 Catalyst Center Assurance.
  - **Word budget to watch**: 12, 13, 17, 18 and 23 carry the most material (minutes 20); writers should check the 2,200-word ceiling.
- **`00-getting-started` minutes = 10** (as encor, ccna and ccna-auto), not 15–25: the range is applied to the 22 topic chapters (15 or 20).
- **Device names in the profile**: `R1`, `R2` (BRIEF-CISCO rule 4); no hub/spoke device-name convention invented.
- **Profile traps** are the task's list; no protocol fact (timer, default, distance value) was added, so nothing there needs verification beyond the writers' usual checks.

## Doubts

- **Question count 55–65**: Certidrill hypothesis (Cisco publishes none), noted in the blueprint header.
- **First test date of v1.1 and effective date of the 2025 text**: not published (R-cisco-7 infers 2026-03-19 from release notes stated for the Core); not written as a fact anywhere.
- **"Infrastructure automation"**: in Cisco's descriptions, in no domain or topic; noted in the objectives, blueprint and course headers and listed as out of scope in the profile.

## `lib/vendors.ts` (cisco)

- **Documentation hosts**: none missing. The topics need IOS XE configuration guides, command references and Catalyst Center documentation (`www.cisco.com`) and the RFCs behind EIGRP, OSPF, BGP, BFD, MPLS/LDP, NHRP, DHCP, SNMPv3 and IPFIX (`www.rfc-editor.org`, `datatracker.ietf.org`), all already listed.
- **`catalogOrder`** (`["ccst-it", "ccst-net", "ccst-cyber", "ccna", "ccna-auto", "ccna-cyber", "encor"]`) does not list `enarsi`: it would follow at the end, which is the right place today, but the orchestrator may want to add it explicitly (and `scor`). `lib/` not edited.
