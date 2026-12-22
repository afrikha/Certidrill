Visibility tools overlap: several of them show "traffic", but not from the same place, with the same detail or with the same power to act. Topic 5.1 asks you to **determine** the tool that answers a requirement: visibility, microsegmentation, traffic analysis or policy enforcement, for workloads, containers and users. Topic 5.2 then puts a report in front of you and asks you to **analyze** it: is this flow normal (baseline), and does it respect the policy (compliance)? Chapters 52 and 53 cover the dashboards of Secure Access, XDR and Splunk.

<!-- section: method | objectives: 5.1.1 -->
## Three questions before the product

| Question | Why it eliminates answers |
| --- | --- |
| **Where** is the traffic? | A tool sees what crosses it or what its agent reports |
| **What detail** is needed? | A cloud flow log has addresses and ports, an agent adds the process and the user, a proxy adds the URL |
| **See or act?** | Some tools only observe; others also block |

| Source | Sees | Does not see |
| --- | --- | --- |
| Agent on the workload (Secure Workload) | Flows of the server, with process and user, even inside a subnet | Servers without an agent, except through other sources |
| eBPF on the Kubernetes node (Cilium with Hubble, Tetragon) | Flows between pods; processes and system calls | What happens outside the cluster |
| Cloud flow logs | Traffic of the network interfaces, as metadata | Content, process, user |
| Secure Access | Users' web, DNS, firewall and private access traffic, with identity | Traffic that is not sent to it |
| Network Visibility Module of Secure Client | Flows of the user's device, with application and user, on and off the premises | Devices without the module |
| ThousandEyes | Path, loss, delay, availability | Whether a flow was permitted by policy |

> **Exam trap.** The richest tool in the wrong place sees nothing. "Two virtual machines of the same subnet exchange data" excludes the edge firewall and the SSE, whatever their quality.

<!-- section: tool-selection | objectives: 5.1.1 -->
## Requirement to tool

**Visibility**

| Requirement | Tool |
| --- | --- |
| Map the dependencies of an application spread over data center and cloud servers | Secure Workload |
| Draw the service map of a Kubernetes cluster, with DNS and HTTP detail | Hubble (this detail needs a policy with Layer 7 rules, which also restricts the traffic) |
| Know which process opened a file or made a connection in a pod | Tetragon |
| List the SaaS applications that employees use | App Discovery in Secure Access |
| Find accounts without MFA in several identity providers | Cisco Identity Intelligence (chapter 21) |
| Explain why an application is slow for one user | Experience Insights, ThousandEyes (chapter 48) |

**Microsegmentation**

| Requirement | Tool |
| --- | --- |
| One policy for bare metal, virtual machines and containers, discovered from real traffic | Secure Workload (chapters 35 and 36) |
| Label-based and HTTP-level rules between pods only | Cilium network policies (chapter 14) |

**Traffic analysis**

| Requirement | Tool |
| --- | --- |
| Measure what a new policy would block, before enforcement | Secure Workload, live policy analysis |
| Know what a policy version would have done with the flows of a past period | Secure Workload, policy experiment |
| Prove which addresses contacted a cloud server last month | Cloud flow logs, if they were enabled then |
| Search one incident across Secure Access, firewall and identity logs | Splunk or XDR (chapter 53) |
| Know which program of a laptop sent data, in the office or at home | Network Visibility Module |

**Policy enforcement**

| Requirement | Tool |
| --- | --- |
| Block a category of sites for remote users | Secure Access |
| Inspect outgoing traffic of several public clouds with one policy | Cisco Multicloud Defense (chapter 13) |
| Refuse a connection between two servers of one subnet | Secure Workload, with enforcement enabled |
| Kill a process that opens a sensitive file in a pod | Tetragon |

> **Exam trap.** Hubble **shows** flows and Cilium **enforces** the policy. ThousandEyes and Splunk do not deny a flow either. If the stem says "prevent", eliminate the tools that only observe.

> **Exam tip.** "Containers" does not automatically mean Cilium. If the same requirement also names virtual machines or physical servers, a single policy points to Secure Workload.

<!-- section: telemetry-quality | objectives: 5.1.1, 5.2.1 -->
## What each telemetry can prove

Before you interpret a report, know its limits.

| Telemetry | Particularity | Consequence |
| --- | --- | --- |
| Secure Workload **flow observation** | One record per minute and per unique flow, with bytes and packets in each direction | A one-hour connection gives many records, not many connections |
| Secure Workload **conversation mode** (the default) | The client's port is omitted; delay and retransmissions are missing; the server is recognized by a well-known port, 0 to 1023 | Lighter; good for policy, not for performance analysis. Declare custom ports: this affects future flows only |
| Secure Workload **detailed mode** | Every flow with all its statistics | Necessary for the user name and for flows through a proxy |
| Agent as a source | Reports the process and its owner, if **PID/User Lookup** (disabled by default) and the detailed mode are enabled | Best evidence |
| NetFlow as a source | Loses the direction between client and server | The roles are deduced and may be reversed |
| ERSPAN as a source | No process information; needs the complete copy of the traffic | Shows who talks, not which program |
| ADC (load balancer) as a source | Sends the client-server state of its connections | The roles are reliable |
| AWS flow logs | Records grouped in an interval of up to 10 minutes by default | No exact second; short connections may share a record. A maximum of 1 minute is chosen at creation (always the case on Nitro-based instances); an existing flow log cannot be modified |
| AWS flow logs, name resolution | Queries to the **Amazon DNS server** are not recorded | Their absence proves nothing; your own DNS servers are recorded |
| Network Visibility Module | Data is kept on the device until it reaches a trusted network; a flow is reported when it **ends**, unless periodic reporting is set | A travelling laptop reports late; a long open transfer is invisible |

The collection policy of the Network Visibility Module can exclude a field, or send it as a **hash** that still correlates records. A **flow filter** ignores an entire flow.

**AWS fields and patterns:**

- `log-status`: `NODATA` means no traffic in the interval, `SKIPDATA` means that records were **lost**.
- `tcp-flags`: 2 is a SYN and 18 a SYN-ACK. The sender of the SYN started the connection.
- `pkt-srcaddr` and `pkt-dstaddr`: the original addresses. For traffic from an instance seen on a NAT gateway interface, `dstaddr` is the gateway and `pkt-dstaddr` the real destination.
- A ping accepted inbound whose reply is rejected points to a **network ACL** (stateless), not to a security group.

**Google Cloud.** In VPC Flow Logs, an ingress drop is reported by the destination (`DEST`) and an egress drop by the source (`SRC`). Firewall logging does not cover the **implied** deny rule: create an explicit deny rule with logging. A continuous stream gives one firewall entry only; VPC Flow Logs show it all along.

> **Exam trap.** "There is no log, so there was no traffic" is right only if the source was enabled, saw this path and kept its data that long. `SKIPDATA`, a server without an agent or an expired retention gives the same empty screen.

<!-- section: baseline | objectives: 5.2.1 -->
## Reading flows for a baseline

A **baseline** describes the normal behavior of a workload: who starts, toward whom, on which port, with which process, how much and when. An anomaly is a **difference** from it, not automatically an attack.

Build it over a period that covers the cycle of the application (backups, month-end jobs), then compare:

| Difference | What it suggests | Check next |
| --- | --- | --- |
| A server that only answered now **starts** connections | A new job, or a compromised server | The process and its owner |
| One source, many destinations, same port, few bytes | A scan, or an inventory tool | Is the source the authorized scanner? |
| Usual destination, far more bytes sent out | Exfiltration, or a larger backup | Time, destination, change request |
| Regular small connections to an unknown address | Automated contact with an external server | Reputation of the address, process |
| Usual port, unusual process | A replaced or misused program | Path and owner of the process |
| Many attempts without an answer | Blocked flow, stopped service, or scan | Verdict in the logs of the control on the path |

An extract from AWS flow logs for a database server, `10.20.3.15`. The baseline: only `10.20.2.8`, on port 5432, and about 40 MB per nightly export.

```text
srcaddr     dstaddr         srcport  dstport  protocol  bytes       action
10.20.2.8   10.20.3.15      50110    5432     6         1840233     ACCEPT
10.20.3.15  10.20.2.8       5432     50110    6         39210554    ACCEPT
10.20.3.15  203.0.113.77    49822    443      6         912004410   ACCEPT
10.20.9.4   10.20.3.15      41200    22       6         120         REJECT
```

| Record | Reading |
| --- | --- |
| 1 and 2 | The two directions of one conversation: the ephemeral port 50110 is on the client |
| 3 | The server is now a **client**, toward the internet, with about 900 MB sent: the record to investigate |
| 4 | An SSH attempt from an unexpected machine, stopped by a security group or a network ACL: contained, but its source needs a check |

Record 3 is allowed traffic. The log does not say which program sent it: an agent on the server does.

> **Exam trap.** `ACCEPT` means "permitted by the rules", not "legitimate". In a report, the most serious record is often an accepted one. A `REJECT` shows that a control worked.

**Automatic baselines.** Some products learn normal behavior themselves. In Secure Access, the alert on **failed private resource access attempts** compares each user of client-based zero trust access with their own past. It is sent only if the number is unusual for this user **and** reaches the configured threshold, and the first alert can take up to seven days. It covers authentication failures and denials by access rules, **not** DNS, profile, posture or protocol failures. Alerts for the same user are then suppressed for 60 minutes.

| Other analytics of Secure Access | Detects |
| --- | --- |
| **Impossible Travel** | Two distant locations in an unrealistic time |
| **Unseen Location Activity** | A city or address absent from the user's last 60 days |
| **File Operations** | Unusual bulk uploads, downloads or deletions |
| **Traffic Spike and Destination Monitoring** | Unusual requests to one destination or to any TOR relay |

In Secure Workload:

- **Network anomaly** uses the **Producer Consumer Ratio**: 1 means that the workload only sends, -1 that it only receives. A database that moves from -0.4 to 0.9 has changed its role. These data are kept for seven days.
- **Process hash**: a hash that differs on one server of an identical group is an anomaly, not a proof of malware.
- **Forensic rules** select events such as **Privilege Escalation** or **Unseen Command**. RECORD keeps them for analysis, ALERT sends them to the alerts. Severity LOW does not affect the score: use it while you tune a rule.

> **Exam trap.** A behavioral alert enabled yesterday that stays silent is not faulty. It needs time to learn. And if the abnormal traffic was already there during the learning period, it may have become part of "normal".

<!-- section: compliance | objectives: 5.2.1 -->
## Reading flows for compliance

Compliance compares the flows with a **policy**, not with a habit. A usual flow can violate the policy, and a new one can respect it.

| | Usual | Unusual |
| --- | --- | --- |
| **Permitted by policy** | Nothing to do | Investigate the behavior |
| **Forbidden by policy** | Correct the application or the policy | Investigate at once |

In Secure Workload, the comparison gives the result directly (chapter 36):

- **Permitted**: allowed by the network and by the policies.
- **Escaped**: allowed by the network, although the policies deny it. This is the violation.
- **Rejected**: dropped, as the policies intend. A flow counts as dropped only when an agent reports it.

Example for a cardholder data scope, whose policy allows only the payment application on TCP 5432:

```text
Consumer       Provider    Port       Fwd Process   Result
pay-app-1      card-db-1   TCP 5432   java          Permitted
report-srv     card-db-1   TCP 5432   python3       Escaped
dev-7          card-db-1   TCP 22     ssh           Rejected
```

`report-srv` is the compliance finding: it reads the database, and nothing stops it. If the need is justified, the owner approves a rule; otherwise, enforcement must block it. `dev-7` proves that the control works.

The **segmentation compliance** score in Secure Workload follows the same logic: it depends on the ratio of escaped to permitted flows, and is **0** when escaped flows outnumber permitted ones. It is computed for scopes with an enforced primary workspace. Another scope takes the average of its descendant scopes with enforced policies. In the **overall** score, a category without a score (N/A) counts as 0.

An open port without traffic for two weeks is an **unused open port** and lowers the Attack Surface score. Close it, or mark it as approved on a scope if it is really needed.

> **Exam trap.** Many **rejected** flows do not lower segmentation compliance. **Escaped** flows do.

| Requirement of the auditor | Evidence |
| --- | --- |
| "Show that development cannot reach production" | Analysis results or logs over the period: no permitted or escaped flow, and attempts rejected |
| "Show that nobody changed the rules without approval" | Audit log of the changes, not a flow log |
| "Show that connections use a current TLS version" | Secure Workload flow search, filtered by TLS version |

<!-- section: method-report | objectives: 5.2.1 -->
## A method for exam exhibits

1. **Direction**: the well-known port is usually on the server's side; the high port on the client's.
2. **Verdict**: permitted, blocked, or only observed.
3. **Volume and rhythm**: compare the bytes of each direction with the role of the machine.
4. **Policy**: is there a rule that expects this flow?
5. **Conclusion**: say what the data proves, and name the source that gives the missing detail.

| Exhibit | Conclusion |
| --- | --- |
| Client sends requests, no record in the other direction | The answer is lost or filtered: look at a stateless control or the return route |
| All flows of one new application server are escaped | Missing policy or wrong label, more probable than an attack |
| Hubble shows `DROPPED` between two pods | A drop in the cluster: read the policy that selects the destination pod, and the one for the source |

<!-- section: key-points -->
## Key points

- Choose by position, detail and power to act. "Prevent" eliminates the tools that only observe.
- Secure Workload: dependencies and microsegmentation on every kind of workload. Hubble: flows of a cluster. Tetragon: processes. Secure Access: users. ThousandEyes: performance.
- Agents give process and user if the lookup and the detailed mode are enabled; NetFlow can reverse the roles; cloud flow logs contain metadata only.
- No record is not proof of no traffic: `SKIPDATA`, retention, coverage.
- Baseline: compared with habit. Compliance: compared with policy. An accepted flow can be the worst one.
- Escaped is the violation; rejected proves that the control works.
- Learned baselines need time and may include existing bad behavior.
