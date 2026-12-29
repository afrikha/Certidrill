Governance answers a simple question: who decides what, on which information, within which limits? Compliance adds what nobody on the project may decide alone: law, contracts, safety, privacy. The exam gives you a situation and asks whether to act, to inform or to escalate. Look for the authority, the limit and the urgency.

<!-- section: decision-levels | objectives: 3.2.1 -->
## Decision levels and tolerances

[Governance](https://www.praxisframework.org/en/knowledge/governance) should help decisions to be made quickly at the right level, not add meetings.

| Level | Typical decisions |
| --- | --- |
| Team | How to do the work, daily organization, technical choices within the agreed standards |
| Product owner (agile) | Content and order of the backlog |
| Project manager | Everything within the tolerances: use of float, contingency given to them, corrective action |
| Sponsor | Business case, funding, objectives, whatever exceeds the manager's limits |
| Steering group | Conflicts between departments, major changes, passage from one phase to the next |

Titles and limits vary between organizations: the stem tells you what has been agreed.

A **tolerance** is an accepted deviation from the baseline. Inside it, the manager acts and reports normally. If it is exceeded, **or if the forecast says that it will be**, the manager escalates.

```text
Tolerance agreed with the sponsor: cost +5 %, end date +2 weeks

Cost forecast +3 %, date +1 week     act yourself, mention it in the report
Cost forecast +8 %, spent so far +1 %  escalate now: the forecast exceeds the limit
Cost +2 %, date +3 weeks             escalate: one limit exceeded is enough
```

Set tolerances for time and cost, and also for scope, quality, risk and benefits where useful. Agree on them during planning, with a decision period: "the sponsor answers within three working days". Name a replacement for absences.

**A useful escalation** contains the facts, the effect on the objectives, what has been tried, the options with their consequences, a recommendation and the date by which an answer is needed. Follow the agreed path; don't go around the sponsor to a director because the answer is slow. If the sponsor is the source of the problem, use the path planned for that case, such as the governance body.

**Adapt the weight of governance.** A small project may need a sponsor and one page of rules. A public program needs a steering group and formal gates. With agile teams, set the goals, the budget and the limits, and let the team decide the rest; replace long reports with product reviews.

> **Exam trap.** Escalating isn't always the careful choice. If the matter lies within your authority or the team's, sending it upward delays the work and weakens you. And if it exceeds your authority, solving it alone "to spare the sponsor" is just as wrong, even if the solution is good.

<!-- section: reviews-assurance | objectives: 3.2.2 -->
## Phase reviews, audits and independent assurance

| Activity | Question | Who does it | Result |
| --- | --- | --- | --- |
| Phase or gate review | Should we continue? | The sponsor or steering group, on the basis of evidence | Continue, continue with conditions, rework, stop |
| Quality control | Is this deliverable correct? | The team or inspectors | Accepted or corrected |
| Audit | Are the rules and processes followed, and are they suitable? | People independent of the work reviewed | Findings, to be answered with actions |
| [Independent assurance](https://www.praxisframework.org/en/knowledge/assurance) | Can the sponsor have confidence in the management of the project? | People outside the management team, reporting to the sponsor | Opinion and advice |

**Prepare a gate** with criteria known in advance: deliverables of the phase accepted, business case updated, forecast and risks reviewed, plan for the next phase ready. Send the file early enough to be read. If a criterion isn't met, say so. A passage "with conditions" needs an owner and a date for each condition.

A gate isn't a formality. Finishing a phase on time doesn't justify starting the next: the sponsor must see that the project remains worth doing.

**Welcome an audit.** Provide complete and exact information, make people available, don't coach them to hide a weakness. Assurance looks first at the riskiest areas, and its people have seen many projects: use their experience.

**Answer the findings:**

1. Understand the finding; correct a factual error with evidence, not with irritation.
2. Look for the cause. One missing signature may be an oversight; twenty are a process problem.
3. Agree on an action, an owner and a date, according to the severity.
4. Put the actions in the plan, follow them, and show proof that they worked.
5. Share the lesson with other projects.

If a finding reveals danger or a breach of law, don't wait for the final report.

> **Exam trap.** The team fixes a minor finding on the spot, "so there is nothing to record". Correct it, but record it and look for the cause as well. And the project manager can't provide the independent assurance of their own project.

<!-- section: obligations | objectives: 3.2.3 -->
## Finding obligations and building them into the plan

Obligations come from several places:

| Source | Examples | People to ask |
| --- | --- | --- |
| Law and permits | Construction permit, accessibility, labor law, environment | Legal or compliance department, authority |
| Contract | Reports, insurance, confidentiality, penalties | Procurement, legal department |
| Safety | Work at height, medical devices, protective equipment | Safety officer |
| Security | Access, encryption, incident reporting | Security officer |
| Privacy | Personal data collected, purpose, place and period of storage | Privacy or data protection officer |
| Internal rules and industry standards | Purchasing limits, archiving, coding standards | Owner of the rule |

You aren't expected to be a lawyer. You are expected to ask early and to make sure that the answers become work:

1. **List** the obligations in a register: source, requirement, owner, proof expected, date.
2. **Turn them into requirements** with acceptance criteria.
3. **Plan the work**: tasks, budget, waiting time for permits, specialists, tests. A permit that takes twelve weeks may lie on the critical path.
4. **Classify the risks** of not complying, with a response and an owner.
5. **Collect the proof as you go**: test records, consents, certificates. Rebuilt at the end, it is expensive and unconvincing.
6. **Watch for changes**: a law may change during the project, and a change in scope may bring in a new obligation.

In agile work, put lasting obligations in the Definition of Done ("no known critical vulnerability", "personal data masked in tests") and specific ones in the backlog. The product owner orders the backlog, but doesn't decide whether a law applies.

**Personal data.** Collect only what the purpose requires, limit access, set a deletion date, and involve the privacy officer from the design stage. Don't copy real customer data into a test environment because it is quicker.

A mandatory requirement isn't negotiated like a feature. If it threatens the date, reduce something else, change the solution or move the date; the sponsor chooses among options that all comply.

> **Exam trap.** "Launch now and comply afterwards" is almost never right, even if the fine seems lower than the cost of the delay. The same goes for "the customer agrees to take the risk": a customer can't release you from the law.

<!-- section: breach | objectives: 3.2.4 -->
## Reacting to a breach

A breach can be certain or only suspected: a file sent to the wrong person, a safety check skipped, work begun without a permit. In both cases, time matters.

| Step | What it means | Example: customer file sent to the wrong recipient |
| --- | --- | --- |
| 1. Contain | Limit the harm without destroying evidence | Withdraw access, ask for deletion and a confirmation |
| 2. Inform | Tell the people responsible, through the planned channel, at once | Privacy and security officers, sponsor |
| 3. Establish the facts | What, when, who is affected, how far | Recipient, content, number of people |
| 4. Correct | Repair and comply again | Restore access rights, help those affected |
| 5. Prevent | Treat the root cause, check that it holds | Automatic control of recipients, training |
| 6. Record | Facts, decisions, dates, proof | Incident file, register, lessons |

The first two steps overlap. If people are **in danger, stop the work immediately**, whoever has the formal authority, then inform. If nobody is in danger, call the competent person at the same time as you contain.

**Who tells the outside world?** Authorities, customers and the people affected may have to be informed, sometimes within a short legal deadline. The legal, privacy or compliance function determines this, not the project manager alone. So report internally without delay: the period may already be running. The [incident response guidance of NIST](https://csrc.nist.gov/pubs/sp/800/61/r3/final) likewise links technical response with notification and improvement.

**A suspicion is enough to report.** Say what you know and what you don't. Don't launch a long private inquiry first, and don't accuse a person before the facts are known. Protect the person who reports: a team that fears punishment hides the next incident.

**A supplier is responsible?** You still contain and inform. Then check the contract, require a correction and verify it.

Compare two stems:

- "During an inspection you see a worker without a harness on a roof": stop the work now.
- "A reviewer thinks that a form *might* collect more data than permitted; launch is in two months": consult the privacy officer now and hold that part of the design. No emergency stop of the project is needed.

> **Exam trap.** "Assess the impact and submit a change request" is a good habit for a change, not the first response to an active breach. Contain and inform; the change request for the lasting correction comes afterwards.

<!-- section: ethics | objectives: 3.2.5 -->
## Honesty and fairness under pressure

[Ethical behavior](https://www.praxisframework.org/en/knowledge/ethics) goes beyond obeying the law. Rules and customs differ between countries and organizations; if they seem to conflict, ask the competent function, and remember that the law comes first.

| Situation | Suitable response | Wrong response |
| --- | --- | --- |
| The sponsor asks you to show green although the date will be missed | Explain the facts and the danger of a late surprise; report the true status with a recovery plan | Obey, or go over the sponsor's head without a conversation |
| Your cousin works for a bidder | Declare it in writing at once; step back from the evaluation | "I can remain objective" |
| A supplier offers you an expensive gift during the selection | Decline, refer to the policy, report it if the policy says so | Accept it and tell nobody |
| A gift is customary in the country | Check the policy; ask before accepting | Refuse rudely, or accept because "it's the culture" |
| You find an error in a report that you have sent | Correct it quickly, inform those who received it, explain the effect | Wait for the next report and hope nobody notices |
| A colleague presents a teammate's work as their own | Talk to them privately and restore the credit | Ignore it, or expose them in public |
| A bidder's confidential price reaches you by mistake | Don't use it or pass it on; tell procurement | Use it to negotiate |

**A method when the answer isn't obvious.** Establish the facts. Ask who could be harmed. Look at the law, the policy and the code of conduct. Consider whether you could explain your choice openly to all concerned. Consult if you hesitate, then act and keep a record.

**Pressure from above.** Start with a private and factual conversation: the person may not have understood the consequence. If they insist on a false statement, refuse to sign it and use the channel provided, such as compliance or the ethics line. Suspected fraud goes to that channel directly; you don't warn the suspect or investigate alone.

**Fairness** also means giving bidders the same information, assigning work and recognition according to known criteria, and hearing somebody before judging them. The appearance of a conflict of interest already damages confidence, which is why you declare it even when you feel impartial. [American federal purchasing](https://www.acquisition.gov/far/3.101-1) applies the same idea: avoid the conflict and its appearance.

> **Exam trap.** The honest option can come in two versions: one that states the truth and offers a way forward, and one that denounces or resigns on the first day. Without fraud or danger, choose the first: truth, conversation, then the formal channel if necessary.

<!-- section: key-points -->
## Key points

- Decide at the lowest level that has the authority. Escalate when a tolerance is exceeded or is forecast to be, with options and a recommendation.
- A gate decides whether to continue; an audit checks the rules; assurance is independent and reports to the sponsor.
- Answer findings with a cause, an action, an owner, a date and proof.
- Ask the specialists early, turn obligations into requirements and tasks, and collect proof as you go. What is mandatory isn't traded.
- Breach: contain, inform, establish the facts, correct, prevent, record. Danger to people: stop first.
- Report the true status, declare conflicts of interest, correct your errors, and use the formal channel if pressure continues.
