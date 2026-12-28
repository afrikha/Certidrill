The Certified Information Systems Auditor (CISA) exam checks how you reason as an auditor: what you examine, which evidence convinces you, what worries you most, and whom you tell. It doesn't ask you to configure anything. Several options are often sensible; you must find the one that a careful auditor would choose with the facts given. This chapter explains the format, a method for reading questions, the pairs of ideas that cost the most points and a study plan. Certidrill is an independent site: its questions, its objectives and its practice threshold are its own.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 4 hours (240 minutes) |
| Questions | 150 |
| Question type | Multiple choice: four options, one correct answer |
| Score | Scaled from 200 to 800; 450 is needed to pass |
| Outline | The one in force since August 2024 |
| Language on Certidrill | English |

A scaled score is not a percentage: 450 out of 800 does not mean 56 % of correct answers, and there is no public way to convert one into the other. Certidrill therefore uses its own practice threshold, 70 % of correct answers. Treat it as a training target, not as the pass mark. For registration, price, languages, experience requirements and renewal rules, rely only on the official site, because these can change.

The five domains don't weigh the same:

| Domain (our titles) | Weight | About how many questions of 150 | Course chapters |
| --- | --- | --- | --- |
| Auditing information systems | 18 % | 27 | 11 to 13 |
| Governing and managing IT | 18 % | 27 | 21 to 23 |
| Acquiring, building and implementing systems | 12 % | 18 | 31 and 32 |
| Running IT and staying resilient | 26 % | 39 | 41 to 44 |
| Protecting information assets | 26 % | 39 | 51 to 55 |

The last two domains make up more than half of the exam. A financial auditor who moves to IT can't skip them, and an engineer can't rely on them alone: the audit logic of the first domain decides many questions of the other four.

> **Exam tip.** You have 240 minutes for 150 questions, or 96 seconds each. A useful rhythm is 50 questions per 75 minutes, which leaves 15 minutes for the ones you marked. Choose an answer to every question before you move on, even when you mark it: a blank can't earn credit.

<!-- section: point-of-view -->
## Think like the auditor

Many wrong answers describe what a good administrator, project manager or security manager would do. Before you compare the options, sit in the auditor's chair:

- **You examine, conclude, report and follow up.** Management decides, fixes and accepts risk. An option in which the auditor changes a setting, approves a change or runs a control is usually a distractor.
- **You verify before you report.** A rumor, a single exception or a surprising report is a lead. Confirm the facts, then look for the cause and the extent.
- **You start from risk.** The amount of work follows what could go wrong and how much it would matter, not what is easy to test.
- **You look at design before operation.** A control that couldn't work even if everybody followed it isn't worth testing for a whole year.
- **You prefer evidence to statements.** What you did or saw yourself outweighs what you were told.
- **You stay independent.** You may advise; you don't audit your own work.

These are habits, not laws. If the stem says that an attack is under way or that evidence is being destroyed, waiting for the final report is the wrong answer. The facts in the stem win over any rule of thumb.

<!-- section: reading-questions -->
## Reading a question

Read the last sentence first. It contains the qualifier, and the qualifier changes the answer.

| Qualifier | What it asks | How to choose |
| --- | --- | --- |
| FIRST | Order | Several options will be done in the end. Pick the one that the others depend on |
| NEXT | Order, from a given point | Find what the stem says is already done, then take the following step |
| BEST evidence | Reliability and relevance | Prefer direct, independent and complete evidence that answers the exact question |
| GREATEST concern | Consequence | Compare the effect on the business or on the conclusion, not the number of errors |
| MOST important | Priority | Imagine that you may keep only one. Which absence makes the others useless? |
| PRIMARY purpose | Aim | Separate the main goal from the welcome side effects |
| BEST recommendation | Fit | Treat the cause stated in the stem, in proportion to the risk |

Then read the stem with four questions in mind:

1. **What is my role here?** External auditor, internal auditor, adviser on a project? The limits differ.
2. **Where am I in the audit?** Planning, fieldwork, reporting or follow-up?
3. **What is a fact, and what is only a claim?** "The administrator says that the reviews are done" isn't evidence that they are.
4. **Which single fact decides?** Good stems contain one: "the reviewer also creates the accounts", "the restore has never been tested", "the log was exported by the person under review".

Finally, argue for your second choice. If you can't say why it loses, you haven't found the deciding fact yet.

A short example. *During a review of leavers, an auditor finds that three of 40 sampled accounts were still active two weeks after departure. What should the auditor do FIRST?* The options may include reporting a major finding, recommending an automated link with the personnel system, disabling the accounts and finding out why the three accounts stayed open. The auditor doesn't disable accounts. The report and the recommendation both depend on something unknown: is it one manager who forgot a form, or a process that nobody runs? Finding the cause and checking whether the accounts were used come first.

> **Exam trap.** "Report it to senior management immediately" sounds responsible. It wins when the matter is confirmed and serious, when delay increases the harm, or when the people you would normally talk to are involved. It loses when nobody has yet checked that the finding is true.

<!-- section: confusing-pairs -->
## Ideas that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Independence | Objectivity | Freedom from interests and reporting lines that could bias the work; the impartial state of mind of the person |
| Control design | Operating effectiveness | Could the control meet its objective if applied? Was it applied, by the right person, throughout the period? |
| Inherent risk | Residual risk | Before controls are considered; what remains after the response |
| Control risk | Detection risk | The organization's controls miss the problem; the auditor's procedures miss it |
| Test of controls | Test of details | Did the control work? Are the individual transactions or records right? |
| Compensating control | Corrective control | Offsets a missing or weak control; repairs the effect of an event |
| Continuous auditing | Continuous monitoring | Done by the audit function to form its own view; done by management to run its controls |
| Audit | Control self-assessment | Independent conclusion; the business evaluates its own controls |
| Data owner | Data custodian | Classifies data and approves access; stores and protects them as instructed |
| Incident handling | Problem management | Restores the service; removes the cause |
| RTO | RPO | Recovery time objective: how quickly service must return. Recovery point objective: how much recent data may be lost |
| RTO | Maximum tolerable downtime | The recovery time must fit inside the maximum downtime, with room for the work that follows the restart |
| Hashing | Encryption | Shows that data changed and can't be reversed; hides data and is reversed with a key |
| Vulnerability scan | Penetration test | Lists probable weaknesses; tries to exploit them within agreed rules |
| Outsourcing a task | Outsourcing accountability | The first is possible, the second is not |

<!-- section: current-names -->
## Public references used in this course

This course doesn't rely on exam manuals. It explains each subject from public guidance that you can open and read free of charge. Older study material may cite versions that have been replaced:

| Subject | Current reference in December 2026 | Watch out for |
| --- | --- | --- |
| Assessing controls | [NIST SP 800-53A Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/a/r5/final) | Three methods: examine, interview, test |
| Evidence, audit risk, sampling, documentation | [PCAOB auditing standards](https://pcaobus.org/oversight/standards/auditing-standards) | Written for audits of financial statements in the United States: we use their principles, not their accounting rules |
| Incident response | NIST SP 800-61 Rev. 3 | Rev. 2 was withdrawn in April 2025 |
| Media sanitization | NIST SP 800-88 Rev. 2 | Older books cite Rev. 1 |
| Digital identity and passwords | NIST SP 800-63-4 | No password change at arbitrary intervals |
| Cybersecurity outcomes | NIST Cybersecurity Framework 2.0 | Govern was added to the five earlier Functions |
| Web application risks | OWASP Top 10:2025 | The list and its order differ from the 2021 edition |

You don't need to memorize publication numbers. You need the reasoning: these documents show what a public authority considers sound practice, and why.

<!-- section: study-plan -->
## A study plan that works

1. **Read chapters 11 to 13 first**, even if you already work in audit. Every later chapter assumes that you can rank evidence and tell design from operation.
2. **Continue in order: governance (21 to 23), then development (31 and 32).** Give the most time to operations (41 to 44) and protection (51 to 55), which bring 78 of the 150 questions.
3. **Fill your own gap.** Auditors usually need more time on networks, cryptography and recovery. Engineers usually need more time on sampling, reporting and governance.
4. **After each chapter, invent one finding** on a system you know: condition, criteria, cause, effect, recommendation. If one of the five is missing, reread the section.
5. **Practice in sets of 20 questions by domain.** For each one, including those you got right, state in a sentence why the second-best option loses.
6. **Keep a list of errors by cause**, not by subject: "acted as the administrator", "reported before confirming", "missed the qualifier". Two or three causes usually explain most of the misses.
7. **Take full mock exams of 150 questions in one sitting** in the last weeks. Four hours of concentration is a skill of its own.
8. **Book when three mock exams in a row reach 76 % or more** on questions you hadn't seen before, with no domain clearly behind the others.
