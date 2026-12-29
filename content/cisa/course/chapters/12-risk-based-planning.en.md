No audit function can look at everything. Planning on risk is the way to defend what you examine, what you leave out and how deeply you test. This chapter goes from the whole organization to a single control: the audit plan, the engagement, the model of audit risk, then the classification of controls and the difference between a good design and a control that really works.

<!-- section: audit-plan | objectives: 1.2.1 -->
## From the inventory to the annual plan

The starting point is a list of everything that could be audited, often called the **audit universe**: processes, applications, infrastructure, projects under way, suppliers, cloud services, sites, and tools built by users. A list taken only from the IT asset register misses what IT doesn't know about. Compare it with the budget, the contracts and the business units' own view.

Then build the plan in this order:

1. **Set aside the mandatory work.** Audits required by law, regulation, contract or the board come first. NIST's older guide to auditing systems under development, [SP 500-153](https://csrc.nist.gov/pubs/sp/500/153/final), treats them as non-discretionary: the risk ranking distributes only the resources that remain.
2. **Rank the rest by risk**, with the same criteria for every area.
3. **Compare with resources**: days, skills, calendar of the business.
4. **Have the plan approved** by the audit committee, with the areas that won't be covered.
5. **Update it** when the risks change.

Typical criteria are the importance for the mission, the sensitivity of the data, the money or people concerned, complexity, recent change, past findings and the time since the last review. SP 500-153 uses a similar set and a two-step filter: first criticality for the mission, then complexity, stability, reliability and integration into the organization for the critical systems only.

An example, with scores from 1 (low) to 5 (high) and equal weights:

| Area | Business impact | Complexity | Recent change | Past findings | Total |
| --- | --- | --- | --- | --- | --- |
| Online booking platform | 5 | 4 | 5 | 3 | 17 |
| Payroll, outsourced last year | 4 | 3 | 5 | 2 | 14 |
| Data warehouse | 3 | 4 | 2 | 3 | 12 |
| Staff canteen system | 1 | 1 | 1 | 2 | 5 |

The score prepares the decision; it doesn't make it. An area with a modest total may still deserve an audit because of a suspected fraud or a new law. Record the reason when you depart from the ranking.

| | Multi-year plan | Annual plan |
| --- | --- | --- |
| Purpose | Shows how the major risks will be covered over several years | Commits people and dates for the coming year |
| Detail | Areas and approximate frequency | Engagements, period, skills, days, a reserve for the unexpected |
| Revision | At least when the annual plan is prepared | During the year, when risks change |

Acquisitions, a major incident, a new regulation, a move to the cloud or a change of strategy are reasons to reassess the risks **before** the next yearly cycle.

> **Exam trap.** Two weeks into the year, the company buys a competitor. The best action isn't to finish the approved plan first, and it isn't to add the new entity at once. Reassess the risks, then propose a revised plan for approval.

**Too few resources.** Don't thin out every audit until none of them proves anything. Keep the highest risks, look for help (specialists, co-sourcing, automation), and tell the audit committee which risks remain uncovered. Accepting that gap is their decision.

<!-- section: engagement-planning | objectives: 1.2.2 -->
## Planning one engagement

The first step of an engagement is to **understand the business process and its risks**. Read the previous reports, policies, contracts, organization charts and incident history, and interview the process owner. Only then can you decide what to test. Drawing up a test program for a process you don't know produces a generic checklist.

| Element | Question it answers | Example: leavers' access in a hospital |
| --- | --- | --- |
| Objective | What must we be able to conclude? | Whether access is removed on time when staff leave |
| Scope | What is included and excluded, for which period? | Clinical and payroll systems, January to September; volunteers excluded |
| Criteria | Against what do we judge? | Access policy: removal within one working day |
| Risks | What could go wrong? | A former employee reads patient records |
| Resources | Who, with which skills, for how long? | Two auditors, one of them familiar with the directory, 15 days |
| Approach | Which procedures, on which data? | Compare the full list of leavers with active accounts; test a sample of requests |

Agree on the **criteria** early. If the policy sets no deadline, tell management which reference you intend to use, and note the missing rule as a possible finding. Judging people afterward against a standard that they had never seen leads to a dispute, not to a correction.

A **walkthrough** is the most useful tool at this stage. Follow one transaction from its origin to its end, with the documents and systems that staff really use, and ask at each step what happens when something is wrong. The [PCAOB standard on internal control audits](https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201) describes it as a mix of inquiry, observation, inspection and reperformance. It shows you where controls are missing, or whether their design makes sense. One transaction can't show that a control worked all year.

The results feed the **audit program**: the list of procedures, each linked to a risk and an objective, with the person in charge. An approved program isn't a cage. If fieldwork reveals a new risk, reassess, change the program and record why. A change that alters the scope or the date is agreed with audit management and explained to the auditee.

> **Exam trap.** "Determine the sample size", "prepare the test scripts" and "schedule the interviews with operators" all look like first steps. If the stem says that the auditor has just been assigned to an unfamiliar process, gaining an understanding of it comes first.

<!-- section: audit-risk | objectives: 1.2.3 -->
## Audit risk, materiality and the amount of testing

**Audit risk** is the risk of giving the wrong conclusion: saying that all is well when something important is wrong. The [PCAOB standard on audit risk](https://pcaobus.org/oversight/standards/auditing-standards/details/AS1101) breaks it down for audits of financial statements. The reasoning carries over to systems:

| Component | Meaning | Example: supplier payments | Who can influence it |
| --- | --- | --- | --- |
| Inherent risk | How exposed the subject is, before any control | High volumes, bank details changed by e-mail | The nature of the business |
| Control risk | The organization's controls won't prevent or detect the problem in time | Changes to bank details aren't verified | Management |
| Detection risk | The auditor's own procedures won't find it | Too small a sample, wrong test, tired reviewer | The auditor |

The auditor **assesses** the first two and **adjusts** the third. The higher the inherent and control risks, the lower the detection risk must be, and the more evidence you need:

| Inherent and control risk | Detection risk you can accept | Consequence for the work |
| --- | --- | --- |
| High | Low | Stronger procedures, more items, tests close to the end of the period, experienced staff |
| Low, with controls tested and found effective | Higher | Fewer tests of details, more reliance on controls and analysis |

You influence detection risk with three levers:

- **Nature**: reperform or confirm with an outside source, instead of asking.
- **Timing**: test the whole period or its end, not only a quiet month.
- **Extent**: test more items, or the whole population with software.

Two rules prevent common errors. First, **control risk can't be rated low on trust**. You need evidence that the controls are well designed and worked during the period on which you rely. If you haven't tested them, treat control risk as high. Second, more of a weak test doesn't help: a hundred interviews don't become a reperformance.

**Materiality** is the threshold above which an error or weakness would change the decision of a reasonable user of your report. In a financial audit it starts from an amount, although a small amount can matter because of its nature. In a systems audit, consider what the system supports:

| Weakness | Size | Material? |
| --- | --- | --- |
| Shared administrator account on the payment system | One account | Probably: it can affect every payment, and nobody could be held to account |
| Twelve typing errors in the names of meeting rooms | Twelve records | No |
| Minor logging, review and time-setting weaknesses on the same system | Each one small | Perhaps together: combined, they can make fraud undetectable |

Materiality and testing move in opposite directions: the smaller the error you must be able to detect, the more evidence you need. Set the threshold during planning, and review it if new facts would change what matters to the users.

> **Exam trap.** After finding that the access reviews don't work, the auditor raises control risk. The consequence is a *lower* acceptable detection risk, thus *more* testing by the auditor. An option that says "accept a higher detection risk" reverses the logic. So does one that claims the auditor will "reduce inherent risk".

<!-- section: control-types | objectives: 1.2.4 -->
## Types of controls, design and operation

Classify a control by what it does to the event:

| Type | Moment | Examples |
| --- | --- | --- |
| Preventive | Before: stops the event | Approval before release, separated duties, input validation, multifactor authentication |
| Detective | During or after: reveals it | Reconciliation, log review, intrusion alert, hash total comparison |
| Corrective | After: limits or repairs the effect | Restoring a backup, rolling back a release, patching the exploited flaw |
| Compensating | In place of the expected control, to reach a comparable result | An independent manager reviews every change made by the only administrator |

The same mechanism can change type with its use. A camera that records is detective; a visible camera may also deter. Read what the stem says that the control does.

A **compensating control** answers a specific weakness. Look for one before you conclude that a small team must hire someone to separate duties. Then test it like any other. It counts only if it is performed by someone independent of the weakness, precise enough to catch the problem that matters, timely and documented. A yearly glance at a summary doesn't compensate for an administrator who can alter payments every day.

A second classification helps you decide how to test:

- **Manual or automated.** A manual control can fail on any day, so test several occurrences. An automated one behaves the same way as long as nobody changes it: one careful test of each condition may be enough, **provided that** the general IT controls over changes and access are effective.
- **General or application.** General IT controls (change, access, operations) support every application. If anyone can modify the program, last month's successful test of its calculation says little about today.

**Design comes before operation.** Take three questions in order:

1. **Design**: if competent people applied this control as written, would it meet its objective?
2. **Implementation**: does it exist, and is it in use?
3. **Operating effectiveness**: did it work as designed throughout the period, performed by someone with the authority and competence to do so?

| What you find | Conclusion | Next step |
| --- | --- | --- |
| The person who creates suppliers also approves them | Design deficiency | Don't test 40 approvals; look for a compensating control and measure the effect |
| Independent approval is required, but 6 of 40 cases lack it | Operating deficiency | Find the cause and the effect of the exceptions |
| The policy requires a review, and nobody has ever done one | Not implemented | Report the absence; look for the reason |
| Approvals are all present, given by an assistant without authority | Operating deficiency | A signature isn't proof that the right person decided |

Severity depends on what **could** happen, not only on what did. If nothing has gone wrong yet, the weakness is still real; the absence of loss may be luck.

> **Exam trap.** The daily exception report is produced and filed on time, but nobody reads it. The report alone detects nothing: the control is the *review* and the action that follows. The GREATEST concern is the missing follow-up, not the format of the report.

<!-- section: key-points -->
## Key points

- Complete the inventory of auditable areas, reserve the mandatory work, rank the rest by risk, have the plan and its gaps approved, and revise it when risks change.
- An engagement starts with the business process and its risks. Objective, scope and criteria come next, and the tests come last.
- A walkthrough helps you judge design; it doesn't prove a year of operation.
- The auditor assesses inherent and control risk and adjusts detection risk through the nature, timing and extent of the tests.
- High control risk means low acceptable detection risk and more testing. Untested controls earn no reliance.
- Materiality covers nature as well as amount, and small weaknesses can add up.
- Preventive stops, detective reveals, corrective repairs, compensating offsets.
- Design, implementation, operation, in that order. An automated control is only as reliable as the general IT controls around it.
