# Q-ccst-net-1a — CCST Networking, domain `concepts`, prefix `ccstnet-1a-`

## Result

- 63 questions, English and French, in `content/ccst-net/questions/concepts/`: 1.1.1 = 21, 1.2.1 = 21, 1.3.1 = 21.
- Types: single 46, multi 11, dragdrop 4, ordering 2. Difficulty: 22 easy, 32 medium, 9 hard (35 / 51 / 14 %).
- 17 questions have an exhibit: Windows `ipconfig`, `ipconfig /all` and `ping` output, iperf3 output, a ticket, topology drawings.
- Correct options of single questions: a 12, b 10, c 12, d 12.
- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-1a-` → 63 files, 0 problem(s). `npm run content:validate -- --cert ccst-net --prefix ccstnet-1a-` → 0 problem(s), 0 warning(s).
- No ccst-net questions existed before this batch, so there were no earlier stems to deduplicate against. The Catalyst 9200 port-LED meaning is not used (out of these objectives).

## Sources fetched (2026-12-08)

RFC 1122, RFC 791 and RFC 894 (rfc-editor.org); Cisco "TCP/IP Overview" (13769-5), "Understanding Delay in Packet Voice Networks" (5125), "Design Zone - Campus LAN and Wireless LAN Solution Design Guide", the learn pages "What is a LAN?", "What is a WAN?" and "What Is Network Programming?"; the SECL 1.0 Glossary PDF (www.cisco.com/E-Learning/...); "Invoking iperf3" (software.es.net); the Meraki pages "Troubleshooting Client Speed Using iPerf" and "How to Measure Wireless Throughput Using iPerf"; "Test your internet speed - Google Search Help"; "ping | Microsoft Learn"; the IEEE 802.15 working group page.

## Doubts and deviations

1. **SECL 1.0 Glossary.** This is an old Cisco glossary (CCNA 1-4 v3.0 era, PDF on www.cisco.com). It is the only Cisco page I found on an accepted host that defines bus, ring, star, tree, full and partial mesh, the OSI layers, frame, packet, segment, OUI and FCS. The definitions are stable, but the document is dated, and its title is the PDF's first line. 28 questions cite it. → FIX bank: replace it if a current Cisco page is found.
2. **TCP/IP application layer vs OSI.** RFC 1122 says the TCP/IP application layer combines the OSI presentation and application functions. Chapter 11 maps it to OSI layers 5, 6 and 7, as most courses do. No question depends on this mapping. → FIX course ch11: mention the difference or soften it.
3. **MAN vs CAN.** Cisco's "What Is Network Programming?" page says a MAN "may serve a town, city, university campus, or a small geographic region". That overlaps the course's CAN (several buildings on one site). In the questions, MAN is only the answer for a city-wide network. A campus is the answer in the dragdrop `network-type-match` (hospital site with its own fiber, MAN left unused). No current Cisco page defines CAN or PAN. PAN cites only the IEEE 802.15 WPAN working-group page.
4. **Propagation figure.** Cisco's delay page gives 6 µs/km (G.114). Chapter 12 says about 5 ms per 1,000 km (5 µs/km). No question uses a per-km figure. → FIX course ch12: align with or cite G.114.
5. **iperf3 outputs.** The output layouts and the error message come from a real iperf3 3.16 run in the sandbox (loopback). The numbers were adapted, with MBytes = MiB and Mbits = 10^6 bits, and the arithmetic was checked. Older iperf3 versions word the "unable to connect" error differently.
6. **Unverified on a fetched page, from standard knowledge:**
   - EtherType 0x0806 (ARP) and 0x86DD (IPv6), used in the explanation of distractors (RFC 894 only confirms 0x0800).
   - The Windows `ping` statistics lines and the `ipconfig` layouts. The Microsoft page shows the reply lines only.
   - "Both iPerf ends on Wi-Fi: every frame crosses the air twice" is my explanation of Meraki's "sharing the RF spectrum ... will halve their speed".
7. **Speed-test reference.** No Cisco or Meraki page describes a public internet speed test. I used Google Search Help (M-Lab test: download, upload, latency) on the accepted support.google.com/websearch/ path.
8. **Layer 3 switch.** The layer 3 switch in `l3-forwarding-devices` is backed only by the general routing definitions (glossary, TCP/IP overview). No fetched page defines "layer 3 switch".
