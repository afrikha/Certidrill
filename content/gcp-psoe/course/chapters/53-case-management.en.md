In Google SecOps SOAR, a **case** is the container in which a SOC handles alerts, detections and events from creation to closure. Every field set along the way (stage, priority, assignee, tags, SLA, closure reason and root cause) becomes data for dashboards and metrics. This chapter covers how to capture useful metrics throughout the case lifecycle and how to build escalation workflows that move the right cases to the right people quickly, by hand or from playbooks.

<!-- section: case-lifecycle | objectives: 5.3.1 -->
## The case lifecycle and its data

A case groups related alerts (automatically through grouping rules, or manually); detections and UDM events are never grouped automatically and are linked by an analyst from a detection view or UDM search results. A case holds up to 500 detections and 5,000 UDM events, and bulk actions apply to up to 50 cases at a time.

Lifecycle attributes and what they measure:

| Attribute | Values | What it lets you measure |
| --- | --- | --- |
| **Stage** | Triage (default), Assessment, Investigation, Improvement, Research, Incident; custom stages can be defined | Time spent per phase, where cases stall |
| **Priority** | Informative, Low, Medium, High, Critical | Workload by severity, SLA by priority |
| **Assignee** | A user or a SOC role (for example `@Tier 1`, `@SOC_Manager`) | Queue per tier, time to assign |
| **Tags** | Free labels added manually or by playbooks | Use-case families, campaigns, data sources |
| **Important** / **Incident** flags | Mark as important (yellow arrow); Incident | Volume of real incidents versus noise |
| **SLA** | Case SLA, alert SLA, stage SLA | Breaches and time to close |
| **Closure details** | Reason, root cause, comment, closed automatically or manually | True positive rate, false positive rate per rule, automation rate |
| **Custom fields** | Case or alert fields you define (for example business impact) | Business-specific KPIs |
| **Tasks** | Title, assignee, due time, status Pending or Completed | Work distribution inside a case |

Every change is recorded in the **case history** (activity types such as STAGE_CHANGE, ASSIGNEE_CHANGE, PRIORITY_CHANGE, CLOSE_CASE, REOPEN_CASE, MARK_INCIDENT, MARK_IMPORTANT, EXCEEDED_SLA), and the **Case Wall** keeps the chronological log of comments, evidence, insights and system actions. Case history is what makes durations measurable: time to assign is the gap between CREATE_CASE and the first ASSIGNEE_CHANGE; time in a stage is the gap between two STAGE_CHANGE events.

> **Exam tip.** A metric exists only if the field behind it is set consistently. When a SOC "cannot report on phishing cases", the fix is a tag (or custom field) set by the phishing playbook, not a new dashboard.

<!-- section: tags-stages-sla | objectives: 5.3.1 -->
## Tags, stages and SLAs

**Tags** classify cases for filtering and reporting. Set them automatically: the **Case Tag** action of the built-in Siemplify (Tools) integration adds one or several tags (with an optional delimiter), and Remove Tag deletes them. Good tag families: use case (`phishing`, `cloud-iam`), detection source, campaign or threat actor, and data-quality issues (`missing-context`). Keep a controlled vocabulary; free-text tags typed by each analyst fragment the metrics.

**Stages** describe where a case is in the process. Change them in the case (Case Actions → Stage) or with the **Change Case Stage** action in a playbook (values Triage, Assessment, Investigation, Incident, Improvement, Research). Once a case is in the Incident stage, its stage can no longer be changed.

**SLAs** are configured in **Settings → Investigation → SLAs** (SOAR-only platforms: Settings → Environments → SLA):

| Element | Definition |
| --- | --- |
| **Alert SLA** | Maximum time to close an alert; based mainly on alert type or alert priority; timer starts when the alert is created |
| **Case SLA** | Maximum time to close a case; based mainly on case stage or case priority; timer starts at case creation, or when the stage starts for a stage-based SLA |
| **SLA period** | Time before the SLA is breached |
| **Time to critical period** | Time before the SLA enters its critical phase (10-minute SLA with 6 minutes to critical = 4-minute critical period) |

Precedence when several definitions apply: for cases, **playbook action → case stage → case priority**; for alerts, **playbook action → alert type → alert priority**. A priority-based case SLA resets when the priority changes; a stage-based SLA runs only while the case is in that stage. A case SLA pauses automatically when the case is closed and resumes when it is reopened.

Analysts can pause and resume an SLA (Case Actions → Pause Case SLA; More → Alert Options → Pause alert SLA), with an optional reason; pausing one type does not affect the other, and every pause or resume is logged on the Case Wall. In the case view, an hourglass icon shows SLA status: **C** for case SLA, **A** for alert SLA, green when active, gray when paused.

From playbooks, the Siemplify integration provides **Set Case SLA** and **Set Alert SLA** (SLA period and time unit in minutes, hours or days, time to critical; the total cannot exceed 30 days; the action overrides the existing SLA), plus Pause and Resume actions for both SLA types.

> **Exam trap.** A playbook-set SLA wins over stage and priority rules. If a high-priority case shows an unexpected SLA, check whether a playbook ran Set Case SLA before changing the SLA definitions.

> **Exam trap.** A new priority-based SLA rule applies to existing cases only when their priority changes, not when other attributes such as stage change. Do not expect open cases to pick up a new rule immediately.

<!-- section: closure-metrics | objectives: 5.3.1 -->
## Closure reasons, root causes and dispositions

Closing a case (Close Case button, bulk close, or the **Close Case** playbook action) requires a **reason**, then a **root cause** tied to that reason, and a comment that is posted to the Case Wall.

| Reason (UI / playbook value) | Typical use |
| --- | --- |
| Malicious | Confirmed true positive |
| Not malicious (`NotMalicious`) | False positive or benign activity |
| Maintenance | Expected activity from planned work |
| Inconclusive | Not enough evidence to decide |

Root causes are administered in **Settings → Investigation → Close Case** (SOAR-only: Settings → Case Data → Close Case): **Add Root Cause** selects a reason and adds a root cause text under it. The same page adds **custom parameters** to the Close Case dialog (free text, radio button, single choice list, multi choice list, with optional default value and tooltip description).

Google recommends a custom single choice list named **Disposition** with the values True Positive, Benign Positive, False Positive and Undetermined, so that the root cause stays focused on the technical origin. Dispositions feed dashboards such as **false positive rate per rule ID**, which tells detection engineers which rules to tune first.

The closure record also stores whether the case was closed **automatically** (by a playbook) or **manually**, which gives the automation rate.

Bulk closing: up to 50 cases from the case queue, list view or Search page; for more, the **Close Cases Based On Search** job of the Tools integration. Use a custom time range with that job: a relative range such as "Last 24 hours" can close newly ingested cases by accident.

> **Exam tip.** "Root cause" alone mixes technical cause and verdict. When a scenario asks for a reliable false positive rate per rule, add a mandatory Disposition field to the Close Case dialog and require playbooks to set it.

<!-- section: lifecycle-kpis | objectives: 5.3.1 -->
## Turning lifecycle data into metrics

| KPI | Data that must be captured |
| --- | --- |
| Mean time to acknowledge or assign | Case creation time, first assignee change |
| Mean time to resolve, by priority or stage | Closure time, priority and stage history |
| SLA compliance rate | SLA definitions, EXCEEDED_SLA events by SLA type (case, alert, stage) |
| False positive rate per rule | Closure reason or disposition, alert rule name |
| Automation rate | Closed automatically versus manually; playbook runs |
| Escalation rate | Stage changes to Assessment or Incident, MARK_INCIDENT events |
| Workload per tier | Assignee (user or SOC role), open cases per queue |

These fields are queryable in Google SecOps dashboards (cases, case history and playbook data sources); the measurement and visualization side is covered in the dashboards chapter. Cases simulated or alerts ingested as **test cases** are excluded from dashboards and reports, so testing does not pollute the KPIs.

<!-- section: escalation-workflows | objectives: 5.3.2 -->
## Designing escalation workflows

Escalation moves a case to a higher tier, a specialist team or incident handling. Building blocks:

| Mechanism | Effect |
| --- | --- |
| **Assign Case** (manual or playbook action) | Assigns to a user or a SOC role (`@Tier 2`), so any member of that role can pick it up |
| **Change Case Stage** to Assessment or Investigation | Signals hand-off to the next tier and starts any stage-based SLA |
| **Change Priority** / **Change Alert Priority** | Raises urgency; raising an alert above the case priority also raises the case priority |
| **Mark As Important** | Highlights the case in the queue without changing stage |
| **Incident** (Case Actions) or **Raise Incident** (playbook, optional SOC role) | Sets priority to Critical and stage to Incident, assigns the case (by default to the SOC Manager role) and notifies all analysts |
| **SLA critical period** | Time-based trigger for reassigning or notifying before the breach |
| **Notification actions** (email, chat) | Informs the next tier or stakeholders |

A tiered workflow implemented with playbooks:

```text
Case created (stage Triage, assigned @Tier 1)
  Playbook: enrich, tag use case, Set Case SLA by priority
  Condition: confirmed malicious indicator or critical asset
    yes -> Change Priority High, Change Case Stage Assessment,
           Assign Case @Tier 2, notify Tier 2 channel
  Condition: active breach (lateral movement, data exfiltration)
    yes -> Raise Incident (Soc Role: @SOC_Manager), notify incident response
Tier 1 analyst can escalate manually with the same actions from Case Actions
SLA reaches critical period -> reassign or notify shift lead
```

Design rules:

- **Assign to roles, not individuals**, so escalations survive shifts and absences.
- Escalate on **objective criteria** (asset criticality, IOC confidence, entity risk score, Triage and Investigation Agent verdict), not on analyst intuition alone.
- Keep escalation **reversible** except the Incident stage: once a case is an incident, its stage is fixed, so reserve it for confirmed incidents.
- Record the reason: a comment or tag when escalating feeds the escalation-rate metric.
- Use the **Instruction** action or case tasks to tell the receiving tier what is expected.

> **Exam trap.** Marking a case as important does not escalate it: it only highlights it. When a scenario requires automatic Critical priority, stage change and notification of all analysts, the answer is Incident (Raise Incident in a playbook).

> **Exam tip.** "Tier 2 is overwhelmed with escalations that turn out benign" is solved by tightening the escalation conditions (enrichment-based criteria, agent verdict, closure data per rule), not by removing the escalation path.

<!-- section: key-points -->
## Key points

- Stages: Triage (default), Assessment, Investigation, Improvement, Research, Incident; Incident is final. Priorities: Informative to Critical.
- Case history (stage, assignee, priority, SLA, closure events) is the raw material for lifecycle KPIs.
- SLAs: alert and case (stage or priority based), SLA period plus time to critical; precedence playbook → stage/type → priority.
- Closure needs a reason (Malicious, Not malicious, Maintenance, Inconclusive) and a root cause; add a Disposition field for false positive rates.
- Escalate with Assign Case to SOC roles, Change Case Stage, Change Priority and Raise Incident; mark as important only highlights.
- Test cases are excluded from dashboards and reports.
