# QZ-dcaci-52-syslog-snmp-nexus-dashboard — end-of-chapter quiz, DCACI chapter 52

File: `content/dcaci/quizzes/52-syslog-snmp-nexus-dashboard.yaml`, 10 questions `dcaci-qz-52-01` to `-10`, English only, all `draft`. Objective 5.2.1: questions 1, 3, 8, 9, 10. Objective 5.2.2: questions 2, 4, 5, 6, 7.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 52-syslog-snmp-nexus-dashboard` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | A destination group needs a syslog source |
| 2 | 1 | single | Anomaly against advisory |
| 3 | 2 | single | Empty local file: generation problem, check the source |
| 4 | 2 | single | Onboarding refused: telemetry still active on another cluster |
| 5 | 2 | single | Required communication: Must Talk To |
| 6 | 3 | multi (2 of 5) | What anomaly rules can and cannot do |
| 7 | 3 | ordering (5 of 7) | Change process: pre-change, review, post, snapshot, delta |
| 8 | 3 | dragdrop (5 targets, 7 items) | Missing SNMP item for each ticket |
| 9 | 3 | multi (2 of 5) | Wrong management EPG and source severity too high |
| 10 | 3 | multi (3 of 6) | Scope, source severity and destination severity over six servers |

## Mock-exam overlap

The bank questions of 5.2.1 and 5.2.2 were read. The closest ones, with the difference:

- 3 and `syslog-empty-management-epg`, `syslog-switch-sources-firewall`: the local file is empty here, so the conclusion is the opposite.
- 5 and `nd-compliance-may-talk`: same kinds of rule, opposite need and another answer.
- 7 and `nd-dd-analysis-tools`: order of the whole process, not the choice of a tool.
- 8 and `snmp-objects-roles`, `snmp-policy-pod-group`, `snmp-trap-aggregation`: the bank tests the role of the objects or one case; the quiz asks for a diagnosis among five tickets. Tickets 3, 4 and 5 rest on facts that the bank also uses.
- 9 and `syslog-empty-management-epg`: the EPG is present but of the wrong type, and a second problem is hidden behind it.
- 10 and `syslog-two-severity-filters`, `syslog-matching-sources`: closest pair. The bank tests the severity filters and the scope separately, the quiz combines them.

## Sources

Read with WebFetch on 2026-12-22, which returns extracts and paraphrases, not the raw page: tech notes 225786 (syslog) and 225787 (SNMP); Basic Configuration Guide 6.2(x), pages About Syslog, SNMP, SNMP policy, SNMP trap destination; Fundamentals 6.2(x), Monitoring; ACI MIB Quick Reference; white paper Deploying Cisco ACI Fabrics with Telemetry on Nexus Dashboard; Nexus Dashboard 4.3.1 articles Detecting Anomalies, Identifying Advisories, Analyzing and Troubleshooting Your Network. Reference titles are those already used in the bank; they were not compared character by character with the pages.

## Doubtful points avoided

No answer depends on: the DNs of the monitoring policies; the number of SNMP sources needed to cover the whole fabric (tech note 225787 asks for three, Fundamentals says that the Common Policy is enough); the enforcement of client entries with SNMPv3 (question 8 says SNMPv2c); AES-256; the menu paths; the release of out-of-band telemetry; the subnet of the data network.

## Not confirmed

- Questions 9 and 10: the exhibits are summaries written for the quiz, not device output. The results of `iping` are paraphrased ("no reply", "replies received").
- Question 10: the result for the tenant fault is the combination of the scope rules of Fundamentals and of the severity table of the tech note. No Cisco page shows this case.
- Question 5: the page says that a Must Talk To rule is checked on the following snapshots, but the extract does not name the anomaly raised when a contract disappears.
- Question 7: the page says that a pre-change snapshot cannot be selected in a delta analysis and that the comparison with the base snapshot is automatic. The full process is built from these rules.

## Chapter 52, points to check (not edited)

- "SNMP", client groups: the correction listed in `FIX-dcaci-bank-management.md` (with SNMPv3 the client entries are not enforced on the APIC only, while the switches enforce them) is still not applied. Tech note 225787 confirms it.
- "Nexus Dashboard: onboarding", row "Data network and in-band network in different subnets": the white paper, as read by WebFetch, does not state this rule. It asks for reachability to the in-band addresses, and for different subnets between the management and data networks of Nexus Dashboard. The spine behaviour is documented in the management access page (a spine does not resolve ARP for its in-band address). The source of this row should be checked.
- Same table, PTP: the white paper also requires PTP for traffic analytics, not only for flow telemetry.
- Same table, out-of-band: the white paper says that in-band management must not be configured when out-of-band telemetry is used. The chapter says it, but only in passing.
- No error found in the bank questions of these two objectives.
