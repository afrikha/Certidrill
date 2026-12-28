Sprint Planning creates the plan of the Sprint, and the Daily Scrum keeps it alive. Both are often confused with traditional meetings: a planning session where a manager distributes work, and a status meeting where each person reports. This chapter separates them from those habits, using [The Scrum Guide, November 2020](https://scrumguides.org/scrum-guide.html).

<!-- section: planning-topics | objectives: 3.2.1 -->
## Sprint Planning: why, what, how

Sprint Planning starts the Sprint. The entire Scrum Team collaborates on the plan, around three topics:

| Topic | Question | Who mainly contributes | Outcome |
| --- | --- | --- | --- |
| One: **why** | Why is this Sprint valuable? | The Product Owner proposes how to increase the product's value; the whole Scrum Team defines the goal | The Sprint Goal |
| Two: **what** | What can be Done this Sprint? | Developers select, through discussion with the Product Owner | The selected Product Backlog items |
| Three: **how** | How will the chosen work get done? | Developers only | The plan for delivering the Increment |

The three outcomes together form the **Sprint Backlog**: Sprint Goal, selected items and plan.

Points that questions rely on:

- The **Sprint Goal must be final before Sprint Planning ends**. It can be refined during the event, since topic two may bring new information, but the team does not leave without one.
- The Sprint Goal tells **stakeholders** why the Sprint is valuable. A list such as "finish items 14, 15 and 19" does not do that.
- Items may be **refined during Sprint Planning**. This improves understanding and confidence. Refinement before the event helps too, but the Guide does not require a separate refinement meeting.
- The plan is often made by splitting items into work of **one day or less**. This is a frequent practice, not an obligation: the Developers choose how they plan.
- The plan does not need to be complete. The Sprint Backlog must have enough detail to inspect progress at the Daily Scrum, and it is updated during the whole Sprint.

The event is limited to **eight hours for a one-month Sprint**. It is usually shorter for shorter Sprints. The Guide gives no proportional formula: do not turn "usually shorter" into "exactly four hours for two weeks".

> **Exam trap.** The timebox is a maximum, not a target. If the Sprint Goal and a sufficient plan exist after three hours, Sprint Planning can end.

<!-- section: planning-decisions | objectives: 3.2.2 -->
## Who decides what in Sprint Planning

| Decision or action | Who |
| --- | --- |
| Making sure that attendees are ready to discuss the most important items and their link to the Product Goal | Product Owner |
| Proposing how the product could gain value in this Sprint | Product Owner |
| Defining the Sprint Goal | The whole Scrum Team |
| Selecting the items | Developers, through discussion with the Product Owner |
| Judging how much work is realistic | Developers |
| Deciding how the work is done | Developers, at their sole discretion |
| Inviting other people to give advice | The Scrum Team |
| Ensuring that the event takes place, is productive and stays within the timebox | Scrum Master |

**How much to select?** Developers forecast. Their confidence grows with three pieces of knowledge: their past performance, their upcoming capacity and their Definition of Done. The Guide names no unit and no technique. Story points, velocity and planning games are possible practices, never requirements.

**Forecast or commitment?** The commitment is the Sprint Goal. The set of selected items is a forecast: the team may find out that reaching the goal takes different work.

**Who attends?** The entire Scrum Team. In addition, it may invite people to provide advice, such as a security specialist, a lawyer or a member of another team. Guests advise; they do not select items and do not set the goal.

| Statement | Verdict |
| --- | --- |
| The Product Owner tells the Developers how many items to take | False: Developers select, in discussion with the Product Owner |
| The Scrum Master assigns the items at the end of Sprint Planning | False: the team decides internally who does what |
| A domain expert from outside the team may attend | True, if the Scrum Team invites them, to give advice |
| The Product Owner writes the Sprint Goal alone and announces it | False: they propose the value; the Scrum Team defines the goal |
| Sprint Planning cannot start until every item is estimated in points | False: no such condition exists |
| The Scrum Team may refine items during Sprint Planning | True |

> **Exam trap.** The Product Owner says: "Everything at the top of the list must fit in this Sprint." The order is theirs, the quantity is not. The Developers explain what they can forecast, and the discussion turns to the scope or the choice of items that best serve the Sprint Goal.

<!-- section: planning-example | objectives: 3.2.1, 3.2.2 -->
## A worked example of Sprint Planning

A team of six Developers works on a booking application for a medical center, with two-week Sprints.

1. **Why.** The Product Owner explains that many patients miss their appointments and that reducing absences would add the most value now. The Scrum Team agrees on a goal: "Patients can confirm or cancel an appointment without calling."
2. **What.** The Developers look at the ordered items. One of them will be on leave for four days, and the last Sprint showed that verification takes longer than they thought. They select four items instead of six. The Product Owner splits one with them and leaves its less useful half in the Product Backlog.
3. **How.** The Developers break the first items into pieces of a day or less and outline the rest. A security specialist, invited by the team, advises on the confirmation link. The Developers choose the solution.

What is the state at the end? There is a finalized Sprint Goal, a forecast of four items and an initial plan. The Sprint Backlog exists and can already evolve.

Now change one element. On the fourth day, the Developers find that the messaging service they planned to use is unsuitable. They change the plan themselves. If the scope of an item must also change, they negotiate it with the Product Owner. The Sprint Goal stays the same.

<!-- section: daily-scrum | objectives: 3.2.3 -->
## The Daily Scrum

| Aspect | Rule |
| --- | --- |
| Purpose | Inspect progress toward the Sprint Goal and adapt the Sprint Backlog as needed |
| Outcome | An actionable plan for the next day of work |
| For whom | The Developers |
| Length | 15 minutes, whatever the length of the Sprint |
| Frequency | Every working day of the Sprint |
| Time and place | The same each day, to reduce complexity |
| Format | Chosen by the Developers |

**Who takes part?** The Developers. The Product Owner or the Scrum Master takes part **as a Developer** if they are actively working on Sprint Backlog items. Otherwise, the Guide gives them no part in the event; it does not forbid their presence either.

**Who runs it?** The Guide names no leader. The Scrum Master ensures that it takes place and stays within its timebox, and can teach the Developers how to do so. The event does not depend on the Scrum Master's presence.

**Which format?** Any structure or technique works if two conditions are met: the focus is progress toward the Sprint Goal, and a usable plan for the next day comes out of it. The three questions ("what did I do yesterday, what will I do today, what blocks me?") are no longer in the Guide. A team may use them; nobody can impose them.

The expected benefits are better communication, impediments identified early, quick decisions and, as a result, fewer other meetings.

| Situation | Assessment |
| --- | --- |
| Developers discuss the board from right to left, item by item | Fine, if the focus stays on the Sprint Goal |
| Each Developer reports to the Scrum Master, who takes notes | A status meeting. The Developers should be planning with each other |
| The team holds it three times a week because "little changes" | Not Scrum: it is held every working day |
| The two-week Sprint leads the team to cut it to seven minutes by rule | The 15-minute timebox does not depend on the Sprint length, though a Daily Scrum may end once its purpose is met |
| A detailed technical debate starts after five minutes | The people concerned can continue it after the event |
| The Product Owner, who does not work on Sprint Backlog items, uses it to add new work | Not its purpose. A change of scope is a negotiation with the Developers, for which the event is not designed |

> **Exam trap.** "The Scrum Master must attend the Daily Scrum" is false. "The Scrum Master ensures that the Daily Scrum takes place" is true. The two sentences are frequently placed side by side.

> **Exam trap.** The Daily Scrum inspects progress toward the **Sprint Goal**, not toward the Product Goal and not the activity of each person. Progress toward the Product Goal is discussed at the Sprint Review.

<!-- section: adapting-outside-daily | objectives: 3.2.4 -->
## Adapting the plan outside the Daily Scrum

The Daily Scrum is a guaranteed minimum, not the only permitted moment. Developers may adjust their plan at any time, and often meet during the day to discuss details or replan the rest of the Sprint. This agrees with a general rule of Scrum: a team is expected to adapt as soon as inspection teaches it something new.

| Discovery | When to react |
| --- | --- |
| At 11:00, a Developer sees that an approach will not work | At once, with the colleagues concerned. No need to wait for the next morning |
| An impediment stops two people | Raise it immediately; the Daily Scrum is not a queue for problems |
| The scope of an item must change to protect the Sprint Goal | As soon as possible, by negotiating with the Product Owner |
| The plan for the last three days needs rebuilding | In a separate discussion, for as long as the Developers need |

Conversely, these other conversations do not make the Daily Scrum useless. It remains the regular moment when all the Developers look at the same goal together. Removing it because "we talk all day" gives up a formal opportunity to inspect and adapt.

| Aspect | Daily Scrum | Other discussions during the day |
| --- | --- | --- |
| Status in Scrum | Formal event | Not an event |
| When | Every working day, same time and place | When needed |
| Duration | 15 minutes | No timebox in the Guide |
| Focus | Progress toward the Sprint Goal, plan for the next day | Details, replanning, specific problems |
| Participants | Developers | Whoever is useful |

> **Exam tip.** If a question asks **when** the Developers may update the Sprint Backlog, the answer is "throughout the Sprint, as they learn more", not "during the Daily Scrum" and not "at the next Sprint Planning".

<!-- section: key-points -->
## Key points

- Sprint Planning answers why (Sprint Goal), what (selected items) and how (plan); together they form the Sprint Backlog.
- The Product Owner proposes value, the whole Scrum Team defines the Sprint Goal, the Developers select the items and alone decide how to do the work.
- The Scrum Team may invite others to Sprint Planning to give advice.
- Sprint Planning lasts at most eight hours for a one-month Sprint; the Daily Scrum has 15 minutes for every Sprint length.
- The Daily Scrum is for the Developers, who choose its format; its result is an actionable plan for the next day.
- Developers adapt their plan whenever they learn something, not only at the Daily Scrum.
