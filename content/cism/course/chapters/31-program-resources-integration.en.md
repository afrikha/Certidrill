A strategy says where the organization wants to go; a program is what gets it there. The program has a mandate, people, money and a plan, and it succeeds only if security becomes part of the way other departments work. In exam questions, the manager who wins is seldom the one with the best tool: it is the one with sponsorship, clear roles and an early seat in projects.

<!-- section: program-mandate | objectives: 3.1.1 -->
## From strategy to program

| Level | Question | Output |
| --- | --- | --- |
| Strategy | Which security objectives support the business, over several years? | Target state and main choices |
| Program | Which set of continuous activities and projects reaches them? | Charter, plan, budget, organization, measures |
| Project | Which change has a beginning and an end? | One result: a new access process, a trained team |
| Operations | What must run every day? | Monitoring, access reviews, patching, reporting |

The program starts with a **mandate**: a charter signed by senior management that gives the purpose, scope, authority of the security manager, reporting line, responsibilities and decision rights. Without it, every request to another department becomes a negotiation. If a stem describes departments that ignore the program, look first for missing sponsorship or authority, not for missing technology.

> **Exam tip.** The mandate comes from the people who govern the organization. A program approved only by the IT director covers only what that director controls, and is easily seen as an IT matter.

The **program plan** then describes what will be done. NIST's catalog expects such a plan to cover the requirements, the controls in place or planned, the roles, the coordination between entities and the approval of a senior official who answers for the risk ([SP 800-53, control PM-1](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)). In practice, each line of the roadmap has:

- a deliverable that somebody can check ("privileged accounts of the finance systems reviewed and reduced");
- an owner with the authority to deliver it;
- milestones, dependencies and resources;
- a measure of success tied to a security objective.

Order the work by risk reduction, legal deadlines, dependencies and the ability of the organization to absorb change. A few early results that the business can see help to keep the support of leadership.

**Structure.** A centralized program has one budget and one chain of command: consistent, but far from local needs. A decentralized program gives each unit its own responsibility: closer to the business, but uneven. Most organizations mix both, with central policy, standards and oversight, and local execution. The size, the diversity of activities, the locations and the existing culture decide the mix ([SP 800-100](https://csrc.nist.gov/pubs/sp/800/100/upd1/final)).

> **Exam trap.** The scope of a program is not the list of tools of the security team. It includes the business units, suppliers and sites whose information must be protected, even when other departments operate the controls.

<!-- section: budget-sourcing | objectives: 3.1.2 -->
## Budget and sourcing

A budget request is a business decision. It links each expense to a risk, an obligation or an objective, shows the cost over the whole life, and says what happens if the money is refused.

| Weak argument | Strong argument |
| --- | --- |
| "Other companies in our sector spend more" | "This investment brings the fraud risk of online payments within tolerance" |
| "The current tool is old" | "Support ends in June; from then on, new flaws will stay open on the billing system" |
| "We had 40,000 alerts last month" | "Two analysts cover office hours only; an attack at night would be seen the next morning" |

Include staff, training, integration, maintenance and replacement, not only the purchase. NIST asks organizations to plan security resources as part of the normal investment process, with a separate line for them, so that security is not financed with what remains at the end of a project.

**When the budget is cut**, do not spread the cut evenly and do not stop everything. Go back to the ranked risks, protect what covers obligations and the highest risks, propose cheaper options, and present the residual risk to the owners and to management. They decide with the consequence in front of them.

**Who does the work?** Compare the options on more than price:

| Option | Suits | Limits |
| --- | --- | --- |
| Internal staff | Decisions, knowledge of the business, sensitive or strategic work | Recruiting, retention, coverage at night |
| Managed security service | Continuous monitoring, standard activities that need scale | Knows less about your context; needs clear escalation and access rules |
| Outsourcing of a function | Mature, well-defined work | Loss of internal skill, dependency, exit cost |
| Consultants, temporary experts | Rare skills, peaks, an independent opinion | Knowledge leaves with them unless transfer is planned |

Decide what must stay inside first: accountability, risk decisions, policy, supplier oversight and enough skill to judge the quality of the service. NIST's guide on security services makes the same point: the organization remains responsible for a breach, whoever performs the service ([SP 800-35](https://csrc.nist.gov/pubs/sp/800/35/final)).

> **Exam trap.** The cheapest provider that meets the price target is not the best answer if the stem mentions sensitive data or a critical service. Define requirements and assess the risk before comparing offers, and include the cost of supervision and of exit.

<!-- section: roles-skills | objectives: 3.1.3 -->
## Roles, skills and segregation of duties

A role description states the tasks, the authority, the knowledge and skills needed, and the person to report to. The NICE Framework of NIST offers a common vocabulary for this: tasks describe the work; knowledge and skills describe the person ([SP 800-181](https://csrc.nist.gov/pubs/sp/800/181/r1/final)).

To close a skill gap:

1. List the work that the program requires, now and over the plan.
2. Compare it with the skills that exist, by team rather than by person.
3. Rank the gaps by the risk they create.
4. Choose for each gap: train, move someone, recruit, or buy the service.
5. Check the result, and prepare a successor for the roles held by one person.

Dependency on a single expert is a risk for the business. Documentation, a deputy and job rotation reduce it, and a planned absence can also reveal errors or fraud.

**Segregation of duties** means that no person alone can carry out and hide a harmful action. Separate request from approval, development from release into production, administration of access from the review of the logs that record it.

| Situation | Response |
| --- | --- |
| A developer releases their own code | Another person approves and releases |
| The administrator of the accounts also controls the audit logs | Give the logs to another role |
| The security team selects, runs and audits its own controls | An independent party evaluates them |
| A small site has one administrator | **Compensating control**: a manager reviews the activity regularly, with records protected from change |

> **Exam trap.** In a small team, full separation may be impossible. The best answer is seldom to recruit at once or to ignore the conflict: it is to add an independent review, and to have the remaining risk accepted by its owner.

Reporting lines matter as well. If the security manager reports to the head of IT, conflicts of interest can appear when a finding concerns IT itself. A direct path to senior management or to a committee allows these cases to be raised.

<!-- section: working-with-functions | objectives: 3.1.4 -->
## Working with the other functions

Security that lives beside the business is bypassed; security inside existing processes is applied without being noticed. For each function, find the process where a security step costs least.

| Function | What it brings | Where security fits |
| --- | --- | --- |
| IT | Operates most technical controls | Standards, change, patching, recovery |
| Human resources | Knows who arrives, moves and leaves | Checks before hiring, role changes, end of access on departure, disciplinary process |
| Legal | Interprets laws and contracts | Obligations, evidence, notification, wording of clauses |
| Privacy | Defends the rights of individuals | Impact assessments, minimization, retention |
| Procurement | Controls the entry of suppliers | Requirements in calls for tender, due diligence, clauses |
| Physical security | Controls sites and badges | Shared response to intrusion, theft, visitors |
| Internal audit | Gives an independent opinion | Shared view of risks, follow-up of findings |
| Business units | Own the processes and the risks | Impact, acceptance, local contacts for security |

The case of departures shows the value of integration. If accounts stay open after people leave, a monthly clean-up by the security team treats the symptom. The lasting solution is a trigger in the human resources process that starts the removal of access. For a dismissal, access may need to end at the moment of the announcement, or just before it, with human resources and legal agreed on the timing.

Internal audit is a partner, not a member of the team. It may share plans and results, but it cannot design a control and later give an independent opinion on it.

> **Exam trap.** The security manager does not interpret the law. When a new rule seems to apply, the first step is to involve legal counsel or the privacy function to establish the obligation. The security manager then determines the gaps and proposes the controls.

A **steering committee** with members from these functions settles priorities and conflicts. If a unit complains that a control blocks its work, listen first: understand the business need, then look for a control that reaches the same objective with less friction. A control that everybody bypasses protects nothing.

<!-- section: security-in-projects | objectives: 3.1.5 -->
## Security early in projects, purchases and changes

The cost of correcting a weakness grows as the project advances. Security therefore starts when the need is described, not at the final test.

| Phase | Security activity |
| --- | --- |
| Idea and initiation | Classify the information, make a first risk assessment, state the main requirements and the budget |
| Requirements and design | Define security beside functional requirements, model threats, review the architecture |
| Development or purchase | Apply secure development practices; put requirements into the tender and the contract |
| Test and acceptance | Verify the requirements, correct or formally accept what remains |
| Release and operation | Decision to operate by the accountable person, monitoring, patches, periodic review |
| Retirement | Move or destroy data according to retention rules, remove access, end contracts |

This sequence works with any method. In short iterations, the same activities are repeated in small portions: security requirements in the backlog, checks in the delivery chain, one trained contact in each team. NIST's [Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) can be added to any development method, and gives buyers a vocabulary to question their suppliers.

**Purchases.** The security criteria belong in the call for tender, where they can still influence the choice. After signature, every new requirement has a price. The contract states the functions required, the evidence of assurance, the responsibilities of each party and the acceptance criteria.

**Changes.** Each change is analyzed for its effect on security **before** approval, and a security representative takes part in the change board or defines which changes need their opinion. The depth follows the risk: a standard change with a proven procedure needs no meeting.

An **emergency change** follows a short path, not a free one: approval by a designated person, a record, a way back, then a full review afterwards.

> **Exam trap.** A project is one week from its launch and security was never consulted. Blocking it on principle and approving it to help are both weak answers. Assess the risk of what exists, present the options to the sponsor (correct, limit the scope, delay, or accept at the right level), then change the process so that the next project involves security at the start.

> **Exam tip.** Between "test the application before release" and "define the security requirements at the start", the second is usually the better answer when the question asks how to integrate security. Testing confirms; it does not design.

<!-- section: key-points -->
## Key points

- A charter approved by senior management gives scope and authority; the plan gives deliverables, owners, milestones and measures.
- Most programs combine central direction with local execution.
- Justify the budget with risks, obligations and objectives over the whole life; after a cut, rank again and show the residual risk.
- Work can be outsourced. Accountability, risk decisions and supplier oversight stay inside.
- Describe roles by tasks and skills, rank skill gaps by risk, and avoid dependency on one person.
- When duties cannot be separated, add an independent review and have the remaining risk accepted.
- Put security steps into the processes of human resources, procurement, legal and IT instead of creating parallel ones.
- Requirements come at the start of a project or a purchase; every change is analyzed before approval, emergencies included, with a review afterwards.
