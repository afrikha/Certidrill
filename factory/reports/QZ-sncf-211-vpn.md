# QZ-sncf-211-vpn — end-of-chapter quiz, SNCF, chapter `211-vpn`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/211-vpn.yaml`, objective 2.5.4, all `status: draft`. Types: 6 single, 3 multi, 1 dragdrop.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Dynamic VTI: one virtual access interface for each session |
| 2 | single | 1 | Full tunnel by default |
| 3 | single | 2 | "No Active Data" on a policy-based tunnel without traffic |
| 4 | single | 2 | LDAP attribute map without a RADIUS server |
| 5 | single | 2 | Policy-based routing over two static VTIs, by jitter |
| 6 | dragdrop | 3 | Attribute precedence and two DAP records applied to four users |
| 7 | single | 3 | PAT rule with destination interface any that also translates VTI traffic |
| 8 | multi | 3 | Partner traffic to inspect: bypass option and source zone of the rule |
| 9 | multi | 3 | Dynamic VTI hub in a user-defined virtual router: IKE version, borrowed address, VTI address sent to peers |
| 10 | multi | 3 | Remote access design: cluster, load balancing of HA pairs, virtual router, SAML against ECMP |

Check: `npx tsx factory/check-quiz.ts sncf 211-vpn`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message)

10.x device guide: `secure-connections-s2s`, `secure-connections-remote-access`, `secure-connections-dap`, `network-policies-nat`, `routing-vrf`, `routing-policy-based`, `ha-scale-high-availability`. Security Cloud Control guide, `secure-connections-ravpn` (its RADIUS appendix was not reached). Device Manager guide 7.0, `fptd-fdm-ravpn`. No access refusal; one guessed address (`routing-virtual-routers.html`) was 404. WebFetch returns the answer of a small model with short quotes, not the raw page, and the end of the longest pages was not served.

## Doubts

1. **Q6**: the Banner1 attribute (15) and the filling of missing attributes were read in the Device Manager guide 7.0, because the RADIUS appendix of the 10.x guide was not served. A more recent page would be a better second reference.
2. **Q6**: "Terminate after a record with Continue ends the session" follows from the definitions of the two actions; no page read gives this example.
3. **Q7**: the NAT page says that a rule for VTI traffic must use any. That an existing PAT rule with any therefore translates VTI traffic is deduced.
4. **Q8**: the source zone of decrypted policy-based traffic (zone of the interface where the tunnel ends) was not found word for word on the pages read. The chapter and the bank state it for remote access VPN.
5. **Q10**: Cisco says separately that HA pairs can join a load balancing group and that remote access users don't reconnect after a failover. The combination is deduced.
6. The exhibits are summaries written for the quiz, not screens. The format of `show nat detail` follows `sncf-2d-nat-exemption-zero-hits`.
7. Page titles of the references: the ones already used in the SNCF bank, or shown by the search results (Device Manager guide).

## Mock-exam questions

No factual error found in the 11 questions of objective 2.5.4. Q6 applies the precedence that `sncf-2d-vpn-attribute-precedence` asks to put in order; the decision is different.

## Chapter to complete / correct

Chapter `211-vpn` (`content/sncf/course/chapters/211-vpn.en.md`).

S2S = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/secure-connections-s2s.html
RA = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/secure-connections-remote-access.html
DAP = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/secure-connections-dap.html
VRF = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/routing-vrf.html
PBR = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/routing-policy-based.html

1. **To correct**, section `ravpn-traffic-scale`, "Do not start with the connection profile: check first whether a DAP record or a RADIUS or LDAP attribute, which have priority, assigns another value.": the settings the DAP page gives for a record are an action, a user message, a network ACL and Secure Client custom attributes. It doesn't mention DNS servers, so a DAP record isn't a likely cause of wrong DNS servers. Keep RADIUS and LDAP, or change the example to an ACL. Source: DAP.
2. **To check**, section `ravpn-traffic-scale`, "A VTI cannot be the access interface.": the part of RA that was read doesn't mention VTI; it only says that the interface group or security zone must be of type Routed. No question depends on it. Source: RA.
3. **To complete**, section `vti-hub-spoke`, "a **routing protocol** over the tunnel: BGP, OSPF or EIGRP (EIGRP for IPv4 only).": in a user-defined virtual router, only BGP and OSPFv2 are available. Sources: S2S, VRF.
4. **To complete**, section `vpn-verification`, table row "| No Active Data | Often a policy-based tunnel that has carried no traffic yet |": route-based VPNs deployed with errors also appear in this state. Source: S2S.
5. **To complete**, section `vpn-redundancy`, table row "| Choice by application or link quality | Policy-based routing with the VTIs as egress interfaces |": only static VTIs can be egress interfaces, not dynamic ones, and path monitoring on a VTI needs the peer address (no Auto option). Source: PBR.
6. **To complete**, section `ravpn-traffic-scale`, "it shares load, it does not preserve state.": high availability pairs can be members of a load balancing group, which gives both (tested in Q10). Members must be in the same place. Source: RA.
7. **To complete**, section `ravpn-traffic-scale`, "**Addresses** come from the AAA server, then DHCP, then a local pool.": only a RADIUS server can supply addresses, not AD or LDAP. Source: RA.
8. **To complete**, section `ravpn-design`, "When several DAP records match, the device aggregates them": records are evaluated by priority, the lowest number first; DAP isn't supported on a cluster or in multi-instance mode. Source: DAP.
9. **To complete**, section `vpn-nat-access-control`, table row "| Route-based (VTI) | The traffic leaves by the VTI, not by outside, so an inside-to-outside rule does not match it. …": add the reverse trap, a PAT rule whose destination interface is any also matches VTI traffic (tested in Q7, deduced, see doubt 3). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/network-policies-nat.html
