A control that exists on paper protects nothing, and a program that cannot show results loses its budget. This chapter covers the last loop of the program: check that controls work, measure what they bring, correct what fails and tell management what must change.

<!-- section: assurance-methods | objectives: 3.5.1 -->
## Choosing how to check that controls work

An assessment answers three separate questions about a control: is it **implemented correctly**, does it **operate as intended**, and does it **produce the desired outcome**? Three basic methods provide the evidence: *examine* (documents, settings, records), *interview* (the people who run the control) and *test* (exercise it and compare the result with what was expected). An interview alone is the weakest evidence. Used together, the methods confirm one another.

| Approach | Strength | Limit | Choose it when |
| --- | --- | --- | --- |
| Self-assessment by the control owner | Cheap, frequent, builds ownership | Bias: people judge their own work | Regular checks, preparation, low risk |
| Vulnerability scan | Broad, repeatable, automated | Finds known flaws only, does not show business impact, gives false positives | Routine hygiene between deeper tests |
| Penetration test | Shows how weaknesses combine into real access | Costly, limited scope, valid on the day, can disturb production | Before a major release, after a major change, for critical systems |
| Attack simulation (red team) | Tests detection and response as well | Needs a mature program | Existing controls and monitoring are thought to be good |
| Independent assessment | Impartial, comparable with a standard | Cost, preparation | Management, a customer or a regulator needs a credible opinion |
| Internal or external audit | Independent of security, reports to governance | Periodic, based on samples | Assurance for the board on the program itself |
| Continuous monitoring | Shows drift quickly | Only covers what can be automated | Stable controls with reliable data |

The choice depends on **the question asked, the risk and who must trust the answer**.

**Independence** means that the assessor has no stake in the result: they neither built, nor run, nor manage what they assess. The higher the risk and the more external the audience, the more independence is needed. For the same reason the security manager does not direct the audit of their own program. They provide evidence, answer the findings and keep the auditors' independence intact.

**Before an intrusive test**, obtain written authorization from the owners concerned, and agree the scope, dates, forbidden actions, contacts, stop conditions and handling of the results. A provider or a third party that hosts the target must also have allowed it. A test without authorization is an attack, even with good intentions.

> **Exam trap.** A clean penetration test does not prove that the system is secure. It says that this team, within this scope and time, found nothing more. A scan does not replace it, and it does not replace an audit of the process.

> **Exam tip.** Look for the verb. "Determine whether the control **operates** effectively" calls for testing over a period. "Confirm that the control is **designed** properly" can be answered by examination. "Give the board **independent** assurance" calls for audit or an external assessor.

<!-- section: program-measures | objectives: 3.5.2 -->
## Building measures that support decisions

NIST SP 800-55 (December 2024, two volumes) distinguishes four types of measures. A program needs a few of each, in step with its maturity.

| Type | Question | Example for access management |
| --- | --- | --- |
| Implementation | Is it in place? | Share of applications covered by the access review |
| Effectiveness | Does it work? | Share of departed employees whose access was removed within the agreed time; incidents caused by excessive rights |
| Efficiency | Is it fast enough, for a reasonable effort? | Average time to correct an inappropriate right |
| Impact | What does it bring to the organization? | Losses and penalties linked to misuse of access, compared with the cost of the control |

A young program mostly measures implementation, because it has little else to measure. Once processes are stable, the emphasis moves to results and business impact. A mature program that still reports only on deployment has stopped learning.

A useful measure has a purpose (which decision does it support?), a target and a threshold, a formula, a data source, a frequency, an owner and an audience. If no value of the measure would change a decision, drop it.

**Reliable data** comes before attractive dashboards:

- the same definition everywhere: "critical asset" and "resolved" mean the same thing in each unit;
- a complete source: a percentage of patched servers is false if the inventory misses a third of them;
- collection automated where possible, validated, and separate from those whose performance is judged, when size allows;
- protection of the data itself, since it lists the organization's weaknesses.

| Fact in the stem | Reading |
| --- | --- |
| Reported incidents rise after new monitoring is installed | Detection improved. It does not prove that attacks increased |
| 95 % of systems are patched, but the payment system is not | The average hides the risk. Weight by criticality |
| The figure improved just after the definition changed | Not comparable. Restate the past or start a new series |
| A unit reports zero incidents for a year | Check the reporting process before congratulating it |
| Fifty indicators and no decision | Keep those linked to objectives and risk |

> **Exam trap.** The number of attacks blocked, of messages filtered or of courses given describes activity. When asked for the **best** measure of effectiveness, choose the one that shows an outcome against an objective.

<!-- section: findings-corrective-action | objectives: 3.5.3 -->
## From a finding to a lasting correction

A finding is useful only if it leads to a decision. The path is the same whether it comes from an audit, a test, an incident or a self-assessment:

1. **Confirm** the facts and the scope. Does the same weakness exist elsewhere?
2. **Assess the risk** in business terms, and contain at once what cannot wait.
3. **Find the cause.** Ask why the control failed, and why nobody noticed.
4. **Decide**: correct, compensate or accept. The risk owner decides, not the auditor and not the security manager.
5. **Plan**: action, owner, resources, deadline, milestones.
6. **Follow up**, and escalate delays.
7. **Verify** that the correction works, preferably through someone other than the person who made it, then close.
8. **Generalize**: update the policy, the baseline, the training or the risk register.

Two levels must not be confused:

| Finding | Correction (the symptom) | Corrective action (the cause) |
| --- | --- | --- |
| Six servers without the current patches | Patch the six servers | Link new servers to the inventory automatically, so that they enter the patch process |
| Accounts of former staff still active | Disable the accounts | Trigger removal from the human resources departure process |
| Backups cannot be restored | Repeat the backups properly | Schedule restoration tests with an owner and an alert |

A finding that returns at every audit is the sign that only the symptom was treated, or that nobody with authority owns the action.

**Priorities** follow risk, not the order of the report or the ease of the fix. Quick corrections may still be done at once if they do not delay the important ones.

| Situation | Best next step |
| --- | --- |
| The owner says that the action is complete | Verify with evidence before closing |
| The deadline will be missed | Assess the risk of the delay, put interim protection in place, have the risk owner approve a new date, inform those who follow the plan |
| The security manager disagrees with an audit finding | Discuss the facts with the auditors and provide evidence. If the disagreement remains, state it in the response and let governance decide. Do not hide or water down the finding |
| Correction costs more than the possible loss | Submit the case to the risk owner, who may accept the risk formally if no obligation forbids it |

> **Exam trap.** Closing a finding because a document was written, a ticket was closed or a tool was bought is premature. Evidence that the control now **operates** closes it.

Improvement then becomes routine: internal checks, exercises, incident reviews, supplier assessments and staff suggestions all feed one list of improvements, ranked by risk, reviewed by management and reflected in the roadmap.

<!-- section: reporting-program | objectives: 3.5.4 -->
## Reporting performance and proposing changes

Each audience needs a different report, drawn from the same data:

| Audience | Interested in | Form |
| --- | --- | --- |
| Board | Is exposure within appetite? Which decisions are ours? | A few indicators, trends, main risks, one page |
| Senior management, steering committee | Progress against objectives, resources, priorities, compliance | Status, deviations, options with costs |
| Process and risk owners | Their risks, their late actions, their exceptions | Detail for their area |
| Technical teams | What to correct, in what order | Operational data |

A good program report contains the objective and the target, the current value and the **trend**, the meaning for the business, the cause of the deviation, and **the decision requested**. It includes bad news. A manager who reveals a problem with a plan keeps the confidence of leadership; one whose problem is discovered by an auditor loses it.

**Compliance and security are reported separately.** Being compliant means that a set of requirements was met on the date checked. It does not mean that risk is acceptable. The reverse also happens: a well-protected system may still breach an obligation, and that is a risk of its own.

**Proposing a change** in priorities or resources follows the logic of a business case: what has changed (risk, business, law, result), what happens if nothing is done, two or three options with their cost and the risk that remains, a recommendation. The proposal can also be to **stop** something. A control that no longer brings a benefit frees resources for another.

| Situation | Best next step |
| --- | --- |
| The budget is cut by a fifth | Re-rank the activities by risk, show which risks will rise, and obtain a decision on what is given up |
| An objective is missed for the second quarter | Find the cause, then propose a correction or a more realistic target. Do not just report the figure again |
| A new line of business opens | Review the risks and update the program before promising the same service with the same resources |
| Management asks only for good news | Present the facts in business terms, with solutions, and keep a record of the risks reported |

> **Exam tip.** Senior management understands lost revenue, downtime, legal exposure and customer trust. An answer that translates a technical result into one of these beats an answer that adds technical detail.

<!-- section: key-points -->
## Key points

- Correct implementation, intended operation, desired outcome: three questions, checked by examining, interviewing and testing.
- Choose the method by the question, the risk and the audience. The more independence is needed, the further the assessor stands from the control.
- An intrusive test requires written authorization, a scope and stop conditions.
- Measures of implementation, effectiveness, efficiency and impact, moving toward results as the program matures.
- Reliable, comparable data first. An average can hide the critical exception.
- A finding goes through risk, cause, owner, deadline, verification and generalization. Treat the cause, not only the symptom.
- Report trends, meaning and the decision requested. Compliance is not the same as security.
- Sources to go further: [NIST SP 800-53A Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/a/r5/final), [SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final), [SP 800-55 Vol. 1](https://csrc.nist.gov/pubs/sp/800/55/v1/final) and [Vol. 2](https://csrc.nist.gov/pubs/sp/800/55/v2/final), [SP 800-37 Rev. 2](https://csrc.nist.gov/pubs/sp/800/37/r2/final), [NCSC on penetration testing](https://www.ncsc.gov.uk/guidance/penetration-testing).
