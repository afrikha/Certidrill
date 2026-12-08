# Q-ccst-net-5a — CCST Networking questions, domain `diagnostics` (5.1.1, 5.2.1, 5.3.1), English and French, 2026-12-08

## Output

- 63 files `content/ccst-net/questions/diagnostics/ccstnet-5a-*.yaml`, all `status: draft`, en + fr.
- Per objective: 5.1.1 = 21 (15 single, 4 multi, 1 dragdrop, 1 ordering); 5.2.1 = 21 (15 single, 4 multi, 1 dragdrop, 1 ordering); 5.3.1 = 21 (16 single, 3 multi, 2 dragdrop).
- Types: single 46, multi 11 ("Choose two.", 5 options), dragdrop 4 (`reuse: false`, one unused item where there are 5), ordering 2 (count 5 of 7). No scoring NOTE sentence.
- Difficulty: 22 easy / 32 medium / 9 hard (35 / 51 / 14 %).
- Exhibits (```` ```text ````) in 19 questions (30 %): tickets and ticket histories, `ipconfig`, `ping`, `tracert`, Linux `traceroute`, `nslookup`, Wireshark packet lists. Code blocks identical in en and fr (ticket text kept in English, as in chapter 51).
- Correct-option positions of singles: a 12, b 10, c 12, d 12. Option lengths balanced after a check (no correct option more than 30 % longer than the longest distractor).
- No other `ccstnet-` question existed when the batch was written (`content/ccst-net/questions/` was empty), so nothing to dedupe against; the 5b batch covers 5.4.1/5.5.1.

## Checks

- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-5a-` → 63 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-net --prefix ccstnet-5a-` → 0 problem(s), 0 warning(s).
- Script checks: en/fr code blocks identical, French space before `: ; ? !` outside code, « » quotes, straight apostrophes.

## Sources fetched (2026-12-08) and used as references

- Cisco "Troubleshooting Overview" (`www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1901.html`): 8-step model, one variable at a time, gather-facts sources, escalate to Cisco support when common causes are exhausted, physical/logical maps, baseline by time of day, maintenance window, document every change so it can be backed out, problem/answer database.
- Cisco "Technical Services Resource Guide": S1–S4 wording, information to have ready (contract number, serial number, model and hardware configuration, location, severity).
- CISA "Avoiding Social Engineering and Phishing Attacks": verify identity directly with the company (caller-identity question).
- Wireshark User's Guide: Chapter 1 Introduction (uses, "not an intrusion detection system", "only measures", platforms); 5.2 Open Capture Files (File → Open, drag and drop, automatic file type detection, Read filter = display-filter syntax, pcap/pcapng native); 5.3 Saving Captured Packets (pcapng default since 1.8, pcap = libpcap for tcpdump/Snort/Nmap, extension appended, Cancel saves nothing, other formats can lose comments, Export Specified Packets for a subset); 4.5 Capture Options (Output tab File field, blank = temporary file, pcapng default, Traffic sparkline, promiscuous column, stop conditions); 4.10 Filtering while capturing (libpcap syntax, Filter field of Capture Options, `tcp port 23 and host …` example); 6.3 Filtering Packets While Viewing (all packets remain in the file, `tcp` example, Clear button).
- Cisco Catalyst 9300 IOS XE 17.12 Network Management guide, "Configuring SPAN and RSPAN": SPAN mirrors traffic of source ports/VLANs to a destination port and does not affect switching.
- learn.microsoft.com windows-commands: `ping` (4 requests, /t, /n, /a, /r ≤ 9, 4000 ms, "Request timed out", IP works but name fails = name resolution), `tracert` (TTL from 1, Time Exceeded, 30 hops, `*`, /d, /h, /w), `nslookup` (non-interactive name + server, default server, error-message table), `ipconfig` (no-parameter output, /all, /renew, /release, /flushdns, /displaydns, /registerdns, APIPA mentioned).
- man7.org: `traceroute(8)` (UDP from 33434 by default, -I, -T, -n, -m 30, -q 3, firewalls filter unlikely UDP ports), `ping(8)` (runs until SIGINT, -c, loss statistics), `ip-route(8)` (`default` = 0/0, `via` = next hop), `ip-address(8)`.

## Doubts (not seen on a page fetched in this run)

- Exhibit formats written from established knowledge, consistent with chapters 51/52: Windows `ipconfig` labels `Autoconfiguration IPv4 Address`, `Media State . . . : Media disconnected`; the Windows message `Ping request could not find host … Please check the name and try again.`; the `tracert` header for an IP target on one line; Linux `traceroute` lines; `nslookup` success output (`Server:`/`Address:`/`Name:`); Wireshark Info strings `DHCP Discover - Transaction ID 0x…` and `Standard query 0x… A name`. Three exhibits (escalate-permissions, nslookup-other-server, ping-gateway-fails) are ticket summaries of results, not raw output.
- Wireshark display-filter names `ip.addr`, `dhcp`, `icmp`, `arp` (only `tcp` is on the fetched page), the Displayed option of Export Specified Packets, and the Capture → Stop menu item: current Wireshark behaviour, not quoted on a fetched page.
- Switched-network capture (a switch forwards known unicast only to the destination port, so promiscuous mode does not help) is not stated on a fetched page; the SPAN page and the Capture Options page are cited.
- Help-desk practices (impact × urgency, SLA, change approval outside the troubleshooting page's maintenance-window advice, no passwords in tickets, identity verification) are generic practice: the questions cite the nearest accepted source (Cisco troubleshooting overview, TAC guide, CISA). The Cisco troubleshooting page is old (internetworking guide).
- Chapter 51 lists "problem history, topology description, `show tech-support`" among the TAC case information; the fetched TAC page lists only contract number, serial number, model/hardware configuration, location and severity → FIX course ch51 (en+fr): verify or trim. No question depends on those extra items.
- `ipconfig /all` showing the DHCP lease: standard, not on the fetched page (named only in one explanation).
- French: Wireshark menu, dialog and field names kept in English (File → Save As, Capture Options, Output tab, Read filter, Export Specified Packets), like chapter 52; Windows/IOS messages in English. Terms used: « faire remonter » (escalate), « référence (baseline) », « gestion des changements », « fenêtre de maintenance », « sonde » (traceroute probe), « tronçon suivant », « mode promiscuous » (left in English), « courbe d'activité (sparkline) ». Reviewer to confirm.
