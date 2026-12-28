The Sprint Backlog is the plan of the Sprint, made by the Developers for themselves. Its commitment, the Sprint Goal, stays stable while the plan around it changes. Most questions of this chapter turn on that contrast: what is fixed, what moves, and who decides.

<!-- section: three-components | objectives: 4.2.1 -->
## Three components, three questions

| Component | Question | Origin |
| --- | --- | --- |
| Sprint Goal | **Why** is this Sprint valuable? | Defined by the whole Scrum Team in Sprint Planning |
| Selected Product Backlog items | **What** can be Done this Sprint? | Selected by the Developers, through discussion with the Product Owner |
| Actionable plan for delivering the Increment | **How** will the work get done? | Made by the Developers alone |

The three components match the three topics of Sprint Planning, in the same order. If you know one list, you know the other.

A frequent distractor is an incomplete definition, for example "the Sprint Backlog is the list of items selected for the Sprint". Without the Sprint Goal and the plan, it is only one third of the artifact. Another is an additional component: the Definition of Done is not part of the Sprint Backlog, even though the plan must lead to an Increment that meets it.

The plan often breaks the selected items into pieces of work of one day or less. The Guide presents this as a frequent way to do it, not as an obligation, and leaves the method to the Developers.

> **Exam trap.** Do not confuse the Product Goal and the Sprint Goal. The Product Goal is in the Product Backlog; the Sprint Goal is in the Sprint Backlog.

<!-- section: ownership | objectives: 4.2.2 -->
## Who owns the plan

The Guide describes the Sprint Backlog as a plan by the Developers and for the Developers. Creating it is one of their permanent accountabilities, and so is adapting it each day toward the Sprint Goal.

| Person | What they do with the Sprint Backlog | What they do not do |
| --- | --- | --- |
| Developers | Create it, update it, decide how the work is done and by whom | Wait for somebody to assign the tasks |
| Product Owner | Discusses the selection, clarifies items, negotiates scope | Add work to it without the agreement of the Developers |
| Scrum Master | Helps the team focus, coaches, causes impediments to be removed | Assign tasks, or keep the Sprint Backlog up to date for the Developers |
| Managers and stakeholders | Can see it when the team shares it, and talk to the Product Owner about needs | Change it or allocate people |

A Product Owner or a Scrum Master who actively works on items of the Sprint Backlog takes part in the Daily Scrum as a Developer. This does not give them an additional right over the plan.

**Inside the Developers**, nobody holds a special position. Even if one person knows a subject best, the Developers decide together who does what.

> **Exam trap.** "The Scrum Master updates the Sprint Backlog after each Daily Scrum" describes a project coordinator. In Scrum the Developers update their own plan.

<!-- section: detail-updates | objectives: 4.2.2 -->
## How detailed, and when it changes

**Level of detail.** The Sprint Backlog needs enough detail for the Developers to inspect their progress in the Daily Scrum. That is the criterion to look for in the options. There is no minimum number of tasks and no obligation to estimate hours.

**Visibility.** It is a highly visible, real-time picture of the work planned to reach the Sprint Goal. A Sprint Backlog that is updated only at the end of the week is no longer transparent, and the Daily Scrum then inspects an old state.

**Updates.** It changes throughout the Sprint, as more is learned.

| Moment | What happens |
| --- | --- |
| Sprint Planning | The Sprint Goal is set before the event ends; items are selected; the plan starts |
| Daily Scrum | Progress toward the Sprint Goal is inspected and the Sprint Backlog adapted as necessary |
| Any other time of the day | The Developers can meet and adjust the plan |
| When the work is not what was expected | Scope is negotiated with the Product Owner |
| End of the Sprint | Items that do not meet the Definition of Done return to the Product Backlog |

The plan does not have to be complete at the end of Sprint Planning: since it is updated as the team learns, new work can appear on day four, and other work can disappear. That is normal behavior in complex work, not a planning failure.

> **Exam trap.** "The Sprint Backlog is frozen after Sprint Planning" is false. What must not be endangered is the Sprint Goal.

<!-- section: sprint-goal | objectives: 4.2.3 -->
## The Sprint Goal: commitment, focus and flexibility

The Sprint Goal is the **single objective** of the Sprint. It plays three parts that seem to conflict and in fact support each other.

| Part | What it means | What it does not mean |
| --- | --- | --- |
| Commitment | The Developers commit to the Sprint Goal | They promise to finish every selected item |
| Focus | One objective creates coherence, so people work together rather than on separate initiatives | Each Developer has their own goal |
| Flexibility | The exact work needed to reach the goal can change | The goal itself is rewritten every week |

The combination works because the goal describes a result and not a list of tasks. As long as the result is stable, the way to get there can be adapted.

**Who creates it, and when?** The whole Scrum Team, during Sprint Planning. The Product Owner proposes how the product could gain value; the team then defines the goal together. It must be final before Sprint Planning ends, and it is then added to the Sprint Backlog.

| Weak Sprint Goal | Why it is weak | Better |
| --- | --- | --- |
| "Finish items 12, 15, 18 and 21" | A list: no reason, no room to adapt | "Customers can pay by card without calling us" |
| "Payment, plus the new report, plus the server upgrade" | Three objectives, so no focus | Choose the one that matters most |
| "Work hard and improve quality" | Nothing can be inspected | "Card payments are confirmed in the application" |

These examples are ours; the Guide gives no template for wording a goal.

**Commitment and forecast.** The Developers select what they think they can complete. The better they know their past performance, their capacity and their Definition of Done, the more confident they can be. The selection still remains a forecast. If the Sprint Goal is reached and one selected item is not Done, the commitment was honored.

> **Exam trap.** An option such as "the Developers commit to completing all the items of the Sprint Backlog" is attractive and wrong. The commitment of the Sprint Backlog is the Sprint Goal.

<!-- section: work-differs | objectives: 4.2.4 -->
## When the work is different from the plan

If the work turns out to be different from what the Developers expected, they collaborate with the Product Owner to **negotiate the scope** of the Sprint Backlog, within the Sprint and **without affecting the Sprint Goal**.

Go through the questions in this order:

```text
1. Can the Sprint Goal still be reached by changing only the plan (how)?
     yes: the Developers adapt the plan themselves
2. Does the scope of the selected items have to change (what)?
     yes: the Developers negotiate it with the Product Owner, the Sprint Goal stays
3. Has the Sprint Goal become obsolete (why)?
     yes: the Product Owner, and nobody else, may cancel the Sprint
```

| Situation | What to do |
| --- | --- |
| A technical approach fails; another exists | The Developers change the plan. No permission is needed |
| An item is twice as large as expected, and part of it is not necessary for the goal | Negotiate a smaller scope with the Product Owner |
| The team discovers work that is indispensable to the goal | Add it to the Sprint Backlog; discuss with the Product Owner if the scope is affected |
| All the items are Done with three days left | The Developers and the Product Owner agree on further useful work. The Sprint keeps its length |
| A stakeholder asks for an urgent item | They talk to the Product Owner. It enters the Sprint only if the Developers agree and the Sprint Goal is not endangered |
| The Developers think that they will not finish everything | Say so at once, and renegotiate. Do not wait for the Sprint Review |
| The Sprint Goal has no more value after a change in the law | The Product Owner can cancel the Sprint |

Four answers are regularly offered and wrong:

- **Extend the Sprint.** Its length is fixed.
- **Lower the Definition of Done** to finish in time. Quality does not decrease during the Sprint.
- **Cancel the Sprint because it is late.** Only an obsolete Sprint Goal justifies cancellation. Being late does not make a goal obsolete.
- **Ask the Scrum Master to decide.** They can help the conversation, but the scope is discussed between the Developers and the Product Owner.

> **Exam tip.** In a scenario, underline the Sprint Goal first. The right option usually protects it, keeps quality intact, and leads the Developers to talk to the Product Owner.

Example: a team's Sprint Goal is "patients can book an appointment online". Midway, the calendar component proves slower to integrate than expected. The Developers propose to keep booking and leave out the color themes that were in the same item. The Product Owner agrees, and the themes return to the Product Backlog as a separate item. The scope changed, and the goal and the quality did not.

<!-- section: key-points -->
## Key points

- Sprint Backlog = Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how).
- It is made by the Developers and for the Developers. Nobody else assigns the work or updates the plan for them.
- Enough detail to inspect progress in the Daily Scrum; updated throughout the Sprint.
- The Sprint Goal is the single objective, created by the Scrum Team and final before Sprint Planning ends.
- The Developers commit to the Sprint Goal; the selected items are a forecast.
- Unexpected work: adapt the plan, negotiate the scope with the Product Owner, keep the Sprint Goal and the quality.
- Never extend the Sprint. Only the Product Owner can cancel it, and only if the Sprint Goal is obsolete.
- Source: The Scrum Guide, November 2020, [scrumguides.org](https://scrumguides.org/scrum-guide.html).
