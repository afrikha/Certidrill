Many projects fail on a simple question: what exactly had to be done? This chapter follows the path from a need to an accepted deliverable: collect the requirements, trace them, break the scope down or keep an ordered backlog, then have the result accepted without letting uncontrolled additions in. The exam checks whether you know who decides, at what moment, and what separates a requirement, a deliverable, a quality check and an acceptance.

<!-- section: collecting-tracing | objectives: 2.2.1 -->
## Collecting and tracing requirements

A requirement describes **what** is needed, not how to provide it. When a user says "I want a blue button at the top", ask what the button must allow them to do. The [Praxis page on requirements](https://www.praxisframework.org/en/knowledge/requirements-management) speaks of keeping requirements free of any solution. Remember also the requirements that nobody will mention spontaneously: laws, security, accessibility, performance, maintenance.

Choose the technique from the situation:

| Situation | Technique | Limit |
| --- | --- | --- |
| Few people, sensitive or detailed subject | Interview | Slow; each person gives one point of view |
| Several departments with needs that contradict each other | Facilitated workshop | Needs preparation and the right people |
| Hundreds of users in many places | Survey | No dialog; the questions must be good |
| Users can't describe what they do, or forget steps | Observation at the workplace | Takes time; behavior can change under observation |
| Users can't imagine the result | Prototype, model, simulation | May be taken for the finished product |
| Reactions of a user group to an idea | Focus group | A few voices may dominate |
| Existing system or regulation | Document analysis | Documents may be out of date |

Combine at least two of them. Then analyze: gaps, duplicates, contradictions, feasibility. Take the contradictions back to the people concerned; you don't settle them alone.

A good requirement is clear, unique, feasible and **verifiable**. NASA's [checklist for writing requirements](https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/) asks for one idea per statement and no vague term.

| Vague | Verifiable |
| --- | --- |
| "The application must be fast" | "The search shows its first results within 2 seconds for 95 % of requests, with 300 users connected" |
| "The report must be complete" | "The report contains the seven fields required by the finance department" |

In agile work, needs are often written as **user stories** ("As a night nurse, I want to see allergies on the first screen, so that I don't give a dangerous drug"), with acceptance criteria. The story is a promise of a conversation, not a complete specification.

**Traceability** links each requirement backward to an objective and forward to the deliverable, the test and the acceptance:

```text
ID    Requirement                      Objective              Deliverable     Test   Accepted
R-07  Allergies visible on 1st screen  O1 fewer drug errors   Patient screen  T-31   12 May
R-12  Export to the billing system     O3 close in 2 days     Interface B     T-44   open
R-19  Animated logo                    none                   Patient screen  none   -
R-23  Record of every access           law, O1                Audit module    none   -
```

The table speaks for itself. R-19 serves no objective: question it before anybody builds it. R-23 has no test: nobody will be able to prove that it is met. When a requirement changes, the same table shows which deliverables and tests are affected.

> **Exam trap.** A deliverable is finished and the customer says that an essential need is missing. "Improve the testing" treats the wrong step if the need never appeared in the requirements. The prevention was upstream: identify all the stakeholders, use a suitable technique, confirm the requirements with them and trace them.

<!-- section: scope-breakdown | objectives: 2.2.2 -->
## Breaking the scope down

Two notions of scope exist. The **product scope** is what the result does or contains. The **project scope** is the work needed to deliver it, including the training, the tests, the documents and the management. A scope statement describes both, with the deliverables, the acceptance criteria, the assumptions, the constraints and the **exclusions**. The exclusions prevent the most expensive misunderstandings: "The migration of data from before 2015 isn't included."

The **work breakdown structure** (WBS) divides the entire scope into smaller and smaller parts:

```text
1  Reservation service
   1.1  Project management
   1.2  Booking application
        1.2.1  Search
        1.2.2  Payment
        1.2.3  Confirmation messages
   1.3  Data migration
   1.4  User training
        1.4.1  Guide
        1.4.2  Sessions for 14 agencies
```

Its rules, close to those of the [NASA WBS Handbook](https://ntrs.nasa.gov/citations/20250006071):

| Rule | Consequence |
| --- | --- |
| It contains **all** the work, including that of suppliers and the management | What isn't in the WBS isn't in the project |
| It is organized by deliverables rather than by departments or dates | It answers "what?"; the schedule answers "when?" |
| The lower elements add up exactly to the element above, without overlap | Nothing is forgotten or counted twice |
| Each element is described in a companion document, the **WBS dictionary** | Content, limits, criteria and the person responsible are known |
| The detail stops when the element can be estimated, assigned and followed | No need for the same depth in every branch |

The lowest level is the **work package**. It is given to one responsible person or unit, with a budget, dates and acceptance criteria. The activities of the schedule are derived from it. Distant work that can't be detailed yet stays in a larger block, called a planning package, and is broken down when it approaches.

Build the WBS with the people who will do the work. They find the omissions, and they commit themselves to a scope that they understand. Once approved, the scope statement, the WBS and its dictionary form the usual **scope baseline**.

| Question from the team | Where to look |
| --- | --- |
| "Is the translation of the guide included?" | Scope statement and WBS dictionary |
| "Who is responsible for the payment module?" | WBS dictionary or responsibility matrix |
| "When does the training start?" | Schedule |
| "Why do we need this export?" | Traceability table |

> **Exam trap.** Two teams both believe that the other one prepares the test data. The cause is a limit that isn't described. The answer is to clarify the work package and its owner in the WBS dictionary, not to add a coordination meeting. If the work is missing from the approved scope altogether, adding it follows the change process.

<!-- section: product-backlog | objectives: 2.2.3 -->
## Building and ordering a product backlog

The product backlog is the ordered list of what is needed to improve the product, and the single source of the team's work. It is never complete: it lives as long as the product. The [Scrum Guide](https://scrumguides.org/scrum-guide.html) attaches a commitment to it, the **Product Goal**, which gives the list its direction.

| Who | Contribution to the backlog |
| --- | --- |
| Product owner | Accountable for the goal, the content, the clarity and the **order**; may delegate the work, not the accountability |
| Developers | **Size** the items, reveal technical risks and dependencies |
| Stakeholders | Express needs, react to the results; try to convince the product owner |
| Project manager or Scrum Master | Helps with techniques, protects the single order, provides information |

**Order by several criteria**, not by the voice that speaks loudest:

- **Value**: benefit for users or the organization, urgency, legal date.
- **Risk**: an uncertain item whose failure would change everything is tried early, while a change of direction is still cheap.
- **Dependency**: what others need comes first, or the dependency is removed.
- **Effort**: for a similar value, the smaller item gives its benefit sooner.

```text
Item                     Value   Risk    Size  Remark
A  Online payment        high    high     8    depends on C
B  Color themes          low     low      3
C  Customer account      medium  low      5    needed by A
D  Email confirmation    high    low      2

A possible order: D, C, A, B
```

D brings high value for little effort. C has only a medium value but opens the way to A, which is both valuable and uncertain, so it shouldn't wait. B comes last, and may never be done.

The [MoSCoW method](https://www.praxisframework.org/en/library/moscow-prioritisation) sorts items into must, should, could, and won't (or would like) for a given period. A "must" is something without which the result doesn't work or isn't legal. If everything is a must, the sorting hasn't been done: ask what would happen without each item. MoSCoW gives groups, not an order; inside a group, the product owner still has to choose.

**Refinement** is a continuous activity: split large items, clarify them, add acceptance criteria, estimate, reorder. The items near the top are small and precise; those at the bottom remain large and vague, because detail written too early is often wasted. If the team discovers in every planning session that the items aren't understood, the remedy is refinement with the product owner, not a longer planning session.

A **new need** goes into the backlog and the product owner places it. During a sprint, the scope can be clarified and renegotiated between the product owner and the developers as more is learned, but nothing is added that endangers the sprint goal.

> **Exam trap.** A senior director insists that a feature must come first. The team lead can't decide that, and neither can you. Give the product owner the facts and arrange the conversation. If the director's wish calls the product goal or the funding into question, the subject belongs to the sponsor.

<!-- section: acceptance-scope-control | objectives: 2.2.4 -->
## Accepting deliverables and controlling additions

Two checks follow each other, and the exam likes to mix them:

| | Quality check | Acceptance |
| --- | --- | --- |
| Question | Does the deliverable meet its specification? | Does it answer the need, and does the customer accept it? |
| Who | The team, testers, inspectors | The customer, or the person named in the plan |
| When | Usually before | On a deliverable that has been checked |
| If it fails | Correct the defect, check again | Understand the gap: a defect to correct, or a new need to treat as a change |

NASA uses the terms verification and [validation](https://www.nasa.gov/reference/5-4-product-validation/) for a similar pair: the product was built right; the right product was built. A deliverable can pass every test and still be of no use to anybody.

**Plan the acceptance at the beginning**: criteria, method, evidence, the person who signs, the time allowed, what happens in case of partial acceptance. Then have deliverables accepted **as they are completed**, not all at the end. Formal acceptance is recorded in writing. In a contract, it can trigger the payment and the start of the warranty.

In agile work, two notions share the task:

| | Definition of done | Acceptance criteria |
| --- | --- | --- |
| Applies to | Every increment or item | One item |
| Example | Tested, reviewed, documented, no critical defect | "The nurse sees the allergies without scrolling" |
| Use | Common quality level, known by all | Check that this need is met |

In Scrum, an item that doesn't meet the definition of done isn't released or shown at the Sprint Review: it returns to the product backlog. The review collects feedback; the Scrum Guide says that it shouldn't be considered a gate before release.

**Uncontrolled additions.** Two forms exist, and both have a price in time, cost and risk even when they look free:

| | Scope creep | Gold plating |
| --- | --- | --- |
| Origin | Requests accepted without assessment or approval | Extras that the team adds on its own initiative |
| Example | "While you are there, add a report" | A developer adds an animation "to please the customer" |
| Reaction | Record, assess, submit to the right authority | Stop the work, find out why, assess what is already done; treat it as a change or remove it |
| Prevention | Clear exclusions, a known change process, one entry point | Shared purpose, clear acceptance criteria |

Scope control isn't the refusal of change. A good change, assessed and approved, improves the project. With a baseline, the request goes through [change control](https://www.praxisframework.org/en/knowledge/change-control); with a backlog, it goes to the product owner, inside the agreed limits of budget and date. What is forbidden is the unnoticed addition.

Here is an example. *A supplier has built a module with an extra function that isn't in the specification. The tests are good and the customer's user likes it.* The extra wasn't approved: it will have to be maintained, documented and perhaps secured. Assess its effect, then have it approved as a change or removed. "Accept it, since it is free" forgets the cost of the years that follow.

> **Exam trap.** The customer refuses a deliverable that meets all the agreed criteria. Don't rework it immediately, and don't quote the contract as a first reaction. Go through the criteria **with** the customer, find the gap, and if it is a new need, open a change request. If a criterion isn't met, it is a defect, corrected without a change to the scope.

<!-- section: situations | objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4 -->
## From the situation to the action

| Situation | Best first action | Why the tempting answer loses |
| --- | --- | --- |
| Two departments give contradictory requirements | Hold a workshop with both around the objective | Building both versions: more scope, same conflict |
| The users approve everything on paper, then reject the first screens | Use prototypes and short feedback cycles | Demanding a more detailed signature: they can't imagine the result |
| A requirement can't be linked to any objective | Ask who needs it and for what, before any work | Deleting it at once: a legal reason may exist |
| Work packages are so large that progress can't be judged | Break them down further with their owners | Asking for more frequent reports |
| The backlog has 40 items marked "top priority" | Help the product owner to order them by value, risk and dependency | Letting the team choose |
| A finished deliverable has been waiting for acceptance for a month | Contact the person who accepts, show the effect, agree on a date | Assuming that it is accepted and closing |

<!-- section: key-points -->
## Key points

- Choose the technique from the people and the subject; write verifiable requirements that say what, not how. Trace them to an objective, a deliverable, a test and an acceptance.
- The WBS covers all the work, organized by deliverables. A work package has one owner, clear limits and acceptance criteria.
- The product owner orders the backlog by value, risk, dependency and effort; the developers size the items. A new need goes into the backlog, not directly to the team.
- Check quality first, then obtain the customer's acceptance, as deliverables are completed and in writing.
- Scope creep comes from requests that nobody assessed, gold plating from the team's own extras. Both go through the agreed decision, or out.
