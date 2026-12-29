An audit conclusion is worth something only if the auditor had the authority to look, the independence to say what was found and the skills to understand it. This chapter covers these three conditions, then the choice of the right type of engagement. Exam questions on the subject rarely ask for a definition. They describe a pressure, a conflict or a gap, and ask what the auditor should do about it.

<!-- section: mandate | objectives: 1.1.1 -->
## Where the authority to audit comes from

An internal audit function has no natural right to open files or question a director. That right is granted in writing, usually in an **audit charter** approved by the highest level of oversight: the board or its audit committee. A useful charter answers these questions:

| Element | What it settles | What goes wrong without it |
| --- | --- | --- |
| Purpose and responsibility | Why the function exists, what it may give an opinion on | Audit is used as a spare project team |
| Authority | Unrestricted access to people, records, systems and premises needed for the work | Each engagement starts with a negotiation |
| Reporting lines | To whom the head of audit reports for the work, and for daily administration | Findings stop at the manager they concern |
| Scope | Which entities, systems and suppliers are covered | "Our department isn't concerned" |
| Independence | No operational duties, protection of the head of audit | Auditors run the controls they later test |

A charter is short, general and durable. It doesn't contain the annual plan, the testing steps or the budget of an engagement, which change too often. It is reviewed periodically and approved again when the organization changes.

An external auditor has no charter in the client's organization. The equivalent is a contract or an **engagement letter**, which sets the objective, scope, responsibilities, access, deliverables and dates of one mission.

**Two reporting lines.** The head of internal audit normally answers to the audit committee for the substance: approval of the charter and the plan, results, resources, appointment and removal. An executive may handle administration, such as leave and expenses. When the external auditors evaluate an internal audit function, the [PCAOB standard on the subject](https://pcaobus.org/oversight/standards/auditing-standards/details/as-2605-consideration-of-the-internal-audit-function_1528) tells them to look at similar signs of objectivity: the rank of the person to whom internal audit reports, direct and regular access to the board or audit committee, and the board's oversight of decisions about the head of audit's employment.

| Situation | Judgment |
| --- | --- |
| The head of IT audit reports only to the chief information officer | Serious weakness: the person audited controls the auditor's pay, plan and reports |
| Audit reports to the audit committee, and to the chief executive for administration | Sound |
| The chief financial officer approves the audit plan and removes a finance review | Scope is limited by an audited party: raise it with the audit committee |
| The charter was signed by the IT director ten years ago | Weak authority: have it updated and approved at the top |

**When access is refused.** Ask why, explain the need, and refer to the charter. If the refusal remains, escalate through audit management to the audit committee. A restriction that can't be removed is a **scope limitation**: evaluate its effect, tell the people who rely on the report, and don't give a conclusion that the evidence can't support.

> **Exam trap.** An administrator refuses to provide logs. "Obtain the logs through a colleague" bypasses the problem, and "report that the control failed" claims something that you haven't tested. First establish the reason and use the mandate; then escalate; then disclose the limitation.

<!-- section: independence | objectives: 1.1.2 -->
## Independence, objectivity and their threats

**Independence** is about position: no interest, reporting line or past role that could bend the work. **Objectivity** is about attitude: judging on evidence, including evidence that contradicts what you expected. You need both, and you need to be *seen* to have them. A review by the brother of the system owner may be perfectly fair; nobody has to believe it.

[NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), in its control on assessments, gives a practical test. An impartial assessor doesn't share or oppose the interests of the organization assessed, doesn't assess their own work, doesn't act as its manager or employee, and doesn't become its advocate.

| Threat | Example | Usual safeguard |
| --- | --- | --- |
| Reviewing your own work | The auditor designed the access model of the application two years ago | Assign another auditor; disclose the past role |
| Acting as management | The auditor approves production changes during a staff shortage | Stop the duty; keep the person away from audits of that process |
| Personal or financial interest | The auditor's partner runs the department, or the auditor owns shares in the supplier | Withdraw from the engagement |
| Familiarity | The same auditor has reviewed the same friendly team for eight years | Rotation, independent review of the work |
| Pressure | A director hints that the bonus depends on a "constructive" report | Tell audit management; escalate to the audit committee |
| Advocacy | The auditor promoted the product in the selection meeting | Another auditor for the later review |

The order of reflexes is the same each time:

1. **Recognize** the threat, including one that only looks like a conflict.
2. **Tell** audit management *before* the work starts, or as soon as it appears.
3. **Remove** it by assigning someone else. This is the best answer when another competent person is available.
4. **Reduce** it if it can't be removed: limit the person's part, add an independent review.
5. **Disclose** what remains to the readers of the report.
6. **Decline** the engagement if no safeguard is enough.

How long must a former administrator wait before auditing the old system? There is no universal period. The function should have its own rule, and a move that is only a few months old is clearly a problem.

**Projects.** Auditors are often invited to a system project, and early advice on controls is cheap and useful. The line runs between advising and deciding. Pointing out that an approval step is missing, or commenting in writing on the control requirements, leaves the decision with the project. Choosing the design, configuring it, voting on the go-live or signing the acceptance makes the auditor part of the project. An auditor who crossed that line shouldn't lead the later audit.

**Small organizations.** When everyone who understands the system works on it, SP 800-53 accepts another route: independent experts review and analyze the results carefully, to confirm that they are complete and accurate. That is a safeguard, not full independence, so say so.

> **Exam trap.** "The auditor has excellent knowledge of the system because they implemented it" is offered as an advantage. It is the problem. Skill doesn't cure a lack of independence; another auditor can interview the former implementer.

<!-- section: competence-reliance | objectives: 1.1.3 -->
## Skills, specialists and the work of others

The team as a whole must have the knowledge that the engagement needs; no single member has to know everything. Compare the skills required with the skills available during planning, not when fieldwork stalls. For a gap you can:

| Option | Fits when |
| --- | --- |
| Train a team member | The subject will come back and the date allows it |
| Borrow someone from another audit team or department | The person has the skill and no link with the area audited |
| Engage an outside specialist | The skill is rare or needed once, such as reviewing a cryptographic design |
| Postpone or narrow the engagement | No competent resource exists; those who approved the plan are told |

Going ahead without the skill is the wrong option, and so is hiding the gap in the final report.

**Using a specialist.** The conclusion stays yours. The [PCAOB standard on specialists engaged by the auditor](https://pcaobus.org/oversight/standards/auditing-standards/details/AS1210) follows a sequence that suits any audit:

1. **Assess the person**: qualifications, experience in this exact field, reputation.
2. **Assess objectivity**: links with the audited organization. A consultant who installed the firewall isn't the right person to test it.
3. **Agree on the work in writing**: objectives, nature of the tests, responsibility for checking data and assumptions, content of the report.
4. **Evaluate the result**: methods, data, assumptions, and consistency with your other evidence. If something doesn't fit, do more work.

You need enough knowledge to set the objective and to judge whether the answer meets it. "The expert signed it" isn't an evaluation.

**Using the work of other auditors or assessors.** An existing report can save weeks, or give false comfort. Check:

| Question | More reliance | Less reliance |
| --- | --- | --- |
| Were they competent and independent? | External assessors with relevant skills | A self-assessment by the system owner |
| Did they look at the same thing? | Same system, same control objectives | Another site, or only the design |
| Is it recent? | Period close to yours, no major change | Eighteen months old, system migrated since |
| How risky is the area? | Low risk, factual tests | High risk, much judgment |
| Can you see how it was done? | Work papers available, a few tests repeated with the same result | Conclusion only |

[NIST SP 800-53A](https://csrc.nist.gov/pubs/sp/800/53/a/r5/final) makes the same points about reusing results: changes since the assessment, the time that has passed and the degree of independence decide whether they still hold. Results of a self-assessment can't be reused where the present work requires an independent one.

> **Exam trap.** Reliance on others reduces your work; it never transfers your responsibility. The greater the risk, the more you test yourself, however good the other report looks.

<!-- section: engagement-types | objectives: 1.1.4 -->
## Choosing the right engagement

| Need expressed | Engagement | What it delivers |
| --- | --- | --- |
| "Do we meet the law, the contract, the policy?" | Compliance audit | Conclusion against defined requirements |
| "Is this process or service effective and efficient?" | Operational audit | Opinion on results and use of resources, with improvements |
| "Can we trust the whole process, IT included?" | Integrated audit | One view of business controls and the IT controls that support them |
| "Did someone commit fraud, and can we prove it?" | Forensic audit or investigation | Facts and evidence that can stand in disciplinary or legal proceedings |
| "Help us think about controls before we build" | Advisory work | Advice; no independent assurance |
| "Do our teams know their own risks?" | Control self-assessment | Evaluation by the business itself, with awareness as a benefit |
| "Can customers rely on our service?" | Independent assurance report on a service provider | A report for users of the service (see chapter 23) |

Three distinctions decide most questions:

**Assurance or advice.** In an audit, the auditor chooses the tests needed for a conclusion that third parties can rely on. In advisory work, the client agrees on the scope and uses the advice. Put the nature of the work in writing at the start. If serious control weaknesses appear during an advisory mission, you still report them to the right level. And consider the consequence: the adviser of today may be unable to audit the result tomorrow.

**Self-assessment or audit.** In a control self-assessment, process staff evaluate their own controls in a workshop or with a questionnaire; the auditor may facilitate and challenge. The main benefit is ownership: people who find their own weaknesses correct them sooner. The limit is independence. Audit can use the results to direct its plan and should test a part of them, but they don't replace an audit.

**Audit or forensic work.** An ordinary audit considers the risk of fraud, but isn't designed to prove who did what. When you find signs of fraud, don't confront the suspect, and don't explore the original device out of curiosity. Tell audit management and the people whom the organization has designated, with legal counsel, and protect the evidence. [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final) describes what later proceedings may require: a chain of custody that records who held the evidence and what they did with it, analysis on a copy, and a check that the copy is identical to the original. Chapter 55 covers the technique.

> **Exam trap.** A manager asks for "a quick audit" to help design a new process. The need is advice. Calling it an audit would promise an assurance that the work can't give, and would create a conflict for the later review.

<!-- section: key-points -->
## Key points

- Authority comes from a charter approved at the top, not from the department being audited. An external auditor relies on an engagement letter.
- The head of audit needs direct access to the audit committee; a sole reporting line to the head of IT is a serious weakness.
- Refused access: understand, use the mandate, escalate, then disclose the limitation.
- Don't audit what you designed, ran or approved. Report a threat to independence before the work starts, and prefer another auditor to a disclosure when one is available.
- Advise projects without deciding for them.
- Fill skill gaps during planning. Assess a specialist's competence and objectivity, agree on the work, evaluate the result, and keep the responsibility.
- Reuse others' work according to independence, scope, age and risk.
- Self-assessment builds ownership; it doesn't give independent assurance. Signs of fraud call for discreet escalation and protected evidence.
