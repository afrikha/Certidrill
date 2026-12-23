# QZ-dcid-17-layer3-redundancy-convergence: end-of-chapter quiz, DCID, chapter 17

File: `content/dcid/quizzes/17-layer3-redundancy-convergence.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 17-layer3-redundancy-convergence`: 0 problem, 0 warning.

- Objectives: 1.4.2 (2, 5, 8, 9, 10), 1.4.3 (1, 3, 4, 6, 7). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering.
- Right answers of the `single` questions: a 2, b 2, c 2, d 1. The right answer is the longest option in 1 of 5, without the numbers of question 1 and the designs of question 7.
- Calculations redone: 12.5 % (1); 150 and 900 ms (6); 400, 600, 700 and 8 x 50 = 400 Gb/s for 650 (7).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts), NX-OS 10.6(x): OSPFv2, BGP and BFD chapters (first 100,000 characters of each). Papers: NX-OS high availability, VXLAN EVPN design guide (first 100,000). The vPC guide was read from the PDF that WebFetch stores.
- `curl`: RFC 3623, RFC 5882.

## Doubts

- As the pipeline notes ask, no question depends on a supervisor failure with OSPF or on BFD during a switchover. Question 5 speaks of a supervisor failure in a fixed leaf that has only one, so the switch itself is lost. Question 10 speaks of a first failure of the OSPF process.
- Question 6: the BFD page gives the interval and the multiplier, not the formula. The formula is in the stem.
- Question 8: RFC 3623 has no sentence on missing hellos during the restart. Its list of the events that end the help (section 3.2) doesn't contain them, and its introduction says that the neighbors continue to announce the adjacency.
- Question 9: the RFC gives the order of the actions. The end of the restart is shortened to two of them (calculation, flush of the grace LSAs).

## Chapter to complete / correct

- `17-layer3-redundancy-convergence`, section `graceful-restart`, bullet "**OSPF** (RFC 3623): the restarting router sends a grace LSA with a grace period": add that the grace LSA leaves before a planned restart and is flushed at the end, and that the other LSAs of the router aren't flushed. Question 9 uses it. Source: https://www.rfc-editor.org/rfc/rfc3623.txt
- Same section, after "a helper ends its help, because the frozen table could create a loop.": add that a periodic refresh without a change of content doesn't end the help. Question 8 uses it. Same source, section 3.2.
- No sentence found wrong.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Private files only in the scratch folder.
