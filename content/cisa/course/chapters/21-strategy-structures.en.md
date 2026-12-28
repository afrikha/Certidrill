An IT department can be busy, competent and on budget, and still work on the wrong things. That is why the governance part of an audit starts above the technology: what does the organization want, who decides, which rules apply, and does the way IT is organized make errors and fraud harder? In this chapter you are the auditor who asks these questions. You compare what is written with what is decided and done, and you report the gap to people who can close it.

<!-- section: strategy-alignment | objectives: 2.1.1 -->
## Does the IT strategy follow the business

An IT strategy is sound when each major initiative can be traced to a business objective, and when it changes as those objectives change. The auditor doesn't judge whether the business strategy is a good one. The question is whether IT serves it, and whether somebody checks.

Three levels of planning have to fit together:

| Level | Typical content | What the auditor compares it with |
| --- | --- | --- |
| IT strategy, several years | Direction, major capabilities, sourcing, target architecture | The business strategy approved by the board |
| IT plan, usually one year | Projects, budget, people, dates | The IT strategy and the budget that was really granted |
| Operational plans | Work of each team, maintenance, capacity | The IT plan and the service commitments |

Good evidence that the link is real:

- Business executives took part in writing the IT strategy, and an appropriate body approved it.
- Each large project names the objective it supports and the executive who wants the result.
- Results are reported in business terms, such as "orders shipped the same day", and not only in technical terms.
- The strategy is reviewed on a set cycle and also when something important happens: an acquisition, a new market, a new law, a major incident. The Govern Function of the [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) applies the same logic to cybersecurity: know the mission first, then review results and adjust.

Weak evidence: a document that nobody outside IT has seen, or the head of IT saying "we are aligned".

Suppose that a distributor decided eight months ago to close its shops and sell online only. The IT plan still gives a third of its budget to new cash registers. The registers may be delivered on time and within cost. The finding remains serious, because money goes to an activity that is about to disappear. The likely cause is the absence of a process that revises the plan when the strategy changes, and the recommendation should address this cause, not only the registers.

> **Exam trap.** When a stem asks what to examine FIRST in a review of IT strategy, the answer is normally the business strategy and objectives. The IT budget, the project list and the technical standards can only be judged once you know what they are supposed to support.

<!-- section: who-decides | objectives: 2.1.2 -->
## Who decides, who runs, who checks

Governing consists of giving direction, assigning authority and verifying results. Managing consists of organizing the work within that direction. The [NCSC guidance on board discussions](https://www.ncsc.gov.uk/guidance/board-level-cyber-discussions-communicating-clearly) makes the same division: executives take most decisions, and the board oversees them.

| Body or role | Decides or answers for | Warning sign for the auditor |
| --- | --- | --- |
| Board of directors | Long-term direction, risk appetite, oversight of management | IT risk never appears in the minutes |
| Executive management | Turning the direction into objectives, resources and priorities | Priorities are left to IT because "it is technical" |
| IT steering committee | Priority and sequence of projects across departments, resources, follow-up of major initiatives | Only IT staff attend, or decisions aren't recorded |
| Head of IT and IT managers | IT plan, services, staff, operation of IT controls | They accept business risks in the place of the business |
| Process owner (business) | Rules, controls and results of a process; needs of its users | Nobody can name this person |
| Data owner (business) | Classification of the data and who may use them | The database administrator approves access |
| Internal audit | Independent opinion on all of the above | It runs a control, or approves a project |

**The steering committee** is a favorite exam subject. An old but still published NIST guide to auditing system development, [SP 500-153](https://csrc.nist.gov/pubs/sp/500/153/final), describes a useful committee: senior managers, all major user groups represented, regular meetings, authority over the order of projects, a named sponsor for each one, and action when a project drifts. It isn't a technical design meeting and doesn't replace the board. The guide gives audit a seat; an auditor who attends should not vote, since audit will later examine those decisions.

To test the committee, read a year of minutes. Who came? Which decisions were taken? Was a late project corrected, postponed or stopped? A charter shows how the committee is designed; the minutes and what followed them show how it operates.

Accountability has a simple rule: a task can be delegated, but the person who delegates still answers for the result. One name per process, system and data set is better than a shared list, because a responsibility held by everybody is usually exercised by nobody.

> **Exam trap.** "Set priorities between the projects of several departments" points to the steering committee. "Approve the risk appetite" points to the board. "Approve a user's access to payroll data" points to the data owner. In none of these cases is the answer the head of IT.

<!-- section: policy-set | objectives: 2.1.3 -->
## Policies, standards, procedures and guidelines

[NIST SP 800-12 Rev. 1](https://csrc.nist.gov/pubs/sp/800/12/r1/final) separates broad policy from the documents that make it usable:

| Document | Answers | Mandatory | Example |
| --- | --- | --- | --- |
| Policy | What do we want, and who is responsible? | Yes | Access to customer data is limited to staff who need it |
| Standard | Which uniform requirement applies? | Normally yes | Remote access uses multi-factor authentication |
| Procedure | Which steps, by whom? | Yes, for the people concerned | How to create, change and close an account |
| Guideline | What is advisable when situations vary? | No, it advises | Tips for organizing shared folders |

Check five points, in this order:

1. **Approval.** The policy is signed by a level of management with authority over everyone it covers. An IT manager can't impose a rule on the sales department.
2. **Coverage and consistency.** The set follows the laws, the contracts and the risks of the organization, and documents don't contradict one another.
3. **Communication.** The people concerned received it in a form they understand, and have acknowledged it where this is required.
4. **Exceptions.** Each exception has a reason, a risk assessment, an approver with authority, compensating measures and an end date. A central register lets management see them together.
5. **Review.** There is a review cycle, plus reviews triggered by events. [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) asks for both, and cites audit findings, incidents and changes in the law among the events.

How do you interpret what you find?

| Fact found | What it suggests |
| --- | --- |
| Hundreds of permanent exceptions to one standard | The standard doesn't fit the business, or it isn't enforced. Look for the cause before recommending stricter enforcement |
| The policy is excellent and staff don't know it | Design may be good; communication and operation fail |
| Teams work well but nothing is written | Practice depends on individuals. The risk is inconsistency and loss of knowledge |
| The last review was four years ago | Not a serious problem by itself. Find out what has changed since: law, systems, organization |

> **Exam trap.** A missing signature on a policy matters more than its age. Without approval by management, the rule may have no authority at all and can't be enforced.

<!-- section: incompatible-duties | objectives: 2.1.4 -->
## Incompatible duties and compensating controls

Duties are incompatible when one person could make an error, or commit a fraud, and also hide it. A useful method is to separate four functions for any sensitive activity: **authorizing** it, **executing** it, **recording** it or keeping the assets, and **checking** it.

| Combination in one person | What could happen |
| --- | --- |
| Writes program changes and moves them into production | Untested or malicious code reaches production with no second look |
| Creates user accounts and reviews the access logs | A fictitious account can be created and never reported |
| Administers a database and enters business transactions | Records can be altered outside the application controls |
| Requests a purchase, approves it and receives the goods | Payment for goods that never arrived |
| Administers a system and controls its audit logs | Traces of an action can be erased |

SP 800-53 (control AC-5) adds two ideas worth remembering. Those who administer access shouldn't also administer the audit functions. And conflicts have to be sought **across** systems: two harmless rights in two applications can form a dangerous pair. So compare the real rights in the systems, not the organization chart or the job descriptions.

Separation has limits. It makes fraud by one person harder; it doesn't stop two people who cooperate. Unusually close teams, shared passwords and approvals given in seconds are reasons to look deeper.

**When the team is too small.** Three people can't fill ten separate roles. The answer isn't automatically "hire more staff". Look for a compensating control that reduces the same risk and is carried out by somebody without the conflict:

| Conflict that remains | Possible compensating control |
| --- | --- |
| A developer also deploys | A manager compares every production change with an approved request, from a log that the developer can't edit |
| One administrator has all rights | Activity logs sent to a separate system and reviewed by someone outside IT operations |
| One clerk enters and approves | Independent reconciliation of totals with an external source, such as the bank statement |
| Emergency access is needed | A sealed or time-limited account, with an alert and a review after each use |

Order of reasoning for the auditor: identify the conflict in the actual rights, ask whether a compensating control exists, test whether it works, look for signs that the conflict was used, then report the risk that remains. A review performed by the person who has the conflict compensates nothing, and neither does a log that this person can change.

> **Exam trap.** In a small organization, "recommend full separation of duties" is often the attractive wrong answer. If the stem says that staff can't be added, choose the independent review, provided that the reviewer and the log are really independent.

<!-- section: enterprise-architecture | objectives: 2.1.5 -->
## Enterprise architecture and technology standards

Enterprise architecture describes how business processes, data, applications and technology fit together today, how they should fit together later, and the path between the two. [NIST SP 800-39](https://csrc.nist.gov/pubs/sp/800/39/final) sees in it a way to link investments with results, to standardize and consolidate, and to reveal single points of failure early.

The auditor checks whether architecture influences decisions:

| Question | Good evidence |
| --- | --- |
| Is the current state known? | An up-to-date map that agrees with the asset inventory and with a sample of real systems |
| Is there a target? | A target state derived from business objectives, with a roadmap and priorities |
| Are projects compared with it? | An architecture review **before** the money is committed, with recorded decisions |
| What about deviations? | Documented exceptions with an owner, a reason and a date for return to the standard |
| Is technology retired? | End-of-support dates followed, with replacement in the budget |

Two results of weak architecture appear often. The first is **duplication**: three departments pay for three customer databases, and nobody knows which address is right. The cost is visible in the licenses; the larger risk is inconsistent data. The second is the **unsupported platform**: the supplier no longer publishes corrections. SP 800-53 (SA-22) gives two routes: replace the component, or obtain support from another source. While a justified exception lasts, isolation from uncontrolled networks reduces the exposure. A signature that accepts the risk, with no date and no protective measure, isn't enough.

A pilot with a product outside the standard is acceptable if its scope, data, duration and final decision are defined.

<!-- section: situations | objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5 -->
## Situations and best next steps

| Situation | Best next step for the auditor | Why not the tempting alternative |
| --- | --- | --- |
| The IT plan doesn't mention a merger decided six months ago | Find out how business decisions reach IT planning, and assess the effect on current projects | Rewriting the plan is the work of management |
| The steering committee has not met for a year | Determine who has set priorities since then, and with what result | Recommending a monthly meeting treats the symptom |
| A single administrator manages servers and logs | Look for an independent review and test it | Asking for a second administrator before knowing the remaining risk |
| A department bought a platform outside the standard | Check whether an exception was approved, and what data it holds | Demanding immediate removal could stop a business activity |

<!-- section: key-points -->
## Key points

- Read the business strategy first. IT plans are judged against it, and they must change when it changes.
- The board directs and oversees, executives allocate, the steering committee sets priorities across departments, IT runs, business owners decide on their processes and data, and audit stays independent.
- Policies state the rule, standards make it uniform, procedures give the steps, guidelines advise. Approval, communication, exceptions and review make them effective.
- Separate authorizing, executing, recording and checking. Compare actual rights, across systems.
- When separation isn't possible, an independent and tested review comes before a request for more staff.
- Architecture is useful only if projects are compared with it before the spending decision, and if old platforms have an exit date.
