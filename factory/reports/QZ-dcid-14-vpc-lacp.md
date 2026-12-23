# QZ-dcid-14-vpc-lacp: end-of-chapter quiz, DCID, chapter 14

File: `content/dcid/quizzes/14-vpc-lacp.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 14-vpc-lacp`: 0 problem, 0 warning.

- Objective: 1.3.5 (all). Types: 7 single, 1 dragdrop, 1 ordering, 1 multi.
- Right answers of the `single` questions: a 1, b 2, c 2, d 2. The right answer is the longest option in 1 of 7 (by one character).
- Count redone: 4 + 2 + 2 = 8 ports per switch (10).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): NX-OS 10.6(x) vPC chapter (whole page, two reads); 10.6(x) port channels chapter (characters 0 to 100,000 of 143,180); 10.6(x) vPC fabric peering chapter; vPC best practices guide (PDF, 2021). WebFetch can't read this PDF: I extracted the text from the copy that WebFetch stores outside the repository.

## Notes of the pipeline

- **Auto-recovery**: the 10.6(x) vPC chapter says "The auto-recovery feature is not enabled by default on Cisco Nexus 9000 Switches." and gives 240 seconds as its default period. The chapter sentence "Auto-recovery is **off by default** on Nexus 9000" is right.
- **Delay restore**: not settled. The extract of the same chapter gives "The default delay is 240 seconds", with a range from 240 to 3600 seconds, which is the range of auto-recovery. The 2021 guide gives 30 seconds, with a range from 1 to 3600. The first value probably belongs to the auto-recovery reload delay. No question depends on the default: question 8 gives the value and the meaning of the delay in the stem.

## Doubts

- The vPC best practices guide was written for Nexus 7000 (2021). Only its principles are used: local forwarding, default HSRP timers, dual-active state, roles without preemption, orphan-port suspend.
- Question 7: that the standby firewall takes over when the port of the active one goes down is the usual behavior of such a pair. The guide names this use of the command (firewalls or load balancers in active/standby mode), without describing the switchover. The effect says "its partner can take over".
- Question 8: the time of the routing convergence is given in the stem, because the order of the two events depends on it.
- Question 9: the exhibit and the stem say that the models and the release support fabric peering. No question depends on the list of platforms, nor on the behavior when the virtual peer link fails.
- Not used: role after a dual-active state when the peer link returns, number of members of an LACP port channel, BFD.
- Close subjects in the bank: `dcid-1b-conv-peer-returns-too-early` (delay restore, as a choice) and `dcid-1c-vpc-order-auto-recovery` (other sequence of failures).

## Chapter to complete / correct

- `14-vpc-lacp`, section `failures-orphans`, table row "One vPC switch", or the sentence on `delay restore`: add that a primary switch that returns becomes operational secondary, because the roles aren't preemptive. The chapter says it only for single-attached devices ("The role isn't preemptive"). Question 8 uses it. Source: https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf
- Section `lacp-choice`, bullet "Servers that boot from the network.": name the function (`lacp suspend-individual`, on by default). Question 4 names it in its explanation. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_port_channels_93x.html
- Section `peer-link-keepalive`, sentence "The management network or a dedicated routed link fits": add that NX-OS uses the management VRF by default for the keepalive. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_vpcs_9x.html
- No sentence found wrong.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
