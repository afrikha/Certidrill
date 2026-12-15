# QZ-enarsi-13-pbr-vrf-lite-bfd — report

File: `content/enarsi/quizzes/13-pbr-vrf-lite-bfd.yaml`, 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), check-quiz: 0 problem(s), 0 warning(s).

| Pos | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.6.1 | 1 | single | Packet matching no route-map entry is routed normally |
| 2 | 1.8.1 | 1 | single | Multihop BFD control port 4784 (RFC 5883) |
| 3 | 1.7.1 | 2 | single | Static route without `vrf` goes to the global table: `ip route vrf BLUE ...` (no `global`) |
| 4 | 1.8.1 | 2 | single | `ip ospf bfd disable` after `bfd all-interfaces` |
| 5 | 1.7.1 | 2 | single | An OSPF process bound to RED cannot run in BLUE: `router ospf 102 vrf BLUE` |
| 6 | 1.8.1 | 3 | ordering | Failure sequence: packets stop, detection time, BFD notifies OSPF, adjacency torn down, reconvergence |
| 7 | 1.7.1 | 3 | multi (2 of 5) | `vrf forwarding` also removed the IPv6 address; IPv6 AF missing in the VRF |
| 8 | 1.6.1 | 3 | dragdrop | ACL deny inside a permit entry falls to the next entry; default next-hop vs explicit / default route |
| 9 | 1.6.1 | 3 | multi (2 of 5) | Catalyst 9300 PBR: no `verify-availability`, no PBR+NAT on one interface |
| 10 | 1.8.1 | 3 | multi (2 of 5) | ACL entry with `log` brings BFD down; self-generated BFD packets only in class-default |

All mock-exam questions of 1.6.1, 1.7.1 and 1.8.1 (66 files in `layer3/`) were read first; the quiz avoids their decisions as correct answers.

## Sources fetched (2026-12-15)

IOS XE 17.x PBR guide (m_iri-pbr), tech note 47121, Catalyst 9300 17.18 Protocol-Independent Features, IOS XE BFD guide (m_irb-bi-fwd-det-0, IOS XE 26), RFC 5883, RFC 7348 (VXLAN port of a distractor), IOS XE 17.x Multi-VRF Support, OSPF Support for Multi-VRF on CE Routers, MPLS VPN VRF CLI for IPv4 and IPv6 VPNs, IP Addressing Services command reference (ip route vrf), Catalyst 9500 17.18 VRF-lite.

## Doubts and contradictions

- **PBR on Catalyst 9300 vs routers (contradiction).** The Catalyst 9300 17.18 page says a logical OR is applied across the match commands of an entry, and describes "deny" as "the set action is skipped and processing moves to the next route-map sequence". The IOS XE 17.x router guide says an entry applies "if all of the match clauses are met" and that a deny entry stops evaluation ("no further route maps sharing the same map tag name will be examined"). No question depends on how several match clauses combine or on deny entries on a switch; question 8 uses a router and only an ACL deny inside a permit entry (router guide: "If the match criteria are not met, and the permit keyword is specified, the next route map with the same map tag is tested").
- **One OSPF process per VRF** (question 5): no fetched page says it in words; it rests on the `router ospf process-id vrf vrf-name` syntax (the process is tied to one VRF) and on the Multi-VRF guide's example, which uses one process per VRF ("router ospf 1 vrf v11", "router ospf 2 vrf v12"), as the chapter teaches.
- **Echo and ICMP redirects.** The BFD guide asks to disable ICMP redirects before using echo mode and names the command "no ip icmp redirects", which is not the usual interface command (`no ip redirects`). Left out of the quiz (a distractor that used it was replaced).
- **BFD slow-timer default.** The chapter says 1000 ms; the fetched BFD guide gives only the syntax (`bfd slow-timer milliseconds`) and an example of 12000. Not used.
- **Leaking from the global table back to a VRF** (chapter: "the return traffic also needs a route in the global table toward the VRF's subnets"): no fetched Cisco page shows the command (tech note 47807 now returns 404; the route-leaking tech note 226098 only covers `route-replicate`). Not used.
- **Catalyst 9300 local PBR.** The switch page says local PBR is disabled by default and covers switch-originated unicast traffic (NTP, DNS, MSDP, SYSLOG, TFTP); the router guide adds that TCP traffic between the device and a remote host cannot be controlled by a local policy. The chapter does not mention the TCP limit; a FIX pass could add it to ch13's `ip local policy` row.

No chapter statement used in the quiz was found to be wrong.
