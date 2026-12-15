# Report C-dccor-2 (COURSE, DCCOR 350-601 v1.2, English only)

## Files written

| Chapter | Objectives | Words (whole file) |
| --- | --- | --- |
| content/dccor/course/chapters/14-vxlan-evpn.en.md | 1.3.1 | 2199 |
| content/dccor/course/chapters/15-packet-flow.en.md | 1.5.1 | 2098 |
| content/dccor/course/chapters/16-aci-fabric-access-policies.en.md | 1.4.1, 1.4.2 | 1998 |
| content/dccor/course/chapters/17-aci-vmm-cloud-models.en.md | 1.4.3, 1.6.1 | 1789 |

No `.fr.md` files, and course.yaml was not touched. Everything stays draft.

## Checks

- `npx tsx factory/check-cert.ts dccor 14-vxlan-evpn 15-packet-flow 16-aci-fabric-access-policies 17-aci-vmm-cloud-models`: referential OK; course problems in these chapters: 0. There are 50 problems across the whole certification, all from missing chapters or objectives belonging to other tasks.
- `npm run content:validate -- --cert dccor --course`: no line concerns these four chapters.

## Sources (fetched)

- Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.6(x): BGP EVPN, underlay, VXLAN, vPC multihoming and hybrid IRB chapters.
- NX-OS 10.6(x) guides:
  - interfaces (vPC);
  - multicast routing (overview, PIM, IGMP snooping);
  - Layer 2 switching.
- Cisco APIC 6.2(x) guides:
  - Getting Started (cluster bringup, switch discovery, fabric initialization);
  - ACI Fundamentals;
  - Layer 2 Networking Configuration (domains, AAEP, access interfaces, vPC, bridge domains, EPG static ports);
  - Virtualization Guide (VMM networking, VMware VDS, microsegmentation).
- APIC 6.1(x) Basic Configuration Guide: First Time Setup wizard, BGP route reflector policy. The 6.2 pages were rendered by script and came back empty.
- Cisco white paper "ACI Fabric Endpoint Learning": timers, spine proxy, ARP gleaning, silent hosts.
- RFC 7432, 8365, 9135 and 9136.
- NIST SP 800-145 (nvlpubs.nist.gov PDF).

## Doubts and choices

1. **Feature name.** The 10.6 "Enable VXLAN" procedure lists `feature vn-segment`, but its samples and the disable procedure use `feature vn-segment-vlan-based`. Chapter 14 uses `feature vn-segment-vlan-based`.
2. **`evpn` / `vni X l2` block.** The 10.6 guide presents it as optional (needed only to override RD or RT). Older releases required it. Chapter 14 says "in the 10.6(x) guide".
3. **Exhibits.** They follow layouts seen on fetched pages (`show nve peers`, `show nve vni`, `show l2route evpn mac all`, `show discoveryissues`), with fictional values: router MACs, ifindex, TEP addresses. The `show discoveryissues` exhibit uses a spine, because both documented examples are spines. No ingress replication (`UnicastBGP`) layout of `show nve vni` was seen, so the exhibit uses a multicast group.
4. **Node-ID numbering.** The APIC guides contradict each other on the advice: the registration page says spines in the 100s and leaves in the 200s, while elsewhere it is the reverse. Only the documented rule is taught: IDs above 100, which never change. The examples use spine101 and leaf201.
5. **Menu path.** It appears as both "Fabric > External Access Policies" (older page) and "Fabric > Access Policies". The chapters use "Access Policies".
6. **Defaults not stated.** No default is stated for the BD L2 Unknown Unicast or ARP Flooding settings in the GUI, nor for the VMM association resolution and deployment immediacy. None was verified on a 6.2 page.
7. **vPC loop prevention.** The classic rule (traffic from the peer link is not sent out a vPC member port) was not found in the 10.6 interfaces guide. It is not stated as a rule. Chapter 15 cites only the documented VXLAN variant: native packets from the peer link are not sent to the uplink.
8. **Silent hosts in hardware proxy.** Following the endpoint learning white paper, the trap is worded narrowly: switched frames to an unlearned MAC are dropped on the spine. ARP and routed traffic still find silent hosts through flooding or gleaning.
9. **Ambiguous note.** A note "minimum subnet mask of /19 is recommended" on an APIC setup page is unclear about what it applies to (TEP pool?). It was not used.
10. **Chapter 17 scope.** Contracts are not taught there; they are left to chapter 52. uSeg EPGs are mentioned only as attribute-based classification.
