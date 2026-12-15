# C-enarsi-1 — course chapters 00, 11, 12, 13 (enarsi, English only)

Files: `content/enarsi/course/chapters/00-getting-started.en.md`, `11-administrative-distance-redistribution.en.md`, `12-route-maps-loop-prevention-summarization.en.md`, `13-pbr-vrf-lite-bfd.en.md`. No `.fr.md` file. Nothing else edited.

Checks (2026-12-15): `npx tsx factory/check-cert.ts enarsi 00-getting-started 11-administrative-distance-redistribution 12-route-maps-loop-prevention-summarization 13-pbr-vrf-lite-bfd` → 0 problems for these chapters (8 for all chapters: other agents' chapters not yet written); `npm run -s content:validate -- --cert enarsi --course --chapters …` → 0 problem(s). Prose words (code, markers and table pipes excluded): 00 = 1,263; 11 = 1,935; 12 = 1,896; 13 = 1,906.

Objectives: 11 → 1.1.1, 1.4.1; 12 → 1.2.1, 1.3.1, 1.5.1; 13 → 1.6.1, 1.7.1, 1.8.1; 00 none.

## Sources fetched (2026-12-15)

- Exam facts: `factory/reports/R-cisco-7.md`, `factory/profiles/enarsi.md`, `content/enarsi/objectives.yaml` (no refetch).
- Understand Administrative Distance (tech note 15986): https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html
- Configure Routing Protocol Redistribution (tech note 8606): https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html — seed metrics, tag-based mutual redistribution, and the `D EX … [170/258816]` and `show ip route <prefix>` layouts used for the chapter 11 exhibits.
- IP Routing Configuration Guide, IOS XE 17.x — Protocol-Independent Features: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html (AD table, `distance` forms, route maps, `default-metric` precedence) and the 16.12 Basic IP Routing page (same content, `default-information originate`, OSPF not propagating `ip route 0.0.0.0` via redistribute static).
- Catalyst 9300 16.9 command reference, IP routing: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-9/command_reference/b_169_9300_cr/unicast_routing_commands.html — `redistribute` (OSPF metric 20, BGP 1, type 2 default, "subnets functionality is enabled by default", `match` default internal, `route-map` with no tag redistributes nothing), `route-map` (default sequence 10, default action permit, match commands ANDed).
- Catalyst 9300 17.3 command reference (`ip summary-address eigrp` AD 5; BGP `auto-summary` disabled by default).
- Configure Route Maps Applied with Redistribution Command (tech note 49111): AND/OR logic, implicit deny, ACL deny in a clause, empty permit/deny, numbering in steps of 10.
- EIGRP command reference (ire-a1): `auto-summary`, `default-metric` (connected, static with exit interface, other EIGRP process), `distance eigrp`.
- IP Routing Configuration Guide IOS XE 17.x — EIGRP: split horizon default, `no ip split-horizon eigrp`, named `no split-horizon`, `summary-address`, `summary-metric`, leak-map syntax, floating summary 0.0.0.0/0 AD 250.
- Understand and Use EIGRP (tech note 16406): split horizon, poison reverse, Null0 summary output layout.
- OSPF command reference (m_ospf-a1): `area range`, `capability vrf-lite`, `discard-route` (internal 110, external 254), `distance ospf`, `default-information originate`, `domain-tag`.
- OSPF Inbound Filtering Using Route Maps with a Distribute List (C9000 IOS XE 17 OSPF guide) and the related Cisco OSPF database tech note (via search excerpt): RIB-only filtering, LSAs still flooded.
- OSPF Support for Multi-VRF on CE Routers (IOS XE 16.9): PE checks, `Connected to MPLS VPN Superbackbone`.
- Understand Route Aggregation in BGP (tech note 5441): `summary-only`, `suppress-map`, `as-set` loop prevention.
- IP Routing Configuration Guide IOS XE 17.x — Policy-Based Routing, PBR Default Next-Hop Routes; Configure Policy-based Routing with Next-Hop Commands (tech note 47121, debug strings and default-route case); IP Routing Protocol-Independent Command Reference S–T (17.6.1): set-clause order, `verify-availability … track`, `recursive`; Catalyst 9300 17.15 Protocol-Independent Features (PBR restrictions).
- Catalyst 9500 17.13 Configuring VRF-lite; MPLS/IPv6 command references (via search excerpts) for `vrf forwarding` removing addresses and `ip route vrf … global`.
- IP Routing Configuration Guide IOS XE 17.x — Bidirectional Forwarding Detection; protocol-independent command reference A–R (BFD commands, ranges 50–999 ms and multiplier 3–50, `bfd slow-timers` default 1000); RFC 5880, RFC 5881, RFC 5883.

## Doubts and choices

- **EIGRP `auto-summary` default**: Cisco documents conflict (Catalyst 9300/9400 IOS XE 17 guides: disabled; generic IOS XE 17.x EIGRP guide: enabled; command reference history: changed to disabled in 15.0(1)M while its Command Default section says enabled). Chapter 12 states the conflict and tells the reader to check `show ip protocols`; question writers should not build a question on the default alone.
- **IPv4 vs IPv6 redistribution of connected interface subnets** (chapter 11): the rule ("in IPv6 this is not the default behavior", `include-connected`) was read in a search excerpt of Cisco's IPv6 command reference; the full `redistribute (IPv6)` entry was truncated on fetch. The keyword itself and the example `redistribute rip EXT metric-type 1 include-connected` are on tech note 112100.
- **`subnets` on IOS XE**: the Catalyst 9300 16.9 command reference says subnets are redistributed whether or not the keyword is configured; chapter 11 says so for IOS XE. Older IOS behaviour (classful only without `subnets`) is mentioned nowhere in the chapter.
- **BGP aggregate**: no fetched page says the aggregate is installed to Null0; chapter 12 only says it is installed as a local BGP route (AD 200, from the `distance bgp` description).
- **`vrf forwarding` removes addresses**: confirmed on the IOS XE ASR 1000 IPv6 command reference and the MPLS command reference as quoted in search results, not on a fetched IOS XE 17 page.
- **IPv6 PBR** (`ipv6 policy route-map`, `match ipv6 address`, `set ipv6 next-hop`): one sentence in chapter 13; command names seen in Cisco search results (SD-WAN route-map command list, Catalyst 17.14 IPv6 PBR), not on a fetched page.
- **`verify-availability` behaviour when the track is down** (packet routed normally): inferred from the command's purpose; the command reference shows syntax and example only.
- **BFD echo**: the IOS XE 17.x BFD guide says echo is enabled by default; the `echo` command under a BFD template says disabled by default (template context). Chapter 13 states the interface-level default. The guide names the command to disable ICMP redirects inconsistently, so the chapter says "ICMP redirects must be disabled" without a command.
- **Exhibits**: chapter 11's `show ip route 192.168.50.0` follows the tech note 8606 layout line for line (indentation reconstructed); chapter 12's Null0 line follows tech note 16406. No `show bfd neighbors`, `show route-map` or `show vrf` output is shown (layouts seen only in old samples or not at all): described in prose.
- **00 confusing pairs** (RD/RT, stub/NSSA, soft reconfiguration/route refresh, uRPF modes, RA guard/DHCPv6 guard, TACACS+/RADIUS): conceptual statements without numbers or defaults, not re-fetched; they belong to chapters 17, 19, 21, 32, 34 and 31. Writers of those chapters should keep the same wording or report a conflict.
- Chapters 11–13 are at 1,900–1,940 prose words: close to the ceiling, little room for additions in FIX.
