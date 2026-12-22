When a training job slows down or stops, ten systems report something within a few seconds, and most of them report a consequence. Objective 4.3.3 covers alerts: which conditions deserve one, how Nexus Dashboard and Intersight raise, silence and forward them. Objective 4.3.4 covers log correlation: putting syslog messages, alarms, GPU events and job states on one time line in order to find the first cause. Both depend on a detail that is easy to forget, the clock.

<!-- section: alert-design | objectives: 4.3.3 -->
## Which conditions deserve an alert

An alert asks a person to act. If no action follows, it is a graph or a log entry, not an alert.

| Condition | Alert? | Why |
| --- | --- | --- |
| No-drop queue shut by the PFC watchdog | Yes, critical | RoCEv2 traffic is being dropped |
| Drops in the lossless class | Yes, critical | The fabric doesn't keep its promise |
| One of two power supplies lost | Yes, warning | No effect now, but no redundancy left |
| CRC errors that increase on a backend link | Yes, warning | Replace the optics before the link slows a job |
| GPU off the PCIe bus, uncorrectable memory error | Yes, critical | The job fails, the node must leave the cluster |
| Some ECN marks during training | No | Normal operation: the senders are being slowed |
| GPU utilization at 98 % | No | That is the goal |
| GPU utilization near 0 % while a job runs | Yes, warning | The GPU waits, or the job is stuck |

Techniques to keep alerts credible:

- **Duration**: require several samples above the limit, not one.
- **Rate instead of total**: 10,000 CRC errors since last year matter less than 50 per minute now.
- **Two severities**: warning to plan the work, critical to act now.
- **Suppress planned work**, with an end date.
- **Watch the watcher**: silence can also mean that the exporter stopped. Alert on missing data.

<!-- section: intersight-alarms | objectives: 4.3.3 -->
## Alarms in Intersight

An alarm is raised when an endpoint reports a fault or when a value crosses a threshold. Its severity is **Critical** (service affected, act immediately), **Warning** (potential problem), **Informational**, or **Cleared**. Cleared alarms stay visible for 30 days.

Three different actions reduce noise, and exam questions like to swap them:

| Action | Scope | Effect |
| --- | --- | --- |
| **Acknowledge** | One or more alarms | Moves the alarm to the Acknowledged tab, mutes it, recalculates the health; the severity and the endpoint fault don't change |
| **Alarm suppression** (device level) | A server | Stops notifications during maintenance; an Info alarm records it |
| **Suppression rule** | Account or organization, by severity, code, message, domain, tag... | Matching alarms go to the Suppressed tab, with no email; optional start and end dates, up to five conditions |

A suppressed alarm still exists and is tracked, but it no longer counts: a server with one suppressed critical alarm can show **Healthy**. A suppression rule **without an end date stays active** until somebody disables it, and an end date in the past is refused. Only an Account Administrator can create rules.

**Flapping**: for Intersight Managed Mode servers, when an alarm switches repeatedly between cleared and active within its flapping window, notifications pause until it is stable.

**Metric alarm rules** let you define your own thresholds, in addition to the system alarms:

| Element | Values |
| --- | --- |
| Metrics | Host power (average), host energy (sum), network RX and TX utilization (average), RX CRC errors (sum), link failures (sum) |
| Trigger | X data points out of Y in a sliding window of at most **4 hours** |
| Interval of a data point | From 1 minute (Advantage) or 10 minutes (Essentials) |
| Severity | Warning, Critical, or both |
| Limits | 50 rules per account, 200 devices per rule, 500 active alarms per rule |

Above 500 alarms, the rule becomes **System Disabled**: it stops evaluating, its alarms are cleared, and it stays so until somebody enables it again by hand. Active and suppressed alarms count toward the 500, acknowledged and cleared ones don't. The alarm also stays active when the value is back to normal, as long as X points of the window are still above the threshold: "2 of 4 points, every hour" can keep it active for hours after the peak.

> **Exam trap.** GPU temperature and GPU utilization aren't in the list of metrics for alarm rules. For a threshold on a GPU, use the GPU anomalies of Nexus Dashboard, or an alert in the tool that collects the DCGM Exporter.

Notifications leave Intersight by **email**, by **webhook** (HTTPS on port 443 only, signed with a secret or authenticated, with a Splunk token among the options), or through the **ServiceNow** integration. For a webhook on alarms, choose the object type `cond.Alarm` and filter it:

```text
(Severity eq 'Critical') and (Acknowledge eq 'None')
```

If the endpoint stops answering, Intersight raises a Warning alarm and retries for **48 hours**. After that, the alarm is Critical and the delivery stops: validate the webhook, then enable it again.

If you use both severities in a rule, subscribe to both. An alarm that goes from Critical to Warning and then clears may never send its "cleared" message to someone who subscribed only to Critical.

<!-- section: nd-anomalies | objectives: 4.3.3 -->
## Anomalies in Nexus Dashboard

Nexus Dashboard raises **anomalies** in categories such as hardware, capacity, connectivity, configuration, compliance, integrations and **GPU**, with a level (Critical, Major, Minor, Warning).

- **Global alert thresholds** set the values for capacity, hardware, connectivity and GPU. They must respect Warning, then Major, then Critical, in increasing order. The value **0** disables a level. A change takes about 30 minutes to reach existing anomalies.
- **Anomaly rules** act on matching anomalies: acknowledge, suppress, override the severity, add a recommendation. When several rules match, **only the first one by priority** applies. Rules with the scope **All Fabrics** come first, and their only action is Suppress. A suppressed anomaly isn't generated again if you disable the rule. For planned maintenance, suspend the alerts of the fabric instead of writing rules.
- **Correlated anomalies**: Nexus Dashboard groups the consequences under their probable root event, including, since 4.3.1, the update of a controller or a switch.
- **Export**: syslog, Kafka or email, as chapter 42 explains.

> **Exam tip.** To stop one known anomaly on lab switches, write an anomaly rule. To move the limit for the whole fabric, change the global threshold.

<!-- section: syslog-nxos | objectives: 4.3.4 -->
## Preparing the switch logs

Correlation is decided before the incident. On NX-OS, three things must be in place: a central server, a severity that includes what you need, and a common time.

```text
N9K-1(config)# ntp server 192.0.2.10 prefer use-vrf management
N9K-1(config)# ntp server 192.0.2.11 use-vrf management
N9K-1(config)# logging server 192.0.2.50 6 use-vrf management
N9K-1(config)# logging origin-id hostname
N9K-1(config)# logging timestamp milliseconds
```

`logging origin-id` adds the hostname, an IP address or a text string to the messages sent to remote servers, so their origin stays known behind a relay.

A message has a fixed structure:

```text
2026 Dec 14 10:12:35 N9K-1 %ETHPORT-5-IF_DOWN_LINK_FAILURE: Interface Ethernet1/5 is down (Link failure)
```

The parts are the time, the host, the **facility** (`ETHPORT`), the **severity** (5), the **mnemonic** (`IF_DOWN_LINK_FAILURE`) and the text. Severities run from **0 emergency to 7 debugging**: a lower number is more serious, and a configured level includes that level and all the lower numbers.

| Setting | Default or limit |
| --- | --- |
| Log file and monitor | Severity 5 |
| Console | Severity 2 |
| Syslog servers | None configured; up to eight |
| Timestamp unit | Seconds |
| Secure syslog (TLS) | `secure` keyword, port 6514 by default |

Two traps here:

- A link failure is only severity **5**. A server that receives severity 3 and lower never gets the message that explains the incident.
- `logging timestamp milliseconds` changes only the logs **kept on the switch**, not the messages sent to the syslog servers.

In syslog the priority value combines both fields: facility × 8 + severity. With the default facility local7 (23), the message above has the priority 23 × 8 + 5 = **189**.

Read the local file with `show logging last 50` or `show logging logfile`, which can be limited to a time range. `show logging nvram` shows the log kept in NVRAM: the last **100** messages of severities **0 to 2**. This can't be configured, so a link failure (5) is never there.

<!-- section: other-logs | objectives: 4.3.4 -->
## The other sources of the time line

| Source | What it adds | Where |
| --- | --- | --- |
| Linux kernel of the GPU server | **Xid** events of the NVIDIA driver | `journalctl -k`, `/var/log/messages` or `/var/log/syslog`; search for `NVRM: Xid` |
| NCCL and the application | Timeout, failed rank | Job output |
| Slurm or Kubernetes | Start, end, nodes, state | Job history, Nexus Dashboard activity log |
| Intersight | Alarms, and who changed what | Alarms, **Audit Logs** (kept 48 months by default), Historical Event Timeline |
| Nexus Dashboard | Anomalies, audit log, comparison of snapshots | Analyze menu |

```text
NVRM: Xid (0000:03:00): 79, ...
```

The value in parentheses is the PCI address of the GPU, and the number is the type of event:

| Xid | Meaning | First reaction |
| --- | --- | --- |
| 31 | Memory access fault, often a bug in the application | Check the application, then see if it follows the GPU |
| 48 | Uncorrectable (double-bit) ECC error | Drain the node, reset the GPU, contact support if it returns |
| 74 | NVLink error | Check the GPU, its peer and the NVSwitch: the failed device can be the peer |
| 79 | GPU no longer reachable on the PCIe bus | Drain the node, check the PCIe events and the hardware |
| 94 / 95 | Contained / uncontained memory error | 94: restart the affected application. 95: reset the GPU first |

A number alone doesn't prove a hardware fault. An Xid 31 that appears on **every** GPU with the same code is an application problem. One that always comes back on the **same** GPU accuses the GPU.

The **Historical Event Timeline** of Intersight deserves attention, because it correlates for you. In the topology of an Intersight Managed Mode domain whose servers have the Advantage license, it cuts the last 12 hours to 3 days into 48 slots. The default is 24 hours, in slots of 30 minutes. Choosing a slot rebuilds the topology as it was **at the start** of the slot, but the counts of alarms, workflows (firmware, profile deployment) and error metrics cover the **complete** slot. A slot can therefore show a healthy topology and an alarm. It has no data from before its collection began.

<!-- section: correlation-method | objectives: 4.3.4 -->
## Building the time line

1. **Check the clocks first.** Is each source synchronized by NTP (`show ntp peer-status`), and in which **time zone** does it write? Convert everything to UTC. An RFC 5424 time stamp carries its offset from UTC (subtract a positive offset), and its parameter `isSynced` is "0" when the clock of the sender isn't synchronized: the time of this event is then unreliable. If the error of a clock is known, correct it before you sort.
2. **Set the window** from the symptom: when did the job slow down or stop? Go back some minutes before it.
3. **Limit the scope** to the devices of the job: its nodes, their leaf ports, the spines between them, the storage.
4. **Sort by time**, and find the **first abnormal event**. What follows is often a consequence.
5. **Check the mechanism.** The first event must be able to cause the next ones. Being earlier isn't enough.
6. **Look for a change** just before: audit logs, workflows, Delta analysis in Nexus Dashboard.

Example: a job on 16 servers stops. The local time of the switches is UTC+1, and the servers log in UTC.

| Raw time | Source | Event | UTC |
| --- | --- | --- | --- |
| 10:12:35 | N9K-1 syslog | Ethernet1/5 down (Link failure) | **09:12:35** |
| 09:12:31 | Kernel of server 7 | Xid 79 on one GPU | **09:12:31** |
| 09:12:58 | Job output | Collective timeout on all ranks | 09:12:58 |
| 09:13:20 | Slurm | Job failed | 09:13:20 |
| 09:14:00 | Intersight | Critical alarm on server 7 | 09:14:00 |

Without the conversion, the switch event seems to come one hour later and unrelated. In UTC, the server fails **first**, and its port goes down four seconds after. The link is a consequence: replacing the cable of Ethernet1/5 would solve nothing. The investigation goes to server 7 and its PCIe path.

Common chains in an AI cluster:

| First event | Then | Finally |
| --- | --- | --- |
| Optics degrade, CRC errors | RDMA retransmissions | Slow job, one straggler |
| A host stops absorbing traffic | PFC pauses climb hop by hop | Watchdog shuts the queue, several jobs suffer |
| Cooling fault | GPU temperature, then lower clocks | Slow job, no network error |
| QoS policy changed on one leaf | Drops in the RoCEv2 class | NACKs, timeouts |

> **Exam trap.** The alert that arrives first in your mailbox isn't the event that happened first. Collection intervals, thresholds with several samples, and email delays change the order. Use the time of the **event**, not the time of reception.

<!-- section: key-points -->
## Key points

- Alert on what needs action; ECN marks and high GPU utilization are normal; also alert on missing data.
- Intersight: acknowledge (alarm), suppress (server, maintenance), suppression rule (criteria); a suppressed alarm doesn't count in health.
- Metric alarm rules: X of Y points, window of 4 hours at most, power, utilization, CRC and link failures, no GPU metric.
- Nexus Dashboard: global thresholds for the values (0 disables), anomaly rules for exceptions, first match only.
- Syslog: 0 is the most serious; a link failure is severity 5; millisecond timestamps stay local.
- Xid events are in the kernel log of the server: 79 is a GPU lost on the bus, 48 an uncorrectable ECC error.
- Correlation: NTP, one time zone, first abnormal event, plausible mechanism, recent change.

Sources: Intersight: [Dashboard management and alarms](https://intersight.com/help/saas/my_dashboard/dashboard_management), [Suppression rules](https://intersight.com/help/saas/configure/rules/suppression_rules), [Metric alarm rules](https://intersight.com/help/saas/configure/rules/metric_alarms_rules), [Historical Event Timeline](https://intersight.com/help/saas/monitoring/topology/historical_event_timeline), [Settings (webhooks)](https://intersight.com/help/saas/settings), [Audit Logs](https://intersight.com/help/saas/system/audit_logs); [Detecting Anomalies, Nexus Dashboard 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/detecting-anomalies.html); NX-OS 10.6(x): [System Message Logging](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-system-message-logging-10x.html), [NTP](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-ntp-10x.html); [Link flaps on Nexus 9000](https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/221572-troubleshoot-link-flap-issue-on-nexus-90.html); [RFC 5424](https://www.rfc-editor.org/rfc/rfc5424.html); NVIDIA: [Working with Xid errors](https://docs.nvidia.com/deploy/xid-errors/working-with-xid-errors.html), [Xid catalog](https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html).
