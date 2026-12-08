# Q-encor-3e — ENCOR questions, domain `infrastructure`, objectives 3.2.4 (PBR) and 3.3.1 (NTP and PTP)

55 files `content/encor/questions/infrastructure/encor-3e-*.yaml`, English only, all `draft`. Validator: `55 files, 0 problem(s). Types: single=40 multi=9 dragdrop=4 ordering=2` (`npm run content:validate -- --cert encor --prefix encor-3e-`: 0 problem, 0 warning).

- Per objective: 3.2.4 = 28 (PBR), 3.3.1 = 27 (15 NTP, 11 PTP, 1 NTP/PTP comparison).
- Types: single 40, multi 9 (all "(Choose two.)" with 5 options), dragdrop 4, ordering 2, as specified.
- Difficulty: 14 easy, 27 medium, 14 hard.
- Exhibits (```text): 22 questions; one more (ptp-parent-empty) uses a technician's note.
- Single answers spread: a 8, b 12, c 10, d 10. Multi pairs vary (a/c, a/d, a/e, b/c, b/d).
- No NOTE sentence (all-or-nothing scoring).
- Overlap check: other ENCOR questions touching NTP (encor-4b-sla-oneway-delay-ntp, encor-5b-time-range-clock) and route maps (SD-Access fusion, VRF syslog) test other decisions; none on PBR or PTP.

## Sources fetched (2026-12-08)

- IP Routing Configuration Guide, Cisco IOS XE 17.x — Policy-Based Routing; PBR Default Next-Hop Routes; PBR Support for Multiple Tracking Options.
- Configure Policy-based Routing with Next-Hop Commands (tech note 47121; debug ip policy layout).
- IP Routing Configuration Guide, IOS XE 17.13.x (Catalyst 9300) — Protocol-Independent Features (PBR restrictions).
- IP Routing Protocol-Independent Command Reference, A–R and S–T (set ip next-hop, set ip default next-hop, set interface, match length, match tag, match interface).
- System Management Configuration Guide, IOS XE 17.x — Network Time Protocol; NTP Configuration Guide (C9000) — Network Time Protocol; Basic System Management Command Reference N–T.
- Verify NTP Status with the Show NTP Associations Command (220303); Troubleshoot and Debug NTP Issues (116161).
- Layer 2 Configuration Guide, IOS XE 17.17.x (Catalyst 9300) — Configuring PTP (main PTP source; show ptp brief/port/clock/parent layouts); 17.9 version for comparison.
- Cisco Nexus 9000 Clock Management white paper (BMCA comparison order).
- Troubleshoot PTP on Catalyst 9000 Switches (221062): fetched, not cited.

## Facts taken from pages other than the Catalyst 9300 guides (review)

- BMCA: lower priority1 wins and the comparison order (priority1, class, accuracy, variance, priority2, identity) come from the Nexus 9000 white paper; the 9300 guide gives priority1/priority2 ranges and "255 = cannot be grandmaster" but not "lower wins" explicitly (ptp-bmca-priority1).
- Set-clause evaluation order including where the routing table sits (pbr-set-clause-order) is inferred from the command reference descriptions of each set command, not from one sentence.
- `set ip next-hop verify-availability ... track` and `set interface` / `set default interface Null0` are router features (IOS XE 17 guides); the 9300 guide lists them as unsupported, which pbr-c9300-unsupported tests. Router-scenario stems say "router", not Catalyst 9300.

## Documentation inconsistencies (avoided in questions)

- PBR: the C9350/C9610 smart-switch guide says several `match` commands in one entry are ANDed, the 9300 17.13 guide says separate ACLs in one `match ip address` are ORed. Only the latter (one command, two ACLs) is tested (pbr-match-two-acls).
- NTP: the IOS XE 17 guide text says `ntp primary` while its examples and the command reference use `ntp master`; questions use `ntp master`.
- NTP: the `ntp access-group` keyword order differs between the command reference and the configuration guide; no question depends on the order.
- NTP: `hmac-sha2-256` keys appear only in the C9350/C9610 guide; questions use `md5`.
- PTP 17.17 page: domain range 4–127 with default 0 vs 0–255 in the AES67 table; announce interval default 0 vs 1; transport command spelled `ptp transport ipv4 udp` and `ptp transport-protocol ipv4 udp`; e2etransparent called the default mode while the default profile is "disabled globally"; AES67 step calls `boundary delay-req` "peer delay". None of these is tested.

## Deviations and doubts

- Never saw a `Clock is unsynchronized` status line on a fetched page; no exhibit uses one (ntp-pound-clock-offset is text only).
- `debug ip policy` lines follow the 47121 layout with interface names changed to GigabitEthernet.
- `show route-map` counters and `show ptp port` clock identity changed from the Cisco samples; layouts unchanged.
- ptp-etherchannel-passive uses full interface names (`TenGigabitEthernet1/0/12`) like the guide's generic `show ptp brief` sample; the EtherChannel sample on the same page abbreviates them (`TenGigE`).
- `clock calendar-valid` meaning (ntp-update-calendar distractor) is inferred from the IOS XE 17 NTP configuration example.
- ntp-master-fallback: option d (correct) is a few words longer than b; kept because the two must state both phases.
