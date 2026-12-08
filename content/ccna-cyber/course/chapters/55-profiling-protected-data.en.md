An analyst can only call traffic or a process abnormal after knowing what normal looks like. **Profiling** records that normal: NIST SP 800-61 Rev. 2 defines it as "measuring the characteristics of expected activity so that changes to it can be more easily identified", for example the average and peak bandwidth on various days and times. The exam topics name four elements of a **network profile** (total throughput, session duration, ports used, critical asset address space) and five of a **server profile** (listening ports, logged-in users and service accounts, running processes, running tasks, applications). The last part of the chapter covers the **protected data** that profiles and monitoring exist to guard: PII, PSI, PHI and intellectual property.

<!-- section: network-throughput-duration | objectives: 5.7.1, 5.7.2 -->
## Network profiling: total throughput and session duration

A network profile is a **baseline** measured over a representative period, per link, host and hour of the day. Flow records (NetFlow, IPFIX) are the usual source: 5-tuple, byte and packet counts, first and last timestamps, no payload.

**Total throughput** is the amount of data that crosses a point per unit of time (bits per second on a link, bytes per host per day in flow reports). The profile keeps the average, the peaks and their rhythm.

| Deviation from the throughput baseline | Possible meaning |
| --- | --- |
| A database server sends 40 GB to one internet address at night, against a usual 200 MB | Data exfiltration |
| Inbound traffic to the web servers multiplied by 50, from thousands of sources | Volumetric DDoS |
| A workstation uploads steadily all day | Exfiltration, unauthorized file sharing (P2P) or cloud sync |

**Session duration** is the time between the first and the last packet of a connection. Web requests last seconds, an administrator's SSH session minutes to hours during working hours.

| Duration pattern | Possible meaning |
| --- | --- |
| A workstation keeps a TLS session to an unknown external host open for 14 hours | Command and control channel, reverse shell or tunnel |
| Very short sessions to the same destination at a fixed interval (every 60 s) | Beaconing malware checking in |
| RDP sessions on a server at 03:00, outside any change window | Unauthorized remote access |

```text
Flow summary (generic export), host 10.20.5.14, finance workstation
Start                 Duration   Proto  Destination         Bytes out   Bytes in
2026-11-17 02:14:07   14,388 s   TCP    203.0.113.77:443    3.1 GB      2.4 MB
Baseline for this host: sessions under 300 s, 150 MB out per day, no activity 20:00-07:00
```

Three fields break the baseline at once: the hour, the duration and the outbound volume. Port 443 alone proves nothing.

> **Exam trap.** A low-and-slow exfiltration barely moves the **total** throughput of a link: compare per host and per destination, and look at duration and direction (bytes out much larger than bytes in from a client is unusual). Flow exporters also cut long-lived connections into several records with an active timeout, so add the records of one session before judging its duration.

<!-- section: network-ports-assets | objectives: 5.7.3, 5.7.4 -->
## Network profiling: ports used and critical asset address space

**Ports used** profiles which protocols and ports appear, between which zones and in which direction: DNS (53) only to the internal resolvers, SMTP (25) only from the mail relay, SMB (445) and RDP (3389) only inside, outbound web on 80 and 443.

- A destination port that never appeared before, or a known port between the wrong zones (SMB from a workstation to the internet, DNS from a client straight to an external resolver), is a finding.
- Client source ports are **ephemeral** (IANA dynamic range 49152–65535; operating systems use their own ranges): profile the server-side port, not the random client port.
- A port is not an application. Malware can tunnel C2 over 443, and a legitimate application can use an unusual port. Application recognition (Cisco AVC with NBAR2, next-generation firewalls) or TLS metadata tells what really runs on the port.

**Critical asset address space** is the list of subnets and addresses where the organization's most valuable systems live: domain controllers, databases with customer or patient data, payment systems, industrial control systems, backup servers, management networks. It comes from asset management (chapter 51) and from the data classification below. The analyst uses it to:

| Use | Example |
| --- | --- |
| Prioritize alerts | The same malware alert ranks higher when the destination is in 10.50.0.0/24, the database subnet |
| Write tighter detections | Only the application servers may open TCP 1433 to the database subnet; any other source alerts |
| Spot new or rogue hosts | An address that was never seen answers inside the payment segment |
| Scope an incident | Did the compromised host talk to any critical address? |

> **Exam tip.** If a question asks which network profiling element tells an analyst that a flow concerns the most important servers, the answer is **critical asset address space**, not ports used. Ports describe the service; the address space describes the value of the target.

<!-- section: server-ports-accounts | objectives: 5.8.1, 5.8.2 -->
## Server profiling: listening ports and logged-in users or service accounts

A server profile describes one host in its normal state, so that the analyst can diff it after an alert.

**Listening ports** are the sockets on which the server accepts connections. They should match its role: a web server listens on 80 and 443 and on 22 for management from the admin network, nothing else. The bound address matters as much as the port: `0.0.0.0:3306` (or `[::]:3306`) accepts connections on every interface, while `127.0.0.1:3306` accepts only local ones.

```bash
ss -tulpn
```

```powershell
netstat -ano
Get-NetTCPConnection -State Listen
```

`ss` options: `-t` TCP, `-u` UDP, `-l` listening sockets only (omitted by default), `-p` the process using each socket, `-n` no service name resolution. `netstat -ano` shows all connections and listening ports with numeric addresses and the owning PID.

**Logged-in users and service accounts.** The profile lists who normally has a session on the server (two administrators, during working hours, from the jump host) and which accounts the services run under.

| Account type | Normal profile | Red flag |
| --- | --- | --- |
| Interactive user | Named administrators, from known sources, at expected times | A user who never logs on to this server; a logon at night; a session from a workstation instead of the jump host |
| Service account | Runs one service or application, never logs on interactively, least privilege | An interactive or RDP logon with a service account; new group memberships; use on other hosts |
| Built-in service identities (Windows LocalSystem, LocalService, NetworkService; Linux daemon users) | Own the processes of the operating system and installed services | A shell or script running as one of them |

```bash
who
last -n 20
```

```powershell
query user
tasklist /v
```

`who` lists the current sessions and `last` the recent logins; `query user` lists the sessions on a Windows server with their state, idle time and logon time, `tasklist /v` displays verbose information for each process, and `tasklist /fi "USERNAME eq <user>"` lists only the processes of one account.

> **Exam trap.** A service account is a frequent target because its password rarely changes and it often has broad rights. The profile element that exposes its abuse is **logged-in users/service accounts** (an interactive logon by an account that should only run a service), not running processes.

<!-- section: server-processes-tasks-apps | objectives: 5.8.3, 5.8.4, 5.8.5 -->
## Server profiling: running processes, running tasks and applications

**Running processes** are the programs executing now, each with a PID, a parent, an image path, a command line and an owning user. The profile lists the processes the role needs; chapter 32 describes the expected Windows process tree and the classic anomalies (wrong path, misspelled name, unusual parent).

```bash
ps -ef
systemctl list-units --type=service --state=running
```

```powershell
tasklist /svc
Get-Process
```

**Running tasks** are the jobs the system starts on a schedule or on a trigger: Windows Task Scheduler tasks, Linux cron jobs and systemd timers. They are a classic persistence method (Kill Chain installation phase, chapter 56): a new task that runs a script from a temporary folder every hour is a strong indicator. On Windows, Task Manager and `tasklist` also call processes "tasks"; in a server profile, the scheduled jobs are what this element adds.

```bash
crontab -l
ls /etc/cron.d
systemctl list-timers
```

```powershell
schtasks /query /fo LIST /v
Get-ScheduledTask
```

`schtasks /query /fo LIST /v` lists every scheduled task with its advanced properties (run-as user, schedule, action) in a readable list.

**Applications** are the installed software and their versions. The profile is an inventory: what is approved for this role, at which version. Two kinds of findings follow:

- **Unauthorized software**: a remote access tool, a cryptocurrency miner, a packet capture tool or a second web server on a database host.
- **Vulnerable versions**: the inventory feeds vulnerability management; a server still running a version with a known CVE is a target to patch first.

```bash
dpkg -l
rpm -qa
```

```powershell
winget list
```

`winget list` shows the applications installed on Windows, including those not installed through the Windows Package Manager, and flags available updates; `dpkg -l` and `rpm -qa` list the packages of Debian-based and Red Hat-based Linux systems.

| Observation on a server | Profile element |
| --- | --- |
| Port 4444 now accepts connections | Listening ports |
| `svc_backup` opened an RDP session | Logged-in users/service accounts |
| `powershell.exe` started by the web server process | Running processes |
| A job named `Updater` runs a script from `C:\ProgramData` every 30 minutes | Running tasks |
| An unapproved remote desktop tool was installed yesterday | Applications |

> **Exam tip.** A profile is useful only if it is recorded before the incident: file integrity checksums, a software inventory and the expected listening ports are the baseline; the alert triggers the diff.

<!-- section: pii-phi | objectives: 5.9.1, 5.9.3 -->
## Protected data: PII and PHI

**PII (personally identifiable information).** NIST SP 800-122 defines it as any information that can be used to distinguish or trace an individual's identity, alone or combined with other information, and NIST's wider wording adds any other information that is linked or linkable to an individual.

| Kind | Examples |
| --- | --- |
| Directly identifying | Full name with address, national identification or Social Security number, passport or driver's license number, biometric records, personal email address |
| Linked or linkable | Date and place of birth, employment, education or financial information that, combined with other data, points to one person |

Laws protect PII (the EU GDPR calls it personal data; US state laws require breach notification). The analyst must know where PII lives and detect it leaving, for example with DLP patterns:

```text
US Social Security number pattern:  \b\d{3}-\d{2}-\d{4}\b
Payment card number candidates:     \b(?:\d[ -]?){13,16}\b  (then validated with the Luhn check)
```

**PHI (protected health information)** comes from the US HIPAA rules: **individually identifiable health information** held or transmitted by a **covered entity** (health plans, health care clearinghouses, health care providers that transmit health information electronically) or its **business associate**, in any form or medium (electronic, paper, oral). It links a person to their health condition, the care they received or the payment for that care: a patient record, a lab result with the patient's name, an insurance claim.

- Not PHI: education records covered by FERPA, and employment records held by a covered entity in its role as employer (a hospital's own HR file on a nurse).
- De-identified health information (identifiers removed) is no longer PHI.
- PHI is a subset of PII with extra legal duties (HIPAA Security Rule safeguards, breach notification).

> **Exam trap.** A medical diagnosis without anything that identifies the patient is not PHI; a patient's name and appointment date at a clinic is, because the link between the person and their care is the point. A name and a home address in a retailer's database is PII, not PHI.

<!-- section: psi-intellectual-property | objectives: 5.9.2, 5.9.4 -->
## Protected data: PSI and intellectual property

The exam topics list **PSI** without expanding it. This course reads it as **personal security information**: the data that protects access to a person's accounts and money rather than describing who they are, which is what sets it apart from PII. Some study material expands it instead as protected sensitive information, an umbrella for every class of sensitive data; questions in this course always describe the data, so the category can be decided from the description.

| PSI (access-protecting data) | Why it is protected |
| --- | --- |
| Passwords, PINs, password hashes | Direct account takeover |
| Answers to security questions | Account recovery is bypassed |
| Payment card verification codes, full magnetic stripe or chip data | Card fraud; PCI DSS forbids storing this sensitive authentication data after authorization |
| Private keys, API tokens, MFA seeds | Impersonation of the person or service |

**Intellectual property (IP)** is the organization's own valuable information: trade secrets (formulas, source code, algorithms, manufacturing processes, customer lists, pricing), patent applications before filing, designs, merger plans. Unlike PII and PHI it is protected for the business's sake, by contracts (non-disclosure agreements), access control and DLP rather than by a breach notification law. Its classic threats are departing insiders and espionage.

| Data in the stem | Category |
| --- | --- |
| Customer names with national ID numbers | PII |
| A clinic's appointment list with diagnoses | PHI |
| A user's password reset questions and answers | PSI |
| The source code of an unreleased product | Intellectual property |

> **Exam trap.** The category decides the obligation. A breach of PHI in the US triggers HIPAA duties; a breach of card data concerns PCI DSS; stolen source code is intellectual property, with no personal data at all, and its loss is measured in competitive harm.

<!-- section: key-points -->
## Key points

- Profiling measures expected activity (a baseline) so that changes stand out; record it before incidents and diff after alerts.
- Network profile: total throughput (volume per time, per host and link), session duration (first to last packet; long sessions and regular short ones are suspicious), ports used (server-side ports between zones; a port is not an application), critical asset address space (where the valuable systems are; prioritizes alerts and scopes incidents).
- Server profile: listening ports (`ss -tulpn`, `netstat -ano`; bound address matters), logged-in users/service accounts (service accounts never log on interactively), running processes (`ps -ef`, `tasklist /svc`), running tasks (cron, systemd timers, `schtasks /query`; persistence), applications (inventory, unauthorized software, vulnerable versions).
- PII identifies or traces a person; PHI is identifiable health information under HIPAA (not FERPA education records or employer records; de-identified data is not PHI); PSI protects access (passwords, PINs, security answers, card verification data); intellectual property is the organization's own secrets.
