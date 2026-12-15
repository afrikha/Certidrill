# QZ-enarsi-17-ospf-types-path-preference — report

File: `content/enarsi/quizzes/17-ospf-types-path-preference.yaml`. It has 10 questions (`enarsi-qz-17-01` to `-10`) and is English only. `npx tsx factory/check-quiz.ts enarsi 17-ospf-types-path-preference` reported 0 problem(s) and 0 warning(s) both before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.10.3 | 1 | single | Hub-and-spoke on a non-broadcast network: `ip ospf priority 0` on the spokes so that only the hub can become DR |
| 2 | 1.10.4 | 1 | single | An inter-area path (cost 50) beats an E1 path (12) and an E2 path (5): the type is compared before the cost |
| 3 | 1.10.3 | 2 | single | Router type of R3 once the virtual link is up: ABR and backbone router, because the virtual link belongs to area 0 |
| 4 | 1.10.4 | 2 | single | E1 total = external metric + cost to the ASBR: 40 + 5 = 45 beats 20 + 30 = 50 |
| 5 | 1.10.3 | 2 | single | A new router in a stub area without `area 1 stub` forms no adjacency (E-bit in the hello) |
| 6 | 1.10.3 | 3 | multi (2 of 5) | Non-broadcast against broadcast: the timers (30/120 against 10/40) prevent the adjacency. Fix by using the same type at both ends. Trap: point-to-point reaches FULL but no routes are installed |
| 7 | 1.10.3 | 3 | dragdrop | Network type chosen per link: broadcast, non-broadcast (full mesh, DR), point-to-multipoint (partial mesh with multicast), point-to-multipoint non-broadcast (no multicast). Point-to-point is left unused |
| 8 | 1.10.4 | 3 | ordering (5 of 7) | Ranking intra 150 > IA 40 > E1 30 > E2 20 (ASBR cost 12) > E2 20 (ASBR cost 45). Two paths are unusable: an unreachable ASBR, and a forwarding address known only through an external route |
| 9 | 1.10.3 | 3 | single | NSSA translator election (highest router ID: R5). `area 2 nssa translate type7 always` on R2 makes R2 the only translator |
| 10 | 1.10.3 | 3 | multi (3 of 6) | Repair for a disconnected area across a stub transit area: remove the stub setting on every router of area 1, and configure the virtual link at both ends (transit area 1, peer router IDs) |

## How it differs from the mock exam (10 questions on 1.10.3 and 1.10.4 read)

- The mock network-type question (`enarsi-1d-ospf-network-type-mismatch`) is broadcast against point-to-point, FULL with no routes. Q6 tests non-broadcast against broadcast, where there is no adjacency at all. Point-to-point appears in Q6 only as a distractor.
- The mock E2 questions (`e2-external-metric-only`, `prefer-asbr1-actions`) compare E2 metrics. Q4 computes the E1 total instead. Q8 ranks all the types and adds the E2 tie-break and the unusable-path rules.
- The mock virtual-link question (`virtual-link-wrong-id`) is about an interface address used instead of the router ID. Q10 is about the stub transit area that must become normal on every router, plus the transit-area and endpoint traps. Q3 is about the router type after the link comes up.
- None of these questions reuses the mock NSSA default-route decision or the reference-bandwidth decision. The area-type dragdrop in the mock maps descriptions to area types; Q7 maps network types to links.

## Sources fetched on 2026-12-15

- IOS XE 17 "Configuring OSPF" guide (m_iro-cfg-0). Through WebFetch, because a plain `curl` got "Access Denied" from Akamai. It covers: neighbor required on point-to-multipoint non-broadcast; optional cost per neighbor; virtual links cannot cross stub areas and the two endpoints are ABRs; forced translator; `area nssa translate type7 always | suppress-fa`; `area nssa no-redistribution`.
- OSPF command reference A1. It covers: every router in a stub area must be configured as a stub; `no-summary` on the ABR; `area nssa translate` keywords; virtual-link defaults.
- OSPF command reference I1. It covers: `ip ospf hello-interval` default "10 seconds (Ethernet)" and "30 seconds (nonbroadcast)"; `ip ospf network` keywords; point-to-multipoint for partial mesh; `ip ospf priority` 0–255, default 1, where 0 makes the router ineligible.
- Tech note 13690-18. It covers: DR on NBMA networks; priority 0 on the spokes in hub-and-spoke; a neighbor statement on one end is enough; NON_BROADCAST shown with hello 30 / dead 120. I took the `show ip ospf interface` line layout for Q6 from this page.
- Tech note 7112-26. It covers: the broadcast/point-to-point mismatch, where the advertising router becomes unreachable; and the forwarding address known through an external route, in which case the route is not installed.
- Tech note 8313-27 (virtual link authentication). I read it, but no question uses it.
- RFC 2328, sections 3.3, 10.5, 12.4.1.4, 15, 16.2 and 16.4. RFC 3101, section 3 (translator election by Nt bit and highest router ID).

## Doubts and notes for FIX

- The IOS XE 17 configuration guide puts a note under `area nssa translate type7 always`: "This command can be used if RFC 3101 is disabled and RFC 1587 is used." The same page, and the command reference, describe `always` as the RFC 3101 forced translator that preempts the election. Q9 follows the command reference and RFC 3101 (Always role, Nt bit). The guide's note looks wrong or misplaced.
- RFC 3101 says an NSSA border router "should originate a default LSA" into the NSSA. Cisco, and chapter 17, say that a plain NSSA gets no default unless `default-information-originate` is configured. No answer in this quiz depends on it.
- RFC 3101 also says an NSSA "may not be used as a transit area". Chapter 17 states only the stub-area restriction for virtual links (C-enarsi-2 already listed this as unstated). I left the NSSA case out of the quiz. FIX-course could add one sentence to chapter 17.
- `ip ospf hello-interval` gives its defaults per medium ("Ethernet", "nonbroadcast"). The Q6 exhibit shows the timers explicitly, and the correct answer d relies only on R2 then having the same network type as R1. It does not rely on a quoted default.
- The `neighbor (OSPF)` entry gives a neighbor priority default of 0, while `ip ospf priority` defaults to 1. No question uses the `neighbor ... priority` value.
- Exhibits: the Q6 `show ip ospf interface` extract follows the layout of 13690-18, with lines left out. The other exhibits are configurations. Q8 describes the `show ip ospf border-routers` state in prose.
- I found nothing wrong in chapter 17 for the facts used here.
