An alert is one device's opinion about one moment. The IDS saw a packet, the firewall a connection, Windows a logon, and the SIEM a rule that matched. Interpreting an alert means saying exactly what the device observed, what it did, and what it could not see. Correlating means going to get the missing part from the right source, and that source depends on the type of incident.

<!-- section: anatomy | objectives: 3.1.1 -->
## Five questions for any alert

| Question | Where to read it | Typical mistake |
| --- | --- | --- |
| **What** was observed? | Rule, message ID, event ID | Reading the title as a conclusion |
| **Who** and which direction? | Source, destination, ports, user | Taking a NAT or proxy address for the real host |
| **When**, on which clock? | Time stamp, zone, time of receipt | Mixing local time and UTC |
| **What did the device do?** | Action: alert, drop, block, allow | Believing that "detected" means "stopped" |
| **Did it work?** | Usually **not** in the alert | Declaring an incident, or closing it, too early |

NIST SP 800-61 Rev. 2 separates a **precursor**, a sign that an incident may occur (a scan, a new exploit published for your product), from an **indicator**, a sign that an incident may have occurred or is occurring (an antivirus alert, a changed audit configuration). Neither is guaranteed to be accurate: the analyst verifies.

After the check, the alert receives a verdict:

| Verdict | Meaning | What to do |
| --- | --- | --- |
| True positive, successful | The attack happened and had an effect | Incident: scope and contain |
| True positive, no effect | The attack happened, but was blocked or irrelevant to the target | Record it, look for the same source elsewhere |
| False positive | The activity is legitimate | Tune the rule precisely; don't disable it |
| Not enough data | The evidence is missing | Find the source, and note the visibility gap |

<!-- section: ids-ips | objectives: 3.1.1 -->
## Reading an IDS or IPS alert

Two Snort 3 lines in the [`alert_fast` layout](https://docs.snort.org/start/alert_logging), with local rules:

```text
12/14-02:14:31.402117 [drop] [**] [1:1000021:3] "LOCAL web shell upload attempt" [**] [Classification: Web Application Attack] [Priority: 1] {TCP} 203.0.113.45:51822 -> 10.20.5.31:80
12/14-02:16:02.118804 [**] [1:1000034:1] "LOCAL outbound beacon pattern" [**] [Classification: A Network Trojan was detected] [Priority: 1] {TCP} 10.20.8.17:49811 -> 203.0.113.66:8443
```

| Element | Meaning |
| --- | --- |
| `12/14-02:14:31.402117` | Month, day and time; **no year** and no time zone |
| `[drop]` | Action taken: here, the packet was dropped. The Snort page shows the other case, `[would_drop]`: the packet would have been dropped but was not |
| `[1:1000021:3]` | Generator, rule (SID) and revision of the rule |
| Classification, Priority | Category of the rule and its level: **1 is the most severe** |
| `{TCP} source -> destination` | Direction of the packet that matched, not necessarily of the attack |

The first line shows an attempt that was dropped. The second has no blocking action: the traffic passed. It goes from the inside to the outside, and concerns a machine that already behaves like an infected one. With the same priority, **the second comes first**.

- **Proves**: these packets matched these patterns, at these times.
- **Doesn't prove**: for the first, that other attempts were also dropped; for the second, that malware is present.
- **Next step**: for the first, the web server logs around 02:14 for the same source. For the second, the process that owns port 49811 on 10.20.8.17.

The priority belongs to the rule. It says how serious this type of attack is, not whether the target is vulnerable or how valuable it is. In Snort, the action also counts: `drop` drops the packet, [`block`](https://docs.snort.org/rules/headers/actions) also blocks the rest of the flow, and `alert` only reports.

> **Exam trap.** An IDS on a copy of the traffic can't block anything. If the stem mentions a SPAN port or passive mode, the alert means "it reached the target", and the target must be examined.

<!-- section: syslog | objectives: 3.1.1 -->
## Reading syslog

Syslog is a transport and a format, not a detection. The value at the beginning, PRI, combines the facility and the severity: **PRI = facility × 8 + severity**. So `<165>` is 20 × 8 + 5: facility local4, severity 5.

| Severity | Name | Severity | Name |
| --- | --- | --- | --- |
| 0 | Emergency | 4 | Warning |
| 1 | Alert | 5 | Notice |
| 2 | Critical | 6 | Informational |
| 3 | Error | 7 | Debug |

The **lowest** number is the most severe. Snort counts in the same direction, many SIEM risk scores in the other: always check the scale.

On Cisco devices, the severity and the message number are in the text:

```text
%ASA-4-106023: Deny tcp src outside:203.0.113.45/40122 dst inside:10.20.5.31/3389 by access-group "OUTSIDE_IN" [0x0, 0x0]
%ASA-6-302013: Built outbound TCP connection 48211 for outside:203.0.113.66/8443 (203.0.113.66/8443) to inside:10.20.8.17/49811 (198.51.100.10/49811)
%ASA-6-302014: Teardown TCP connection 48211 for outside:203.0.113.66/8443 to inside:10.20.8.17/49811 duration 0:41:53 bytes 1987442 TCP FINs
```

- **106023**: an access list denied a packet. Nothing went through.
- **302013**: a connection was built. `outbound` means that it was opened from the inside. The addresses in parentheses are the **translated** ones: an external partner who reports 198.51.100.10 port 49811 is talking about 10.20.8.17.
- **302014**: the same connection, number 48211, ended normally after almost 42 minutes and 1,987,442 bytes. The connection number joins both lines. The byte count has no direction, and `outbound` only says who opened the connection: you need flow records to tell an upload from a download.

On IOS, each access list message `%SEC-6-IPACCESSLOGP` counts only the packets [since the previous message](https://sec.cloudapps.cisco.com/security/center/resources/access_control_list_logging.html): add the numbers.

The severity 6 lines are the most interesting ones for the investigation. The `Deny`, at severity 4, is a failure of the attacker. If the collector keeps only severity 4 and lower, the 302013 and 302014 messages **never arrive**, and the silence of the SIEM proves nothing.

Three limits of the source: a legacy message ([RFC 3164](https://www.rfc-editor.org/rfc/rfc3164)) has neither year nor time zone, whereas [RFC 5424](https://www.rfc-editor.org/rfc/rfc5424) uses a full time stamp; over UDP, messages can be lost without warning; and a device with a wrong clock sends a wrong time.

<!-- section: siem | objectives: 3.1.1 -->
## Reading a SIEM alert

A SIEM alert is the result of a **rule applied to several events**. Read the rule and its period, then open the original events. Summary of a correlated alert (the layout varies by product):

```text
Rule:    20 or more failed logons, then a success, same source, 10 minutes
Source:  10.20.8.17      Destination: FS01      Severity: high
Events:  46 x 4625 (LogonType 3), 44 accounts, SubStatus 0xC000006A
          1 x 4624 (LogonType 3), account svc-scan, 02:31:07Z
```

The [`SubStatus`](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625) and the number of accounts give the technique. Read `Status` too: for a locked account, it can hold the code while `SubStatus` is `0x0`.

| Observation | Reading |
| --- | --- |
| `0xC0000064`, many names | The accounts don't exist: enumeration |
| `0xC000006A`, one account, many attempts | Brute force on an existing account |
| `0xC000006A`, many accounts, one or two attempts each | **Password spraying**, which stays below the lockout threshold |
| `0xC0000234` | The account is already locked: the event doesn't say whether the password was right |
| `0xC0000072` | The account was disabled by an administrator |
| One account, the same error at regular intervals, day and night | Often a service or a device with an old password |

Here, 46 failures for 44 existing accounts point to spraying, and the success deserves attention. But the source is internal, and the account is called `svc-scan`. A vulnerability scanner could produce this picture.

- **Proves**: one machine tried 44 accounts and opened a network session with one of them.
- **Doesn't prove**: that `svc-scan` was guessed. A scheduled scan could log on at the same time.
- **Next step**: is 10.20.8.17 the scanner in the inventory? What did this session do (same Logon ID)? If the machine is a user workstation, it is an incident.

A SIEM also has blind spots: a source that stopped sending, a field that the parser reads wrongly, a delay between the event and its receipt. An IDS has others: a flood of alerts can hide the real one (**blinding**, SP 800-94), and a Snort [`detection_filter`](https://docs.snort.org/rules/options/post/detection_filter) that counts by source stays silent when many sources each remain below the count. An absence of alert is not an absence of attack.

<!-- section: keys | objectives: 3.2.1 -->
## The fields that join the sources

| Field | Joins | Precaution |
| --- | --- | --- |
| Addresses, ports, protocol | Firewall, IPS, flows, packets, endpoint | Translate NAT; note which side of the proxy you see |
| Time | Everything | One reference (NTP, UTC) and a tolerance of a few seconds |
| Host name | Endpoint, DNS, DHCP | The address changes with DHCP: use the lease of that day |
| User | Active Directory, VPN, cloud, mail | Same person, several account names |
| Logon ID | Events of **one** Windows computer | Unique only between two restarts of that computer |
| Process, parent, start time | Endpoint events | A PID is reused |
| SHA-256 | Mail, sandbox, endpoint, file server | One changed byte changes the hash |
| Domain, URL | DNS, proxy, mail | The visit may come from a preview or a scanner |

Rev. 2 gives the classic example: the firewall log has the source address, the application log has the user name, and the IDS can't say whether the attack succeeded. The log of the target host gives the answer.

> **Exam tip.** To know whether a network attack **succeeded**, correlate with the **host**. To know **where else** the attacker went, correlate with the **network**. To know **who**, correlate with **identity**: directory, DHCP, ISE.

<!-- section: by-incident | objectives: 3.2.1 -->
## Which data for which incident

| Incident | Host-based data | Network-based data |
| --- | --- | --- |
| **Malware on a workstation** | Process creation (4688, Sysmon 1), file hash, persistence, antivirus or EDR events | DNS requests, proxy, connections to the command server, file captured by the firewall |
| **Ransomware** | Mass file changes, deletion of shadow copies, new services (4697), accounts used | SMB flows between workstations and servers, large outbound transfer **before** encryption |
| **Phishing** | Child process of the mail client or browser, file downloaded | Mail gateway logs, DNS and proxy requests for the link, sign-in addresses and new inbox rules in the cloud logs |
| **Password attack** | 4625, 4624, 4740; 4771 and 4776 on domain controllers | VPN and firewall logs, source addresses, number of targets |
| **Lateral movement** | 4624 type 3 or 10, 4697, 4698, 5140 on the **target** | East-west flows on 445, 3389, 5985; new pairs of machines |
| **Web server compromise** | Access and error logs, new files in the web folder, child process of the web service | IPS or WAF alert, outbound connections started **by the server** |
| **Data exfiltration** | File access (4663, 5145), archive creation, USB device | Bytes sent per destination, DNS volume, uploads through the proxy, cloud logs |
| **Denial of service** | CPU, memory, connection table, service errors | Flow volume, number of sources, SYN without ACK, provider's data |
| **Improper use by an employee** | Files opened, removable media, session times | Proxy, mail, VPN; badge records and HR information, with authorization |

Some details that decide the answer:

- **The location of an event is part of the question.** 4625 is logged on the computer where the logon was attempted, [4624](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624) on the computer that was accessed. 4768, 4769 and 4771 exist only on **domain controllers**. For NTLM, 4776 is on the controller for a domain account, but on the computer itself for a local account; it names the source workstation, not the server that was accessed. In [4740](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740) (lockout), *Caller Computer Name* is the computer that sent the attempts.
- **Audit must have been configured.** 4663 requires an auditing entry on the file. Without it, turn to the network: flows to the file server, volume, hours.
- **Encryption moves the evidence.** With TLS, the IPS sees little. DNS, the name in the certificate, the flow volume and the endpoint become the main sources.
- **Network evidence can contradict the host.** If a compromised host shows no connection while the firewall logs one, believe the source that the attacker doesn't control.

> **Exam trap.** The question often offers four useful logs and asks for the one to correlate **first**. Choose the log that answers the missing fact. "Was the file executed?" calls for process events, not the mail gateway. "Which machine had this address yesterday?" calls for DHCP leases, not the DNS log.

<!-- section: example | objectives: 3.1.1, 3.2.1 -->
## From three alerts to one incident

| UTC time | Source | Fact |
| --- | --- | --- |
| 02:15:00 | Endpoint, FIN-PC017 | Malicious file detected in Downloads |
| 02:15:08 | DNS | 10.20.8.17 resolves `updates.example.net` to 203.0.113.66 |
| 02:15:08 | Firewall, 302013 | Connection from 10.20.8.17 to 203.0.113.66, port 8443 |
| 02:16:02 | IPS | Beacon pattern on the same connection, not blocked |
| 02:31:07 | FS01, 4624 | Network logon by `svc-scan` from 10.20.8.17 |

Taken alone, the first alert looks closed: file detected. Together, they describe a workstation that kept communicating after the detection, then opened a session on a file server. FIN-PC017 is not a scanner, so the hypothesis of the scheduled scan falls.

What is still missing: the process that owned the connection, how the password of `svc-scan` was obtained, and what the session on FS01 did. The next sources are therefore the endpoint events of FIN-PC017, then the events of FS01 with the same Logon ID, not a new reputation search on the address.

<!-- section: key-points -->
## Key points

- An alert says what a device observed. Read the action and the direction before the title; `would_drop` didn't stop anything.
- Snort: `generator:SID:revision`; priority 1 is the highest; the priority doesn't measure the impact on your target.
- Syslog: PRI = facility × 8 + severity; 0 is the most severe, 7 is debug. Useful traffic messages are often informational.
- ASA: 106023 denied, 302013 built, 302014 ended; translated addresses in parentheses.
- SIEM: read the rule, the period and the original events. Many accounts with few attempts each is spraying.
- Success is confirmed on the host, scope on the network, identity in the directory, DHCP or ISE.
- Join on a field and a time, in UTC, with NAT, DHCP and reused PIDs in mind.
- The type of incident decides the sources; the missing fact decides which one comes first.
