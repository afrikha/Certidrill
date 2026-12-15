# C-enarsi-4 — course ENARSI, chapters 23, 31, 32, 33 (EN only)

Checker: `npx tsx factory/check-cert.ts enarsi 23-dmvpn-ipsec-spoke-to-spoke 31-aaa 32-acls-ipv6-filters-urpf 33-copp` → `course problems (your chapters): 0`. The remaining problems are chapters of other tasks that are not written yet, plus objectives they cover. No `.fr.md` files, following BRIEF-EN-ONLY. course.yaml was not changed.

| Chapter | Objectives | Prose words (code blocks excluded) |
| --- | --- | --- |
| 23-dmvpn-ipsec-spoke-to-spoke | 2.3.3, 2.3.4, 2.3.5 | 2,201 |
| 31-aaa | 3.1.1 | 1,773 |
| 32-acls-ipv6-filters-urpf | 3.2.1, 3.2.2, 3.2.3 | 1,887 |
| 33-copp | 3.3.1 | 2,060 |

## Sources fetched (2026-12-15)

- IOS XE 17 Security VPN guide: DMVPN; DMVPN summary maps; DMVPN spokes behind NAT; FlexVPN/IKEv2; IPsec; IKE; IPsec VTI.
- IOS XE 17 Security VPN guide: AAA authentication, authorization and accounting; TACACS+; RADIUS; AAA dead-server detection.
- IOS XE 17 Security VPN guide: ACL overview; ACL sequence numbering; IPv6 ACLs.
- IOS XE 17 IP Addressing guide: NHRP; NHRP shortcut switching enhancements for DMVPN; IPv6 uRPF.
- IOS XE 17 IP Routing guide: Unicast RPF; uRPF ACL support; BGP dynamic neighbors; EIGRP scalability for DMVPN.
- IOS XE 17 QoS guide: Control Plane Policing (17.x and ASR 1000 versions).
- Tech notes: "Troubleshoot DMVPN Issues" (111976) and "Harden IOS Devices" (13608-21).
- Catalyst 9300 17.15 security guide: TACACS+, RADIUS, IPv4 ACLs, IPv6 ACLs, CoPP.
- Command references:
  - Security: `tacacs server`, `tacacs-server timeout`, `test aaa group`, `ip verify unicast source reachable-via`, `ip tacacs source-interface`.
  - Debug: `debug aaa authentication`, `debug aaa authorization`.
  - IPv6: implicit ND entries, `show ipv6 interface`, `show ipv6 traffic`.
  - QoS: `police`, `police rate (control-plane)`.
- RFCs 2865, 3704, 3948 and 8907.

## Decisions

- **Exhibits.** Every command-output exhibit copies a layout seen on a fetched Cisco page:
  - `show crypto ipsec sa peer`
  - EIGRP `%DUAL-5-NBRCHANGE`
  - `show ip bgp summary` with dynamic neighbors
  - `show ip route nhrp`
  - `show dmvpn`
  - `debug aaa authentication` and `debug aaa authorization`
  - `show time-range` and `show ip access-lists`
  - `%SEC-6-IPACCESSLOGP`
  - `show ipv6 access-list`
  - `show cef interface` (the uRPF ACL page)
  - `%CP-5-FEATURE`
  - `show policy-map control-plane` (the 17.x CoPP page; police in bps)

  Everything else is described in prose.
- **Ch. 23 uses IKEv2.** It has a wildcard keyring and `match identity remote address 0.0.0.0`. I did not verify IKEv1 `hash sha256` syntax, so I left it out.
- **Ch. 33 uses numbered ACLs (110/120/130).** The output layout I saw shows `Match:access-group 101`. I did not see how a named ACL appears, so I used numbers.
- **Left out because not verified:**
  - RADIUS timeout and retransmit defaults
  - `debug tacacs`
  - IKEv2 SA state names
  - the `eq snmp` and `eq ssh` keywords (port numbers are used instead)
  - a router `show policy-map control-plane` output with a pps policer

## Doubts

- **IPv6 ACL implicit entries.** The IOS IPv6 command reference gives implicit `permit icmp any any nd-na` / `nd-ns` before the implicit deny. The IOS XE 17 IPv6 ACL guide says the ASR 1000 has no implicit permits. The chapter gives both.
- **RADIUS default ports.** The Catalyst 9300 guide gives 1645/1646 as defaults; RFC 2865 assigns 1812/1813. The chapter tells the reader to set the ports explicitly and make them match the server. Ch. 31 also cites RFC 2866 for accounting port 1813; I did not fetch that RFC.
- **DMVPN IPsec profile prompt.** The DMVPN guide shows `(config-crypto-map)#` and the VTI guide shows `(ipsec-profile)#`. The chapter uses `(ipsec-profile)#`.
- **`show dmvpn` "IKE" state.** I read its meaning from the context of the tech note, not from a field table.
- **Transport versus tunnel mode.** The DMVPN smart-defaults table lists the default transform set as "Tunnel", while the text recommends transport (required behind NAT). The chapter configures `mode transport` explicitly.
- **`ip nhrp shortcut`.** It is a smart default whose state depends on multipoint versus point-to-point. The chapter shows it configured explicitly.
- **OSPF priority on spokes.** `ip ospf priority 0` on spokes (OSPF broadcast in phase 2) comes from the troubleshooting tech note, not the configuration guide.
- **CoPP actions.** The 17.x CoPP page says only `police` and `set` are supported, but its own examples, and the hardening note, use `drop` in a class. The chapter polices only.
- **CoPP police rates.** The rates in ch. 33 (1000/10/200 pps, 32 kbps) are examples labelled as placeholders, not Cisco recommendations.
- **Ch. 33 Catalyst command.** The command is written `show platform hardware fed switch 1 qos que stats internal cpu policer`, as in the syntax line of the 9300 guide.
