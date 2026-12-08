# C-ccst-net-2 — course chapters 14, 21, 22, 31 (CCST Networking, EN + FR), 2026-12-08

## Output
- `content/ccst-net/course/chapters/14-protocols.{en,fr}.md` (1.5.1): TCP vs UDP, handshake, ports; FTP/SFTP/TFTP; HTTP/HTTPS (and HTTP/3 over QUIC/UDP); DHCP (DORA, relay, APIPA), DNS (records, UDP/TCP 53); NTP (strata), ICMP (types 0/3/8/11, no ports); summary and decision tables. 1,611 EN / 1,788 FR words.
- `21-ipv4-addressing.{en,fr}.md` (2.1.1, 2.2.1): structure, classes, RFC 1918 and special ranges (APIPA, 100.64.0.0/10, documentation), NAT types and Cisco inside/outside local/global terms, mask table, block-size method with three worked examples (arithmetic checked twice), subnet calculator, broadcast domains. 1,838 EN / 2,031 FR.
- `22-ipv6-addressing.{en,fr}.md` (2.3.1): notation and compression, prefix length and /48–/56–/64 sizing, SLAAC/DHCPv6 in one paragraph, address types table, Windows `ipconfig` dual-stack exhibit, IPv4/IPv6 comparison. 1,227 EN / 1,371 FR.
- `31-cables-media.{en,fr}.md` (3.1.1, 3.2.1): twisted pair and categories, straight-through/crossover/auto-MDIX, coax (F-type, BNC), RJ-11, MMF vs SMF and LC/SC/ST/MPO, copper and fiber interference, 802.11 bands and Wi-Fi names, wireless interference, cellular (licensed, SIM/eSIM, Meraki MG backup), medium decision table. 1,644 EN / 1,914 FR.
- No IOS CLI in these chapters (the topics name none; IOS `show` commands belong to 5.5). Code blocks are Windows `ipconfig` excerpts only, identical in EN and FR.
- Checks: `npx tsx factory/check-cert.ts ccst-net 14-protocols 21-ipv4-addressing 22-ipv6-addressing 31-cables-media` → 0 problems for these chapters; `npm run content:validate -- --cert ccst-net --course --chapters ...` → 0 problem(s).

## Sources fetched (2026-12-08)
- RFC 4291 (rfc-editor.org): address type prefixes (::/128, ::1/128, ff00::/8, fe80::/10, global unicast = everything else), `::` once, prefix notation, anycast, no broadcast.
- Cisco "Use Local and Global NAT Terms" (tech note 4606): inside/outside local/global definitions.
- Cisco SFP Modules for Gigabit Ethernet Applications Data Sheet: 1000BASE-SX 850 nm MMF 220 m–1,000 m by grade, LX/LH 1310 nm 10 km SMF (550 m MMF), 1000BASE-T 100 m Cat 5, LC/RJ-45.
- Catalyst 9300 Hardware Installation Guide, Connector and Cable Specifications: four-pair Category 5 up to 100 m, straight-through/crossover schematics, LC duplex, MPO-12 for 40G/100G parallel optics.
- Meraki Wi-Fi 6E FAQ: WPA3 mandatory in 6 GHz, less range at 6 GHz. Wi-Fi Alliance Wi-Fi 6 page: 6 GHz introduced with Wi-Fi 6 (6E), Wi-Fi 7 on 2.4/5/6 GHz.
- Web searches (summaries only, pages not fetched): Catalyst 9300 HIG PDF for "10 Gb/s over Cat 6 limited to 55 m, Cat 6a 100 m"; Meraki MG docs for cellular gateway as primary/failover WAN managed from the dashboard.

## Doubts and points not verified on a fetched page
- Cat 6 = 55 m at 10 Gb/s and Cat 6a = 100 m: taken from a search summary of the Catalyst 9300 HIG PDF, not a direct fetch. Cat 5e for 1 Gb/s: Cisco pages say "Category 5"; the chapter says Cat 5e (current minimum for new cabling).
- Port numbers, DORA, DNS record types, NTP strata, ICMP types, TCP/UDP header sizes, classful ranges, RFC 1918/3927/6598, ULA `fc00::/7`, `2000::/3`, `2001:db8::/32`, `ff02::1`/`ff02::2`, T568A/B, RJ-11 6P2C, F-type/BNC, ST/SC: standard facts from memory, consistent with the sibling CCNA and CCST Cybersecurity chapters, not re-fetched (fetch budget).
- HTTP/3 over QUIC on UDP 443 and browser fallback to TCP: from memory (RFC 9114 / RFC 9000 not fetched).
- Windows `tracert` = ICMP echo, Linux/macOS `traceroute` = UDP probes by default: from memory.
- `ipconfig` exhibits written from the known Windows format (including "Autoconfiguration IPv4 Address" and the `%12` zone index), not copied from a fetched sample; the header line "Windows IP Configuration" was omitted to keep the excerpts short.
- "Temporary IPv6 address preferred for outgoing connections": Windows default behaviour from memory.
- 2.4 GHz non-overlapping channels 1, 6, 11 and 5 GHz DFS: taken from the CCNA chapter 14 (verified there), not re-fetched.
- The objective 2.2.1 says "Subnet Calculator" without naming a tool; the chapter describes a generic calculator and names none.
