Topic 5.1 asks what incident response is trying to achieve, and 5.2 asks you to evaluate a playbook: find the element that is missing, vague or in the wrong place. Items give a business constraint or a playbook extract, then ask which action serves the goal, or what to add before the playbook can be used. The incident response phases themselves are assumed from CCNA Cybersecurity.

<!-- section: goals | objectives: 5.1.1 -->
## What incident response is for

NIST SP 800-61 Rev. 2 states the team's primary goal in a few words: **minimizing the business impact**. Rev. 3 (April 2025), which replaces it, says that effective response reduces risk "by minimizing data loss or theft, the disruption of services, and the overall impact of incidents". The goals below follow from that:

| Goal | What it means in practice | Typical wrong answer |
| --- | --- | --- |
| Respond quickly and in the same way each time | Policy, plan, tested procedures, known roles | Improvise, then document |
| Confirm and prioritize | Validate the report; rank by scope, likely impact, time-critical nature and resources | First come, first served |
| Limit damage | Contain hosts, accounts and open sessions before the attacker expands. An earlier search does not clear a host that shows new activity | Eradicate one host while others are still active |
| Establish what happened and why | Sequence of events, affected assets, root cause; look on hosts not known to be targeted | Stop at the first infected host |
| Preserve evidence | Records and collected data keep their integrity and provenance | Rebuild first, investigate later |
| Remove the cause and restore | Eradicate malware, persistence and the exploited weakness; restore from **checked** backups | Restore, then patch "when possible" |
| Inform the right people | Coordination, notification, public communication, information sharing | Tell everyone everything |
| Improve | Feed lessons learned back into plans, controls and detection. Rev. 2: a small incident needs a limited analysis, unless it used a new attack method of widespread concern | Close the ticket when service is back |

Two things are **not** primary goals. Identifying the attacking host or person can be useful, but Rev. 2 warns that it can be time-consuming and futile and can distract the team from containment, eradication and recovery. Punishing a user or a team is not a goal at all: it makes people report later.

> **Exam trap.** When a stem offers "trace the attacker's address" next to "contain the affected hosts", containment serves the primary goal. Attribution only comes first if the stem says so, for example for a prosecution.

<!-- section: two-models | objectives: 5.1.1 -->
## Name the revision: Rev. 2 phases, Rev. 3 functions

| SP 800-61 Rev. 2 phase (withdrawn April 2025) | CSF 2.0 Functions used by Rev. 3 |
| --- | --- |
| Preparation | Govern, Identify, Protect |
| Detection and analysis | Detect, Identify (Improvement) |
| Containment, eradication and recovery | Respond, Recover, Identify (Improvement) |
| Post-incident activity | Identify (Improvement) |

The change of goal behind the new model matters more than the names. Rev. 2 describes a mostly separate activity whose lessons come at the end. Rev. 3 treats incident response as part of cybersecurity risk management: Detect, Respond and Recover are the response itself, Govern, Identify and Protect support it, and **lessons are shared as soon as they are identified**, without waiting for the end of recovery.

> **Exam tip.** If the answers are phases, use the Rev. 2 cycle. If they are Govern, Identify, Protect, Detect, Respond, Recover, the question is about Rev. 3 and CSF 2.0. Rev. 3 lets each organization keep the model that suits it best.

<!-- section: goals-in-conflict | objectives: 5.1.1 -->
## When two goals conflict

Rev. 3 says that every response strategy has trade-offs, mainly between a quick recovery and a deeper investigation. The stem contains the constraint that decides. Rev. 2 lists the criteria for a containment strategy:

| Criterion | Example of what it changes |
| --- | --- |
| Potential damage and theft of resources | Data leaving now: cut the path at once, even if you lose observation |
| Need for evidence preservation | Capture memory before a shutdown; isolate instead of power off |
| Service availability | A clinic's only server: block one flow or switch to a standby before isolating it |
| Time and resources needed | A firewall rule in minutes against a redesign in weeks |
| Effectiveness | Partial or full containment: does the attacker have another way in? |
| Duration of the solution | Emergency workaround of a few hours, temporary measure of two weeks, or permanent fix. Write down when a temporary measure ends and who removes it |

Watching the attacker on purpose, by redirection to a sandbox, delays containment. NIST asks the team to discuss it **with the legal department first**, because the attacker could compromise other systems in the meantime.

To **prioritize**, Rev. 2 combines three ratings. Functional impact: Low (all critical services work, less efficiently), Medium (a critical service is lost for some users), High (lost for all). Information impact: privacy breach, proprietary breach, integrity loss. Recoverability: regular, supplemented, extended, not recoverable. High functional impact with an easy recovery is the ideal candidate for immediate action. Data already posted in public is not recoverable: a more strategic team plans the outreach.

> **Exam trap.** Disconnecting a host is not always the end of the damage: Rev. 2 gives the case of a malicious process that destroys data when its regular pings fail. Isolation is still often right, but the playbook must say what to check after it.

<!-- section: policy-to-playbook | objectives: 5.2.1 -->
## Policy, plan, procedure, playbook

| Document | Answers | Contains |
| --- | --- | --- |
| Policy | Why, who has authority | Management commitment, purpose, scope, definitions, roles and authorities (who may disconnect or shut down a system), prioritization guidelines, performance measures |
| Plan | How the capability is organized | Roadmap, resources, management support, links with the business continuity plan |
| Procedure | How one operation is done | Technical steps, tested and used for training |
| **Playbook** | What to do in **this scenario** | Actionable steps or tasks for people to perform in a given situation |

A playbook is one way to write procedures so that they are easier to use under pressure. Write them first for the most common incident types, and for operations that would be urgent in a crisis, such as redeploying the main authentication platform.

> **Exam trap.** The authority to shut down a production server comes from the policy, not from the analyst who runs the playbook. A playbook refers to it by naming the role that approves.

<!-- section: playbook-elements | objectives: 5.2.1 -->
## The elements to look for

Neither NIST revision prints a mandatory list of playbook elements. AWS suggests one of its own: scenario and goal, prerequisites, stakeholders and contacts, steps by phase, expected outcome. The list below combines what SP 800-61 expects from procedures and communication with the parts of a CACAO 2.0 playbook, the OASIS specification for machine-readable playbooks. For complete examples, Rev. 3 points to the CISA incident and vulnerability response playbooks.

| Element | Evaluate it with this question | Weak wording |
| --- | --- | --- |
| Scenario and scope | Which incident type, which systems, what is excluded? | "Security incidents" |
| **Trigger** | Which event or criterion starts it? | "When something looks suspicious" |
| Severity and priority | Which facts give which level? | "Use judgment" |
| Roles and owners | Who leads, who does each step, who replaces them? | "The team isolates the host" |
| Ordered steps and decisions | What next if the answer is yes, no or unknown? | A list with no branches |
| Inputs and tools | Which logs, console, account and access are needed, and are they available? Are the permissions granted and tested in advance? | "Check the logs" |
| Evidence handling | What is collected **before** a destructive step, and where is it stored? | Missing |
| Escalation | At which threshold, to whom, how fast? How long to wait without an answer, and who is next? | "Escalate if needed" |
| Communication | Who is told what, when, by which channel, including one the attacker can't read? | "Inform stakeholders" |
| Exit criteria | What proves containment, eradication and return to service? | "Close when fixed" |
| Failure path | What if a step fails or gets no answer in time? | Missing |
| Owner, version, review and test dates | Is it current, and has it been exercised? | "v1, 2021" |

Rev. 3 separates two words that people mix up: **escalation** generally means more resources or a changed time frame, **elevation** means involving a higher level of management. In a stem, "the incident needs three more analysts tonight" is escalation; "the CIO must decide on the shutdown" is elevation.

Four kinds of communication also have different owners and rules: **coordination** between the parties who respond, **notification** of affected customers, partners or regulators, **public communication**, and **information sharing**, usually voluntary, such as TTPs sent to an ISAC. A notification follows laws and contracts: the playbook points to the procedure and to the legal role, not to an analyst's opinion.

<!-- section: evaluate-example | objectives: 5.2.1 -->
## Evaluate an extract

```text
PLAYBOOK  Ransomware on a workstation            Owner: SOC lead    Last test: 2025-02
Trigger   Endpoint alert "mass file modification", or a ransom note reported by a user
Step 1    Reimage the workstation from the standard image
Step 2    Isolate the workstation from the network
Step 3    Restore the user's files from the latest backup
Step 4    Search the SIEM for the same file hash on other hosts
Step 5    Inform the user and close the ticket
Escalate  If necessary
```

The trigger is good: two observable events. The rest fails:

- **Order.** Isolation (step 2) comes after a rebuild, so the malware keeps spreading during the reimage. Isolation is the first action, then evidence, then scope, then the rebuild.
- **Evidence.** The reimage destroys memory and disk before anything is collected, so the root cause can't be found.
- **Scope.** The search for other hosts comes at the end. Restored files can be encrypted again through a share by a host that nobody has found. A file hash alone misses a variant: search for the addresses and the signs of persistence too.
- **Backup.** Rev. 3 asks you to check restoration assets for indicators of compromise and corruption **before** use. "The latest backup" can hold encrypted files.
- **Escalation.** No threshold. Better: "more than 3 hosts, any server, or any sign of data theft: incident lead within 15 minutes".
- **Exit and lessons.** Closing after the user is informed skips the verification of the entry point and the after-action report.

A corrected order: validate the alert; isolate the host, still powered on; capture memory and the key artifacts; identify the entry point, the hash and the hosts concerned; contain accounts, shares and indicators; reimage and patch; check and restore the backup; monitor; review.

> **Exam tip.** To find the error in a playbook, look first for a **destructive step** (reimage, delete, power off, password reset that warns the attacker) and check what should have happened before it.

<!-- section: automation | objectives: 5.2.1 -->
## Automate without losing control

In CACAO 2.0 a playbook is a JSON workflow. Every workflow has at least a start step, an action step (or a `playbook-action` step, which runs another playbook) and an end step; the other types are `parallel`, `if-condition`, `while-condition` and `switch-condition`. One action step, with a human command:

```json
{
  "action--5c0f7d52-6a0e-4f0b-9d5e-2f3f6f1f8a11": {
    "type": "action",
    "name": "Confirm the isolation with the service owner",
    "commands": [
      { "type": "manual", "command": "Call the service owner and record the decision" }
    ],
    "agent": "individual--8b1a3c1e-2d64-4c0f-8a77-0d9a4b7c6e21",
    "timeout": 900000,
    "on_success": "action--0b9b7a34-7f0c-4a3e-bb1f-6f6a2f0f4c55",
    "on_failure": "action--e2d6c9a0-13f5-4b7a-9c58-91c3d5a7f602"
  }
}
```

The `timeout` is in milliseconds, so 900000 is 15 minutes. If nobody answers, the step has failed and the workflow follows `on_failure`; without that property, the playbook's exception handler runs. A playbook with neither can stop in silence during the night.

CACAO types help to see what an extract covers: notification, detection, investigation, prevention, **mitigation** (limit the impact while a real fix isn't possible yet, such as a quarantine) and **remediation** (return to a known good state). Mitigation usually comes first and is then reversed. `impact` rates what **running the playbook** may do to the organization, not the incident: a read-only investigation is low, a playbook that changes firewall rules is higher. `severity` rates the conditions that the playbook addresses, and `priority` is inverted: 1 is the highest. After a `parallel` step, the workflow waits for **all** the branches.

| Step | Automate? |
| --- | --- |
| Enrich an indicator, open a ticket, collect logs | Yes: read-only, fast, repeatable |
| Quarantine a file, isolate one workstation at high severity | Yes, with a limit on the number of hosts and an exclusion list |
| Isolate a domain controller or a production server | Human approval |
| Notify a regulator or the press | Human decision, legal and public affairs roles |

Rev. 3 recommends considering automatic containment **and** letting incident handlers select actions by hand, instead of or in addition to it.

<!-- section: test-maintain | objectives: 5.1.1, 5.2.1 -->
## Test and maintain

Exercises check people and decisions: a **tabletop** exercise is discussion only, in a **functional** exercise the staff perform their duties in a simulated environment; a technical test checks that each command, account and integration works. Review the playbook periodically and after each use, when a tool, a contact or a legal duty changes. An exercise that ends with "the VPN account in step 4 no longer exists" is a success: the fault was found before the incident.

Useful measures relate to the goals: time to detect, to contain and to recover, share of incidents with a confirmed root cause, steps that failed. The number of closed tickets measures activity, not impact.

<!-- section: key-points -->
## Key points

- Primary goal: minimize business impact. Contain, find the cause, restore safely, inform the right people, improve. Attribution is secondary.
- Rev. 2: four phases, withdrawn in April 2025. Rev. 3: CSF 2.0 Functions, response integrated in risk management, continuous improvement.
- Containment criteria: damage, evidence, availability, time and resources, effectiveness, duration. Legal advice comes before watching an attacker in a sandbox.
- Policy gives authority, the plan is the roadmap, a procedure explains an operation, a playbook gives actionable steps for one scenario.
- Look for: trigger, scope, severity, roles, ordered steps with branches, evidence, escalation threshold, communication, exit criteria, failure path, owner and test date.
- Typical defects: destructive step before evidence, containment after rebuild, unchecked backup, "escalate if necessary".
- Automate read-only and reversible steps; keep approval for high-impact ones; set a timeout and a failure path.
