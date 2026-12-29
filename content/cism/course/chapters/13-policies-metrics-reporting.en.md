Policies turn leadership's decisions into rules, indicators show whether the rules work, and reports bring leaders the decisions that only they can make. The three form a loop: a policy that nobody measures becomes decoration, and a measure that leads to no decision is wasted effort. This chapter covers the documents, their exceptions, the choice of indicators and the conversation with the board.

<!-- section: document-hierarchy | objectives: 1.3.1 -->
## Policy, standard, procedure, guideline

| Document | Answers | Compulsory? | Changes | Example |
| --- | --- | --- | --- | --- |
| Policy | What do we require, and why? | Yes | Rarely | "Access to customer data is limited to people who need it for their work, and is approved by the data owner." |
| Standard | Which uniform requirement must be met? | Yes | When technology or risk changes | "Remote access uses multifactor authentication of a type on the approved list." |
| Procedure | Which steps, in which order, by whom? | Yes, for those who perform the task | Often | "To open remote access: 1. receive the owner's approval..." |
| Guideline | What is advisable? | No | As needed | "Advice for choosing a secure workspace when traveling" |

The test is simple. If a sentence would become false when a product is replaced, it doesn't belong in the policy. If someone may legitimately do otherwise without asking, it is a guideline. [NIST SP 800-12](https://csrc.nist.gov/pubs/sp/800/12/r1/final) adds a useful distinction between the policy that creates and directs the whole security program, policies on one issue (personal devices, email, AI tools) and rules specific to one system.

A good policy is short. It gives its purpose, scope, roles, rules, the consequences of non-compliance and a contact, preferably by position rather than by name.

> **Exam trap.** A policy full of product names and settings needs approval again at each technical change. The best correction is to move these details into standards and procedures, not to review the policy every month.

<!-- section: approval-ownership | objectives: 1.3.1 -->
## Who approves and who owns

A document is approved at the level that has authority over everyone it binds. That gives a natural distribution:

| Document | Usually approved by | Usually owned and maintained by | Consulted |
| --- | --- | --- | --- |
| Enterprise security policy | Senior management, sometimes the board | Information security manager | Legal, HR, IT, business units, staff representatives where the law requires it |
| Policy on one issue | Senior management or the steering committee | The function concerned, with security | Legal, privacy, users |
| Standard | Security manager or a standards body with delegated authority | Security, architecture or IT | Those who must apply it |
| Procedure | Manager of the team that performs it | That team | Security, to check consistency with the standard |
| Guideline | Its author's manager | Its author | Its readers |

Why must senior management approve the main policy, when the security team wrote it? Because it binds departments over which the security manager has no authority, and because it states a level of risk that leadership has to answer for. In some organizations a security officer issues it with delegated authority; the delegation must then be explicit.

Policies fit within the organization's other rules. A security policy that contradicts the privacy policy or the staff regulations confuses everyone, so resolve the conflict with the other owner before publication. Disciplinary consequences are agreed with human resources and legal counsel.

<!-- section: policy-lifecycle | objectives: 1.3.2 -->
## Keep policies alive

**Communicate.** Publishing on the intranet isn't communicating. People need to know what changes for them, why, from when, and whom to ask. Adapt the message to the audience: a warehouse team needs three rules, a developer needs a standard. A signed acknowledgment proves that the document was received. It doesn't prove that it was understood or is followed.

**Prepare before you enforce.** If compliance requires a tool, a budget or training, provide it first or set a transition period. A rule that can't be followed teaches people to ignore the others.

**Review** at a planned frequency and after certain events: audit findings, incidents, changes in law, technology, threats or business. A review may conclude that nothing has to change; record it anyway, with the date and the approver.

**Learn from non-compliance.** Look at the pattern before choosing the remedy:

| What you observe | Probable cause | First reaction |
| --- | --- | --- |
| One person breaks a rule once | Error or lack of knowledge | Explain, train, correct |
| One person breaks it knowingly and repeatedly | Behavior | Line manager and HR, under the agreed process |
| A whole department ignores it | The rule conflicts with the work, or isn't known | Ask why; adapt the process, the rule or the means |
| Many requests for the same exception | The rule no longer fits the need | Review the policy or standard itself |

> **Exam trap.** When a policy is widely ignored, "apply sanctions" and "send a reminder" are weaker than finding the cause. A rule that most people break is more often a problem with the rule, its explanation or its tools than with the people.

<!-- section: exceptions | objectives: 1.3.2 -->
## Exceptions

No policy foresees everything. An organized exception process keeps deviations visible; refusing every request drives them underground. A sound exception has:

1. **A justification** based on a business need, not on comfort.
2. **A risk assessment** made or reviewed by security.
3. **Compensating measures** that bring the risk to an acceptable level where possible.
4. **An approval** by the person who owns the risk, at the level fixed by the policy. The requester doesn't approve their own exception.
5. **An expiry date.** A renewal is a new decision, with the risk assessed again.
6. **An entry in a register**, reviewed regularly, so that the accumulated exposure is known.

[NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) applies the same idea to exceptions in network traffic rules: document the need and its duration, review them, and remove those that are no longer supported.

A single exception may be harmless while forty of them on the same subject amount to a different policy. Report the total and the trend, not only the individual cases. An exception to an internal rule also can't suspend a law or a contract; if the request touches one, legal counsel must be involved.

<!-- section: indicators | objectives: 1.3.3 -->
## A few indicators that mean something

Start with the question, not with the data that a tool happens to export: what does leadership need to know, and what would it do differently according to the answer? [NIST SP 800-55](https://csrc.nist.gov/pubs/sp/800/55/v1/final) distinguishes four types of measures:

| Type | Question | Example | Limit |
| --- | --- | --- | --- |
| Implementation | Is it in place? | 92 % of critical systems have a tested recovery plan | Says nothing about the result |
| Effectiveness | Does it work? | 9 of 10 critical services restored within the objective during tests | Needs realistic tests |
| Efficiency | How quickly, and with what effort? | Critical flaws corrected in 11 days on average, 14 allowed | Fast isn't always useful |
| Impact | What does it change for the organization? | Hours of interrupted sales caused by security incidents, by quarter | Influenced by other factors |

A young program measures mostly implementation. As it matures, the emphasis moves toward the other three, which interest executives more.

Two other labels matter to leaders. A **key performance indicator** follows progress toward an intended result. A **key risk indicator** warns that exposure is approaching a limit. The same data can serve both: the delay in correcting critical flaws measures the performance of the team, and beyond a threshold it signals a risk outside tolerance. **Leading** indicators, such as the share of overdue corrections, move before the loss; **lagging** ones, such as the cost of incidents, confirm it afterwards. A dashboard needs both.

A useful indicator has an owner, a precise formula, a reliable source, a frequency, a target and a threshold that triggers an action. Keep the definition stable, because a trend needs comparable points. If you change the formula, say so on the chart.

| Weak for a board | Why | Better |
| --- | --- | --- |
| 4 million attacks blocked | A volume with no decision attached | Critical services whose exposure exceeds the tolerance, with trend |
| 98 % of staff completed the training | Shows attendance only | Share of simulated phishing messages reported, and how quickly |
| 1,240 vulnerabilities open | Ignores importance | Critical systems with flaws open beyond the agreed period |
| All indicators green | Averages hide the exceptions | The two red areas, their owner and the date of return to normal |

A rising number isn't always bad news. After a campaign that encourages people to report, reported incidents increase because detection has improved. Give the context along with the figure.

> **Exam trap.** When asked for the BEST indicator, compare the options with the objective in the stem. The right one shows whether that objective is being met. The one that is easiest to collect, or that contains the largest number, usually doesn't.

<!-- section: board-reporting | objectives: 1.3.4 -->
## Report to the board

Directors have little time and many subjects. The [NCSC guidance on speaking to boards](https://www.ncsc.gov.uk/guidance/board-level-cyber-discussions-communicating-clearly) recommends clear language, a consistent structure and the vocabulary of risk that the board already uses. A page that works contains:

1. **The position**: are we within the risk appetite? What has changed since the last report?
2. **The main risks** in business terms: which service, which consequence, how likely.
3. **Progress** of the approved plan, including what is late.
4. **The decisions requested**, with options, costs and your recommendation.

| Technical statement | Statement for the board |
| --- | --- |
| "37 servers run an unsupported operating system." | "The billing system runs on software that is no longer maintained. A failure would stop invoicing for about a week. Replacing it costs 300,000; isolating it costs 40,000 and lowers the risk for one year. We recommend isolating it now and replacing it next year." |
| "Our maturity score is 2.8." | "We can now detect an intrusion in the main sites, but not in the two companies acquired this year." |

Be honest about uncertainty and bad news. A report that hides a weakness removes the board's chance to act, and costs you its confidence when the weakness is discovered. Independent views, such as an audit or an external assessment, support your statements. Check the report with the executive in charge before the meeting, so that nobody is surprised, but don't let the check remove a significant risk.

<!-- section: escalation | objectives: 1.3.4 -->
## Escalate at the right moment

Escalation isn't an admission of failure. It moves a decision to the person who has the authority to make it. Agree in advance on the triggers, the recipient, the deadline and the channel, so that the choice doesn't depend on the mood of the day:

| Trigger | Escalate to |
| --- | --- |
| A risk exceeds the tolerance, or the owner's delegated limit | Next level of management, or the risk committee |
| The risk owner doesn't decide, or a treatment stays overdue | The owner's manager, then the steering committee |
| Two units disagree on a shared risk | Steering committee |
| Possible breach of a law or a contract | Legal counsel and the executive concerned |
| An incident reaches the agreed severity | The people named in the incident plan |

Before you escalate, make sure that you have spoken with the owner, and prepare the facts, the business impact, the options and the date by which a decision is needed. If life, safety or a rapidly spreading attack is at stake, escalate at once and complete the analysis later.

> **Exam trap.** A manager who discovers a risk above tolerance has two bad reflexes: accepting it to avoid disturbing anyone, and going straight to the board. The first uses an authority that the manager doesn't have. The second skips the owner and the executives who can often settle the matter.

<!-- section: key-points -->
## Key points

- Policy states intent, standards set uniform requirements, procedures give the steps, guidelines advise. Only guidelines are optional.
- The enterprise policy is approved by senior management, because it binds everyone and expresses the level of risk accepted.
- A policy lives through communication, means to comply, and reviews on schedule and after significant events. Widespread violations call for finding the cause.
- An exception is justified, assessed, compensated, approved by the risk owner, limited in time and recorded.
- Choose indicators from the decision they support. Implementation isn't effectiveness, and volume isn't risk.
- Speak to the board in terms of objectives, impact, options and decisions needed, with the bad news included.
- Escalate at agreed thresholds, to the level that has the authority, with the facts and a recommendation.
