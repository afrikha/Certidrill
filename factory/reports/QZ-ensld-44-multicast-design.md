# QZ-ensld-44-multicast-design — report

File: `content/ensld/quizzes/44-multicast-design.yaml`. 10 questions, English only.
Objectives: 4.4.1 (01, 03, 04, 06), 4.5.1 (02, 05, 07, 08, 09, 10).
Types: 7 single, 1 dragdrop (06), 1 ordering (07), 1 multi (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: b, d, c, a, b, c, d.
`npx tsx factory/check-quiz.ts ensld 44-multicast-design`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The bank questions on the two objectives were read first (stems, exhibits, options, answers). Nearest pairs:

- 01 and `rpf-one-router-exception`, `order-link-failure`: the bank asks for a static multicast route, or for the events after a failure; here a change of IGP cost moves the stream.
- 04 and `rp-failover-proposals`: the bank chooses between RP designs; here the design is given and the question is which timer decides the failover.
- 05 and `ssm-two-studios`: the bank's player can join two channels, so two addresses win; here the box joins one source only, so one shared address wins.
- 06 and `rp-outage-impact`, `shared-tree-consequences`: two of the four failures are close to them; the failed MSDP session and SSM are new, and the format compares all four.
- 07 and `reflection-completes`, `order-msdp-interdomain`: the bank asks for the static membership as a design element, and orders the events between two domains; here the order covers the translation and the registration by the border router.
- 08 and `exchange-feed-overlap`, `sa-received-no-stream`: the bank has overlapping groups, or a missing route; here the source addresses overlap, and the groups don't.
- 09 and `msdp-partner-protection`, `local-scope-per-site`: the bank adds the right filter and boundary; here both exist but are too wide.
- 10 and `state-budget`, `many-to-many-old-switches`, `bidir-many-senders`: the bank computes entries per application, excludes bidirectional PIM by the platform, or tests state alone; here one mode must serve three services, with state, delay and capacity to check.

No question depends on a point listed as unsettled in `factory/cisco8-pipeline.md`. All the MSDP designs are IPv4. The phantom RP isn't used.

## Sources (read 2026-12-22)

- RFC 3446, 3618, 4607, 4611, 5015, 5110, 7761 (characters 0 to 100,000 and 200,000 to 300,000), 8815, 9856.
- www.cisco.com, one WebFetch call per message: Catalyst 9300 PIM guide 17.15 (first 100,000 characters), IOS XE 17.x MSDP and service reflection guides, Anycast RP white paper, Interdomain Multicast Solutions Using MSDP (first 100,000 characters).
- WebFetch returns extracts made by a small model, not the full text.
- The tech note "Multicast Source Discovery Protocol SA Filter Recommendations" (13717) was seen only in a search extract: its address now returns a list of tech notes, and a second, guessed address returned 404. It isn't cited.

## Doubts

- 01: the effect of the cost change is deduced from the RPF rule. No page gives this example.
- 04: the time of 1 second is invented. The MSDP values (60 s, 75 s) come from the sources. The PIM hold time (105 s) is 3.5 x 30 s in RFC 7761.
- 05: RFC 9856 calls the shared source address a common workaround for warm standby in PIM networks. No Cisco page on this design was found. The effect on an SSM tree is deduced from the RPF rule.
- 06: the infinite-threshold and SSM lines are deduced from the chapter and the principles of the sources. The Anycast RP white paper confirms that an established session isn't affected by the loss of an RP.
- 07: the guide confirms the static membership, the translation without PIM or IGMP, and the registration by the router of the Vif. The complete order is deduced; no page lists the five events.
- 08: the scenario is deduced from RPF. The translation is placed at the partner's border on purpose: at the retailer's border, the RPF check of the original source would also point to the warehouse.
- 09: Cisco's example applies the SA filters to external sessions only and has none between the internal Anycast RPs. That the filter should stay off internal peers was read only in the search extract of tech note 13717, and it also follows from RFC 3446. The stem mentions no mesh group.
- 10: the figures are invented (2 x 30 + 50 x 4 + 320 x 8 = 60 + 200 + 2,560 = 2,820; 42 groups; 12 + 14 = 26 ms). They count (S,G) entries only for sparse mode. For option c, RFC 7761 says that an RP "will normally initiate" a source-specific join.

## Chapter to complete / correct

Chapter `44-multicast-design`. No error that changes an answer of the quiz. To correct or complete:

1. Section `service-reflection`, "Two reflectors that send the same addresses only create duplicates or RPF drops.": too absolute, and at odds with the section `ssm-bidir`, which accepts "one address announced from two places". Sources that share an address are a known warm standby design, because each router is on one source tree. They don't give the application two copies (hot standby). Source: https://www.rfc-editor.org/rfc/rfc9856.html (section 1).
2. Section `ssm-bidir`, "source redundancy moves to the application: two source addresses to join, or one address announced from two places.": the second case needs nothing from the application. Say when each one applies (question 05), and that a shared address makes unicast access to one encoder harder. Same source.
3. Section `rp-design`, table row BSR, "RP announcements cannot be scoped; failover depends on timers": make it precise. The Catalyst guide documents `ip pim bsr-border`, which stops BSR messages at the border of a domain. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
4. Section `rp-design`, table row Auto-RP, "its own groups need dense mode or a listener function": add that sparse-dense mode lets any group without a known RP fall back to dense mode, and that the listener avoids it (question 03). Same source as point 3.
5. Section `msdp-interdomain`, "Filter private groups (239.0.0.0/8), private sources and the SSM range at the border.": add that this filter must not be applied to the MSDP session between the Anycast RPs of one domain, and that a boundary must permit the exchanged groups (question 09). Source: https://www.cisco.com/c/en/us/td/docs/ios/solutions_docs/ip_multicast/Phase_1/mcstmsdp/mcst_p1.html
6. Section `service-reflection`, "If the stem mentions **overlapping groups**": add overlapping source addresses, where MSDP fails even if the groups are different (question 08). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_service_reflect-0.html
7. Section `service-reflection`, "A virtual interface (`Vif1`) joins the external group and becomes the **new source**.": add that the join is a static membership and that the border router registers the new source with the internal RP (question 07). Same source as point 6.
8. Section `trees`, "You can keep traffic on the shared tree (`ip pim spt-threshold infinity`) to save state.": add that the saving is on the last-hop routers; the RP still learns each source and normally joins its tree (question 10). Source: https://www.rfc-editor.org/rfc/rfc7761.html (section 3.2).

## Mock-exam question to review

- `ensld-4c-reflection-two-borders`, explanation of option a, "One copy is dropped, or both arrive as duplicates that the application can't tell apart.": the answer stays right (no packet loss needs two copies), but with one shared source each router normally receives one copy, from the nearest border router. The explanation could say so (RFC 9856, section 1).
