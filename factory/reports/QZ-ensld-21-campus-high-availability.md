# QZ-ensld-21-campus-high-availability — report

File: `content/ensld/quizzes/21-campus-high-availability.yaml`. 10 questions, English only.
Types: 6 single, 2 multi (07, 09), 1 ordering (06), 1 dragdrop (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 1, c 2, d 2.
Objectives: 2.1.1 = 04, 07; 2.1.2 = 01, 05, 06; 2.1.3 = 02, 08, 10; 2.1.4 = 03, 09.
`npx tsx factory/check-quiz.ts ensld 21-campus-high-availability`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 36 bank questions on 2.1.1 to 2.1.4 (all `ensld-2a-`) were read first. The nearest pairs:

- 02 and `nsf-order-ospf`: the bank asks for the order of the steps and mentions the synchronized FIB; the quiz asks what forwards the packets.
- 03 and `bfd-redundant-system`: the bank chooses an interval; the quiz chooses an interface type from Cisco's table.
- 04 and `fhrp-tracking-decrement`: the bank corrects a decrement; here the active role must not move, so tracking is wrong.
- 06 and `svl-recovery-isolated-devices`: the bank asks which device is cut off; the quiz asks for the sequence up to the return as standby.
- 07 and `fhrp-root-mismatch-load`, `fhrp-preempt-delay`: the bank covers a permanent misalignment and a delay; the quiz covers the misalignment left by a missing preemption after a restart.
- 08 and `nsr-provider-refuses`, `bgp-graceful-restart-missing`: groups 2 and 3 rest on the same two facts, inside a matching question with a memory constraint. This is the closest overlap.
- 09 and `bfd-which-links`, `nsf-where-to-spend`: isolated facts in the bank, an audit of a whole design here.
- 10 and `svl-dad-third-party-access`, `nsf-unaware-segment`, `bfd-redundant-system`: each distractor rests on one of these mechanisms; the decision is their combination.

## Sources (fetched 2026-12-22)

- WebFetch returns extracts made by a small model, not the full text. www.cisco.com: one call per message.
- Cisco: StackWise Virtual (Catalyst 9500, 17.15) and its white paper; NSF with SSO (Catalyst 9300, 17.15); BFD (Catalyst 9500, 17.12); HSRP (Catalyst 9500, 17.12); BGP NSR with SSO and OSPF NSR (IOS XE 17.x). RFC 3623 and RFC 5882 (background, not cited).
- Campus Network for High Availability Design Guide: WebFetch could not decode the PDF, but saved it; the relevant parts were read as text from that file with `pdftotext`.
- A guessed address for the Catalyst 9500 NSF page returned 404. The Catalyst 9300 page was used instead.

## Doubts

- 04: the HA guide requires the routed link between distribution switches for return traffic after the loss of an access link. Its use after the loss of a core uplink comes from the chapter and from ordinary routing, not from a sentence of the guide.
- 07: the HSRP page describes preemption, but the extract has no sentence on a router that returns without it. Deduced from the definition of preemption. The stem excludes the case where D1 becomes active before it hears D2.
- 08: the BGP NSR page is written for provider edge routers, and one of its restrictions says that NSR with SSO isn't supported, against its own title. The question applies the principle to an enterprise chassis, as the bank does. The page confirms that one router can use graceful restart with some peers and NSR with others. No peer has both, so the disputed precedence doesn't matter.
- 09: the measurements (850 ms, 240 s) are invented and given in the exhibit. The 1 to 3 seconds of SSO come from the 2008 guide.
- 10: the 1.2 seconds without BFD packets are a fact of the scenario. The BFD page also says "BFD HA is not supported", while it publishes timers for redundant systems; the stem therefore states the behavior and doesn't rely on the platform. The firewall has no other OSPF neighbor, so that its reset doesn't flood a change to the core switches during the restart. Not tested on a device.
- Avoided as unsettled: OSPF NSR on StackWise Virtual, precedence between BGP graceful restart and NSR, HSRP with SSO.

## Chapter to complete / correct

Chapter `21-campus-high-availability`:

1. Section `platform-abstraction`, sentence: "Dual-active detection (DAD) solves it: the **former active** switch enters recovery mode and shuts down its interfaces, except the SVL and DAD or management ports." Add what follows (question 06): once the SVL is repaired, this switch reloads automatically by default and returns as the standby. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html
2. Section `fhrp-design`, table cell: "One active forwarder per group; preemption off by default". Add the consequence (question 07): after a restart, spanning tree gives the root role back by itself, HSRP doesn't without preemption, so the two roles separate. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampus-dg.pdf
3. Section `bfd-design`, table "Catalyst 9500 High Performance values": add the row for Layer 3 subinterfaces, 50 ms x 3 standalone and 750 ms x 3 redundant (question 03 gives it in its exhibit). Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html
4. Section `nsf-nsr`, sentence: "For BGP on IOS XE, graceful restart takes precedence over NSR when both are configured for a peer." Still not confirmed by the extract read here (already in `factory/cisco8-pipeline.md`). The page only confirms that NSF-aware peers use graceful restart and the others NSR. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html
5. Section `worked-example`: "StackWise Virtual, MEC with LACP, OSPF NSR, fast hello DAD" remains unconfirmed. The OSPF NSR page says that the feature is available "for platforms with redundant RPs" and the extract doesn't name StackWise Virtual. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-nsr-ospf-0.html

No error noticed in the 36 mock-exam questions. They were read to avoid repetition; their facts were not checked again one by one.
