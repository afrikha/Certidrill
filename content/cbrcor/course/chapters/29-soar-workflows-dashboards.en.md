Topic 2.18 gives you an issue and asks for the workflow that takes it to resolution: which steps a person does, which ones a SOAR platform runs, when the case is escalated and to whom. Topic 2.19 starts from the other end: the work produces data, and you must turn it into a message for technical staff, for leadership or for executives. Exam items describe an alert or a dashboard and ask for the next step, the missing step, the automation to add, or the right figure for an audience.

<!-- section: workflow-anatomy | objectives: 2.18.1 -->
## From the described issue to resolution

A **procedural workflow** is carried out by people who follow documented steps. A **SOAR workflow** is run by a platform that calls the APIs of other tools. Both go through the same stages:

| Stage | Question to settle | Suitable for automation? |
| --- | --- | --- |
| Intake | Is it a new case or part of an existing one? | Yes: create, merge duplicates |
| Enrichment | Who, which asset, what reputation, seen elsewhere? | Yes: read-only queries |
| Triage decision | False positive, benign, incident? | Partly: clear rules for clear cases |
| Containment | What stops the damage now? | Yes, if reversible and pre-approved; otherwise with approval |
| Escalation | Does it need more people, or a higher decision? | The notification, not the judgment |
| Eradication and recovery | Is the cause removed, is the service clean? | Partly: known, tested tasks |
| Verification and closure | Did each action work? What do we improve? | Checks yes, conclusions no |

To recommend a workflow, read the issue for five facts: the **trigger**, the **confidence** in the alert, the **impact** of the threat, the **impact of the response** if you are wrong, and the **time** available. They decide how much to automate.

| Confidence in the alert | Response easy to reverse, small effect | Response disruptive or hard to reverse |
| --- | --- | --- |
| High | Automate | Prepare automatically, ask for approval |
| Low or medium | Automate the enrichment, then a person decides | Person investigates first |

SP 800-61 Rev. 3 supports both sides. It suggests letting technologies perform some containment automatically, such as quarantining malware or moving an endpoint to a remediation network, and it notes that leadership may hold the decision on high-impact actions, such as shutting down a critical service.

> **Exam trap.** Automating a bad procedure makes it fail faster. If analysts decide differently on the same alert, the first step is to **document and agree on the procedure**, then automate it. Keep the written steps and practice them: they are needed on the day when the platform is unavailable.

<!-- section: building-blocks | objectives: 2.18.1 -->
## The building blocks of a SOAR workflow

Names vary by product. In the playbook editor of Splunk SOAR, the blocks are:

| Block | Use in a workflow |
| --- | --- |
| Action | Call a tool: look up a domain, isolate a host |
| Filter | Keep only the items that match, for example external addresses |
| Decision | Take a different path according to a result |
| Prompt | Pause until a person answers |
| Playbook | Call another playbook, for example a common "disable account" |
| Format | Prepare the text of a ticket or a message |

Cisco XDR calls them workflows, started by **automation rules**: incident, email, webhook, schedule or approval task. Incident rules can be ordered, and a **Stop processing** option prevents lower rules from also running for the same incident, so that two workflows don't contain the same host twice. A workflow can request an approval before an action.

> **Exam tip.** Filter and decision are not the same. A filter **reduces a list** and lets the rest continue; a decision **chooses a branch**. "Block only the addresses outside our own ranges" is a filter; "if the server is critical, ask for approval" is a decision.

<!-- section: phishing-workflow | objectives: 2.18.1 -->
## Example: a stolen password after phishing

The issue: a user reports an email. The page it linked to asked for a password, and the user typed it. The sign-in log then shows a success from an unknown address. A sound recommendation:

```text
Step  Action                                                     Run by      On failure or doubt
1     Open a case, attach the message, extract URL and sender    SOAR        Analyst opens it by hand
2     Reputation of the URL, sign-ins of the user (24 h)         SOAR        Continue, mark "not enriched"
3     Search all mailboxes for the same message                  SOAR        Analyst searches
4     Decide: did somebody other than the user sign in?          Tier 1      No answer in 15 min: Tier 2
5     Disable the sign-in, revoke sessions, reset the password   SOAR        Page the on-call identity admin
      Administrator account: approval of the incident lead first,
      10 min, then the deputy
6     Remove the message from all mailboxes, block the URL       SOAR        Mail administrator
7     Review mailbox rules, new MFA methods, files opened        Tier 2      Data exposed: escalate to legal
8     Check: sign-in refused, no new session, no forwarding      SOAR        Reopen step 5
9     Return the account to the user, close, record lessons      Tier 1      -
```

What makes it a good workflow:

- **Enrichment does not block.** If a reputation service is down at step 2, the case continues with a visible mark.
- **The order limits damage.** The account is contained (step 5) before the long review (step 7).
- **Automation follows the risk.** An ordinary account is contained without waiting; an administrator account, whose loss could stop a service, needs a decision.
- **Every automatic action has a manual fallback**, with a name.
- **Success is verified** (step 8). "The API answered 200" is not "the user is signed out": existing access tokens can remain valid until they expire.

> **Exam trap.** Blocking the URL is the answer for the users who have **not** clicked yet. For the user who typed the password, the next step is on the **account**. Read who the question is about.

<!-- section: escalation-approval | objectives: 2.18.1 -->
## Escalation, approvals and timeouts

NIST distinguishes two movements. **Escalation** generally means more resources or a longer time frame; **elevation** usually means involving a higher level of management. In everyday use, both are called escalation:

| Type | Trigger | Goes to |
| --- | --- | --- |
| Functional | Skill or access is missing | Tier 2, forensics, cloud or database team |
| Hierarchical | Authority is missing: business impact, cost, public statement | Incident lead, CISO, executives |
| Time-based | A step or approval has exceeded its limit | The next person in the list |
| External | Contract, law, criminal act, provider's system | Legal first, then provider, authority or law enforcement |

Write escalation criteria that can be measured: "a server with customer data is affected" works at 3 a.m., "if serious" doesn't.

Approvals need a time limit and a defined result when it passes. Splunk SOAR is a clear example. Each approval has a time limit. If the primary approvers don't answer, the request goes to the secondary approvers with a new period, then to the executive approvers. If nobody answers, the action **expires and does not run**; one refusal by a primary approver stops it at once.

Apply this to ransomware spreading on workstations: with a limit of 60 minutes per level, a request could wait three hours, then do nothing. Always add up the limits of all the steps to get the worst case, and run independent lookups in parallel. Two better designs: approve the isolation of **workstations** in advance and keep the approval for servers, or shorten the limit and name a deputy.

> **Exam trap.** A timeout must never mean "approved", and it must not end the workflow in silence. The right design sends it to the next person and shows that the containment has **not** been done.

<!-- section: robust-automation | objectives: 2.18.1 -->
## Automation that fails safely

| Problem | Design answer |
| --- | --- |
| A spoofed or wrong source leads to blocking a partner or your own DNS server | List of protected assets and addresses that automation can't touch |
| One bad rule isolates 400 computers | Maximum number of actions per hour, then stop and ask |
| A step runs twice after a retry | Check the state first: already isolated means nothing to do. A lost answer doesn't mean that the action failed |
| The workflow fails in the middle | Record each step, continue on the failure path, alert a person |
| The SOAR account is stolen | Least privilege, a separate account per integration, protected secrets |
| A block stays for ever | Expiry date and a documented way to undo it |

Start with the case that is **frequent, well understood and low in risk**. Run it with an approval at every action, compare its proposals with the analysts' decisions, then remove the approvals that never changed the result.

<!-- section: audience | objectives: 2.19.1 -->
## Dashboards: start from the audience

A dashboard is good when its reader can take the decision that belongs to them.

| Audience | Decision to support | Useful data | Leave out |
| --- | --- | --- | --- |
| Technical (analysts, engineers) | What do I handle or repair now? | Open findings by urgency, affected hosts, noisy rules, silent log sources, links to the details | Budget, annual trends |
| Leadership (SOC manager, CISO, IT management) | Where do I put people and effort? | Time to triage and resolve, backlog, false positive share, coverage gaps, trend by month | Lists of addresses and hashes |
| Executive (board, general management) | Which risk do we accept, what do we fund? | Business impact, risk against appetite, trend, compliance deadlines, the decision requested | Tool names, raw alert counts |

Products follow the same split. In Splunk Enterprise Security, the Security posture dashboard shows the last 24 hours for the SOC and opens the analyst queue, the SOC operations dashboard shows time metrics, workflow and dispositions, and the Executive summary dashboard lets executives evaluate trends over time.

NIST SP 800-55 Vol. 1 names four kinds of measures: **implementation** (are the controls in place?), **effectiveness** (do they work?), **efficiency** (how quickly?) and **impact** (what does it mean for the mission: cost, fines, trust?). Executives look for impact measures, and technical results need further analysis before a non-technical audience can use them.

> **Exam trap.** "We blocked 4.2 million attacks this month" impresses and informs nobody. It measures activity on the internet, not risk, and supports no decision. Prefer "customer portal unavailable for 40 minutes, cause corrected, one investment needed".

<!-- section: reading-dashboard | objectives: 2.19.1 -->
## One dashboard, three messages

```text
SOC monthly dashboard                              October    November
Findings created                                     3,980       4,120
Mean time to triage (min)                               21          38
Mean time to resolution (min)                          395         410
False positive - incorrect analytic logic              610       1,870
True positive - suspicious activity                    101          96
Investigations created                                  47          44
Unassigned findings, end of month                       85         312
Top source of false positives, November: rule "Unusual file download", 1,240 findings (October: 30)
```

Definitions used here: time to triage runs from the creation of a finding to its first handling, time to resolution from creation to the final status. **Always state the definition**: these metrics have no single one.

**Interpretation.** Volume is almost stable and true positives too, so the number of attacks didn't clearly rise. False positives tripled, and one rule explains nearly all of the increase (1,210 of the 1,260 additional ones). Analysts lose time on it, triage is about 80 % slower and the backlog grows. **What the table doesn't prove**: that nothing was missed. An attack may wait among the 312 unassigned findings.

| Audience | Message |
| --- | --- |
| Technical | "Correct the rule 'Unusual file download' this week: 1,240 false positives. Review the 312 unassigned findings, critical assets first. Test before release." |
| Leadership | "Triage takes 38 minutes, against 21 in October, because of one rule, not of more attacks. It will be corrected by Friday; two people clear the backlog until then. Detection changes will now be tested before release." |
| Executive | "No business interruption in November. Our reaction slowed for several weeks because of a tool setting; the correction is under way. We are checking the late alerts and will confirm the result on December 12. No decision is needed." |

The facts are the same and none is hidden: the executives know that the check isn't finished.

> **Exam trap.** Averages hide extremes. Nine cases solved in 20 minutes and one in 40 hours give a mean of 258 minutes and a median of 20. If the question asks for the typical case, use the median; if it asks about risk, show the slowest cases too.

<!-- section: dashboard-pitfalls | objectives: 2.19.1 -->
## Communicating with figures

- **Give context**: a target, the previous period, the risk indicated and the action expected. NIST warns that a measure without context can lead to unintended consequences or indecision.
- **Check what the figure excludes.** In Splunk Enterprise Security 8.8, including suppressed findings in the SOC operations dashboard is an option: without them, a new suppression rule "improves" the numbers. A mean time to resolution often counts only findings that reached a final status: old open cases are not in it.
- **Beware of targets.** If analysts are judged on closing time alone, cases are closed too early. Pair speed with quality, such as the share of reopened cases.
- **Separate facts, assumptions and unknowns** during an incident, and give the time of the next update. SP 800-61 Rev. 3 recommends regular updates to senior leadership on major incidents.
- **Protect the content.** A dashboard with unpatched hosts or names of suspected users needs restricted access.

| Request | Best answer |
| --- | --- |
| The board asks whether last year's investment helped | Trend of business impact and of time to contain, before and after |
| An engineer asks why alerts increased | Findings by rule and source, with details |
| The CISO wants to justify a night shift | Findings and response time by hour, with incidents delayed at night |
| Executives want news during an outage | Impact, state, next step, time of next update |

<!-- section: key-points -->
## Key points

- Workflow stages: intake, enrichment, triage, containment, escalation, eradication and recovery, verification. Automate read-only and reversible steps first.
- High confidence and low disruption: automate. Disruptive action: approval. Low confidence: investigate.
- Filters reduce a list, decisions choose a branch, prompts wait for a person.
- Contain the account before the long review, and verify the effect, not the answer of the API.
- Escalation criteria are measurable. An approval that times out goes to the next person; it is never a silent yes.
- Safe automation: protected assets, action limits, state checks, failure paths, least privilege, undo.
- Technical staff need details to act, leadership needs trends and capacity, executives need business impact and decisions.
- State the metric's definition, its period and its exclusions; watch averages.
