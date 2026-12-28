An organization handles an incident as well as it prepared for it. This chapter covers what the information security manager puts in place beforehand: a policy and a plan, a team with real authority, severity levels and declaration criteria, usable evidence and playbooks, and exercises that expose the gaps. Exam questions usually describe a failure during an incident and ask which preparation was missing, or what to do first when nothing is in place yet.

<!-- section: response-in-risk-management | objectives: 4.1.1 -->
## Incident response inside risk management

Incident response used to be drawn as a separate cycle run by a separate team. NIST now ties it to the six Functions of the Cybersecurity Framework 2.0 ([SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), April 2025):

| Functions | Part they play |
| --- | --- |
| Govern, Identify, Protect | Broad risk management work that prevents some incidents, prepares for the others and limits their impact |
| Detect, Respond, Recover | The response itself: find, declare, manage, contain, eradicate, restore, communicate |
| Identify, Improvement category | Lessons from every activity, at any time, fed back into all the Functions |

Two consequences for a manager:

- Improvement is continuous. A lesson found on the second day of a long incident is shared on the second day, not kept for the final meeting.
- Response is not only the job of the security team. Leadership, legal, human resources, communications, asset owners and suppliers all have a part.

> **Exam trap.** Revision 2 of SP 800-61 and its four-phase circle were replaced in April 2025. The activities still exist, and an organization may keep the life cycle model that suits it, but an answer that treats the review as a phase that starts only after recovery is out of date.

<!-- section: policy-plan-authority | objectives: 4.1.1 -->
## Policy, plan and decision rights

Three levels of document answer three different questions:

| Document | Question answered | Typical content | Approved by |
| --- | --- | --- | --- |
| Incident response policy | What is required, and who has the power to act? | Management commitment, purpose, scope, definitions of event and incident, roles and authorities, how incidents are prioritized, performance measures | Senior management |
| Incident response plan | How is the capability organized? | Team, contacts with deputies, severity and escalation criteria, overall process, legal guidance, links with other plans | The sponsor of the capability, after review by the functions involved |
| Procedures and playbooks | What do people do, step by step? | Actions for a type of incident, checklists, forms | The manager of the function concerned |

The clause that matters most in a crisis is **authority**: which role may confiscate, disconnect or shut down a system. Without it, a responder at 3 a.m. either waits while the damage grows or acts without a mandate. Good practice:

- Name the decision makers and their **deputies**, with several ways to reach them out of hours.
- Reserve the decisions with major business impact, such as stopping a critical service, for a manager or executive who has the power to take them.
- **Pre-authorize** a short list of actions that the technical team may take alone, where quick containment clearly reduces harm (isolate an infected workstation, disable a compromised account).

Link the plan with the business continuity, disaster recovery, crisis communication and supplier plans. They must use the same contacts, the same priorities and the same triggers. Keep a copy that stays readable when the network, the identity service and the file shares are down.

> **Exam tip.** An organization has no response capability and the question asks what comes first: obtain management commitment and a policy that defines scope and authority. Tools, playbooks and team recruitment follow from it.

When a response was late because nobody dared to take a system offline, the missing element is decision authority defined in advance. More monitoring or more training would not have given anybody the right to decide.

<!-- section: team-model | objectives: 4.1.2 -->
## Team models, roles and outside help

| Model | Fits | Watch for |
| --- | --- | --- |
| Central team | A small organization, or one with a single main site | Distance from remote sites, dependence on a few people |
| Distributed teams | A large organization with separate regions or divisions | Inconsistent practice: the teams need one coordinating entity, shared procedures and shared information |
| Virtual team, assembled when needed | Rare incidents, limited budget | Members must be free to drop their daily work at once, by a rule agreed with their managers |
| Outsourced or mixed | No round-the-clock cover, or no forensic skills in house | Authority, information flows, reaction times and access rights must be in the contract |

Many organizations mix them: basic response in house, specialists on call. The choice follows risk, business hours and budget. A round-the-clock team is not justified for a business that can tolerate a wait until morning, and an on-call rota may be enough.

Key roles:

- **Incident lead** (or incident manager): one point of coordination for each incident, who tracks actions, findings and communication. This person needs authority and method more than deep technical skill.
- **Incident handlers**: verify, analyze, contain, collect evidence.
- **Leadership**: funds the capability, and decides on actions with high impact.
- **Legal**: reviews plans and contracts, advises on evidence, privacy, notification and litigation.
- **Human resources**: involved when an employee may be the cause.
- **Communications**: the only channel to the media and the public.
- **Asset owners**: say what must come back first and accept the consequences for their process.

Outside help must be arranged **before** the incident. An incident response **retainer** fixes the rates, the reaction time, the confidentiality rules and the access procedure, so that experts start work while others would still be negotiating. Do the same with external counsel, the insurer (which may impose its own providers or a notice period), critical suppliers and law enforcement contacts.

> **Exam trap.** Outsourcing detection or response transfers tasks, never accountability. Someone inside must still be able to judge the provider's advice and take the decisions that affect the business.

<!-- section: categories-severity-declaration | objectives: 4.1.3 -->
## Categories, severity, declaration and escalation

These four notions are often confused:

| Notion | Question | Example |
| --- | --- | --- |
| Category | What kind of incident is it? | Ransomware, account takeover, data breach, denial of service, insider |
| Severity | How bad is it for the business? | Critical, high, medium, low |
| Declaration | Do the facts meet the definition of an incident? | A confirmed foreign sign-in to a finance mailbox meets the criteria |
| Escalation or elevation | Who else must act? | More responders, or a higher level of management |

The category selects the playbook. The severity sets the speed, the resources and the people to inform. NIST distinguishes **escalation** (more resources or a change of time frame) from **elevation** (a higher level of management), but many organizations, and many questions, say "escalate" for both.

A severity matrix must use **business terms** agreed with the business:

- effect on operations: how many people, which critical services;
- effect on information: confidentiality, integrity, sensitivity and volume;
- financial, legal, safety and reputation effects;
- recoverability: known and quick fix, or no solution yet.

Each level then has consequences: who is told, within what delay, who may decide, whether the continuity plan is considered. A reader who knows nothing about malware should reach the same level as the security analyst.

**Declaration criteria** need particular care. If they are vague, analysts hesitate and critical hours are lost, or everything is declared and nobody reacts any more. Good criteria can be applied to the facts available at the time, and say who declares.

> **Exam trap.** The number of alerts, the technical severity of a vulnerability and the seniority of the person who complains do not define the severity of an incident. The impact on the business does.

If two teams rate the same event differently, the best correction is a shared classification scheme with examples validated by business owners. Asking the teams to discuss each case leaves the cause in place.

<!-- section: detection-playbooks-tools | objectives: 4.1.4 -->
## Giving responders what they need

Responders fail without evidence, context or instructions.

**Evidence.** Decide which logs to keep by working backwards from scenarios: to investigate a stolen account or a data theft, what would we need to see? Then verify the basics:

- the main sources are covered: network perimeter, email, authentication, remote access, endpoints, critical applications, cloud services;
- clocks are synchronized, so that events from several systems can be put in order;
- logs leave the machine that produces them, so that an intruder cannot erase them;
- retention is longer than the time an attacker may stay unnoticed;
- access to the logs held by cloud and hosting providers is agreed in advance, because it may be limited or off by default;
- extraction has been **tested**. Many investigations stall on logs that everyone believed existed.

**Context.** An up-to-date inventory with owners, data classification, dependencies and network diagrams turns "server 14 is affected" into "the payroll process is affected".

**Playbooks.** Write them first for the three to five types of incident that are most likely and most harmful to this organization, using its risk assessment, past incidents and threat intelligence. At minimum, a playbook covers the first hours: how to triage, who to call, what limits the damage, what evidence to keep, when to involve legal. A playbook for every possible case would never be finished or maintained.

**Detection quality.** Tune monitoring until false positives and false negatives reach a level that the analysts can handle. When a team ignores alerts because there are too many, better use cases and filtering come before a second tool.

> **Exam tip.** When responders could not establish what happened, look for the option about log sources, retention or synchronization. When they had the information but acted in a disorderly way, look for the playbook, the roles or the exercise.

<!-- section: training-exercises | objectives: 4.1.5 -->
## Training and exercises

[SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final) separates three kinds of events:

| Event | What it does | Example |
| --- | --- | --- |
| Training | Teaches people their role and the skills it requires | A briefing for new incident leads |
| Exercise | Simulates an emergency to validate the plan and the people | A ransomware scenario |
| Test | Measures whether a system or component works, against quantified criteria | Does the call tree reach everyone in 30 minutes? |

Exercises come in two families:

| | Discussion-based (tabletop) | Operational (functional) |
| --- | --- | --- |
| Participants | Talk through their roles with a facilitator | Perform their duties in a simulated environment |
| Equipment | None deployed | Real or simulated systems, communications |
| Shows best | Unclear roles, decision gaps, coordination problems | Procedures that do not work, missing access, unrealistic times |
| Cost and disruption | Low | Higher, up to a full-scale exercise |

Choose from the **objective**. To validate executive decisions, use a tabletop with executives. To prove that the team can isolate a network segment in one hour, use a functional exercise. A new or recently rewritten plan normally starts with training, then a tabletop, then functional exercises of growing scope. Include the suppliers on which the response depends.

After the event, a debriefing gathers what worked and what did not, and an after-action report records the findings. The value lies in what follows: each gap gets an **owner and a date**, the plan is corrected, and the next exercise checks the correction.

> **Exam trap.** An exercise that reveals serious gaps is a success. One that ends without any finding probably had a scenario that was too easy. The failure is to run the same exercise a year later with the same gaps still open.

<!-- section: decide-readiness | objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.5 -->
## Choosing between two good answers

| Situation | Best answer | Why the tempting answer loses |
| --- | --- | --- |
| The plan exists but has never been used or exercised | Run a tabletop exercise with the people named in it | Rewriting the plan without evidence of its gaps is guesswork |
| The incident lead was on holiday and nobody took over | Designate and train deputies for each key role | A longer contact list gives nobody the authority |
| The retained provider asks for administrator rights in the middle of a crisis | Define access and authority in the contract and test them beforehand | Granting broad permanent access in advance creates a new risk |
| Each division has its own response procedure | Set common criteria and one coordinating entity | One central team may lose the local knowledge that a large group needs |

<!-- section: key-points -->
## Key points

- Incident response is part of risk management: it relies on all six CSF 2.0 Functions, and lessons are shared as they appear.
- Policy gives the mandate and the authority, the plan organizes the capability, playbooks guide the action.
- Name decision makers and deputies in advance, and pre-authorize a few urgent containment actions.
- Retainers, counsel, insurers and suppliers are arranged before the incident. Outsourcing does not move accountability.
- Category selects the playbook, severity reflects business impact, declaration criteria say when an event becomes an incident.
- Check that logs exist, are synchronized, protected, kept long enough and can be extracted.
- A tabletop tests roles and decisions, a functional exercise tests execution. Findings need an owner, a date and a new check.
