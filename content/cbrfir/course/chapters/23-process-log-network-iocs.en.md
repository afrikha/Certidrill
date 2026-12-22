One suspicious sign is a lead; three signs that agree on the same process, session and minute are a finding. This chapter works through the three sources that CBRFIR names for finding indicators of compromise on a host: processes, logs (including cloud and application logs) and network traffic. For each one, the skill tested is the same: spot the element that doesn't fit, say what it proves, and choose the next query.

<!-- section: method | objectives: 2.3.1, 2.3.2, 2.3.3 -->
## An anomaly is not yet an indicator

An **anomaly** is a difference from what is normal here. An **indicator of compromise** is something you can search for on other systems: a hash, a path, a command line, an address, a pattern of behavior. The hash of an abused system program such as `rundll32.exe` isn't one: search its command line. The analysis turns the first into the second.

| Step | Question | Join key |
| --- | --- | --- |
| Process | Which program, started by whom, with which command? | PID and start time, parent PID |
| Session | Which logon does it belong to? | Logon ID |
| Connection | Which process talked to which address? | PID, source port, time |
| Scope | Where else is it present? | Hash, path, name, address |

A PID is **reused** after a process ends, so always join on the PID **and** the time. Check the clocks too: Sysmon and CloudTrail write UTC, while an exported view may use local time.

<!-- section: process-context | objectives: 2.3.1 -->
## Process analysis: name, path, parent, account, time

A name alone proves nothing, because anyone can choose it. Shortened output of `windows.pstree` in Volatility 3, on the memory image of ACC-PC017:

```text
PID       PPID  ImageFileName   CreateTime               Path
904       772   services.exe    2026-11-26 07:58:03 UTC  C:\Windows\System32\services.exe
* 1288    904   svchost.exe     2026-11-26 07:58:05 UTC  C:\Windows\System32\svchost.exe
* 2140    904   svchost.exe     2026-11-26 07:58:06 UTC  C:\Windows\System32\svchost.exe
5016      4980  explorer.exe    2026-11-26 08:49:58 UTC  C:\Windows\explorer.exe
* 7736    5016  svchost.exe     2026-11-26 08:51:12 UTC  C:\ProgramData\Halden\svchost.exe
** 8120   7736  cmd.exe         2026-11-26 08:52:40 UTC  C:\Windows\System32\cmd.exe
```

The stars show the depth in the tree. PID 7736 has a system name, but three things are wrong: its path, its parent and its start time, 53 minutes after the real ones. ATT&CK calls this [Match Legitimate Resource Name or Location](https://attack.mitre.org/techniques/T1036/005/), a form of masquerading.

- **Proves**: a program using a system name ran from `C:\ProgramData\Halden` in a user's desktop session and started a command interpreter.
- **Doesn't prove**: what `cmd.exe` did, or how the file arrived.
- **Next step**: read the command lines, dump the file and hash it, then list the connections of PID 7736.

A path in `System32` doesn't clear a process either. If name, path and signature are right but the behavior is not (a `notepad.exe` with network connections), suspect injected code and examine its memory (chapter 21). The recorded parent can be false ([Parent PID Spoofing](https://attack.mitre.org/techniques/T1134/004/)). On Linux, a process can change the command line that `ps` shows: `/proc/<pid>/exe` gives the real program.

> **Exam trap.** The most suspicious line isn't always the strangest name. An unknown name in `Program Files` with a valid signature and a known parent is usually an application you don't know. A **known** name in the wrong place is worse.

<!-- section: process-compare | objectives: 2.3.1 -->
## When two process lists disagree

`windows.pslist` follows the list that the system maintains; `windows.psscan` searches memory for process structures. Compare them, then read the exit time:

| pslist | psscan | ExitTime | Reading |
| --- | --- | --- | --- |
| Present | Present | Empty | Running process |
| Absent | Present | **Filled** | Process that ended: its structure is still in memory |
| Absent | Present | Empty | Possibly hidden from the system's list: examine first |
| Present | Absent | Empty | Damaged or paged structure: check with another plugin |

On a live host, compare the output of the local tools with an independent source: the EDR telemetry, a memory image, or a port scan from another machine. NIST SP 800-86 warns that a rootkit can make local tools give false results.

For the network side, `windows.netscan` gives the owner of each connection, which a firewall can't:

```text
Proto  LocalAddr   LocalPort  ForeignAddr    ForeignPort  State        PID   Owner
TCPv4  10.20.4.17  49822      198.51.100.77  443          ESTABLISHED  7736  svchost.exe
TCPv4  10.20.4.17  49790      10.20.1.12     445          CLOSED       4     System
```

<!-- section: host-logs | objectives: 2.3.2 -->
## Host logs: follow the Logon ID

Three Security events, joined, tell the story:

```text
08:49:55  4624  TargetUserName svc-print   LogonType 10   TargetLogonId 0x5d3a1f
                IpAddress 10.20.9.44
08:51:12  4688  SubjectUserName svc-print  SubjectLogonId 0x5d3a1f   NewProcessId 0x1e38
                NewProcessName C:\ProgramData\Halden\svchost.exe
                ParentProcessName C:\Windows\explorer.exe
08:51:14  5156  ProcessID 7736   Direction Outbound   DestAddress 198.51.100.77   DestPort 443
                Application \device\harddiskvolume3\programdata\halden\svchost.exe
```

The logon and the process share the Logon ID `0x5d3a1f`. The process and the connection share the PID: 4688 writes it in hexadecimal, here 5156 shows it in decimal, and `0x1e38` is 7736. The conclusion is a chain: a **service account** opened a Remote Desktop session (type 10) from 10.20.9.44, started the program and the program called out. The next host to examine is **10.20.9.44**, not only this one.

It doesn't prove that the owner of `svc-print` is involved: the account was used. Recommend disabling or resetting it, and search all 4624 events for this account.

| Pattern in [4624](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624) and related events | Why it matters |
| --- | --- |
| Interactive or RDP logon by a service account | A service account normally logs on as a service (type 5) |
| Type 3 logons from one workstation to many hosts in a few minutes | Lateral movement, or a management server: identify the source |
| Type 9 (NewCredentials) | Local identity unchanged, **other** credentials used for outbound connections: `TargetOutboundUserName` names them |
| 4697 or 4698 just after a remote logon | A service or a task was installed through that session. With 4697, look for a program started by `services.exe` |
| Sysmon event 10 with `lsass.exe` as the target | Treat the credentials of the logged-on accounts as exposed, although the theft isn't proved |
| 1102, then silence | The log was cleared: read the forwarded copies |

In 4688, `%%1937` is an elevated token and `%%1938` a limited one; in [4732](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4732), `MemberName` is often a dash, so read `MemberSid`; 4656 records a **request** for access to an object, 4663 its use.

> **Exam trap.** Each event has a condition. 4688 needs process auditing, 5156 needs Filtering Platform auditing, and Sysmon event 3 is disabled by default. "No 5156 event" doesn't mean "no connection".

<!-- section: cloud-logs | objectives: 2.3.2 -->
## Cloud logs: identity replaces the process

In a cloud control plane there is no process tree. The questions become: which identity, from which address, which action, allowed or denied? Shortened AWS CloudTrail record:

```json
{
  "eventTime": "2026-11-26T09:22:41Z",
  "eventSource": "iam.amazonaws.com",
  "eventName": "ListUsers",
  "sourceIPAddress": "203.0.113.50",
  "errorCode": "AccessDenied",
  "readOnly": true,
  "userIdentity": {
    "type": "AssumedRole",
    "arn": "arn:aws:sts::111122223333:assumed-role/web-frontend/i-0a1b2c3d4e5f67890"
  }
}
```

The identity is a role used by a **virtual machine**, but the address isn't one of the company's. An application role has no reason to list users either. The likely reading is that the temporary credentials of the instance were stolen and used from outside. The denial shows that this call failed, not that the others did: search every event for the same role and address, including the successful ones. Then contain the role **and** examine the instance, because the leak started there.

| Source | Records | Blind spot to know |
| --- | --- | --- |
| [CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html) | API calls and console sign-ins | A trail logs management events by default, **not data events** such as reads of stored objects |
| [Azure activity log](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log) | Control plane operations on resources | Kept 90 days, then deleted unless exported |
| [Google Cloud audit logs](https://docs.cloud.google.com/logging/docs/audit) | Admin Activity and System Event, always written | Data Access logs are disabled by default, except for BigQuery |
| [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html) | Addresses, ports, volumes, ACCEPT or REJECT | No content, no process; queries to the Amazon DNS server aren't logged |
| Container output, `docker logs` | What the application wrote to its standard output | Lost with the container unless forwarded |

Application logs add what the platform can't see: the user name inside the application, the request, the error. Join them on the time, the client address and a request or session identifier. Behind a proxy or a load balancer, the address in the application log may be the proxy's: check which field holds the original client. An AWS Application Load Balancer [adds the client address at the end](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html) of `X-Forwarded-For` by default: the values before it can be forged. In CloudTrail, `invokedBy` means that an AWS service made the call.

<!-- section: network-anomalies | objectives: 2.3.3 -->
## Network traffic: the pattern that marks one host

Encrypted traffic hides the content, not the rhythm, the direction or the volume. Here is a VPC flow log in its default format, for a server that should only answer internal clients:

```text
version account-id interface-id srcaddr dstaddr srcport dstport protocol packets bytes start end action log-status
2 111122223333 eni-0c4d1e2f3a4b5c6d7 10.20.8.31 198.51.100.77 50112 443 6 9 1412 1795683607 1795683640 ACCEPT OK
2 111122223333 eni-0c4d1e2f3a4b5c6d7 10.20.8.31 198.51.100.77 50140 443 6 9 1412 1795683909 1795683941 ACCEPT OK
2 111122223333 eni-0c4d1e2f3a4b5c6d7 10.20.8.31 198.51.100.77 50171 443 6 9 1412 1795684206 1795684238 ACCEPT OK
2 111122223333 eni-0c4d1e2f3a4b5c6d7 10.20.8.31 198.51.100.77 50203 443 6 9 1412 1795684508 1795684540 ACCEPT OK
```

Subtract the start times: 302, 297 and 302 seconds. The size never changes. An almost **fixed interval** with a **constant small volume** is the shape of a beacon: a program that checks in and has nothing to do. The address is also the one that PID 7736 contacted on ACC-PC017, so the two hosts belong to the same incident.

A beacon alone isn't proof of malware. What decides is the destination, the number of hosts that contact it, and the process behind it. If the traffic was already there while the "normal" profile was built, it looks normal.

| Anomaly | What you see | Innocent explanation to exclude |
| --- | --- | --- |
| Beaconing | Regular interval, small and equal volumes | Update, monitoring, keep-alive |
| Long connection | One session open for hours, in either direction | VPN, remote desktop |
| Exfiltration | Outbound bytes far above the host's usual level, or to a new destination; add up [small transfers](https://attack.mitre.org/techniques/T1030/) | Backup, file synchronization |
| Hoarding | One host downloads unusual volumes from **internal** servers | Indexing, migration, backup |
| Internal scan | One source, many destinations or ports, few complete sessions | Vulnerability scanner |
| Large DNS answers sent to a host that asked nothing | An open resolver of yours is used to flood a victim ([RFC 5358](https://www.rfc-editor.org/rfc/rfc5358)) | Capture that missed the queries |
| Protocol mismatch | A protocol on a port that isn't its own, or non-DNS content on port 53 | Badly configured application |

Cisco Secure Network Analytics gives names to several of these: Beaconing Host, Suspect Long Flow, Suspect Data Hoarding, Suspect Data Loss. Its [documentation](https://www.cisco.com/c/dam/en/us/td/docs/security/stealthwatch/management_console/securit_events_alarm_categories/7_5_3_Security_Events_and_Alarm_Categories_DV_1_0.pdf) insists on the same caution: a long flow isn't malicious by itself. Hoarding followed by data loss on the same host is the sequence to escalate.

<!-- section: dns | objectives: 2.3.3 -->
## DNS: when the name carries the data

```text
09:41:07.118204 IP 10.20.4.17.53122 > 10.20.1.10.53: 4121+ TXT? 0001.kq7x2m9f4hz1c8vt3bn6.sync.example.net. (60)
09:41:07.940310 IP 10.20.4.17.53122 > 10.20.1.10.53: 4122+ TXT? 0002.w5r8dj2p7ys4g1lq9xk3.sync.example.net. (60)
09:41:08.755127 IP 10.20.4.17.53122 > 10.20.1.10.53: 4123+ TXT? 0003.b6ta9e3u8mf5n2zc7hv4.sync.example.net. (60)
```

A sequence number, a random label that never repeats, one parent domain, almost one query per second: this is the shape of DNS tunneling ([T1071.004](https://attack.mitre.org/techniques/T1071/004/)). It proves that data can leave **through your own resolver**, so blocking port 53 to the internet isn't enough: block the domain on the resolver. It doesn't prove what was sent. Content delivery and security products also generate long names, but in general for many clients, not for one. Many random **domains** that don't exist, asked by one host, suggest a [domain generation algorithm](https://attack.mitre.org/techniques/T1568/002/) instead.

The capture shows the resolver as destination. If you capture **behind** the resolver, all queries come from it, and you need its logs to find the client. The same applies to address translation and proxies: record the time and the source port, then find the internal host in the translation or proxy log.

> **Exam tip.** To identify the compromised host, look for the line that differs from its **peers**, not from an absolute threshold. To choose the next step, go from the network to the process: address, host, PID, file, hash, and then to the other hosts.

<!-- section: key-points -->
## Key points

- Join sources on PID and time, Logon ID, source port. A PID is reused; 4688 writes it in hexadecimal.
- Judge a process by name, path, parent, account and time together.
- A process seen only by psscan may simply have ended: read ExitTime.
- A service account in an RDP session points to the source workstation, the next host to examine.
- Cloud logs: identity, source address, action, result. Know what isn't logged by default.
- Beaconing is a regular interval with constant volume; exclude updates and monitoring before you conclude.
- Hoarding is internal and inbound; data loss is outbound. Together they suggest exfiltration.
- Random, unique subdomains under one domain suggest DNS tunneling, through the resolver you trust.
