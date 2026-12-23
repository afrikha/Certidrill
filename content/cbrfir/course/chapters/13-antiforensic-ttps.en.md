Antiforensics is what an intruder does to conceal or destroy data so that others can't use it. The examiner's advantage is simple: hiding is an action, and actions leave traces. Topic 1.3 asks you to describe these tactics, techniques and procedures. This chapter names them with MITRE ATT&CK, then reads four situations (a cleared log, a false time stamp, a deleted file, a missing history) to separate what was lost from what remains. Chapter 41 returns to the subject by family, with the examiner's countermeasures.

<!-- section: ttp-levels | objectives: 1.3.1 -->
## Tactic, technique, procedure

| Level | Question | Example |
| --- | --- | --- |
| Tactic | Why? The goal of the step | Stay unnoticed |
| Technique, sub-technique | How? The method | Indicator Removal: Timestomp |
| Procedure | How exactly, in this intrusion? | A dropper gives its service file the dates of a system library in the same folder |

A report needs all three: the procedure is what you observed, the technique lets you compare it with other intrusions, the tactic explains the intent.

ATT&CK used to group these methods under one tactic, Defense Evasion. Since version 19 (April 2026) there are two:

| Tactic | Idea | Techniques that hinder forensics |
| --- | --- | --- |
| **Stealth** (TA0005) | Hide or blend in, without touching the defenses | Indicator Removal, Masquerading, Hide Artifacts, Obfuscated Files or Information, Process Injection, Rootkit |
| **Defense Impairment** (TA0112) | Degrade or disable the controls and the monitoring | Disable or Modify Tools (including clearing event logs), Prevent Command History Logging, Modify System Image |

Destroying data may also belong to the tactic **Impact** (Data Destruction, Disk Wipe): there, the goal is to make systems or data unavailable, and the loss of evidence is a side effect. The same deletion can serve either goal; the context decides.

> **Exam tip.** Older material places all of this under "Defense Evasion" and gives older identifiers for log clearing. Learn the technique **names**: the behavior in the stem identifies the technique, whatever the version.

<!-- section: techniques-traces | objectives: 1.3.1 -->
## What each technique leaves behind

| Technique | What the intruder wants you to miss | What usually remains |
| --- | --- | --- |
| Clear Windows Event Logs | Logons, process creations | An event that records the clearing; forwarded copies; the gap itself |
| Disable or Modify Tools | Everything after that moment | Service stop events, audit policy change, a sensor that stops reporting |
| Timestomp | The real arrival date of a file | A second set of times in the file system, journal entries, Sysmon events |
| File Deletion | The tool that was used | File system records, content in free space, execution traces, memory |
| Clear Command History | The commands typed | Process events, memory, a history that starts too late |
| Prevent Command History Logging | The same, in advance | Changed environment or shell settings, active sessions with no history |
| Masquerading | A malicious file among legitimate ones | Wrong path, missing or invalid signature, hash unknown to the vendor |
| Hide Artifacts | Files, users, windows, streams | Raw file system view that differs from the normal listing |
| Email Hiding Rules | Alerts and replies that arrive in a compromised mailbox | The rule itself; the messages, if they were only moved |
| Binary Padding | A file made larger than a scanner's size limit, with a new hash | The junk data; the same behavior |
| Environmental Keying | The payload: its key is derived from values of the target, so it stays encrypted elsewhere | The routine that derives the key, and the values on the victim's systems |
| Virtualization/Sandbox Evasion | The behavior: the file waits, or looks for a virtual machine or a user, before it acts | The checks in the sandbox report: a quiet run is inconclusive, not clean |
| Obfuscated Files or Information | The purpose of a file or command | The decoder, the decoded content in memory (chapter 14) |

The pattern behind the right column: the intruder controls **one** record of the action, rarely all of them. Every technique is answered with a source that the intruder didn't reach: another log, another host, the network, the raw disk or the memory. The same holds for an encrypted channel: the network shows addresses, times and volumes, so look for the content where it is decrypted, in the memory and on the disk of the host.

<!-- section: cleared-logs | objectives: 1.3.1 -->
## Cleared and silenced logs

The first event of a server's Security log on November 17 is this one (extract of the XML view):

```text
<Provider Name="Microsoft-Windows-Eventlog" ... />
<EventID>1102</EventID>
<TimeCreated SystemTime="2026-11-17T22:41:06.512870100Z" />
<Channel>Security</Channel>
<Computer>FS02.example.com</Computer>
<SubjectUserName>svc-backup</SubjectUserName>
<SubjectLogonId>0x5a91c4</SubjectLogonId>
```

- **Proves:** the Security audit log of FS02 was cleared at 22:41:06 UTC, in the logon session `0x5a91c4` of `svc-backup`. Event **1102** is generated every time that log is cleared, and Microsoft says you normally shouldn't see it.
- **Doesn't prove:** what the log contained, or that the owner of the account did it.
- **Next:** search the SIEM or event collector for the same Logon ID in event 4624, which gives the logon type and source address. The local copy of that event was erased with the rest; the forwarded copy wasn't. Then examine the disk image for remnants of the old log file.

Clearing is loud; silencing is quieter. Event **4719** records a change of the audit policy, always, whatever the audit settings, and its field `AuditPolicyChanges` says whether success or failure auditing was removed. With Sysmon, event 4 reports that the service started or stopped, event 16 that its configuration changed.

| You see | Likely explanation to test |
| --- | --- |
| Event 1102, then normal activity | Log cleared once, auditing still active |
| Event 4719 with "Success removed" for Logon, then no 4624 | Auditing silenced; the logons continued |
| No events at all for two hours, no 1102 | Host off, service stopped, files altered, or forwarding broken: check boot events and other hosts |
| Local log complete, SIEM copy stops | Forwarding was cut: compare both to date it |

> **Exam trap.** A missing event isn't proof that nothing happened. The audit category may be off by default, the log may have rolled over, or it may have been cleared. Check the oldest event and the audit policy before you conclude.

<!-- section: timestomp | objectives: 1.3.1 -->
## False time stamps

Timestomping changes a file's times so that it blends into its folder. On NTFS, the Master File Table keeps two sets of times for each file:

| Attribute | Shown by Explorer? | Who can change it |
| --- | --- | --- |
| `$STANDARD_INFORMATION` | Yes | Ordinary programs, through a documented function |
| `$FILE_NAME` | No | Maintained by the kernel; also updated when the file is moved or renamed |

The analyst's worksheet for one suspicious file:

| Source | Value for `C:\Windows\System32\wupdsvc.dll` (UTC) |
| --- | --- |
| `$STANDARD_INFORMATION`, created | 2024-04-01 07:22:14 |
| `$FILE_NAME`, created | 2026-11-17 22:19:03 |
| Sysmon event 11 (file created) | 2026-11-17 22:19:03 |
| Sysmon event 2 (creation time changed) | 2026-11-17 22:19:05 |

- **Proves:** the file appeared on this volume on November 17, 2026 at 22:19:03, and a process changed its creation time two seconds later.
- **Doesn't prove:** malice. Microsoft notes that many processes legitimately change a creation time; installers and archive tools restore old dates.
- **Next:** identify the process named in event 2, check the signature and hash of the file, and use 22:19:03 in the timeline.

ATT&CK also describes **double timestomping**, where both attributes are changed so that they agree. So a mismatch is a strong lead, but a match isn't an all-clear. Compare with sources outside those attributes: the USN change journal, which logs file creations, deletions and changes on the volume, program execution traces, backups, or the date the program was compiled. In the journal, `FILE_CREATE` dates the arrival, `BASIC_INFO_CHANGE` a change of attributes or time stamps, and `RENAME_OLD_NAME` / `RENAME_NEW_NAME` link two names of one file. A record names the file, not the process that changed it.

> **Exam trap.** The "Date created" shown by Explorer is the easiest value to falsify. When the exhibit gives both attributes and they disagree, build the timeline on `$FILE_NAME` and the independent events. And remember the innocent case: copying a file gives it a new creation time and keeps its modification time, so "modified before created" is normal for a copied file.

<!-- section: deletion-hiding | objectives: 1.3.1 -->
## Deletion, wiping and hiding places

"Deleted" covers several situations, and the chance of recovery isn't the same:

| Action | Effect | What the examiner can still get |
| --- | --- | --- |
| Normal deletion | The space is marked free; the content stays until it is overwritten | Often the file, from a bit stream image, with free space and slack space |
| Wiping | The content is overwritten with constant or random values | Rarely the content; often traces of the tool that did it. SDelete also renames a file 26 times to overwrite its name, so the original name comes from another record: change journal, process events, file listings |
| Disk structure wipe | The boot or partition structures are destroyed | Sometimes the partitions, after repair; other hosts' logs |
| Encryption | The content is unreadable without the key | File header, the program used, sometimes the key in memory |
| Physical destruction, degaussing | The media is unusable | Backups, cloud copies, logs of other systems |

This explains two rules of chapter 11: image with a **bit stream** copy, because a logical copy ignores deleted files, and stop using the disk quickly, because each write may overwrite free space. Sysmon helps if it was configured before the incident: event 23 logs a deletion **and keeps a copy** of the file, event 26 only logs it, and event 28 reports that Sysmon blocked file shredding by a tool such as SDelete.

Data can also be present but out of sight:

- **Alternate data streams**: an NTFS file can carry named streams (`report.txt:stream1`). Explorer shows only the size of the main stream. Copying the file to a volume that isn't NTFS strips them, so an evidence copy on a FAT stick loses data. Sysmon event 15 logs the creation of a named stream.
- **Slack space, hidden partitions, Host Protected Area**: invisible to a file listing, visible in a full image.
- **Steganography**: data embedded in an image or another file. NIST calls it harder to detect than encryption; the usual lead is the hiding program itself, or two different versions of the same picture.
- **Masquerading**: a system name in the wrong folder, a double extension, a renamed system tool. Compare name, path, signature and hash.

> **Exam trap.** Encrypted data is easy to notice and hard to read. Steganography is hard to notice at all. If the stem says the analyst "sees nothing unusual but the picture is larger than the original", the technique is steganography, not encryption.

<!-- section: linux-network | objectives: 1.3.1 -->
## Command history on Linux, PowerShell and network devices

| System | Where the history lives | Sign of removal | Other source |
| --- | --- | --- | --- |
| Linux shell | `~/.bash_history`, written when the session ends; path in `HISTFILE` | Empty or missing file for an active user; `HISTFILE` unset | Audit log, remote syslog, memory of a live session |
| PowerShell | `ConsoleHost_history.txt`, written by PSReadLine; the built-in history covers the current session only | File deleted or truncated | Process events, PowerShell logs forwarded to the SIEM |
| Cisco device | Session history, logging buffer, configuration log | `clear logging` or `no logging` in the accounting records | TACACS+ accounting, syslog server (chapter 12) |

A shell history has limits even when it is intact: by default it is written at logoff, so a session still open or killed may be missing, and the user can edit it. It supports a conclusion; it rarely carries one alone. If the suspect session is still open, the commands are in memory: capture memory before closing the session.

<!-- section: reasoning | objectives: 1.3.1 -->
## How to reason and what to recommend

1. **Treat the cleaning as an event.** Put the clearing of the log, the change of times and the deletion on the timeline: they show when the intruder thought the work was done, and with which account.
2. **State the gap.** "The Security log of FS02 before 22:41:06 UTC isn't available on the host" is a finding, not a failure.
3. **Fill it from elsewhere**: forwarded logs, the other end of the connection, NetFlow, the memory image, backups and snapshots.
4. **Keep intent separate.** A log rolls over, an administrator cleans a disk, an installer restores dates. Antiforensics is a conclusion that needs several consistent signs.
5. **Don't over-read tools.** A rootkit can hide processes and files from the running system; compare the live view with an offline image or a memory analysis.

ATT&CK notes that file deletion and timestomping can't easily be prevented, because they abuse normal functions. The recommendations are therefore about keeping evidence elsewhere: forward logs with minimal delay, restrict who can clear or change them, protect history files and log folders with permissions, check that agents report in, keep backups off the system, and alert on 1102, on 4719 and on any sensor that goes silent.

<!-- section: key-points -->
## Key points

- Tactic = why, technique = how, procedure = the exact way seen in this intrusion. ATT&CK v19 replaced Defense Evasion with Stealth and Defense Impairment.
- Event 1102: Security log cleared, with account and Logon ID. Event 4719: audit policy changed. Sysmon 4 and 16: service state and configuration changed.
- Timestomp: compare `$STANDARD_INFORMATION` with `$FILE_NAME`, then with the journal and Sysmon events 2 and 11. A mismatch is a lead, a match isn't an all-clear.
- Deleted content stays in free space until overwritten; wiping leaves traces of the tool rather than content, and the original names may survive only in other records. Only a bit stream image captures free and slack space.
- Alternate data streams are lost on a copy to a non-NTFS volume. Steganography is harder to notice than encryption.
- Missing evidence is a finding: date the gap, look for the copy the intruder didn't control.
- Best defense: logs sent off the host quickly, restricted rights on logs, alerts on clearing and on silence.
