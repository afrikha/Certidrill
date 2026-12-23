# QZ-dcit-13-pim-fhrp (2026-12-23)

`content/dcit/quizzes/13-pim-fhrp.yaml`: 10 questions. `check-quiz.ts dcit 13-pim-fhrp`: 0 problem, 0 warning.

- Objectives: 1.1.3 in questions 1, 4, 6 and 9; 1.1.4 in questions 2, 3, 5, 7, 8 and 10.
- Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: a, b, b, c, c, d, d. The right answer is the longest option in 1 of 7.
- Decisions: default SSM entry, meaning of two Active switches, preemption missing, RP loopback without OSPF, third router with another authentication, RP mapping missing on the source's switch, VRRPv2 group shut down with another password, version and group read in the virtual MAC address, order of the multicast checks, ACL written for HSRP version 1.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), each fetch alone in its message: HSRP and VRRP chapters of the unicast guide 10.6(x), PIM chapter of the multicast guide 10.6(x), note 225888, system messages 10.6(1)F (HSRP_ENGINE part).
- RFC 7761, with curl from rfc-editor.org.
- No page refused access, and no page contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits are built by hand with fictional values. The result of `show hsrp brief` (question 2) and the checks of questions 4 and 6 are tables, not outputs.
- Question 6: no page read shows the (S,G) entry of a first-hop switch that has no RP. The stem gives it, together with the empty `show ip pim rp`, and the answer rests on the rule that the RP address must be configured on every router.
- Question 10: the guide gives the multicast addresses of the two versions and UDP port 1985. That an ACL on the SVI drops the hellos comes from the chapter (ACL that blocks UDP 1985), not from a sentence of the guide read today.
- Question 7: the guide says that a new group is disabled and that packets with another authentication string are rejected. Two primaries as the result is VRRP logic; it appears only in the explanation.
- The sentence of the chapter about the VRRP address owner (reported by Q-dcit-1a) isn't used.

## Chapter to complete / correct

- `13-pim-fhrp`, section `vrrp-vpc`, sentence "The owner of the address (priority 255) drops packets sent to the virtual IP itself": already reported by Q-dcit-1a.
- `13-pim-fhrp`, section `hsrp-states`, table row "Both switches are Active", cause "ACL that blocks UDP 1985". To add: version 1 sends its hellos to 224.0.0.2, version 2 to 224.0.0.102, so an ACL written for version 1 blocks version 2 after a migration. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_hsrp.html
- `13-pim-fhrp`, same section, worked case, sentence "0000.0c9f.fxxx belongs to HSRP **version 2**, 0000.0c07.acxx to **version 1** (`0a` is group 10)". To add: version 1 has the groups 0 to 255, version 2 the groups 0 to 4095, and the group is written in hexadecimal. Same source.
- `13-pim-fhrp`, section `multicast-path`: nothing wrong. Question 9 checks the RP right after the path to it, before the source's switch, because its stem goes step by step; the chapter gives the source's switch first (stops 6 and 7). Both orders are possible, so the source's switch isn't in the list of actions.
- No mock-exam question of 1.1.3 or 1.1.4 was found wrong.
