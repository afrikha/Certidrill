Most attacks leave traces in logs and network traffic long before anyone notices the damage. Security monitoring collects those traces, turns them into alerts, and lets an analyst decide quickly whether something is wrong and who must be told. The exam asks what a SIEM and a SOAR do, which data source shows what, how to recognize a suspicious event in a log or a capture, and when a support technician must escalate.

<!-- section: siem-soar | objectives: 5.1.1 -->
## The role of SIEM and SOAR

A **SIEM** (security information and event management) system centralizes security data and turns it into alerts:

| SIEM function | What it does |
| --- | --- |
| Collection | Receives logs from firewalls, servers, endpoints, applications, cloud services (syslog, agents, APIs) |
| Normalization | Parses each format into common fields (time, source, user, action) |
| Correlation | Links events from different sources with rules: "10 failed logons, then a success, from the same address" |
| Alerting and dashboards | Raises an alert when a rule matches; shows trends in one interface |
| Retention and search | Keeps events for investigation and compliance; lets the analyst search the past |
| Reporting | Produces compliance and activity reports |

A **SOAR** (security orchestration, automation and response) platform acts on alerts:

| SOAR function | What it does |
| --- | --- |
| Orchestration | Connects security tools (SIEM, firewall, endpoint protection, email, ticketing, threat intelligence) through integrations |
| Automation | Runs **playbooks**: predefined workflows of actions that start on an alert |
| Response and case management | Tracks each incident as a case, with its evidence, actions and analyst notes |

Example of a phishing playbook: the SOAR receives a reported email, extracts the links and attachments, checks them against threat intelligence, searches which other mailboxes received the same message, removes it, blocks the sender domain, and opens a ticket for an analyst only if something malicious was found.

> **Exam trap.** The SIEM **collects and correlates** to detect; the SOAR **automates the response**. "Correlate events from many sources into one alert" is a SIEM; "automatically block the address and open a ticket when the alert fires" is a SOAR. Neither replaces the analyst's judgment on unusual cases.

Cisco's own security portfolio includes Splunk, a widely used SIEM, since Cisco acquired the company in 2024.

<!-- section: network-data | objectives: 5.1.2 -->
## Monitoring network data

Each data source answers different questions:

| Source | Shows | Limitation |
| --- | --- | --- |
| Packet capture (tcpdump, Wireshark) | The full content of the traffic: headers and payload | Huge volume; encrypted payloads cannot be read |
| Network flows (NetFlow, IPFIX) | Who talked to whom, when, on which ports, how many bytes | No payload |
| Firewall logs | Connections allowed and blocked | Little detail about what was done |
| Proxy and DNS logs | Websites and domains requested by each host | Only the traffic that goes through them |
| Authentication logs | Logons, failures, lockouts, privilege use | Need correlation to spot patterns |
| IDS and IPS alerts | Traffic matching attack signatures or anomalies | False positives; must be validated |
| Endpoint logs (Windows event logs, syslog, antivirus) | Processes, services, logons, malware detections on a host | One host at a time unless centralized |

Syslog messages carry a severity from 0 to 7 (RFC 5424): 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug. The lower the number, the more serious the event.

A Linux server's authentication log shows a password-guessing attack that finally succeeds:

```text
Dec  8 02:14:07 web01 sshd[2114]: Failed password for invalid user admin from 203.0.113.45 port 51544 ssh2
Dec  8 02:14:09 web01 sshd[2114]: Failed password for invalid user admin from 203.0.113.45 port 51544 ssh2
Dec  8 02:14:12 web01 sshd[2117]: Failed password for root from 203.0.113.45 port 51550 ssh2
Dec  8 02:15:40 web01 sshd[2131]: Accepted password for deploy from 203.0.113.45 port 51562 ssh2
```

The same external address tries several account names at night, then logs on as `deploy`: the last line turns a noisy attempt into a probable compromise.

A capture of DNS traffic from a workstation:

```bash
sudo tcpdump -n -i eth0 udp port 53
```

```text
10:02:11.204511 IP 10.10.5.23.53012 > 10.10.0.2.53: 31211+ A? a9f3kq2x7v.example.com. (40)
10:02:11.731044 IP 10.10.5.23.53013 > 10.10.0.2.53: 4417+ A? m2p8zt5w1c.example.com. (40)
10:02:12.250918 IP 10.10.5.23.53014 > 10.10.0.2.53: 52930+ A? x7r4bn9e3h.example.com. (40)
```

One host asks every half second for random-looking names under the same domain: a pattern of malware looking for its command and control server, or of data hidden in DNS queries. The `-n` option keeps addresses numeric, so tcpdump does not send DNS queries of its own.

<!-- section: suspicious-events | objectives: 5.1.3 -->
## Identifying suspicious events and escalating

Suspicious means **different from the baseline**: what is normal for this user, host and time. Typical signs:

| Event | Why it is suspicious |
| --- | --- |
| Many failed logons, then a success (Windows event 4625, then 4624) | Password guessing that worked |
| Failed logons (4625) spread over many accounts from one source, each account below the lockout threshold | Password spraying, which avoids lockouts on purpose |
| New administrator account, or an account added to the Administrators group (events 4720, 4732) | Persistence or privilege escalation |
| Security log cleared (event 1102) | Covering tracks |
| Logon at 3 a.m. from another country for an office worker | Stolen credentials |
| A workstation sending gigabytes to an unknown external address | Data exfiltration |
| Antivirus disabled, unknown service installed | Malware establishing itself |

Each alert is triaged:

| Verdict | Meaning |
| --- | --- |
| True positive | An alert, and the activity really is malicious |
| False positive | An alert, but the activity is legitimate |
| True negative | No alert, and nothing malicious happened |
| False negative | No alert, but an attack happened: the most dangerous case |

**When to escalate.** A support technician or first-line analyst follows the playbook and escalates to the incident response team (or the next tier) when an incident is confirmed or likely, when a critical server or a privileged account is involved, when several hosts are affected, when data may have left the organization, or when the response needs more authority than they have. NIST SP 800-61 Rev. 2 suggests prioritizing incidents by functional impact (from none to high), information impact (none; privacy breach or proprietary breach when personal or proprietary information was accessed or exfiltrated; integrity loss when sensitive information was changed or deleted) and recoverability effort (from regular to not recoverable). If nobody answers, the escalation process says how long to wait (SP 800-61 gives about 15 minutes as an example) before calling the next level up.

When escalating, record in the ticket what was seen, when, on which hosts, and what was already done.

> **Exam trap.** The first-line technician's job is to **detect, document and escalate**, not to investigate alone or "clean up". Reimaging, deleting files or shutting the machine down before the response team decides destroys evidence. Isolating the host is done only when the playbook allows it.

<!-- section: key-points -->
## Key points

- SIEM: collects, normalizes, correlates, alerts, keeps logs for search and compliance. SOAR: orchestrates tools and automates response with playbooks and case management.
- Packet captures show content; flows show who talked to whom and how much; logs show actions on firewalls, proxies, DNS, servers and endpoints.
- Syslog severities run from 0 (Emergency) to 7 (Debug).
- Suspicious = deviation from the baseline: failures then success, lockouts, new admins, cleared logs, odd hours, large outbound transfers, random DNS names.
- False negatives are the most dangerous; false positives waste time.
- Escalate confirmed or likely incidents, critical assets, privileged accounts, many hosts or possible data loss; document everything and do not destroy evidence.
