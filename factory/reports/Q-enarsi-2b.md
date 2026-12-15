# Q-enarsi-2b — questions ENARSI, domain `vpn`, objective 2.2.1 (MPLS Layer 3 VPN)

46 files `content/enarsi/questions/vpn/enarsi-2b-*.yaml`, all `draft`, English only. Validators (2026-12-15): `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-2b-` → `46 files, 0 problem(s). Types: single=33 dragdrop=3 multi=8 ordering=2`; `npm run content:validate -- --cert enarsi --prefix enarsi-2b-` → 0 problem(s), 0 warning(s).

- Types: single 33, multi 8 (all "Choose two.", 5 options), dragdrop 3, ordering 2: the task mix.
- Difficulty: 11 easy, 23 medium, 12 hard (24 / 50 / 26 %).
- Single answers: a 9, b 8, c 8, d 8.
- Exhibits: 15 of 46 (config extracts, `show ip bgp vpnv4 all labels`, `show mpls forwarding-table`, `show bgp vpnv4 unicast rd ...`, `show ip route vrf`, `show running-config vrf`).
- Coverage: RD vs RT, RD formats, RD collision between customers, import on any matching RT, extranet / shared services, hub-and-spoke RTs, NAT for overlapping customers on a shared VRF, VPNv4 activation and extended communities, PE discarding unimported routes and route target constraint, no `bgp default ipv4-unicast`, label stack (VPN vs transport label, reading label outputs, stack size per link), per-VRF label mode, P/PE/CE roles and prerequisites, peer model, PE-CE protocols (BGP AS path and `as-override`, SoO with `ip vrf sitemap`, EIGRP redistribution metric, OSPF process per VRF, domain ID, DN bit, domain tag, sham-link, static routes), 6VPE.
- Kept apart from the other batches: no pure LDP / label-operation question (2a); no repeat of the 1c VRF-Lite decisions (`capability vrf-lite` on a VRF-Lite router, RTs without BGP, CE neighbor under `address-family ipv4 vrf`); `allowas-in` on the CE is 1a's, here the PE-side `as-override` is tested.

## Sources fetched (2026-12-15)

MPLS L3 VPNs Configuration Guide IOS XE 17: "MPLS Virtual Private Networks", "MPLS VPN OSPF PE and CE Support", "MPLS VPN Support for EIGRP Between PE and CE", "IPv6 VPN over MPLS"; Catalyst 9000 MPLS Configuration Guide "MPLS Layer 3 VPN"; IP Routing Configuration Guide IOS XE 17.x "OSPF Sham-Link Support for MPLS VPN", "BGP AS-Override Split-Horizon", "EIGRP MPLS VPN PE-CE Site of Origin"; 15M&T "Multiprotocol BGP MPLS VPN" and "MPLS VPN Per VRF Label"; BGP CR A–B (`bgp default ipv4-unicast`, `address-family vpnv4`) and M–N (`neighbor as-override split-horizon`); OSPF CR A–ip ospf demand-circuit (`capability vrf-lite`, `domain-id`, `domain-tag`); MPLS CR A–D (`bgp default route-target filter`, `address-family`) and match mpls-label–mpls ldp atm (`mpls label mode`, `mpls label range`); tech notes "Verify MPLS Layer 3 VPN Forwarding" (220921), "Configure a Basic MPLS VPN Network" (13733), "Route Target Constraint" (116062), "OSPF as PE-CE Protocol and Loop-Prevention Techniques in MPLS L3 VPN" (118800); RFC 4364, 4577, 3032.

## Exhibit layouts

- `show ip bgp vpnv4 all labels`: layout of the 15M&T Per VRF Label page (`Network / Next Hop / In label/Out label`, `Route Distinguisher: x (vrf)`); per-prefix values (`19/nolabel`, `nolabel/24`) put into that layout.
- `show mpls forwarding-table`, `show bgp vpnv4 unicast rd ... prefix`, `show running-config vrf`: tech note 220921. In the BGP detail, the `Additional-path-install` line and the `, recursive-via-connected` suffix of the RT line were left out (they depend on features not in the scenario).
- `show ip route vrf`: tech note 13733 (`Routing Table:` header and `B ... [200/0] via ..., time` lines).
- Configuration exhibits use the syntax of the fetched guides and command references.

## Doubts and choices

- **Default VPN label allocation mode** is platform-dependent: the Catalyst 9000 guide supports only per-VRF; the MPLS CR gives per-prefix as the default for CE-learned routes on routers. The per-VRF question states what PE1 currently does and depends on no default.
- **`bgp default route-target filter`**: the MPLS CR says it is "automatically disabled if a PE router is configured as a client of a common VPN-IPv4 route reflector" (wording looks wrong; usually it is the RR that keeps all routes). No answer depends on it; PE discarding of unimported routes rests on the RTC tech note and RFC 4364; the command is only a distractor (RTC question), where it fails for a reason stated in the CR (it filters after receipt).
- **`send-community extended`**: some IOS releases add it automatically when a VPNv4 neighbor is activated (not checked on a fetched page). The question uses an explicit `no neighbor ... send-community extended` so that it does not depend on that default; the activation question offers activate + send-community together.
- **OSPF type 3 vs type 5**: RFC 4577 says matching-domain intra/inter-area routes are "generally" sent as type 3; default domain ID = process ID comes from the OSPF CR (`domain-id`). Questions use configurations where nothing else (sham-link, external origin) interferes.
- **Sham-link endpoints**: the guide says the /32 must be advertised by BGP and not by OSPF; `redistribute connected` under the VRF address family is given only as an example way to do it (my wording, not on the page).
- **`neighbor as-override`**: only the `as-override split-horizon` CR entry (with the as-override definition) and the 15M&T example were fetched; the plain command's own CR entry was not found in the fetched part of the page.
- **EIGRP PE-CE**: the guide says routes from another EIGRP AS or a non-EIGRP network are not advertised to the CE without a configured metric, and that `send-community extended` is required for the EIGRP extended communities. That same-AS EIGRP routes keep their metric through those communities is the stated reading of the question (not word for word on the page).
- **NAT for overlapping customers on a shared VRF**: the guide says NAT is needed only if two VPNs with overlapping address spaces must communicate; "SHARED can install only one 10.1.0.0/16" is reasoning from a VRF having one routing table.
- **Hub-and-spoke route targets**: from RFC 4364 §4.3.5 (two RTs); the hub CE re-advertisement needed for spoke-to-spoke traffic is not asked.
- Not used: NHRP and DMVPN defaults (2c), IP SLA, any LDP timer.
