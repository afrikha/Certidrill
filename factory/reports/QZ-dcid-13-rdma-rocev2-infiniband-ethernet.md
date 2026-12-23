# QZ-dcid-13-rdma-rocev2-infiniband-ethernet: end-of-chapter quiz, DCID, chapter 13

File: `content/dcid/quizzes/13-rdma-rocev2-infiniband-ethernet.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 13-rdma-rocev2-infiniband-ethernet`: 0 problem, 0 warning.

- Objectives: 1.2.1 (3, 9, 10), 1.2.2 (4, 8), 1.2.3 (2, 5, 7), 1.2.4 (1, 6). Types: 7 single, 1 dragdrop, 1 multi, 1 ordering.
- Right answers of the `single` questions: a 2, b 2, c 1, d 2. The right answer is the longest option in 2 of 7 (by one or two characters).
- Calculations redone: 32 + 32 ports per leaf and 12 switches for 256 ports (7); 25, 50, 100, 200 and 400 Gbps (8).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): AI/ML networking blueprint; AI/ML network challenges.
- curl: NVIDIA (RDMA programming guide, RoCE, subnet manager, subnet manager high availability, Skyway gateway), infinibandta.org (specification FAQ), IEEE 802.1Qbb. The RoCE address redirects to the archived release 3.6.1 of the same page.

## Doubts

- Question 7: that the InfiniBand offer is operated with the tool of its supplier is given in the exhibit. No page says which tools can't manage an InfiniBand switch.
- Question 4: IEEE says that PFC serves protocols without an appropriate response to loss. That office traffic could be paused in a no-drop class follows from the definition of PFC.
- Question 8: the limits of a flow are arithmetic on the rules given in the stem (static ECMP, per-packet balancing, order accepted).
- Question 9 uses the theme of `dcid-1a-rv-one-hop-missing` (one switch without PFC), but asks to compare five flows with three different causes. All the values are in the exhibit.
- Not used: performance claims of the IBTA and NVIDIA, distance of RDMA, firewall of the operating system, Ultra Ethernet, iWARP.

## Chapter to complete / correct

- `13-rdma-rocev2-infiniband-ethernet`, section `rocev2`, bullet "**PFC** ... stops one traffic class on a link before the buffer overflows.": add the contrast with the 802.3x pause, which stops the whole link. Question 10 uses it. Sources: https://1.ieee802.org/dcb/802-1qbb/ and https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet (global flow control is possible but usually undesirable).
- Same chapter, section `rdma`: add that the RDMA traffic has its own counters and isn't visible in the standard Ethernet counters of the server (same remark as Q-dcid-1b). Source: https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet
- Same section, sentence "NVIDIA's RDMA programming guide lists the benefits: low latency, less CPU use, less load on the server memory": confirmed today.
- No sentence found wrong.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
