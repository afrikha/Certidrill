# Q-sise-4a — SISE profiler questions (4.1.1, 4.2.1)

## Result
- 52 questions in `content/sise/questions/profiler/`, prefix `sise-4a-`, all `status: draft`, English only.
- 4.1.1: 26; 4.2.1: 26.
- Types: single 37, multi 9, dragdrop 4, ordering 2 (target 38/9/4/2).
- Difficulty: 14 easy, 25 medium, 13 hard.
- Exhibits in 14 questions (configurations, ISE settings, profiler debug lines, endpoint attributes).
- `CERT=sise npx tsx factory/validate.ts --prefix sise-4a-`: 52 files, 0 problem(s). `npm run content:validate -- --cert sise --prefix sise-4a-`: 0 problems, 0 warnings.

## Sources fetched (2026-12-15)
- ISE 3.5 Administrator Guide, Asset Visibility chapter (profiling service, probes, policies, feed, MFC, AI proposals, NMAP, SNMP scans).
- ISE 3.5 Administrator Guide, Licensing chapter; ISE 3.5 Release Notes; ISE 3.5 Installation Guide, Policy Service node ports.
- IOS XE 17.15 Security Configuration Guide (Catalyst 9300), Device Sensor chapter.
- Tech note 200292, Configure Device Sensor for ISE Profiling (revised 2026-08-13): source of the device-sensor configuration layout and of the profiler debug line layout used in `sise-4a-cf-sibling-debug`.
- Cisco ISE Performance, Scalability, and Best Practices.

## Doubts and choices
- Feed service and Administrator Modified policies: the 3.5 guide says both that the feed replaces them and that it does not overwrite them. No question depends on it. `sise-4a-upgrade-keep-changes` relies only on the upgrade overwrite, which the guide states without contradiction.
- Same guide: an old note says a custom policy with lower certainty than an overlapping Cisco policy is never assigned. Since 3.3, Overlapping Classification Priority decides between Cisco and admin policies whatever their certainty (default Admin First). `sise-4a-cf-overlap-cisco-first` tests the priority. `sise-4a-cf-sibling-debug` compares only administrator-created siblings.
- Device sensor: the 17.15 guide makes `device-sensor accounting` an IBNS 1.0 task and `access-session ... attributes filter-spec` an IBNS 2.0 task. `sise-4a-sensor-vsa-exhibit` uses an IBNS 1.0-style configuration, as tech note 200292 does. `sise-4a-sensor-ibns2-filter-spec` does not offer `device-sensor accounting` as an option.
- Patch-only features left out: anomalous behavior detection (MAC spoofing) and strict reprofiling are in the 3.5 guide, but the release notes place them in patch 4; the patch 4 license-consumption rules are also left out. `sise-4a-license-tier` uses only the Advantage tier content of the base release. Still in scope as base 3.5 per the release notes: SNMP scans, profiler resiliency (chatty endpoints) and MFC profiling policies.
- `sise-4a-group-hierarchy-exhibit`: the Cisco-IP-Phone group for a child of Cisco-IP-Phone with "No, use existing Identity Group hierarchy" is inferred from the guide's hierarchy description and its examples. This is moderate confidence; check it at review.
- `sise-4a-logical-profile-rule`: the guide does not say whether children of a policy inherit its logical profile membership. The stem names only the Cisco-IP-Phone and Avaya-IP-Phone policies.
- `sise-4a-snmp-query-lldp`: the "LLDP global state Disabled" default comes from the ISE guide's default LLDP table. The 17.15 Catalyst 9300 LLDP page was not checked separately.
- `sise-4a-probe-port-match`: the ports page gives HTTP 8080, while the admin guide says the HTTP probe listens on 80 and 8080. Port 80 is not offered.
- `sise-4a-wifi-analytics-9800`: IOS XE 17.12 was chosen to meet the documented minimum of 17.10.1.

## For FIX-sise-course (chapters 41 and 42)
- Ch41 "Endpoint Owner Directory (enabled by default) … ownership changes only after a successful RADIUS authentication": not in the 3.5 Asset Visibility chapter; verify or remove. No question uses it.
- Ch42 probe table: "DNS: Timeout" and "SNMP Query: retries, timeout, event timeout" are not confirmed by the 3.5 guide. No question uses them.
- Ch42 cites the ISE guide's WLC DHCP bridging advice; that guide's menu path is the AireOS one, so keep the advice generic.
- Ch42 could add: the 17.15 device sensor guide's IBNS 1.0 / IBNS 2.0 split, the 3.5 Probe Status dashboard (Operations > System 360 > Log Analytics > Dashboards), and the NMAP subnet exclusions.
