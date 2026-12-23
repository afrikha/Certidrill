# A-dcid: architect report (2026-12-23)

Cisco CCNP Data Center concentration exam, Designing Cisco Data Center Infrastructure for Traditional and AI Workloads v1.2 (300-610 DCID), code `dcid`, English only.

## Files written

- `content/dcid/objectives.yaml`: 4 domains, 21 groups, **55 objectives** (25 / 11 / 7 / 12), generated from the saved exam text by script, not retyped. No split.
- `content/dcid/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100; mixes, readiness and progression values from `content/dcai/blueprint.yaml`; `maxPerObjective: 3`; 10 new level titles (checked by script: none exists in another blueprint).
- `content/dcid/course/course.yaml`: 5 modules, **31 chapters** (`00-getting-started` + 30: 13 / 6 / 4 / 7), `00` and `11` free, all draft, `references: []`.
- `factory/plans/dcid.json`: `professional`, `bankTotal: 683`; every objective in exactly one chapter of its own domain (checked by script).
- `factory/profiles/dcid.md`: 486 words (`wc -w`).

## Checks

- `npx tsx factory/check-cert.ts dcid`: `referential OK: dcid v300-610 DCID v1.2, 4 domains, 55 objectives`; 86 course problems, all expected (31 missing chapter files, 55 objectives covered by no section).
- `npm run -s content:validate -- --cert dcid`: the same 86, nothing on the blueprint or the objectives.
- `isDocsUrl` accepts a sample URL on infinibandta.org, fibrechannel.org, intersight.com/help, csrc.nist.gov, nvlpubs.nist.gov, rfc-editor.org, nvmexpress.org, 1.ieee802.org and www.cisco.com (`/c/dam/…pdf`). Nothing refused.

## Decisions

- **maxPerObjective 3**: ceil(65 × w / n) + 1 = network 2, compute 3, storage 3, automation 3.
- **Grouping that differs from the task's examples**: endpoint and IP mobility together (16), because they rest on the same mechanisms; Layer 2 and Layer 3 redundancy with convergence in 15 and 17; VRF lite with segmentation (113), to stay at 31 chapters. How to read requirements is a section of chapter 11, the first one read.
- **Densest chapters**: 33 (port types, ISLs, oversubscription; about 53 questions), 21 (47) and 22 (44), all at 25 minutes. If 33 doesn't fit 2,200 words, move 3.3.3 to a chapter of its own (32 chapters; needs course.yaml and the plan).
- Overlap boundaries between chapters, and with DCCOR and DCAI, are in the course.yaml header.

## Weights for the task generator

Relative weight per objective (1.0 = average). Questions of an objective = domain share × weight / sum of the weights of the domain. The network weights add up to 26.8 for 25 objectives, so divide by the sum. Domain shares: 239 / 171 / 137 / 136.

| Topic | Weight per objective | Questions | Reason |
|---|---|---|---|
| 1.1 | .1 0.5, .2 0.8, .3 0.8, .4 1.0, .5 0.5 | 32 | "Describe" only, and DCAI covers it; network requirements feed the design questions, uses and sustainability give few distinct decisions |
| 1.2 | .1 1.1, .2 0.9, .3 0.8, .4 0.8 | 32 | RoCEv2 is the usual design answer; little neutral material on InfiniBand |
| 1.3 | .1 1.0, .2 0.9, .3 0.8, .4 0.9, .5 1.6 | 46 | vPC and LACP carry many separate decisions; convergence repeats part of them |
| 1.4 | .1 0.9, .2 1.3, .3 1.0, .4 1.2, .5 1.2 | 50 | Restart mechanisms, routed insertion and VRF lite are rich; IP mobility is close to 1.3.a |
| 1.5 | 1.7 | 15 | One objective for a whole topic |
| 1.6 | 2.0 | 18 | One objective for a whole topic, many options to compare |
| 1.7 | .1 0.9, .2 1.5, .3 0.8 | 29 | Active/active and recovery sites hold most of the decisions |
| 1.8 | 1.9 | 17 | One objective, two technologies (VXLAN and ACI) |
| 2.1 | .1 1.0, .2 0.9, .3 1.1 | 47 | Balanced; modes give the sharpest distractors |
| 2.2 | .1 0.7, .2 1.0, .3 1.1 | 44 | Bandwidth repeats 2.1.b and 3.3.c |
| 2.3 | .1 1.0, .2 0.8, .3 0.8 | 40 | Adapter policies are narrow and close to tuning |
| 2.4 | 1.5 | 23 | One objective, many options |
| 2.5 | 1.1 | 17 | "Describe"; shares its subject with 1.1.c and DCAI |
| 3.1 | 1.4 | 27 | Multipathing and addressing in one objective |
| 3.2 | .1 0.8, .2 0.7 | 29 | Narrow; the iSCSI side has little documentation |
| 3.3 | .1 0.9, .2 0.9, .3 0.9 | 53 | Many calculations possible, but three neighbouring objectives |
| 3.4 | 1.4 | 27 | Comparison of every storage option |
| 4.1 | .1 1.0, .2 1.1, .3 1.0, .4 0.9, .5 0.8, .6 0.9 | 65 | The three tools are mostly compared with each other |
| 4.2 | .1 1.1, .2 0.9, .3 0.8, .4 1.0 | 43 | vNIC and vHBA templates share their behaviour |
| 4.3 | 1.1 | 12 | "Describe", one product function |
| 4.4 | 1.4 | 16 | One objective for a whole topic |

The storage load (about 20 questions per objective) is the highest: watch for repeated decisions there.

## Read on the documentation today (for the writers)

`www.cisco.com` pages were read with WebFetch, which returns extracts: check the wording before quoting.

- **vPC** (best practices guide, 2021): with the peer link down and the keepalive up, the secondary suspends its vPC member ports and shuts the SVIs of the vPC VLANs; its orphan ports become isolated. Keepalive lost first, then the peer link: both peers active. LACP is recommended for failover and misconfiguration protection. Connect a routed device by Layer 3 links, not by a vPC (old advice: check the current NX-OS guide for Layer 3 over vPC).
- **vPC fabric peering** (VXLAN EVPN design guide): the peer link becomes a logical connection through the fabric; an orphan host is advertised with the primary address and router MAC of its own switch. Search extracts only: not on border gateways; platform lists differ between pages, so no question on the platform.
- **Fabric interconnect Ethernet modes** (white paper c11-701962): end-host mode is the default, without spanning tree; dynamic pinning is recommended; a mode change needs a reboot; no vPC on the fabric interconnects themselves; fabric failover exists only in end-host mode, switch mode needs teaming in the operating system. The paper prefers switch mode with an HSRP or VRRP router pair directly attached.
- **Fibre Channel modes** (UCS Manager 6.0 storage guide): end-host mode (NPV) is the default; storage ports can't work in it; zoning by the fabric interconnect needs switch mode. X-Series Direct guide: an appliance port "requires FI to be in Ethernet-End-Host-Mode". **Neither page states a mode for FCoE storage ports**: the first lists them with the FC storage ports in the zoning steps. Confirm before a question on them.
- **Fabric failover when all uplinks are lost**: the Intersight help says "Link Down" (the default of *Action on Uplink Fail*) triggers failover, "Warning" doesn't. A search summary said the opposite: follow the help. No failover for vHBAs; not supported with RoCEv2 vNICs (search extract).
- **Templates**: in Intersight, a change in a template reaches the derived profiles, which then show *Not Deployed Changes*: they must still be deployed. A profile can be detached and attached again. Don't equate this with a UCS Manager updating template without that nuance.
- **UCS Central** (2.0 getting started guide): policy resolution is set per domain, local (UCS Manager) or global (UCS Central). It gives "infrastructure and catalog firmware" as local by default, the rest as global. An older operations guide says everything is local until promoted (search extract). **No question on the default.** After unregistration, global service profiles and policies become local.
- **iSCSI** (FlashStack X-Series design guide): one VLAN and one vNIC per fabric, MTU 9000, few hops, no routing for the iSCSI LAN; storage may need priority over vMotion. **I found no Cisco sentence that forbids a port channel in place of multipathing**, so the profile states only the positive rule. A server can't bundle links to both fabric interconnects, since they aren't vPC peers.
- **SAN design** (2017 paper): core-edge recommended, two parallel fabrics, ISLs in a port channel spread over line cards. **It gives no oversubscription ratio**, contrary to what R-cisco-27 §3.6 suggests for 3.3.c. "Fan-in" and "fan-out" have opposite definitions in two Cisco documents (search extracts): write "8 hosts per storage port".
- **MDS QoS**: zone priority high, medium or low, default low; with virtual links, slow traffic goes to its own link (search extracts of the 9.x guides).
- **Multi-Site** (c11-739942): separate flood domains, ingress replication between sites, rate limiting of BUM traffic. The external Layer 3 interface for VRF lite can't be shared with the inter-site one.
- **Service graph PBR** (c11-739971): both directions must reach the same node; a load balancer that keeps the source address needs PBR for the return traffic; Layer 1/2 devices need two arms.
- **AI networking blueprint**: ECN reacts first, PFC is the fail-safe; the receiver sends the CNP.
- **BFD and graceful restart** (RFC 5882 §4.3): if BFD doesn't share fate with the control plane, a BFD failure should abort the restart; if it does, the session may time out before the restart is signalled.
- **RPO, RTO, cold, warm, hot and mirrored sites**: NIST SP 800-34 Rev. 1. RPO is measured backwards from the outage (data lost), RTO forwards (time to recover).
- **NVMe/TCP**: NVM Express says it uses existing Ethernet networks and traditional adapters. The Cisco paper on NVMe over Fabrics (2020) says RoCE needs a design without packet drops; it does not discuss SCSI and NVMe sharing one Fibre Channel fabric, so find a source before a question on that. Don't teach its latency figure.

## Doubts

- Question count, passing score and formats are not published.
- Not reread today, taken from R-cisco-27: exam facts, name changes, end-of-sale dates, OSPF restart behaviour on NX-OS.
- Split brain and the effect of distance on synchronous replication are in the profile as general knowledge, without a source opened today: the writers of 112 must find one.
- Long pages were read in part: Multi-Site, PBR and VXLAN EVPN guides beyond 100,000 characters were not read.

## Access

- Each `www.cisco.com` page was fetched alone in its message, except the NVMe over Fabrics paper: **one slip**, that WebFetch went out with a shell command (an RFC download). No `curl` on that site.
- Two Cisco PDFs (vPC, SAN design) came back unreadable; WebFetch had stored a copy outside the repository, and I extracted the text from that copy.
- The Intersight Help Center was read with Playwright (it needs JavaScript). No page refused access and none addressed an instruction to an AI. No git command, no sub-agent, nothing downloaded into the repository.
