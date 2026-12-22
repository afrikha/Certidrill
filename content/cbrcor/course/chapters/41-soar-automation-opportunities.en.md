SOAR stands for security orchestration, automation and response. Topic 4.1 asks you to compare its concepts, platforms and mechanisms; topic 4.5 asks you to find what deserves automation, orchestration or machine learning in a SOAR platform. Exam items describe a task and ask whether to automate it, keep an approval or leave it to a person, or show a playbook and ask why it behaves as it does. Chapter 11 covers the content of playbooks, and chapter 29 the design of a workflow for a given issue.

<!-- section: soar-concepts | objectives: 4.1.1 -->
## The concepts: automation, orchestration, response

| Concept | Meaning | Example | What it isn't |
| --- | --- | --- | --- |
| Automation | One task runs without a person | Query the reputation of a hash | A complete process |
| Orchestration | Several tools and steps are coordinated, with their order, data and conditions; people can be part of it | Take the hash from the email gateway, query the reputation, search the endpoints, ask for approval, isolate | A synonym of automation |
| Response | The actions that change the situation | Block, isolate, disable an account | Detection |
| Case management | Follow-up of events, tasks, evidence and decisions | Case with phases, owner and notes | A simple alert list |

Automation without orchestration exists: a script that updates a block list every night. Orchestration without full automation exists too: a workflow in which an analyst makes each decision and the platform carries the data from one tool to the next.

> **Exam trap.** "The platform retrieves data from five products, then waits for the analyst to choose" is **orchestration** with a human decision. "A script disables expired accounts every night" is **automation**. The number of tools and the coordination make the difference, not the presence of a person.

<!-- section: platforms | objectives: 4.1.1 -->
## SOAR and its neighbors

| Platform | Main role | Relation to SOAR |
| --- | --- | --- |
| SIEM | Collects, normalizes, correlates and keeps events; creates alerts | Triggers playbooks; answers their searches |
| SOAR | Coordinates tools, runs playbooks, follows cases | Acts through the APIs of the other tools |
| XDR | Correlates telemetry from several security layers in incidents, with integrated responses | Often has its own automation |
| EDR | Sees and acts on endpoints | Carries out actions such as isolation |
| Threat intelligence platform | Collects, scores and shares indicators | Enriches; receives new indicators |
| Ticketing (ITSM) | Tracks requests and changes of the whole IT department | Receives tickets; doesn't analyze |

Cisco describes SOAR platforms as similar to SIEMs in the way they aggregate and analyze alerts, with a further step: they integrate threat intelligence and automate investigation and response workflows based on playbooks.

The borders are moving. Splunk SOAR can be paired with Splunk Enterprise Security, so that playbooks act on the findings of the SIEM. Cisco XDR includes an automation module with a low-code editor. The choice depends on the need:

| Requirement | Better choice |
| --- | --- |
| Many products from different vendors, long processes, detailed case management | Dedicated SOAR platform |
| Tools mostly covered by one XDR, a small team, standard responses | Automation integrated in the XDR |
| Find a pattern in twelve months of logs | SIEM: a SOAR isn't a log archive |
| Three simple tasks on one product | The product's own automation or a script |
| No defined process yet | None for now: define the process first |

> **Exam trap.** A SOAR platform doesn't correct bad detections. If a rule creates 80 % false positives, a playbook processes the false positives faster. Tune the rule first (chapter 27).

<!-- section: mechanisms | objectives: 4.1.1 -->
## The mechanisms, in two platforms

The words change from one product to the next, but the mechanisms are the same:

| Mechanism | Splunk SOAR | Cisco XDR |
| --- | --- | --- |
| Connector to a product | App, which provides actions | Integration |
| Configured instance, with address and credentials | Asset | Target and account key |
| Elementary operation | Action | Activity |
| Sequence | Playbook | Workflow |
| Reusable part: works like a function, with inputs and outputs | Input playbook called as a sub-playbook | Atomic action, sub-workflow |
| What starts it | Label, artifact created, container resolved | Automation rule: incident, email, webhook, schedule, approval |
| Human decision | Prompt block, reviewer of an action, approval by the approvers assigned to the asset | Request Approval or Create Prompt Task activity |
| Object to investigate | Container, which holds artifacts; a **case** groups containers | Incident |
| List of tasks for people | Workbook, with phases and tasks | Playbook, with phases and tasks |

Note the false friend: in Splunk SOAR, a **playbook** is the automated sequence and the **workbook** is the list of tasks. In Cisco XDR, the **playbook** is the list of tasks and the **workflow** is the automated sequence. A task can contain a workflow, but it runs only when somebody selects Execute; an automation rule starts a workflow without a click. Read what the object does, not only its name.

**Triggers.** A webhook delivers the event at once, but the sender must support it and the receiving address must be protected. Polling asks the source at intervals: it is simple and works with most APIs, but adds a delay and consumes requests. A schedule is suited to regular work such as reports. A manual start keeps the analyst in control: a good first stage for a new playbook.

**Order.** A sequence that calls another one waits for its end only if the call is synchronous. Several workflows attached to one Cisco XDR incident rule run in parallel: if one needs the result of another, call both in order from a single workflow. After you rename an output of a reusable part, correct every sequence that reads it.

**Internal systems.** A cloud platform doesn't need access from the internet to your internal tools. A **broker** installed in your network receives the action requests, runs them and returns the results.

**Safe start.** In Splunk SOAR, a playbook runs automatically only if it is **Active**. **Safe Mode** limits it to read-only actions, as each connector defines them, but it doesn't apply to the child playbooks that it calls: set it on each one.

<!-- section: read-playbook | objectives: 4.1.1, 4.5.1 -->
## Reading a playbook

The block types and settings are those of the Splunk SOAR editor; the playbook is invented.

```text
Playbook   phishing_triage     Operates on: phishing     Active: On     Safe Mode: Off
Run automatically when: Artifact created                Run as: soar_phishing
 1  Action     get the reputation of URLs and file hashes
 2  Decision   at least one malicious result?     yes: 3    no: 7
 3  Action     find all mailboxes that received the same message
 4  Prompt     "Remove the message from all mailboxes?"   Role: SOC lead   15 minutes
 5  Decision   answer yes: 6      answer no: 7
 6  Action     remove the message from the mailboxes
 7  Utility    write a note with the results, set the status to closed
```

- **Good design**: steps 1 and 3 only read; the modification (6) comes after a human decision; a dedicated account limits the rights.
- **First defect**: step 2 sends "unknown" and "no malicious result" to the same place, and step 7 closes the event. A new phishing page isn't known to any reputation service: the event is closed without an analyst.
- **Second defect**: nobody answers within 15 minutes. Step 5 doesn't provide for this case. A design must have three exits: accepted, refused, and **time expired**, with an escalation.
- **Third defect**: if the action in step 1 **fails** (service unavailable, request limit reached), there is no malicious result, so the event is closed too. A failure must not look like a negative result.

> **Exam trap.** "No result" has at least three meanings: harmless, unknown and failed. A safe playbook treats them separately, and sends the last two to an analyst. Think also of the empty case: a message with no URL and no file has no result, because no lookup ran.

<!-- section: find-opportunities | objectives: 4.5.1 -->
## Finding what to automate

A good candidate is **frequent**, **repetitive**, **defined** (the same input gives the same decision), **accessible** through an API and **low in impact** if it is wrong. Begin with an inventory:

```text
Task                                           Per month  Minutes  Hours  Rule clear?  Impact if wrong
A  Add reputation, asset and user data to alerts    3,000        4    200  Yes          None (read only)
B  Group reports of the same phishing message         900        3     45  Yes          Low
C  Judge whether a user behavior alert is real        250       20     83  No           Medium
D  Isolate a production server                          6       15    1.5  Partly       High
E  Produce the monthly report                           1      240      4  Yes          Low
F  Discuss the notification of a breach                 2       60      2  No           High
```

| Task | Recommendation | Reason |
| --- | --- | --- |
| A | **Automate fully, first** | Largest gain, no modification |
| B | **Automate** | Clear rule, reversible |
| C | **Machine learning to rank, analyst to decide** | Many weak signals, no fixed rule |
| D | **Orchestrate with approval** | Rare, but speed matters: prepare everything, a person confirms |
| E | **Schedule it** | Small gain in time, but regular and without copying errors |
| F | **Leave it to people** | Legal judgment |

The hours in the inventory are a gross gain: deduct the time needed to maintain the workflow.

Task D shows that time saved isn't the only criterion. The 1.5 hours don't matter; reducing containment from forty minutes to two does.

A white paper from Cisco gives the usual order: triage and enrichment are easier to implement than containment, so begin with them, then add response actions. Progress in stages: read only, then action with approval, then automatic action for the cases where approval was **always** given, limited to low-risk assets.

| Obstacle | What to do first |
| --- | --- |
| Every analyst does it differently | Agree on the procedure and write it |
| No API, or no right to use it | Obtain access, or leave the step manual with a task in the workbook |
| Data missing or inconsistent (host names, owners) | Correct the inventory and normalization |
| Action that can't be undone | Approval, backup, or a softer action |

> **Exam trap.** The most painful task isn't always the best candidate. A long, rare task without a clear rule costs more to automate than it returns. Look for frequency multiplied by duration, with a clear rule and a low impact.

<!-- section: machine-learning | objectives: 4.5.1 -->
## Where machine learning helps

If you can write the rule, write the rule: it is easier to explain, test and correct. Machine learning is useful when there are many signals and examples, but no simple rule.

| Need | Technique | Required | Human role |
| --- | --- | --- | --- |
| Is this alert similar to those we closed as false? | Classification | Many past alerts, correctly labeled | Checks samples, decides doubtful cases |
| Which alerts belong together? | Clustering, similarity | Comparable fields | Confirms the group |
| Which first? | Scoring, ranking | Asset value, results of past incidents | Sets the order for exceptions |
| Is this behavior unusual? | Anomaly detection | A clean and sufficient baseline | Gives the anomaly a meaning |
| What did colleagues do in this case? | Recommendation | History of actions | Chooses |

Two product examples. The Guidance tab of Splunk SOAR recommends playbooks, actions and experienced colleagues from what was done before on events with the same label. Cisco XDR gives each incident a priority from 0 to 1000, calculated from the detection risk and the value of the assets. Both **help to choose**; neither acts alone. The result depends on your data: with incorrect labels or default asset values, the advice is weak.

Connect the score to the action with thresholds, and test them on recent alerts that analysts have already judged:

```text
Test on 1,000 alerts, of which 40 are real incidents
Confidence "false positive"    Closed automatically    Real incidents closed by mistake
0.80 or more                                   840                                    11
0.90 or more                                   720                                     4
0.98 or more                                   430                                     0
```

The threshold 0.80 saves the most work and loses 11 of 40 incidents: unacceptable. With 0.98, the test loses none and still removes 43 % of the work. Zero in this test doesn't mean zero in the future: have analysts review a sample of the closed alerts, and never close automatically those of critical assets. Apply the share of errors in the sample to all the closed alerts: 1 error in 50 reviewed means about 20 in 1,000 closed.

A model ages. New applications and new attacks move it away from reality (**drift**), so measure its errors regularly and train it again. Watch the feedback loop: if the model learns from alerts that it closed itself, its errors become the truth.

> **Exam tip.** "Overall accuracy of 96 %" is a trap for rare events. In this test, a model that calls **every** alert false is 96 % accurate, and misses all 40 incidents. Look at the incidents missed.

<!-- section: guardrails | objectives: 4.5.1 -->
## Guardrails for an automated response

A playbook acts faster than a person, including when it is wrong.

| Risk | Guardrail |
| --- | --- |
| The platform holds credentials for all tools | A separate account per connector, minimum rights, secrets in a vault, access to the platform protected with MFA. An approval in the platform doesn't stop somebody who uses a stolen secret directly |
| Isolation of a critical server | List of protected assets, approval |
| A bad indicator blocks an essential service | Allow list, maximum number of actions per hour, automatic end of the block |
| The playbook sends a message, and the automatic reply starts it again | Ignore automatic replies (`Auto-Submitted` header field) |
| Two runs create two tickets or two blocks | Check the state before acting (idempotent action) |
| The API limits requests or doesn't answer | Wait and retry a limited number of times, then hand over to a person |
| The attacker sends a thousand emails to trigger the playbook | Group similar events, limit the runs |
| A modified playbook has an error | Versions, test data, review by a colleague, return to the previous version |
| Nobody knows what the platform did | A note in the case for each action, with result and approver |

Also prepare the **stop**: who can deactivate a playbook, and how the team works by hand if the platform is down.

Measure the benefit before and after with the same definition: time to triage or to contain, share of alerts handled without an analyst, playbook failures, and **wrong actions**. The number of runs measures activity, not value.

<!-- section: key-points -->
## Key points

- Automation runs one task; orchestration coordinates tools, steps and people; response changes the situation; case management keeps the record.
- The SIEM detects and keeps, the SOAR coordinates and acts. SOAR accelerates bad detections as well as good ones.
- Mechanisms: connector, configured instance, action, sequence, trigger, approval, case. In Splunk SOAR the playbook is automated; in Cisco XDR the playbook is the task list and the workflow is automated.
- Provide for harmless, unknown and failed; and for approval accepted, refused and expired.
- Automate first what is frequent, repetitive, defined, accessible and low in impact: usually enrichment and triage.
- High impact: prepare automatically and ask for approval. No clear process: define it first.
- Machine learning ranks, groups and suggests when no simple rule exists. It needs correct labels, a tested threshold, samples reviewed by people, and monitoring for drift.
- Guardrails: minimum rights, protected assets, limits, idempotence, handling of failures, a record of every action and a way to stop.
