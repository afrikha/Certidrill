A schedule is a forecast, not a promise. This chapter shows how to estimate, how to find the activities that decide the end date, what happens when people are scarce, how to recover time and how to read the figures of an agile team. The exam asks for few calculations; it asks more often what a delay means and what you should do about it.

<!-- section: estimating | objectives: 2.3.1 -->
## Estimating effort and duration

**Effort** is the work required (10 person-days). **Duration** is the time that passes (5 days with two people, if the work can be divided). Many wrong answers confuse the two: doubling the people rarely halves the duration.

Choose the [technique](https://www.praxisframework.org/en/library/estimating-techniques) from the information you have:

| Technique | How it works | Use it when | Limit |
| --- | --- | --- | --- |
| Analogous | Start from a similar past project and adjust for the differences | Early, with little detail | Only as good as the resemblance |
| Parametric | Quantity × unit rate | Reliable rates, repeated work | Wrong rate, wrong result |
| Bottom-up | Estimate small pieces, then add them up | The work is broken down | Slow; forgets missing pieces |
| Three-point | Optimistic, most likely, pessimistic | The uncertainty is real | Depends on honest extremes |
| Relative | Compare items with one another, in points | Agile backlog | Means nothing outside the team |

Three-point estimates combine in two common ways. Read which one the question asks for:

```text
Optimistic O = 4 days   Most likely M = 6 days   Pessimistic P = 14 days

Weighted (beta, PERT)  (O + 4M + P) / 6 = (4 + 24 + 14) / 6 = 7 days
Simple (triangular)    (O + M + P) / 3  = (4 + 6 + 14) / 3  = 8 days
Standard deviation     (P - O) / 6      = (14 - 4) / 6      = 1.7 days (weighted method)
```

The result is above the most likely value because the bad case is further away than the good one.

For relative estimating, a team often uses [planning poker](https://www.praxisframework.org/en/library/planning-poker): everyone chooses a card in private, all the cards are shown together, and the people with the lowest and highest values explain why. The discussion reveals different assumptions, which is worth more than the number.

Whatever the technique, ask the people who will do the work, write down the assumptions, and give a range while uncertainty is high. If the sponsor wants a single early figure, state its accuracy and when you will refine it.

> **Exam trap.** When one estimate is far from the others, don't average it away and don't impose yours. Ask the person what they have seen: they may know about a risk or a task that the others forgot.

<!-- section: critical-path | objectives: 2.3.2 -->
## Finding the critical path and reading a delay

First list the dependencies. Some are **mandatory** (foundations before walls), others are **discretionary**, a choice of sequence that you may revise. Others are **external**, such as a permit. Most links are finish-to-start; a **lag** adds a wait (concrete dries for three days) and a **lead** allows an overlap.

[Critical path analysis](https://www.praxisframework.org/en/library/critical-path-analysis) then takes three steps:

1. **Forward pass**: the earliest dates. An activity with several predecessors waits for the **latest** of them.
2. **Backward pass**: the latest dates. An activity with several successors must finish for the **earliest** of them.
3. **Float**: latest finish − earliest finish.

```text
Activity  Duration  After   Earliest    Latest      Total float
A         3         -       0 to 3      0 to 3      0
B         5         A       3 to 8      3 to 8      0
C         4         A       3 to 7      7 to 11     4
D         6         B       8 to 14     8 to 14     0
E         3         C       7 to 10     11 to 14    4
F         2         D, E    14 to 16    14 to 16    0

Critical path: A-B-D-F = 16 days     Other path: A-C-E-F = 12 days
```

The critical path is the **longest** path and gives the **shortest** possible duration. Two kinds of float matter:

- **Total float**: the delay that an activity can take without moving the end date.
- **Free float**: the delay that it can take without moving the next activity.

C and E **share** the same 4 days. If C slips by 4 days, E has no float left. C has no free float, since any delay pushes E; E has 4 days of free float.

| Event | Effect on the end date |
| --- | --- |
| D is 2 days late | 2 days late: D is critical |
| C is 3 days late | None, but E has only 1 day of float left |
| C is 6 days late | 2 days late: 6 − 4 of float; A-C-E-F is now the critical path |
| D finishes 5 days early | 4 days gained at most, because the other path takes 12 days |

So when an activity slips, first check its **float**, then what the delay does to the other paths. A near-critical path with one day of float deserves almost as much attention as the critical path.

An end date imposed from outside can produce **negative float**: the plan already misses the date. Say so and present options instead of shortening estimates until the plan looks right.

> **Exam trap.** The critical path isn't the list of the most important or the riskiest activities. A short, simple activity can be critical, and a difficult one can have float.

<!-- section: resource-limits | objectives: 2.3.3 -->
## Adjusting the schedule to the available resources

Critical path analysis assumes that resources are unlimited. When one person is planned on two activities at once, you have [two approaches](https://www.praxisframework.org/en/library/resource-limited-scheduling):

| | Resource leveling | Resource smoothing |
| --- | --- | --- |
| Priority | The resource limit | The end date |
| Activities move | As far as necessary | Only within their float |
| End date | Usually later | Unchanged |
| Overload | Removed | Reduced, sometimes not removed |

In the network above, suppose that D and E both need the only electrician, all day long. D is planned from day 8 to day 14, and E from day 7 to day 10.

- **Smoothing** isn't enough. E can start on day 11 at the latest, and D occupies the electrician until day 14.
- **Leveling** with E first: E from day 7 to day 10, D from day 10 to day 16, F until day 18. The project takes **2 days more**.
- **Leveling** with D first: E from day 14 to day 17, F until day 19, so 3 days more. The first order is better.

After leveling, the path that sets the date is A-C-E-D-F, linked by the electrician as well as by the logic of the work. C and E have lost their float and B has gained 2 days. This is why you must **recalculate** the network after every resource change.

Leveling isn't the only answer. You could find a second qualified person, train someone, split an activity, use the resource at a lower rate for longer, or change a discretionary dependency. Talk to the line manager before you assume that the limit is fixed. The [critical chain](https://www.praxisframework.org/en/library/critical-chain) approach goes further: it plans the chain of tasks and resources together and moves the safety time from each task into shared buffers.

> **Exam trap.** "The end date can't move" points to smoothing. "The team must not exceed its capacity" points to leveling, with a later date to discuss with the people who approve the baseline.

<!-- section: recovering-time | objectives: 2.3.4 -->
## Recovering time

Before you compress anything, confirm that the delay affects the end date, find its cause and check that the date really matters. Then [compare the options](https://www.praxisframework.org/en/library/schedule-compression):

| Option | What it does | Main price | Fits when |
| --- | --- | --- | --- |
| **Crashing** | More resources on critical activities | Cost | Budget available, work can be divided |
| **Fast tracking** | Overlaps critical activities planned in sequence | Risk of rework | No budget, dependencies allow an overlap |
| **Reducing scope** | Delivers less by the date | Value, and an approval | Date fixed, some features can wait |
| **Moving the date** | Accepts the delay | Benefits, commitments | The date is flexible and quality isn't |

Crash the critical activity that costs **least per day gained**, one step at a time, and check the paths after each step. In our network, two days must be saved:

```text
Activity   Extra cost per day saved   Days that can be saved
A          500                        1
B          900                        2
C          200                        2     not critical: saves nothing
D          700                        2

Cheapest way to gain 2 days: A by 1 day (500) + D by 1 day (700) = 1,200     New duration: 14 days
```

C is the cheapest activity and the wrong choice, since shortening it doesn't change the end date. Beyond the first four days gained on B and D, the second path would become critical too, and you would have to shorten both.

Fast tracking only works where the logic permits it. You can prepare the training material while the last screens are being tested, and accept that some pages will be redone. You can't pour the walls while the foundations are being dug.

Any option that changes an approved baseline goes through change control. Within your tolerance, act and report; beyond it, bring the sponsor two or three costed options and a recommendation. Avoid the options that hide the problem: cutting the tests, permanent overtime, or asking the team to "work harder".

> **Exam trap.** Look for the constraint in the stem. "No additional funds" rules out crashing. "Rework would be unacceptable" rules out fast tracking. "The regulator's date is fixed and the budget is spent" leaves scope, to be negotiated with the people who own it.

<!-- section: agile-flow | objectives: 2.3.5 -->
## Planning releases and reading agile data

An agile team plans at several levels: a **release plan** forecasts which outcomes may be ready and when, an **iteration plan** covers the next one to four weeks in detail, and each day the team adjusts. The forecast rests on what the team has really finished.

**Velocity** is the amount of backlog completed per iteration. Unfinished items don't count.

```text
Last three sprints: 26, 30, 28 points     Average: 28
Remaining for the release: 140 points

Average pace   140 / 28 = 5.0 sprints
Range          140 / 30 = 4.7     140 / 26 = 5.4     Forecast: 5 to 6 sprints
```

Give the range, and update it after each sprint. Velocity belongs to one team: don't compare teams with it and don't set it as a target, because people would simply give more points to the same work.

| What you see | Likely meaning | Response |
| --- | --- | --- |
| [Burndown](https://www.praxisframework.org/en/library/burn-down-chart) flat for several days | Work blocked, or items too large to finish | Raise it with the team at the daily meeting; remove the obstacle |
| Burndown above the ideal line at mid-sprint | The Sprint Goal may be at risk | Developers and Product Owner renegotiate the scope, not the quality |
| Burnup: finished work rises steadily, total rises too | Scope is being added | Discuss the order and the date with the product owner |
| Velocity falls for three sprints | Defects, interruptions, absences, unclear items | Look for the cause at the retrospective |
| Many items in progress, few finished | Too much work started | Limit work in progress; help finish before starting |

A burndown shows the work **remaining**. A burnup shows the work done and the total scope as two lines, so it separates a slow team from a growing scope.

In a Scrum team, the [Developers](https://scrumguides.org/scrum-guide.html) decide how much they take into the Sprint. During the Sprint, scope can be clarified and renegotiated with the Product Owner as long as the Sprint Goal isn't endangered. Only the Product Owner can cancel a Sprint, if its goal has become obsolete. An Increment can be released before the end of the Sprint.

For continuous flow, the [Kanban Guide](https://kanbanguides.org/the-kanban-guide/2025.5/) asks for four measures:

| Measure | Question it answers |
| --- | --- |
| Work in progress (WIP) | How many items are started and not finished? |
| Throughput | How many items do we finish per week? |
| Cycle time | How long did a finished item take, from start to finish? |
| Work item age | How long has this unfinished item been open? |

Age warns you early; cycle time only tells you afterwards. A service level expectation turns past cycle times into a forecast, for instance "85 % of requests are finished within ten days". When the testing column is full, developers don't start new work: they help to empty it.

> **Exam tip.** In a hybrid project, a fixed milestone and an adaptive team meet in the release forecast. Compare the date with the range, and if the date falls inside or before it, talk early about which items are essential.

<!-- section: key-points -->
## Key points

- Choose the estimating technique from the information available, involve those who do the work and state the uncertainty.
- The critical path is the longest path. A delay moves the end date only by the part that exceeds the total float.
- Leveling respects the resource limit and often moves the date; smoothing keeps the date and uses float. Recalculate after each change.
- Crashing costs money, fast tracking brings a risk of rework, and reducing scope needs an agreement. All three act only if they touch the critical path.
- Forecast from finished work, with a range. Velocity isn't a performance target, and limiting work in progress helps to finish sooner.
