A project can finish on time, within budget and to specification, and still be a waste. The exam often tests that difference. As a project manager, you connect the work to a need of the organization, help to compare options, deliver value as early as possible, prepare the measurement of benefits, and say so when the project is no longer worth its cost.

<!-- section: strategy-need | objectives: 3.1.1 -->
## From strategy to the business case

Four words are easy to confuse. Learn the chain:

| Term | Meaning | Example: online booking for a regional hospital |
| --- | --- | --- |
| Output | What the project delivers | The booking application |
| Outcome | What changes in the way people act | 60 % of patients book online |
| Benefit | The measurable improvement for the organization | 30 % fewer missed appointments |
| Strategic objective | What the organization is aiming for | Treat more patients with the same means |

The project makes the output. The outcome requires people to change their habits, and the benefit comes from the outcome. If a link is missing, the output alone won't help.

The [business case](https://www.praxisframework.org/en/knowledge/business-case-management) explains why the work deserves its cost. It contains the need, the options, including "do nothing", the costs, the benefits, the main risks and a recommendation. It must show that the project is **desirable** (someone needs it), **achievable** (we can do it) and **viable** (it is worth more than it costs).

**Who does what?** The sponsor owns the business case and answers for it. The project manager uses it, supplies data and keeps it up to date; often they also help to write it. The person who will own the benefits confirms that they are realistic.

Use the business case in daily decisions:

- A change is requested: does it bring the project closer to the benefit, or is it only pleasant to have?
- Two features compete: which one serves the objective better?
- The team asks "why are we doing this?": show the chain above.

If you inherit a project without a clear reason, don't begin with the detailed plan. Clarify the need with the sponsor first. If the organization's strategy changes during the project, assess what this means for the business case, then bring the options to the sponsor.

> **Exam trap.** "The system will be installed in June" is an output. "Users have been trained" is still an output. A benefit answers the question "What will be better, by how much, for whom?".

<!-- section: compare-options | objectives: 3.1.2 -->
## Comparing options with figures

| Method | Calculation | What it tells | What it ignores |
| --- | --- | --- | --- |
| Payback period | Time needed to recover the investment | How long the money is exposed | Everything after that date; the time value of money in the simple version |
| Return on investment | (gains − costs) ÷ costs | Profit for each unit spent | When the gains arrive |
| Net present value | Sum of the discounted flows, minus the investment | Value created, in today's money | Non-financial effects |
| Internal rate of return | The rate at which the net present value is zero | A rate to compare with the cost of money | The size of the project |
| Benefit-cost ratio | Discounted benefits ÷ discounted costs | Above 1: benefits exceed costs | The size of the project |

Money received later is worth less, because it could have earned something in the meantime. A **discount factor** converts it: 1 ÷ (1 + rate)^year. Take two options that each cost 100,000 now, at a rate of 10 %:

```text
Year   Factor   A: flow   A: present   B: flow   B: present
1      0.909     50,000       45,450    20,000       18,180
2      0.826     50,000       41,300    50,000       41,300
3      0.751     50,000       37,550    90,000       67,590
Total           150,000      124,300   160,000      127,070

Net present value   A: 124,300 - 100,000 = 24,300
                    B: 127,070 - 100,000 = 27,070
Payback             A: 2 years
                    B: 2 years + 30,000 / 90,000 = 2.3 years
Return (3 years)    A: 50 %      B: 60 %
```

B creates more value; A recovers the money sooner. If the organization is short of cash, A can be defended; if the aim is the greatest value, B wins. The stem must tell you which rule applies.

Rules that settle most calculation questions:

- Choose the **highest net present value**. The duration is already included: don't divide by the number of years.
- A negative net present value means that the project destroys value at this rate, unless a legal obligation or another reason requires it.
- For payback, shorter is better. For rate of return and benefit-cost ratio, higher is better.
- **Sunk costs** don't count. What has been spent is spent in every option: compare only what remains to be paid with what remains to be gained.
- The **opportunity cost** is the value of the best option that you give up. If you choose a project worth 80,000 instead of one worth 60,000, it is 60,000.

> **Exam trap.** Don't add up undiscounted gains and call the result a net present value. And don't be drawn to the option with the most data: if you have the net present values and the question is about value created, durations and total costs are there to distract you.

<!-- section: non-financial | objectives: 3.1.2 -->
## Adding what money doesn't show

Safety, compliance, reputation, effects on the environment or the experience of patients can decide a choice. [Appraisal](https://www.praxisframework.org/en/knowledge/investment-appraisal) must include them without letting anybody justify anything with them.

- **A legal obligation**: the question isn't "whether" but "which option complies at the lowest cost and risk". The return on investment doesn't decide.
- **Several criteria**: agree on criteria and weights with the people concerned, **then** score the options. Test whether the result changes if a weight moves a little.
- **A benefit that is hard to measure**: look for an indicator. Better morale may be seen in fewer departures, with a cost that can be estimated. Write the assumption down.
- **A negative effect accepted** as the price of the project, such as noise or a longer route for some users, belongs in the comparison too.

Forecasts of benefits are often too optimistic. Ask where a figure comes from, give a range, compare with similar projects, and have it confirmed by the manager who will have to deliver it.

> **Exam trap.** A sponsor who prefers an option with a lower financial value isn't necessarily wrong. Check whether a criterion is missing from the comparison, make it explicit, and let the authorized person decide with full information.

<!-- section: early-value | objectives: 3.1.3 -->
## Delivering value early and in steps

Waiting until the end to deliver everything postpones the benefits and the discovery of mistakes. Delivery in steps brings both forward.

| Term | Purpose | Question answered |
| --- | --- | --- |
| Prototype or mock-up | Show an idea; usually not for real use | Do we understand each other? |
| Proof of concept | Test the feasibility of one technical point | Can it work? |
| Minimum viable product | Learn from real users with the least effort | Is it worth building further? |
| Smallest release worth marketing | Give enough value to be launched | Can we begin to earn or save? |
| Pilot | Try the real solution on a limited scale | Does it work here, before we extend it? |

A [minimum viable product](https://www.praxisframework.org/en/library/minimum-viable-product) isn't a poor-quality product. It is small, but good enough for its users' behavior to teach you something. Before launching it, write the assumption to be tested, the measure and the threshold: "If 200 customers out of 1,000 order again within a month, we continue."

Then use the answer:

| Real use shows | Suitable reaction |
| --- | --- |
| The assumption is confirmed | Continue with the most valuable items |
| Users like one part and ignore the rest | The product owner reorders the backlog around that part |
| The need doesn't exist | Change direction or stop, with the sponsor: the test has done its job |

**Order by value**, but look at risk and dependencies as well: a dangerous assumption deserves an early test. An increment must be usable by itself. Ten half-finished features are worth nothing to a user; three complete ones are.

Early delivery isn't always possible, or wise. Users must be able to absorb the change, and a medical device or a bridge can't be put into service half safe. You can still deliver in steps: a site, a section, a group of users.

> **Exam trap.** When feedback contradicts the plan, "finish the planned scope first" and "add everything users ask for" are both wrong. The feedback goes to the person who orders the work, who decides according to the objective. The plan then follows.

<!-- section: plan-benefits | objectives: 3.1.4 -->
## Planning and measuring benefits

Most [benefits](https://www.praxisframework.org/en/knowledge/benefits-management) appear after the project ends. If nobody is responsible by then, nobody will know whether the money was well spent. For each benefit, prepare a short sheet during planning:

| Item | Example |
| --- | --- |
| Benefit | Fewer missed appointments |
| Measure and source | Missed appointments ÷ appointments booked, from the booking register |
| Starting point | 12 %, average of the last twelve months |
| Target and date | 8 %, one year after go-live |
| Owner | Head of outpatient services |
| Conditions | Staff trained, patients informed, reminders active |
| Reviews | 3, 6 and 12 months after go-live |

**Measure the starting point before the change.** Afterwards, it is too late to prove an improvement.

**The owner is on the business side**, with authority over the activity concerned. The project manager prepares the plan, delivers the outputs, follows early signs and hands the plan over at closing. The sponsor remains accountable for the business case.

Take care not to count a benefit twice: if two projects both claim the same saving, agree on how to attribute it. Record other causes as well, such as a new national rule that would have reduced missed appointments anyway.

If results are disappointing six months later, first look for the link that broke. Is the product used? If not, the problem lies in training, incentives or working habits, not necessarily in the product. If it is used and nothing improves, the assumption was wrong.

> **Exam trap.** "The project is closed, so benefits are no longer anybody's concern" and "keep the project open until all benefits have been reached" are two opposite errors. Close it, once the benefits plan has an owner, dates and a way to measure.

<!-- section: still-worth-it | objectives: 3.1.5 -->
## Is the project still worth doing?

Review the business case at each phase end or release, and also after an important event: large overrun, new competitor, law, change of strategy, loss of a key benefit. Three questions: is it still needed, can we still do it, is it still worth **what remains to be spent**?

```text
Budget planned 500,000    Expected benefits 700,000 (present value)
Spent so far   400,000    Still to spend    350,000
Benefits revised to 300,000

Remaining view: 300,000 - 350,000 = -50,000  -> recommend stopping or reshaping
If the benefits were 450,000: 450,000 - 350,000 = +100,000 -> continuing makes sense,
although the whole project loses money (450,000 - 750,000 = -300,000)
```

The 400,000 already spent is no reason to continue. Nor is it a reason to stop. This example assumes no cost of stopping and nothing to recover; if there are contract penalties or equipment to sell, include them.

| Finding | Recommendation |
| --- | --- |
| Need and value confirmed | Continue |
| The need remains, but the solution costs too much | Reshape: smaller scope, another solution, delivery in steps |
| Most of the value has already been delivered | Finish early; use the money elsewhere |
| The need has gone, or the remaining value is less than the remaining cost | Stop in an orderly way |
| A legal duty remains | Look for the cheapest option that complies; don't simply stop |

You analyze and recommend; the sponsor or governance body decides. Bring facts, options and a clear opinion, even if the team is attached to the project. Stopping a project in time isn't a failure of its manager: it protects the organization's money.

> **Exam trap.** If you learn that the main benefit has disappeared, "continue, since the baseline is approved" is wrong, and so is "stop the work at once". Assess the effect on the business case, then take it to the sponsor promptly with a recommendation.

<!-- section: key-points -->
## Key points

- Output, outcome, benefit, strategic objective: follow the chain and look for the missing link.
- The sponsor owns the business case; you keep it current and use it for decisions.
- Highest net present value wins on value; payback measures exposure. Ignore sunk costs. A legal duty isn't decided by return.
- A minimum viable product tests an assumption with real users. Set the measure and threshold beforehand.
- Give each benefit a measure, a starting point, a target, a date and an owner on the business side, beyond the end of the project.
- Compare the remaining cost with the remaining value, recommend, and let the authorized person decide.
