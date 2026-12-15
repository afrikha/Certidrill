# Q-dccor-3d — questions DCCOR, domain `storage`, objective 3.4.1

55 files `content/dccor/questions/storage/dccor-3d-*.yaml`, all `draft`, English only. `CERT=dccor npx tsx factory/validate.ts --prefix dccor-3d-`: `55 files, 0 problem(s)`; `npm run content:validate -- --cert dccor --prefix dccor-3d-`: `0 problem(s), 0 warning(s)`.

- Objective: all 55 on 3.4.1 (SPAN/RSPAN on MDS, Nexus Dashboard SAN Insights, Congestion Analysis, DIRL, Host Path Redundancy, Configuration Monitor, Event Analytics, MDS SAN Analytics and SAN Telemetry Streaming, slow-drain counters and timeouts, port monitor, slowport-monitor, RMON).
- Types: single 40, multi 9 (8 "Choose two." with 5 options, 1 "Choose three." with 6 options, no per-selection scoring sentence), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 27 medium, 14 hard. Exhibits: 18 questions (show outputs, running-config excerpts, one syslog alarm policy).
- Single answers spread: a 10, b 10, c 10, d 10. Option lengths were rebalanced so that the correct option is not systematically the longest.

## Sources fetched (2026-12-15, cisco.com)

- MDS 9000 System Management Configuration Guide 9.x: Monitoring Network Traffic Using SPAN; Configuring RMON.
- MDS 9000 Interfaces Configuration Guide 9.x: Congestion Management (congestion_avoidance_isolation).
- MDS 9000 SAN Analytics and SAN Telemetry Streaming Configuration Guide 9.x: Configuring SAN Analytics; Configuring SAN Telemetry Streaming; Appendix.
- Nexus Dashboard 4.3.1 articles: SAN Insights; Understanding Fabric Overview for SAN Fabrics; Configuring SAN Host Path Redundancy; Event Analytics for SAN Fabrics.

Names follow factory/profiles/dccor.md: Nexus Dashboard only (no DCNM, even where the MDS analytics/telemetry pages still say DCNM), no HyperFlex, no FCoE content (FCoE mentions in the congestion page were not used).

## Contradictory facts avoided (no correct answer depends on them)

- SPAN page: SD port speeds (1/2 Gbps in one place, 2/4/8/16 Gbps for MDS 9700 elsewhere); "the SD port has no port VSAN" vs the example output "Port vsan is 1"; "up to 16 SPAN sessions" vs "a maximum of three sessions with one egress port". No question asks for a speed, a session count or the SD port VSAN.
- RMON page: 900 s vs 2900 s in the sample values; rmon-alarm-hysteresis tests only the rising/falling threshold behaviour.
- ND SAN Insights: baseline recalibration (7-day training vs 14-day reset) and the server-properties menu path (Fabric Management > Advanced settings > Insights vs Server Settings > Insights). si-baseline-training uses only the 7-day training; no menu path is tested.
- ND Fabric Overview, Congestion Analysis: color/level mapping is contradictory (red as Level 1 in one table, Level 3 in another); no question maps a color to a level.
- Congestion Management page: default slowdrain port-monitor policy "active by default" vs example output "Not Active"; portmon-default-slowdrain tests only that the default policy cannot be modified.
- ND Event Analytics: alarm settings path (Fabric Management > Alarms vs Events); not tested.
- `no analytics name <query_name>` removal syntax looks inconsistent on the analytics page; not used. `ip routing` is required for RSPAN but not shown as a command on the SPAN page; not used as an option.

## Exhibit adaptations (review)

- Show-output exhibits follow layouts seen on the fetched pages: `show span session` / `show span session brief`, `show running-config analytics`, `show interface counters` (abridged with "..."), `show interface counters | i fc | discard`, `show rmon alarms`, and the syslog alarm policy example of the ND Event Analytics page. Switch names, interfaces, VSANs and counter values are invented.
- dccor-3d-span-session-no-destination: combines the "inactive as no destination" state line with the source lines of the same `show span session` layout; please check.
- Configuration exhibits use MDS prompts adapted from the guides (MDS1(config-span)#, MDS1(conf-tm-sensor)#, MDS1(conf-tm-dest)#, etc.).

## Doubts

- dccor-3d-order-si-wizard: the step order is derived from the SAN Insights wizard description of the ND 4.3.1 page; the wizard screens were not seen.
- dccor-3d-si-isl-query-placement: option d relies on "SAN Analytics is not supported on NP ports" (analytics page), combined with the ND rule that ISL queries go on storage-edge switches.
- dccor-3d-rmon-alarm-hysteresis: option c is an invented wrong behaviour used as a distractor (not a Cisco statement).
- dccor-3d-dd-si-metrics: metric definitions are paraphrased from the ND page; the "abort" target was reworded to avoid a definition not found in the source.
- dccor-3d-multi-congestion-drop-defaults: relies on "no-credit-drop disabled by default, edge ports only, should be lower than the Fibre Channel congestion-drop timeout" and "congestion-drop default 500 ms, down to 200 ms" from the Congestion Management page.
- dccor-3d-credit-loss-recovery-timer has `shuffle: false` (options in timer order).
- SAN Management Agent (9.4) and other newer analytics features were not used.
