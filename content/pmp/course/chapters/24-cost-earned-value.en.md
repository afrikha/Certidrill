Money spent says nothing about work done. A project that has used half of its budget may be ahead, on plan or in serious trouble. This chapter builds the budget, measures progress with earned value, forecasts the final cost and turns a deviation into a decision. The calculations are short; most points are won by interpreting the result.

<!-- section: budget-reserves | objectives: 2.4.1 -->
## Building the budget and its reserves

A budget is built from the bottom up, [in layers](https://www.praxisframework.org/en/knowledge/budgeting-and-cost-control):

```text
Estimated cost of the work packages             180,000
+ Contingency reserve (identified risks)         20,000
= Cost baseline                                 200,000     performance is measured against this
+ Management reserve (unforeseen events)         15,000
= Total budget                                  215,000
```

| | Contingency reserve | Management reserve |
| --- | --- | --- |
| Covers | Known risks: identified, analyzed, accepted in part | Events that nobody identified, within the project's scope |
| Sized from | Risk analysis, for example expected value or simulation | Novelty of the work, the organization's policy |
| In the cost baseline | Yes | No |
| Usually released by | The project manager | The sponsor or management |

The names and the authority vary from one organization to another; some let the project manager hold both. **When the stem says who controls a reserve, follow the stem.** Otherwise, use the table.

Three checks make a budget credible:

- **All costs are there**: direct (the team, equipment) and indirect (shared overheads), fixed (a license) and variable (hours worked).
- **It is spread over time.** The cumulative curve usually has an S shape: slow start, fast middle, slow end. Compare it with the dates when funds become available. If the funds arrive later than the need, move some work or negotiate the funding.
- **Its basis is written down**: assumptions, exclusions, accuracy, date of the prices.

Three amounts are often mixed up during the work: **committed** costs (orders signed), **accrued** costs (work received but not yet paid for) and **actual** payments. If you follow payments only, the project looks cheaper than it is.

With a stable agile team, cost follows time: a team that costs 30,000 per sprint needs about 150,000 for five sprints. The budget is then often fixed, and the content is what adapts.

A reserve isn't a hidden gift. If a risk hasn't occurred and can no longer occur, its contingency is no longer needed: report it and release it according to the rules, instead of paying for extra features with it.

> **Exam trap.** An identified risk occurs and has a planned response: use the **contingency** reserve. An event that nobody foresaw occurs inside the scope: request the **management** reserve. The customer wants a new feature: neither. That is a change request, with its own funding.

<!-- section: variances-indexes | objectives: 2.4.2 -->
## Reading variances and indexes

[Earned value](https://www.praxisframework.org/en/library/earned-value-management) compares three amounts at the same date:

- **Planned value (PV)**: the budget of the work that should be done by now.
- **Earned value (EV)**: the budget of the work really done.
- **Actual cost (AC)**: what the work really done has cost.

Here is the example used in the rest of this chapter. The cost baseline is 200,000. By today, 45 % of the work should be finished, 40 % is finished, and 100,000 has been spent.

```text
BAC = 200,000     PV = 45 % x 200,000 = 90,000     EV = 40 % x 200,000 = 80,000     AC = 100,000

Cost variance       CV  = EV - AC =  80,000 - 100,000 = -20,000
Schedule variance   SV  = EV - PV =  80,000 -  90,000 = -10,000
Cost index          CPI = EV / AC =  80,000 / 100,000 = 0.80
Schedule index      SPI = EV / PV =  80,000 /  90,000 = 0.89
```

EV comes **first** in all four formulas. A negative variance or an index below 1 is unfavorable. A CPI of 0.80 means that each unit of money spent has produced 0.80 of planned work.

| CPI | SPI | Situation | First question |
| --- | --- | --- | --- |
| Above 1 | Above 1 | Cheaper and faster than planned | Is the work complete and good? Were the estimates too generous? |
| Above 1 | Below 1 | Cheaper but late | Are people missing from the team? |
| Below 1 | Above 1 | Early but expensive | Did we pay for overtime or extra resources? Is it still worth it? |
| Below 1 | Below 1 | Late and expensive | What is the cause, and what will the final result be? |

The schedule index has two limits:

- **It ignores the critical path.** An SPI of 1.05 can hide a delay on a critical activity, compensated by a lot of progress on work that isn't urgent. Always read it with the network.
- **It drifts back to 1 at the end.** Once all the work is finished, EV equals the total budget and so does PV, even if the project ends six months late.

EV must be measured by a rule agreed in advance, otherwise "90 % done" lasts for months. For short tasks, count 0 % until they are finished, or 50 % at the start and 50 % at the end. For longer work, use milestones with a weight or units that can be counted.

> **Exam trap.** AC below PV isn't good news in itself. If 70,000 has been spent and 90,000 was planned, the project may be saving money or may simply be late. Without EV, you can't tell.

<!-- section: forecasts | objectives: 2.4.3 -->
## Forecasting the final cost

The **estimate at completion (EAC)** is the expected total cost. The formula depends on what you assume about the remaining work, so look for that assumption in the stem:

| Assumption about the remaining work | Formula | With our figures |
| --- | --- | --- |
| The present cost performance continues | BAC / CPI | 200,000 / 0.80 = **250,000** |
| The deviation was a one-off; the rest goes as planned | AC + (BAC − EV) | 100,000 + 120,000 = **220,000** |
| Cost and schedule performance both weigh on the rest | AC + (BAC − EV) / (CPI × SPI) | 100,000 + 168,750 = **268,750** |
| The original estimate is no longer valid | AC + a new estimate of the remaining work | Ask those who do the work |

If the stem gives a CPI and nothing else, use BAC / CPI. If it says "an unusual event that won't happen again", use the second formula.

Two more values follow from the EAC:

```text
Estimate to complete     ETC = EAC - AC  = 250,000 - 100,000 = 150,000     still to be spent
Variance at completion   VAC = BAC - EAC = 200,000 - 250,000 = -50,000     expected overrun
```

The **to-complete performance index (TCPI)** gives the efficiency required on the work that remains. The [NASA handbook on earned value](https://ntrs.nasa.gov/citations/20180001499) suggests comparing it with the CPI to see whether the target is realistic:

```text
To meet the budget     TCPI = (BAC - EV) / (BAC - AC) = 120,000 / 100,000 = 1.20
To meet the new EAC    TCPI = (BAC - EV) / (EAC - AC) = 120,000 / 150,000 = 0.80
```

The team has worked at 0.80 so far. To finish within the budget, it would have to work at 1.20 from tomorrow, which is 50 % better. Unless something important changes, the budget is out of reach, and it is time to say so.

Note the reversed reading: a **CPI** above 1 is good news, whereas a **TCPI** above 1 means that the rest must go **better** than planned.

A forecast isn't a new baseline. The EAC tells the truth about the likely result, while the baseline changes only by an approved decision. Resetting the baseline to make the variances disappear hides the history and misleads the sponsor.

> **Exam trap.** ETC is the money **still to spend**; EAC is the **total**. Some guides also use the letters ETC for the expected duration, so read the definition given in the question.

<!-- section: deviation-action | objectives: 2.4.4 -->
## Explaining a deviation and acting within your authority

"CPI is 0.80" is a measure, not an explanation. The same figure can have very different causes:

| Cause | Sign | Possible action |
| --- | --- | --- |
| Estimate too low | Every similar package overruns by the same share | Estimate the rest again; revise the forecast |
| Price increase | Hours as planned, higher rates | Negotiate, look for another source, use a reserve if the risk was identified |
| Low productivity | More hours than planned for the same work | Remove the obstacle: training, tools, waiting times, unclear requirements |
| Rework | Hours spent on corrected items | Treat the cause of the defects |
| Work added without approval | Results that aren't in the scope | Stop the additions; process them as changes |
| Accounting effect | Invoice posted early, late or on the wrong project | Correct the data; no change in the work |

Check the last line **first**. It costs nothing, and an accounting error doesn't call for action on the team.

Then proceed in order:

1. **Verify** the figures and the measurement of progress.
2. **Find the cause** with those who do the work: one event, or a trend?
3. **Work out the effect** on the final cost, the date and the benefits.
4. **Prepare options**, with their cost, risk and effect on quality.
5. **Decide or escalate** according to your authority.
6. **Follow up**: did the measure improve after the action?

The word that decides is often **tolerance**: the deviation that you may handle without asking. What counts is the **forecast** as well as the present situation. When a limit is [likely to be exceeded](https://www.praxisframework.org/en/knowledge/control), escalate now, before it happens.

In our example, the tolerance is ±10 % of the baseline, that is 20,000. The forecast exceeds the baseline by 50,000. Even if the project has spent only half of its budget, the matter goes to the sponsor today. You don't arrive with the problem alone: you bring the cause, the forecast, two or three options (reduce the scope, add funds, change the method, stop) and a recommendation.

If the forecast were 212,000, you would act within your own authority: correct the cause, record the decision and report it in the normal cycle.

When you discuss whether to continue, money already spent isn't an argument. Compare what **remains** to be spent with the value still expected. An overspent project may be worth finishing, and a project within budget may no longer be.

> **Exam trap.** Three answers look active and are wrong: cutting the tests to save money, moving a cost to another package to hide the overrun, and waiting for the next report in the hope that the trend reverses. "Ask the sponsor for more money" is also too early while you haven't found the cause.

<!-- section: key-points -->
## Key points

- Cost baseline = estimates + contingency. The management reserve is outside it and usually needs the sponsor's agreement.
- CV = EV − AC, SV = EV − PV, CPI = EV / AC, SPI = EV / PV. Negative or below 1 is unfavorable.
- SPI ignores the critical path and returns to 1 at the end, so read it with the schedule.
- The EAC formula depends on the assumption: trend continues, one-off event, both indexes, or new estimate.
- A TCPI well above the CPI achieved means that the budget isn't realistic.
- Verify the data, find the cause, forecast, prepare options; act within the tolerance and escalate as soon as the forecast exceeds it.
