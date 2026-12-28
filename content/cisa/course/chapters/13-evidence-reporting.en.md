Fieldwork turns a plan into a conclusion, and a conclusion into change. At each step the exam asks the same thing in a different form: is this enough to say so? This chapter ranks evidence, explains how to choose a sample and read its exceptions, shows what data analysis can and can't prove, and ends with the report, the file and the follow-up.

<!-- section: evidence | objectives: 1.3.1 -->
## Evidence that supports a conclusion

Evidence is judged on three qualities:

| Quality | Question | Typical failure |
| --- | --- | --- |
| Relevance | Does it answer the exact objective? | Proving that approved changes were tested says nothing about changes that nobody declared |
| Reliability | Can the source and the way it was obtained be trusted? | A list of privileged users typed by the administrator under review |
| Sufficiency | Is there enough of it for the risk? | One screenshot to cover a year |

Quality and quantity don't replace each other. Strong evidence reduces the need for more; a large pile of weak evidence stays weak.

The [PCAOB standard on audit evidence](https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105) gives general rules for reliability that suit systems audits:

- A knowledgeable source **outside** the organization is better than an internal one.
- Evidence that **you obtain directly** is better than evidence handed to you.
- **Originals** are better than copies and conversions.
- Information produced by a system is more reliable when the **controls over that system** work.

| Procedure | What you do | Strength | Limit |
| --- | --- | --- | --- |
| Inquiry | Ask people | Fast, explains context | Never enough alone for a conclusion on a control |
| Observation | Watch the work being done | Shows the real practice | True at that moment only; people behave better when watched |
| Inspection | Examine records, settings, assets | Covers past periods | As good as the document and its source |
| Confirmation | Obtain a direct answer from an outside party | Independent | Depends on who answers; you must control the exchange |
| Reperformance | Execute the control again yourself | Strongest for the operation of a control | Takes time; needs access and skill |

For tests of controls, the PCAOB standards rank inquiry, observation, inspection and reperformance from weakest to strongest. [NIST SP 800-53A](https://csrc.nist.gov/pubs/sp/800/53/a/r5/final) groups the work into three methods, examine, interview and test, which are combined in the same way.

Combine them on purpose. To test the monthly review of access rights: interview the reviewer (how is it done?), inspect three months of review records (was it done?), repeat one review from a list that you extracted yourself (does it find what it should?), and check in the system that the rights marked for removal have gone (was there a result?).

A **screenshot or a report supplied by the auditee** can be accepted if you know how it was produced. Watch the extraction, or run it with a read-only account; note the query, the date and the number of records.

When two pieces of evidence **contradict** each other, don't choose the more convenient one or the average. Do the extra work that explains the difference, and consider what it means for the rest of the audit.

> **Exam trap.** The question asks for the BEST evidence that terminated staff lose their access. The signed procedure proves an intention, and the manager's statement is a claim. The best option compares the list of leavers from the personnel system with the accounts that are active in the system today.

<!-- section: sampling | objectives: 1.3.2 -->
## Sampling and exceptions

You don't have to sample. The choice comes from the objective:

| Approach | Use it when | What you may conclude |
| --- | --- | --- |
| Test everything | Few items, high risk, or a test that can be automated | A fact about the whole population |
| Select specific items | Large, unusual or risky items deserve a look | A fact about these items only, with **no** extension to the rest |
| Sample | Many similar items, and you need a view of the whole | An estimate, with a sampling risk |

A sample must be able to **represent** the population: every item has a chance of being chosen. "The 25 tickets that the team found first" isn't a sample.

| | Statistical | Nonstatistical (judgmental) |
| --- | --- | --- |
| Selection | Random | At the auditor's judgment, without bias |
| Sampling risk | Can be measured | Is estimated by judgment |
| Good for | Large populations, results that must be defended in numbers | Small populations, strong knowledge of the area |

Both can provide sufficient evidence if they are well applied, and both need judgment, according to the [PCAOB sampling standard](https://pcaobus.org/oversight/standards/auditing-standards/details/AS2315). A statistical sample doesn't correct a badly chosen test.

The type of question decides the type of result:

- **Test of controls: how often?** The result is a rate of deviation, for example the share of changes without approval. This is *attribute* sampling.
- **Test of details: how much?** The result is an amount or a quantity, for example the value of wrong invoices. This is *variables* sampling.
- **Stratification** divides a mixed population into similar groups, such as invoices above and below a given amount, and samples each. It allows more work where the value or risk lies.

What makes the sample larger?

| Factor | Change | Sample size |
| --- | --- | --- |
| Deviation rate you can tolerate | Lower | Larger |
| Deviation rate you expect | Higher | Larger |
| Confidence you need, reliance on the control | Higher | Larger |
| Size of the population | Larger | Almost no effect, unless the population is very small |

**Direction matters.** To find changes that nobody declared, start from what really happened (the system's own change log) and look for the ticket. If you start from the tickets, you only learn whether declared changes were handled well. The unrecorded item isn't in the list of records.

**Reading the exceptions.** Suppose that you tolerate a deviation rate of 5 % and test 60 items. With none missing, relying on the control is reasonable. With two or more, the PCAOB standard's example concludes that the risk of a true rate above 5 % is too high, even though two out of 60 is only 3.3 %: the sample is an estimate, and you need a margin.

For each exception:

1. **Confirm** that it is one. The approval may exist elsewhere.
2. **Find the cause**: one distracted person, a misunderstood rule, a broken process, an intention?
3. **Judge the effect** and the pattern: same person, same week, same system?
4. **Decide**: extend the test, rely less on the control and test more details, look for a compensating control, or report.

A selected item that **can't be produced** isn't replaced by an easier one. Try another way to verify it; otherwise count it as a deviation, and ask why it is missing.

> **Exam trap.** One exception out of 25 is a deliberate override by a manager. The rate is low, but the nature is serious: intention matters more than frequency. Enlarging the sample isn't enough; consider the wider meaning and tell audit management.

Two errors are possible with any sample. Concluding that a control works when it doesn't threatens the audit's **effectiveness**. Concluding that it fails when it works costs extra work, so it threatens **efficiency**. The first is the worse one. A larger sample reduces both, but not *nonsampling* risk: the wrong test, or an error that the auditor saw and didn't recognize.

<!-- section: analytics | objectives: 1.3.3 -->
## Data analytics and continuous techniques

Software can examine every transaction instead of 40. It is suited to duplicate payments, gaps in a sequence, accounts without an employee, conflicting access rights, entries made at night and recalculated interest.

Before the first test, make sure that you hold **the right data, all of it, unaltered**:

| Check | How |
| --- | --- |
| Right source | Production, the right period and entity; read the query or extract the data yourself |
| Complete | Record count and control totals agree with the source and with an independent figure such as the ledger |
| Accurate | Trace some records to the original in both directions; check formats, dates, signs and duplicates |
| Protected | Read-only access, copy stored securely, personal data limited to what is needed |

Without these checks, a clean result may mean only that the wrong records were left out. Work on a copy, never by altering production data, and document the steps so that someone else can repeat them.

An anomaly is **a question, not a finding**. Two payments of the same amount may be two real deliveries. Investigate a list of exceptions before you quote its length in a report, and corroborate management's explanation.

| Technique | How it works | Caution |
| --- | --- | --- |
| Generalized audit software | Extracts, compares, recalculates large files | Tells you about the data, less about the program that produced them |
| Test data | You submit chosen valid and invalid cases to the program | Shows how the program behaves on the day and for the cases tested; keep it out of real records |
| Integrated test facility | A fictitious entity is processed together with real transactions | Test entries must be removed or kept out of the accounts |
| Parallel simulation | You process real data through your own program and compare results | Your program may be the one that is wrong |
| Embedded audit module | Code inside the application captures chosen transactions as they occur | Needs early design, and affects performance and change control |

**Continuous auditing** runs automated tests at short intervals and gives the audit function an early view. It suits high-volume processes with reliable data and clear rules. **Continuous monitoring** looks alike, but belongs to management, which uses it to run its own controls. If management already monitors well, audit can test that monitoring and reduce its own work. Audit shouldn't take over the monitoring: it would become part of the control.

> **Exam trap.** The auditor receives an extract from the administrator and finds no unauthorized access. The FIRST thing to question isn't the analysis but the extract. If the person under review produced it, verify that it is complete, or obtain it independently.

<!-- section: findings-reporting | objectives: 1.3.4 -->
## Findings and reports

A finding convinces when it contains five elements:

| Element | Question | Example |
| --- | --- | --- |
| Condition | What is happening? | 9 of 60 leavers in the period kept active access for more than ten days |
| Criteria | What should happen? | The access policy requires removal within one working day |
| Cause | Why? | Contractors' departures aren't sent to the team that manages accounts |
| Effect | So what? | Former contractors could read customer files; two of the accounts were used after departure |
| Recommendation | What would fix the cause? | Add contractors to the automatic departure notice, and reconcile monthly |

The recommendation must treat the **cause**. "Close the nine accounts" repairs the symptom, and next month there will be others. Recommend a result and leave the choice of the solution to management, which owns it.

**Discuss before you publish.** Talk about findings as they appear, then hold a closing meeting on the draft. The aim is to correct errors of fact, understand the context and obtain a response: action, owner, date. The aim isn't to negotiate the conclusion.

| Situation | What to do |
| --- | --- |
| Management brings new evidence | Examine it; correct or withdraw the finding if it is right |
| Management disagrees without new facts | Keep the finding, include management's response in the report |
| Management has already fixed the problem | Report the finding, note the correction, and say whether you verified it |
| Management prefers another solution | Accept it if it treats the cause and the risk |
| Management asks you to drop the finding | Refuse; escalate if the pressure continues |

**Rate by consequence and likelihood**, taking account of compensating controls and of weaknesses that combine. Put the most serious first. An executive summary for the audit committee explains the risk in business terms; the technical detail is for those who must act.

**Send it to the right level.** The report goes to those who can act and to those who oversee them. Serious matters aren't kept for the final report: when delay would increase the harm, communicate at once, in writing. If the person you would inform is involved, go to the next level. Limit distribution: a list of open vulnerabilities is useful to an attacker.

State the objective, scope, period, criteria, and any **limitation** met. If you couldn't obtain enough evidence, say that you can't conclude. Don't write that all is well, and don't write that the control failed.

> **Exam trap.** A manager corrects the weakness during fieldwork and asks for its removal from the report. The condition existed during the period, so it stays, with the correction mentioned. Removing it would hide the risk to which the organization was exposed.

<!-- section: documentation-followup | objectives: 1.3.5 -->
## The file, the review and the follow-up

Work papers prove that the audit was done and support what the report says. The [PCAOB documentation standard](https://pcaobus.org/oversight/standards/auditing-standards/details/AS1215) offers a good test: an **experienced auditor with no previous connection to the engagement** should be able to understand what was done, when, on what, with which result, who did it, and who reviewed it and when. In practice, the file holds:

- the plan, the program and their changes;
- for each test: objective, source of the population, how items were selected, which ones, result, conclusion;
- the evidence, or a precise reference to it;
- information that **contradicts** the conclusion, and how it was resolved;
- disagreements in the team, the discussions with management and the traces of review.

What isn't written down is hard to defend: an oral explanation can clarify a document, not replace it. Protect the file, since it contains sensitive data, and keep it for the period set by law and policy. After it is closed, additions carry a date, a name and a reason, and nothing is deleted.

**Review.** A more senior person checks, before the report is issued, that the work was done as planned, that the evidence supports the conclusions and that significant questions are settled. Supervision is closer when the risk is higher or the auditor less experienced.

**Follow-up.** An audit creates value when the risk is reduced, not when the report is sent. Record each agreed action with an owner and a date, and follow it according to its risk:

| Status given by management | What the auditor does |
| --- | --- |
| "Done" | Verify with evidence, in proportion to the risk: inspect, retest, reperform. A statement doesn't close a serious finding |
| Done differently | Judge whether the solution treats the cause and reduces the risk |
| Late | Ask for the reason, a new date and interim protection; report significant delays to the audit committee |
| No longer relevant | Verify that the system or process has really gone |
| "We accept the risk" | Check that the decision is documented, informed and made by someone with the authority to accept it |

The last line decides many questions. Management may accept a risk; the auditor doesn't accept it in its place, and doesn't have to agree. If you believe that the accepted risk exceeds what the organization tolerates, discuss it with senior management; if the matter isn't resolved, bring it to the audit committee. [NIST SP 800-37](https://csrc.nist.gov/pubs/sp/800/37/r2/final) follows the same division of roles: a designated official accepts the risk, assessors reassess what has been corrected, and the original results aren't rewritten.

> **Exam trap.** Six months later, a high-risk action is still open. The FIRST step isn't a new audit or a letter to the board. Ask the owner about progress and the reason for the delay, assess the risk in the meantime, then escalate if the answer isn't satisfactory.

<!-- section: key-points -->
## Key points

- Relevance, reliability, sufficiency. Direct, independent and original evidence wins; inquiry alone never supports a conclusion on a control.
- Selecting specific items isn't sampling, and its results can't be extended to the rest.
- Attribute sampling measures a rate, variables sampling an amount. Lower tolerance means a larger sample; population size hardly matters.
- To find what wasn't recorded, start from what happened, not from the records.
- Judge exceptions by cause and nature as well as number. A missing item counts as a deviation unless verified another way.
- Verify that extracted data are complete and accurate before you analyze them. An anomaly is a lead.
- Condition, criteria, cause, effect, recommendation. Treat the cause, hear management, keep the conclusion.
- A stranger with experience should be able to follow the file.
- Verify corrections before closing. Risk acceptance belongs to management at the right level, and the auditor escalates when it seems excessive.
