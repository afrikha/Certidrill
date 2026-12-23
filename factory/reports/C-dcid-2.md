# C-dcid-2: course chapters 14, 15, 16, 17 (dcid, English only)

Date: 2026-12-23. Files: `content/dcid/course/chapters/14-vpc-lacp.en.md`, `15-layer2-redundancy-convergence.en.md`, `16-endpoint-ip-mobility.en.md`, `17-layer3-redundancy-convergence.en.md`. Nothing else edited (course.yaml `references` left empty: see the list below).

Words (`wc -w`): 14 = 2,159; 15 = 2,010; 16 = 2,034; 17 = 2,020. `npx tsx factory/check-cert.ts dcid 14-vpc-lacp 15-layer2-redundancy-convergence 16-endpoint-ip-mobility 17-layer3-redundancy-convergence`: 0 problem.

Objectives: 1.3.5 (14, all sections), 1.3.2 and 1.3.3 (15), 1.3.1 and 1.4.1 (16), 1.4.2 and 1.4.3 (17).

## Sources

`G/` = `https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/`; `W/` = `https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/`. WebFetch returns extracts: check the wording before quoting.

| Chapter | Page | Facts |
|---|---|---|
| 14, 15 | vPC best practices guide, https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf (2021, Nexus 7000; text extracted by A-dcid, reread, not refetched) | order of preference for single-attached devices, peer link down, dual-active, orphan-port suspend, HSRP tracking and timers, DCI with two sites at most, domain IDs, peer-switch (3 s, then sub-second), MST advice |
| 14 | `G/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_vpcs_9x.html` | two peers, one domain, auto-recovery off by default and 240 s, Layer 3 over vPC unicast only, separate Layer 3 links preferred, object tracking |
| 14, 15, 17 | same folder, `m_configuring_port_channels_93x.html` | min-links, suspend-individual, resilient hashing (off by default) |
| 14 | `G/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vpc_fabric_peering_93x.html` | fabric peering: limits, DSCP 56, three VTEPs, no border gateway, auto-recovery since 10.6(1)F |
| 14, 15 | `W/cisco-vxlan-bgp-evpn-design-and-implementation-guide.html` | orphan hosts advertised with their own address, underlay ECMP |
| 15 | VXLAN guide folder, `configuring-esi-tx.html` | EVPN multihoming: 2 to 4 leaves, active/active only, since 10.6(1)F, not on a border gateway, one mode per VTEP |
| 15 | `G/layer-2-switching/cisco-nexus-9000-series-nx-os-layer-2-switching-configuration-guide-106x/m-configuring-rapid-pvst.html` | less than 1 s against 50 s, handshake on point-to-point links, flushing |
| 15, 16 | https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html | separate flood domains, rate limiting, host routes by default, HSRP and anycast gateway can't coexist |
| 16 | VXLAN guide folder, `m_configuring_vxlan_bgp_evpn.html` | duplicate detection, anycast gateway limits |
| 16 | `W/cisco-vxlan-multi-site-and-service-node-integration.html` | host routes for stretched subnets only, local hosts only; independent firewalls |
| 16 | https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html | stretching with or without flooding, home site, host routes |
| 16 | RFC 7432 §15, RFC 9135 §7 | sequence number, silent host |
| 17 | `G/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html`, `configuring-bgp.html` | NSR and graceful restart, 60 s, 8 and 16 paths, timers, PIC, stale-path 5 min |
| 17 | interfaces guide folder, `b-cisco-nexus-9000-nx-os-interfaces-configuration-guide-93x_chapter_01111.html` | BFD: 50 ms x 3 (values also in a search extract), module CPU, stateless restart, LACP on Layer 3 port channels |
| 17 | `G/high-availability/cisco-nexus-9000-series-nx-os-high-availability-and-redundancy-guide-106x/m-network-level-ha.html`, `m-system-level-ha.html`; `W/nx-os_high_availability.html` | restart triggers, dual supervisors on modular chassis, ISSU, maintenance mode |
| 17 | RFC 3623, 4724, 5880, 5882, 2992 | helpers, stale routes, detection time, BFD with graceful restart, flow disruption |

All these hosts are accepted by `lib/vendors.ts`.

## Doubts (no question may depend on them)

- **Supervisor failure and OSPF restart.** The OSPFv2 chapter puts active supervisor removal and reload under *graceful* restart; the high availability guide puts them under *stateful* restart. Both agree on: first process failure = stateful, second within 4 minutes = graceful, `restart ospf` = graceful, `system switchover` = stateful. Chapter 17 uses only the agreed cases.
- **BFD during a supervisor switchover on NX-OS.** The guide says "BFD supports stateless restarts" and that sessions run on the module CPU. It doesn't say whether the neighbor sees the session fail. Chapter 17 says to test it.
- **vPC fabric peering, virtual peer link down.** The guide doesn't describe the behavior. Chapter 14 doesn't either.
- **Fabric peering platforms.** Lists differ between pages. Ask nothing on the model (chapter 14 only says "supported Nexus 9300 models; not Nexus 9500").
- **`delay restore` default.** The 2021 guide gives 30 s; an extract of the 10.6 vPC chapter gave 240 s, which looks like the auto-recovery value. No figure in the course.
- **Role after a dual-active state.** The 2021 guide contradicts itself on which peer keeps the operational primary role when the peer link returns. Not taught.
- **LACP members.** The 10.6 port-channel chapter says 16 in one place and 32 in another. No figure in the course.
- **Peer-switch "3 seconds".** Nexus 7000 figure of 2021: an order of magnitude, not a value to ask.
- **BGP graceful restart on NX-OS.** Enabled by default, and 120 s of restart time: seen only in a search extract (the time from a 6.x guide). Not in the course.
- **SPF timers.** Two rows with the same label in the OSPFv2 table. Not taught.

## Choices

- EVPN multihoming (NX-OS 10.6(1)F) is later than the exam topics: described in 15 as an option, not in the worked examples.
- OTV, named by the 2021 vPC guide for more than two sites, isn't mentioned: chapter 110 owns the interconnection.
- The peer-link size (chapter 14), latency (16) and spine (17) examples are my calculations; every figure is in the exhibit.
- That a device in active/standby mode doesn't switch when its orphan port stays up is reasoning from the guide, which says the port isn't shut and becomes isolated.

## Access

- **Rule slips, four times**: a `www.cisco.com` WebFetch went out in the same message as another call. Three were beside a WebSearch (the end of the EVPN design guide, the VXLAN BGP EVPN chapter, and a BGP address that answered 404) and one beside a local `grep` (ACI Multi-Site paper, second part). Noticed after the fourth; every later fetch was alone. No effect on the facts.
- Two guessed addresses answered 404 (advanced BGP, BFD); the right pages were found by search. No refusal, no `curl` on `www.cisco.com`, RFCs by `curl`.
- Long pages were read in part (Multi-Site and service nodes beyond 200,000 characters, ACI Multi-Site beyond 200,000, BGP beyond 200,000).
- No page addressed an instruction to an AI. No git command, no sub-agent.
