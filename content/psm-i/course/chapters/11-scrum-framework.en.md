Scrum is defined in a few pages, and deliberately so. This chapter explains what kind of framework it is, which problems it is made for, what happens when a team removes or changes a part of it, and the theory behind it: empiricism, lean thinking and an iterative, incremental approach. Questions on these subjects usually describe a team's decision and ask whether it is still Scrum, or which idea of the theory it illustrates.

<!-- section: what-scrum-is | objectives: 1.1.1 -->
## What Scrum is and what it is for

Scrum is a **lightweight framework**. Its purpose is to let individuals, teams and whole organizations produce value when the problem is complex and the solution has to be adapted along the way. Each word of that definition can decide an answer:

| Word | Meaning | What it excludes |
| --- | --- | --- |
| Framework | A small set of accountabilities, events, artifacts and rules, inside which other practices are used | A methodology that prescribes each step, a technique, a project plan |
| Lightweight | Only what is needed to put the theory into practice | A complete process with templates and detailed instructions |
| Value | The purpose of the work | Delivering the largest number of features, or keeping everyone busy |
| Adaptive solutions | The solution is discovered and adjusted step by step | A solution fully specified before the work begins |
| Complex problems | More is unknown than known, and what will happen can't be predicted | Work that is repeatable and fully understood |

Scrum has its roots in software development, but it isn't limited to it. The Guide mentions researchers, analysts and scientists among its users, and a product can be a service, a physical object or something more abstract. An option that restricts Scrum to software or to IT is wrong.

The framework works as a loop, which a Scrum Master makes possible by fostering the right environment:

```text
1. Product Owner      orders the work on a complex problem in a Product Backlog
2. Scrum Team         turns a selection of that work into an Increment of value
                      during a Sprint
3. Scrum Team and     inspect the results and adjust for the next Sprint
   stakeholders
4. Everyone           starts again
```

The framework contains:

| Element | Number | Names |
| --- | --- | --- |
| Accountabilities | 3 | Product Owner, Scrum Master, Developers |
| Events | 5 | The Sprint, which contains Sprint Planning, Daily Scrum, Sprint Review and Sprint Retrospective |
| Artifacts | 3 | Product Backlog, Sprint Backlog, Increment |
| Commitments | 3 | Product Goal, Sprint Goal, Definition of Done |
| Pillars | 3 | Transparency, inspection, adaptation |
| Values | 5 | Commitment, focus, openness, respect, courage |

Product Backlog refinement isn't in the list of events: it is an ongoing activity, without a timebox in the Guide.

<!-- section: incomplete-on-purpose | objectives: 1.1.1 -->
## Incomplete on purpose

The Guide describes the framework as "purposefully incomplete" (The Scrum Guide, 2020). It defines only the parts required to apply Scrum theory and leaves the rest to the collective intelligence of the people who use it. Its rules guide relationships and interactions; they don't give step-by-step instructions.

The gaps are therefore not oversights to be filled by a manager or by the Scrum Master. The people doing the work fill them according to their context, and they can change their choice after inspecting its results.

| Scrum defines | Scrum leaves open |
| --- | --- |
| That Developers size the Product Backlog items they will work on | The unit and the technique |
| That the Product Backlog is ordered | The criteria and the ordering method |
| That a Daily Scrum takes place every working day and results in an actionable plan | Its structure |
| That an Increment meets a Definition of Done | The content of the Definition of Done, which depends on the product and the organization |
| That progress toward the goals is inspected | The charts and tools used to show it |
| That Developers turn items into Increments | Engineering practices, design methods, tools |

Scrum also has an effect on what already exists in the organization: it wraps around current practices or makes them unnecessary. By making the efficacy of management, environment and work techniques visible, it shows where improvement is possible. **It reveals problems; it doesn't solve them by itself.** A team that discovers many difficulties in its first Sprints may be using Scrum correctly.

> **Exam trap.** "Scrum is a methodology that tells teams how to build a product" is false for two reasons: it is a framework, and the way items become Increments is decided by the Developers.

> **Exam trap.** Incomplete doesn't mean optional. The framework omits techniques, but every part that it does define is required.

<!-- section: altering-or-adding | objectives: 1.1.2 -->
## Removing, altering or adding

The Guide calls the framework immutable. A team is free to use only some parts of Scrum, but the result isn't Scrum any more. Each element has a purpose tied to the value obtained with the whole; if one is dropped, altered or not followed, problems are covered up and the benefits shrink, to the point where Scrum can become useless.

Adding a practice is different. Scrum works as a container for other techniques, methods and practices, as long as the framework stays whole. To classify a decision, ask two questions:

1. After this change, are all the accountabilities, events, artifacts, commitments and rules still there, with their purpose?
2. Does the added practice contradict a rule, for example who decides, how long an event lasts, or when it takes place?

If the answers are yes and no, the practice fits inside Scrum. Otherwise the framework has been altered.

| Decision of the team | Verdict | Why |
| --- | --- | --- |
| Use a burn-up chart to follow the progress of the product | Addition | Optional forecasting practice; inspection remains |
| Write items as user stories | Addition | The Guide doesn't impose a format |
| Program in pairs, automate tests | Addition | Developers choose how they work |
| Limit the number of items in progress on a board | Addition | A way for Developers to manage their own plan |
| Hold a weekly technical workshop besides the five events | Addition | Allowed; but Scrum's events are meant to reduce the need for other meetings |
| Skip the Sprint Retrospective when the Sprint went well | Alteration | An opportunity to inspect and adapt disappears |
| Hold the Daily Scrum on Mondays and Thursdays only | Alteration | It takes place every working day |
| Extend the Sprint by three days to finish an item | Alteration | A Sprint has a fixed length |
| Replace the Product Owner with a committee of three managers | Alteration | The Product Owner is one person |
| Let a project manager distribute the tasks | Alteration | The team decides internally who does what |
| Present nearly finished work as part of the Increment | Alteration | Only work that meets the Definition of Done belongs to it |
| Have two Sprints of development followed by one of tests | Alteration | Each Sprint must result in a useful Increment |

**Why the effect is often hidden.** A team that cancels its Retrospectives saves up to three hours, and nothing seems to break. What has been lost is the moment when the team would have noticed that its quality was falling. The problem is still there, but it is no longer visible, so nobody deals with it. This is the reasoning behind most questions of this type: the best answer names the lost opportunity to inspect and adapt, or the lost transparency, not a breach of discipline.

> **Exam trap.** "Our context is special, so we adapted Scrum by removing one event" remains an alteration, even if the team, the manager and the Scrum Master all agree. Agreement doesn't change the definition.

> **Exam tip.** When a rule of Scrum hurts, the expected reaction is to look at the problem that the rule has revealed, not to remove the rule. If a team never manages to get anything Done in a Sprint, examine the size of the items, the skills or the dependencies instead of abandoning the Definition of Done.

<!-- section: empiricism-lean | objectives: 1.1.3 -->
## Empiricism and lean thinking

Scrum rests on two foundations:

| Foundation | Idea | In a Scrum Team |
| --- | --- | --- |
| **Empiricism** | Knowledge comes from experience, and decisions are made from what is observed | Real Increments are inspected with stakeholders, then the Product Backlog is adjusted |
| **Lean thinking** | Reduce waste and concentrate on the essentials | Items far down the backlog aren't detailed too early; no meeting is held without a purpose; the framework itself is minimal |

Empiricism is the direct consequence of complexity. In a complex environment the future is unknown, so only what has already happened can support a decision about what comes next. A detailed plan made at the start isn't forbidden, but it is a set of assumptions, to be tested as soon as possible against a real result.

| Situation | Empirical decision | Decision that isn't empirical |
| --- | --- | --- |
| Users ignore a feature delivered last month | Reorder the Product Backlog from what was observed | Build the planned second part, because it is in the plan |
| A director asks when the product will be complete | Give a forecast based on work already Done, and update it as results arrive | Promise a date computed from an initial estimate and defend it |
| Two technical solutions are possible | Try the riskier one on a small item and look at the result | Hold meetings until everyone agrees in theory |

The three **pillars** that make empiricism work are transparency, inspection and adaptation, presented in the next chapter. Don't mix the lists: empiricism and lean thinking are the *foundations*, the other three are the *pillars*, and commitment, focus, openness, respect and courage are the *values*.

> **Exam trap.** Empiricism doesn't mean absence of planning. Scrum plans at every level (Product Goal, Sprint Goal, daily plan), but each plan is revised when experience contradicts it.

<!-- section: iterative-incremental | objectives: 1.1.3 -->
## Iterative and incremental: predictability and risk

Scrum uses an approach that is both iterative and incremental, with two aims: to optimize **predictability** and to control **risk**.

| Term | Meaning | Provided in Scrum by |
| --- | --- | --- |
| Iterative | Repeat a cycle and use what the previous one taught | Sprints that follow one another without a gap |
| Incremental | Add usable pieces to what already exists | Increments, each added to all the previous ones and verified to work with them |

How this supports each aim:

- **Predictability.** Sprints have a fixed length and events a regular cadence. Progress toward the Product Goal is inspected and adapted at least once per calendar month, so the gap between belief and reality can't grow unnoticed for long. Predictability comes from this regular inspection, not from a fixed scope.
- **Risk.** If a direction proves wrong, the cost and effort at stake are limited to a short period. A shorter Sprint gives more learning cycles and exposes less money and work at a time; a horizon that is too long lets the Sprint Goal lose its validity, and complexity and risk can rise.
- **Decisions.** Each cycle produces a fact, the usable Increment, instead of an opinion about progress such as "80 % finished".

A worked example. A company wants to replace its booking system and hesitates between two plans. Plan A delivers everything after nine months. Plan B delivers, Sprint after Sprint, a usable part: first bookings for one site, then payments, then the other sites.

| Question | Plan A | Plan B |
| --- | --- | --- |
| When does the company learn that users reject the booking screen? | After nine months | After the first usable Increment |
| What is lost if the need changes in month three? | Possibly most of the work | At most the work that has become obsolete; the Increments already in use keep their value |
| What are forecasts based on? | Initial estimates | Work already Done |

Plan B isn't guaranteed to cost less or to finish earlier. Its advantage is that errors are found while they are still small.

> **Exam trap.** "Scrum eliminates risk" and "Scrum guarantees that the scope will be delivered on the date" are both false. Scrum *controls* risk and *optimizes* predictability.

Finally, Scrum engages groups of people who together have all the skills the work requires, or who share or acquire them as needed. The word to remember is **collectively**: no individual has to know everything.

<!-- section: key-points -->
## Key points

- Scrum is a lightweight framework to generate value through adaptive solutions to complex problems; it isn't a methodology and isn't reserved for software.
- It is incomplete on purpose: techniques are left to the people doing the work, but every part it defines is required.
- Implementing only parts of Scrum is possible, but the result isn't Scrum; dropping an element hides problems.
- Adding a practice is fine when it leaves every element and rule intact.
- Foundations: empiricism (decide from what is observed) and lean thinking (less waste, essentials only).
- An iterative, incremental approach optimizes predictability and controls risk; it guarantees neither a date nor a scope.
