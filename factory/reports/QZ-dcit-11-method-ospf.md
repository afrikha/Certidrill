# QZ-dcit-11-method-ospf (2026-12-23)

`content/dcit/quizzes/11-method-ospf.yaml`: 10 questions, objective 1.1.1. `check-quiz.ts dcit 11-method-ospf`: 0 problem, 0 warning.

- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: a, b, b, c, d, d. The right answer is never the longest option.
- Decisions: normal FULL and 2-WAY states, IPv6 address missing for OSPFv3, NSSA, causes excluded by EXSTART, area type, IPsec precedence, causes of unused prefixes, graceful isolation of a spine, MTU of a Layer 2 switch in the path.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), each fetch alone in its message: OSPFv2 and OSPFv3 chapters of the unicast guide 10.6(x), note 116422.
- RFC 2328 and RFC 4552, with curl from rfc-editor.org.
- No page refused access, and no page contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits are built by hand from the layouts of the chapter, with fictional values. The checks of question 10 are a table, not an output.
- Question 6: the drop of a hello with another stub setting comes from RFC 2328, 10.5 (E-bit). Note 116422 lists the area type as a cause of a missing neighbor. The OSPFv2 guide, in the extracts read, doesn't say that all routers of the area must have the same setting (also used in the explanation of question 4).
- Question 7: the guide gives the order of precedence (interface, area, process) and the syntax. That both ends need the same SPI, algorithm and key comes from RFC 4552, not from a sentence of the guide. KEY-A and KEY-B replace the 32-character keys.
- Question 9: the guide advises not to save the configuration of a router that is isolated with `max-metric`, because it still advertises the maximum metric after a reload. The scenario uses this effect on purpose, and the stem says that the configuration is the same after the reload.
- Question 10: the loss of the large packets is given in the stem (capture and pings), so the answer doesn't depend on a deduction. The note names an MTU problem of the path among the causes of EXCHANGE.

## Chapter to complete / correct

- `11-method-ospf`, section `ospf-mtu-case`: nothing wrong. To add, one line: two equal interface MTUs don't exclude an MTU problem, because a Layer 2 switch in the path can have a lower one; `mtu-ignore` then changes nothing. Source: https://www.cisco.com/c/en/us/support/docs/switches/nexus-7000-series-switches/116422-technote-ospf-00.html ("broken unicast", MTU).
- `11-method-ospf`, section `ospfv3`, sentence "Authentication and encryption use IPsec, set on the process, the area or the interface; the interface setting wins": add that the area setting wins over the process setting. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-n9k-configuring-ospfv3-93x.html
- No mock-exam question of 1.1.1 was found wrong.
