A root cause analysis (RCA) report explains what happened, why it was possible, and how the team knows. Topic 1.1 asks you to analyze its components: spot the missing element, separate the root cause from a symptom, and judge whether a conclusion rests on evidence. This chapter builds such a report from one case, and teaches the evidence handling behind it: order of volatility, imaging, hashes and chain of custody. Turning the findings into recommendations is the subject of chapter 33.

<!-- section: report-components | objectives: 1.1.1 -->
## The components of the report

NIST SP 800-61 Rev. 3 (April 2025) places this work in the CSF 2.0 outcome RS.AN-03, "Analysis is performed to establish what has taken place during an incident and the root cause of the incident". It asks for three things: the **sequence of events** and the assets involved in each, the **vulnerabilities, threats and threat actors** involved directly or indirectly, and the **underlying or systemic root causes**. NIST gives no report template; a complete report covers these components:

| Component | Question it answers | Typical defect |
| --- | --- | --- |
| Executive summary | What happened, what was the impact, what is being done? | Written for analysts, not for managers |
| Scope and impact | Which hosts, accounts and data? For how long? At what cost? | Only the host that raised the alert is listed |
| Timeline | What happened, in which order, in one time zone? | Mixed time zones, clock drift not recorded |
| Evidence inventory | Which sources, collected by whom, when, with which hash? | A conclusion with no source behind it |
| Technical analysis | How did the attacker get in, move and act? | Tool output pasted without interpretation |
| Root cause and contributing factors | Why was it possible? Why was it not stopped earlier? | The malware is named as the root cause |
| Response actions | What was contained, eradicated and recovered, and when? | Actions missing from the timeline, so they look like attacker activity |
| Limits and open questions | What is unknown, and what else could explain the facts? | Gaps hidden behind firm wording |
| Corrective actions | What prevents a repeat, who owns it, by when? | No owner, no date |

Two sources support this list. SP 800-61 Rev. 2 (withdrawn, still widely quoted) asks for a follow-up report with a formal chronology of events, including time-stamped log data, and an estimate of the damage in money. SP 800-86 adds that a report must weigh **alternative explanations**, fit its **audience** and contain **actionable information**: law enforcement needs highly detailed information, senior management a high-level overview.

> **Exam trap.** An RCA report is not the incident ticket. The ticket records what was done; the RCA explains why the incident was possible. If a draft lists the malware, the cleaned hosts and the closing date, the missing component is the root cause.

<!-- section: timeline | objectives: 1.1.1 -->
## Building the timeline

The timeline is the backbone: a wrong order of events gives a wrong cause. The case: a file server is encrypted overnight. These are the analyst's notes, with field names kept from the source events:

```text
VPN01  2026-11-17T22:07:41Z              session start user=svc-backup src=198.51.100.23
                                         assigned=10.30.8.14 mfa=no
FS02   2026-11-17 23:16:10 local, UTC+1  Event 4624 LogonType=10
                                         TargetUserName=svc-backup IpAddress=10.30.8.14
FS02   2026-11-17 23:21:55 local, UTC+1  Event 4688 SubjectUserName=svc-backup
                                         NewProcessName=C:\ProgramData\upd\svch0st.exe
SIEM   2026-11-18T06:02:19Z              alert "mass file rename" host=FS02
Clock check at collection: FS02 is 190 seconds fast; VPN01 and SIEM use NTP
```

Convert everything to UTC, then correct the drift. The logon at 23:16:10 local is 22:16:10 UTC on the server's clock, so **22:13:00 UTC** in reality. The process started at 22:18:45 UTC.

| UTC | Event | Source |
| --- | --- | --- |
| 22:07:41 | VPN session opened as `svc-backup`, without MFA | VPN01 |
| 22:13:00 | Remote Desktop logon (type 10) on FS02 from the VPN address | FS02, event 4624 |
| 22:18:45 | `svch0st.exe` starts from `C:\ProgramData\upd` | FS02, event 4688 |
| 06:02:19 | First alert | SIEM |

What it proves: the credentials of `svc-backup` were used, from that VPN session, to log on to FS02 and start the program. What it doesn't prove: who used them, or how they were obtained. What to do next: look for `svc-backup` and 10.30.8.14 on every other host (scope), and for earlier VPN sessions of the same account (true start). The 7 hours 55 minutes between first access and alert is a finding too: nothing detected an interactive logon by a service account.

Keep the original time stamp next to the corrected one. RFC 3227 asks you to note, for each time, whether it is local or UTC, and to document the **clock drift** of each system. If a log doesn't state its time zone, derive its offset from an event that a source with a known time also recorded, and say so in the report.

> **Exam trap.** The time of the alert is not the time of the incident. The first alert marks detection; the first malicious event marks the start. An answer that restores a backup taken "just before the alert" restores a system that was already compromised.

<!-- section: root-cause | objectives: 1.1.1 -->
## Root cause, contributing factor, symptom

Ask "why was that possible?" until the answer is something the organization can correct, and stop when the evidence stops:

| Layer | In this case |
| --- | --- |
| Symptom | Files on FS02 are encrypted |
| Immediate cause | `svch0st.exe` ran with an account that could write to all shares |
| Attack vector | A VPN logon with valid credentials of `svc-backup` |
| Contributing factors | RDP open from the VPN pool to servers; no alert on interactive logons by service accounts |
| Root cause | Service accounts may use the VPN without MFA, under an exception that nobody reviews |

Test a candidate root cause with two questions. **If it had been corrected, would the incident have happened?** Without the exception, the stolen password would not have opened a session. **Does it explain more than this one host?** The exception covers every service account, so it is systemic; deleting `svch0st.exe` corrects one file.

An incident can have more than one root cause, and the human error in the chain is rarely the last answer: "an administrator made a mistake" leads to "why did the process let the mistake reach production?".

Write the confidence of each link. "The password was phished" is a **hypothesis** here: reuse on a breached site or password guessing explains the same VPN session. SP 800-86 asks for a methodical attempt to prove or disprove each plausible explanation. Failed VPN logons before 22:07 would support guessing; none would weaken it. If the evidence can't decide, the report says so.

> **Exam tip.** In "which is the root cause?" questions, the options usually mix a symptom (encrypted files), a tool (the ransomware), a vector (stolen credentials) and a weakness in a control or process. Choose the weakness, as long as the exhibit supports it.

<!-- section: collection-order | objectives: 1.1.1 -->
## Collecting in the right order

A root cause that depends on memory is lost if the first action is a reboot. RFC 3227 says to proceed from the volatile to the less volatile, with this example order:

1. Registers, cache
2. Routing table, ARP cache, process table, kernel statistics, memory
3. Temporary file systems
4. Disk
5. Remote logging and monitoring data relevant to the system
6. Physical configuration, network topology
7. Archival media

It also puts **collection before analysis**: don't examine the first host in depth while volatile data disappears on the second. At this level, the exam gives a situation rather than the list:

| Situation | Decision |
| --- | --- |
| Host running, malware suspected in memory | Isolate it from the network, keep it powered on, capture memory, then the disk |
| Encryption still in progress | Containment can't wait: isolate at once; if files are still being destroyed, stopping the damage may outweigh the memory. Record who decided and why |
| Host to power off, volatile data already saved | An orderly shutdown may delete temporary files or trigger a cleanup by the malware; removing the power keeps them but may corrupt open files. SP 800-86: unplug the cord at the back of the computer, not at the wall outlet, because of a possible UPS |
| Host already off | Don't start it: image the disk through a write blocker. The volatile data is gone, and the report says so |
| Critical server that can't stop | Memory capture and a live logical or snapshot copy; note that the data changed during the copy |
| Virtual machine | A snapshot that includes memory may capture both at once (chapter 17) |
| Logs that rotate or expire | Export them early, even if they are "less volatile": the retention period is the real deadline. SP 800-86 names overwritten log files as non-volatile data that is still dynamic |

Three warnings of RFC 3227 are classic distractors: don't shut down before collection is complete, because startup or shutdown scripts may have been changed to destroy evidence; don't trust the programs on the system, but run statically linked tools from read-only media (a kernel rootkit can deceive even these); and don't run programs that change the access time of every file. It adds that cutting the network may trigger a "deadman switch" that wipes evidence. Weigh that risk; it isn't a reason to leave an infected host connected.

> **Exam trap.** "Isolate" and "shut down" are both containment, but only isolation keeps memory. When the stem says evidence is needed and the host is running, the first action is never reboot, shut down, reimage or run a full antivirus scan.

<!-- section: integrity-custody | objectives: 1.1.1 -->
## Images, hashes and chain of custody

RFC 3227 asks for a bit-level copy of the media, and for analysis on **a copy of that copy**. In practice there are three objects: the original (sealed), the master image (verified, stored) and the working copy (used). A bit stream image includes free space and slack space and preserves file times; a logical backup misses deleted files.

Hash the source before imaging, then the image, then the source again, to show that imaging didn't alter it. Hash the working copy before each analysis. A later check of the case:

```text
FS02 disk image, SHA-256 recorded in the case file
master image   at acquisition   2026-11-18 09:40 UTC   9c1f4be2...7d03a6
working copy   at creation      2026-11-18 10:25 UTC   9c1f4be2...7d03a6
working copy   before analysis  2026-11-20 08:05 UTC   41e07ab9...c2f518
```

What it proves: the working copy changed between November 18 and 20. What it doesn't prove: tampering, because mounting an image with write access also changes it. It says nothing against the master. Next step: verify the master image; if it still matches, create a new working copy, repeat any analysis done on the altered one, and record the event. Changing the recorded hash to the new value would destroy the evidence's credibility.

The **chain of custody** answers another question: who held the evidence? RFC 3227 lists what to document: where, when and by whom the evidence was discovered, collected, handled or examined; who had custody, for which period and how it was stored; when and how it changed hands. Access must be restricted and recorded.

| Defect | Consequence |
| --- | --- |
| Hash matches, but no record of who held the disk for two days | Content is unchanged since the first hash; custody is broken and can be challenged |
| Custody complete, no hash at acquisition | Nobody can show that the image equals the source |
| Hash computed only after the analysis | Proves nothing about the state before it |
| Evidence copied from a live system | A difference from a later image is expected; document why |

SP 800-61 Rev. 3 is pragmatic: formal chain-of-custody procedures may not be used for every incident, but collected data is still evidence, and the records' **integrity and provenance** are preserved (RS.AN-06, RS.AN-07). When prosecution or a disciplinary case is possible, decide on the formal procedure before collecting.

> **Exam tip.** Hash = the content didn't change. Chain of custody = the handling is accounted for. Write blocker = the source wasn't changed by the acquisition. Match the control to the exact weakness in the stem.

<!-- section: evaluating-report | objectives: 1.1.1 -->
## Judging a draft report

Exam items often show a few sentences of a report and ask what is wrong. Compare each statement with its evidence:

| Statement in the draft | Verdict |
| --- | --- |
| "The root cause was ransomware." | A tool, not a cause: ask how it could run and spread |
| "The user of `svc-backup` attacked the server." | The logon proves the use of credentials, not a person |
| "The attack came from 198.51.100.23, so the group is in that country." | An address identifies infrastructure, not an actor |
| "No other host was affected." | Acceptable only if the other potential targets were searched for the same indicators and for persistence (RS.AN-08), and the report says how |
| "The attacker stole no data." | Absence of logs is not absence of theft: state which logs exist and which don't |
| "MFA is now required for all VPN accounts, owner: network team, due December 15." | A good corrective action: tied to the root cause, with an owner and a date |

Rev. 3 also asks for an after-action report when recovery ends (RC.RP-06): the incident, the response and recovery actions, and the lessons learned. And it asks to remediate the root causes **before** restored systems return to production (RC.RP-05): restoring FS02 while the VPN exception still exists invites the same incident.

<!-- section: key-points -->
## Key points

- Components: summary, scope and impact, timeline, evidence inventory, technical analysis, root cause and contributing factors, response actions, limits and open questions, corrective actions with owner and date.
- NIST SP 800-61 Rev. 3, RS.AN-03: sequence of events and assets, vulnerabilities and threats involved, underlying or systemic root causes.
- Timeline: one time zone (UTC), clock drift recorded, original time kept. First alert is detection, not the start.
- Root cause = the correctable weakness that made the incident possible; malware is a tool, stolen credentials a vector, encrypted files a symptom.
- State alternative explanations and confidence; credentials used are not a person identified.
- Order of volatility (RFC 3227): registers and cache; routing table, ARP cache, process table, kernel statistics, memory; temporary file systems; disk; remote logs; physical configuration; archives. Collect before analyzing.
- Isolate rather than power off; analyze a copy of the verified copy; hash the source before and after imaging, and each copy before use.
- A hash proves unchanged content, the chain of custody accounts for the handling: a report needs both when it may be challenged.
