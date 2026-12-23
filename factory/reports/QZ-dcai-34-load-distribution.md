# QZ-dcai-34-load-distribution — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/34-load-distribution.yaml`, objective 3.1.4: 7 single, 1 dragdrop, 2 multi. The correct option is the longest in none of the 7 singles, except two questions where all four options have the same length. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- NX-OS 10.6(x) unicast routing guide, chapter Configure Dynamic Load Balancing; white papers "Addressing the Challenges of AI/ML Infrastructure" and "Cisco Nexus 9000 Series Switches for AI Clusters". Read with WebFetch, one call for each message, as extracts. No site refused access.

## Doubts

1. All exhibits are invented. The results of question 8 are not Cisco's figures. They follow the documented behavior: reordering with an aging time below the round-trip time, and with per packet on NICs that do not support it.
2. Question 9: that no load-distribution method helps when two senders share one receiver port is reasoning, also in the chapter. The exhibit gives the evidence (balanced links, one port at 100 %).
3. Question 10: the stem states that DLB keeps the four uplinks of LEAF1 equal and that no pause frame arrives. Without this, back-pressure could change the measured load. Weights 4:4:4:1 and 92 Gbps are arithmetic on the principle of the Cisco paper.
4. Question 7: the choice for each leaf is reasoning from the NIC type, the pauses and the port ratio, all given in the targets.
5. Figures recomputed by script: 10, 13.3, 20 and 40 s (question 4); 12.5 % and 25 % (question 9); 300, 92.3 and 369.2 Gbps (question 10).
6. Not tested: reload on Silicon One, `set qos-group` with `set dlb mode`, pinning after an uplink failure on CloudScale.

## Chapter to complete / correct

`34-load-distribution`: no error found. Optional additions:

- Section `ecmp-limits`, after "A rail-optimized design (chapter 21) avoids much of the problem, because traffic that stays on one leaf uses no uplink.": Cisco's white paper says that its own AI clusters do not need the advanced schemes today for this reason. https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html
- Section `dlb-principle`, after "A NIC without this feature can treat the disorder as loss and ask for retransmissions": the RDMA layer may send again the whole operation or all the packets after the lost one. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html

No mock-exam question found wrong. No git command, no sub-agent.
