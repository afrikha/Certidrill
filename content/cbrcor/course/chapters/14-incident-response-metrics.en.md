Topic 1.7 asks you to apply the incident response workflow: where the team is, what it must do next, and what it did too early. Topic 1.8 asks you to read the metrics of that workflow and to say which part to improve. Items give a case, a timeline or a quarterly table; the answer is a decision, rarely a definition.

<!-- section: workflow-models | objectives: 1.7.1 -->
## Two models of the same work

NIST SP 800-61 Rev. 3 (April 2025) replaced Rev. 2, but many playbooks and exam items still use the four phases of Rev. 2. Learn both, and look at the vocabulary of the answers to know which one applies.

| Rev. 2 phase (withdrawn) | CSF 2.0 Functions in Rev. 3 |
| --- | --- |
| Preparation | Govern, Identify, Protect |
| Detection and analysis | Detect, Identify (Improvement) |
| Containment, eradication and recovery | Respond, Recover, Identify (Improvement) |
| Post-incident activity | Identify (Improvement) |

Two differences change decisions:

- In Rev. 2, lessons learned come at the end. In Rev. 3, improvement runs all the time: a lesson is shared **as soon as it is identified**, because recovery can take weeks or months.
- In Rev. 3, Govern, Identify and Protect support incident response but are not part of the response itself. Detect, Respond and Recover are.

The work is not a straight line. If eradication reveals a new infected host, that host goes back through analysis and containment.

<!-- section: apply-workflow | objectives: 1.7.1 -->
## Apply the workflow step by step

| Step | Question to answer | Done when |
| --- | --- | --- |
| Triage and validate | Did an incident occur, or is it a false positive? | Known facts meet the declaration criteria; an incident lead is named |
| Categorize and prioritize | Which type, how bad, how urgent? | Category, severity and response time are recorded |
| Analyze | What happened, in what order, on which assets, from which root cause? | Sequence of events and magnitude are estimated, including on assets **not** known to be targeted |
| Contain | How do we stop the expansion? | The attacker can't reach new systems or data |
| Eradicate | What keeps the attacker in? | Malware, persistence, breached accounts and exploited weaknesses are dealt with on **all** affected hosts |
| Recover | Is it safe to go back to production? | Backups were checked **before** use, restored assets were checked, owners confirm normal operation |
| Close and improve | What do we change? | After-action report written, improvement actions have an owner and a date |

Two tasks run through every step. The first is to record actions, as soon as an incident is suspected, and to preserve evidence with its integrity and provenance. The second is to communicate; Rev. 3 separates coordination (parties with a role in the response), notification (affected people, regulators), public communication (media) and information sharing (threat information, usually voluntary).

Three rules protect the end of the workflow:

- **Rebuild** a host instead of cleaning it when an attacker had administrator access, system files were replaced, the host is unstable after cleaning, or the extent of the infection is in doubt. Install the missing update before the host is reconnected.
- If every backup is later than the intrusion, reinstall from a trusted source and import checked data.
- SP 800-184 asks for two things before recovery starts in earnest: basic knowledge of the adversary's objective, and high confidence in how access is kept. The full root cause can come later.

> **Exam trap.** The "next step" is often the one the team skipped. If a stem says that the malware was deleted and asks what comes next, check first whether the scope was established. Cleaning one host while the same account is active on three others is not eradication.

Rev. 3 also separates two words. **Escalation** generally means more resources or a changed time frame. **Elevation** means involving a higher level of management. "Shut down the payment platform?" is a decision for leadership or the role named by the policy: elevate it.

<!-- section: prioritize | objectives: 1.7.1 -->
## Prioritize: not first come, first served

Both revisions refuse the order of arrival. Rev. 2 proposes three factors with sample categories:

| Factor | Sample categories |
| --- | --- |
| Functional impact | None; Low (efficiency lost); Medium (a critical service lost for a **subset** of users); High (some critical services lost for **all** users) |
| Information impact | None; Privacy breach; Proprietary breach; Integrity loss (several can apply) |
| Recoverability effort | Regular; Supplemented (more resources, still predictable); Extended (unpredictable, outside help); Not recoverable |

Rev. 3 lists asset criticality, functional impact, data impact, stage of observed activity, threat actor characterization and recoverability.

Three tickets arrive in this order. Which one is first?

```text
Ticket  Time   Facts
A       09:02  Adware on one kiosk, no user data, standard reimage available
B       09:05  Public status page slow, order processing unaffected
C       09:11  Admin account signs in to the HR database from an unknown host, export still running
```

C comes first: privacy data, privileged access and an action **in progress** that containment can still stop. A is regular recovery with low impact; B only costs efficiency. C arrived last, which changes nothing.

> **Exam tip.** Data that is already public is "not recoverable". Speed no longer helps there: the case moves toward notification and preventing the next one. An incident with high impact and an easy recovery deserves immediate action.

<!-- section: contain-decisions | objectives: 1.7.1 -->
## Choose the containment

The criteria are the potential damage, the need for evidence, service availability, the time and resources needed, the effectiveness (partial or full) and the duration of the measure (emergency, temporary or permanent). Give each measure an end date and an owner.

| Situation | Better decision |
| --- | --- |
| Ransomware spreading from one workstation | Isolate it now, keep it powered on for memory, then search for other hosts |
| Compromised account, no malware found | Disable the account and revoke its sessions; isolating a laptop leaves the stolen session usable elsewhere |
| Critical server with one suspicious outbound flow | Block that flow, capture evidence, agree on an outage with the owner |
| Volumetric DDoS that fills the internet link | Upstream filtering by the provider; a local firewall rule acts after the link is full |
| A request to "watch the attacker for a while" | Ask the legal department first: the delay lets the attacker go further |

Do not assume that isolation ends the damage: Rev. 2 describes a malicious process that destroys data when its regular pings fail. After isolation, check what still runs on the host.

Against a skilled attacker, isolated actions can reveal the response. Map the known accesses and cut them together, unless waiting costs more, for example because data is leaving.

Automatic containment is an option in Rev. 3, for example quarantining a file or moving an endpoint to an isolated network. Handlers must still be able to choose actions by hand.

<!-- section: metric-definitions | objectives: 1.8.1 -->
## Metrics: always check the two end points

A time metric is the distance between two events. **There is no single definition** of the usual acronyms, so a stem gives the one it uses. The set below follows the AWS technical guide on incident response; other tools measure other intervals.

| Metric | From | To | A high value points to |
| --- | --- | --- | --- |
| Mean time to detect (MTTD) | First indicator of compromise | Alert or identification | Missing logs, weak detections, no hunting |
| Mean time to acknowledge (MTTA) | Alert | An analyst identifies and prioritizes it | Too many alerts, staffing, poor routing |
| Mean time to respond | Alert or discovery | **First** response action | Unclear procedures, missing access or training |
| Mean time to contain (MTTC) | Alert or discovery | Actions that stop further harm are complete | Slow approvals, manual isolation, incomplete scope |
| Mean time to recover | Alert or discovery | Business is back to normal and safe | No tested backups or rebuild process |
| Attacker dwell time | First access by the attacker | Access is removed | The whole chain; find the slow link |

**MTTR** is the worst acronym: respond, recover, remediate, repair or resolve. Splunk Enterprise Security avoids it and shows *mean time to triage* and *mean time to resolution* on its SOC operations dashboard, the second one ending when the finding reaches its configured end status.

> **Exam trap.** Time to detect starts at the compromise, not at the alert. It is known only after the investigation has found the first malicious event, and it can grow when an older trace is discovered.

<!-- section: read-timeline | objectives: 1.8.1 -->
## Calculate from a timeline

```text
INC-1187 timeline (UTC)
2026-11-30 09:12  WS-0231 runs a malicious attachment (found later in endpoint telemetry)
2026-12-01 14:40  Alert: beaconing from WS-0231 to 203.0.113.77
2026-12-01 15:25  Analyst takes the alert, sets priority high
2026-12-01 16:10  First action: memory capture of WS-0231
2026-12-01 19:40  WS-0231 and SRV-FILE02 isolated, 2 accounts disabled
2026-12-04 14:40  Restored services verified by their owners
```

| Interval | Value |
| --- | --- |
| Detect | 29 h 28 min |
| Acknowledge | 45 min |
| Respond (first action) | 1 h 30 min |
| Contain | 5 h |
| Recover | 72 h |
| Dwell time | 34 h 28 min |

What it proves: detection used 29 of the 34 hours of dwell time, so better detection gives the largest gain on this case. What it does not prove: that the team is slow at detection in general. One incident is an example, not a trend. Next: look for the event that could have raised an alert on 30 November, and write or tune that detection.

<!-- section: areas-of-improvement | objectives: 1.8.1 -->
## Find the area to improve

```text
Quarter  Alerts  MTTD    MTTA       MTTC       MTT recover
Q2       1,200   30 h    20 min     4 h 00     40 h
Q3       4,100    9 h    3 h 10     6 h 30     41 h
Note: 60 new detection rules enabled on 1 July. MTTA and MTTC both start at the alert.
```

Read it in three moves:

1. **What improved?** Detection: 30 hours to 9. The new rules see more, earlier.
2. **What got worse?** Acknowledgement. Alert volume grew more than three times and analysts now need over three hours to take an alert.
3. **Is containment really worse?** No. MTTC includes the wait. After acknowledgement, containment took 3 h 40 in Q2 and 3 h 20 in Q3.

The recommendation is to tune and group the noisy new rules and automate enrichment, not to disable all 60 and not to rewrite the containment playbook. Before you promise a gain, recalculate the whole timeline: when steps run in parallel, the gains of two changes don't simply add up.

| Observation | Area to improve |
| --- | --- |
| Incidents are mostly reported by customers or partners | Log coverage and detections |
| Quick acknowledgement, slow first action | Playbooks, tool access, on-call authority |
| Quick first action, slow containment | Pre-approved isolation, segmentation, asset ownership data |
| Same root cause comes back | Eradication, vulnerability management, follow-up of lessons learned |
| Final impact much larger than the initial estimate | Scoping and analysis skills |
| Long recovery only for one platform | Backup tests and rebuild images for that platform |

<!-- section: metric-pitfalls | objectives: 1.8.1 -->
## What makes a metric misleading

- **Averages hide outliers.** Containment times of 2, 3, 3, 4 and 88 hours have a mean of 20 hours and a median of 3. Report the median beside the mean, and study the 88-hour case separately.
- **Counts are workload.** Rev. 2 warns that handling more incidents is not necessarily better: a drop can come from better controls. Separate counts by category.
- **Comparing organizations** rarely works, since each one defines "incident" and starts the clock differently.
- **Targets change behavior.** If analysts are judged on closing time alone, tickets close early. Pair speed with quality: reopened cases, false positive rate, confirmed root cause.
- **Mixed severities.** Split by severity and incident type; a mass of small cases can hide slow critical ones.
- **A changed definition** breaks a trend. If the start of the clock moved, recalculate the old quarters or start a new series.

SP 800-61 Rev. 2 adds non-time measures: hours of labor, incidents that caused damage before detection, recurrences, difference between initial and final impact, and the measures that could have prevented the case. SP 800-55 Vol. 1 groups measures as implementation, effectiveness, efficiency and impact. "Percentage of hosts with the endpoint agent" is implementation; "share of simulated intrusions detected" is effectiveness.

> **Exam tip.** A good metric is **actionable**: a change in the number leads to a decision. "Port scans increased by 8%" leads to none.

<!-- section: key-points -->
## Key points

- Rev. 2: four phases, withdrawn. Rev. 3: CSF 2.0 Functions, improvement at any time.
- Order: validate, prioritize, analyze and scope, contain, eradicate everywhere, recover from checked backups, improve. New hosts restart the loop.
- Priority comes from functional impact, information impact and recoverability, never from arrival order.
- Containment fits the case: account, host, flow or upstream. Legal advice comes before watching an attacker.
- Every metric needs its start and end. MTTD starts at the compromise; MTTR has several meanings.
- Find the slow interval first, then the cause: detection, alert volume, authority, scope or recovery.
- Median beside mean, quality beside speed, severities separated, stable definitions.
