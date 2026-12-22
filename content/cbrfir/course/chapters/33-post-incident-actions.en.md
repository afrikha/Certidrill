The incident is contained and the systems are back: what should change so that it doesn't happen again? Topic 3.4 asks you to recommend actions based on post-incident analysis. The input is a root cause analysis report (chapter 11); the output is a short list of actions, each tied to a finding, with an owner, a date and a way to prove that it works. Exam items show a finding, a timeline or a missing log, then offer four sensible actions: only one answers what the evidence shows.

<!-- section: lifecycle | objectives: 3.4.1 -->
## Where post-incident analysis sits

Two versions of the NIST guide describe this step differently, and study material mixes them:

| | SP 800-61 Rev. 2 (2012, withdrawn April 2025) | SP 800-61 Rev. 3 (April 2025) |
| --- | --- | --- |
| Place | Fourth and last phase, **post-incident activity** | **Improvement** category (ID.IM) of the CSF 2.0 Identify function, fed by every function |
| When | A lessons learned meeting within several days of the end of the incident | Lessons shared as soon as they are identified, not kept until recovery ends; the meeting remains, when recovery is concluding, especially after a major incident |
| Output | Follow-up report, updated policies and procedures, metrics, evidence retention | Improvements to the response program **and** to other cybersecurity activities; an after-action report when recovery ends (RC.RP-06) |

Rev. 2 recommends the meeting after a major incident, and optionally for smaller ones. Its questions are still the best agenda:

- Exactly what happened, and at what times?
- Were the documented procedures followed? Were they adequate?
- What information was needed sooner?
- Did any action inhibit the recovery?
- What would we do differently next time?
- What corrective actions can prevent similar incidents?
- What precursors or indicators should be watched for?
- What additional tools or resources are needed?

The people who handled the incident attend, but also those whose cooperation will be needed next time: system owners, network team, legal, communication. The meeting looks for a weak process, not for a guilty person; otherwise, the facts stop coming.

> **Exam trap.** Remediation of the root cause doesn't wait for the lessons learned meeting. Rev. 3 asks you to remediate root causes **before** restored systems return to production (RC.RP-05). The meeting looks at the wider improvements.

<!-- section: finding-to-action | objectives: 3.4.1 -->
## From finding to recommendation

Take the case of chapter 11: the service account `svc-backup` opened a VPN session without MFA, logged on to the file server FS02 by Remote Desktop, and started ransomware. Each finding calls for its own action:

| Finding | Recommendation | Weak answer |
| --- | --- | --- |
| Service accounts may use the VPN without MFA, under an exception nobody reviews (root cause) | Remove service accounts from VPN access; review every MFA exception, with an expiry date | Reset the password of `svc-backup` |
| RDP is open from the VPN pool to all servers | Allow RDP to servers only from an administration host; segment the VPN pool | Block 198.51.100.23 on the firewall |
| `svc-backup` could write to all shares | Least privilege: only the rights the backup job needs | Awareness training for all staff |
| No alert on an interactive logon by a service account | New detection: event 4624 with logon type 10 or 2 for accounts of the service account group | Buy a second SIEM |
| The night team called the wrong contact for 40 minutes | Correct the escalation list in the playbook; test it in an exercise | Hire another analyst |

The weak answers aren't useless. Resetting the password and blocking the address are **containment and eradication** actions: they close this intrusion, but the next stolen service account opens the same door.

A good recommendation passes four tests:

1. **Traceable**: it names the finding, and the finding rests on evidence.
2. **At the right level**: it corrects the systemic weakness, not only the host that suffered.
3. **Proportionate**: cost and operational impact are lower than the risk it removes.
4. **Verifiable**: someone can test it and say yes or no.

"Improve security monitoring" fails the first and the fourth. "Alert within 15 minutes on any type 10 logon by a member of the service account group, tested monthly" passes all four.

> **Exam trap.** Several options may be true improvements. Choose the one that would have **prevented this incident**, or detected it at the earliest point shown in the timeline. If the stem says that the malware arrived through an unpatched internet-facing application, user training is a distractor; if a user approved a fake sign-in request, a patch is.

<!-- section: visibility-gaps | objectives: 3.4.1 -->
## Reading the visibility gaps

An investigation also shows what the team could not see. The record of the process that started the encryption, extracted from the Security log of FS02:

```text
EventID            4688
TimeCreated        2026-11-17T22:21:55Z   (clock of FS02, 190 seconds fast)
SubjectUserName    svc-backup
NewProcessName     C:\ProgramData\upd\svch0st.exe
ParentProcessName  C:\Windows\explorer.exe
CommandLine        (empty)
```

- **What it proves**: process creation auditing works on FS02, and the program was started from the desktop shell of a session of `svc-backup`, which fits the Remote Desktop logon.
- **What it doesn't prove**: that the program ran without arguments. The command line is empty by default in this event: a group policy setting, "Include command line in process creation events", must be enabled. It applies only if *Audit Process Creation* is enabled too: without that policy, there is no event 4688 at all.
- **What to recommend**: enable the setting on servers, restrict who can read the Security log (command lines can contain passwords), and forward the events to the SIEM.

The same reasoning applies to other gaps:

| Gap found during the investigation | Recommendation |
| --- | --- |
| VPN logs kept 7 days, intrusion started 30 days ago | Longer retention, based on the time attackers stayed undetected in past incidents |
| Logs deleted on the host by the attacker | Forward events in near real time to a separate system with its own accounts |
| Server and firewall times differ by several minutes | NTP on all sources; log in UTC. UTC alone doesn't correct a wrong clock: for this incident, measure the offset of each source |
| Host reimaged before memory was captured | Change the playbook: evidence collection comes before reimaging; give the help desk a capture procedure |
| NetFlow shows a large upload, content unknown | Flow records have no payload: add proxy or endpoint logs for that segment, rather than more NetFlow |
| The SIEM received the event but raised no alert | Write or tune a detection: the data exists, the rule doesn't |

> **Exam tip.** Separate three cases: the event was **not generated** (audit setting), **not collected** (forwarding, retention) or **not detected** (rule, tuning). The recommendation is different for each, and the exhibit tells you which one applies.

<!-- section: metrics | objectives: 3.4.1 -->
## Using the times and other metrics

Rev. 2 suggests measuring the elapsed time from the start of the incident to its discovery, to the initial impact assessment, and to each stage of handling. The case, in corrected UTC times:

```text
2026-11-17 22:07:41  first malicious event (VPN session)
2026-11-18 06:02:19  first alert (mass file rename)
2026-11-18 06:20:00  analyst takes the alert, incident declared
2026-11-18 06:41:00  FS02 isolated
2026-11-19 17:30:00  service restored from backup
```

| Interval | Value | Reading |
| --- | --- | --- |
| Start to alert | 7 h 54 min | The largest gap before containment: invest in detection |
| Alert to declaration | 18 min | Acceptable for a night shift |
| Alert to isolation | 39 min | Faster isolation would have saved few files: encryption had already run |
| Alert to restoration | 35 h 28 min | Check the restoration procedure and the backup tests |

An automatic isolation playbook looks attractive, but it would act after the alert, when most of the damage was done. The timeline points to an earlier detection: the interactive logon at 22:13.

Read metrics with care:

- **Number of incidents handled** measures workload, not quality. Rev. 2 notes that handling more incidents isn't necessarily better: fewer may mean better controls. Count by category.
- **Initial against final impact assessment**: a large difference shows that scoping was too quick.
- **Recurrence**: an incident that repeats a previous one means that an earlier recommendation wasn't implemented, or was the wrong one.
- **Cost and hours** support the request for budget.
- **Counts without a decision** (port scans per week) are activity, not information.

> **Exam trap.** A long time to **detect** isn't corrected by more responders, and a long time to **contain** isn't corrected by more sensors. Find the largest interval that mattered for the damage, then choose the action that shortens it.

<!-- section: prioritize-verify | objectives: 3.4.1 -->
## Prioritizing, tracking and verifying

No organization implements thirty recommendations at once. Sort them by the risk they remove and by the effort they need, and separate the horizons:

| Horizon | Typical content |
| --- | --- |
| Before return to production | Root cause corrected, all affected accounts reset, indicators searched on all hosts |
| Days | New detections from the indicators and techniques of the incident, closed exceptions, corrected contact lists |
| Weeks to months | Segmentation, MFA for remaining access, log retention, playbook changes tested in an exercise |
| Budget cycle | Architecture changes, new tools, staffing |

An entry of the tracking register then looks like this (invented example):

```text
ID          IR-2026-118-03
Finding     Interactive logon by a service account raised no alert
Action      Detection on event 4624, LogonType 2 or 10, service account group
Owner       Detection engineering lead
Due         2026-12-05
Test        Test account logs on by RDP to a lab server; alert expected within 15 min
Status      Implemented 2026-12-03; test passed 2026-12-04
```

"Implemented" isn't "closed": the test closes it. If an action is refused because of its cost, the risk is **accepted by someone with the authority to do so**, in writing, with a review date.

Four outputs are easy to forget:

- **Detection content.** Turn the incident into searches: hashes and domains for a retrospective hunt, and behaviors (chapter 36) for durable rules.
- **Plan and playbook updates.** Rev. 3 asks you to review plans periodically or when a need for significant improvement is identified (ID.IM-04). A step that was skipped, or that slowed the recovery, is such a need.
- **Information sharing.** Indicators and techniques, without personal data or victim details, through a sharing community and with the agreed marking.
- **Evidence retention.** Rev. 2 lists three factors: possible **prosecution**, the organization's **data retention** policy and the **cost** of storage; Rev. 3 keeps them (RS.AN-07). Don't wipe the disks when the ticket closes: ask legal first.

> **Exam trap.** If prosecution is possible, evidence may have to be kept until all legal actions are completed, even beyond the normal retention period for the type of data. The decision belongs to the retention policy and to legal, not to the analyst who needs the storage.

<!-- section: choose-action | objectives: 3.4.1 -->
## Choosing the recommendation in an exam item

| What the analysis shows | Recommend |
| --- | --- |
| Known vulnerability, patch available for months, server missing from the inventory | Correct the asset inventory and vulnerability scanning scope, then patch: the missing inventory entry is the cause |
| Phishing gave the attacker a password; MFA was absent | MFA, preferably phishing-resistant; training comes second |
| The attacker moved from a workstation to database servers | Segmentation and restricted administration paths |
| Local administrator password identical on all workstations | Unique, managed local administrator passwords |
| The same malware returned two days after cleaning | Eradication was incomplete: search for persistence and other hosts, reimage |
| The playbook isolated a production server without approval and caused an outage | Add an approval step for critical assets, instead of removing the automation |
| The alert existed but was closed as a false positive | Review triage criteria and enrichment; tune the noisy rule that hid it |
| The host was isolated, but the attacker continued with the same account from another computer | Add the account to the containment step: disable it when the host is isolated |
| Backups were encrypted too | Offline or immutable copies with separate credentials, and restoration tests |

<!-- section: key-points -->
## Key points

- SP 800-61 Rev. 2: post-incident activity is the last phase, with a lessons learned meeting within several days. Rev. 3: continuous improvement (ID.IM), after-action report when recovery ends (RC.RP-06).
- Each recommendation answers a finding, corrects the systemic weakness, is proportionate and can be tested. It has an owner and a date.
- Containment actions (block an address, reset one password) don't replace the correction of the root cause.
- Visibility gaps: event not generated, not collected or not detected. Event 4688 has an empty command line until a group policy enables it.
- The largest interval that mattered for the damage shows where to invest: detection, triage, containment or recovery.
- The number of incidents measures workload; recurrence shows that an earlier action failed.
- Remediate root causes before systems return to production; accept remaining risk in writing.
- Evidence retention depends on prosecution, data retention policy and cost.
