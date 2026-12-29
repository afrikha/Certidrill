Analysis turns a list of threats and weaknesses into risks that leaders can compare. Evaluation then puts those risks beside the agreed criteria and says which ones need a decision. The exam tests judgement at each step: a clear scenario, an honest estimate, a ranking that follows the business, and the sense of when an old assessment is no longer valid.

<!-- section: risk-scenarios | objectives: 2.2.1 -->
## Risk scenarios, likelihood and impact

"Ransomware" is not a risk; it is a topic. A **risk scenario** tells a short story that can be estimated:

| Part | Example for a regional hospital |
| --- | --- |
| Threat source and event | A criminal group encrypts servers after stealing a remote access password |
| Weakness | Remote access for suppliers has no second authentication factor |
| Asset | The patient record system |
| Consequence | Admissions move to paper for several days; operations are postponed; health data may be published |

The same structure for every scenario makes the register easier to read and to group. Write the consequence in business terms, with the process owner: they know what three days without the system would mean.

**Likelihood** depends on two things: how likely it is that the event starts or occurs, and how likely it is that it then causes harm, given the weaknesses and the controls. State the period ("in the next twelve months"); without it, "likely" has no meaning. Good inputs are your own incident history, the experience of similar organizations, threat intelligence and test results.

**Impact** has direct and later effects. A data leak costs an investigation and notifications first, then perhaps lost customers, penalties and higher premiums. NIST warns that leaving out these secondary losses understates the total impact and misleads the choice of a response ([IR 8286](https://csrc.nist.gov/pubs/ir/8286/r1/final)).

The state of controls must be explicit:

| Term | Meaning | Use |
| --- | --- | --- |
| Inherent risk | Level that would exist without any specific action or control | Shows how much the organization depends on its controls |
| Current risk | Level today, with the controls that exist and work | Starting point of the decision |
| Residual risk | Level that remains after a response has been applied | Compared with tolerance, then accepted or treated further |

Only controls that **work** count. If the backup has never been restored, or if the firewall rules have not been reviewed for years, the estimate must not give them full credit. A control that is planned appears in the target, not in the current level.

> **Exam trap.** "The control is in place" and "the control is effective" are different facts. When a stem says that a control was installed but never tested, the current risk may be higher than reported: verify the control before you lower the rating.

<!-- section: analysis-methods | objectives: 2.2.2 -->
## Qualitative, semi-quantitative and quantitative analysis

No method is best in every case. The choice depends on the decision to support, the data available, the time and the culture of the organization.

| Method | How it works | Strengths | Limits |
| --- | --- | --- | --- |
| Qualitative | Levels such as low, medium, high, with a written definition of each | Fast; easy to discuss; covers reputation and safety | Few levels, so many ties; two experts can rate the same risk differently |
| Semi-quantitative | Scales or bins, such as 1–5 or 0–100, whose numbers mean something only inside the method | Finer ranking; easy to translate back into words | The numbers look more exact than they are; a score of 20 is not twice the loss of a score of 10 |
| Quantitative | Probability and monetary loss, often as ranges or distributions | Supports cost and benefit comparison; speaks to finance | Needs data, skill and time; weak assumptions hide behind precise figures |

This comparison follows [SP 800-30](https://csrc.nist.gov/pubs/sp/800/30/r1/final). Many organizations combine them: a qualitative pass over all scenarios, then a quantitative study of the few that drive a large decision.

The basic quantitative vocabulary:

- **Single loss expectancy (SLE)**: the expected loss from one occurrence.
- **Annualized rate of occurrence (ARO)**: how many times a year it is expected. Once in four years is 0.25.
- **Annualized loss expectancy (ALE)**: SLE multiplied by ARO.

```text
A stolen database would cost about 400,000 (SLE).
It is expected once in four years (ARO = 0.25).
ALE = 400,000 x 0.25 = 100,000 per year
```

The ALE is an average for comparison, not a forecast. In most years the loss will be zero; in one year it may be 400,000. A rare event that could close the company has a modest ALE, and still deserves the attention of leadership.

A **range** is more honest than one figure. "Between 250,000 and 700,000, most likely 400,000" shows the uncertainty, while "412,350" hides it. Tell the reader which assumptions move the result most.

> **Exam trap.** Quantitative does not mean objective. If the probabilities are guesses, the result is a guess with decimals. When a stem says that reliable loss data does not exist, a qualitative or semi-quantitative method with clear definitions is the better choice.

To make qualitative results repeatable, define each level with an example ("high: a legal penalty, or more than one day without service"), note the reason for each rating, use one table to combine likelihood and impact, and have more than one person rate each risk. A disagreement between experts is useful information: it usually shows a missing fact or an unclear scale.

| Situation | Suitable method |
| --- | --- |
| First assessment of a small organization, little data | Qualitative with defined levels |
| Two hundred risks to rank for a committee | Semi-quantitative scale |
| A board must choose between two costly programs | Quantitative, with ranges and stated assumptions |
| Possible harm to patients or loss of trust | Qualitative scale for that impact, beside any financial figure |

<!-- section: evaluation-ranking | objectives: 2.2.3 -->
## Comparing risks with criteria and ranking them

Evaluation answers one question: **does this level need action?** The reference is the set of criteria agreed during framing, never the personal opinion of the analyst.

| Result compared with criteria | Usual consequence |
| --- | --- |
| Within tolerance | The owner accepts it, and it is monitored; no further treatment is required |
| Outside tolerance | A response is proposed to the risk owner, with options and costs |
| Close to the limit, or very uncertain | More analysis, or closer monitoring, before a large expense |
| Above what the manager may decide | Escalation to the level that has the authority |

Then rank. A matrix of likelihood and impact gives a first order, but some facts can move a risk up or down:

- **A legal or contractual duty.** An obligation is not optional because its score is modest. It goes to the legal function and to the owner.
- **Severe impact with low likelihood.** Two risks with the same score are not equal if one of them could exceed the capacity of the organization.
- **Links between risks.** Several medium risks that depend on the same supplier or the same administrator may form one large risk.
- **Speed.** A risk that strikes in minutes leaves less room to react than one that builds over months.
- **Business priorities.** Leadership may give weight to a product launch or to a site that serves emergency services.

> **Exam trap.** Ranking by the severity of the vulnerabilities, by the age of the findings or by the ease of the fix looks reasonable, but the priority is the **risk to the business**. Quick fixes are welcome; they do not replace the order of priority.

The security manager proposes the ranking and explains the reasoning. The business owners confirm the impact, and the people with authority decide. If a director disputes a rating, go back to the criteria and the facts together. Changing a rating to please, or refusing to discuss it, both destroy the value of the process.

A ranking for decision fits on one page: the top risks, the current level against tolerance, the options, the cost, the owner, and what is expected from the reader.

<!-- section: reassessment-triggers | objectives: 2.2.4 -->
## When a new assessment is needed

A risk assessment describes one moment. NIST's control catalog asks for an update at a defined frequency **and** when a significant change occurs in the system, its environment or other conditions ([SP 800-53, control RA-3](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)). An annual calendar alone is not enough.

| Trigger | When to assess | What to look at |
| --- | --- | --- |
| Major change of a system or a process | Before approval of the change | New exposures, controls that no longer apply |
| Merger or acquisition | During due diligence, before signature, then before networks are connected | Inherited weaknesses, past incidents, legal duties, differences in appetite |
| New technology or new use of data | Before adoption, including a pilot with real data | Data exposure, supplier, skills, rules that apply |
| New supplier or change of ownership | Before signature, and when the change is known | Access, location, subcontractors, exit |
| New threat or newly published flaw | As soon as it is confirmed as relevant | Whether you are exposed, and which controls hold |
| Serious incident, yours or a close partner's | After containment, during the review | Wrong assumptions, weak controls, similar systems |
| New law, contract or market | Before the date of effect | New obligations and new consequences |
| Change in appetite or strategy | When leadership decides it | Risks accepted under the former limits |

The new assessment is often **targeted**. A change in the payment application calls for a review of that process and its dependencies, not of the whole organization. State which question it answers, and update the register with the result.

> **Exam trap.** For an acquisition, the best moment is **before** the contract is signed: the findings can still change the price, the conditions or the decision. Connecting the networks first and assessing later gives the buyer the weaknesses of the target at once.

> **Exam tip.** When a stem asks for the first step after a change in the environment, prefer the answer that determines the effect on risk. Updating a policy, buying a control or informing the regulator may follow, once the effect is known.

Accepted risks belong to this review as well. The acceptance was given for a level, a context and a period. If a weakness that nobody used last year is now being exploited in the sector, the owner must decide again with the new facts.

<!-- section: key-points -->
## Key points

- A scenario names a source, an event, a weakness, an asset and a business consequence. It has a period.
- Inherent is without specific controls, current is with the controls that work today, residual is after the response.
- Include secondary losses: customers, penalties, reputation.
- Qualitative is fast and coarse; semi-quantitative ranks better but its scores are not amounts; quantitative supports cost and benefit if data exists.
- ALE = SLE x ARO. It is an average, and it can hide a rare disaster.
- Compare with agreed criteria, then rank by risk to the business, not by technical severity or by ease of repair.
- Reassess on a schedule and on events: before a change, an acquisition or a new technology, and after a serious incident.
