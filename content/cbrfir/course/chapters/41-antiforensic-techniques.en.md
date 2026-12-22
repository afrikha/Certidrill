Topic 4.1 names five families of antiforensic techniques: geo location, obfuscation, evading detection, data destruction and hindering forensics. NIST SP 800-86 defines the subject in one sentence: a technique "for concealing or destroying data so that others cannot access it". Chapter 13 covers the traces that these tactics leave. This chapter takes the examiner's side: what each family does to your evidence, which second source it cannot reach, and which step comes next. Items give an artifact that looks clean, false or missing, and ask what to conclude.

<!-- section: five-families | objectives: 4.1.1 -->
## Five families, five effects on the evidence

| Family | Effect on the examiner | Typical signs | First reflex |
| --- | --- | --- | --- |
| **Geo location** | The place you see is not the place of the attacker, or the code behaves only in some places | Connections from proxies, VPN exits or Tor; code that reads the language, time zone or public address | Treat the address as a relay; compare with other evidence |
| **Obfuscation** | The data is there but not readable | Encoded, packed or encrypted content, false names and extensions, hidden data | Identify the real type, decode a copy |
| **Evading detection** | The alert never came, or the sandbox saw nothing | Security service stopped, long sleeps, checks for a virtual machine | Ask why the control was silent |
| **Data destruction** | The data is gone from the source | Deleted, overwritten or encrypted files, wiped disks | Stop writes, look for copies elsewhere |
| **Hindering forensics** | The data is there but false or incomplete | Changed timestamps, cleared logs, erased history, deleted backups | Compare two independent sources |

One incident usually shows several families. Classify an action by its **effect on the evidence**. Encrypting a stolen archive before sending it is obfuscation: the content is hidden. Encrypting the victim's files and keeping no key is destruction: the content is lost.

ATT&CK spreads the same actions over several tactics, among them Stealth, Defense Impairment, Command and Control and Impact. Since version 19 there is no single "evasion" tactic, so reason with the technique, not with the tactic name.

> **Exam trap.** Absence of evidence is itself a finding, but only when you can show that evidence **should** exist. "No PowerShell events on this host" means nothing if that logging was never enabled. Check the audit policy and a comparable host first.

<!-- section: geo-location | objectives: 4.1.1 -->
## Geo location: false origin, selective targets, foreign jurisdiction

Geography is used in three ways.

**Hiding the origin.** With a multi-hop proxy, traffic crosses several relays. ATT&CK states the limit exactly: a defender can typically identify the last proxy before the network, and may not be able to identify those behind it. Relays can be Tor nodes, rented servers or compromised home routers, so an address in the victim's own country is no sign of innocence. A forged source address is unlikely once a connection was established; UDP and ICMP are easier to forge.

```text
Sign-in record (UTC)   User     Source address   GeoIP country   Result
2026-11-17 07:58:10    m.okoro  192.0.2.44       FR              Success
2026-11-17 08:21:35    m.okoro  203.0.113.90     BR              Success
```

(Simplified extract.) **It proves** that the account was used from two addresses within 24 minutes. **It does not prove** that somebody was in Brazil: GeoIP locates the registered address, not the person, and either connection could be a VPN exit. **Next step:** look at what the two sessions share or not (device, client, authentication method), ask the user, and search for the second address in other logs.

**Choosing the victim.** Malware can read the time zone, keyboard layout, language or public address, and stay silent outside its target area. ATT&CK describes the discovery as System Location Discovery, and the condition as Execution Guardrails.

**Crossing jurisdictions.** Servers and cloud storage can be in several countries. NIST IR 8006 lists jurisdiction among the challenges of cloud forensics. The examiner's answer is organizational: ask the legal team early, request preservation from the provider, and collect what you control yourself (your own logs, flows and captures).

SP 800-86 adds two rules. Do not send traffic to an apparent attacker's address to "validate" it: the attacker may notice and destroy evidence, or the address may belong to a victim. And do not contact the owner of the address yourself; pass the WHOIS information to management and legal advisers.

> **Exam trap.** A country block rule reduces noise, but it proves nothing about origin and does not stop a relay in an allowed country. Never attribute an attack from GeoIP alone.

<!-- section: obfuscation-evasion | objectives: 4.1.1 -->
## Obfuscation and evading detection: hidden content, silent controls

Obfuscation makes the content hard to read. Evasion makes the control fail to see or to act. The question to ask is different: "what is this?" for the first, "why was there no alert?" for the second.

| What you find | Why it misleads | Examiner's answer |
| --- | --- | --- |
| Extension that does not match the content | Reviews filtered by extension miss it | Read the file header, not the name |
| Archive or volume protected by a password | The header may reveal the format, not the content | Collect memory before shutdown; look for the original files, the tool that made the archive and its command line (event 4688, if command lines are recorded) |
| Image that hides other data (steganography) | The file opens normally | Look for several versions of the same image and for the tool; NIST warns that extraction is often unsuccessful |
| NTFS alternate data stream | The directory listing and the visible size do not show it | Use a tool that lists streams, on a full image |
| Program named like a system file, in another directory | The name reassures | Check the path, signature and parent process |
| Sandbox report with no activity | The sample detected the virtual machine, slept, or waited for a condition | Read the report for the checks themselves, then rerun with a longer time or another environment |

A sandbox that sees nothing is the classic item. ATT&CK separates two reasons. In **Virtualization/Sandbox Evasion**, the code looks for signs of an analysis environment and stops if it finds them. In **Execution Guardrails**, it looks for a value expected on the target (a domain name, a share, an address) and runs only if it finds it. A longer analysis can defeat a sleep, unless the sandbox shortens the pauses: a sample that reads the clock before and after its pause notices it. More time does nothing against a guardrail that waits for the victim's domain name: supply the missing value (share, domain name, public address).

For silent controls, look at the control itself before the malware. Did the agent stop reporting, and when? Did its configuration change? Sysmon records its own service state changes (event 4) and configuration changes (event 16). An endpoint that disappears from the console while it still answers on the network is a finding.

> **Exam trap.** "No threat detected" from a sandbox or an antivirus is not "clean". Unknown remains unknown: compare it with the prevalence, the signature, the origin and the behavior on a real host.

<!-- section: data-destruction | objectives: 4.1.1 -->
## Data destruction: what can still be recovered

| Action | What really happens | Recovery |
| --- | --- | --- |
| Normal deletion | Usually only the pointer is removed; the space becomes free | Often possible until the space is reused |
| Overwriting a file | The content is replaced by constant or random values | Not from that location; look for copies, slack space, backups |
| Disk content or structure wipe | Sectors, or the boot record and partition structure, are overwritten | A damaged structure can leave content behind; wiped content is lost |
| Encryption for impact | Files are unreadable without the key | Backups, or a key if one can be found |
| Deletion of shadow copies and backup catalogs | Recovery functions are removed, often just before encryption | Offline or remote backups |
| Deletion of cloud objects, images or virtual machines | The platform removes the resource | Provider versions and retention, if enabled; the audit log of the deletion. In a versioned S3 bucket, a deletion without a version ID only adds a delete marker; with a version ID, it is permanent |

What you do next decides how much survives:

1. **Limit writes.** Free space can be overwritten at any time. Do not install tools on the disk, and do not run a cleanup.
2. **Collect in order of volatility.** RFC 3227 puts memory before disk, and advises against shutting down before collection is complete.
3. **Take a bit stream image**, not a logical backup: only the image contains deleted files, free space and slack space, and preserves file times.
4. **Look outside the host**: log server, backups, mail server, flow records, endpoint console. The attacker had to control those systems too.

If destruction is still running, containment comes first. Isolating the host from the network keeps memory and stops the spread. If a wiper is overwriting the local disk, however, isolation does not stop it; the responder must then weigh the loss of memory against the loss of the disk, and record the decision.

> **Exam tip.** "Deleted" and "wiped" are different answers. Deleted: image the disk and recover. Overwritten: stop hoping for the original location, and search for another copy.

<!-- section: hindering-forensics | objectives: 4.1.1 -->
## Hindering forensics: false times and missing logs

**Changed timestamps.** NTFS records two sets of times for a file in the Master File Table. `$STANDARD_INFORMATION` is what Explorer shows, and a user-level program can change it. `$FILE_NAME` is handled by the kernel and is harder to change. Volatility 3 lists both with `windows.mftscan.MFTScan`:

```text
Record Number  Attribute Type        Created                     Modified                    Filename
48213          STANDARD_INFORMATION  2019-12-07 09:08:00.000000  2019-12-07 09:08:00.000000  N/A
* 48213        FILE_NAME             2026-11-16 22:41:37.518204  2026-11-16 22:41:37.518204  wuhelper.dll
```

(Other columns omitted.) **It suggests** timestomping: the visible date is years older than the kernel's date, and its seconds are suspiciously round. **It does not prove** it alone. Installers and archive tools can set old dates, a move or rename updates `$FILE_NAME`, and an attacker can alter both sets. SP 800-86 also reminds you that a copy keeps the modification time, and that the clock itself may be wrong. On Linux, a program can set the modification time (mtime), but the change time (ctime) records when the inode last changed. **Next step:** look for an independent record of the same moment, such as Sysmon event 2 (a process changed a file creation time, with the process), a process creation event, or the first sighting in the endpoint console.

**Cleared logs.** Clearing the Windows Security log generates event 1102. It names the account and the logon ID:

```text
<EventID>1102</EventID>
<TimeCreated SystemTime="2026-11-16T22:58:03.114582900Z" />
<EventRecordID>918274</EventRecordID>
<Channel>Security</Channel>
<Computer>FS02.example.com</Computer>
<SubjectUserName>svc-backup</SubjectUserName>
<SubjectDomainName>EXAMPLE</SubjectDomainName>
<SubjectLogonId>0x7c41e9</SubjectLogonId>
```

(Fields extracted from the event XML.) **It proves** that the log was cleared at that time in a session of `svc-backup`. **It does not prove** who was behind the account, nor what was erased. **Next step:** search for the logon ID in the forwarded copy of event 4624 to find the source of the session, then rebuild the missing period from the collector. Old events that are missing **without** an event 1102 can simply have been overwritten, because the log reached its maximum size.

**Changed clock.** Event 4616 records each change of the system time, with the previous and the new time. Use it to correct the events in between, and follow the record IDs, not the times.

**Erased history and backups.** A missing `.bash_history`, or an empty PowerShell history file, removes the user's list of commands. It does not remove audit records, process creation events or endpoint telemetry.

| Lost or doubtful on the host | Independent source |
| --- | --- |
| Local event log | Log collector, SIEM |
| File times | Process events, endpoint console, backups: the first one that contains the file gives its latest possible arrival date |
| Command history | Process creation events with command line, if enabled; audit log |
| Connections of a dead process | Flow records, firewall and DNS logs |
| Deleted file | Backup, mail gateway, sandbox submission, hash seen by other hosts |

> **Exam trap.** The best answer to cleared logs is prepared **before** the incident: forward logs in near real time to a server that host administrators cannot modify. A collector in the same domain needs administrators of its own, because a domain administrator could change it. Larger local logs or stricter local permissions do not resist an attacker who has administrator rights.

<!-- section: key-points -->
## Key points

- Classify by effect: false place, unreadable content, silent control, lost data, false or missing record.
- GeoIP gives the location of an address, usually the last relay. No attribution from it, no traffic sent to it.
- A quiet sandbox report can mean evasion (it saw the sandbox) or a guardrail (it did not see its target).
- Deleted is often recoverable; overwritten is not. Limit writes, memory first, bit stream image, then sources outside the host.
- Timestomping: compare `$STANDARD_INFORMATION` with `$FILE_NAME`, then confirm with an independent source.
- Event 1102 names the account and logon ID that cleared the Security log; the forwarded copy tells the rest.
- One source can be falsified. Two independent sources that agree make a finding.
