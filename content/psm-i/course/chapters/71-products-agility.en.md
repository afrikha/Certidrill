Scrum exists to produce value in a complex environment, not to deliver a list of features on time. This chapter applies the rules of the Scrum Guide to the product: what value is measured against, how the Product Backlog follows new information, what a forecast can and cannot say, when a Product Goal ends, and how stakeholders take part.

<!-- section: product-and-value | objectives: 7.1.1 -->
## Product, users, stakeholders and value

For the Guide, a product is "a vehicle to deliver value" (The Scrum Guide, 2020). It may be a service, a physical object or something more abstract. Three characteristics make it recognizable: a clear boundary, known stakeholders, and well-defined users or customers. When these are vague, nobody can say whether the product became better.

These ideas form a chain, and each link has a question:

| Element | Question it answers | Horizon |
| --- | --- | --- |
| Product Goal | Which future state of the product do we aim for now? | Long term, often several Sprints |
| Product Backlog | What could bring the product to that state? | Changes continuously |
| Sprint Goal | Why is this Sprint valuable? | One Sprint |
| Increment | What usable step have we made? | Each time work meets the Definition of Done |

Example: a transport company offers a ticket application. The product is the application; its users are the passengers; its stakeholders include the passengers, the ticket inspectors and the finance department. A Product Goal could be "a passenger can travel with the phone alone". A Sprint Goal could be "a passenger can show a valid ticket without a network connection". Each Increment is a step that can be inspected.

Who answers for what:

- The **Product Owner** is accountable for getting the most value out of the product through the team's work. The Guide leaves the method open: it varies between organizations, teams and individuals.
- The **entire Scrum Team** is accountable for a valuable, useful Increment every Sprint. Value is therefore not "the Product Owner's problem".
- The **stakeholders** bring needs, information and feedback. They do not order the work.

Value requires use. An Increment has to be usable to provide value, and the value itself shows only in what users and stakeholders do with it. Quantity produced says little: ten finished items that nobody needs give less value than one that solves a real problem.

> **Exam trap.** Neither the number of items completed, nor full use of everybody's time, nor respect of the original plan measures value. When an option speaks about output and another about the result for users or stakeholders, prefer the second.

<!-- section: reordering | objectives: 7.1.2 -->
## Reordering the Product Backlog when things change

The Product Backlog is emergent: it is never complete, and its order reflects the best current knowledge. The Product Owner is accountable for that order. They may delegate the work of ordering, but not the accountability.

The Guide does not impose any ordering criterion. Value, risk, dependencies, cost, or what the team needs to learn can all count; "highest business value first" is a frequent practice, not a rule. Nor does it reserve a moment for reordering: refinement is an ongoing activity, and the Sprint Review is a natural opportunity because the results and the changes in the environment are examined together.

| New information | Effect on the Product Backlog | Effect on the current Sprint |
| --- | --- | --- |
| A competitor launches a similar feature | The Product Owner reconsiders the order, and may add or remove items | None by itself |
| A new regulation applies in four months | Related items appear and move up as needed | None by itself |
| A stakeholder presents a convincing opportunity | The Product Owner decides whether to change the order | Only through renegotiation with the Developers, without endangering the Sprint Goal |
| The market change makes the Sprint Goal pointless | The Product Owner updates the order | The Sprint Goal is obsolete: the Product Owner **may** cancel the Sprint |

Read the third column carefully. Reordering the Product Backlog does not modify the Sprint Backlog: that plan belongs to the Developers. The change normally takes effect at the next Sprint Planning, and the next Sprint starts as soon as the current one ends.

An unfinished item follows the same logic. If it is not Done, it goes back to the Product Backlog. It is not automatically first in the next Sprint; the Product Owner orders it again in the light of what is now known.

> **Exam trap.** A changed priority is not a reason to cancel a Sprint. The only reason in the Guide is an obsolete Sprint Goal, and even then the cancellation is a possibility, not an obligation.

> **Exam trap.** The Product Backlog is not frozen during a Sprint, and does not need the approval of a committee to change. Those who want another order try to convince the Product Owner.

<!-- section: forecasts | objectives: 7.1.3 -->
## Forecasts and progress charts

In complex work, nobody knows what will happen. The Guide draws a strict consequence: decisions about the future can rest only on what has already happened. A forecast is still useful, but it is a hypothesis that each Sprint tests, not a promise.

| Word | Use in Scrum |
| --- | --- |
| Forecast | What the Developers expect to complete in the Sprint, or what the team expects to reach by a date. It may turn out wrong, and is then updated |
| Commitment | Product Goal, Sprint Goal, Definition of Done. Attached to the three artifacts |

The Developers' forecast for a Sprint becomes more reliable when they know three things: what they achieved before, how much capacity they will have, and what their Definition of Done requires. Note the last one: a team that does not know how much work "Done" requires cannot judge how many items fit.

Beyond one Sprint, several practices can project progress: burn-down charts, burn-up charts and cumulative flow diagrams. The Guide recognizes that they have proved useful, and mentions them only as examples:

| Statement | True or false in Scrum |
| --- | --- |
| A team may use a burn-up chart | True: the practice fits inside the framework |
| A team must maintain a burn-down chart | False: no chart is mandatory |
| A chart can replace the inspection of the Increment | False: such practices do not replace empiricism |
| A chart that shows good progress proves that the product has value | False: it shows work completed, not the result for users |

To judge a forecast in a question, check these points:

1. Is it based on results that were **Done**, or on hopes and partly finished work?
2. Is it presented as uncertain, or as a guarantee?
3. Will it be revised when new facts arrive?
4. Does somebody use it to reduce quality? "Relax the Definition of Done to stay on the curve" destroys the information that the curve gives.

Suppose that a stakeholder asks whether twenty items will be ready in three months. The best answer shows what has been completed so far, gives a projection with its uncertainty, and offers to revise it at each Sprint Review. "Yes, we commit to it" is false certainty. "We use Scrum, so we do not forecast" is wrong too: helping to establish empirical product planning is one of the services that the Scrum Master gives to the Product Owner.

Sprints also give predictability: progress toward a Product Goal is inspected and adapted at least once every calendar month.

> **Exam trap.** Several popular measures and techniques, such as velocity or story points, do not appear in the Guide. A team may use them; an option that makes one of them mandatory is wrong.

<!-- section: product-goal-progress | objectives: 7.1.4 -->
## Continue, fulfill or abandon the Product Goal

The Product Goal is the commitment of the Product Backlog and gives the Scrum Team its long-term direction. The team pursues one at a time: it has to fulfill the current one or abandon it before it takes on the next.

Progress toward the goal is discussed at the **Sprint Review**, with stakeholders, from the results of the Sprint and the changes in the environment. In between, each Increment is a concrete step toward the goal, and Sprint Planning considers how the most important items map to it.

| What the inspection shows | Reasonable decision |
| --- | --- |
| The product moves toward the desired state, and that state is still worth reaching | **Continue**, and adapt the Product Backlog |
| The desired state is reached, although some items remain in the Product Backlog | **Fulfilled**: the remaining items are not an obligation. The team can take on the next goal |
| The goal still makes sense, but the approach does not work | **Continue** with other items: change the way, not the target |
| The market, the law or the strategy has made the goal worthless | **Abandon**, then define another one |
| Progress is slower than forecast | Inspect the reasons and the value still expected. Delay alone does not make a goal worthless |
| Stakeholders ask for a second goal in parallel | Refuse: one objective at a time. They can try to convince the Product Owner to change direction |

The Guide does not say explicitly who declares a Product Goal abandoned. It does say that the Product Owner develops the Product Goal and communicates it explicitly, so the decision naturally sits with them, informed by the Scrum Team and the stakeholders. An option where a manager, a committee or the Scrum Master decides alone does not fit this accountability.

Do not confuse the two goals:

| | Product Goal | Sprint Goal |
| --- | --- | --- |
| Artifact | Product Backlog | Sprint Backlog |
| Created by | Developed by the Product Owner | The whole Scrum Team, during Sprint Planning |
| When it loses its meaning | It is abandoned, and another can follow | The Product Owner may cancel the Sprint |

Abandoning a Product Goal does not automatically cancel the current Sprint. Ask whether the **Sprint Goal** still makes sense: if it is obsolete too, the Product Owner may cancel.

> **Exam trap.** "The Product Goal is reached when the Product Backlog is empty" is false. The goal describes a state of the product, and the Product Backlog emerges as long as the product can be improved.

<!-- section: stakeholder-collaboration | objectives: 7.1.5 -->
## Working with stakeholders

Collaboration with stakeholders is one of the activities for which the whole Scrum Team is responsible. It is not a monopoly of the Product Owner, and it does not wait for the end of the Sprint.

| Moment | How stakeholders take part | Limit |
| --- | --- | --- |
| At any time, through the Product Owner | They express needs and try to convince the Product Owner to change the Product Backlog | The Product Owner decides on the content and the order |
| Sprint Planning | The Scrum Team may invite people who can advise | Guests do not select the items or define the plan |
| During the Sprint | They answer questions, try a feature, receive an Increment before the Sprint ends | They do not add work directly to the Sprint Backlog |
| Daily Scrum | Not designed for them: it serves the Developers | It is not a status meeting |
| Sprint Review | Key stakeholders inspect the results, discuss progress toward the Product Goal and collaborate on what to do next | They do not "approve" the Increment: the review is never a gate for release |
| Sprint Retrospective | The Scrum Team inspects its own way of working | The Guide gives stakeholders no part in it |

The Sprint Review deserves the most attention. It is a **working session**: a one-way presentation followed by applause wastes the best opportunity to adapt. When stakeholders stop coming, or remain silent, the best response is to find out why and make the session useful to them, not to cancel it or replace it with a written report.

Who organizes the collaboration?

- The **Product Owner** brings the needs of the various stakeholders into the Product Backlog, and makes their decisions visible through its content and order.
- The **Developers** can speak directly with users and stakeholders to understand the need. Nothing in the Guide requires everything to pass through the Product Owner. What does pass through them is a change to the Product Backlog.
- The **Scrum Master** facilitates this collaboration as requested or needed, helps stakeholders understand the empirical approach, and removes barriers between them and the team.

Apply this to three cases:

- *Two important customers want opposite things.* The Product Owner listens to both and decides. The Scrum Master can facilitate the discussion, but does not arbitrate the content.
- *A feature is Done on day four and a customer could use it now.* It can be delivered immediately; no need to wait for the Sprint Review. The sum of the Increments is still presented there.
- *An item is missing at the Sprint Review.* It was not Done, so it could not be presented. The team says so openly.

> **Exam trap.** "Only the Product Owner may speak with stakeholders" is false, and so is "stakeholders decide the priorities at the Sprint Review". Everybody collaborates; the Product Owner orders.

<!-- section: key-points -->
## Key points

- A product delivers value to defined users; the Product Goal gives the direction, the Sprint Goal the next purpose, the Increment a usable step.
- Value is a result for users and stakeholders, not a quantity of finished items.
- The Product Owner may reorder the Product Backlog whenever they learn something. The Sprint Backlog changes only with the Developers, and the Sprint Goal stays protected.
- Only the past supports a forecast. Charts are optional aids and never replace the inspection of real results.
- One Product Goal at a time: fulfill it or abandon it before the next. An empty Product Backlog is not the criterion.
- Stakeholders influence at any time through the Product Owner and work with the team at the Sprint Review, which approves nothing and blocks no release.
