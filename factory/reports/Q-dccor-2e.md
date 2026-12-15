# Q-dccor-2e — questions DCCOR, domain `compute`, objectives 2.5.1 and 2.6.1

92 files `content/dccor/questions/compute/dccor-2e-*.yaml`, all `draft`, English only. Validator: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-2e-` → `92 files, 0 problem(s). Types: single=67 dragdrop=6 multi=16 ordering=3`. `npm run content:validate -- --cert dccor` → 0 problem(s), 0 warning(s).

- Per objective: 2.5.1 (backup and restore, ids `dccor-2e-br-*`) = 46, 2.6.1 (SPAN/ERSPAN, Intersight and UCS Manager monitoring, ids `dccor-2e-mon-*`) = 46.
- Types: single 67 (33 + 34), multi 16 (8 + 8; one "Choose three." with 6 options, the others "Choose two." with 5), dragdrop 6 (backup types, CLI scopes of the backup policies, recovery tools, UCS fault severity → Intersight alarm severity, `create mon-src` modes, monitoring features), ordering 3 (GUI full state restore, import into a new domain, ERSPAN source session in the CLI).
- Difficulty: 23 easy, 46 medium, 23 hard (2.5.1: 11/23/12; 2.6.1: 12/23/11).
- Single answers spread: a 17, b 17, c 17, d 16.
- Exhibits: 27 questions (13 + 14). CLI exhibits follow the examples of the UCS Manager 6.0 CLI guides (backup operation, `set preserve-pooled-values`, `create backup … disabled`, password encryption key, console restore, origin interface, `create mon-src`, `update-device-connector` output, `show` of a monitoring session). The others are tables of GUI fields (backup policies, backup operation, SEL policy, device connector tabs, vNIC settings) or data tables (domains and releases, addresses, a change record); their field names come from the guides, the values are fictitious (documentation addresses, example.com).
- No scoring NOTE sentence, 1–2 cisco.com references per question, all to pages fetched for this batch.

## Sources fetched

UCS Manager 6.0 Administration Management Guide (GUI and CLI): Backup and Restore, Password Management, Security Management, Role-Based Access Configuration, Cisco Intersight Management / Device Connector. UCS Manager 6.0 System Monitoring Guide (GUI and CLI): Traffic Monitoring, Fault Collection and Suppression, UCS Fault Suppression, Syslog, SNMP, Call Home and Smart Call Home, Statistics Collection Policy, System Event Log, System Monitoring Overview, Core File Exporter, NetFlow Monitoring. Cisco IMC GUI Configuration Guide for M7 and later, Release 6.0: Server Utilities (export/import configuration). Cisco Intersight: Alarms Reference Guide (Intersight Alarms Overview), Virtual Appliance and Intersight Assist Getting Started Guide (Dashboard Settings, backups), Cisco Intersight Data Sheet, Cisco Compute Intersight Hardening Guide White Paper, tech note "Proactive RMA for Intersight Connected Devices" (215172).

## Not verified word for word (review)

- dccor-2e-mon-span-session-admin-shut: the exhibit uses the layout of the `show` command in session mode (activation example, "Monitor33 Enabled Up Active") with the values Disabled / Down / Session Admin Shut, which the guide shows only in the `show eth-mon-session` example.
- dccor-2e-br-admin-role-required: the backup chapter says "admin role"; the option uses the display name "Administrator (admin)" from the RBAC chapter.
- dccor-2e-mon-multi-erspan-facts (option c, correct): the guide says an origin interface is created on each fabric interconnect and its example shows fabrics A and B, but also has the note "Only one Origin Interface is allowed" (read as one per fabric interconnect).
- dccor-2e-mon-span-vnic-direction: the CLI syntax offers `set direction {receive | transmit | both}` for a vNIC source while the note says a vNIC can be monitored in the receive direction only; the stem uses 6536 fabric interconnects, for which the guide also says vNIC transmit monitoring is not supported.

## Contradictory Cisco facts avoided (no correct answer depends on them)

- Traffic monitoring active-session limits: the GUI 6.0 guide (4 unidirectional / 2 bidirectional / 3 mixed) and the CLI 6.0 guide (16 stored, 4 active, direction counts as one from 4.3(4a)) disagree: not asked.
- Fibre Channel session destination: the text says FC uplink port (except 6400/6500/6600) while the FC table of the CLI guide lists only an unconfigured Ethernet port: only the 6400/6500/6600 rule is used (dccor-2e-mon-span-fc-destination-6536).
- CLI examples use `set speed 20gbps` / `8gbps`, which are not in the allowed values: no speed is asked, and the ordering question uses the ERSPAN procedure instead of the local SPAN one (whose `set speed` step is not marked optional).
- Full state restore: "same version" vs "same release train" in the same chapter; the question quotes both.
- The CLI restore offers ftp/tftp while the GUI offers SCP/SFTP only and FTP/TFTP raise an insecure-configuration fault: only SCP/SFTP are treated as valid.
- The CLI full state backup policy step is labelled "all configuration export policy mode" (doc error); Max Files / rotation statements differ between the two policies; tab named "Backup and Export Policy" vs "Policy Backup & Export": none of these is asked.
- Device connector DNS/NTP tabs in the UCS Manager GUI vs the hardening guide ("configure DNS and NTP on the management interface, not in the device connector UI"): questions only say that DNS resolution and an NTP server are required.
- Proactive RMA licensing: the tech note says no license on SaaS (Essentials on CVA), the data sheet lists proactive RMAs under Essentials: no question depends on the license of proactive RMA.
- IVA restore (installer version wording) and the System Restore bullet list without context: not asked.

## Deviations

- "VM-FEX style" wording was avoided; dccor-2e-mon-span-port-profile-change speaks only of the port profile of a virtual machine, as the guide does.
- No `show` layout for a local SPAN session type value ("Span Local"?) was seen, so dccor-2e-mon-span-to-erspan-migration has no output exhibit.
