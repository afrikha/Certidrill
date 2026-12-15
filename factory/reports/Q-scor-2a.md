# Q-scor-2a — questions report (2026-12-15)

56 standalone questions in `content/scor/questions/network/`, prefix `scor-2a-`, English only.

| Objective | Count | single | multi | dragdrop | ordering | Difficulty 1/2/3 |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1.1 | 28 | 21 | 4 | 2 | 1 | 7 / 14 / 7 |
| 2.2.1 | 28 | 20 | 5 | 2 | 1 | 7 / 14 / 7 |

Exhibits in 16 questions. Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-2a-` gives 56 files, 0 problems. `npm run -s content:validate -- --cert scor --prefix scor-2a-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-15)

- FMC Device Configuration Guide 7.4, Inline Sets and Passive Interfaces. FMC 7.6 chapters: Transparent or Routed Firewall Mode, High Availability for Devices, Clustering: Secure Firewall 3100/4200 (both halves read) and Platform Settings (syslog and SNMP parts).
- Security Configuration Guide: Unified Threat Defense, IOS XE 17, Snort IPS.
- Cisco pages: NGFW vs traditional firewall (cisco.com/site), the Multicloud Defense White Paper, the Secure Network Analytics data sheet, the Encrypted Traffic Analytics at-a-glance, the Cisco Telemetry Broker data sheet, the Model Driven Telemetry white paper and tech note 217427 (MDT with YANG Suite).
- Catalyst 9300 IOS XE 17.15 guides: Configuring Flexible NetFlow and Configuring System Message Logs.
- RFCs 3416, 3417, 3954, 5424 and 7011.

## Doubts and choices

- **Bridge groups and clustering contradict each other.** The 7.6 firewall-mode chapter says "Bridge groups are not supported in clustering". The 7.6 clustering chapter supports transparent mode with a BVI and lists only Integrated Routing and Bridging as unsupported. No question depends on this.
- **HA failover triggers.** The page also lists "Interface failure on the active device exceeds the threshold configured". To stay clear of that threshold, the multi item on triggers uses no interface-count distractor; it uses the loss of contact with the management center instead. That distractor is not on the trigger list, but no page says outright that it is not a trigger.
- **MDT show command.** Tech note 217427 prints the command as `show telemetry ietf 100 detail`, which looks truncated. The exhibit uses `show telemetry ietf subscription 101 detail` with the field layout of that page. The `show telemetry internal connection` exhibit follows the tech note's layout, with the state `Connecting`, which the tech note names in prose.
- **FNF `export-protocol`.** The 9300 command table lists only `netflow-v9`, but the examples use `ipfix`. The keyword is not used in any question.
- **UTD Snort policies.** The page does not describe connectivity, balanced and security; it only shows their active signature counts (581, 7,884, 11,224). The question relies on those counts and on the documented default (balanced). Cisco's own examples use inconsistent prompts (`config-engine-std` vs `config-eng-std`), so the exhibits avoid the `fail close` sub-mode prompt. Tech note 217168 (Snort IPS on ISR) now redirects to the retired-products page and is not cited.
- **FTD settings exhibits.** Four exhibits are summaries of management center settings (inline sets, syslog servers), written as labelled fields. They are not CLI output, and no `show` layout was invented for them.
- **FTD syslog default protocol.** The platform settings page gives the defaults as "UDP 514, TCP 1470 must be set by hand" without naming a default protocol. The questions do not depend on one.
- **ETA.** The at-a-glance lists Catalyst 9000, ISR, ASR 1000 and Catalyst 9800 as telemetry sources. Configuration (`et-analytics`) was not fetched and is not used.
- **Kept off the pipeline's contested facts.** RADIUS ports, SGT ranges, DHCP snooping defaults, DLP counts and Trust Monitor all belong to other objectives; none is used here.
