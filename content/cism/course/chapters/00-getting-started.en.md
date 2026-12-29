The Certified Information Security Manager (CISM) exam checks how you decide, not what you can configure. Its questions put you in the position of the person who advises leadership, runs the security program and answers for its results. Several options are usually reasonable; you must find the one that a good security manager would choose with the facts given. This chapter explains the format, a method for reading questions, the pairs of ideas that cost the most points and a study plan. Certidrill is an independent site: the questions, the objectives and the practice threshold are its own.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 4 hours (240 minutes) |
| Questions | 150 |
| Question type | Multiple choice: four options, one correct answer |
| Score | Scaled from 200 to 800; 450 is needed to pass |
| Outline | The one in force since 3 November 2026 |
| Language on Certidrill | English |

A scaled score is not a percentage: 450 out of 800 does not mean 56 % of correct answers, and nobody outside the exam program can convert one into the other. Certidrill therefore uses its own practice threshold, 70 % of correct answers. Treat it as a training target, not as the pass mark. For registration, price, languages, experience requirements and renewal rules, rely only on the official site, because these can change without notice.

The four domains don't weigh the same:

| Domain | Weight | About how many questions of 150 | Course chapters |
| --- | --- | --- | --- |
| Information security governance | 18 % | 27 | 11 to 13 |
| Information security risk management | 20 % | 30 | 21 to 23 |
| Information security program | 33 % | 49 or 50 | 31 to 35 |
| Incident management | 29 % | 43 or 44 | 41 to 44 |

The program and incident domains make up more than 60 % of the exam, so a candidate who comes from policy or audit work can't afford to skip them. The governance domain is the smallest, but its logic (who decides, who advises, who accepts) settles many questions of the other three.

> **Exam tip.** You have 240 minutes for 150 questions, or 96 seconds each. A useful rhythm is 50 questions per 75 minutes, which leaves 15 minutes to return to the ones you marked. Answer every question before you move on, even if you mark it: a blank can't earn credit.

<!-- section: point-of-view -->
## Think like the manager, not the engineer

Most wrong answers come from choosing what a good technician, or a good auditor, would do. Before you compare the options, put yourself in the right seat:

- **You advise; the business decides about its risk.** You identify, analyze and recommend. The owner of the process or asset accepts the remaining risk, within limits set by leadership.
- **You start from the business.** A control is good when it lets the organization reach a goal with an acceptable level of risk, not when it is the strongest available.
- **You understand before you act.** When the stem gives you a new fact (a new law, an audit finding, an acquisition), the first step is usually to assess what it means here.
- **You act through others.** Assigning an owner, obtaining a decision or amending a process often beats doing the work yourself.
- **You leave evidence.** Decisions, exceptions and accepted risks are recorded, with a name and a review date.

These are habits, not laws. When people are in danger or an attack is spreading, waiting for a full analysis is the wrong answer. The facts in the stem always win over a rule of thumb.

<!-- section: reading-questions -->
## Reading a question

Read the last sentence first. It contains the qualifier, and the qualifier changes the answer.

| Qualifier | What it asks | How to choose |
| --- | --- | --- |
| FIRST | Order | Several options will be done in the end. Pick the one that the others depend on |
| BEST | Fit | Pick the option that solves the stated problem most completely, at the right level of authority |
| MOST important | Priority | Imagine that you may keep only one. Which absence makes the others useless? |
| PRIMARY reason | Purpose | Separate the main goal from the welcome side effects |
| GREATEST concern | Consequence | Compare business impact, not technical severity |
| MOST effective / MOST likely | Evidence | Look for the option that acts on the cause given in the stem |

Then read the stem with four questions in mind:

1. **Who am I?** Usually the information security manager; sometimes the stem gives someone else the decision.
2. **Where are we in the process?** Before or after the assessment, the approval, the declaration of the incident?
3. **What is the decisive fact?** Good stems contain one: "the business owner has already approved", "no assessment has been made", "the contract is not signed yet".
4. **Who has the authority?** An option that gives the security manager someone else's decision is rarely right.

Finally, argue for your second choice. If you can't say why it loses, you haven't found the decisive fact yet.

A short example. *A sales director wants to start using an online service next week. It will hold customer data and has not been reviewed. What should the information security manager do FIRST?* Blocking the service, approving it with conditions and writing a new policy are all things a manager might do later. None of them can be justified before someone knows which data is involved, what the supplier does with it and what the business would lose or gain. Assessing the risk comes first, because every other option depends on its result.

> **Exam trap.** "Report to senior management" is a tempting answer because it sounds responsible. It wins when the decision exceeds your authority or an agreed threshold is crossed. It loses when you have nothing to report yet: leaders need the impact, the options and a recommendation, not an unanalyzed alarm.

<!-- section: confusing-pairs -->
## Ideas that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Governance | Management | Governance sets direction and checks results; management plans and carries out the work |
| Accountable | Responsible | The accountable person answers for the result and stays accountable after delegating; the responsible person does the work |
| Risk appetite | Risk tolerance | Appetite is the broad amount and type of risk that leadership is willing to take; tolerance is the narrower, measurable limit applied to an objective or a service |
| Risk owner | Security manager | The owner decides on the treatment and accepts the residual risk; the manager analyzes, advises and monitors |
| Inherent risk | Residual risk | Before controls are considered; what remains after the response |
| Policy | Standard, procedure | Policy states intent and rules; a standard sets a compulsory uniform requirement; a procedure gives the steps |
| Key performance indicator | Key risk indicator | Progress toward an intended result; warning that exposure is approaching a limit |
| Implementation measure | Effectiveness measure | "95 % of staff were trained" says that the control exists; "staff now report 60 % of the simulated phishing messages, up from 20 %" suggests that it works |
| Transferring a risk | Reducing its likelihood | Insurance or a contract moves part of the financial loss; the event stays as likely, and the damage to trust stays with you |
| Outsourcing a task | Outsourcing accountability | The first is possible, the second is not |
| Event or alert | Declared incident | An alert must be checked against agreed criteria before an incident is declared |
| RTO | RPO | Recovery time objective: how quickly service must return. Recovery point objective: how much recent data may be lost |
| RTO | MTD | The recovery time must fit inside the maximum tolerable downtime, with room for the work that follows the restart |
| Business continuity | Disaster recovery | Keeping the business processes going; restoring the systems and sites that support them |

<!-- section: current-names -->
## Public references used in this course

This course doesn't rely on exam manuals. It explains each subject from public guidance that you can open and read free of charge. Older study material may cite versions that have been replaced:

| Subject | Current reference in December 2026 | What changed |
| --- | --- | --- |
| Framework for cybersecurity outcomes | [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) | Six Functions; Govern was added to Identify, Protect, Detect, Respond and Recover |
| Incident response | NIST SP 800-61 Rev. 3 (April 2025) | Built around the Framework's Functions; Rev. 2 and its four-phase life cycle are withdrawn |
| Security measurement | NIST SP 800-55 (December 2024) | Now two volumes: choosing measures, then running the measurement program |
| Security and enterprise risk | NIST IR 8286 Rev. 1 (December 2025) | Updated for the Framework 2.0 |
| Boards and security | [NCSC Cyber Security Toolkit for Boards](https://www.ncsc.gov.uk/collection/board-toolkit) | Organized around five principles of governance |

You don't need to memorize publication numbers. You need the reasoning: these documents are useful because they show what a public authority considers sound practice, and why.

<!-- section: study-plan -->
## A study plan that works

1. **Read chapters 11 to 13 first**, even if governance is your strongest subject. The rest of the course assumes that you know who decides what.
2. **Continue with risk (21 to 23)**, then the program (31 to 35), then incidents (41 to 44). Give the last two about 60 % of your time, as the exam does.
3. **After each chapter, write three decisions** that you, or someone in your organization, made on the subject. Who had the authority? What was recorded? What would you change?
4. **Practice in short sets of 20 questions by domain.** For each one, including those you got right, state in a sentence why the second-best option loses. This is the best use of your time on this kind of exam.
5. **Keep a list of errors by cause**, not by subject: "chose the action before the assessment", "took the owner's decision", "missed the qualifier". Two or three causes usually explain most of the misses.
6. **Take full mock exams of 150 questions in one sitting** in the last weeks. Four hours of concentration is a skill of its own.
7. **Book when three mock exams in a row reach 76 % or more** on questions you hadn't seen before, with no domain clearly behind the others.
