A system can be delivered on time and still lose transactions, accept false data or go live without anyone who dares to say no. This chapter follows an application from its controls to the review after go-live. At each step, the auditor asks two questions: is the control well designed, and is there evidence that it worked? Building, approving and fixing belong to management and the project team.

<!-- section: application-controls | objectives: 3.2.1 -->
## Input, processing, output and interface controls

Application controls protect the individual transaction: is it complete, accurate, valid, authorized and recorded once? Choose the control from the error that must be prevented or found.

| Stage | Risk | Suitable controls |
| --- | --- | --- |
| Input | A value is impossible or badly formed | Format, range and limit checks, list of allowed values, check digit |
| Input | A value is possible but wrong | Lookup in a master file, second entry of critical fields, confirmation of the name behind an account number |
| Input | A record is lost, added or entered twice | Record count, batch total, sequence check, duplicate check |
| Input | The transaction was never authorized | Approval in the workflow, separation between entry and approval |
| Processing | Records are lost or altered between two programs | Totals compared from one run to the next, control accounts, file version checks |
| Processing | A calculation or a table is wrong | Reasonableness check, controlled changes to rates and parameters, independent recalculation |
| Output | A report is incomplete or reaches the wrong person | Reconciliation with the source, distribution list, access rights on reports |
| Interface | One system sends what the other does not receive | Counts and amounts compared on both sides, sequence numbers, rejects followed up |

NIST describes input validation as a check of syntax and of meaning: length, character set, range, acceptable values. The same guide asks that input errors be reviewed and resolved in a set time, and that any manual override be limited to named people and logged ([SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), SI-10).

Three totals are often confused:

- a **record count** shows that a document is missing or added, but not that an amount was altered;
- an **amount total** shows that a value was changed or lost;
- a **hash total** adds a field with no meaning of its own, such as account numbers. It can reveal a wrong account when the count and the amount still agree.

> **Exam trap.** A rejected transaction is not a control failure. The failure is a reject that nobody corrects. Look for the suspense file, its owner, the age of its items and the evidence that corrected items were entered again and checked again.

**Test the control, not the description.** Four techniques, from weak to strong for an automated control:

1. ask the user how it works;
2. read the settings and the specification;
3. observe a transaction being refused;
4. submit your own valid and invalid data in a controlled environment that matches production, or recalculate the result from the source data.

An automated control gives the same result each time as long as the program, its tables and its parameters do not change. One good test can therefore support a conclusion about a whole period, but only if change management and access controls over that program are effective. The PCAOB standard on internal control uses this logic when it allows a baseline test to be relied on later ([AS 2201](https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201), Appendix B). If programmers can change production without a trace, the single test proves only one moment.

> **Exam tip.** Checks in the browser help the user, but they can be bypassed. The control that counts is on the server.

<!-- section: secure-development | objectives: 3.2.2 -->
## Secure development and code management

Security added at the end is expensive and incomplete. The [Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) (SSDF 1.1) spreads it over the whole work: prepare the organization, protect the software, produce well-secured software, respond to vulnerabilities.

| Practice | What good looks like | Evidence to collect |
| --- | --- | --- |
| Code review | A qualified person other than the author reviews; findings are recorded and corrected | Review records linked to each change |
| Automated analysis | Tools run on each change, with rules about what blocks a release | Results, exceptions and who approved them |
| Third-party components | An inventory of components, known flaws followed, old versions replaced | Component list (often called a software bill of materials), update history |
| Code repository | Access by least privilege, each change tied to one person | Access list, history of commits |
| Separate environments | Development, test and production are isolated, with different accounts | Network rules, account lists |
| Release pipeline | Protected settings, few administrators, signed or hashed packages | Pipeline settings, logs, comparison of the approved and deployed packages |

A pipeline moves the control, it does not remove it. In a manual process, a second team installs the program. In an automated one, the pipeline installs it, so the key questions become: who can change the pipeline, who can approve a merge, and can the same person do both? NIST advises that people who may approve merges cannot approve their own ([SP 800-204D](https://csrc.nist.gov/pubs/sp/800/204/d/final)).

> **Exam trap.** The greatest concern is rarely "developers can read production logs". It is that a developer can write code **and** place it in production alone. In a small team, look for a compensating control first: an enforced second approval, or an independent review of all releases taken from the system log.

To check that production holds the approved code, compare the deployed version with the approved one, for example with a cryptographic hash. The date on a change form does not prove it.

<!-- section: testing | objectives: 3.2.3 -->
## Test strategy, test data and sign-off

Tests go from the small part to the whole, and from the technician to the user.

| Level | Question answered | Usually done by |
| --- | --- | --- |
| Unit | Does this module work alone? | Developer |
| Integration | Do the modules and interfaces work together? | Developers or testers |
| System | Does the whole meet its functional and technical requirements, including load and security? | Test team |
| User acceptance | Does it support the real work, and do we accept it? | Business users |
| Regression | Did the change break something that worked? | Test team, often automated |

**Acceptance belongs to the business.** If the IT team signs for the users, the auditor reports that acceptance is missing, even when every technical test is green.

What to look for in a test file:

- each requirement is linked to at least one test, and security and control requirements are included;
- expected results were written **before** execution;
- negative cases exist: what the system must refuse;
- each defect has a severity, an owner, a correction and a new test;
- open defects at go-live are known and accepted by the business owner, with a workaround.

Time pressure is the classic warning. When earlier phases are late and the date does not move, testing is cut. The auditor then checks that at least the most critical functions were tested, and that the decision-maker knew what was not.

**Test data.** Realistic data make better tests, but copies of live data bring real people into a less protected place. NIST asks that live data in preproduction be approved, documented and controlled, and that the environment be protected at the level of the data it holds (SP 800-53, SA-3). Invented or masked data are preferable. Masking must keep the formats, the links between tables and the unusual cases, otherwise the tests lose their value.

> **Exam trap.** A regression test is not a repeat of the failed test. The new test of the failed case shows that the defect is gone. The regression test shows that the rest still works.

<!-- section: conversion-cutover | objectives: 3.2.4 -->
## Data conversion and cutover

Conversion is often the most dangerous moment: errors made here become the opening balances of the new system. A sound conversion follows this order:

1. clean the source data and agree on the mapping of fields with the data owners;
2. rehearse with a full copy and measure the duration;
3. freeze or record changes during the real run;
4. reconcile old and new: number of records, amounts and other control totals, then a detailed comparison of a sample;
5. have the data owner sign, and keep the old data readable for the required period.

> **Exam trap.** Equal record counts do not prove a correct conversion. Two customers may have exchanged balances. The strongest evidence combines counts, totals **and** field-by-field comparison with the source.

| Cutover | How | Strength | Weakness |
| --- | --- | --- | --- |
| Parallel | Both systems run and results are compared | Best assurance on results; easy way back | Double work and cost; needs comparable outputs |
| Phased | Modules or functions move one after the other | Limits the effect of a failure | Temporary interfaces between old and new |
| Pilot | One site or group starts first | Real use on a small scale | The pilot may not represent the others |
| Direct | The old system stops, the new one starts | Fast and cheap | Highest risk if the way back is weak |

Direct changeover is not wrong in itself. It may be the only choice when the two systems cannot run together. It then requires stronger rehearsals and a tested return plan.

The go-live decision is taken by the business sponsor or steering committee on known facts: test results, open defects, reconciled data, trained users, support team, recovery arrangements. A **rollback plan** states the criteria, the person who decides, the last moment when return is possible and what happens to transactions entered since the start. A plan that was never rehearsed is only an intention.

<!-- section: post-implementation | objectives: 3.2.5 -->
## Review after go-live

Two reviews are easily mixed up:

| | Project closure review | Post-implementation review |
| --- | --- | --- |
| When | At the end of the project | After enough operation to measure results, often several months |
| Question | Was the project well run? | Does the system give what the business case promised, and do its controls work? |
| Material | Schedule, budget, lessons | Benefits, real running costs, user satisfaction, incidents, change requests, control tests |

The review compares results with the **approved business case**, including its later approved versions. Without measurable targets and a starting value, benefits cannot be shown. That finding is worth reporting, because it will be repeated on the next project.

In production, check the controls that existed only on paper before: real access rights, removal of project and supplier accounts, input checks still active, reconciliations performed, logs reviewed, backups restored in a test.

Management performs its own review. An independent auditor may review it or conduct a separate one. An auditor who designed controls for the project should not be the one who evaluates them.

> **Exam trap.** If promised benefits are missing, the auditor does not recommend abandoning the system at once. First establish the gap and its cause, then report to the sponsor, who decides on corrective action.

<!-- section: key-points -->
## Key points

- Choose the application control from the error: counts for missing records, totals for altered amounts, hash totals for wrong identifiers.
- Rejects need an owner, a deadline and a second validation.
- A single test of an automated control is enough only if changes and access are controlled.
- Nobody writes, approves and deploys the same change alone; the pipeline itself needs protection.
- Users accept the system; open defects are accepted knowingly by the business.
- Live data in test need approval and protection equal to production.
- Reconcile a conversion with counts, totals and detailed comparison. Parallel running gives the best assurance; direct changeover needs the best way back.
- The post-implementation review measures against the business case and tests controls in real use.
