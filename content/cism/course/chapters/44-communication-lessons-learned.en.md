A technically correct response can still fail because the board learned the news from the press, a legal deadline passed or a spokesperson denied facts that were confirmed two days later. This chapter covers who is told what, when and by whom, and then how the organization turns the incident into lasting improvements. Exam questions test order (facts, legal advice, notification), authority (who speaks) and follow-through (lessons that change something).

<!-- section: internal-escalation | objectives: 4.4.1 -->
## Keeping leaders and process owners informed

NIST separates four kinds of incident communication ([SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)):

| Kind | Audience | Nature |
| --- | --- | --- |
| Coordination | Everyone who has a role in the response | Current and planned actions |
| Notification | Affected customers, employees, partners, regulators | Formal, often required by law or contract |
| Public communication | Media and the public | Status and reassurance, through approved channels |
| Information sharing | Peers, sector groups | Usually voluntary, about threats and techniques |

Inside the organization, inform people according to the **thresholds in the plan**: which severity reaches which level, within what delay, by what means. Thresholds agreed in advance avoid two failures, silence because "we did not want to worry anyone", and an executive called for every blocked email.

A useful report to senior management fits on one page:

- **Facts**: what is confirmed, what is assumed, what is unknown;
- **Impact**: processes, customers, legal exposure, estimated cost and duration;
- **Actions**: done, in progress, planned;
- **Decisions needed**: options, consequences, recommendation, latest time to decide;
- **Next update**: a fixed time, even if nothing has changed.

Leave out the malware family and the list of addresses, unless a decision depends on them. State the uncertainty openly: an early estimate given as certain destroys trust when it changes.

| Audience | Needs |
| --- | --- |
| Board, senior management | Business impact, decisions, exposure |
| Process and data owners | Effect on their process, expected recovery, workarounds, validation of the restored service |
| Response team | Technical details, tasks, priorities |
| Other staff | What works, what to do, what not to say outside |

Regular updates also protect the responders. If one person is in charge of reporting, the analysts are not interrupted every ten minutes.

> **Exam trap.** The threshold for informing senior management has been reached, but the cause is still unknown. The answer is to inform them now, with confirmed facts and unknowns. Waiting for a complete analysis removes their chance to decide.

<!-- section: external-notification | objectives: 4.4.2 -->
## Notifying regulators, customers, partners and law enforcement

Notification duties come from laws, sector rules and contracts. They depend on the location of the organization **and** of the people concerned, on the type of data and on the sector, and they change often. That is why the security manager does not interpret them alone.

| Party | Why | Decided with |
| --- | --- | --- |
| Regulator or data protection authority | Legal duty, often with a short deadline | Legal counsel, privacy function |
| Affected people | Legal duty, or the need to protect themselves (change a password, watch an account) | Legal, communications |
| Customers and partners | Contract clauses, shared connections | Legal, account and procurement managers |
| Insurer | Policy conditions, prior approval of costs | Legal, finance |
| Law enforcement | Crime reporting, investigation | Management approval, legal, according to criteria in the plan |

Preparation avoids most mistakes: a table of obligations by country, sector and contract, kept up to date by legal counsel, with the trigger, deadline, content and channel, plus draft forms and named contacts.

During the incident:

1. Validate the facts enough to know that something reportable may have happened.
2. Involve legal counsel **at once**, because counsel determines whether a duty exists and when the deadline starts.
3. Supply the facts: nature, data, number of people, likely consequences, measures taken.
4. Let the **designated person** notify, through the agreed channel, within the deadline.
5. Complete the notification later if the rules allow it, and record what was sent, when and why.

A decision **not** to notify is recorded as carefully as a notification, with its reasons.

Two tensions appear often in questions:

- **Speed against certainty.** A deadline does not stop because the investigation is incomplete. Send the confirmed facts in time and complete them later, if the applicable rules permit. On the other hand, announcing a breach to thousands of customers from one unverified alert causes harm without any benefit.
- **Transparency against investigation.** Law enforcement may ask for discretion. Legal counsel settles how such a request fits with the notification duty. The security manager does not decide to delay alone.

When the incident happened at a **supplier**, the contract should already oblige it to warn you quickly and to help you. Your own duties to your customers and authorities remain, whatever the supplier announces.

Sharing indicators and techniques with a sector group helps others and brings information back. Remove the names of customers and confidential details first, and follow the sharing agreement.

> **Exam trap.** "Notify the regulator immediately" is wrong when the facts have not been validated or legal counsel has not been consulted. "Wait until the investigation ends" is wrong when a deadline applies. The best answer brings legal counsel in early and respects the deadline.

<!-- section: public-staff-communication | objectives: 4.4.3 -->
## Speaking to the public and to staff

Prepare the following elements before any incident. The [NCSC guidance on communication](https://www.ncsc.gov.uk/guidance/effective-communications-in-a-cyber-incident) develops most of them:

| Element | Good practice |
| --- | --- |
| Spokesperson | One designated and trained person, with a deputy. Everyone else forwards questions |
| Messages | Templates by scenario, adapted to the facts, approved by management and legal |
| Channels | Alternatives that do not depend on the affected network: telephone tree, external messaging service, separate status page, printed contact list |
| Audiences | A tailored version for staff, customers, partners and media, with the same core facts |
| Monitoring | Press and social networks, to correct rumors |

The spokesperson usually comes from communications or senior management. The security manager supplies verified facts and checks that the message reveals nothing useful to the attacker, such as the weakness still open or the exact state of the defenses.

What a good message does:

- says what happened, which services or people are affected, what is being done and what people should do;
- acknowledges the consequences for people, not only for systems;
- avoids guessing about the cause, the culprit or the extent;
- never says anything that may have to be withdrawn. "No customer data was affected" is dangerous on the first day. "We have no evidence at this stage, and the investigation continues" is accurate only if someone has really looked;
- announces when the next update will come.

**Staff** hear the news early, ideally before or at the same time as the public. They need instructions, a contact for questions and a clear rule for calls from journalists and for social networks. People who are not told anything fill the silence themselves.

**Channels.** If the attacker may read the email system, coordinating the response by email tells them everything. Move to a separate channel chosen in advance, and make sure that its members can be authenticated.

After the first days, communication goes on: progress of recovery, results of the investigation, help for those affected. Stolen data may be published months later, so keep a prepared answer.

> **Exam trap.** A journalist calls an analyst or the security manager directly. The right answer is to direct the call to the designated spokesperson. "No comment" and a frank technical explanation are both worse, even if every word is true.

<!-- section: blame-free-review | objectives: 4.4.4 -->
## The review and what it must produce

Lessons are collected throughout the incident, then a formal review brings all the participants together soon after recovery, while memories and records are fresh. Do it for major incidents, for repeated minor ones and for near misses that reveal something important.

The aim is to understand, not to punish. The NCSC [culture principles](https://www.ncsc.gov.uk/collection/cyber-security-culture-principles/principle-2) recommend investigating incidents in order to learn, with fair treatment for people who made an honest mistake. If the review looks for a culprit, the next person who clicks on a malicious link will say nothing, and detection will take longer. A deliberate violation is handled separately, through human resources.

Questions to ask:

| Subject | Questions |
| --- | --- |
| The incident | What happened, in what order? What let it happen, and what let it last? |
| Detection | Could it have been seen earlier? Which signal was missing or ignored? |
| Response | Did the plan, roles, authority, tools and suppliers work? Were decisions made in time? |
| Communication | Were the right people informed, on time, through a safe channel? |
| Impact | How does the actual impact compare with the estimate in the risk register? |

**Root cause** goes beyond the first explanation. "An employee opened an attachment" explains one click. Keep asking why: why did the attachment arrive, why did the account have such rights, why was the alert not read, why did the patch wait four months, who owned the decision? The last answers often concern process or governance, and they produce the corrections that last.

<!-- section: corrective-actions | objectives: 4.4.4 -->
## From lessons to change

An after-action report describes the event, the response, the lessons and the recommended actions. It has little value until each action has an **owner, a deadline, resources and a verification**. Follow the actions with the same tool and the same rigor as audit findings, and report overdue ones to management.

| Lesson | Goes into |
| --- | --- |
| The actual loss was three times the estimate | Risk register: new analysis, new decision by the risk owner |
| A control was missing or bypassed | Control selection, architecture, budget request |
| The escalation path did not work | Incident plan, contact list, next exercise |
| Restoration took longer than the RTO | BIA, recovery strategy, continuity plan |
| The supplier warned too late | Contract clause, supplier reassessment |
| People did not recognize the attack | Awareness for the roles concerned |
| The same cause appears in several incidents | Security strategy, program priorities |

Useful **metrics** show whether the capability improves: time to detect, to contain and to recover, proportion of incidents found internally, repeated incidents with the same cause, corrective actions closed on time. Read them together. More reported incidents after an awareness campaign may be good news, and a shorter average closing time may only mean that cases are closed too soon.

If correcting a weakness costs more than the business accepts, the decision returns to the risk owner, who may accept the residual risk formally. The security manager records it and does not close the action silently.

> **Exam tip.** The same type of incident comes back after every review. The missing element is not another meeting: it is the root cause, or corrective actions that nobody owns or verifies.

<!-- section: decide-communication | objectives: 4.4.1, 4.4.2, 4.4.4 -->
## Choosing between two good answers

| Situation | Best answer | Why the tempting answer loses |
| --- | --- | --- |
| Theft of personal data has just been confirmed | Engage legal counsel to determine the notification duties | Writing to customers first may breach the rules on content, order or timing |
| Law enforcement asks to delay a customer notice | Refer the request to legal counsel and management | Accepting or refusing alone exceeds the security manager's authority |
| Executives call the analysts continuously | Set fixed updates through the incident lead | Refusing to inform them breaks the escalation plan |
| The review concludes "human error" | Look for the conditions that made the error possible and harmful | Mandatory training for everybody treats the symptom |

<!-- section: key-points -->
## Key points

- Inform leaders at the agreed thresholds, with facts, impact, decisions needed and the time of the next update. Say what is unknown.
- Legal counsel determines notification duties and deadlines, and the designated person notifies. Record the decisions, including those not to notify.
- A supplier's incident does not remove your duties.
- One trained spokesperson, approved messages, and channels that do not depend on the affected systems.
- Do not speculate, and do not state anything that may have to be withdrawn.
- The review seeks causes, not culprits. Each action has an owner, a deadline and a check.
- Lessons update risks, controls, plans, contracts, training and metrics.
