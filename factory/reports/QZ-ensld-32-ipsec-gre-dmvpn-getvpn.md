# QZ-ensld-32-ipsec-gre-dmvpn-getvpn — report

File: `content/ensld/quizzes/32-ipsec-gre-dmvpn-getvpn.yaml`. 10 questions, English only: 3.2.1 (04, 09, 10), 3.2.4 (03, 06), 3.2.5 (01, 05, 07), 3.2.6 (02, 08).
Types: 6 single, 2 multi (06, 08), 1 ordering (07), 1 dragdrop (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 2, d 1.
`npx tsx factory/check-quiz.ts ensld 32-ipsec-gre-dmvpn-getvpn`: 0 problem(s), 0 warning(s). The figures of 03, 06, 09 and 10 were recomputed with Python.

## Overlap with the mock exam

The 24 bank questions on 3.2.1, 3.2.4, 3.2.5 and 3.2.6 were read first, with the DMVPN and GRE questions of other objectives. The nearest pairs:

- 04: the bank only matches phase 1 with its description (`dm-dd-phases`). Here, phase 1 is the right choice and phase 3 the trap.
- 05 and 07 and `gre-double-fragmentation`: the bank asks for the right MTU change. 05 asks for the cause of a silent drop (DF bit, filtered ICMP); 07 asks for the sequence of events with a correct MTU.
- 09 and `dm-design-review` (30 x 5 Mbps on a hub): 09 compares the load of four designs, with regional hubs and GET VPN.
- 10 and `dm-design-review`, `dm-summary-phase2`: both facts (PAT at both ends, summary in phase 2) appear in the bank. Here they decide a hub capacity after a failure and eliminate one design.
- 06 and `ensld-4c-delay-budget-per-site`: similar addition of delays, but for a multicast shared tree.
- Per-tunnel QoS is not tested: `ensld-3c-de-per-tunnel-qos` has the same decision for SD-WAN.

## Sources (fetched 2026-12-22)

- WebFetch returns extracts made by a small model, not the full text. www.cisco.com: one WebFetch call per message. No page refused access.
- The Traditional WAN Design Summary (PDF, 2017) was fetched with WebFetch and read as text with `pdftotext`. It is old: used for principles only.
- RFC 2890 (GRE key: no security role). RFC 4301 was fetched but is not cited.

## Doubts

- 06: the 5 ms in the headquarters router and all the delays are invented and given in the exhibit. The 150 ms limit is a requirement of the stem.
- 07: the MTU note has no example with a tunnel MTU of 1,400 bytes. The sequence is deduced from its example at 1,476 bytes (fragmentation before GRE when the DF bit is clear) and from its table (1,440 bytes at most in transport mode).
- 08, option e: that a compromised member exposes the whole group is taken from the chapter and deduced from "the group key that is shared by all the group members". The Cisco page doesn't state the consequence.
- 09: the CVD says that DMVPN multicast is replicated on the "core, hub-site routers", and the shortcut switching guide allows hierarchical hubs. The figures for regional hubs are deduced from these two facts.
- 10: Cisco documents the case of two spokes behind different PAT devices (no session), and the return of the traffic to the hub when a direct tunnel fails. It doesn't settle the case of one spoke behind PAT and one with a public address, so the exhibit gives no traffic between these two types.
- The page titles for the shortcut switching and spoke-to-spoke NAT guides are copied from existing bank references.

## Chapter to complete / correct

Chapter `32-ipsec-gre-dmvpn-getvpn`:

1. Section `get-vpn`, sentence: "Without one, new members cannot register and existing members lose their keys at expiry (the default lifetime is 86,400 seconds)." To check and make precise: the guide gives 86,400 seconds for the rekey (KEK) lifetime, and 3,600 seconds in another passage as the default IPsec SA lifetime, while a third passage gives 86,400 seconds for `set security-association lifetime`. Say that the two keys have separate lifetimes, or drop the number. No question of the quiz depends on it. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-get-vpn.html
2. Section `dmvpn-resilience`, sentence: "Two spokes that are both behind port address translation cannot build a direct tunnel; their traffic stays on the hub." Correct, but complete it: this traffic counts in the size of the hub uplink, in both directions (question 10). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dt-spokes-b-nat-0.html
3. Section `dmvpn-resilience`, sentence: "The hub replicates each stream once per receiving spoke: ten branches on a 4 Mbit/s stream cost 40 Mbit/s of hub uplink." Complete it: with regional hubs in phase 3, the central hub sends one copy per regional hub (question 9). Source for the hierarchy: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html
4. Section `gre-and-mtu`, sentence: "Set the tunnel MTU to 1,400 and clamp TCP MSS to 1,360 (1,400 minus 40 bytes of IPv4 and TCP headers) on every tunnel." Complete it: with a tunnel MTU of 1,400 bytes, a large packet without the DF bit is fragmented before encapsulation, and the destination host reassembles it, not the remote router (question 7). Source: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
5. Section `dmvpn-phases`, table row "Fits | Hub-only traffic matrix": complete it with the case where the hub must inspect all traffic between spokes (question 4). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html

The points listed in `Q-ensld-3b.md` for this chapter are still open. No error noticed in the 24 mock-exam questions, which were read to avoid repetition; their facts were not checked again one by one.
