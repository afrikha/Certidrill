A risk may happen; an issue has happened. The first calls for analysis and a planned response, the second for action. This chapter covers the whole path: describing risks, ranking them, choosing a response, following them, and treating the issues that arrive anyway. In exam questions, the verb tense often gives the answer away.

<!-- section: identifying-risks | objectives: 2.5.1 -->
## Identifying threats and opportunities

A [risk](https://www.praxisframework.org/en/knowledge/risk-management) is an uncertain event that would affect the objectives. It can be a **threat** or an **opportunity**, and both go into the same register. A certain fact isn't a risk: "the team is new to this technology" is a **cause**, already true.

Describe each risk in three parts, so that people understand it in the same way and can act on it:

```text
Because of <cause: a fact today>,
<event: something uncertain> may happen,
which would lead to <effect: consequence for an objective>.

Threat       Because the only supplier of the sensor is moving its factory, deliveries may stop for a month,
             which would delay the installation by three weeks.
Opportunity  Because another department is buying the same servers, a joint order may be possible,
             which would lower the purchase cost by 8 %.
```

"Supplier delay" is only a topic. The three parts show where to act: on the cause, to change the probability; on the effect, to change the impact.

Don't identify risks alone. Team members, users, suppliers, operations, legal and safety specialists each see different ones. Combine techniques that look in several directions:

| Technique | What it brings |
| --- | --- |
| Lessons from past projects, checklists | What has already gone wrong elsewhere |
| Review of assumptions and constraints | "What if this assumption is false?" |
| Interviews with experts | Specialist knowledge, frank opinions |
| Group workshop | Different points of view, shared ownership |
| Anonymous rounds (Delphi) | Honest opinions when hierarchy or strong personalities weigh on the group |
| Review of strengths, weaknesses, opportunities, threats | Reminds people to look for opportunities |

Identification starts early and never ends: a new phase, a change, a new supplier or an iteration review can each reveal new risks. Agile teams do it when they refine the backlog, plan an iteration and meet each day, and they often place the riskiest items early in order to learn quickly.

> **Exam trap.** A stakeholder tells you about a possible problem. Creating a response at once, or answering that it is unlikely, are both too quick. The next step is to record the risk, then analyze it with those who know the subject.

<!-- section: analyzing-risks | objectives: 2.5.2 -->
## Ranking and quantifying risks

Start with a **qualitative** assessment of every risk: probability, impact, and how soon it could occur. Define the scales beforehand, because "high" means different things to different people. A [probability-impact assessment](https://www.praxisframework.org/en/library/probability-impact-assessment) gives a ranking:

| Risk | Probability | Impact (1 to 5) | Score | Treatment |
| --- | --- | --- | --- | --- |
| Sensor deliveries stop | 0.5 | 5 | 2.5 | Response now |
| Key tester leaves | 0.3 | 4 | 1.2 | Response planned |
| Meeting room not available | 0.7 | 1 | 0.7 | Watch list |

The score helps you to sort; it isn't an exact truth. A rare event with a very severe impact, on safety for example, deserves attention even with a modest score.

Then use **quantitative** analysis only where the decision justifies its cost: a large project, an expensive choice, a reserve to be calculated.

| Tool | Question it answers |
| --- | --- |
| Expected value | What is the average cost of this risk? How much contingency for all of them? |
| [Decision tree](https://www.praxisframework.org/en/library/decision-trees) | Which option costs less, once the uncertain results are included? |
| [Simulation (Monte Carlo)](https://www.praxisframework.org/en/library/monte-carlo-analysis) | What is the probability of finishing by this date or within this budget? |
| [Sensitivity analysis](https://www.praxisframework.org/en/library/sensitivity-analysis) | Which uncertainty weighs most on the result? (tornado chart) |

**Expected value** = probability × impact, with opposite signs for threats and opportunities:

```text
Threat A         30 % x 40,000    = 12,000
Threat B         20 % x 50,000    = 10,000
Opportunity C    40 % x (-5,000)  = -2,000
Expected value of the three risks = 20,000     a basis for the contingency reserve
```

A **decision tree** adds the initial cost of each option to the expected value of what may follow:

```text
Build in-house   60,000 + 30 % x 50,000 (rework)       = 75,000
Buy              70,000 + 10 % x 20,000 (adaptation)   = 72,000     lower expected cost
```

"Build" looks cheaper at first, but "buy" costs less on average. An expected value is an average, not a prediction: with "buy", the project will pay 70,000 or 90,000, never exactly 72,000. So look at the worst case too. Here it also favors buying (90,000 against 110,000); when the average and the worst case disagree, the organization's appetite for risk decides.

A **simulation** gives a range of results. "80 % probability of finishing by 14 June" lets the sponsor choose a level of confidence. If the plan says 1 June and the simulation gives this date a 25 % chance, the honest message is that the date is unlikely.

> **Exam tip.** The usual order is identify, assess qualitatively, quantify if it pays, plan responses, implement, follow. If the stem says that a risk "has just been identified", assessment comes next, not the response.

<!-- section: risk-responses | objectives: 2.5.3 -->
## Choosing a response

[Threats and opportunities](https://www.praxisframework.org/en/library/risk-responses) have mirrored responses:

| Threat | Example | Opportunity | Example |
| --- | --- | --- | --- |
| **Avoid**: remove the possibility | Drop the untested component, change the plan | **Exploit**: make sure it happens | Assign the best expert so that the early date is certain |
| **Reduce** (mitigate): lower the probability or the impact | Prototype, additional test, second supplier | **Enhance**: raise the probability or the impact | Promote the event to attract more users |
| **Transfer**: a third party bears the effect | Insurance, fixed price, guarantee | **Share**: with a partner able to seize it | Joint bid with a specialist firm |
| **Accept** | Reserve, contingency plan, or nothing | **Accept** | Take it if it comes, without seeking it |

Some questions add **escalate**: the risk is outside the project's scope or beyond your authority, so somebody at a higher level must own it.

Some distinctions decide the answer:

- **Avoid or reduce?** After avoidance, the event can no longer affect the project. After reduction, part of the risk remains.
- **Transfer isn't disappearance.** Insurance pays money; it gives back neither the lost time nor the reputation. A supplier under a fixed price can still fail.
- **Active or passive acceptance?** Active: a reserve or a contingency plan is ready. Passive: you deal with it if it happens. Both are deliberate and recorded; ignoring a risk is neither.

The right response depends on the **exposure** and on the organization's **appetite**, which is the amount of risk that it is willing to take to reach its goals. [Appetite differs from attitude](https://www.praxisframework.org/en/knowledge/risk-context), the natural reaction of a person or a group: a cautious manager may overestimate every risk, whereas the organization accepts bold ones.

Compare the cost of the response with what it saves. Spending 15,000 to cut a threat from 40 % to 10 % on an impact of 30,000 saves 9,000 on average, so accepting may be more sensible. The calculation doesn't apply to safety or to a legal duty: there, the risk must be brought down to the required level.

> **Exam trap.** Outsourcing a difficult task transfers part of the risk and creates others, such as dependence, quality or confidentiality. If an option says that outsourcing "eliminates" the risk, it is wrong.

<!-- section: following-risks | objectives: 2.5.4 -->
## Following risks until they close

A risk register that nobody opens protects nobody. Each important risk has:

| Element | Role | Example |
| --- | --- | --- |
| Owner | One named person who follows the risk and makes sure that the response is carried out | The purchasing lead |
| Response and date | Work that is included in the plan and the budget | Qualify a second supplier by 15 March |
| Trigger | Early sign that the risk is about to occur | A delivery more than five days late |
| Contingency plan | What we do when the trigger appears or the risk occurs | Rent equipment for one month |
| Fallback plan | What we do if the contingency plan isn't enough | Open the site with half of the sensors |
| Status | Open, occurred, closed | Open |

The owner isn't always the project manager. Choose the person best placed to see the trigger and to act.

Two more terms come up often:

- **Residual risk**: what remains after the response. With a second supplier, both may still fail. Check that the remainder is acceptable, and cover it with a reserve if needed.
- **Secondary risk**: a new risk created by the response. The second supplier may deliver parts of lower quality. Analyze it like any other, before you adopt the response.

At each review, ask the same questions. Has anything changed in the probability or impact? Have the responses been carried out, and do they work? Which risks can be closed? Which are new? Is the remaining contingency enough for the risks that are still open? When half of the reserve is gone and most of the risks are ahead, warn the sponsor.

When you accept a risk, record **who** accepted it, why and on what assumptions, then [check those assumptions from time to time](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_8000_004C_&page_name=Chapter3). An acceptance based on "the supplier has three months of stock" is no longer valid when the stock is empty.

> **Exam trap.** The trigger appears: carry out the planned response. The team has already analyzed the risk and prepared the plan, so "hold a meeting to analyze it" or "update the register" (alone) comes too late.

<!-- section: treating-issues | objectives: 2.5.5 -->
## Treating an issue

An issue is a present problem that affects the project or will do so without action. It may be a risk that has occurred, or something nobody had foreseen.

1. **Record** it in the issue log: description, date, effect, priority.
2. **Assign** an owner and a target date. An issue that belongs to "the team" belongs to nobody.
3. **Understand** the cause and the effect on the objectives, with the people concerned.
4. **Resolve** it at the lowest level that has the authority, by the contingency plan if one exists or by a workaround if none does.
5. **Escalate** if the solution or its effect goes beyond your limits.
6. **Verify**, inform, close and keep the lesson.

| Situation | First action |
| --- | --- |
| A risk in the register has occurred | Carry out its contingency plan, then log and follow the issue |
| Unforeseen event, effect within tolerance | Log it, find a solution with the team, decide |
| Forecast beyond tolerance | [Escalate](https://www.praxisframework.org/en/knowledge/control) with the facts, options and a recommendation |
| The solution changes the scope or a baseline | Submit a change request |
| Immediate danger for people | Stop or make safe first; paperwork afterwards |
| A Scrum team is blocked | The team makes it visible; the Scrum Master causes the impediment to be removed |
| Same issue for the third time | Treat the root cause, not one more occurrence |

Good escalation is short: what has happened, the effect with figures, what has been tried, the options, what you recommend and by when a decision is needed. After the escalation, you still follow the matter: the project continues while others decide.

The opposite faults are equally common. Escalating everything makes you a messenger and tires the sponsor. Escalating too late leaves them with no options. The agreed limits exist to settle this question before the problem arises.

> **Exam trap.** A specialist resigned yesterday. This isn't a risk any more, so options about probability, impact scores or the risk register miss the point. Look for the action that restores the work: the contingency plan if there was one, otherwise an assessment of the effect and a solution with the line manager.

<!-- section: key-points -->
## Key points

- Describe a risk as cause, event and effect. Look for opportunities as well as threats, with people from outside the team too.
- Assess all risks qualitatively, then quantify those for which the decision is worth it. Expected value = probability × impact.
- Avoid, reduce, transfer, accept for threats; exploit, enhance, share, accept for opportunities; escalate what is outside your authority.
- Every important risk has an owner and a trigger. Residual risk remains after the response; secondary risk comes from it.
- An issue is logged, assigned, resolved at the lowest suitable level, and escalated as soon as the limits are, or will be, exceeded.
