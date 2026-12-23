# QZ-dcai-44-alerts-log-correlation — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/44-alerts-log-correlation.yaml`: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 4.3.3 (4), 4.3.4 (6). The correct option is the longest in none of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Intersight Help Center, loaded again with Chromium and read directly: Dashboard Management, Suppression Rules, Metrics Alarm Rules, Historical Event Timeline, Settings, Audit Logs.
- WebFetch extracts: NX-OS 10.6(x) System Message Logging and NTP, Nexus Dashboard 4.3.1 "Detecting Anomalies", TAC note 221572 (link flap), RFC 5424, NCCL environment variables, Xid pages.
- No site refused access. No page contained instructions for an AI.
- Recomputed by script: the UTC conversions of question 9, the clock correction of question 10 (13:19:49 + 75 s = 13:21:04), 462 + 47 = 509, 4.096 µs × 2^20 × 7 = 30.06 s.

## Doubts

1. Question 5: the page says that Warning must be lower than Major and Major lower than Critical, and that 0 raises no anomaly for the severity. It does not say how the order applies when Major is also 0, so the question uses only Warning = 0.
2. Question 6: the lists are derived from the documented level of each destination. The stem says that the switch generates all these messages, because the severity level of a facility also filters them.
3. Question 7: the counting rule (active and suppressed) is documented and given in the stem.
4. Questions 9 and 10: invented events. The offsets, the clock error and the retry time of NCCL are given. The link between the port failure and the NCCL error rests on the documented timeout and retry count.
5. Question 3: the list of metrics is that of the help page on 2026-12-22 and may grow.

## Chapter to complete / correct

No error found in `44-alerts-log-correlation`. Additions:

- Section `intersight-alarms`, after "Above 500 active alarms, the rule becomes **System Disabled** and its alarms are cleared.": add that the suppressed alarms count toward the 500, not the acknowledged or cleared ones, and that the rule must be enabled again by hand. Used by question 7. Source: https://intersight.com/help/saas/configure/rules/metric_alarms_rules
- Section `other-logs`, after "shows the alarms, the workflows (firmware, profile deployment) and the error metrics of that slot.": add that the counts cover the complete slot, so a slot can show a healthy topology and an alarm, and give the slot length (24 hours, the default: 30 minutes). Used by question 8. Source: https://intersight.com/help/saas/monitoring/topology/historical_event_timeline
- Section `syslog-nxos`, after the configuration block: explain `logging origin-id` (adds the hostname, an IP address or a string to the messages sent to remote servers). Used by question 4. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-system-message-logging-10x.html
- Same section, "`show logging nvram` keeps the most critical messages after a reload.": add severities 0 to 2, last 100 messages, not configurable (already asked by Q-dcai-4c). Used by question 6. Same source.
- Section `correlation-method`, step 1: add the RFC 5424 time stamp, which carries its offset from UTC, and `isSynced`, which tells whether the clock of the sender is synchronized. Add that a known clock error must be corrected before sorting. Used by questions 9 and 10. Source: https://www.rfc-editor.org/rfc/rfc5424.html
- Section `nd-anomalies`: add that Cisco recommends suspending the alerts of a fabric during a maintenance instead of writing anomaly rules. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/detecting-anomalies.html

No mock-exam question of 4.3.3 or 4.3.4 found wrong. No git command, no sub-agent.
