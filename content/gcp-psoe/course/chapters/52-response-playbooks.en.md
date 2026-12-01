Google SecOps SOAR turns response knowledge into **playbooks**: a trigger selects the alerts, then actions from integrations enrich, decide, contain, update other systems and notify people. This chapter covers what to automate, which enrichments and integrations to choose, how to evolve playbooks after incidents and from coverage gaps, how to update SCC findings and notify stakeholders from a playbook, how to call the Triage and Investigation Agent, and how to extend the expression language with custom transformers and logical operators.

<!-- section: automation-candidates | objectives: 5.2.1 -->
## Choosing response steps to automate

Playbook building blocks:

| Element | Role |
| --- | --- |
| **Trigger** | Decides which alerts run the playbook (for example by product, alert name, tag or a custom condition); one playbook runs per alert |
| **Action** | A step from an integration (enrich IP, isolate host, send email); **Automatic** or **Manual** (an analyst runs it from the case) |
| **Flow** | Conditions and branches on action results or alert fields; multiple-choice questions for analyst decisions |
| **Block** | Reusable sub-playbook with inputs and outputs, shared by several playbooks |
| **Entity scope** | Which entities an action runs on (all, only IPs, only hashes, only suspicious entities) |

Decide the automation level per step:

| Step characteristics | Automation level |
| --- | --- |
| Read-only, high volume, deterministic (enrichment, deduplication, lookups, ticket creation) | Fully automatic |
| Reversible containment with high-confidence input (block a domain on the proxy, disable a user flagged by an active-breach IOC) | Automatic with a condition on confidence, or automatic plus notification |
| Disruptive or irreversible (wipe a host, delete data, isolate a production database server) | **Manual action** or approval step in the playbook |
| Needs human judgment (business impact, legal, customer communication) | Manual task assigned to a role |

> **Exam trap.** "Automate everything" is not the answer when an action could interrupt production. The expected design automates enrichment and low-risk containment and inserts a manual approval before disruptive actions.

<!-- section: enrichment-priorities | objectives: 5.2.2 -->
## Prioritizing high-value enrichments

Enrichment costs time, API quota and licenses. Choose by the threat profile of the alert:

| Alert type | High-value enrichments | Lower value |
| --- | --- | --- |
| Phishing | Sender and URL reputation (GTI), URL detonation, other recipients of the same message | Geolocation of the mail server |
| Malware on endpoint | Hash reputation and family (GTI), process tree from EDR, other hosts with the same hash | WHOIS of every contacted IP |
| Suspicious cloud IAM activity | Identity context (role, manager, department), recent IAM changes in audit logs, SCC findings on the project | Threat intel on Google API IPs |
| Compromised credentials (DTM) | Last sign-ins, MFA status, privileged group membership | File reputation |
| Network IOC match | ATI priority, direction and action, asset criticality, first seen in GTI | Full packet context |

Good practices: enrich **once** at the start in a shared block, enrich only suspicious or external entities (internal RFC 1918 IPs rarely benefit from internet reputation), cache results in the case so later steps reuse them, and order enrichments so a decisive result (known active-breach indicator) short-circuits the rest.

> **Exam tip.** When a scenario mentions API quota exhaustion or slow playbooks, restrict entity scope and remove duplicate lookups before buying more quota.

<!-- section: integrations | objectives: 5.2.3 -->
## Evaluating integrations for playbooks

Integrations come from the **Content Hub** (packaged integrations, playbooks and use cases) or are built in the IDE. Each integration is configured as an **instance** per environment with credentials and parameters; the **Ping** action tests connectivity. A **remote agent** runs actions against systems that are not reachable from the cloud (on-premises firewalls, EDR consoles).

Selection criteria:

- Does it provide the **actions** you need (for example Isolate Host, Block URL, Disable User), and do they return structured results usable in conditions?
- Least privilege: the integration's credential has only the permissions its actions need (for Google Cloud, a dedicated service account with narrow roles).
- Supported and maintained (Content Hub, vendor-supported) versus custom code you must maintain.
- Rate limits and license costs of the external service.
- Environment scoping for multi-tenant or MSSP deployments.

Integrations frequently used on Google Cloud: **Google Security Command Center** (Get Finding Details, Update Finding, List Asset Vulnerabilities), Google Threat Intelligence enrichment, Google Chronicle/SecOps searches, **Mandiant Digital Threat Monitoring**, identity providers, EDR, email gateways, ticketing and chat tools.

> **Exam trap.** A custom IDE integration is justified only when no Content Hub integration covers the required action; the supported integration has lower maintenance overhead.

<!-- section: new-attack-patterns | objectives: 5.2.4 -->
## Designing processes for newly identified attack patterns

After an incident reveals a new pattern (for example OAuth consent phishing, or abuse of a CI service account), turn the lessons into repeatable process:

1. **Detection**: write or enable a rule for the pattern, map it to ATT&CK, retrohunt to find earlier occurrences.
2. **Triage**: decide the enrichments that confirm the pattern (token grants, app publisher, service account key usage).
3. **Response**: define containment steps and their approval level; reuse existing blocks where possible.
4. **Playbook**: create a playbook triggered by the new rule's alerts (or a new branch in an existing playbook), test it on replayed or simulated alerts before activating it.
5. **Measure**: track MTTR, false positives and analyst overrides; adjust.

> **Exam tip.** Changing a production playbook directly is risky: build or duplicate it, test it with sample alerts, then enable it and disable the old version.

<!-- section: gap-driven-playbooks | objectives: 5.2.5 -->
## Recommending playbooks from gaps in the current implementation

Sources of gaps:

| Signal | Gap it reveals | Recommendation |
| --- | --- | --- |
| Many alerts handled with the same manual steps | Repetitive work not automated | Playbook or block that performs those steps |
| High MTTR for one alert type | Slow enrichment or approvals | Automatic enrichment, approval through chat instead of email |
| Alerts with no playbook (default playbook only) | Coverage gap in response | Triggered playbook for that product or rule |
| Repeated false positives closed manually | Missing auto-close logic | Condition plus close action on high-confidence benign results |
| SLA breaches | No escalation automation | SLA-driven notification and reassignment |
| New detection rules without response | Detection and response out of sync | Playbook per new use case |

Prioritize by volume × time saved × risk reduction, starting with the highest-volume alert types.

<!-- section: update-findings | objectives: 5.2.6 -->
## Updating findings in other systems

Close the loop so every system reflects the decision:

- **SCC**: the **Google Security Command Center** integration action **Update Finding** sets the finding's state (active or inactive) and mute status; **Get Finding Details** enriches the case. Typical design: when the analyst closes the case as a false positive, mute the finding; when remediation is confirmed, set it inactive.
- **SecOps SIEM**: update or close the alert and add comments so detection engineers see the disposition.
- **Ticketing systems**: create a ticket for the owning team, synchronize status and comments, and close the case when the ticket is resolved.
- **Threat intelligence and blocklists**: add confirmed indicators to a SecOps data table or block lists so future events match.

Use the case closure reason and root cause as conditions so the right update happens automatically.

> **Exam trap.** Muting an SCC finding hides it; it does not fix the resource. Mute only for accepted risk or false positives; real issues are remediated so the finding becomes inactive.

<!-- section: notifications | objectives: 5.2.7 -->
## Notifying analysts and stakeholders

| Audience | Mechanism | Content |
| --- | --- | --- |
| On-call analyst | Case assignment, priority change, chat message with a link to the case | Alert, key enrichments, what the playbook already did |
| Resource owner | Email or chat action, ticket in their queue | Affected resource, required action, deadline |
| Management or legal | Email with a summary at defined severity thresholds | Impact, status, next update time |
| Approvers | Multiple-choice question or approval request in chat | Proposed action and its consequences |

Design rules: notify on **state changes** and severity thresholds, not on every alert; include the case link and the playbook actions already taken; route by environment, severity or asset owner (entity context); and use SLA expiry to trigger escalation notifications.

> **Exam tip.** "Stakeholders complain about too many emails" is solved with a severity condition and a digest or escalation path, not by removing the notification action.

<!-- section: invoke-tin | objectives: 5.2.8 -->
## Invoking the Triage and Investigation Agent from playbooks

Agentic automation adds the agent as a playbook step: drag it from the **AI Agents** category of the step selection panel onto the canvas.

- **Action type**: Automatic (runs without intervention) or Manual (the analyst runs it from the case).
- **Asynchronous**: the playbook waits without holding the execution queue; states Not Run, Running, Completed.
- **Supported alerts**: automatic investigations for alerts from supported SIEM log types; manual for any alert not created by a SOAR connector. **Error handling** chooses Stop the playbook or Skip to the next step for unsupported alerts.
- **Outputs**: `verdict` (true or false positive) and `confidence_level`, evaluated with the Expression Builder in a conditional flow step.
- **Limits and prerequisites**: up to 5 automatic investigations per hour (subject to capacity), opt-in to the AI agents for the tenant, instance migrated to Google Cloud infrastructure; permissions for agents are managed by Google.
- **Launch stage**: agentic automation is documented as Pre-GA (Pre-GA Offerings Terms) on 2026-11-30.

Typical branch design:

```text
Trigger: alert from rule family "Suspicious sign-in"
Step 1: Triage and Investigation Agent (Automatic, error handling: Skip to next step)
Step 2: Condition on agent output
  verdict = TRUE_POSITIVE                      -> block: contain identity (disable user, revoke sessions)
  verdict = FALSE_POSITIVE and confidence high -> close alert with reason, comment with agent summary
  otherwise                                    -> assign to tier 2 analyst, notify on-call channel
```

> **Exam trap.** Running the agent on every alert type is not possible: alerts from SOAR connectors are not supported, and automatic runs are rate-limited. Configure error handling so the playbook continues when the agent cannot run.

<!-- section: transformers-operators | objectives: 5.2.9 -->
## Custom transformers and logical operators

The **Expression Builder** applies built-in transformation functions to placeholders (action results, alert and entity fields) and conditions use built-in operators (equals, contains, greater than...). When none fits, write your own in the **IDE** (Response → IDE) inside an **extension pack** (creating one needs the All environments permission):

| Item | Created as | Parameters | Returns | Appears in |
| --- | --- | --- | --- | --- |
| Custom transformer | **Custom Transformation Function** | Mandatory **Input** (cannot be deleted) plus optional parameters | Any value, through `transformer.end(result)` | Expression Builder function list, as `ExtensionPackName.TransformerName` |
| Custom logical operator | **Custom Logical Operator** | **Left Side** (mandatory), **Right Side** (optional) | Boolean, through `logical_operator.end(result)` | Operator menu of playbook conditions, previous action conditions and entity selection |

Rules: Python with a `main` function; parameters read with `extract_param("ParamName")`; logs through `LOGGER`; timeout 1 minute by default, 3 minutes maximum; names cannot be changed after creation; not supported in triggers or webhooks. A failing transformer fails the action that uses it; a failing operator fails the condition or step. The feature is documented as Pre-GA on 2026-11-30.

```text
def main():
    value = transformer.extract_param("Input")
    domain = value.split("@")[-1].lower()
    transformer.end(domain)
```

> **Exam tip.** Use a custom logical operator when a condition is reused across playbooks (for example "IP is in our partner ranges"); use a custom transformer to reshape data (extract a domain, normalize a hostname) before it reaches an action.

<!-- section: key-points -->
## Key points

- Automate read-only and reversible high-confidence steps; keep disruptive actions manual or behind approval.
- Enrich once, scoped to suspicious external entities, choosing enrichments by threat profile.
- Prefer Content Hub integrations with least-privilege credentials; remote agents reach on-premises systems.
- Turn incidents and gaps (manual repetition, MTTR, SLA breaches, alerts without playbooks) into tested playbooks.
- SCC integration Update Finding sets state and mute; mute is for false positives and accepted risk, not fixes.
- Notify on state changes and thresholds with case links; escalate on SLA.
- The agent runs as an asynchronous AI Agents step; branch on `verdict` and `confidence_level`; handle unsupported alerts.
- Custom transformers and logical operators: Python in IDE extension packs, Input or Left/Right Side parameters, Pre-GA.
