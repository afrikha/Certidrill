# C-ensdwi-3 — course ENSDWI, chapters 32, 33, 34, 35 (EN only)

Checker: `course problems (your chapters): 0`; `content:validate --course` 0 problem(s) for the four chapters. All chapters draft; course.yaml untouched. No question written.

| Chapter | Objectives | Words (with code / prose without code) |
| --- | --- | --- |
| 32-data-plane-tloc-extension | 3.2.1, 3.2.2, 3.2.3 | 2,373 / 2,223 |
| 33-omp-tlocs | 3.3.1, 3.4.1 | 2,372 / 2,111 |
| 34-templates-service-routing | 3.5.1, 3.5.2, 3.5.3, 3.5.4 | 2,092 / 1,782 |
| 35-multicast | 3.6.1 | 1,773 / 1,506 |

Chapter 32 prose is at the upper bound (tables count as prose).

## Sources fetched (all www.cisco.com)

- Network Configuration Guide, Releases 26.x and Later: TLOC, color, encapsulation, system IP; TLOC extension (overview, IPv6, CLI configuration, verification, feature history); dynamic on-demand tunnels (overview, mechanism, prerequisites, restrictions, configuration, monitoring, OMP routes); transport gateways.
- Routing Configuration Guide, Releases 26.x and Later: OMP (advertisements, redistribution, graceful restart, configure, best path); route leaking (overview, restrictions, configure); BGP (overview, configure, verify, AS path); OSPF; EIGRP (overview, configure, verify); multicast overlay (overview, configure, feature history, hub-and-spoke flow); PIM BSR (process, configure).
- Interfaces Configuration Guide, Releases 26.x and Later: VRRP interface tracking (info, restrictions, configure, verify, use cases, feature history); VPN Ethernet interface.
- Qualified CLI Command Reference (IOS XE SD-WAN): tunnel-interface, VRRP, OMP, BGP, EIGRP, OSPF, troubleshooting (show) chapters.
- Cisco Catalyst SD-WAN Design Guide (CVD).
- Tech notes: Configure Layer 3 TLOC Extension; Configure IPsec and GRE in the Same Tunnel Interface on XE SD-WAN; Configure SD-WAN Edge Router for Inline Deployment; Troubleshoot AutoRP in Cisco SD-WAN.

Exhibits copied from Cisco layouts: `show sdwan bfd sessions` (tech note), `show sdwan omp routes` detail (26.x BGP verify page), `show sdwan omp tlocs` (command reference, rows trimmed), `show vrrp` (26.x VRRP verify page), `show eigrp address-family ipv4 vrf 1 topology` (26.x EIGRP verify page), `show sdwan omp multicast-auto-discover` and `show sdwan omp multicast-routes` (command reference), `show platform software sdwan multicast remote-nodes vrf 1` (26.x BSR page). Only the prompt was changed to `Edge1#`/`Edge_A#`.

## Deviations and decisions

- Prompts: Cisco pages often print `Device(config)#` for every line; I used the prompts the command reference shows elsewhere (`config-sdwan`, `config-interface-GigabitEthernet3`, `config-tunnel-interface`, `config-omp`, `config-ipv4`, `config-vrf-N`, `config-system`, `config-if-vrrp`, `config-track`, `config-router-af-topology`, `config-vrf-af`). The multicast replicator is shown as the one-line form `sdwan multicast address-family ipv4 vrf 1 replicator threshold 7500` that the 26.x page gives, because the page shows no submode prompts.
- No IOS XE CLI keyword was found for TLOC preference (only the IPSEC/GRE Preference template fields); the chapter describes the fields and gives no CLI keyword.
- No CLI was found for OMP-into-OSPF redistribution on the SD-WAN pages; chapter 34 describes the template field only. `capability vrf-lite` is named because the Design Guide names it.
- "Underlay-overlay connectivity" (3.2.3) has no single Cisco page; taught as VPN 0 routing, tunnel allow-service, loopback bind/unbind, private/public colors and NAT, route leaking global/service VRF, transport gateway and `overlay-as` (Design Guide plus 26.x pages).

## Doubts (Cisco pages disagree or are unclear)

- VRRP timer default: Design Guide says advertisements every second; the 26.x template page says "Default: 100 msecs" with a millisecond range 100–40950. Chapter gives the range and the three-missed rule, no default.
- VRRP tie-break on equal priority: template page says higher IP, Design Guide says lower LAN IP. Left out.
- OMP hold time default differs by release (60, 300, 5400 s); chapter says 300 s in current releases and flags the history.
- BGP local-route distance: 200 in the template page, 20 in the configuration-group page. Chapter gives only external 20 / internal 200.
- TLOC extension and LTE: the 26.x CLI example extends an "LTE WAN connection", while the Design Guide says an LTE WAN interface cannot be extended (only Ethernet to an LTE modem). Chapter uses an internet circuit and avoids the point.
- MSDP: the multicast restrictions list "MSDP/Anycast-RP on SD-WAN routers" as unsupported, while MSDP toward non-SD-WAN domains is supported from 17.11.1a; chapter states the latter and "no MSDP or Anycast RP between SD-WAN routers".
- Replicator threshold default and exact meaning not documented on the fetched pages; no default given.
- The `advertise aggregate` example on the 26.x page appears once as `advertise aggregate prefix 10.0.0.0/8`; the chapter uses the other documented form `advertise aggregate 10.0.0.0/8 aggregate-only`.
