# QZ-encor-34-ospf — report

`content/encor/quizzes/34-ospf.yaml`: 10 questions on 3.2.2. Types: single at positions 1, 2, 4, 5 and 10; multi at 3, 7 and 9; dragdrop at 6; ordering at 8. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts encor 34-ospf` reports 0 problems and 0 warnings.

## Pages fetched (2026-12-08)

- RFC 2328 (router roles in section 3.3; DR/BDR in 7.3, 7.4 and 9.4: no preemption, BDR takes over, priority 0 ineligible; summary-LSAs in 12.4.3: flooded in one area, originated by ABRs from the routing table, intra-area routes only into the backbone, ranges with the largest component cost, networks outside every range advertised one by one, type 4 for ASBRs; inter-area cost in 16.2; type 2 external metrics in 2.3).
- RFC 5340 (32-bit IDs, router and network LSAs without prefixes, link-local flooding scope, link-LSA and intra-area-prefix-LSA functions, inter-area-router-LSA).
- OSPF command reference, A through ip ospf demand-circuit (`area filter-list` in/out, type 3 only, implicit deny, summary sent if at least one component is permitted; `area range` advertise/not-advertise/cost, ABR only).
- OSPF command reference, ip ospf fast-reroute per-prefix through R (`ip ospf network` syntax, `ip ospf priority`: 0 = never DR or BDR, default 1; `network area`: wildcard matching, one area per interface, first matching statement wins).
- Tech notes 9237-9 (OSPF FAQ: loopbacks advertised as /32; with `ip ospf network point-to-point` the configured subnet is advertised) and 13699-29 (hello parameters that must match, including the area number).
- Also fetched, not cited: Catalyst 9300 17.12 Configuring OSPF, IOS XE 17.x OSPFv3 Address Families, IOS XE 16 OSPFv3 (ASR 1000), tech note 13687-15.

## How the quiz differs from the 28 mock-exam questions on 3.2.2 (encor-3d-ospf*)

- Q7 uses the same command as `encor-3d-ospf-filter-into-area1` (`area 1 filter-list prefix ... in` on the ABR of area 1), but asks about the results: an area 0 prefix filtered, the type 5 external route not affected, the ABR's own table unchanged. The mock question chooses the command for an area 2 prefix.
- Q10 is next to `encor-3d-ospf-range-filter-combined` (range plus filter-list): Q10 tests that a summary still covering the lab breaks the requirement, and that a network outside every range is advertised on its own.
- Q6 (OSPFv3 LSA matching) and `encor-3d-ospfv3-multi-lsa` both touch OSPFv3 LSAs. Q6 leaves out the two facts the mock question tests (no prefixes in router/network LSAs, inter-area-prefix replaces type 3).
- The other questions test decisions no mock question tests: ABR plus ASBR roles; the loopback /32 and the point-to-point fix; inter-area and E2 metric arithmetic; summary stability when one component fails; a `network` statement that puts the ABR's link in the wrong area; ABR regeneration of type 3 LSAs (ordering); BDR takeover, new BDR election and no preemption.

## Doubts and unverified points

- Not used, as instructed: the OSPFv3 interface command (`ospfv3 1 ipv6 area 1` in the chapter vs `ospfv3 1 area 1 ipv4` in the 17.x Address Families guide, still not settled: that guide shows only `ospfv3 1 area 1 ipv4` and `ipv6 ospf 1 area 0`) and the default E2 type for redistributed routes. Q3 and Q7 state that the route is external type 2 and give the metric, so no default is relied on.
- Q3: the `O E2 ... [110/20]` display of the E2 metric comes from RFC 2328 (type 2 cost is the ASBR's metric) and the chapter. No fetched Cisco page shows it.
- Q4: RFC 2328 says a range costs the largest cost of its components. With RFC 1583 compatibility, Cisco may use another rule. The stem gives all components the same cost, so the answer does not depend on it.
- Router ID on an IPv6-only OSPFv3 router: no fetched Cisco page says what IOS XE does when no router ID can be chosen, so I left it out (the chapter says it must be configured).
- The Catalyst 9300 17.12 OSPF page gives a 100 Mbps reference bandwidth in its procedure and defaults table, but its "Default Metrics" bullet says 10. No quiz question depends on it.

## Chapter 34-ospf: points for FIX-course

- No new error found beyond the two items already listed in factory/cisco3-pipeline.md (OSPFv3 interface command form, default E2 type).
- The chapter says `ip ospf 1 area N` and `network ... area N` are equivalent. The command reference (as fetched) does not say which one wins when both match an interface, so the chapter should not suggest mixing them on one interface.
