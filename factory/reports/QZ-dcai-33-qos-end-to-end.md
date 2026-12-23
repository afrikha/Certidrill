# QZ-dcai-33-qos-end-to-end — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/33-qos-end-to-end.yaml`, objective 3.1.3: 7 single, 1 dragdrop, 2 multi. The correct option is the longest in none of the 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- NX-OS 10.6(x) QoS guide, read with WebFetch (one call for each message, extracts): Modular QoS CLI, classification, marking, queuing, network QoS, priority flow control, monitoring of QoS statistics.
- Everpure AI POD deployment guide, characters 0 to 100,000 of 318,386.
- One guessed address of the PFC chapter answered 404; the correct one came from the course. No site refused access.

## Doubts

1. All exhibits are invented from documented commands. Counters are summary tables, not device output. Nothing was tested on a switch.
2. Question 4: the way the bandwidth of an empty queue is shared is not written in one sentence in the extracts. The stem gives the rule. Figures recomputed by script (624, 468, 480, 640 Gbps).
3. Question 7: first-match order and "permit and deny are ignored" come from the guide but are not in the chapter, so the exhibit gives both rules.
4. Question 10: a pause frame stops only the priority that it names (given in the stem). The consequence of a priority mismatch between two switches follows from this rule. The guide says that the PFC priority "should match" the qos-group, "although not required", and forbids cross-mapping on the 9800 series only: the exhibit names Nexus 9300.
5. The number of no-drop classes, `match-all` and the ECN threshold values are not tested.

## Chapter to complete / correct

`33-qos-end-to-end`: no error found. Optional additions:

- Section `classification`, after "**`match-all` behaves like `match-any`** in a `type qos` class map.": classes are compared in the order of the policy map and the first match wins, so a general ACL class goes last. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-mqc.html
- Same section, row "`match access-group name …`": the keywords `permit` and `deny` are ignored for class matching, so a `deny` line does not exclude traffic. …/configuring-classification.html (same guide)
- Section `complete-policy`, "The guide does not require the PFC CoS to be the same number, but advises it.": on the Nexus 9800 series, the two must be the same. …/m-configuring-priority-flow-control.html (same guide)
- Section `classification`, "An untagged packet marked 24 crosses the switch…": the word "untagged" matters. The marking chapter says that tagged packets are classified by their CoS by default. …/configuring-marking.html (same guide)

No mock-exam question found wrong. No git command, no sub-agent.
