# QZ-dcaci-22-bridge-domain-forwarding — quiz report (2026-12-22)

`content/dcaci/quizzes/22-bridge-domain-forwarding.yaml`: 10 questions, English only, draft. Objectives: 2.2.1 = 3 (02, 08, 10), 2.2.2 = 4 (01, 03, 05, 06), 2.2.3 = 3 (04, 07, 09). Types: single 5, multi 2, dragdrop 2, ordering 1. Exhibits (05, 07, 09, 10) are in the `exhibits:` field.

Check: `npx tsx factory/check-quiz.ts dcaci 22-bridge-domain-forwarding` → 0 problem(s), 0 warning(s).

## Sources

Read with WebFetch, which returned short quotes and paraphrases, not the full pages (a direct download with curl was refused, HTTP 403): ACI Design Guide (bridge domain sections), Endpoint Learning white paper (first 100,000 characters), Best Practices Quick Summary, APIC Layer 2 guide 6.2(x) (bridge domains and subnets; flood in encapsulation), tech notes 222179 and 218035. The reference titles are those already used in the question bank for the same pages (compared with the pages in `FIX-dcaci-bank-forwarding.md`).

## Doubtful points kept out of the answers

- Bridge domain defaults: every deciding value is given in the stem, an option or an exhibit.
- Flood mode with ARP Flooding disabled in a routed bridge domain (sources disagree): not used. In question 04, all the bridge domains use Hardware Proxy. In question 10, the final state has Flood and `arpFlood: no`, but without unicast routing, where ARP is always flooded (Design Guide, 222179).
- IP learning without a subnet: question 10 states that the addresses are learned and shows `limitIpLearnToSubnets: no`; the distractor of question 08 says that the option is cleared.
- EP Move Detection Mode: not tested.

## For a human reviewer

1. Exhibits: the `show endpoint` and `moquery` layouts are those of the bank (tech notes 218035, 217712), with other names and values. The remote entry of Leaf101 in question 05 reuses the row of `dcaci-2a-same-subnet-stays-bridged`. The plan (07) and the settings table (09) are documents of an engineer, not APIC output. Nothing was run on a fabric.
2. Question 08: the sequence is built from the Cisco recommendations for each stage (gateway outside, external Layer 2 network, directly attached hosts) and from the rules in the stem. No Cisco page read gives it as one procedure.
3. Question 07: the rule "MAC addresses unique across the VLANs" comes from the Design Guide. The 6.2(x) page gives no such rule in the extract read; it only says that proxy ARP avoids MAC flaps. The microsegmentation limit is on both pages.
4. Closest bank questions, with a different decision: `dcaci-2b-arp-two-cases-garp` (04 asks where the option can be cleared), `dcaci-2b-uu-dd-lookup-results` (05), `dcaci-2b-uu-fie-requirements` (07), `dcaci-2b-arp-glean-requirements` (09), `dcaci-2a-external-gateway-bypassed` (10 combines three symptoms and a minimal change).

## Chapter 22

- "Unicast Routing disabled: the IP endpoints of the bridge domain are flushed" (also "Side effects"): the Endpoint Learning white paper says that both MAC and IP endpoint information are flushed when the option is disabled. To complete in the chapter. `dcaci-2a-effects-of-disabling-routing` remains correct (it only says that IP endpoints are flushed). Not tested here.
- The two corrections already listed in `FIX-dcaci-bank-forwarding.md` (EP Move Detection Mode; row "Enabled / No subnet") are still to be made.
