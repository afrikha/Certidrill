# QZ-enarsi-11-administrative-distance-redistribution — report

File: `content/enarsi/quizzes/11-administrative-distance-redistribution.yaml`, 10 questions (`enarsi-qz-11-01` to `-10`), English only. `npx tsx factory/check-quiz.ts enarsi 11-administrative-distance-redistribution`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.1.1 | 1 | single | OSPF E2 (110) vs RIP (120): every OSPF route type has 110 by default |
| 2 | 1.4.1 | 1 | single | `show ip eigrp topology <prefix>` gives the originating router and external protocol |
| 3 | 1.4.1 | 2 | single | The `metric` on `redistribute` supersedes `default-metric`; other sources fall back to `default-metric` |
| 4 | 1.4.1 | 2 | single | `default-information originate always` when the ASBR has no default route |
| 5 | 1.1.1 | 2 | single | The EIGRP summary to Null0 (distance 5) replaces an OSPF route for the same prefix, which black-holes traffic |
| 6 | 1.4.1 | 3 | multi (3 of 6) | IPv4 `redistribute eigrp` takes internal and external EIGRP routes plus connected networks covered by EIGRP `network`, but not unrelated connected or static routes |
| 7 | 1.4.1 | 3 | single | A prefix installed from EIGRP (90) is not taken by `redistribute rip`; the fix must not change R1's forwarding |
| 8 | 1.1.1 | 3 | dragdrop | Installed source after `distance eigrp 90 160`, `distance ospf external 180` and a floating static route with distance 175 |
| 9 | 1.4.1 | 3 | ordering | Tag lifecycle in two-point redistribution; tags stop feedback, not the selection of OSPF (110) over EIGRP external (170) |
| 10 | 1.1.1 | 3 | multi (3 of 6) | Fixes on one boundary router for a suboptimal path: thresholds around 170 and 110, internal vs external and intra-area vs external distances, inbound OSPF distribute-list on a tag |

## How it differs from the mock exam (44 questions on 1.1.1 and 1.4.1 read)

- Q7 uses the same rule as `enarsi-1b-redist-static-chain`: redistribution takes only routes installed by the named source. Here the route is missing because of administrative distance, though (EIGRP internal beats RIP), not because of a static route, and the deciding constraint is "no change to R1's forwarding".
- Q10 and `enarsi-1b-redist-rip-two-points-ad` / `enarsi-1b-redist-two-ospf-processes` all involve `distance ospf external`. Q10 differs because it uses an EIGRP external competitor (threshold 170), also offers the EIGRP-side and distribute-list fixes, and has three correct answers.
- No other decision with the same answer was reused. The checker's similarity test passes.

## Facts and sources (all fetched on 2026-12-15)

- Default AD table (EIGRP summary 5, external EIGRP 170, iBGP 200, AD local): "Understand Administrative Distance" (15986).
- `distance ospf { external | inter-area | intra-area }`, 1–255, all three default to 110; `default-information originate [always] ...`, with `always` advertising the default route regardless of whether the router has one: OSPF command reference A through ip ospf demand-circuit. The FIX note about the unconfirmed `distance ospf inter-area` syntax does not matter here: only `distance ospf external` and `distance ospf intra-area` (Q10 distractor) are shown, each confirmed with the syntax line.
- "The metric value specified in the redistribute command supersedes the metric value…" (of `default-metric`): IOS XE 17 IP Routing configuration guide, protocol-independent features.
- `distance eigrp internal external` (90/170): EIGRP command reference A through H. EIGRP summary routes have distance 5: EIGRP command reference I through R (`ip summary-address eigrp`) and A through H (`auto-summary`). The summary route to Null0: "Understand and Use EIGRP" (16406).
- External data in `show ip eigrp topology <prefix>` (Originating router, External protocol, Administrator tag): EIGRP command reference S through V, and 16406.
- Route must be in the routing table to be redistributed; connected network of an EIGRP interface advertised into OSPF without `redistribute connected` (Router B example); tags with route maps against feedback: "Configure Routing Protocol Redistribution" (8606).
- OSPF `distribute-list route-map … in` filters only the routing table and leaves the database alone; `match tag` example: protocol-independent command reference A through R (IOS XE 17).
- External Route Tag field of AS-external-LSAs: RFC 2328 (A.4.5).

## Doubts and notes for FIX

- The EIGRP I through R reference gives two defaults for `ip summary-address eigrp`. Its Command Default says both "an administrative distance of 5 is applied to EIGRP summary routes" and "the default administrative distance metric for EIGRP is 90". It also says the admin-distance argument was removed in IOS XE 3.2S (use `summary-metric`). Q5 relies only on the summary distance of 5, which the AD tech note and the `auto-summary` entry also state. Q5 does not use the admin-distance argument.
- The OSPF command reference says a default route from `default-information originate` without a metric gets metric 10. Common outputs show 1. Q4 does not depend on this value.
- The 8606 page says that without `subnets` OSPF redistributes only major networks that are not subnetted. Chapter 11 says that on IOS XE, subnets are redistributed whether or not the `subnets` keyword is typed. I found no Cisco page that confirms the chapter's IOS XE statement. Every quiz configuration types `subnets`, so no answer depends on it. FIX-course should verify it or soften it.
- No Cisco command-reference page states the IPv4 "connected networks come along" rule in so many words. Q6 rests on the 8606 Router B example ("Although Router B does not redistribute connected networks, it does advertise the network 10.10.1.0/24, which is part of the EIGRP process redistributed into OSPF").
- No command output is shown as an exhibit except configurations. The `show ip route` facts of Q10 are given in prose.
