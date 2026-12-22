# A-dcaci — architect report (2026-12-22)

Cisco CCNP Data Center concentration exam, Implementing Cisco Application Centric Infrastructure v1.2 (300-620 DCACI), code `dcaci`, English only.

## Files written

- `content/dcaci/objectives.yaml`: 6 domains, 21 groups (numbered topics, titles verbatim), **35 objectives** (14 / 4 / 4 / 4 / 6 / 3): 15 lettered sub-topics and 13 topics without sub-topics verbatim, plus 7 objectives from the three split topics (2.2 → 3, 3.1 → 2, 3.2 → 2).
- `content/dcaci/blueprint.yaml`: version `300-620 DCACI v1.2`, 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, all-or-nothing scoring; mixes, readiness and progression values copied from `content/ensdwi/blueprint.yaml`; `maxPerObjective: 5`; 10 new level titles.
- `content/dcaci/course/course.yaml`: 7 modules, **24 chapters** (`00-getting-started` + 23), `00` and `11` free, all draft, `references: []`.
- `factory/plans/dcaci.json`: `professional`, `bankTotal: 683`; every objective in exactly one chapter of its own domain (checked by script).
- `factory/profiles/dcaci.md`: 428 words (`wc -w`).

## Checks

- `npx tsx factory/check-cert.ts dcaci`: `referential OK: dcaci v300-620 DCACI v1.2, 6 domains, 35 objectives`; 59 course problems, all expected (24 missing chapter files, 35 objectives covered by no section).
- `npm run -s content:validate -- --cert dcaci`: the same 59 only. `lib/vendors.ts` refuses nothing.
- Script comparison with the saved exam text: every group title and objective is verbatim except the 7 split objectives.

## Decisions

- **Text that is not Cisco's**: 3.2.1 "node and interface profiles and routing protocols" and 3.2.2 "external EPGs and route advertisement"; Cisco's exclusion is repeated in both. 2.2.x and 3.1.x only rearrange Cisco's words. Said in the file header.
- **maxPerObjective 5**: ceil(65 × w / n) + 1 = infrastructure 2, forwarding 4, external 5, integrations 4, management 4, anywhere 4.
- **Chapter merges** needed to stay at 24: 1.2 with 1.3 (12), access with fabric policies (13), Multi-Pod with Remote Leaf (61), VMware VDS with immediacy (41), syslog/SNMP with Nexus Dashboard (52). If 13 does not fit 2,200 words, split it into access and fabric policies (25 chapters; needs a course.yaml and plan change).
- **Overlap boundaries** are written in the course.yaml header: 15 vs 22 (what a bridge domain is vs what each setting does), 13 vs 32 (access chain vs bindings), 16 vs 34, 43 and 51 (contract mechanics only in 16).
- `00-getting-started` has `minutes: 10`, as ENSDWI; the topic chapters have 15, 20 or 25.
- **Question load is uneven**: at 683 questions, about 34 per external objective, 26 per forwarding and integrations objective, 23 per management and anywhere objective, 10 per infrastructure objective. Contracts (1.6.6) and access policies (1.5.1) deserve more than tenant (1.6.1) or application profile (1.6.2); weights inside the domain are for the orchestrator to decide.

## Points for the writers (read on Cisco pages today)

- **Subnet scope**: the ACI Design Guide says "Private to VRF" "has been removed in the latest releases as it is the opposite of Advertised Externally". Do not present it as a current check box; a subnet is private when it is not advertised externally.
- **Import modes** (ACI Fundamentals 6.2(x), management tools): three combinations are listed, best-effort merge, atomic merge and atomic replace. Best-effort replace is not one of them.
- **AES encryption** is global: Fundamentals says a tenant cannot be exported encrypted while the rest is not.
- **Access (IEEE 802.1p)**: the Design Guide says it is equivalent to Access (untagged) on 9300-EX and later switches and recommends Access (untagged).
- **ARP flooding**: clearing the option has effect only if unicast routing is enabled; otherwise ARP is always flooded.
- **MCP**: per-VLAN MCP detects the loop per VLAN, but disabling acts on the whole link.
- **Inter-pod vs inter-site**: the Multi-Pod white paper requires PIM Bidir on the inter-pod network; in Multi-Site the spines do ingress replication.
- The Design Guide was last updated on 2024-06-06 and the Multi-Pod white paper on 2022-05-09 (R-cisco-14): check against the 6.2(x) guides.
- The 6.2(x) guides are split into one page per procedure; the chapter page alone shows mostly the table of contents. Fetch and cite the sub-page.

## Doubts

- Question count 55–65 is a hypothesis; Cisco publishes neither the count nor the question formats for this exam.
- **Shared subnets**: the profile keeps the "shared" subnet scopes as traps because the task lists them, but 3.2 excludes VRF route leaking. They should serve as distractors or definitions, not as inter-VRF configuration questions. The same care applies to inter-VRF contracts under 1.6.6.
- **DCCOR chapter to correct** (not edited): `content/dccor/course/chapters/17-aci-vmm-cloud-models.en.md` lists Microsoft SCVMM and Cisco ACI vPod among the VMMs supported in 6.2. R-cisco-14 §3 found that SCVMM is unsupported from 6.1(2) and that ACI Virtual Edge / Virtual Pod support ended with ACI 6.0. DCCOR questions on this point may need the same check.
