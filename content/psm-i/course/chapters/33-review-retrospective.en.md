Two events close every Sprint. The Sprint Review looks at the product with the people who care about it; the Sprint Retrospective looks at the way the Scrum Team works. Questions test who attends, what comes out of each event, which one fits a given need, and the timeboxes, which are maximums and not durations to fill.

<!-- section: sprint-review | objectives: 3.3.1 -->
## Sprint Review: inspect the outcome, decide what to adapt

The Sprint Review has a double purpose: inspect what the Sprint produced, and work out what should be adapted next. It is the second to last event of the Sprint; only the Sprint Retrospective comes after it.

| Aspect | What to remember |
| --- | --- |
| Who | The Scrum Team (Product Owner, Scrum Master and Developers) and key stakeholders |
| What is looked at | The results of the Sprint, progress toward the Product Goal, and what has changed in the environment (market, regulation, budget, competitors) |
| What the group does | Collaborates on what to do next |
| Possible effect | The Product Backlog may be adjusted to seize new opportunities |
| Timebox | Four hours at most for a one-month Sprint |

Three details decide many questions:

- **The whole Scrum Team presents.** The event does not belong to the Product Owner, and nothing says that one Developer must run it.
- **The Increment is an input, not the only subject.** If several Increments were created, their sum is presented. The discussion then moves to the Product Goal and the environment.
- **Adjusting the Product Backlog is possible, not compulsory.** The Guide says that it "may" be adjusted. A Sprint Review that confirms the current order is still a useful one.

The people who attend do not vote on the order of the Product Backlog. Stakeholders give feedback and suggest directions; the Product Owner remains accountable for the content and the order.

<!-- section: review-not-demo | objectives: 3.3.1 -->
## Working session, not a demonstration

The Guide calls the Sprint Review a working session and asks the Scrum Team not to reduce it to a presentation. The difference is the direction of the exchange.

| Demonstration only | Sprint Review |
| --- | --- |
| The team shows, the audience watches | The Scrum Team and stakeholders think together |
| Ends with applause or approval | Ends with a shared idea of what to do next |
| Looks back at what was built | Looks back, then at what changed and forward |
| The Product Backlog is not mentioned | The Product Backlog may be adjusted |

Showing the product is a normal part of the event. The mistake is to stop there.

Several other things are wrongly attached to the Sprint Review:

- **Acceptance or sign-off.** No stakeholder has to approve the Increment for it to exist. Work is part of an Increment when it meets the Definition of Done.
- **A release gate.** An Increment can be delivered before the Sprint ends, so before the Sprint Review.
- **Showing unfinished work.** An item that does not meet the Definition of Done is not presented. It goes back to the Product Backlog.
- **Evaluating people.** The event inspects the outcome of the Sprint, not the performance of each Developer.

> **Exam trap.** "The purpose of the Sprint Review is to obtain the approval of the Product Owner or the stakeholders" is false. The purpose is inspection of the outcome and adaptation of what comes next.

Example: a team that builds a booking application learns during the Sprint Review that a competitor has just launched group reservations. The attendees discuss the consequences, and the Product Owner moves a related item to the top of the Product Backlog. Nothing was "accepted" or "rejected"; the event produced an adaptation.

<!-- section: sprint-retrospective | objectives: 3.3.2 -->
## Sprint Retrospective: improve quality and effectiveness

The Sprint Retrospective exists to plan ways to increase quality and effectiveness. It is the last event: when it ends, the Sprint ends, and the next Sprint starts immediately.

The Scrum Team examines how the Sprint went from five angles:

| Subject | Example of a question the team may ask |
| --- | --- |
| Individuals | Was somebody overloaded or isolated? |
| Interactions | Did we help each other, or work in parallel without talking? |
| Processes | Where did work wait? |
| Tools | Which tool slowed us down? |
| Definition of Done | Is it still right for the quality the product needs? |

The list can vary with the domain of work. The team also looks for the assumptions that led it in the wrong direction and where they came from. It talks about what went well, which problems appeared, and how they were solved, or why they were not.

The outcome is a choice of the **most helpful changes**. Those with the greatest impact are addressed as soon as possible, and they may be added to the Sprint Backlog of the next Sprint.

> **Exam trap.** Adding an improvement to the next Sprint Backlog is an option, not an obligation. The Guide requires that the most impactful improvements be addressed quickly; it does not require one improvement item in each Sprint Backlog.

**Who attends?** The Scrum Team, so the Product Owner and the Scrum Master are part of it. An answer that reserves the event for the Developers is wrong. Stakeholders are not named as participants, unlike in the Sprint Review.

**What about the Scrum Master?** They ensure that the event takes place, stays positive and productive, and respects the timebox. They are also a member of the Scrum Team and inspect with the others. They do not decide the improvements alone, and they do not write a report for management.

The Sprint Retrospective is a formal opportunity, not the only permitted moment. A team is expected to adapt as soon as it learns something, so a serious problem found on day three should not wait for the end of the Sprint.

<!-- section: order-timeboxes | objectives: 3.3.3 -->
## Order and timeboxes of the events

Scrum has five events: the Sprint, which contains everything, and four events for inspection and adaptation inside it.

```text
Sprint (one month or less)
|-- Sprint Planning          first
|-- Daily Scrum              every working day
|-- Sprint Review            second to last
`-- Sprint Retrospective     last, concludes the Sprint
Next Sprint starts immediately
```

| Event | Maximum for a one-month Sprint | For a shorter Sprint |
| --- | --- | --- |
| Sprint | One month | Fixed length, never more than one month |
| Sprint Planning | 8 hours | Usually shorter |
| Daily Scrum | 15 minutes | **15 minutes, unchanged** |
| Sprint Review | 4 hours | Usually shorter |
| Sprint Retrospective | 3 hours | Usually shorter |

A memory aid: 8, 4, 3 in the order planning, review, retrospective.

**A timebox is a maximum.** An event can end as soon as its purpose is reached. A Sprint Retrospective that takes 90 minutes in a one-month Sprint breaks no rule; one that lasts five hours does. Nobody has to fill the time.

**The Sprint itself does not end early** because the work is finished: it has a fixed length. If the selected items are complete, the Developers can discuss further work with the Product Owner.

**Shorter Sprints.** The Guide says only that the event is usually shorter. It gives no formula. Many teams scale in proportion, so about four hours of Sprint Planning, two hours of Sprint Review and an hour and a half of Sprint Retrospective for a two-week Sprint. This is a useful estimate, not a rule of Scrum. Be careful with an answer that says the proportion is mandatory.

> **Exam trap.** The Daily Scrum does not scale with the Sprint or with the number of Developers. It is 15 minutes for a one-week Sprint and for a one-month Sprint.

<!-- section: choose-event | objectives: 3.3.4 -->
## Which event for which need

Start from the subject to inspect: the plan of the Sprint, the progress of the day, the product, or the way of working.

| Need | Event |
| --- | --- |
| Agree on why the Sprint is valuable and what to select | Sprint Planning |
| Check progress toward the Sprint Goal and adapt the plan for the next day of work | Daily Scrum |
| Get feedback from stakeholders on what was built | Sprint Review |
| Discuss a change in the market and its effect on the Product Backlog | Sprint Review |
| Talk about tension between two members, or a slow test tool | Sprint Retrospective |
| Reconsider the Definition of Done | Sprint Retrospective |
| Break down and clarify future items | No event: Product Backlog refinement is an ongoing activity |

The last line is a favorite distractor. Refinement is not one of the five events and has no timebox in the Guide.

The Sprint Review and the Sprint Retrospective are often mixed up:

| | Sprint Review | Sprint Retrospective |
| --- | --- | --- |
| Inspects | The outcome of the Sprint | How the Sprint went |
| Participants | Scrum Team and key stakeholders | Scrum Team |
| Adapts | What to do next, often the Product Backlog | Practices, tools, Definition of Done |
| Position | Second to last | Last |

<!-- section: why-not-skip | objectives: 3.3.4 -->
## Why events are regular and not skipped

Each event is a formal opportunity to inspect and adapt the artifacts, and is designed to create the transparency that this requires. When an event is not held as prescribed, that opportunity is lost. This is the reason to give in an answer, rather than "because the Scrum Master requires it".

Regularity has two further benefits. It reduces the need for meetings that Scrum does not define. Holding events at the same time and place, which the Guide presents as the ideal, also makes the calendar simpler.

Typical situations and the response consistent with the Guide:

| Situation | Response |
| --- | --- |
| "The Sprint went well, so we can drop the Sprint Retrospective." | Hold it. Inspecting what went well is part of its subject, and a short event is allowed |
| "Nothing is finished, so we cancel the Sprint Review." | Hold it. Progress toward the Product Goal and changes in the environment still have to be discussed; unfinished items are not presented |
| "The stakeholders are busy, we will send them a video." | A video does not replace the collaboration. Find a way to work with them |
| "We are late, let's use the time of the Daily Scrum to work." | Hold it. A late team needs to inspect progress and adapt its plan more, not less |
| "Let's group the Sprint Retrospectives once a quarter." | No. Each Sprint has its own, and learning would come too late |

> **Exam tip.** When an option cancels, merges or postpones an event to save time, it is almost always wrong. When an option makes an event shorter because its purpose is reached, it can be right.

<!-- section: key-points -->
## Key points

- Sprint Review: Scrum Team and key stakeholders inspect the outcome, discuss progress toward the Product Goal, and collaborate on what to do next.
- It is a working session, not only a demonstration, not an approval and not a release gate.
- Sprint Retrospective: the Scrum Team inspects individuals, interactions, processes, tools and the Definition of Done, then chooses the most helpful improvements.
- Improvements may be added to the next Sprint Backlog; this is not mandatory.
- Maximums for a one-month Sprint: 8 hours, 4 hours, 3 hours. The Daily Scrum is always 15 minutes.
- Shorter Sprints usually have shorter events, with no official formula.
- Skipping an event loses an opportunity to inspect and adapt. Ending it early once its purpose is reached is fine.
- Source: The Scrum Guide, November 2020, [scrumguides.org](https://scrumguides.org/scrum-guide.html).
