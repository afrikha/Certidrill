The Sprint is the event that contains all the others and gives Scrum its rhythm. Questions about it are often short and test exact rules: how long it can last, what can change once it has started, who can cancel it and why. This chapter follows [The Scrum Guide, November 2020](https://scrumguides.org/scrum-guide.html) and says so when a common practice goes beyond it.

<!-- section: sprint-container | objectives: 3.1.1 -->
## A container for all the work

Scrum has five events: the Sprint, and four events inside it that inspect and adapt.

```text
Sprint (one month or less, fixed length)
|-- Sprint Planning          starts the Sprint
|-- Daily Scrum              every working day
|-- (work on the Increment, refinement as needed)
|-- Sprint Review            second to last event
`-- Sprint Retrospective     concludes the Sprint
Next Sprint                  starts immediately
```

Everything needed to reach the Product Goal happens **within** Sprints. Planning, verification, refinement and improvement are not done "between" two Sprints, because there is nothing between two Sprints.

The purpose of the Sprint is to turn ideas into value at a regular pace. It guarantees that progress toward the Product Goal is inspected, and the direction adapted, at least once every calendar month. That is what makes Scrum predictable: not a promise about the content, but a guaranteed moment of inspection. Each Sprint can also be thought of as a short project, with a goal, a plan and a usable result.

> **Exam trap.** The Sprint is itself an event. To "How many events does Scrum define?", the answer is five. "Four" counts only the events for inspection and adaptation that take place inside the Sprint.

<!-- section: sprint-length | objectives: 3.1.1 -->
## Length and succession

| Rule | Detail |
| --- | --- |
| Maximum length | One month. Shorter is allowed; the Guide sets no minimum |
| Fixed length | The Sprint does not get longer because work is unfinished, nor end early because the selected items are Done |
| Next Sprint | Starts immediately after the previous one ends |
| End of the Sprint | The Sprint Retrospective concludes it |

Consequences to apply in scenarios:

- **Unfinished work does not extend a Sprint.** An item that does not meet the Definition of Done goes back to the Product Backlog for future consideration. It does not enter the next Sprint automatically: the Product Owner orders the list again and a new Sprint Planning takes place.
- **Items finished early do not end a Sprint.** The Developers can take up more work with the Product Owner, or improve what exists, as long as the Sprint Goal is safe.
- **No pause.** A "stabilization week" or a "planning week" between Sprints does not exist in Scrum.
- **No special Sprint.** "Sprint Zero", "hardening Sprint" and "release Sprint" are not in the Guide. Each Sprint, including the first, is expected to produce a valuable, useful Increment.

May a team change its Sprint length? The Guide asks for a fixed length for consistency, with a one-month limit, and says that shorter Sprints can be employed. Moving from four weeks to two for **future** Sprints is thus compatible with it, for example after a Sprint Retrospective. Stretching the current Sprint is not.

> **Exam trap.** "The Sprint ends when all the items are Done" and "the Sprint ends when the Product Owner accepts the Increment" are both false. The Sprint ends when its time is over.

<!-- section: changes-during-sprint | objectives: 3.1.2 -->
## What may change during the Sprint

Four rules apply while the Sprint is running:

| Rule | Reading |
| --- | --- |
| No change may endanger the Sprint Goal | Changes are possible; the goal is the limit |
| Quality does not decrease | The Definition of Done is not relaxed to save time |
| The Product Backlog is refined as needed | Refinement is continuous and is not a sixth event |
| Scope may be clarified and renegotiated with the Product Owner as the team learns | The selected items are not a contract |

A Sprint is therefore neither frozen nor open to anything. The table separates the usual cases:

| Event during the Sprint | Allowed? | Why |
| --- | --- | --- |
| Developers add work they discovered on the second day | Yes | The Sprint Backlog is updated throughout the Sprint |
| An item proves larger than expected; Developers and the Product Owner agree to reduce its scope | Yes | Scope is negotiable while the goal is preserved |
| An item is replaced by another that serves the Sprint Goal better | Yes, negotiated with the Product Owner | Same rule |
| A stakeholder asks for an unrelated feature that would take half the capacity | Not if it threatens the goal; the request goes to the Product Owner | The Sprint Goal is protected |
| The team skips part of the Definition of Done to finish every item | No | Quality does not decrease |
| The Product Owner reorders items of the Product Backlog that are not in the Sprint | Yes | The Product Backlog is always emergent |
| A manager adds an item directly to the Sprint Backlog | No | The Sprint Backlog is a plan by and for the Developers |

When time is short, the variable that gives way is **scope**: neither the length of the Sprint nor quality moves.

> **Exam trap.** "Once Sprint Planning is over, the Sprint Backlog can no longer change" is false. What is protected is the Sprint Goal, not the list of items or tasks.

<!-- section: sprint-cancellation | objectives: 3.1.3 -->
## Cancelling a Sprint

There is one reason and one person:

- **Reason**: the Sprint Goal has become obsolete. It no longer makes sense to reach it, for instance because the market, the regulation or the company's direction has changed.
- **Authority**: only the Product Owner. Others may influence the decision, stakeholders and Developers included, but not take it.

The Guide says that a Sprint "could" be cancelled in this case: it is a possibility, not an obligation.

| Situation | Cancel? | Reason, or what to do instead |
| --- | --- | --- |
| The law that the Sprint Goal was meant to satisfy has been repealed | Possible, by the Product Owner | Nothing else is required: the goal is obsolete |
| The company stops the service that the Sprint was improving | Possible, by the Product Owner | Same case: reaching the goal no longer has value |
| The Developers realize that they cannot finish all the items | No | Renegotiate the scope with the Product Owner, keep the goal |
| Two Developers are ill | No | Adapt the plan |
| A director wants another feature first | No, unless the goal is now obsolete; the director cannot cancel | Convince the Product Owner |
| The Scrum Master finds the Sprint badly organized | No | Discuss it, and use the Sprint Retrospective |
| All the items are Done before the end | No | Continue toward the Product Goal |

A difficult goal is not an obsolete goal. If the goal still has value but looks out of reach, the team inspects, adapts and does the most useful work it can.

The 2020 Guide does not describe the steps that follow a cancellation. The other rules remain valid: only work that meets the Definition of Done belongs to an Increment, other items return to the Product Backlog, and a new Sprint starts. Be careful with answers that present a detailed cancellation procedure as a rule of Scrum.

> **Exam trap.** Wrong options often give the authority to the Scrum Master, to the Developers, or to "the Scrum Team by consensus". The right answer names the Product Owner alone.

<!-- section: longer-shorter-sprints | objectives: 3.1.4 -->
## Longer or shorter Sprints

One month is a maximum, not a recommendation. The choice is a trade-off that follows from empiricism: the longer the horizon, the more the team relies on assumptions it has not checked.

| Aspect | Longer Sprint (up to one month) | Shorter Sprint |
| --- | --- | --- |
| Sprint Goal | More likely to become invalid before the end | More likely to remain relevant |
| Complexity | May rise | Better contained |
| Risk | May increase | Limited to a smaller amount of time, cost and effort |
| Learning | Fewer cycles of inspection and adaptation | More cycles in the same period |
| Events | Up to the maximum timeboxes | Sprint Planning, Review and Retrospective are usually shorter |
| Daily Scrum | 15 minutes | 15 minutes, unchanged |

Shorter is not always better. The Sprint must be long enough for the team to complete significant work and produce a usable Increment. The reasoning to apply is this one:

| The situation says... | It argues for... |
| --- | --- |
| The market changes every few weeks; Sprint Goals are often outdated | Shorter Sprints |
| The team wants to limit the money at risk on an uncertain idea | Shorter Sprints |
| The team wants feedback from stakeholders more often | Shorter Sprints |
| The team wants six-week Sprints because its items are large | Not allowed. Keep one month or less and break the items down |
| The team never finishes its items and wants to extend each Sprint by a few days | Not allowed. Select less, and make items smaller through refinement |

Worked example. A team of eight at a logistics company uses one-month Sprints. Twice in a row, a competitor's announcement made the goal useless in the third week. The Product Owner had the right to cancel each time, but cancellation treats the symptom. Two-week Sprints would reduce the chance of an obsolete goal and the amount of work lost when it happens.

> **Exam tip.** If a question links Sprint length to risk, look for the answer that speaks of **limiting risk and creating more learning cycles**. Answers about "more pressure on the Developers" or "higher productivity" do not come from the Guide.

<!-- section: key-points -->
## Key points

- The Sprint contains all the other events, lasts one month or less and has a fixed length.
- The next Sprint starts as soon as the previous one ends: no gap, no Sprint Zero.
- During the Sprint, the Sprint Goal and quality are protected; the scope can be renegotiated with the Product Owner.
- Unfinished items return to the Product Backlog; they neither extend the Sprint nor roll over automatically.
- Only the Product Owner can cancel a Sprint, and only an obsolete Sprint Goal justifies it.
- Shorter Sprints mean more learning cycles and less at risk; an overly long horizon threatens the validity of the goal.
