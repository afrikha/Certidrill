# QZ-dccor-12-pim-fhrp — end-of-chapter quiz, DCCOR chapter 12-pim-fhrp

File: `content/dccor/quizzes/12-pim-fhrp.yaml`, 10 questions `dccor-qz-12-01` to `-10`, English only, all `draft`.
Check (2026-12-15): `npx tsx factory/check-quiz.ts dccor 12-pim-fhrp` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the candidate reread.

- Objectives: 1.1.3 ×6 (01, 04, 05, 07, 08, 10), 1.1.4 ×4 (02, 03, 06, 09).
- Types: single 6 (01-05, 09), dragdrop 1 (06), multi 2 (07 "Choose two.", 10 "Choose three."), ordering 1 (08). Difficulty 1,1,2,2,2,3,3,3,3,3.
- Mock-exam questions read first (12 files `dccor-1a-*` for 1.1.3/1.1.4): no reuse of their decisions (dense mode, BSR listen, DR election/hello, missing local anycast-rp line, SSM range, RP-method matching, HSRP v2 for groups >255/IPv6, VRRP `no shutdown`, VRRP owner 255, vPC FHRP forwarding/use-bia/BFD, HSRP v2 MAC decoding, preempt on the tracking peer).

## Sources fetched (2026-12-15)

- NX-OS 10.6(x) Multicast Routing guide, Configuring PIM and PIM6 (feature pim, IGMP auto-enabled, register-source text, Register-Stop cases, Anycast-RP procedure "including the local router", BSR/Auto-RP syntax, feature pim6 / ipv6 pim sparse-mode).
- NX-OS 10.6(x) VXLAN guide, Configuring the Underlay (spine Anycast-RP pattern; `show ip mroute` layout used for the exhibit of 04, copied line for line with my addresses).
- NX-OS 10.6(x) Unicast Routing guide, Configuring HSRP (group enabled when the VIP is set, attributes before the VIP, preempt only with higher priority, track decrement default 10, v1/v2 addresses, default text authentication) and Configure VRRP (defaults table: preemption enabled, 1 s advertisements; 224.0.0.18; BFD for VRRP; VRRPv3 IPv4/IPv6, no BFD, no stateful switchover, VRRPv2 unavailable when VRRPv3 is used).
- NX-OS 10.6(x) Interfaces guide, Configuring vPCs (dual DR / proxy DR, forwarder election with vPC primary tie-break, pre-build-spt, SVI adjacency limits, default FHRP/PIM timers).
- RFC 7761 (PIM-SM phases one and two: "normally" an (S,G) Join from the RP, then Register-Stop) and RFC 2281 (HSRP; read to confirm that preemption needs a strictly higher priority).

## Doubts and choices

- 09: the HSRP tie-break by IP address is not in the NX-OS guide (RFC 2281 has it). The exhibit gives N9K-1 the higher interface address so that the answer holds whatever the tie-break; the answer rests on the documented default decrement (10) and on "preempt ... if it has a higher priority than the current active router".
- 08: Cisco's PIM guide words the second Register-Stop case as "the RP has joined the SPT to the source but has not started receiving traffic", RFC 7761 says the RP sends it once native packets arrive. The sequence used (RP (S,G) Join, then Register-Stop) is valid under both; the explanation does not depend on the exact trigger.
- 03: the guide states the rule (attributes before the virtual IP) but not exactly what happens on the wire when MD5 authentication differs; the explanation stays at "messages would not match". The guide's own example spells `authenticate md5 key-chain` while its procedure has `authentication md5 key-chain`; the question uses the procedure form.
- Doubtful Cisco statements avoided: `ip pim spt-threshold infinity` with vPC (PIM guide says supported on Cloud Scale vPC, vPC guide lists it as unsupported, the PIM guide also says the shared-tree feature is not supported on vPCs); the PIM guide's self-contradictory Anycast-RP example (pipeline decision) — 10 relies on the VXLAN underlay pattern and the procedure sentence only; VRRPv3 configuration commands (`feature vrrpv3`, `vrrpv3 <n> address-family`) do not appear in the fetched 10.6 VRRP page, so no question uses them; the VRRPv3 preemption default is not documented.
- Chapter remarks (not edited): the chapter gives VRRPv3 commands that the fetched VRRP 10.6 page does not show; the VRRP page gives the VRRP group range as 1–255 (the chapter does not state it). No chapter statement found wrong.
