# QZ-dcid-15-layer2-redundancy-convergence: end-of-chapter quiz, DCID, chapter 15

File: `content/dcid/quizzes/15-layer2-redundancy-convergence.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 15-layer2-redundancy-convergence`: 0 problem, 0 warning.

- Objectives: 1.3.2 (1, 3, 5, 7, 8, 9, 10), 1.3.3 (2, 4, 6). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering.
- Right answers of the `single` questions: a 2, b 1, c 2, d 1. The right answer is the longest option in 1 of 6, without question 9, where all the options have the same length.
- Calculations redone: 100 and 200 Gb/s for 130 (3); 45 %, 90 %, 100 and 200 Gb/s for 180 (9).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts), NX-OS 10.6(x): Rapid PVST+, STP extensions, MST, port channels (first 100,000 characters), EVPN multihoming (first 100,000), storm control. Papers: VXLAN EVPN design guide (first 100,000), Multi-Site.
- vPC best practices guide (PDF): WebFetch can't read it. The text comes from the copy that WebFetch stores outside the repository.

## Doubts

- The vPC guide (2021) was written for Nexus 7000. Only principles are used: spanning tree stays enabled, root guard toward the access layer, MST planned ahead.
- Question 7: no page says "map the full range from the start" in these words. The vPC guide says to plan ahead, because a change of the MST region can cause a type-1 inconsistency. The MST page says that the mapping is part of the region.
- Question 6: the flooding after the flush is the normal behavior of a bridge for an unknown address. The page describes the flush, not the flooding.
- Question 8: the minimum release of the Ethernet segment is in the stem.
- Question 9: the loss of a member of a port channel can change its spanning tree cost (the cost depends on the aggregate bandwidth), so no question says that two port channels with Rapid PVST+ keep their topology after such a loss.

## Chapter to complete / correct

- `15-layer2-redundancy-convergence`, section `convergence`, table row "Member of a port channel or vPC fails", sentence "the spanning tree topology **doesn't change**": add "when the port channel is the only path". The page says that the cost of a port channel is based on its aggregate bandwidth, so the case with two port channels in parallel should not be promised. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_port_channels_93x.html
- Same chapter, section `spanning-tree-role`, table row "Stable root": add what root guard does (the port is blocked while superior BPDUs arrive, then unblocked by itself), in contrast with BPDU guard, which shuts the port down. Question 4 uses it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/layer-2-switching/cisco-nexus-9000-series-nx-os-layer-2-switching-configuration-guide-106x/m-configuring-stp-extensions.html

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Private files only in the scratch folder.
