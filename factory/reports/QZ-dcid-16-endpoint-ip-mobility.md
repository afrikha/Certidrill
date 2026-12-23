# QZ-dcid-16-endpoint-ip-mobility: end-of-chapter quiz, DCID, chapter 16

File: `content/dcid/quizzes/16-endpoint-ip-mobility.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 16-endpoint-ip-mobility`: 0 problem, 0 warning.

- Objectives: 1.3.1 (1, 5, 6, 7), 1.4.1 (2, 3, 4, 8, 9, 10). Types: 5 single, 4 multi, 1 dragdrop.
- Right answers of the `single` questions: a 1, b 1, c 2, d 1. The right answer is the longest option in 1 of 4 (a tie), without the numbers of question 3.
- Calculations redone: 12 ms x 40 = 480 ms (3); 500, 1,600 and 2,100 host routes (9).

## One sentence of the chapter is out of date

The chapter says that HSRP and the anycast gateway can't coexist for the same subnet. The NX-OS 10.6(x) guide has a chapter on this coexistence during a migration (see below). No question of this quiz depends on it. Chapter 110 and two mock-exam questions repeat the old rule.

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): VXLAN BGP EVPN chapter of NX-OS 10.6(x) (first 100,000 characters), coexistence of HSRP and anycast gateway, 10.6(x); Multi-Site paper; Multi-Site and service nodes (characters 0 to 200,000 of 313,000); ACI Multi-Site (characters 100,000 to 200,000); VXLAN EVPN design guide (first 100,000). The vPC guide was read from the PDF that WebFetch stores.
- `curl`: RFC 7432, RFC 9135.
- WebSearch: address of the coexistence chapter.

## Doubts

- Release 10.2(3) as the start of the coexistence comes from a search extract, not from the page.
- Question 5: the vPC guide (2021, Nexus 7000) recommends the BPDU filter on the vPC between data centers. That broadcast still crosses the link follows from the filter, which concerns only BPDUs.
- Question 9: the ACI paper also mentions host routes only for the endpoints that have left their home site. The options state which subnets get host routes, so this variant doesn't create a second right answer.
- Questions 3 and 8: the detour through the gateway is calculated from the topology in the stem.

## Chapter to complete / correct

- `16-endpoint-ip-mobility`, section `gateway`, sentence "HSRP and the anycast gateway **can't coexist for the same subnet**. A migration therefore has a date on which each subnet changes its gateway.": out of date. The guide describes both gateways active for the same VLAN during a migration, with the same gateway IP and MAC addresses, a port of type external on the border leaf and a separate address on its SVI. The HSRP side is removed at the end. Write that the coexistence is a migration tool, not a permanent design, and that the older paper excludes it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-default-gateway-coexistence-of-hsrp-and-vxlan-evpn.html
- Same chapter, section `key-points`, sentence "It can't share a subnet with HSRP.": same correction, same source.
- `110-interconnection-vxlan-evpn`, sentence "Cisco's paper says that an HSRP gateway and an anycast gateway can't coexist for a subnet: move the gateway of each subnet in one step.": same source. The page doesn't mention Multi-Site border gateways, so keep the rule of the paper for them and say so.
- Mock-exam questions to review with the same source: `dcid-1d-dci-order-legacy-migration` (its explanation: "the two types of gateway can't serve the same subnet"; its distractor: "Run HSRP and the anycast gateway together for each stretched subnet") and `dcid-1d-dci-legacy-gateway` (its explanation: "can't coexist for a stretched subnet"; its option b).
- `16-endpoint-ip-mobility`, section `ingress`, bullet "Announce them **only for stretched subnets**.": add that ACI can limit host routes to the endpoints that have left their home site. Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Private files only in the scratch folder.
