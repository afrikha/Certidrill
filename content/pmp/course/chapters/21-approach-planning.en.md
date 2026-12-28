Before you plan the work, you decide **how** to work. The approach, the authorization to start, the amount of control and the way the partial plans fit together are chosen at the beginning, and a wrong choice costs more every month. Exam questions describe a context (stable or uncertain, regulated or free, short or long) and ask for the approach, the missing step or the reaction when somebody wants to skip it.

<!-- section: choosing-approach | objectives: 2.1.1 -->
## Predictive, agile or hybrid

The main criterion is **uncertainty**, about what is wanted and about how to do it. The fashion in the organization isn't a criterion, nor is your own preference.

| Approach | Scope | Delivery | Change |
| --- | --- | --- | --- |
| Predictive | Defined early, then baselined | Often one delivery, or planned stages | Assessed and approved before it is built |
| Iterative | Refined through repeated versions | One delivery at the end of the refinement | Expected, through feedback on each version |
| Incremental | Divided into usable parts | Several deliveries, each with its own use | Possible between two parts |
| Agile | Discovered progressively | Frequent, small and usable | Continuous, through the backlog |
| Hybrid | Fixed for some parts, discovered for others | According to the part | According to the part, with a clear border |

The [Praxis page on uncertainty and agility](https://www.praxisframework.org/en/knowledge/uncertainty-and-agility) names three factors that make agility easier or harder: people's appetite for change, the cost of change, and the dependencies between the parts. Add the constraints of the context:

| Fact in the stem | Points toward |
| --- | --- |
| Requirements known, proven method, similar projects done before | Predictive |
| Users can't say what they want until they see something | Agile or iterative |
| A change after construction is very expensive (concrete, tooling) | Predictive for this part, with prototypes before |
| A part of the result is useful on its own and wanted soon | Incremental or agile |
| Formal approval of documents by a regulator before use | Predictive control for these approvals; the rest can remain adaptive |
| Stakeholders available every two weeks, empowered team | Agile is possible |
| Users available only at the start and at the end | Agile is risky until this is solved |
| Physical installation plus new software | Hybrid |

Models such as the [Cynefin framework](https://www.praxisframework.org/en/library/cynefin-framework) and the [Stacey matrix](https://www.praxisframework.org/en/library/stacey-matrix) express the same idea. If cause and effect are known, plan and apply. If they can be found by expert analysis, analyze and then plan. If they are only visible afterwards, experiment in small steps. The Stacey matrix adds the **agreement** between stakeholders: when the technique is certain but people disagree on the aim, the first need is negotiation, not another method.

**Hybrid isn't a compromise for its own sake.** Decide part by part, and settle the joints: who approves what, when the two rhythms meet, how progress is reported. For example, a hospital installs equipment in ten rooms (predictive, with a fixed sequence) and develops the scheduling application with the nurses (agile, two-week iterations). The joint is a milestone: by the date on which the first room opens, the backlog must have delivered the functions that this room needs.

> **Exam trap.** "Agile" isn't the right answer because the sponsor wants to go fast, and "predictive" isn't the right answer because the budget is fixed. An agile project can have a fixed date and budget: the scope then becomes the variable. Look for the uncertainty.

If the approach no longer fits, change it openly. *Half of the requirements have changed three times since the plan was approved.* Discuss the causes with the team and the sponsor, propose to develop the unstable part in iterations, and have the consequences for the plan and the governance approved.

<!-- section: starting-project | objectives: 2.1.2 -->
## Starting a project properly

A project often begins with a sentence in a meeting. Between this idea and the work, you need a short document that says why, what in broad terms, within which limits and with whose authority. It is commonly called a **project charter**; the names differ from one method to another (Praxis speaks of a [brief](https://www.praxisframework.org/en/method/brief), and [PM²](https://pm2.europa.eu/pm2-artefacts_en) has an initiation request, a business case and a charter).

| Content | Question answered |
| --- | --- |
| Purpose and link to the business case | Why are we doing this? |
| Measurable objectives | How will we know that it has succeeded? |
| High-level scope, and what is **out** of it | What are we talking about? |
| Main milestones, funding envelope, constraints | Within what limits? |
| Main risks and assumptions | What could prove us wrong? |
| Key stakeholders, criteria of approval | Who counts, and who says yes at the end? |
| Project manager, and the extent of their authority | Who runs it, and what may they decide? |
| Sponsor's authorization | Who commits the organization? |

You may write the document yourself. The **sponsor**, or the body that finances the project, authorizes it. Without this authorization, you have no recognized right to use people and money.

The order matters:

1. Clarify the request with the person who made it: the problem, the expected benefit, the limits.
2. Identify the main stakeholders and look at the lessons of similar projects.
3. Draft the charter, with high-level estimates given as **ranges**.
4. Obtain the sponsor's authorization, with your level of authority in writing.
5. Share it with the team and the stakeholders at a launch meeting, then plan in detail.

A measurable objective avoids disputes at the end:

| Weak | Measurable |
| --- | --- |
| "Improve the service" | "Reduce the average waiting time from 12 to 6 minutes by 30 September" |
| "Modernize the tool" | "Replace the tool in 14 agencies, with no data loss, before the support contract ends in December" |

Stable projects can be investigated in two steps: a short study, then a detailed definition, with a decision to continue or not after each one. This prevents the organization from spending much money on a weak idea. When uncertainty is high, the two steps may be merged, because the detail will come during delivery. The purpose, the limits and the authorization remain necessary: an agile project also needs a reason to exist and somebody who funds it.

> **Exam trap.** The sponsor says "Start now, we'll do the paperwork later." Refusing outright is unhelpful, and starting without authority exposes the project. Look for the option that obtains a short written authorization quickly, with the purpose, the limits and your authority, possibly for a first piece of work only.

> **Exam tip.** You take over a project that is already running and people disagree about its purpose. The first document to read, or to create if it doesn't exist, is the charter with its business case. The schedule can't answer this question.

<!-- section: tailoring | objectives: 2.1.3 -->
## Tailoring phases, documents and controls

Tailoring means choosing how much process this project needs. Each phase, document, meeting or approval must be worth more than it costs. Praxis states the danger in both directions: [planning too much](https://www.praxisframework.org/en/knowledge/planning) can harm a project as much as planning too little.

| Factor | More control | Less control |
| --- | --- | --- |
| Size and duration | Many teams, several years | One team, a few weeks |
| Risk and criticality | Safety, large sums, irreversible effects | Limited, reversible effects |
| Obligations | Regulator, contract, public funds | Internal, no external obligation |
| Experience | New team, unknown subject | Stable team that knows the work |
| Distribution | Several countries and suppliers | One location |

What can be tailored:

- **Phases**: their number, their overlap, and the review at the end of each one. A review must lead to a decision, to continue, adjust or stop; otherwise it is a ceremony.
- **Documents**: merge them, shorten them, replace them by a board. A small project can have one plan of three pages with a list of risks and a list of stakeholders.
- **Controls**: thresholds of delegation, frequency of reports, formality of changes, depth of tests.
- **Vocabulary and tools**: those that the team and the organization understand.

What you can't remove on your own: legal and contractual obligations, the safety rules, the mandatory standards of the organization, and the elementary functions. Even a tiny project needs a purpose, an owner, a scope, a plan, attention to risks and an acceptance.

Three rules make tailoring defensible. Do it **with** the team and those who receive the documents. Write down what you leave out and why, and obtain the approval of the sponsor or the PMO when a standard requires it. Review the choice at each phase: a process that suited five people no longer suits thirty.

| Situation | Reaction |
| --- | --- |
| A six-week project must fill in 22 templates of the standard method | Propose a reduced set to the PMO, with the reasons |
| The team wants to drop the security review, "too heavy" | Look for a lighter way to do it; if it is mandatory, it stays |
| Reports are produced and nobody reads them | Ask the recipients what they use, then remove or change them |
| Three incidents show that changes are made without control | Strengthen this control, not all of them |

> **Exam trap.** Tailoring isn't a permission to skip what is unpleasant. An option such as "omit the risk analysis because the project is small" is wrong; "keep a short risk list, reviewed weekly" is tailoring. Applying the complete method "to be safe" is the opposite mistake.

<!-- section: integrated-plan | objectives: 2.1.4 -->
## One coherent plan, with baselines

Scope, schedule, cost, resources, quality, risk, communication and procurement each have their plan. They are worth little if they contradict one another. Integration consists in making them agree, and it is one of the few tasks that belong to you alone.

A distinction helps. Some plans say **how a subject will be managed** (rules, roles, thresholds, techniques): Praxis calls them [management plans](https://www.praxisframework.org/en/method/management-plans). Others say **what will be delivered, when, by whom and for how much**: these are delivery plans. The integrated plan holds both.

Build it in loops, not in a straight line:

```text
1. Scope and acceptance criteria        what must be delivered
2. Work, sequence, estimates            what it takes
3. People, purchases                    are they available when the schedule needs them?
4. Risks                                add responses, reserves, extra tests to work and budget
5. Schedule and budget                  recompute, compare with the limits of the charter
6. Conflict? go back to 1, 2 or 3       then have the whole plan approved
```

Check the joints, because questions are often hidden there:

| If this plan says... | then check that... |
| --- | --- |
| The specialist is on leave in July | the schedule doesn't place the critical test in July |
| The supplier delivers in 10 weeks | the order is placed early enough |
| A risk response is a second test campaign | its days and cost are in the schedule and the budget |
| The customer accepts in 15 working days | this period is in the schedule |
| Training takes place before go-live | the trainers and the communication are planned |

**Baselines.** A baseline is the approved version of the scope, the schedule or the cost against which you measure the actual results. Three properties follow:

- It is **approved** by the person with the authority, then changed only through the agreed change process.
- It isn't changed to hide a delay. A deviation is measured against the baseline; if the baseline moved with every delay, nothing would ever be late.
- It differs from the **forecast**, which you update at every report without anybody's approval.

**Rolling wave.** Plan the next stage in detail and the following ones in broad lines, then detail them as they approach. [Rolling wave planning](https://www.praxisframework.org/en/library/rolling-wave-planning) isn't an excuse for having no plan: the whole horizon is covered, with a level of detail that decreases.

**In agile work**, integration still exists, in another form: a product goal, a release plan, an ordered backlog, a limit of budget and date, and a definition of done shared by the teams. The detailed plan is made for each iteration by those who do the work. In a **hybrid** project, show the iterations and the predictive milestones on the same calendar and manage the dependencies between them.

The plan is built with the team: those who will do the work give the estimates and find the omissions. Then have it approved by the sponsor, hold a launch meeting for everybody concerned, and store the approved version where all can find it.

> **Exam trap.** The sum of the plans exceeds the date set by the sponsor. Compressing the estimates until they fit produces a false plan. Present the facts and the options (less scope, more resources, another date, more risk) and let the sponsor choose **before** the baseline is approved.

<!-- section: situations | objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4 -->
## From the situation to the action

| Situation | Best first action | Why the tempting answer loses |
| --- | --- | --- |
| The organization "is now agile", and you must build a warehouse from proven plans | Propose the approach that suits the uncertainty, part by part, and explain why | Applying Scrum everywhere: the cost of change after construction is high |
| You are named project manager by a verbal request | Clarify the purpose and limits, and obtain a written authorization | Building the detailed schedule: nobody has agreed on the aim |
| Two managers refuse to release people, saying that they don't know the project | Show the sponsor's authorization, or obtain it, and negotiate | Complaining to the sponsor before you have spoken with them |
| The team discovers that the test period is missing from the approved schedule | Assess the effect and submit the correction through the change process | Correcting the baseline quietly |
| The sponsor wants a detailed schedule for three years, with much uncertainty | Offer a detailed next phase and an outline with ranges for the rest | Inventing the details: false precision |

<!-- section: key-points -->
## Key points

- Choose the approach from the uncertainty, the cost of change, the dependencies, the constraints and the availability of stakeholders. Decide part by part in a hybrid project.
- No work without a purpose, limits, a sponsor's authorization and a known level of authority for the project manager.
- Tailor with the team, keep the obligations, record the reasons and review the choice.
- Integration makes the partial plans agree. Check the joints: people, purchases, risks, acceptance, training.
- A baseline is approved, serves to measure, and changes only through the change process. A forecast is updated freely.
