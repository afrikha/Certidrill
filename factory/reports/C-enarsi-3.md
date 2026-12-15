# C-enarsi-3 — course chapters 18, 19, 21, 22 (enarsi, English only)

Files: `content/enarsi/course/chapters/18-bgp-neighbors-route-reflectors.en.md`, `19-bgp-path-selection-policies.en.md`, `21-mpls-l3vpn.en.md`, `22-dmvpn-mgre-nhrp.en.md`. No `.fr.md` file. Nothing else edited (no course.yaml, objectives or other chapter touched).

Objectives: 18 → 1.11.1, 1.11.2, 1.11.4; 19 → 1.11.3, 1.11.5; 21 → 2.1.1, 2.2.1; 22 → 2.3.1, 2.3.2.

Checks (2026-12-15): `npx tsx factory/check-cert.ts enarsi 18-bgp-neighbors-route-reflectors 19-bgp-path-selection-policies 21-mpls-l3vpn 22-dmvpn-mgre-nhrp` → course problems (your chapters): 0; `npm run content:validate -- --cert enarsi --course --chapters …` → 0 problem(s) for these chapters (the remaining "all chapters" problems are chapters other agents have not written yet). Words (`wc -w`, whole file): 18 = 2,191; 19 = 1,931; 21 = 2,043; 22 = 1,864. Prose only (code excluded): 1,895; 1,718; 1,729; 1,585.

## Sources fetched (2026-12-15)

- IP Routing BGP Configuration Guide, IOS XE 17.x: "Cisco BGP Overview", "Configuring a Basic BGP Network", "BGP 4", "BGP Support for 4-byte ASN", "Removing private AS numbers", "Configuring BGP Neighbor Session Options", "BGP Soft Reset", "BGP Next Hop" — https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/ (pages m_irg-overview-0, m_irg-basic-net-0, m_irg-bgp4, m_irg-4byte-asn, m_irg-remove-as-0, m_irg-neighbor-0, m_irg-soft-config, m_irg-next-hop-0). Output layouts used: `show ip bgp summary`, `show ip bgp prefix`, `show ip bgp neighbors`.
- Cisco IOS IP Routing: BGP Command Reference (neighbor M–N): `next-hop-self [all]`, `remove-private-as [all [replace-as]]`, `ebgp-multihop`, `ttl-security`, `password`, `soft-reconfiguration`, peer groups.
- Catalyst 9300 IOS XE 17.14 Routing Configuration Guide, "Configuring BGP": https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/rtng/b_1714_rtng_9300_cg/configuring_bgp.html (defaults table, prefix lists, well-known communities, route reflectors, `show ip bgp neighbors ... received-routes|routes|advertised-routes`).
- Tech notes: "BGP Best Path Selection Algorithm" https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html; "Examine Border Gateway Protocol Case Studies" https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html (weight, local preference, MED, communities, regex, filters, backdoor).
- RFC 4271, 4456, 6793, 6996, 2918 (rfc-editor.org).
- MPLS Configuration Guide IOS XE 17.x: "MPLS on Cisco Routers", "MPLS Label Distribution Protocol" (m_mp-mpls-cisco-rtrs, m_mp-ldp-overview); MPLS Command Reference (mp-m2: LDP hello/holdtime defaults, transport address); "MPLS Layer 3 VPN" and "Introduction to MPLS", Catalyst 9000 MPLS guide; IP Switching "VPN" page with `show ip bgp vpnv4 all labels`.
- Tech note "Verify MPLS Layer 3 VPN Forwarding" https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/220921-verify-mpls-layer-3-vpn-forwarding.html (layouts used: `show mpls forwarding-table`, `show mpls ldp bindings`, `show bgp vpnv4 unicast all`, `mpls labels in/out`).
- RFC 3031, 3032, 5036, 4364, 5462.
- Security VPN Configuration Guide IOS XE 17.x, "Dynamic Multipoint VPN": https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html (hub/spoke config, keepalives not supported, bandwidth 9, MTU/MSS, 16.3 defaults, `show dmvpn` layout, syslog messages).
- IP Addressing Configuration Guide IOS XE 17.x, "Configuring NHRP" and "Shortcut Switching Enhancements for NHRP in DMVPN Networks" (m_config-nhrp-0, m_nhrp-switch-enhancemts-dmvpn-0): registration retransmissions, network ID, tunnel key, phases, `show ip nhrp` layout, H routes AD 250.
- IP Addressing Command Reference (ipaddr-i4): `ip nhrp nhs` (15.1(2)T one-line `nbma ... multicast` form), `ip nhrp authentication` (8 characters), `ip nhrp holdtime`, `ip nhrp redirect`.
- Tech note "Troubleshoot DMVPN" https://www.cisco.com/c/en/us/support/docs/security/dynamic-multipoint-vpn-dmvpn/111976-dmvpn-troubleshoot-00.html (`show ip nhrp nhs detail` states, NHS configured with the NBMA address).

## Doubts and choices

- **NHRP holdtime default** (chapter 22): the command reference says 7200 s, the NHRP configuration guide says 600 s since 16.2.1 (2400 s before) and the smart-defaults page says 600. Not stated in the chapter; only the 300–600 s recommendation is given. The registration interval is described in the guide as one-third of the holdtime in one place and differently elsewhere: the chapter only says "periodically" and names `ip nhrp registration timeout`.
- **NHRP max-send default**: command reference says 100 packets per 10 s, the DMVPN guide's `show ip nhrp traffic` sample shows 10000 Pkts/10 Sec. Not used in the chapter.
- **Private 2-byte ASN range**: RFC 6996 and the BGP overview say 64512–65534 (65535 reserved); the `remove-private-as` command reference says 64512–65535. The chapter uses 64512–65534.
- **Synchronization**: tech note 13753-25 says disabled by default since 12.2(8)T; the Catalyst 9300 guide still describes it as enabled by default (legacy text). The chapter says disabled by default.
- **BGP state names**: Cisco's overview page uses "OpenReceive"; the chapter uses the RFC 4271 name OpenConfirm, consistent with ENCOR chapter 35.
- **Default eBGP TTL and default `ebgp-multihop` TTL value**: not found on a fetched page; not stated.
- **Route reflector attributes display**: the IOS XE layout of the `Originator` / `Cluster list` line was only seen in IOS XR output; described in prose, no exhibit.
- **`remove-private-as` without `all`**: the command reference does not clearly explain the difference from `all` after 15.1(2)T; the chapter only says it drops private ASNs, including in mixed paths.
- **Exhibits built from fetched layouts with chapter addresses**: `show ip bgp neighbors` (basic network guide), `show ip bgp prefix` with two paths (layout seen with one path; the `Paths: (2 available, best #2)` form is extrapolated), `show mpls ldp neighbor` and `show mpls ldp bindings` (LDP guide / L3VPN tech note), `show mpls forwarding-table` and `show bgp vpnv4 unicast all` (L3VPN tech note), `show dmvpn` (DMVPN guide, older legend without the T1/T2 columns of the newer layout), `show ip nhrp` (NHRP guide).
- **"MPLS labels in/out" for a remote prefix**: only the local-prefix form (`16/nolabel`) was seen; the remote case is described in prose.
- **LDP multicast group**: RFC 5036 says "all routers on this subnet" group; the chapter says "all-routers multicast group" without the address.
- **"Loopback advertised as /32" for L3VPN**: from RFC 4364 practice; the OSPF loopback /32 behavior is not detailed.
- **DMVPN IPsec, dynamic neighbors, phase 3 details**: deliberately left to chapter 23 (2.3.3–2.3.5); chapter 22 gives the phase table only.
- No question files written (the task assigns only chapters).
