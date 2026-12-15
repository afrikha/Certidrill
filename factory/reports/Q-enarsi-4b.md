# Q-enarsi-4b — questions ENARSI, domain `services`, objectives 4.3.1 and 4.4.1

50 files `content/enarsi/questions/services/enarsi-4b-*.yaml`, all `draft`, English only (`{ en: … }`).

- Checks: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-4b-` → `50 files, 0 problem(s). Types: single=37 dragdrop=3 multi=8 ordering=2`; `npm run -s content:validate -- --cert enarsi --prefix enarsi-4b-` → `enarsi: 50 files, 0 problem(s), 0 warning(s)`.
- Per objective: 4.3.1 = 25 (logging, debugs, conditional debugs, timestamps, telemetry), 4.4.1 = 25 (IOS DHCP server, relay, client, options, DHCPv6).
- Types: single 37, multi 8, dragdrop 3, ordering 2 (the task's mix adds up to 49; one extra single).
- Difficulty: 13 easy, 25 medium, 12 hard.
- Exhibits: 16 of 50 (configuration extracts, syslog lines, `show ip route 0.0.0.0`, `debug ipv6 dhcp`, telemetry running-config, `debug condition` commands).
- Single answers spread: a 9, b 10, c 9, d 9.

## Sources fetched (2026-12-15, WebFetch)

Cisco: Catalyst 9300 IOS XE 17.15 and 17.12 "Configuring System Message Logs"; Catalyst 9300 17.15 Trace Management (conditional debug and radioactive tracing); Embedded Syslog Manager command reference (logging host, source-interface, trap, buffered, history, synchronous, severity table); Debug command reference A–D (`debug condition`); tech note 10374 (debug commands); Programmability guide 17.18 Model-driven telemetry; DHCP configuration guide XE 3S chapters for server, relay agent and client; IP Application Services command reference (`ip forward-protocol` default ports); IPv6 command reference ipv6 a–g (`ipv6 dhcp relay destination`, `ipv6 dhcp server`, mutual exclusion); tech notes 226237 (robust IOS XE DHCP server), 221891 (DHCP route distance), 22920 (DHCP server options), 213272 (IPv6 dynamic address assignment), 217055 (DHCP snooping, read but not cited). RFCs 2131, 3442, 8415.

## Exhibit layouts

- `show ip route 0.0.0.0`: tech note 221891 (distance changed to 254 for the "before" state; the tech note shows the same route as Known via "static").
- `debug ipv6 dhcp` lines: tech note 213272 (interface name and context changed).
- Syslog lines: 9300 system message logs page (`%LINK-3-UPDOWN`, `%LINEPROTO-5-UPDOWN`, `*Mar  1 18:46:11: %SYS-5-CONFIG_I ...`; values changed to documentation addresses).
- Telemetry subscription: running-config layout from the 17.18 telemetry page (without its `source-vrf` line).
- `debug condition ... / Condition 1 set`: Debug command reference; "Condition 2 set" follows the same pattern.
- Other exhibits are configuration extracts; no `show telemetry`, `show ip dhcp conflict`, `show logging` or `debug ip dhcp server` output is shown (layouts not seen), only described in prose.

## Doubts and deliberate choices

- **Contradictory or platform-dependent defaults avoided** (pipeline FIX notes and own reading): no question depends on the logging buffer size default (102400 on the 9300 page, "disabled on most platforms" in the ESM reference), the `logging monitor` default (debugging on the 9300 page, disabled in the ESM reference), the timestamps default, the DHCP ping timeout (2 s vs 500 ms), the 169.254 fallback, or a snooping switch inserting option 82 by default (tech note 217055 shows "Insertion of option 82 is disabled" in its sample). The option 82/giaddr-zero question states SW1's behaviour in the stem and relies only on the relay guide sentence (relay discards such packets; `ip dhcp relay information trusted`/`trust-all`), with R1 configured as a relay, not a server.
- **NTP** (`log-multi-correlate-devices`): that clocks must be synchronized with NTP for cross-device ordering is not stated on a fetched page; general fact, also in the course chapter.
- **Option 121 vs option 3** (`dhcp-client-option121-router`): the Cisco client guide only says option 121 wins over option 33 (classless vs classful static routes); the rule about the Router option comes from RFC 3442, so the stem asks what RFC 3442 requires, not what IOS XE does.
- **`debug ip packet` on current platforms**: tech note 10374 says it can fail to show transit traffic and recommends platform capture tools; "Embedded Packet Capture" as the named example comes from tech note 226237.
- **`debug condition` with two conditions** (OR logic): which debugs honour conditions is not listed by Cisco, so the stem states that the debug supports conditional debugging.
- **`logging history` and SNMP**: the stem states that R1 already forwards syslog to the NMS as SNMP notifications; the `snmp-server enable traps syslog` command is not named (not verified).
- **Reference titles**: the 9300 Trace Management chapter title is as WebFetch returned it ("Trace Management [Cisco Catalyst 9300 Series Switches]"), although the URL ends with `conditional_debug_and_radioactive_tracing.html`; the other titles reuse the forms already in the bank.
- **Overlap**: enarsi-1a-ad-dhcp-default-route tests which DHCP client default-route distance to choose; `dhcp-client-distance-new-dora` tests only that a new DORA is needed for the change to apply. Stems of `content/enarsi/questions/` were grepped beforehand; no other DHCP or logging question existed. Siblings enarsi-4a/4c (other objectives) were being written at the same time and were not compared.
