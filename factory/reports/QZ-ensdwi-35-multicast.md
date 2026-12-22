# QZ-ensdwi-35-multicast — report

`content/ensdwi/quizzes/35-multicast.yaml`: 10 questions on 3.6.1, all `draft`, English only. `check-quiz`: 0 problem(s), 0 warning(s).

- Types: 5 single (q1–q4, q7), 3 multi (q5, q6, q10), 1 dragdrop (q8), 1 ordering (q9). Difficulty 1, 1, 2, 2, 2, then 3.

## Sources (2026-12-22)

- Routing Configuration Guide, Release 26.x and Later: multicast overlay (overview, configure, traffic flow, feature history, verify on hub-and-spoke), PIM BSR (process, configure), MSDP (support, configure with CLI template, verify).
- Qualified Command Reference, Troubleshooting Commands: `multicast-auto-discover`, `multicast-routes`, `active-sources`, `remote-nodes`.
- Tech note 223043 (Auto-RP).
- WebFetch only returns summaries of these pages. The same pages were also downloaded with curl to read the exact wording and layouts. The command reference and the MSDP configure and verify pages were read with curl only.

## Doubts

- q6, q7 exhibits: layout of the command reference (17.2.1), with our own addresses and without the code legend. Tech note 223043 shows a newer `multicast-auto-discover` layout with a TENANT column; the content used is the same in both.
- q6: "peer 0.0.0.0 = locally originated" and "no entry → check PIM" are deduced from the code legend and from "PIM-enabled routers originate autodiscover routes". Cisco calls the output fields self-explanatory and does not describe them.
- q7: the page does not define the DESTINATION column. The answer only says that Edge2 receives the join, not that it connects the RP.
- q5: that a replicator is needed per VPN is deduced from the per-VRF command and from "in the same VPN as the replicator".
- q9: the order follows from the role of each Auto-RP component; no Cisco page lists these five steps. The stem fixes the only free position (the host starts after the mapping is learned).

## Chapter 35: points to check (FIX-ensdwi-course)

- Missing: "Cisco Auto-RP mode must be disabled with spt-only mode" (BSR page and tech note 223043). The chapter only says that Auto-RP and BSR cannot coexist. No question depends on it.
- SPT-only mode: the BSR page requires it only for streams that cross sites; a "Before you begin" line of the configure page says all sites. The chapter wording is compatible with both.
- MSDP: the interworking with OMP needs `spt-only` and `msdp-interworking` under `sdwan multicast address-family ipv4 vrf <n>`, by CLI template only. In a dual-homed site, an SA filter between the two WAN Edge routers is required. The chapter has none of this.
- "MSDP and Anycast RP between SD-WAN routers are not supported" is too broad: the MSDP page describes MSDP peering between the two WAN Edge routers of a dual-homed site, one mesh group per site, with peers in the same site. The overview page still lists "MSDP/Anycast-RP on Cisco Catalyst SD-WAN routers" as unsupported. Contradictory sources: no answer depends on it.
- Hub-and-spoke: the spoke needs `spoke` under the multicast address family, and the page lists ASM with static RP or Auto-RP. The chapter does not mention either.
- `show platform software sdwan multicast active-sources vrf 1` (17.15.1a) checks on a spoke that the next hop is the replicator; it could be added.

## Mock-exam questions to check

- `ensdwi-3c-mcast-unicast-route`: the stem says that the replication list of DC-Edge1 contains only Edge1. In tech note 223043, the replication list contains both branch routers; what is missing for the second one is the forwarding chain (indirect OCE), because no unicast route from it is installed. The answer stays right, but the stem and explanation should say "forwarding chain" instead of "replication list".
- `ensdwi-3c-multi-mcast-supported`, option c ("MSDP peering between two SD-WAN routers of the overlay"), and the MSDP explanations of `ensdwi-3c-mcast-msdp-external` and `ensdwi-3c-multi-mcast-config-roles`: same contradiction as above for a dual-homed site. "At two different sites" would make the option safe.
