# Q-enarsi-1b — questions ENARSI, domain `layer3`, objectives 1.4.1, 1.5.1, 1.6.1

66 files `content/enarsi/questions/layer3/enarsi-1b-*.yaml`, all `draft`, English only. Validator: `66 files, 0 problem(s). Types: dragdrop=5 ordering=2 single=48 multi=11`.

- Per objective: 1.4.1 (redistribution) = 22, 1.5.1 (summarization) = 22, 1.6.1 (PBR) = 22.
- Types: single 48, multi 11 (8 "Choose two." with 5 options, 3 "Choose three." with 6 options), dragdrop 5, ordering 2. Matches the task mix.
- Difficulty: 17 easy, 33 medium, 16 hard (26 / 50 / 24 %).
- Single answers spread: a 13, b 10, c 13, d 12.
- Exhibits: 22 of 66 (configs, `show ip route`, `show ip eigrp topology`, `show route-map`, `debug ip policy`). Output layouts copied from fetched pages (8606, 16406, 47121, OSPF CR `discard-route`, PBR recursive next hop page), with interface names modernized (GigabitEthernet instead of Serial/Ethernet).

## Sources fetched

Configure Routing Protocol Redistribution (8606); Understand and Use the Enhanced Interior Gateway Routing Protocol (16406); Review OSPF Frequently Asked Questions (9237); Examine Border Gateway Protocol Case Studies (26634); Configure Policy-based Routing with Next-Hop Commands (47121); IP Routing Configuration Guide IOS XE 17.x modules: Protocol-Independent Features, EIGRP, Configuring OSPF, Configuring a Basic BGP Network, IPv6 Routing: EIGRP Support, OSPFv3 Address Families, Policy-Based Routing, PBR Default Next-Hop Routes, PBR Recursive Next Hop, PBR Support for Multiple Tracking Options, IPv6 Policy-Based Routing, Multi-VRF Selection Using PBR; Command references: Protocol-Independent A–R and S–T, EIGRP A–H, I–R, S–V, OSPF A–ip ospf demand-circuit and show ip ospf–T, IPv6 n–re; Catalyst 9300 17.12 Configuring OSPF and 17.13 Protocol-Independent Features.

## Not verified word for word on a fetched page (stable knowledge, review)

- `enarsi-1b-sum-bgp-as-set`: that routers of AS 100/200 reject the aggregate because they see their own AS in the AS_SET is standard BGP loop prevention; the fetched page only says that without `as-set` the aggregate "may create loops".
- `enarsi-1b-pbr-default-interface-null`, distractor c: `set interface null 0` discarding all matched traffic (deduced from the documented evaluation order, policy first).
- `enarsi-1b-redist-e1-over-e2`: the intra > inter > E1 > E2 order comes from the OSPF FAQ and RFC 2328; "cannot be changed" is stated in the FAQ.
- `show ip eigrp topology` exhibit (`enarsi-1b-redist-eigrp-to-eigrp-metric`) uses the older `IP-EIGRP topology entry` layout of the 16406 page, the only layout fetched; metrics are computed for 10 Mbit/s and 1020 µs (classic metric).

## Deviations and doubts

- EIGRP auto-summary default: the IOS XE 17 EIGRP guide and the `summary-address` CR still say "By default, EIGRP summarizes subnet routes to the network level", while auto-summary is disabled by default since 15.0(1)M / IOS XE 2.5. No question relies on the default; the auto-summary question has `auto-summary` explicit in its exhibit.
- The EIGRP config guide's named-mode floating summary example reads `summary-address eigrp 100 0.0.0.0 0.0.0.0 250` under `af-interface` (classic syntax mixed in). The question uses the CR syntax `summary-address 0.0.0.0 0.0.0.0 250`.
- `ip summary-address eigrp`: the admin-distance argument was removed in IOS XE 3.2S (CR), so floating summaries are only tested in named mode.
- The IPv4 form of `area range ... not-advertise` is only shown in IPv6 syntax in the fetched CR; the not-advertise question is built on OSPFv3 (`router ospfv3` address family) to match the documentation exactly.
- The `redistribute` CR says the `match` default is `internal` without naming a destination protocol; only the OSPF-into-BGP question relies on it.
- `subnets` keyword: its deprecation for OSPF classful redistribution depends on release; no question depends on a missing `subnets` keyword.
- The PBR guide says set clauses are evaluated "in the order shown in the previous table", but that table is the precedence table (documentation bug). The ordering question uses the explicit sequence of the PBR Recursive Next Hop page and the CR.
- The OSPF FAQ and the config guide disagree on metric preservation between two OSPF processes; avoided.
- ENCOR already covers PBR basics (encor-3e-pbr-*); this batch stays on ENARSI-level troubleshooting (default next hop vs default route, recursive, verify-availability, deny entries, IPv6 next-hop rules, set vrf precedence).
