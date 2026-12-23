An automated security architecture needs a complete chain: something is measured, it reaches an analysis point, a decision is made, and an action follows. Topic 4.2 asks you to select the element that a design lacks. This chapter covers monitoring, security telemetry, alerting and SOAR: what each one supplies, how it fails, and how to find the missing link in a scenario. Chapter 31 follows an incident through these tools; chapter 42 covers the elements that act before deployment.

<!-- section: four-elements | objectives: 4.2.3 -->
## Four elements, four questions

| Element | Question it answers | Requirement it meets | What it doesn't do |
| --- | --- | --- | --- |
| **Security telemetry** | What happened, on which host, account or flow? | Evidence, investigation, material for detection | Decide anything by itself |
| **Monitoring** | Are our controls and systems in the expected state now? | Continuous knowledge of the security posture | Explain an attack; act |
| **Alerting** | What deserves attention, whose, and how soon? | A person or a tool is told in time | Correct the problem |
| **SOAR** | Which steps follow, in which tools, with whose approval? | Fast, repeatable response across several products | Detect what no source records; keep years of logs |

Cisco doesn't define these words in topic 4.2: this course separates them by function, and products combine them. NIST, for example, also names SOAR among the tools that correlate events.

NIST defines information security [continuous monitoring](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf) (SP 800-137) as "maintaining ongoing awareness of information security, vulnerabilities, and threats to support organizational risk management decisions". "Continuous" means often enough for the risk, not every instant: check more often the controls that change often and the systems with a high impact. The process has six steps: define a strategy, establish the program (metrics, frequencies), implement it, analyze and report, respond, review and update.

To find the missing element, look at where the story in the stem stops:

| The story stops here | Missing element |
| --- | --- |
| "Nobody could say which servers the laptop had contacted" | Telemetry: flow records kept long enough |
| "The setting had been wrong for four months" | Monitoring of the configuration |
| "The log contained the attack, and it was read on Monday" | Alerting |
| "The alert came at once; copying data between five consoles took two hours" | SOAR |
| "The team receives 3,000 alerts a day and ignores them" | Better detection, **not** SOAR |

> **Exam trap.** SOAR isn't the answer to every slow response. If the event was never recorded, or if no rule turned it into an alert, a playbook has nothing to start from.

<!-- section: choose-telemetry | objectives: 4.2.3 -->
## Choosing the telemetry

Start from the question to answer, then take the lightest source that answers it.

| Source | Requirement it meets | What it doesn't show |
| --- | --- | --- |
| **Flow records** (NetFlow, IPFIX) | Who talked to whom, when, how much; baseline; devices without agent | The content of the exchange; the process that started it |
| **Event logs** (syslog, cloud audit log) | A decision or action that a system recorded | What the system wasn't set to record |
| **Endpoint telemetry** (EDR) | Process, file, user on the host | Devices without the agent |
| **Full packet capture** | The exact content of clear traffic | Encrypted content; the process. It costs storage and records private data |
| **Model-driven telemetry** | State and counters of network devices, structured and pushed | Users' actions, attack context |

Two choices come back often:

- **Flow records or packet capture?** "Ninety days of history for forty sites" or "no content may be recorded" leads to flow records. "Prove which file left" needs content, or an endpoint or DLP event.
- **Agent or network?** Badge readers and medical devices accept no agent: the network must observe them.

**Pull or push?** Polling asks a device at intervals; a state that changes and returns between two questions is missed. With [model-driven telemetry](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html), the device publishes data to a collector:

| Subscription | Fits | Limit |
| --- | --- | --- |
| **Periodic** | Counters and trends | A full copy each time: more volume |
| **On-change** | States that change rarely: an interface, a neighbor | Not every kind of data supports it |

A state that changes constantly can flood the collector. [RFC 8641](https://www.rfc-editor.org/rfc/rfc8641.html) allows a **dampening period**: after an update, the device waits until the period ends, then sends the value of that moment. The values in between are lost. Check the platform: IOS XE 17.18 accepts only 0, which means no dampening.

A subscription created by the collector (dial-in) disappears if either side restarts. A subscription configured on the device (dial-out) persists. "Must resume alone after a reboot" selects the second.

> **Exam trap.** An IPFIX record can come from sampled packets. Sampling suits volume and trends, not "every connection to the payment server must be traceable": a short flow may never be seen.

<!-- section: reliable-telemetry | objectives: 4.2.3 -->
## Telemetry that you can trust

| Weakness | Consequence | Design answer |
| --- | --- | --- |
| Syslog over UDP has no acknowledgment or retransmission | Messages vanish without notice when links are congested | TCP with TLS, and a relay close to the source |
| Syslog over TLS has no acknowledgment by the application | After a broken connection, the sender can't always know what arrived | Local buffer; compare counts on both sides |
| A source becomes silent | A quiet screen looks like a quiet network | **Alert on absence**, with a delay per source |
| Events arrive late | A rule that examines only the last minutes misses them | Examine a period that [ended long enough ago](https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/create-alerts/alert-scheduling-tips), without a gap between two periods |
| A field is renamed: events arrive, but the rule finds nothing | A broken rule looks like a quiet one | Test each detection with a harmless event |
| Clocks differ | The order of events is wrong, correlation fails | One time source, time zone in the record |
| An intruder erases the local log, or a short-lived container takes it away | No evidence | Send at once to a separate system with its own accounts |
| Logs contain session identifiers | A reader can take over a session | Replace them with a [hash](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html): events can still be grouped |
| Telemetry uses the production path | Blind when that network fails | Management network (chapter 19) |

[RFC 5426](https://www.rfc-editor.org/rfc/rfc5426) and [RFC 5425](https://www.rfc-editor.org/rfc/rfc5425) state the limits of the two syslog transports. TLS protects the messages on the way; it doesn't guarantee delivery. With a certificate on each side, the collector also knows which system is connected.

**Delay is part of the design too.** For a long connection, a timer decides how often the device exports a flow record. Add up the worst cases:

```text
Step                                      Worst case
Flow export timer, long connections             60 s
Transport and indexing                          30 s
Detection search, runs every minute             60 s
Playbook adds context                           20 s
Isolation of the device                         10 s
Total                                          180 s
```

With a timer of 1,800 seconds, the total is 1,920 seconds, or 32 minutes. A faster playbook wouldn't help: the delay is in the telemetry.

<!-- section: alerting | objectives: 4.2.3 -->
## Alerting: from many events to a few decisions

An alert should reach somebody who can act, with its context. A precise rule can still flood the team, because attacks are rare:

```text
Sign-ins per day                                 2,000,000
Real attacks among them                                 10
Detected by the rule (90 %)                              9
False alerts (0.1 % of the other sign-ins)          about 2,000
Share of alerts that are real                 9 / 2,009 = 0.4 %
Capacity: 3 analysts, 8 h, 10 min per alert     144 alerts per day
```

Three responses are possible:

| Response | Effect |
| --- | --- |
| Hire, or automate the triage as it is | Faster processing; the cause remains |
| Raise the threshold | Fewer alerts, but discreet attacks may disappear too |
| **Combine signals** before alerting | One weak signal is kept, several on the same user or host create one alert |

Suppose that a second signal, such as an unknown device, keeps 2 % of the false alerts and 8 of the 9 real ones. The team receives 48 alerts, 8 of them real: one in six, within its capacity. The price is one more missed attack. The period during which signals are added must cover the time between the stages of an attack.

Splunk Enterprise Security calls this [risk-based alerting](https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.0/mission-control/analyze-risk-with-risk-based-alerting-in-splunk-enterprise-security): low-score findings are collected for each entity, and analysts receive one finding when together they meet the criteria.

Complete the design with a severity that depends on the asset, an owner for each alert, an escalation if nobody answers, and a review of rules that never lead to an action. To limit repetitions, make a rule [silent](https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/throttle-alerts) for the computer or account already reported, not for all: otherwise, one noisy laptop hides an infected server.

> **Exam trap.** A dashboard isn't alerting. If the requirement says "at night" or "within ten minutes", and nobody watches the screen, the dashboard fails it.

<!-- section: soar-design | objectives: 4.2.3 -->
## SOAR: which action may run alone

Products overlap, so start from the main function:

| Requirement | Element |
| --- | --- |
| Search a year of logs from all vendors; correlate them | SIEM |
| Correlate endpoint, network, email and identity detections in one incident, with built-in responses | XDR |
| Run the same steps across many vendors' tools, with approvals and a record of each step | SOAR, or the automation module of an XDR if its integrations suffice |

Then decide how far to automate each action:

| Action | Impact if wrong | Decision |
| --- | --- | --- |
| Add reputation, owner and recent sign-ins | None | Automatic |
| Isolate an office laptop | One user, reversible | Automatic, with a limit per hour |
| Disable an administrator's account | May block the response itself | Approval; emergency accounts excluded |
| Isolate a production server or a medical device | Service or safety | Approval by the owner |

NIST's [incident response guide](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf) (SP 800-61 Rev. 3) follows the same line: consider automatic containment, **and** let incident handlers choose and perform the actions manually. In Cisco XDR, for example, a workflow can [request an approval](https://docs.xdr.security.cisco.com/Content/Automate/activities-task.html) before it isolates a host.

A playbook is a policy that people can read:

```yaml
trigger: high-severity malware alert
steps:
  - enrich: [asset_owner, asset_type, recent_connections]
  - if: asset_type == office_laptop
    then: isolate
  - if: asset_type in [server, medical_device]
    then: ask_approval
    approver: on_call_owner
    no_answer_after_minutes: 15
    on_no_answer: escalate
  - if: asset_type == unknown
    then: ask_approval
```

Two lines matter most: what happens without an answer, and what happens with an unknown device. This extract still has a gap: a printer meets no condition, so its alert ends without an action. Add a last branch that sends all other types to a person.

**Failure modes of SOAR:**

- **It holds powerful credentials.** Give each connector its own account with minimum rights.
- **An attacker can use it**: false events make it block a legitimate partner. Use exclusion lists and limits.
- **An API or the platform is unavailable.** Show the failed step to a person, let another system watch the platform, and keep a manual procedure.
- **Approval is too easy.** Splunk advises against [unauthenticated prompts](https://help.splunk.com/en/splunk-soar/soar-cloud/develop-apps/build-playbooks/use-the-playbook-editor-to-create-and-view-playbooks-to-automate-analyst-workflows/require-user-input-using-the-prompt-block-in-your-splunk-soar-cloud-playbook) for sensitive actions such as quarantine: the approver must sign in.

<!-- section: worked-example | objectives: 4.2.3 -->
## Worked example: a hospital group

**Situation.** Fourteen sites, 6,000 devices, a third of them medical and without agent. Three analysts work on weekdays, from 8:00 to 18:00. An on-call engineer covers the other hours.

```text
R1  An office laptop with confirmed malware is cut off within 5 minutes, day and night
R2  No medical device is cut off without a decision by clinical staff
R3  For 90 days, investigators can see which devices communicated, medical ones included
R4  The content of exchanges with medical devices is not recorded
R5  A site that stops sending data is noticed within 15 minutes
```

| Option | Verdict |
| --- | --- |
| A. SIEM with all logs, alerts by email to the analysts | Fails R1: nobody reads them at night |
| B. EDR with automatic isolation, nothing else | Fails R3 for medical devices, and R5 |
| C. Packet capture at each site, with SOAR | Fails R4 |
| D. Flow records and logs in a SIEM; a playbook isolates every device in an alert | Fails R2; R5 not covered |
| **E. Flow records and logs kept 90 days in a SIEM, EDR on laptops, alert on silent sources, a playbook that isolates laptops and asks clinical staff before a medical device** | **Meets all five** |

**Why it holds.** The playbook acts without waiting for an analyst. Flow records cover devices without agent and contain no content. The alert on silence goes to the on-call engineer, because R5 applies at night too.

**What remains open.** The rule depends on the inventory: a medical workstation registered as an office laptop would be isolated. Correct the inventory first, and start the playbook with approval everywhere.

**If one requirement changes.** If R4 disappeared and investigators had to prove which data left, limited capture around a few servers would complete the flow records, not replace them.

<!-- section: key-points -->
## Key points

- Telemetry records, monitoring compares with the expected state, alerting informs, SOAR acts. Find where the story stops.
- Flow records: history, no agent, no content. Packet capture: content, at a price. Sampling loses short flows.
- Periodic subscriptions suit counters, on-change suits states; configured subscriptions survive a restart.
- Silence is an event: alert on sources that stop, and test the detections. Late events need a delayed search.
- With rare attacks, a precise rule still floods the team. Combine signals before you automate.
- Automate what is reversible and low in impact; ask for approval for the rest, and define what happens without an answer or when no condition is met.
- SOAR replaces neither detection, nor storage, nor an accurate inventory.
