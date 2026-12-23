# C-dcit-1 — COURSE, DCIT (300-615 v1.2), English only (2026-12-23)

Files written in `content/dcit/course/chapters/`: `00-getting-started.en.md`, `11-method-ospf.en.md` (1.1.1), `12-mp-bgp.en.md` (1.1.2), `13-pim-fhrp.en.md` (1.1.3, 1.1.4). `wc -w`: about 2,000, 2,145, 2,105 and 2,165. `npx tsx factory/check-cert.ts dcit 00-getting-started 11-method-ospf 12-mp-bgp 13-pim-fhrp`: 0 problem.

## Rule slip

**Once**, a www.cisco.com fetch (OSPFv2 guide, end of the page) was sent in the same message as another fetch (rfc-editor.org, RFC 2328). The rule was one Cisco fetch alone per message. Seen at once; every other www.cisco.com fetch was alone. No effect on the facts. No git command, no sub-agent.

## Sources (fetched 2026-12-23)

WebFetch returns extracts, not full pages: check a quote before copying it.

Base `UNI` = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/

- NX-OS 10.6(x) unicast guide: `UNI` m_configuring_ospfv2.html, m-n9k-configuring-ospfv3-93x.html, configuring-bgp.html, m_configuring_hsrp.html, m_configuring_vrrp.html.
- Advanced BGP, 10.2(x) (multihop, `allowas-in`, `maximum-prefix`, `next-hop-self all`): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/102x/configuration/Unicast-routing/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide-release-102x/m-n9k-configuring-advanced-bgp-102x.html
- PIM, 10.6(x): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/multicast/cisco-nexus-9000-series-nx-os-multicast-routing-configuration-guide-106x/m-configuring-pim-and-pimm6.html
- IGMP, 10.5(x) (my guess of the 10.6 address answered 404): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/105x/configuration/multicast/cisco-nexus-9000-series-nx-os-multicast-routing-configuration-guide-105x/m_configuring_igmp.html
- VXLAN BGP EVPN, 10.6(x): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_bgp_evpn.html
- Troubleshooting guide: 10.6(x) m-overview.html and m-troubleshooting-routing.html (base `N9K-TS` of R-cisco-26); 10.4(x) tools and methodology: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-104x/m-troubleshooting-tools-and-methodology.html
- Log messages: OSPF, BGP, PIM https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/102x/system-messages/n9k-syslog-routing-10-2-2-f.html ; HSRP https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/system-messages/n9k-syslogs-10-6-1-f.html
- Tech notes: OSPF states 116422; OSPF database 7112 (IOS); BGP basics on Nexus 220604; BGP and MTU 116377 (IOS); `disable-peer-as-check` 214619; Auto-RP on Nexus 9000 225888; vPC enhancements 217274; HSRP over a DCI 118934.
- RFC 2328, 5340, 4271, 4456, 4486, 6286, 2385, 5492, 2281, 3768, 9568, 7761.

Layouts of the exhibits: `show ip ospf neighbors` (note 217274), BGP summary and neighbor lines (220604), `show ip pim neighbor` and `show ip mroute` (225888). Addresses, timers and counters are mine. `show hsrp brief` is given as a table: no page read shows its output when both switches are Active.

## Doubts (no question may depend on these)

1. **OSPF, which end is in EXSTART and which in EXCHANGE** with different MTUs: the note says one of each. The case (larger MTU in EXCHANGE) follows RFC 2328, 10.6; no NX-OS page says it. Give both MTUs.
2. **OSPF log messages** are those of the 10.2(2)F reference. In the extracts, no message for a wrong hello timer, mask or MTU; that doesn't prove that none exists.
3. **OSPF network type mismatch** (LSA present, no route) comes from an IOS note, which doesn't show the neighbor state.
4. **BGP session without an address family**: the guide says that the session doesn't come up. No page read names the state; "Idle" is the usual reading. Don't ask for the state.
5. **`capable peers` lower than `config peers`** as proof of a family missing on the peer: reading of the counter, not a sentence of a page. Show the configuration too.
6. **`update-source` missing on one end only**: the other end may still open the session. A question must show it missing on both ends, or show the address refused.
7. **`as-override`** in place of `disable-peer-as-check` plus `allowas-in`: the guide describes the replacement of the AS number, not the interaction with the NX-OS check. Not in the chapter; never use it as a wrong option in this scenario.
8. **"Last AS in the path"**: wording of note 214619 (Nexus 7000, NX-OS 7.3). Use a path with a single AS.
9. **`allowas-in`**: one guide prints `allowas in`, the VXLAN guide `Allowas-in`. The chapter uses `allowas-in`.
10. **BGP flap caused by the MTU**: from an IOS note. The remark that TCP holds back the keepalives behind a lost update is TCP logic, not a quote.
11. **RPF interface without a PIM neighbor**: the guide says it can be selected and that traffic is dropped if the upstream router has no PIM. The `RPF nbr` value shown in this case is an assumption.
12. **Auto-RP priority**: note 225888 contradicts itself. Not taught.
13. **VRRP advertisement interval**: the discard is RFC 3768 (VRRPv2). RFC 9568 (VRRPv3) only recommends a check and a log entry. The NX-OS guide says nothing: ask it only for VRRPv2, and name the RFC rule.
14. **HSRP default hello and hold timers**: still not found in the 10.6 guide (see C-dccor-1); none given.
15. **Chapter 00, keepalive down and traffic continues**: same reading of the vPC guide as C-dccor-1. Question count per exam is Certidrill's hypothesis.

No page refused access. No instruction addressed to an AI was seen in the extracts.
