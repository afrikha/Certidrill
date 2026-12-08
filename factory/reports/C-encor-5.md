# C-encor-5 — course ENCOR, chapters 39, 41, 42, 43 (EN only)

Checker: `npx tsx factory/check-cert.ts encor 39-multicast 41-troubleshooting-tools 42-netflow-span 43-ip-sla` → `course problems (your chapters): 0`. Everything is still in draft. course.yaml, objectives.yaml and blueprint.yaml were not touched. No .fr.md files were written.

| File | Objectives | Prose words (code excluded) |
| --- | --- | --- |
| 39-multicast.en.md | 3.3.4 (all 5 sections) | about 2,200 |
| 41-troubleshooting-tools.en.md | 4.1.1 (6 sections) | about 1,950 |
| 42-netflow-span.en.md | 4.2.1 (3 FNF sections), 4.3.1 (3 SPAN sections) | about 1,780 |
| 43-ip-sla.en.md | 4.4.1 (4 sections) | about 1,500 |

## Sources fetched

- Catalyst 9300 IOS XE 26.x configuration guides:
  - IP multicast: technology overview, PIM, IGMP, SSM, MSDP, troubleshooting.
  - Flexible NetFlow.
  - SPAN and RSPAN.
  - ERSPAN.
  - IP SLA.
  - SNMP.
  - Enhanced Object Tracking.
  - Conditional debug and radioactive tracing.
  - System message logs.
- Catalyst 9300 26.x command references: IP multicast, network management, system management, IP addressing services.
- Tech notes:
  - 226065 (NetFlow troubleshooting)
  - 10374 (debug)
  - 12778 (ping and traceroute)
  - 13730 (extended ping and traceroute)
- Also used: the IOS debug command reference (conditional debug) and RFC 7761.

## Exhibits

Each output exhibit follows a layout seen on a fetched page, with the values changed:

| Exhibit | Layout source |
| --- | --- |
| `show ip mroute` | 9300 multicast guide, header lines removed |
| ping / traceroute / `show debug` / `show debug condition` | Tech notes 12778 and 10374 |
| `show flow monitor ... cache` and `show flow exporter statistics` | Tech note 226065 |
| `show ip sla configuration` | 9300 IP SLA guide (unscheduled ICMP echo operation) |

`show ip sla statistics`, `show track` for an IP SLA object, `show monitor session` for local SPAN and `show ip route track table` are described, not shown, because I saw no layout for them.

## Deviations and decisions

- Lead paragraphs refer to "the ENCOR blueprint" without quoting a lettered objective number; markers use the codes from objectives.yaml.
- Chapter 39: the SSM range is configured with an ACL (`ip pim ssm range 20`) and not with `ip pim ssm default`, because I did not verify the exact meaning of `default` on the 26.x pages.
- Chapter 42: traditional NetFlow commands (`ip flow ingress`) are not covered. The Catalyst 9300 pages document only Flexible NetFlow; original NetFlow appears only as the contrast with fixed fields.
- Chapter 43: the HSRP preemption command is not shown (it is not on the fetched EOT page). Only the concept "the peer needs preemption" is stated.

## Not verified on a fetched page (stable general knowledge; please review)

- Chapter 39:
  - The GLOP range 233/8 (RFC 2770).
  - 224.0.1.1 = NTP.
  - IGMPv1 has no leave message and no querier election.
  - The use-case table that maps requirements to SSM, bidir or MSDP is editorial.
  - The MAC example 239.1.1.39 → 0100.5e01.0127 was computed by hand.
- Chapter 41:
  - My reading of `U.U.U` (a router beyond the first hop has no route) and of a row of `.`.
  - Syslog severities 0 to 7.
  - The tool-choice table is editorial.
- Chapter 42:
  - IPFIX described as the IETF standard derived from Version 9.
  - "Apply the command twice for both directions" (input and output) is inferred from the syntax.
- Chapter 43:
  - The `path-echo` / `path-jitter` and `tcp-connect` rows of the "responder needed" column.
  - The design advice to source the probe from the primary interface.
  - The advice that the HSRP decrement should exceed the priority difference.

## Doubts

- IP SLA responder syntax. The 9300 guide's syntax line is `ip sla responder {tcp-connect | udp-echo} ipaddress A port P`, but its example is `ip sla responder udp-echo 172.29.139.134 5000` (no keywords). The chapter follows the syntax line. Please confirm.
- udp-jitter inter-packet interval. The 9300 guide's syntax and show output give a default of 20 ms. Its overview text says "every 10 ms". The chapter uses 20 ms.
- The IOS (ios-xml) IP multicast and IP SLA command-reference books were unavailable or redirected to obsolete pages, so all commands come from the Catalyst 9300 26.x documentation. Router-only details may differ, for example `ip multicast-routing distributed`, which the chapter mentions for ISR and Catalyst 8000.
- The validator does not check word counts. Chapter 39 is at the 2,200-word upper bound; the others are inside 1,300–2,200.
