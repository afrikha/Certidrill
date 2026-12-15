# Q-enarsi-1c — questions ENARSI, domain `layer3`, objectives 1.7.1, 1.8.1, 1.9.1–1.9.4

60 files `content/enarsi/questions/layer3/enarsi-1c-*.yaml`, all `draft`, English only (`{ en: … }`).

- Checks: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-1c-` → `60 files, 0 problem(s). Types: single=44 dragdrop=4 multi=10 ordering=2`; `npm run -s content:validate -- --cert enarsi --prefix enarsi-1c-` → `60 files, 0 problem(s), 0 warning(s)`.
- Per objective: 1.7.1 = 22, 1.8.1 = 22, 1.9.1 = 4, 1.9.2 = 4, 1.9.3 = 4, 1.9.4 = 4.
- Types: single 44, multi 10, dragdrop 4, ordering 2 (as specified).
- Difficulty: 15 easy, 30 medium, 15 hard (25/50/25).
- Exhibits: 19 of 60 (config snippets, `show vrf`, `show ip route vrf`, `show bfd neighbors` / `details`, BFD and EIGRP syslog lines, embedded packet capture brief, `show ip eigrp topology`).
- Single answers spread: a 11, b 10, c 12, d 11. Options shortened where the correct one was noticeably longer.

## Sources fetched (2026-12-15, WebFetch)

Cisco: Multi-VRF Support (IOS XE 17 router guide); Catalyst 9500 17.18 VRF-lite; MPLS VPN VRF CLI for IPv4 and IPv6 VPNs (15.2MT); IP Routing Configuration Guide for Cisco Routing Platforms, IOS XE 26 chapters: BFD, OSPF Support for Multi-VRF on CE Routers, Recursive Static Route, BFD—BGP Multihop / C-bit / Strict Mode, BFD Single-Hop Authentication, EIGRP, EIGRP Stub Routing, HMAC-SHA-256 Authentication, IP EIGRP Route Authentication, IPv6 Routing: EIGRP Support, EIGRP IPv6 VRF-Lite; Catalyst 9300 17.18 BFD; Troubleshoot Bidirectional Forwarding Detection in Cisco IOS XE (220364); IP Addressing command reference (ipaddr-i4); EIGRP tech notes 16406 (EIGRP overview), 13676-18 (SIA), 200156 (named mode). RFCs 5880, 5881, 5883, 4364, 7868.

`curl` to www.cisco.com returns an Akamai "Access Denied"; all Cisco pages were read with WebFetch.

## Deviations and doubts

- Reference titles of the IOS XE 26 router-guide chapters follow the pattern "IP Routing Configuration Guide for Cisco Routing Platforms, IOS XE Releases - <chapter> [Cisco IOS XE 26]", seen on several fetched chapters; for OSPF Multi-VRF, Recursive Static Route, BFD single-hop authentication, BFD multihop/strict mode, IPv6 EIGRP and route authentication the title was inferred from that pattern (URLs fetched).
- Address removal by `vrf forwarding`, the address-family requirement under `vrf definition`, `vrf upgrade-cli` and the `show vrf` layout come from the 15.2MT "MPLS VPN VRF CLI" page; the Catalyst 9500 page lists the address-family as an optional step (questions say the IPv4/IPv6 family must be activated for the interface to carry that protocol, which both pages support).
- `show ip eigrp topology` exhibit: header lines as on the IOS XE 26 EIGRP page, "Codes:" lines as on tech note 16406 (older layout).
- EIGRP timer mismatch (enarsi-1c-eigrp-timer-mismatch): neighbor stays up because each router uses the hold time its neighbor advertises — taken from RFC 7868 (added as second reference), not stated on a fetched Cisco page.
- Named mode `no shutdown` in each address-family (enarsi-1c-eigrp-multi-named-two-af exhibit) based on tech note 200156.
- uRPF + BFD echo interaction (enarsi-1c-bfd-echo-urpf-flap) is from the BFD chapter; the uRPF command is described in prose, its syntax was not verified.
- Not used because not verified on a fetched page: BFD `slow-timers` default and interval ranges given in course chapter 13, a `<not set>` RD marker in `show vrf`, EIGRP key-ID matching rules (the auth question relies only on a key-string mismatch), community.cisco.com content (host not accepted by `lib/vendors.ts`).
- Stems of `content/enarsi/questions/` (including sibling enarsi-1b) were grepped beforehand; enarsi-1c questions test different decisions (no duplicate PBR, OSPF or BGP topics).
