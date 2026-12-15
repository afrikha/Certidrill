# QZ-scor-22-layer2-security — report (2026-12-15)

File: `content/scor/quizzes/22-layer2-security.yaml`, 10 questions, objective 2.3.1 (x10).
Types: 6 single (positions 1-5), 1 ordering (6), 3 multi (7, 9, 10: two "Choose two", one "Choose three"), 1 dragdrop (8). Difficulty 1,1,2,2,2,3,3,3,3,3.
Check: `npx tsx factory/check-quiz.ts scor 22-layer2-security` → 0 problem(s), 0 warning(s), after the candidate reread.

## What each question tests (kept apart from the 28 mock-exam questions of 2.3.1)

1. MAC flooding effect (unknown unicast flooded inside the VLAN only).
2. Storm control default action (filter, no trap, port up).
3. Automatic recovery from a port security err-disable (`errdisable recovery cause psecure-violation`).
4. DAI on a VLAN where DHCP snooping is not enabled (no bindings).
5. `switchport nonegotiate` usable only in access or trunk mode.
6. TrustSec packet flow with inline tagging (classification, CMD propagation, egress enforcement).
7. Starvation with one source MAC and forged chaddr: snooping MAC check drops, port security sees no violation.
8. Which VLAN hopping attack each user-port/trunk configuration still allows.
9. Combined config: gateway ARP dropped on an uplink that is snooping-trusted but not DAI-trusted; protect mode; storm-control default action.
10. STP protection placement (BPDU guard default on PortFast ports, root guard on distribution downlinks, loop guard on the access switch; root guard on the uplinks toward the root is the trap).

## Sources fetched (2026-12-15)

Catalyst 9300 IOS XE 17.15 guides: Port Security; Port-Based Traffic Control; Configuring Dynamic ARP Inspection; Configuring VLAN Trunks; Configuring IEEE 802.1Q Tunneling; Configuring Optional Spanning-Tree Features; Cisco TrustSec Overview; Configuring Security Group ACL Policies. Tech notes 217055 (DHCP snooping on Catalyst 9000) and 10588-74 (root guard). Titles taken from the pages' `<title>`.

## Doubts and choices

- DHCP snooping MAC address verification default is not stated on any fetched page (pipeline note C-scor-3); Q7 states in the stem that `show ip dhcp snooping` reports hardware-address verification enabled, so no answer depends on the default.
- Q4 answer is `ip dhcp snooping vlan 10,20` rather than `... vlan 20`: no fetched page says whether `ip dhcp snooping vlan` adds to or replaces the VLAN list; the listed form is correct either way. `ip arp inspection vlan 10,20` comma syntax confirmed on the DAI page.
- Q10: the STP page says "You cannot enable both loop guard and root guard at the same time" without saying whether per port or per switch; the correct answer puts root guard on the distribution switches and loop guard on the access switch, so it holds under both readings.
- Q9: the DAI page does not mention routers specifically; the answer rests on its statements that static-IP hosts have no binding and that untrusted-interface ARP is checked against bindings (an uplink trusted for DHCP snooping is still untrusted for DAI by default).
- No command-output exhibit was used (only configuration exhibits).

## Chapter remarks (not edited)

- Chapter 22 says an interface opts out of `vlan dot1q tag native` with `no switchport trunk native vlan tag`; neither the 802.1Q tunneling page nor the VLAN trunks page shows that command. Not used in the quiz; FIX-course to confirm.
- Port security page contradicts itself: its violation table shows no syslog/SNMP for `shutdown`, its configuration steps say both are sent. The chapter follows the table; no quiz answer depends on it.
- Storm control: the page states that multicast storm control also blocks routing updates (OSPF), and that 0.0 blocks all traffic; the chapter does not mention these (not tested).
