# Q-encor-4a — questions ENCOR, domain assurance, objectives 4.1.1 / 4.2.1 / 4.3.1 (EN only)

## Result

- 56 standalone questions in `content/encor/questions/assurance/`, prefix `encor-4a-`, all `status: draft`, English only (no `fr` key).
- Per objective: 4.1.1 = 19, 4.2.1 = 19, 4.3.1 = 18.
- Types: 41 single, 9 multi (all "Choose two."), 4 dragdrop, 2 ordering.
  - 4.1.1: 14 single, 3 multi, 1 dragdrop, 1 ordering.
  - 4.2.1: 14 single, 3 multi, 2 dragdrop.
  - 4.3.1: 13 single, 3 multi, 1 dragdrop, 1 ordering.
- Difficulty: 14 easy, 28 medium, 14 hard.
- 17 questions have an exhibit.
- No scoring NOTE sentences.
- Correct answers are spread over a, b, c and d. Multi answer pairs vary. No correct option is more than 20 % longer than the longest wrong option.
- Checks:
  - `CERT=encor npx tsx factory/validate.ts --prefix encor-4a-` → `56 files, 0 problem(s)`
  - `npm run content:validate -- --cert encor --prefix encor-4a-` → `0 problem(s), 0 warning(s)`

## Sources fetched (2026-12-08) and used as references

Catalyst 9300, IOS XE 17.15.x:
- Configuration guides: Configuring Flexible NetFlow, Configuring SPAN and RSPAN, Configuring ERSPAN, Configuring Simple Network Management Protocol, Configuring System Message Logs, Trace Management (conditional debugging and radioactive tracing).
- Command references: Network Management Commands (`cache`, `snmp-server host`, FNF command list), System Management Commands (logging severity table, `show debug`).

Tech notes:
- 226065 Troubleshoot Netflow on IOS XE
- 12778 Understand Ping and Traceroute Commands
- 10374 Understand Important Information on Debug Commands
- 13730 Understand the Extended Ping and Extended Traceroute Commands

Also used: the Cisco IOS Debug Command Reference, Commands A through D (`debug condition`).

## Exhibit layouts

Each output exhibit follows a layout seen on a fetched page. The values were changed and some lines were dropped.

| Exhibit | Layout source |
| --- | --- |
| ping / ping with `source` | 12778, 226065 |
| traceroute | 12778 |
| `debug ip packet` with ACL | 12778 |
| `show debug condition` | 10374 |
| syslog lines `%LINK-3-UPDOWN`, `%LINEPROTO-5-UPDOWN`, `%SYS-5-CONFIG_I` | 9300 system message logs guide |
| `show flow exporter statistics`, `show flow monitor ... cache`, `show running-config \| section flow exporter` | 226065 |
| `show monitor session erspan-source detail` (lines removed) | 9300 ERSPAN guide |

The other exhibits are configuration snippets.

## Decisions

- The references are the 17.15.x Catalyst 9300 pages. The course chapters 41 and 42 were written from 26.x pages (report C-encor-5). The facts used in the questions were checked on the 17.15 pages.
- Conditional debug questions use `debug condition ...` from the IOS debug command reference. Tech note 10374 uses the older form `debug interface serial 3`.
- `order-radioactive-tracing` has 4 steps: mac → start → stop → show trace. `show platform condition` is optional verification and was left out, so the order is unambiguous.
- `order-erspan-deployment` follows Cisco's note to configure and enable the destination session on the termination switch before the source session. The stem states this constraint.
- The FNF ordering was not written because record and exporter can be created in either order. Both ordering items are therefore in 4.1.1 and 4.3.1.
- The IPFIX exporter uses `export-protocol ipfix`. This keyword appears in the guide's examples and in the command list, although the procedure's syntax line shows only `netflow-v9`.
- Two facts that platform hardware could make ambiguous were left out:
  - FNF behaviour when packets of one flow enter on two interfaces (per-ASIC-core tables).
  - The SNMP effect of `snmp-server host` alone.

## Doubts for review

- Chapter 41 gives syslog timestamps as "Enabled" by default on the Catalyst 9300. The 17.15 system message logs guide gives "Disabled". No question relies on this default. Please check the chapter against the 26.x page.
- The title of the 17.15 "Trace Management" page contains a double space before the bracket. The reference uses a single space.
- `fnf-exporter-vrf`, explanation of option c: calling UDP 2055 "a common choice" is editorial. 2055 appears in Cisco's examples; no page calls it a default.
- `span-destination-port-channel`: the stem says the command "fails". The guide says a destination cannot be an EtherChannel, but I saw no example of the error message, so none is shown.
