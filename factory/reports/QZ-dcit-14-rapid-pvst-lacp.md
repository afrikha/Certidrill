# QZ-dcit-14-rapid-pvst-lacp (2026-12-23)

`content/dcit/quizzes/14-rapid-pvst-lacp.yaml`: 10 questions. `check-quiz.ts dcit 14-rapid-pvst-lacp`: 0 problem, 0 warning.

- Objectives: 1.2.1 in questions 1, 4, 5, 6 and 9; 1.2.2 in questions 2, 3, 7, 8 and 10 (question 10 also uses the spanning tree output).
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: a, b, b, c, d, d. The right answer is the longest option in 2 of 6.
- Decisions: normal alternate port, passive on both sides, hot standby, automatic recovery of root guard, two forms of BPDU filter, dispute and direction of the fault, incompatible native VLAN and MTU, actions for five LACP findings, search for the source of topology changes, individual ports blocked by spanning tree.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), each fetch alone in its message: Rapid PVST+ and STP extensions chapters of the Layer 2 guide 10.6(x), Troubleshooting STP 10.6(x), Port Channels chapter of the interfaces guide 10.6(x), note 221051, system messages 10.6(1)F (STP part).
- No page refused access, and no page contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits are built by hand from the layouts of the chapter, with fictional values. The log line and the counters of question 6 are a summary, not an output.
- Question 10: no page read describes individual ports in the spanning tree. The exhibit shows the result (`(I)`, then one port `Root FWD` and one `Altn BLK`), so the answer doesn't depend on a deduction.
- Question 6: the mechanism comes from the Rapid PVST+ guide (root bridge whose BPDUs are lost toward the neighbor). It is the opposite direction of the mock-exam question `dcit-1a-stp-bridge-assurance-one-way`.
- Question 8: the meaning of flag `M` comes from the chapter; C-dcit-2 saw it in search extracts only. The target also gives the member that is down.

## Chapter to complete / correct

- `14-rapid-pvst-lacp`, section `stp-evidence`, table row `STP-2-DISPUTE_DETECTED`, "perhaps it does not hear us": confirmed. To add: the system messages reference advises `show spanning-tree inconsistentports` and then finding why the device on the port receives no BPDU. The dash in the `Mark` column can stay. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/system-messages/n9k-syslogs-10-6-1-f.html
- `14-rapid-pvst-lacp`, section `lacp-symptoms`, table row "One member suspended, but LACPDUs arrive", evidence "Speed, duplex, MTU, port mode or VLANs differ from the bundle": the guide also lists flow control, storm control, SPAN use and media type. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_port_channels_93x.html
- No mock-exam question of 1.2.1 or 1.2.2 was found wrong.
