Three pillars support empiricism in Scrum: transparency, inspection and adaptation. They form a chain in which each link depends on the previous one. Five values, commitment, focus, openness, respect and courage, decide whether the chain works in real life. Questions ask which pillar or value a situation shows, which one a decision damages, and how fast a team should react to what it has learned.

<!-- section: pillar-chain | objectives: 1.2.1, 1.2.2, 1.2.3 -->
## Three pillars, one chain

```text
Transparency  -->  Inspection  -->  Adaptation
 see the facts      compare with     change the process
                    the goals        or the product
```

| If this link is missing | The next one becomes | Consequence |
| --- | --- | --- |
| Transparency | Inspection that is misleading and wasteful | People examine a false picture and draw wrong conclusions |
| Inspection | Adaptation without a basis | Changes are made by opinion or by habit |
| Adaptation | Inspection that is pointless | Problems are known and stay as they are |

So **transparency enables inspection, and inspection enables adaptation**. The order isn't interchangeable, and a question that describes a failure usually asks for the first link that broke. If a team studies a progress report whose figures are false, the root of the problem is transparency, even though the scene takes place during an inspection.

Scrum's events work because they implement the three pillars. The four events contained in the Sprint are formal moments to inspect and adapt, and they are designed to enable the transparency that this requires.

<!-- section: transparency | objectives: 1.2.1 -->
## Transparency

The process as it emerges, and the work itself, have to be visible both **to those who do the work and to those who receive it**. Two audiences, not one: a board that only the Developers can read, or a report that only managers receive, isn't enough.

Important decisions in Scrum depend on how the state of the three artifacts is perceived. If that perception is wrong, the decisions lose value and increase risk. Each artifact therefore carries a commitment, against which progress can be measured:

| Artifact | Commitment | What people can see thanks to it | Example of low transparency |
| --- | --- | --- | --- |
| Product Backlog | Product Goal | Where the product is going and what comes first | A second, private list of work kept by a sales manager |
| Sprint Backlog | Sprint Goal | Why this Sprint matters and how the work is going | A plan written on the first day and never updated |
| Increment | Definition of Done | What is really finished | Items called "done, except for testing" |

The Definition of Done is the most frequent example: it gives everyone the same understanding of what was completed. Without it, "done" can mean "written" to one person and "ready for customers" to another.

What transparency requires in practice:

- **Common understanding**: the same words mean the same thing to everyone who inspects.
- **Current information**: the Sprint Backlog is a real-time picture, updated throughout the Sprint as the team learns more.
- **One source**: the Product Backlog is the single source of the work the Scrum Team undertakes.
- **Bad news included**: a risk that is known but not mentioned makes the artifact false.

**Worked example.** A Product Owner tells stakeholders that a payment feature is complete. The Developers know that its security checks, required by the Definition of Done, haven't been carried out. The stakeholders decide to announce the feature to customers.

| Question | Answer |
| --- | --- |
| Which pillar failed first? | Transparency: the perceived state of the Increment was wrong |
| What was the effect on the decision? | It increased risk: a public promise was based on unfinished work |
| What should have happened? | The item isn't part of the Increment, isn't shown at the Sprint Review and returns to the Product Backlog |

> **Exam trap.** Transparency isn't the same as publishing more reports. An artifact can be available to everyone and still have low transparency if people understand it differently or if it is out of date.

<!-- section: inspection | objectives: 1.2.2 -->
## Inspection

Two things are inspected: **the Scrum artifacts** and **the progress toward agreed goals**. The purpose is to detect undesirable variances or problems. Inspection has to be frequent and diligent, and Scrum gives it a cadence through its five events:

| Event | What is mainly inspected | What can be adapted |
| --- | --- | --- |
| Sprint | Progress toward the Product Goal, at least every calendar month | The direction of the next Sprint |
| Sprint Planning | The most important Product Backlog items and how they relate to the Product Goal; past performance, capacity, Definition of Done | The selection of work, the Sprint Goal, the Sprint Backlog |
| Daily Scrum | Progress toward the Sprint Goal | The Sprint Backlog and the upcoming work |
| Sprint Review | The outcome of the Sprint, progress toward the Product Goal, changes in the environment | The Product Backlog, what to do next |
| Sprint Retrospective | Individuals, interactions, processes, tools and the Definition of Done | The way the team works |

The Guide counts in two ways, and both are right: **five events** when the Sprint is included, **four formal events** for inspection and adaptation *within* the Sprint, which contains them.

How often is enough? The events set a minimum rhythm, not a maximum. Developers often meet during the day to discuss their work in more detail, and an Increment can be examined as soon as it exists. In the other direction, skipping an event removes an opportunity to inspect, even if the team feels that everything is going well.

Who inspects? The people involved in the event: Developers in the Daily Scrum, the Scrum Team with stakeholders in the Sprint Review, the Scrum Team in the Sprint Retrospective. Scrum has no inspector outside the team, and inspection isn't an evaluation of individuals by a manager.

> **Exam trap.** The Daily Scrum inspects progress toward the *Sprint Goal*, not the activity of each person and not the Product Goal. A round of reports to the Scrum Master or to a manager is a status meeting, whatever its name.

> **Exam trap.** Inspection depends on transparency. Adding more inspections to a situation where the information is false doesn't help; making the artifact truthful comes first.

<!-- section: adaptation | objectives: 1.2.3 -->
## Adaptation

Adaptation is required in two cases: an aspect of the **process** goes beyond acceptable limits, or the resulting **product** is unacceptable. What has to be adjusted is then the process being applied or the materials being produced.

**How quickly?** As soon as possible, to limit further deviation. The Guide expects a Scrum Team to adapt "the moment it learns anything new through inspection" (The Scrum Guide, 2020). An event is a guaranteed opportunity, not a date to wait for:

| What the team learns | Reaction in line with Scrum | Reaction that comes too late |
| --- | --- | --- |
| On day three, a library doesn't work with the product | Developers replan that day and, if scope is affected, talk with the Product Owner | Mention it at the Sprint Review |
| Defects come from a missing check | Improve the way of working at once | Collect such ideas and handle them once a quarter |
| A stakeholder shows that a planned item has lost its value | The Product Owner reorders the Product Backlog now | Wait for the next Sprint Planning to change the order |
| The Retrospective reveals a very harmful habit | Address the most impactful improvements as soon as possible, possibly through the next Sprint Backlog | Write minutes that nobody uses |

Adapting quickly has limits: during a Sprint, no change is made that would endanger the Sprint Goal, and quality doesn't decrease. The team adapts the *plan* and may renegotiate scope with the Product Owner; it doesn't abandon the objective or the Definition of Done to go faster.

**What makes adaptation harder?** The Guide names one cause: the people involved aren't **empowered** or **self-managing**. If Developers need the approval of a manager to change their plan, the lesson of the morning is applied days later, or never.

| Obstacle | Better response |
| --- | --- |
| Every change of plan has to be validated by a department head | Give the decision back to the Developers; the Scrum Master helps the organization understand why |
| The team waits for the Scrum Master to say what to do | The Scrum Master coaches the team in self-management |
| Improvements are identified but no one acts on them | Choose the most helpful ones and make them visible, for example in the next Sprint Backlog |

> **Exam trap.** "The team should wait for the next Sprint Retrospective to change its way of working" is false. The Retrospective guarantees a regular moment to plan improvements; it doesn't reserve them.

> **Exam tip.** To identify the pillar in a scenario, look at the verb: *show, share, make visible* point to transparency; *examine, compare, review* point to inspection; *change, adjust, reorder* point to adaptation.

<!-- section: five-values | objectives: 1.3.1 -->
## The five values

Successful use of Scrum depends on people becoming more proficient in living five values. Match each one with its precise behavior, because the options often exchange the descriptions:

| Value | Behavior described by the Guide | Example |
| --- | --- | --- |
| **Commitment** | The team commits to achieving its goals and to supporting one another | A Developer leaves their own item to help a colleague whose work is essential to the Sprint Goal |
| **Focus** | Attention goes first to the work of the Sprint, to progress as well as possible toward the goals | The team declines to start an unrelated request during the Sprint |
| **Openness** | The team *and its stakeholders* are open about the work and its challenges | The team says at the Sprint Review that performance is worse than expected |
| **Respect** | Members see each other as capable, independent people, and those they work with see them that way too | A senior Developer lets a colleague solve a problem in their own way |
| **Courage** | Members do the right thing and work on tough problems | A Developer tells an impatient director that an item doesn't meet the Definition of Done |

Details that decide close questions:

- **Commitment concerns goals**, not a volume of work. The items selected for a Sprint are a forecast; working overtime to finish all of them isn't what the value asks for. Scrum Teams work at a sustainable pace.
- **Openness includes stakeholders.** It is the value closest to transparency, but one is a behavior of people and the other a property of the process and the work.
- **Respect also comes from outside**: the people with whom the Scrum Team works are concerned.
- **Courage isn't recklessness.** Delivering untested work to keep a date isn't courage; refusing to call it Done is.

> **Exam trap.** Trust, transparency, simplicity, communication, quality and collaboration sound like values, but they aren't among the five. Trust is a *result* of living the values, and transparency is a pillar.

When a scenario seems to show two values, look for the emphasis. "The Developers admit that they underestimated the work" stresses telling the truth about difficulties: openness. "The Developers agree to replace the oldest, most fragile component" stresses facing a hard problem: courage.

<!-- section: values-pillars-trust | objectives: 1.3.2 -->
## How the values support the pillars

The values give direction to the team's work, actions and behavior. The decisions made, the steps taken and the way Scrum is used should reinforce them, never undermine them. Team members discover and explore them while working with the events and artifacts; it isn't a charter to sign before the first Sprint.

When the Scrum Team and the people it works with embody these values, the three pillars come to life and **build trust**. The direction matters: values, then living pillars, then trust.

The Guide doesn't assign a value to each pillar. The links below are a reasoning aid, not a list to memorize:

| Pillar | What people have to do | Values at work |
| --- | --- | --- |
| Transparency | Show real progress, including failures | Openness, courage; respect, so that bad news isn't punished |
| Inspection | Look honestly at results and at the way of working | Openness, respect, focus on the goals |
| Adaptation | Change direction, give up an idea, tackle the real cause | Courage, commitment to the goals |

A team can hold every event and maintain every artifact and still get little from Scrum. If people are blamed for bad news, problems stop appearing on the board; the inspections that follow are based on an incomplete picture. The rules are respected, the pillars are empty.

Learn to spot the decisions that weaken the values:

| Decision | What it weakens | Better decision |
| --- | --- | --- |
| Publish a ranking of Developers by number of items finished | Respect, and commitment to supporting one another | Look at the team's progress toward its goals |
| Ask the team to hide a serious defect from stakeholders before the Sprint Review | Openness, then transparency | Present the real situation and decide together what to do next |
| Give each Developer a separate project during the Sprint | Focus | Work together on one Sprint Goal |
| Lower the Definition of Done for one Sprint to please a customer | Courage, and the transparency of the Increment | Keep it, and renegotiate scope with the Product Owner |
| Have the Scrum Master correct the Developers' technical choices | Respect for capable people, and self-management | Let the Developers decide how, and coach them if they ask for help |

> **Exam tip.** If the question asks for the best reaction to a conflict or to pressure, eliminate the options that hide information, blame one person or lower quality. The remaining option generally makes the problem visible and leaves the decision with the people who are accountable.

<!-- section: key-points -->
## Key points

- Transparency enables inspection; inspection enables adaptation. Without the first, inspection misleads; without the last, it is pointless.
- Transparency serves those who do the work and those who receive it, and is about the real state of the three artifacts.
- What is inspected: the artifacts and progress toward agreed goals, frequently and diligently, with five events for cadence.
- Adapt as soon as possible, not at the next event; adaptation is harder when people aren't empowered or self-managing.
- Five values: commitment (goals and mutual support), focus (work of the Sprint), openness (stakeholders included), respect (capable, independent people), courage (right thing, tough problems).
- Living the values brings the pillars to life and builds trust.
