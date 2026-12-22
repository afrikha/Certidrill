# QZ-ensld-24-multicampus-topologies-convergence — report

File: `content/ensld/quizzes/24-multicampus-topologies-convergence.yaml`. 10 questions, English only.
Objectives: 2.3.1 (03, 06, 07), 2.3.2 (02, 04, 10), 2.3.6 (01, 05, 08, 09).
Types: 7 single, 1 ordering (06), 1 dragdrop (07), 1 multi with three answers (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 24-multicampus-topologies-convergence`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 19 bank questions on 2.3.1, 2.3.2 and 2.3.6 (`ensld-2b-conv-*`, `ls-*`, `topo-*`) were read first. The nearest pairs:

- 07 and `conv-lfa-candidates`, `conv-backup-already-known`: the bank tests one condition at a time. The quiz applies the OSPF and the EIGRP conditions to the same costs, with different results. `ensld-qz-13-06` also matches EIGRP first reactions, without OSPF.
- 04 and `ls-bundle-min-links`, `ls-ospf-reference`: the bank sets the costs manually or corrects the reference; the quiz asks for the effect of a lost member when the cost is automatic.
- 08 and `topo-path-budget`: the bank chooses a topology from its name; the quiz completes an existing ring path by path.
- 09 and `topo-user-campus-transit`, `topo-square-to-triangle`, `ensld-1b-two-router-branch-stub-site`: same mechanisms (transit, stub pair, logical pair). In the quiz, the OSPF area design is the answer, and the StackWise Virtual plans fail.
- 10 and `ls-capacity-after-failure`: two paths and one percentage in the bank, a traffic matrix in the quiz.

## Checks by calculation

- 08: every combination of zero to four of the six options was tested with a script. H1-H2, U1-H2 and U2-H1 is the only set of three that meets the requirements.
- 10: the loads after each of the seven single failures were computed with a script. Highest loads: H1-H2 8.5, U1 paths 7.5, U2 paths 9, U3 paths 7 Gbps. H1-H2 reaches exactly 8 after the loss of U2-H2, which the stem allows ("more than 8").

## Sources (fetched 2026-12-22)

- WebFetch returns extracts made by a small model, not the full text. www.cisco.com: one call per message.
- Two Cisco design guides are PDF files that WebFetch can't read. It saved them, and the passages were read with `pdftotext`: Campus Network for High Availability (triangles, link between distribution switches) and Borderless Campus 1.0 (OSPF cost of an EtherChannel).
- Cisco pages: Protocol-Independent Features (Catalyst 9500, 17.15), OSPF (17.17), OSPFv2 LFA (17.14), BFD (17.12), EIGRP Stub Routing (IOS XE 17.x), Campus LAN and Wireless LAN design guide (first 100,000 characters), routed access guide (first 100,000 characters, not cited).
- RFC 5286, 7868 (first part), 2328 (first part, not cited), 3509, 6987 (not cited).
- One guessed address (`configuring_bfd.html`) returned 404; the right page is the one that the bank cites.

## Doubts

- 04: the Borderless guide shows with an example that the cost follows the bandwidth of the bundle, on switches of an older generation. The formula is confirmed by the 17.17 page. No page read describes the loss of a member on a Catalyst 9000. Not tested on a device.
- 05, 08, 10: topology arithmetic. The guide cited gives the principle (redundant paths, triangles), not these cases.
- 06: the order is deduced from the timers. The EIGRP value of 15 s comes from RFC 7868 (three times the 5-second hello). The exhibit says "Down at once" because the default carrier delay depends on the platform (see `C-ensld-3.md`).
- 09, plan 2: RFC 3509 requires at least one fully adjacent neighbor in area 0 for an "active backbone connection". Without it, an ABR also examines the summaries of the other areas. The exhibit therefore says that H1 and H2 have other OSPF neighbors in area 0. Keep this sentence if the question is edited.
- 09, plan 1: the stub page says what a stub advertises by default and advises against neighbors other than distribution devices. The loss of the users behind BR1 is deduced from it.

## Chapter to complete / correct

Chapter `24-multicampus-topologies-convergence`:

1. Section `optimal-topologies`, sentence: "Prevent it with EIGRP stub routers, or with metrics and area design in OSPF." To correct: in a single OSPF area, metrics alone don't prevent transit when no other path is left. RFC 6987 says that routers "will still use this path" with the maximum metric. The area design does prevent it: an ABR with an active backbone connection examines only the summaries received in area 0. Sources: https://www.rfc-editor.org/rfc/rfc6987.html and https://www.rfc-editor.org/rfc/rfc3509.html . Question 09 tests this point.
2. Section `worked-example`, sentence: "User campus borders are EIGRP stub routers, so they never become transit." To complete: this works because the StackWise Virtual pair is one logical router. Two standalone border switches that are both stubs don't pass learned routes to each other, so the one that loses its path is isolated (chapter 13 teaches `stub-site` for this case). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html . Question 09 tests this point.
3. Section `load-sharing`, sentence: "Raise the reference bandwidth, on **all** routers, when speeds differ." To complete: for a campus built with EtherChannels, Cisco's Borderless Campus guide recommends to keep the default reference, to limit topology changes when a member fails. The next paragraph of the chapter explains the trade-off but doesn't give Cisco's position. Source: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/Borderless_Campus_Network_1-0/Borderless_Campus_1-0_Design_Guide.pdf

No error noticed in the 19 mock-exam questions on these objectives. They were read to avoid repetition; their facts were not checked again one by one.
