# C-ccna-1 — course chapters 00, 11, 12, 13 (2026-12-07)

## Output
- `content/ccna/course/chapters/00-getting-started.en.md` (about 1,400 words, no objectives): format, weights per section and chapter mapping, Certidrill question types, v1.1 topics dropped, reading stems and exhibits (verbs, prompts, AI-assistant stems), confusing pairs, current product names, study plan.
- `11-interfaces-virtualization.en.md` (1.1.1, 1.2.1; about 2,180 words outside code blocks): interface status, error counters, speed/duplex/autonegotiation, copper pinouts and auto-MDIX/TDR, fiber optics and DOM levels, hypervisors/VMs, containers.
- `12-ipv4-addressing.en.md` (1.3.1; about 1,800 words): subnet math, VLSM, public/private/special ranges, IOS XE assignment and verification, troubleshooting with two worked examples.
- `13-ipv6-addressing.en.md` (1.4.1; about 1,800 words): notation (RFC 5952), unicast types, prefix sizing, modified EUI-64 (two worked examples), IOS XE configuration and verification, SLAAC/DHCPv6 flags and DAD, troubleshooting.
- English only, no `.fr.md`. Checks: `npx tsx factory/check-cert.ts ccna 00-getting-started 11-interfaces-virtualization 12-ipv4-addressing 13-ipv6-addressing` → 0 problems for these chapters; `npm run content:validate -- --cert ccna --course --chapters ...` → 0 problem(s).

## Sources fetched
- Troubleshoot Switch Port and Interface Problems (tech note 12027): counter definitions, duplex mismatch signature, status values, `%CDP-4-DUPLEX_MISMATCH`.
- Catalyst 9300 IOS XE 17.12 Interface and Hardware guide: Configuring Interface Characteristics (speed/duplex syntax and defaults, no half duplex at 1000 Mb/s and above, `nonegotiate` on SFP ports), Configuring Auto-MDIX (default on, needs autonegotiated speed), Checking Port Status and Connectivity (TDR commands and fault types).
- Catalyst 9300 17.12 command reference, interface and hardware commands: `duplex`, `mdix auto`, `show interfaces ... transceiver [detail]` (threshold columns), `show interfaces counters errors` syntax.
- Cisco 10GBASE SFP+ Modules Data Sheet: SR/LR/ER distances per fiber grade, Tx/Rx ranges, 5 dB attenuator for ER under 20 km.
- IPv6 Configuration Guide (IOS XE 17), Implementing IPv6 Addressing and Basic Connectivity: `ipv6 address ... eui-64`, `link-local`, `ipv6 enable`, `ipv6 unicast-routing`, EUI-64 construction, DAD, `show ipv6 interface` sample output.
- IP Addressing Configuration Guide IOS XE 17.x, Configuring IPv4 Addresses: secondary addresses, /31 (RFC 3021), same network on two interfaces refused.

## Doubts and points not verified on a fetched page (kept because standard IOS behaviour, flag for review)
- Exact text of `%IP-4-DUPADDR: Duplicate address ... on ..., sourced by ...` (ch. 12), and the claim that IOS rejects a subnet or broadcast address in `ip address` and an overlapping subnet with an "overlaps with" message (the guide only says the same network is refused).
- `show ip interface brief` and `show ipv6 interface brief` layouts, the `show interfaces status` columns and the abridged `show interfaces` excerpt (ch. 11) are written from known IOS XE formats, not copied from a fetched sample.
- "Hosts use DHCP to obtain routable addresses." (M flag) in `show ipv6 interface`; `ipv6 nd managed-config-flag` / `other-config-flag`, `ipv6 address autoconfig [default]`, `ipv6 address dhcp`: not on a fetched page (the IOS XE 17 IPv6 page was truncated before them).
- `ipv6 address fe80::1 link-local`: the fetched page summary showed a prefix-length form; the chapter uses the form without prefix length, which is the usual IOS syntax. Worth a check on the IPv6 command reference.
- The Cisco guide says the U/L bit is "set" in EUI-64; the chapter follows RFC 4291 (inverted), which is the correct rule.
- Proxy ARP enabled by default on IOS interfaces (ch. 12 worked example) and the auto side falling back to half duplex against a fixed 100/full peer (ch. 11): standard behaviour, not quoted from a fetched page (the tech note only calls the combination a duplex-mismatch misconfiguration).
- 1000BASE-SX/LX distances left out: the 1G SFP data sheet URLs returned 404; only 10G optics are given.
- /31 on Ethernet: the IOS XE guide documents /31 only on point-to-point (nonmultiaccess) WAN interfaces; the chapter says "point-to-point links" without promising Ethernet support.
- Chapter 00: price (US$300), results within 48 hours and dates come from the blueprint header (architect, checked 2026-12-07), not refetched. AI Assistant / AI Canvas stage taken from the profile (beta/alpha, not verified as GA). HSRP/VRRP preemption defaults, ACL placement and LACP/STP pairs agree with chapters 24, 34 and 45 already in the folder.
- Chapter 00 is about 1,400 words (no length rule for the intro chapter; the gcp-ace model is of similar length).
