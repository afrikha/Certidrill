# QZ-ensld-35-sd-wan-design — report

File: `content/ensld/quizzes/35-sd-wan-design.yaml`. 10 questions, English only, all on objective 3.5.1.
Types: 7 single, 1 dragdrop (06), 1 ordering (08), 1 multi with three answers (10). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 3, d 1.
`npx tsx factory/check-quiz.ts ensld 35-sd-wan-design`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 25 bank questions on 3.5.1 were read in full, and the stems and options of the 19 on 3.4.1. Nearest pairs:

- 02 and `de-dd-internet-security`: "a firewall in front sees only encrypted packets" is an unused distractor in the bank; it is the subject here.
- 04 and `de-traffic-symmetry`: the bank uses preference to make one router primary; here preference and weight are combined on three circuits.
- 05 and `de-controller-capacity`: another component and another calculation (Validators, sessions at restart, spare location).
- 06 and `de-single-circuit-loss`, `de-per-tunnel-qos`: the bank answers (FEC, per-tunnel QoS) are the two unused items here.
- 07 and `de-two-routers-two-circuits`, `de-tloc-extension-addressing`: TLOC extension is known here; the decision is the place of the cellular modem.
- 08 and `de-order-topology-tunnels`: the bank orders by number of tunnels, the quiz by delay of the first packet.
- 10, element 5 and `de-multicast-replicator`: the bank tests the bandwidth of the replicator site, the quiz its loss. Element 6 is the correct design of `de-manager-dr-two-dcs`, shown here as a part that doesn't fail.

## Sources (fetched 2026-12-22, one www.cisco.com call per message, no refusal)

Read through WebFetch, whose answers are extracts, not the full text: Catalyst SD-WAN Design Guide (whole length, in parts), Recommended Computing Resources (updated 2026-12-09), and the 26.x pages on security overview, packet duplication, FEC, per-tunnel QoS, multicast overlay, Multi-Region Fabric basics, on-demand tunnels, SLA classes (not referenced). Reference titles are those of the bank for the same URLs.

## Doubts

- 02: no Cisco page read says in these words that a firewall in front of a WAN Edge sees only the outer header. It follows from the encryption and from the chapter. That the segment identifier isn't readable from outside wasn't found in the extracts.
- 04: the proportional share by weight comes from the chapter; the extract of the design guide only says that the weight sends traffic over weighted tunnels. "About one fifth" (option a) is a calculation.
- 05: 4,000 DTLS sessions is on the current page. One session per TLOC, an even share and 100 sessions for Controllers and Managers are facts of the exhibit, not Cisco rules.
- 06: that FEC can't repair 8 to 10 consecutive losses is deduced from "a single lost packet" per group of 4. The page doesn't discuss bursts. The question gives neither the default nor the maximum anti-replay window (the maximum is unsettled in the pipeline notes).
- 07: the design guide excludes a cellular interface from TLOC extension but allows an Ethernet interface connected to an external modem. The stem therefore says that the modem is a module inside a router.
- 08: all delays are invented. The number of tunnels and the path of the first packet come from the two pages referenced.
- 09: the scenario is deduced. The design guide gives the down bit and the distances (OMP 251, OSPF with down bit 252 on IOS XE); the loss of the mark through BGP follows from the chapter and from protocol behavior. No Cisco page read shows this exact case. It wasn't tested on routers.
- 10: that the video stops with the only replicator site comes from the chapter; the multicast page read doesn't describe the failure of a replicator.
- The design guide is based on Manager 20.6 and below, with later notes (see `C-ensld-5.md`).

## Chapter to complete / correct

Chapter `35-sd-wan-design`:

1. Section `qos-multicast`, "the answer is a larger window or a separate sequence space per class, which IOS XE routers support.": imprecise. According to the design guide, multiple sequence number spaces are always enabled on the overlay tunnels of IOS XE routers, and spaces are created automatically for each QoS class. The design choices left are the window size and QoS with a similar number of classes at both ends of the tunnel. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
2. Section `transport-side`, "a cellular interface cannot be extended.": add that an Ethernet interface connected to an external LTE modem can be extended. Same source.
3. Section `lan-side`, "The platform marks overlay routes (OSPF down bit, EIGRP and BGP equivalents), but a second routing domain on the LAN may lose the marking, so filter at the edges.": add the reason why it matters. An OSPF route with the down bit gets distance 252, behind OMP (251); without the bit it keeps 110 and beats OMP. Same source.
4. Section `worked-example`, "Region numbers must be built into the site IDs before the first depot": add why. Policies select sites by lists and ranges, without wildcards, so the region must be the leading digit. Same source.
5. Section `qos-multicast`, "Forward error correction and packet duplication can, at a cost in bandwidth.": add when to choose each. FEC recovers one lost packet per group of four; duplication needs a second tunnel, so it doesn't repair a site with a single link, contrary to what the sentence suggests. Sources: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/config_and_monitor_fec.html and https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/sd-wan-packet-duplication/config_monitor_packet_duplication.html

No error noticed in the bank questions on 3.5.1; their facts weren't checked again.
