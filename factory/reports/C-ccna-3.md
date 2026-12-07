# C-ccna-3 — course chapters (2026-12-07)

## Output
- `content/ccna/course/chapters/22-edge-ports.en.md` (2.2.1–2.2.5, about 1,960 prose words)
- `content/ccna/course/chapters/23-discovery-troubleshooting.en.md` (2.3.1, 2.4.1, about 1,550)
- `content/ccna/course/chapters/24-rapid-pvst.en.md` (2.5.1–2.5.4, about 1,470)
- `content/ccna/course/chapters/31-routing-table.en.md` (3.1.1, about 1,340)
- English only, no `.fr.md`. Code fences: `text` only.
- Checks: `npx tsx factory/check-cert.ts ccna 22-edge-ports 23-discovery-troubleshooting 24-rapid-pvst 31-routing-table` → 0 problems for these chapters; `npm run content:validate -- --cert ccna --course --chapters ...` → 0 problem(s).

## Sources fetched (cisco.com)
- Catalyst 9300 Layer 2 guide 17.17, Configuring STP (defaults: Rapid PVST+, priority 32768, port priority 128, hello/forward delay/max age 2/15/20, root primary 24576 / secondary 28672, 4096 steps).
- Catalyst 9300 Layer 2 guide 17.13, Optional STP features (`spanning-tree portfast`, `portfast trunk`, `portfast default`, `portfast bpduguard default`, `bpduguard enable`, `guard root`, `loopguard default`, root-inconsistent, loop guard and root guard exclusive).
- Catalyst 9300 Interface and Hardware guide 17.15, PoE (classes and watts, `power inline auto|never|static [max]`, auto default, `power inline police`, `show power inline` columns, CDP/LLDP negotiation).
- Catalyst 9300 VLAN guide 17.13 (search excerpt): voice VLAN options `vlan-id|dot1p|none|untagged`, access ports only, CDP needed.
- Catalyst 9300 Interface and Hardware guide 17.9, LLDP (global state disabled, 120 s / 30 s / 2 s, LLDP-MED network policy TLV).
- Catalyst 9000 management guide, Embedded Packet Capture (EXEC mode, `monitor capture ... interface ... both`, `match ipv4 any any`, `buffer circular size`, `start/stop`, `export flash:`, pcap).
- Tech note 12778 (ping and traceroute characters, extended ping dialog, UDP probes, 3 per TTL).
- Tech note 15986 (administrative distance table, floating static, AD only for the same prefix).

## Doubts (please review)
- **STP path cost on Catalyst 9000**: the 17.17 STP guide lists long-method default costs (1 Gb/s = 20,000) while also stating that the short method is the default. The chapter gives both scales and tells the reader to check `show spanning-tree summary`; the `show spanning-tree` exhibit uses short costs (4 for 1 Gb/s). Confirm on a current Catalyst 9000 release.
- `spanning-tree portfast edge ...` syntax: a search excerpt mentioned it in the 17.6 command reference; the 17.13 configuration guide uses the forms without `edge`. The chapter uses the forms without `edge` only.
- Not verified on a fetched page (written from well-established IOS behaviour): CDP 60 s / 180 s timers and CDP enabled by default; `%CDP-4-NATIVE_VLAN_MISMATCH` / `DUPLEX_MISMATCH`; log message texts of BPDU guard / err-disable / LINK / LINEPROTO (timestamps omitted in the exhibit); `show interfaces switchport` and `show spanning-tree` exhibit layouts (trimmed of blank and hello-time lines); extended ping output line "Packet sent with the DF bit set"; `traceroute ... source loopback0` inline option; `show ip route <address>` output layout; `spanning-tree guard loop` interface form and `spanning-tree portfast disable`; `show power inline` oper states `power-deny` / `faulty`; PD-side PoE values (12.95 W, 25.5 W).
- `show monitor capture <name> buffer brief` was not found on the fetched page, so the chapter only shows start/stop/export and Wireshark reading.
- LLDP default table says interface transmit/receive "Disabled"; the chapter avoids stating a per-interface default and only documents `lldp transmit` / `lldp receive`.
- Local-mode AP on an access port and FlexConnect on a trunk with native VLAN = AP management VLAN: FlexConnect from Cisco search excerpts (Flex branch deployment guide / best practices "Use PortFast on AP switch ports"); the local-mode statement is design knowledge, not quoted from a fetched page. Product names kept generic ("standalone (autonomous or cloud-managed) AP"); no Mobility Express / EWC named.
- Removed as unverified: AD 254 for a DHCP-learned default route; auto-creation of a VLAN by `switchport access vlan`.
- No questions written (not part of this task), so no stem grep was needed. Platform strings in the CDP exhibit (`C8200-1N`, `C9300-48P`, `C9200L-24`) are illustrative.
