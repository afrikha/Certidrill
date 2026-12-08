# Q-ccna-2d — CCNA questions, objective 2.4.1 (English only)

57 standalone questions in `content/ccna/questions/switching/`, prefix `ccna-2d-`, all `objective: "2.4.1"`, `status: draft`, English only (no `fr` key).

- Types: single 41, multi 10 (all "Choose two." with 5 options), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: 17 easy / 29 medium / 11 hard (30 / 51 / 19 %).
- Single answers: a 11, b 11, c 11, d 8 (options shuffled anyway, except `ccna-2d-trace-hop-count`, ascending numbers).
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-2d-` → 57 files, 0 problem(s); `npm run content:validate -- --cert ccna --prefix ccna-2d-` → 0 problem(s), 0 warning(s).

Coverage of 2.4.1: interface counters (CRC, runts, late collisions, output drops, `show interfaces counters errors`, `clear counters`), `show interfaces status` states, `show logging` (link-flap err-disable, config change from vty, duplicate address, MAC flapping, severity digit, `| include`, `terminal monitor`), MAC address table and ARP (`Incomplete`), `show vlan brief`, `show ip interface` / `brief`, ping characters, extended ping (`repeat`, `size` + `df-bit`, `source`), traceroute (UDP probes, `!A`, `*`, loops, hop count, tracert vs traceroute), Embedded Packet Capture (mode, direction, mandatory filter, workflow, export) and reading captures (ARP without reply, DHCP Discover without Offer, TCP RST, lost SYN-ACK, TTL). Five stems evaluate an AI assistant's recommendation.

## Sources fetched (2026-12-07)

- Tech note 12778 "Understand Ping and Traceroute Commands": ping characters, traceroute characters (`A`, `U`, `H`, `N`, `P`, `Q`, `*`), extended ping defaults (5 / 100 bytes / 2 s, data pattern 0xABCD), UDP probes, 3 per TTL, time exceeded and port unreachable.
- Tech note 12027 "Troubleshoot Switch Port and Interface Problems": runts, giants (>1518), CRC, late collisions on the half-duplex side, FCS/CRC/runts on the full-duplex side as mismatch signs, output drops, `show interfaces counters errors`, notconnect / err-disabled / inactive / disabled.
- Catalyst 9300 17.12 Network Management guide, Configuring Packet Capture: privileged EXEC, `in|out|both`, core filter mandatory ("Filter not attached to capture" / "Unable to activate Capture."), only one active capture point, parameters not changeable while active, one-line `interface ... out match ipv4 any any`, `export flash:mycap.pcap`.
- Catalyst 9300 17.12 System Management guide, Configuring System Message Logs: message format, severity 0–7, `terminal monitor` per session, console logging default.
- Catalyst 9300 17.12 System Management guide, Administering the Device: MAC learning from source addresses, 300 s aging, static entries do not age, per-VLAN tables, ARP default encapsulation.
- Catalyst 9300 17.12 Security guide, IPv4 ACLs: ICMP unreachables for ACL drops, rate-limited to one per half second per input interface; `show ip interface` shows access groups.
- Catalyst 9300 IOS XE 26.x IP Routing guide, Configuring IP Unicast Routing: IP routing disabled by default, `ip default-gateway` used when routing is disabled.
- Tech note 27470 "Troubleshoot DHCP in Enterprise Networks": Discover from 0.0.0.0 to 255.255.255.255, `ip helper-address` on the client-facing interface, giaddr.

## Doubts — please review

1. **Log message texts not found on a fetched page** (classic IOS / IOS XE wording, from memory): `%PM-4-ERR_DISABLE: link-flap error detected on Gi1/0/12, putting Gi1/0/12 in err-disable state`, `%IP-4-DUPADDR: Duplicate address ... on Vlan10, sourced by ...`, `%SW_MATM-4-MACFLAP_NOTIF: Host ... in vlan 10 is flapping between port ... and port ...`, `%SYS-5-CONFIG_I: Configured from console by netops on vty0 (10.9.9.21)`, `%LINK-5-CHANGED: ... changed state to administratively down`. Severity names (5 = notifications) are not in the fetched page's text (it only gives 0–7).
2. **Output layouts not checked on a fetched page**: `show interfaces ... | include` lines, `show mac address-table`, `show ip arp` (Incomplete with empty Interface column), `show vlan brief` with the 1002–1005 lines, `Packet sent with the DF bit set`, traceroute `!A  *  !A` (the tech note lists the letter `A`; the `!` prefix is IOS display habit). Wireshark summary lines are simplified (no time or length columns, TCP Info without sequence numbers).
3. **Unverified behaviours** (well established, not on a fetched page): first ping `.!!!!` caused by ARP resolution; IOS one-line `ping ... size ... df-bit` / `repeat` / `timeout` / `data` / `source` keywords; `M.M.M` alternating pattern for could-not-fragment; autonegotiating end falling back to half duplex against a hard-coded peer (`ccna-2d-duplex-autoneg-fallback`, same principle as `ccna-2a-speed-duplex-fixed-peer` but a different decision: diagnosis from the full-duplex side); `shutdown`/`no shutdown` does not clear counters; Windows `tracert` uses ICMP echo (`ccna-2d-trace-tracert-udp`, not verifiable on the allowed hosts); `show interfaces counters errors` column names on Catalyst 9000; a router without a route returning `H`/`N` (only used in explanations).
4. **Exhibits**: 25 of 57 questions have an exhibit block (44 %), plus several stems quoting a short output inline. Above "about a third", because 2.4.1 is a troubleshooting objective (BRIEF-CISCO rule 6: symptom-and-output stems).
5. **Overlap with other batches**: written while `ccna-2a/2b/2c/2e` are in progress. Avoided CDP/LLDP (2.3.1), BPDU guard configuration (2.5.4) and the existing 2a items (inactive VLAN, admin down, `ip routing`, speed/duplex config). `ccna-2d-order-errdisable-recovery` uses a BPDU-guard err-disable only as the context of a recovery procedure; `ccna-2d-cap-dhcp-no-offer` touches 1.7 (DHCP relay) from a capture; check against the final 1.x and 2.5 batches.
6. The routing reference is the IOS XE **26.x** Catalyst 9300 guide (Cisco now publishes 26.x.x releases); the other Catalyst references are 17.12 pages, as in the rest of the CCNA bank.
