An indicator tells you which address or file an attacker used yesterday. Tactics, techniques and procedures (TTPs) tell you how the attacker works, and therefore what to look for tomorrow, when the address and the file have changed. Topic 2.25 asks you to determine the TTPs from an attack: read alerts, logs or a report, recognize the behavior, give it the right tactic and technique, and say how sure you are. The common language is MITRE ATT&CK, used here in version 20.1 (October 13, 2026).

<!-- section: tactic-technique-procedure | objectives: 2.25.1 -->
## Tactic, technique, sub-technique, procedure

| Level | Question | Example |
| --- | --- | --- |
| Tactic | **Why?** The adversary's goal | Credential Access |
| Technique | **How?** The action that reaches the goal | OS Credential Dumping |
| Sub-technique | How, more specifically | LSASS Memory |
| Procedure | The specific implementation seen in this attack | A renamed copy of a memory dump tool, started from `C:\ProgramData`, writes the memory of `lsass.exe` to `d.tmp` |

A procedure can contain several techniques at once. ATT&CK gives the example of an adversary who uses PowerShell to inject into `lsass.exe` and read credentials: this is PowerShell, Process Injection and Credential Dumping in one procedure.

An **indicator of compromise** is not a TTP: a hash, a domain or an address describes an object, not a behavior. "203.0.113.80" is an indicator. "Downloads a second tool from a web server after the macro runs" is a behavior, which survives a change of address.

> **Exam trap.** A tool is not a technique. "The attacker used PsExec" names a tool. The behavior decides the mapping: copying a file to an administrative share is SMB/Windows Admin Shares (Lateral Movement), and starting it through a temporary service is Service Execution (Execution).

<!-- section: fifteen-tactics | objectives: 2.25.1 -->
## The 15 Enterprise tactics

| Tactic | Goal of the adversary | Typical evidence |
| --- | --- | --- |
| Reconnaissance | Gather information for a future operation | Scans, messages that ask for information |
| Resource Development | Prepare resources: domains, accounts, tools | Look-alike domain registered yesterday |
| Initial Access | Get into the network | Attachment received, exploited web server, VPN logon with a stolen password |
| Execution | Run malicious code | Office process that starts a script interpreter |
| Persistence | Keep the access | New service, Run key, web shell, scheduled task |
| Privilege Escalation | Get higher permissions | Exploited flaw, account added to a group |
| Stealth | Hide, look normal | Encoded commands, system file name in the wrong folder (Masquerading) |
| Defense Impairment | Break security tools and logging | EDR service stopped, event log cleared |
| Credential Access | Steal names and passwords | Read access to LSASS memory, password spraying |
| Discovery | Understand the environment | Series of account, host and share listings |
| Lateral Movement | Move to other systems | Remote logon, file copied to `ADMIN$` |
| Collection | Gather the data | Archive created in a temporary folder, mailbox forwarding rule |
| Command and Control | Communicate with the compromised systems | Regular connections to one external host |
| Exfiltration | Steal the data | Large upload to a storage service |
| Impact | Manipulate, interrupt or destroy | Files encrypted, data deleted |

**Stealth** and **Defense Impairment** replaced the former Defense Evasion tactic in April 2026. Older reports, rules and courses still say Defense Evasion: map again by behavior. Hiding is Stealth; disabling the control is Defense Impairment.

ATT&CK tactics are **not ordered**, and an intrusion does not need all of them: the matrix is a catalogue, not a timeline. The Cyber Kill Chain uses ordered phases at a higher level. The Diamond Model helps to group intrusions. The three complete one another.

> **Exam trap.** The absence of a tactic in your mapping has two explanations: the attacker did not do it, or you did not see it. Write "not observed", not "not used".

<!-- section: mapping-process | objectives: 2.25.1 -->
## The mapping process

ATT&CK's own training gives five steps, for a written report as for raw data:

1. **Find the behavior.** Look for verbs: sent, opened, created, listed, copied, compressed. An address or a victim's sector gives no technique.
2. **Research the behavior.** What does this command, port or option do? Raw data often needs a second source.
3. **Translate the behavior into a tactic.** What was the adversary trying to accomplish?
4. **Identify the technique or sub-technique.** Compare with the description on the technique page, not only with its title.
5. **Compare your results with other analysts.** This reduces bias: a network analyst and an endpoint analyst do not see the same things.

Two rules keep the result honest:

- **Do not be more precise than the evidence.** Many accounts with one or two attempts each are **consistent with password spraying**: write it this way when you know only the pattern. If the log shows neither the accounts nor the number of attempts, stay at Brute Force. Name Credential Stuffing only if the pairs come from another breach. If you know only the goal, stop at the tactic and write that the technique is undetermined: a tactic alone isn't enough to write a detection.
- **Expect concurrent techniques.** One event often shows *what* happens and *how*: a spearphishing attachment (Initial Access) opened by the user (User Execution), or an account listing (Discovery) run in PowerShell (Execution).

> **Exam tip.** Ordering items use these five steps. The usual error is to choose the technique before the tactic. Experienced analysts do take that shortcut, but the training warns that it increases bias.

<!-- section: worked-example | objectives: 2.25.1 -->
## Worked example: from events to TTPs

An analyst has assembled this timeline from the mail gateway, Windows Security events, the EDR and flow records:

```text
2026-12-14 (UTC)  Host         Source     Event
08:57:10          mail gw      gateway    Q4-plan.docm delivered to p.tran@example.com, external sender
09:02:41          WS-0423      4688       New Process Name: ...\powershell.exe
                                          Creator Process Name: ...\WINWORD.EXE
                                          Process Command Line: powershell.exe -EncodedCommand [...]
09:03:05          WS-0423      proxy      powershell.exe downloads update.dat from img.example.net
09:05:12          WS-0423      4698       Task Name: \OfficeSync   Account Name: p.tran
09:20:33          WS-0423      4688       Process Command Line: net user /domain
09:31:47          WS-0423      EDR        rundll32.exe reads the memory of lsass.exe
10:14:02          SRV-FILE01   4624       Logon Type: 3   Account Name: adm-backup   Source: 10.10.4.23
10:14:09          SRV-FILE01   5145       Share Name: \\*\ADMIN$   Relative Target Name: svcupd.exe
11:40:26          SRV-FILE01   4688       archiver run with a password option on D:\Contracts
11:52:00          SRV-FILE01   flow       3.1 GB sent to a public cloud storage service
```

| Time | Behavior | Tactic | Technique |
| --- | --- | --- | --- |
| 08:57 | Attachment sent to a named person | Initial Access | Spearphishing Attachment (T1566.001) |
| 09:02 | The user opened the document | Execution | User Execution: Malicious File (T1204.002) |
| 09:02 | Word starts PowerShell | Execution | PowerShell (T1059.001) |
| 09:02 | The command is encoded | Stealth | Command Obfuscation (T1027.010) |
| 09:03 | A second file arrives from outside | Command and Control | Ingress Tool Transfer (T1105) |
| 09:05 | A task will run the code again | Persistence | Scheduled Task (T1053.005) |
| 09:20 | List of domain accounts | Discovery | Domain Account (T1087.002) |
| 09:31 | Memory of LSASS is read | Credential Access | LSASS Memory (T1003.001) |
| 10:14 | Another account copies a file to `ADMIN$` | Lateral Movement | SMB/Windows Admin Shares (T1021.002), with Valid Accounts (T1078) |
| 11:40 | Files compressed with a password | Collection | Archive via Utility (T1560.001) |
| 11:52 | Upload to cloud storage | Exfiltration | Exfiltration to Cloud Storage (T1567.002) |

**It proves** a sequence of behaviors on two hosts, and the use of `adm-backup` from the workstation of p.tran. **It does not prove** that the password of `adm-backup` came from LSASS (likely, given the order), that `svcupd.exe` was executed (a copy is not an execution), or that the 3.1 GB are the archive (compare size and time). It does not identify a group either.

**Next**: search for `svcupd.exe` in the process events of SRV-FILE01, for other logons of `adm-backup`, for the task `\OfficeSync` on every host, and for the same chain (Word that starts PowerShell) in the last 90 days.

> **Exam trap.** The archive at 11:40 is **Collection**, not Exfiltration: the data has not left yet. In the same way, the download at 09:03 is Command and Control, because Ingress Tool Transfer belongs to that tactic, not to Initial Access.

<!-- section: close-choices | objectives: 2.25.1 -->
## Choosing between close techniques

| Hesitation | What decides |
| --- | --- |
| Phishing or Phishing for Information | The objective. Running code or getting access: Initial Access. Obtaining information or credentials for later: Reconnaissance |
| Password Guessing, Password Spraying or Credential Stuffing | Many passwords on an account; one or a few passwords on many accounts; pairs from the breach of another service. All are Brute Force, Credential Access |
| Exploit Public-Facing Application or Web Shell | The flaw used to enter (Initial Access); the script left on the server to come back (Persistence) |
| Ingress Tool Transfer or Lateral Tool Transfer | From outside to the victim (Command and Control); between internal systems (Lateral Movement) |
| Exfiltration Over C2 Channel or to Cloud Storage | The same channel as the commands; a separate storage service |
| Command Obfuscation or Disable or Modify Tools | Hiding the content (Stealth); stopping or changing the control (Defense Impairment) |

Some techniques have several tactics. **Scheduled Task** belongs to Execution (a script run once), Persistence (a program started again at each logon) and Privilege Escalation (a standard user's program run as SYSTEM). A task with a copied system name is also Masquerade Task or Service (Stealth). **Valid Accounts** belongs to Initial Access, Persistence, Privilege Escalation and Stealth. The context decides: a stolen VPN account used from the internet is Initial Access; the same account used three weeks later to return is Persistence.

> **Exam tip.** When the options contain two true techniques, choose the one that the exhibit **shows**. If the log shows failed logons on 300 accounts with one attempt each, "Valid Accounts" is only true after a success.

<!-- section: using-ttps | objectives: 2.25.1 -->
## What to do with the TTPs

| Use | How |
| --- | --- |
| Hunt and scope | Search for the behavior on all hosts, not only for the hash or the address |
| Detect | The technique page links to a detection strategy with analytics and log sources. For PowerShell: process creation (Sysmon event 1) and PowerShell events 4103 and 4104. Security event 4688 has no command line by default: turn on this setting first |
| Find gaps | Compare the techniques of the incident with the rules and logs you have. A technique with no log source comes before a missing rule |
| Mitigate | The page lists mitigations: for LSASS Memory, protection of the LSASS process and strict use of administrator accounts |
| Predict | From the observed step, prepare the likely next ones: after credential theft, watch remote logons |
| Report | Give the tactic, the technique, the evidence and a confidence level |

Attribution is the weakest use. ATT&CK groups are clusters of activity, names overlap between vendors, and many groups share the same common techniques. "Uses PowerShell and scheduled tasks" fits a large number of them.

A usable report line contains the procedure, not only an identifier:

```text
Tactic       Credential Access
Technique    OS Credential Dumping: LSASS Memory (T1003.001)
Procedure    rundll32.exe read the memory of lsass.exe on WS-0423, 2026-12-14 09:31:47 UTC, user p.tran
Evidence     EDR alert, process tree exported, SHA-256 of the dump file recorded
Confidence   High for the behavior; medium for the reuse of adm-backup
Action       Reset the accounts with a session on WS-0423; hunt for the same behavior on all workstations
```

> **Exam trap.** Covering a technique once does not mean that it is detected. A rule on `-EncodedCommand` sees one procedure of the PowerShell technique; the same technique without that option passes unseen.

<!-- section: key-points -->
## Key points

- Tactic = why, technique = how, sub-technique = how more precisely, procedure = the implementation observed. Indicators and tool names are not techniques.
- ATT&CK v20.1 has 15 Enterprise tactics, without order. Defense Evasion was split into Stealth (hide) and Defense Impairment (break the controls).
- Mapping: find the behavior, research it, choose the tactic, identify the technique or sub-technique, compare with other analysts.
- Stay at the level that the evidence supports, and expect several techniques in one event.
- Archive = Collection; tool download from outside = Command and Control; web shell = Persistence; copy to an administrative share = Lateral Movement.
- A copied file is not an executed file, and shared techniques do not identify a group.
- Use TTPs to hunt, to check log sources and rules, and to choose mitigations.
