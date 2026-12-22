# QZ-dcaci-61-multi-pod-remote-leaf — quiz report (2026-12-22)

10 questions, English only, all draft: 6.1.1 (1, 5, 7, 8, 10) and 6.3.1 (2, 3, 4, 6, 9). Positions 6-10: dragdrop, ordering, multi, single, multi. `npx tsx factory/check-quiz.ts dcaci 61-multi-pod-remote-leaf`: 0 problem(s), 0 warning(s).

## Sources

The seven cited pages were fetched with WebFetch today, which answers with extracts. For the passages used, the full text saved the same day by C-dcaci-6 was also read. The Multi-Pod white paper dates from 2022. Nothing was run on a fabric.

## Exhibits and points for review

- All exhibits are mine, with invented addresses. The table of question 9 is not a device output. The PIM lines of question 10 follow the Cisco sample.
- Question 7: the sequence is the live migration of the Multi-Pod white paper. The stem adds two conditions (bridge domain of VM1 not on Leaf103, VM1 only replies) so that Leaf103 cannot learn the new location earlier. The chapter does not describe this case: it combines chapter 61 (COOP, EVPN, proxy address) with the bounce entries of chapter 21.
- Question 8: majority, read-only minority and forwarding without APIC are documented. The four-pod case, and the change that reaches the isolated leaf only after the repair, are deduced.
- Question 9: direct tunnels between remote pairs, the need for /32 TEP routes and the impossibility to disable the feature are documented. The symptom is deduced.
- Question 10: the group ranges and the role of 239.255.255.240 are documented. The effect of the missing rendezvous point for a part of the range is deduced.

## Close to mock-exam questions

- Question 6 / `dcaci-6b-rl-dd-tep-addresses`: two of the four matches use the same spine anycast addresses, but the question compares Multi-Pod and Remote Leaf.
- Question 5 / `dcaci-6a-relay-addresses-pod2`: same rule (APIC addresses from the pool of Pod 1), applied to the setup script and not to the DHCP relay.
- Question 7 / `dcaci-2a-order-endpoint-move`: the bank question is a move inside one pod.
- Question 10 / `dcaci-6a-glean-group-range`: opposite fault (there the glean group is missing, here half of the bridge domain range).

## Doubtful points avoided

Layer 3 multicast on remote leaf switches, back-to-back spines, 10 Mbps bandwidth, default control plane MTU, scale figures, "/24 or lower" for the remote TEP pool (the pools used are /24), and the chapter row on the loss of the WAN.

## Chapter 61, points to check (not edited)

- The corrections of `FIX-dcaci-bank-anywhere.md` are still open. The most useful one for this quiz is the role of 239.255.255.240 (ARP glean of all bridge domains), needed for question 10.
- "Remote Leaf", forwarding: say that direct forwarding needs the /32 TEP routes of each remote pair in the other branches, not only in the main data center (question 9).
- "Control planes and addressing": a short paragraph on a live migration between pods would help (question 7).
- "Remote Leaf", local L3Out: add that endpoints prefer the local L3Out and that the one of the main data center can be a backup. Source: Remote Leaf white paper.

No error was found in the bank questions of 6.1.1 and 6.3.1 for the points used here.

## Incident outside the repository

While preparing the working directory, a mistyped command emptied the file `x` at the root of the shared scratchpad. It already existed (created at 09:38, not by this task) and its content could not be recovered. No open process and no script that uses it was found. It was left in place, empty.
