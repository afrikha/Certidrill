# FIX-encor-bank-assurance — correction pass, ENCOR question bank, domain `assurance`

Scope: `content/encor/questions/assurance/` (110 files: 56 `encor-4a-*`, 54 `encor-4b-*`). Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert encor --prefix encor-4` → 110 files, 0 problem(s), 0 warning(s).
- `CERT=encor npx tsx factory/validate.ts --prefix encor-4` → 110 files, 0 problem(s).
- `npm run -s content:validate -- --cert encor` → bank 1102 files, 0 problem(s), 0 warning(s). The 25 quiz problems are in files outside this task.

All pages were fetched again with WebFetch on 2026-12-08.

## Points from the pipeline Review / FIX notes (Q-encor-4b)

- **IP SLA return code "Timeout"**: no fetched Cisco page names a return code "Timeout". The 26.x IP SLA page lists "Timeout" only as an event that can trigger an SNMP trap. The EOT page names only OK and OverThreshold and says "if not OK, reachability is down". `encor-4b-dd-track-return-codes` now uses target t4 "`reachability`, return code other than OK or OverThreshold". No question depends on the name any more.
- **Score of the inter-device link availability KPI**: the 3.3.x Assurance page gives this KPI only the statuses GOOD (all inter-device links up) and POOR (all down), with no numeric score. The old exhibit (1 of 4 uplinks down) left the KPI undefined. `encor-4b-cc-device-health-kpi` was rewritten so that the answer rests only on documented rules:
  - the exhibit now gives the three category scores (10 / 8 / 10);
  - the page gives the formula MIN(system health, data plane, control plane);
  - "healthy" means a score of 8 to 10;
  - one infrastructure link with errors scores 8 for link errors.

## Changed files

| File | Change | Source |
| --- | --- | --- |
| encor-4b-dd-track-return-codes.yaml | t4 no longer names a "Timeout" return code; explanation adjusted | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/ip/b_26x_ip_9300_cg/configuring_enhanced___object_tracking.html |
| encor-4b-cc-device-health-kpi.yaml | Rewritten on the documented MIN formula and category scores; inter-device link availability no longer involved | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/c_understand_network_health_score_and_kpi_metrics.html |
| encor-4b-multi-sla-jitter-fixes.yaml | Near-duplicate of `encor-4b-sla-pending-trigger` (both answered "schedule the pending operation"). Rewritten: config exhibit of a scheduled operation, correct answers are the default packet train (10 packets, 20 ms) and the random control port / 1967 high-CPU risk | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/nmgmt/b_26x_nmgmt_9300_cg/configuring_service_level_agreements.html |
| encor-4b-nc-ncsshd-not-running.yaml | The exhibit showed `ncsshd : Not Running`. That value appears only in community threads; the 17.15 guide sample shows only "Running". The exhibit is now `show running-config \| include` output (`ip http secure-server`, `restconf`). The unverified "full activation can take some time" was removed, and distractor a is now `ip http server`. | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1715/b_1715_programmability_cg/m_1715_prog_yang_netconf.html |
| encor-4b-dd-rc-status-codes.yaml | RFC 8040 §4.4.1 uses error tag "resource-denied", not "data-exists", for a POST on an existing resource; the explanation now states only the mandatory 409 Conflict | https://www.rfc-editor.org/rfc/rfc8040.html |
| encor-4b-cc-ai-issue-delay.yaml | The explanation of option d gave P1–P4 labels that no fetched page confirms. It now cites the cloud-side batch processing of AI-generated issues, from the About issues page. | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/c_about_issues.html |
| encor-4b-dd-cc-menu-areas.yaml | The Policy target (group-based access control) is now backed by a fetched page ("Policy > Group-Based Access Control"). That page replaces the health-score reference. | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/m_configure-group-based-access-control-policies-and-analytics.html |
| encor-4b-multi-rc-enable.yaml | Added RFC 8040 reference for "MUST NOT be used over HTTP without using the TLS protocol" (the IOS XE guide does not say it) | https://www.rfc-editor.org/rfc/rfc8040.html |
| encor-4b-order-nc-candidate-workflow.yaml | Explanation notes that Cisco's procedure also locks and unlocks running (lock running, lock candidate, edit, commit, unlock both) | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1715/b_1715_programmability_cg/m_1715_prog_yang_netconf.html |
| encor-4a-multi-fnf-9300-rules.yaml | Option c repeated the decision of `encor-4a-fnf-l2-port-channel` (Layer 2 port-channel vs member ports). It now uses the Layer 3 port-channel rule ("not on both at the same time"). | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/nmgmt/b_1715_nmgmt_9300_cg/configuring_flexible_netflow.html |
| encor-4a-fnf-exporter-vrf.yaml | Explanation of option c no longer calls UDP 2055 "a common choice" (editorial, flagged by the writer) | https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/netflow/226065-troubleshoot-netflow-on-ios-xe.html |
| encor-4a-snmp-informs-config.yaml | Explanation of option d no longer claims the CLI hides `version 1` with `informs` (not in the docs); it keeps "SNMPv1 does not support informs" | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/nmgmt/b_1715_nmgmt_9300_cg/configuring_simple_network_management_protocol.html |

## Checked and confirmed (no change)

- **IP SLA (26.x 9300 guide)**:
  - default life 3600 s, `ip sla schedule` syntax with `recurring`, `ageout` and `after`;
  - "Pending trigger" and `notInService` in unscheduled samples;
  - 17.14.1 `configure replace` (the operation stops and restarts; probe type and socket parameters cannot be changed);
  - one-way delay needs NTP, while one-way jitter and loss do not (values 0 without sync);
  - only a Cisco device can be the source for a responder;
  - responder control messages and timestamps;
  - `show ip sla application` operation types (including path-echo);
  - source address default "nearest to the destination".
- **EOT**:
  - delay range 1–180 s;
  - `track ip sla ... {state | reachability}`;
  - `standby track` default decrement 10;
  - `show ip route track table`;
  - `ip route ... track` syntax.
- **Catalyst Center 3.3.x**:
  - AI Assistant (System > Settings > External Services > Cisco Catalyst Cloud, all license tiers);
  - templates (line-by-line over SSH, stop on failure, no rollback, day-0 pushes the entire configuration, commit required for profiles, composites and provisioning);
  - compliance (Write Running Config to Startup Config, session details);
  - SWIM (distribution and activation, scheduled activation, standard image per family);
  - PnP (pnpserver, ciscopnp option 60, devicehelper.cisco.com);
  - site hierarchy (a floor cannot be moved to another building);
  - discovery (CLI and SNMP, SNMPv2c read minimum, NETCONF 830, HTTP(S) for NFVIS);
  - Network Reasoner (Tools menu, Machine Reasoning package, CPU workflow);
  - AI Endpoint Analytics (trust score 1–10, smart grouping);
  - AI Network Analytics (de-identified data, Advantage license, HTTPS through a proxy);
  - 5-hour delay for AI issues;
  - network health 8–10, maintenance mode excluded.
- **NETCONF/RESTCONF**:
  - running not writable with the candidate datastore;
  - confirmed commit 600 s;
  - "RESTCONF does not support confirmed commit" (NETCONF chapter);
  - `clear netconf-yang session` and `clear configuration lock`;
  - privilege 15;
  - named method lists from 17.9.1;
  - port 830 (configurable);
  - percent-encoded interface key URL;
  - media types;
  - `/.well-known/host-meta`;
  - RFC 6241 delete/remove, continue-on-error, unlock by the lock owner only, candidate changes discarded on unlock;
  - RFC 8040 PUT 201/204, plain PATCH merge with 200/204, POST 201.
- **4a**:
  - FNF restrictions and defaults: predefined records, Gi0/0 export, Layer 2 and Layer 3 port-channels, sampler 1/2–1/1024, one monitor per type and direction, one destination per exporter, CEF, protocol key, DSCP 0 / TTL 255 / v9, timeouts 1800/15, record change, exporter change;
  - exporter VRF fix from tech note 226065 (`destination 203.0.113.10 vrf A`);
  - SPAN/RSPAN/ERSPAN rules and limits (66 sessions, 8 source sessions, ERSPAN destinations subtract);
  - SNMP ports and informs, syslog defaults;
  - `debug condition` (output if at least one condition matches, confirmation before the last condition is removed);
  - radioactive tracing commands;
  - ping and traceroute characters, extended ping options (Record up to nine hops, default max TTL 30).
- Reference titles were checked against the fetched page titles, without the " - Cisco" suffix.

## Not confirmed / left as is

- `encor-4b-rc-put-replaced-container`: the JSON body is built from the guide's GET path and RFC 8040/7951; the exact PUT payload on the `logging` container is not shown on a Cisco page. The answer rests on RFC 8040 PUT semantics (replace, 204 when modified).
- `encor-4b-sla-hsrp-default-decrement`: `standby 1 priority` and `standby 1 preempt` are not shown on the EOT page (only the `standby ... track ... decrement` syntax and the default of 10). They are common HSRP commands owned by the FHRP domain.
- `encor-4a-span-destination-port-channel`: the guide says a destination cannot be an EtherChannel; the CLI error text was not seen (the stem shows none).
- Catalyst Center Assurance issue priority labels (P1 critical … P4 warning): only found in non-Cisco-guide sources (Ansible collection, codelab); no question depends on them now.
- `encor-4b-cc-compliance-startup-running` option c: the compliance page does not list the categories that "Fix All Configuration Compliance Issues" covers. It says only that the fix pushes corrective CLI for configuration drift and that startup vs running has its own action. The distractor still holds.
- The 9300 FNF guide is inconsistent on sampler window size (1–1024 vs 0–1024); option b of `encor-4a-multi-fnf-9300-rules` (4096) is wrong under both.
- Course chapter 44 lists issue priorities P1–P4 with labels; not in scope here (FIX-course).
