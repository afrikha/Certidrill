# FIX-spcor-course-4: correction pass, SPCOR course chapters 41 to 49 and their quizzes

Date: 2026-12-23. 9 chapters completed or made more precise, 7 quizzes changed (answers unchanged). No chapter statement was found wrong; two were too wide (44 `V` of the CFM peers, 48 sharing of the data MDTs). `status: draft`, ids, objectives and section markers unchanged. No bank question was changed: no correction makes one wrong. To hold the length, some low-value wording was shortened, and the IOS XE SSM example of chapter 47 was removed (its three commands are in the table of the same section, except `ip pim sparse-mode`, which is in the PIM-SM section).

Prefixes: `XR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ , `XE/` = https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ , `XEM/` = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/ , `XEIP/` = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/ , `RFC/` = https://www.rfc-editor.org/rfc/

## Changed files: chapters

- `41-l3vpn`: `import route-policy` as second filter after the import route target (IOS XR); route targets at VRF level replaced by those of the address family, and address refused if its family isn't in the VRF (IOS XE); a PE discards the VPNv4 routes that no VRF imports, then uses route refresh; ends of a sham link; no label between two sites on one PE. Sources: `XR/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html`, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mp_l3_vpns/configuration/xe-3s/mp-l3-vpns-xe-3s-book/mp-vpn-ipv4-ipv6.html , `XE/ip-routing/b-ip-routing/m_iro-sham-link-0.html`, `RFC/rfc4364.txt` (4.3, 5), `RFC/rfc4577.txt` (4.2.7)
- `42-shared-services-inter-as-csc`: management VPN (only the PE–CE link gets the second route target) and `additive`; option B without next-hop-self needs a host route to the other ASBR; option AB and IP QoS; labels given by the CSC-CE in the two cases. Sources: `RFC/rfc4364.txt` (9, 12), the routing policy guide above, `XEM/m_mp-vpn-connect-asbr.html`, `XEM/m_mp-vpn-ias-optab.html`
- `43-ethernet-services-vlan-tags`: backup pseudowire (`SB`), control word, access pseudowire, action at the MAC limit, MAC withdrawal, all the tags popped with a BVI. Sources: https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116453-technote-ios-xr-l2vpn-00.html , `XR/l2vpn/configuration/guide/b-l2vpn-cg-asr9000-26xx/implementing-multipoint-layer-2-services.html`
- `44-provider-bridging-ring-oam`: `dot1q tunneling ethertype` on the main interface; wait-to-block timer; EFD, down MEPs only; `V` is reported for a message of a lower level only. Sources: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/lxvpn/command/reference/b-lxvpn-cr-asr9000/ethernet-interfaces-commands.html , https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/l2vpn/l2vpn-config-cisco8000/traffic-engineering--load-balancing--and-protection-for-l2-services-w/g8032-ethernet-ring-protection-switching.html , `XR/interfaces/configuration/guide/b-interfaces-hardware-component-cg-asr9000-26xx/configuring-ethernet-oam.html`
- `45-evpn`: first announcement counts as sequence number 0; place of the ESI label; labels used for aliasing; core isolation; type 5 route and silent hosts. Sources: `RFC/rfc7432.txt` (8.3.1.1, 14.1.2, 15), `RFC/rfc9135.txt` (5.3), `XE/mpls/b-mpls/m-ce-evpn-multihoming.html`
- `46-igmp-mld`: table of four IOS XR settings with defaults (`maximum groups-per-interface`, `robustness-count`, `query-max-response-time`, `query-timeout`); extended list on IOS XE; leave messages ignored with an IGMPv1 member. Sources: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/m-igmp.html , `XEIP/m_imc_customizing_igmp-0.html`, `RFC/rfc2236.txt` (5)
- `47-pim`: Prune (S,G,rpt), DR priority and `sticky-dr`, Assert, protocol 103, Hello interval and hold time, `neighbor-filter`, separate RP address for BIDIR, static RP against embedded RP on IOS XE. Sources: `RFC/rfc7761.txt` (3.6, 4.6.3), `XR/multicast/configuration/guide/b-multicast-cg-asr9k-26xx/Implementing-layer3-multicast.html`, https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/m-pim.html , `XEIP/m_imc_basic_cfg-0.html`, `XE/ip-multicast/b-ip-multicast/m_ip6-mcast-pim-sm-0.html`
- `48-mvpn`: RPF interface when the route leaves through an interface of the VRF; shared data MDTs limited to IOS XE; mLDP is RFC 6388. Sources: `RFC/rfc6037.txt` (5.2), https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-13/configuration_guide/ip_mcast_rtng/b_1713_ip_mcast_rtng_9600_cg/mldp_based_mvpn.html
- `49-qos-services`: three rules of IOS XR (class without an action, policy on the port and the subinterface, counters reset); two-level policers and `child-conform-aware`; base of `police rate percent`; longer queue, tail drops on the present depth; `show policy-map targets`. Sources: `XR/qos/configuration/b-qos-cg-asr9k-26xx/config-mod-qos-service-packet-classification.html`, `XR/qos/configuration/b-qos-cg-asr9k-26xx/config-hierarchical-mod-qos.html`, https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/qos/command/reference/b-qos-cr-asr9k/Congestion_Management_Commands.html , `XE/qos/b-quality-of-service/m_qos-policing.html`, `XE/qos/b-quality-of-service/m_qos-queue_management_and_congestion_avoidance.html`

## Changed files: quizzes

- `42-shared-services-inter-as-csc`, 09 and 10: the need for a label path between the PEs is in the stem. `RFC/rfc4364.txt`
- `44-provider-bridging-ring-oam`, 10: the stem says that a MEP lets frames of a higher level pass. Source: the ASR 9000 Ethernet OAM guide above
- `45-evpn`, 08: RFC 7432 named in the stem. `RFC/rfc7432.txt`
- `46-igmp-mld`, 10: RFC 9777 named in the stem. `RFC/rfc9777.txt`
- `47-pim`, 07 and 09: RFC 7761 named in the stem. `RFC/rfc7761.txt`
- `48-mvpn`, 05: the stem says that all the routers of the customer's PIM domain need the same RP. `RFC/rfc7761.txt`
- `49-qos-services`, 10: the remark on the order of the packets (option d) names RFC 2597. `RFC/rfc2597.txt`

The other questions named in the QZ reports already have the rule or the evidence in the stem (41-09, 43-08, 46-07, 46-09, 48-07, 49-06, 49-09).

## Doubts settled

- C-spcor-8, point 6: the four IOS XE lines are on Cisco pages: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mp_l3_vpns/configuration/xe-16-12/mp-l3-vpns-xe-16-12-book/multiprotocol-bgp-mpls-vpn.html , the sham link page and the IPv4 and IPv6 VRF page above. The bank report found the same with other pages.
- Default `match-any` on IOS XR: "This is the default", https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/qos/command/reference/b-qos-cr-asr9k/Packet_Classification_Commands.html
- Remarks of FIX-spcor-bank-services on chapters 41 and 44: sources noted, and the `V` line corrected.

## Not confirmed / left as is

- `additive` (chapter 42): the guide says that it adds to the existing route targets; it doesn't say in words what happens without it. The chapter says only the first part.
- `import route-policy` without an import route target: the same guide describes an enhancement that makes explicit import route targets unnecessary. Not taught.
- Reuse of data MDTs: found for IOS XE only, on a Catalyst 9600 page. Nothing is said for IOS XR.
- Default burst and default actions of an IOS XR policer; label protocol of the CSC link on IOS XR; default Link OAM mode on IOS XR: not found in the parts read, not changed.
- `embedded-rp` and `show pim df winner`: seen in the CRS reference only, not in the part of the ASR 9000 reference that was read.
- `child-conform-aware`: the guide limits it to some line cards, and the chapter says "if the line card supports it".
- Quiz 41, question 04: IOS XE may add `send-community extended` by itself. The exhibit shows the missing line and the route without a route target, so the answer holds.
- Trust ranking of options A, B and C, and the definition of a partitioned MDT: summaries of the chapters.
- Core isolation: read for IOS XE; the bank report read it for IOS XR in a search extract.
- WebFetch returns extracts, not whole pages.

## Priority for the human review

1. Chapter 49, paragraph on two-level policers.
2. Chapter 47, Assert paragraph and the sentence on static and embedded RP (IOS XE).
3. Chapter 45, labels of the aliasing paragraph and core isolation.
4. Chapter 42, management VPN; quiz 42, questions 09 and 10 (scenarios derived from RFC 4364, no Cisco page shows these faults).
5. Chapter 48, sharing of the data MDTs.

## Checks

- `npm run -s content:validate -- --cert spcor`: 0 problem, 0 warning. `npx tsx factory/check-cert.ts spcor`: 0 problem. `npx tsx factory/check-quiz.ts spcor`: 0 problem, 0 warning.
- Length (`wc -w`): 2,072 to 2,211 words. Chapters 43 (2,208), 45 (2,208), 47 (2,209) and 49 (2,211) are a little above the target of 2,200.

## Access and rules

- Every WebFetch of www.cisco.com was alone in its message. No `curl` to www.cisco.com. No refusal (401, 403, 429 or robot check).
- Two old Cisco addresses (`imc-mvpn-12-4-book/imc_cfg_mc_vpn.html`, `imc-cr-book/imc_s1.html`) returned the support home page instead of the document; the Catalyst 9600 page above was used.
- No instruction addressed to an AI was noticed. No git command, no sub-agent, no page saved in the repository (RFC texts and backup copies are in the private scratch folder).
