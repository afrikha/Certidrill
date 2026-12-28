Once a risk is ranked, someone with authority has to decide what to do about it, live with what remains, and notice when the situation changes. This chapter follows that path: response, ownership, register, indicators, and the link with the risk management of the whole enterprise. The most frequent trap is a security manager who decides in the place of the business.

<!-- section: response-options | objectives: 2.3.1 -->
## Choosing a response

| Response | What it does | Suits a situation where | Watch for |
| --- | --- | --- | --- |
| Accept | Keeps the risk as it is, knowingly | The level is within tolerance, or no option is worth its cost and the right authority agrees | It is a recorded decision with monitoring, not silence |
| Avoid | Stops or does not start the activity that creates the risk | The level is unacceptable and no affordable control brings it down | The lost opportunity is a cost too |
| Mitigate | Lowers likelihood, impact or both with controls | A control exists whose cost fits the reduction | The control can bring new risks and needs running costs |
| Share or transfer | Moves part of the financial effect or of the work to another party: insurance, contract, partner | The other party can carry it better | Likelihood, reputation and legal accountability remain |

NIST states clearly that transferring a risk reduces neither the likelihood of the harmful event nor its consequences for operations and people ([SP 800-39](https://csrc.nist.gov/pubs/sp/800/39/final)). Insurance pays a bill; it does not bring customers back, and it may exclude losses when promised controls were not in place.

> **Exam trap.** Outsourcing a service does not transfer accountability. If the provider leaks the data, the organization still answers to its customers and to the authorities. Choose the option that keeps oversight: requirements in the contract, evidence, and a named internal owner.

Responses can be combined and can follow each other in time. A company may accept an exposure for two weeks, add monitoring at once, and replace the weak component in the next quarter.

**Cost against benefit.** A control is reasonable when the reduction of risk is worth more than the total cost of the control over its life: purchase, integration, staff, training, maintenance and effect on productivity.

```text
Expected annual loss today:              100,000
Expected annual loss with the control:    20,000
Annual cost of the control:               50,000
Net annual benefit: 100,000 - 20,000 - 50,000 = 30,000
```

The control is justified on these figures. At an annual cost of 90,000 it would not be, unless a legal duty, safety or an extreme loss changes the reasoning. Obligations are not subject to this calculation in the same way: the question becomes how to comply at a reasonable cost, not whether to comply.

> **Exam trap.** The purpose is not to remove all risk. The best answer brings the risk **within tolerance at a reasonable cost**. An option that promises zero risk, or the strongest technology on the market, is usually wrong.

When the best control cannot be used, for example because a medical device accepts no update, look for a **compensating control**: isolation, restricted access, monitoring. Then calculate the residual risk again and have it accepted.

<!-- section: ownership-acceptance | objectives: 2.3.2 -->
## Risk owners and acceptance of residual risk

The **risk owner** is accountable for the risk: this person chooses the response, provides or obtains the means, and accepts what remains. It must be someone whose objectives suffer if the risk occurs, and who has the authority and the budget to act. In most cases that is the manager of the business process.

| Activity | Business risk owner | Information security manager | Senior management | Internal audit |
| --- | --- | --- | --- | --- |
| Identify and analyze the risk | Provides the business impact | Leads the method, advises | Sets criteria and appetite | Reviews the process independently |
| Choose the response | Decides within delegated limits | Presents options and recommends | Decides above those limits | Does not decide |
| Accept residual risk | Accepts within delegated limits | Records and informs; does not accept for the business | Accepts what exceeds them | Does not accept |
| Implement controls | Sponsors | Coordinates and follows | Removes obstacles | Checks afterwards |

The level of acceptance follows the level of risk. A written scale is useful: a department head may accept a medium risk, a high one goes to an executive, and a risk that exceeds the appetite goes to the top of the organization.

> **Exam trap.** If a business manager refuses a control that you recommend, you neither impose it nor accept the risk yourself. Make sure that the manager understands the consequence, check that the level is within their authority, and escalate through the agreed path if it is not. Then document the decision.

A good acceptance record contains:

- the risk, its current and residual level, and the tolerance;
- the options that were studied and why they were not chosen;
- the name and role of the person who accepts, and the date;
- the conditions: compensating controls, monitoring, limits of use;
- an expiry or review date, and the events that would reopen the decision.

An acceptance with no end date slowly becomes a permanent exception. If the owner leaves the organization, the risk needs a new owner, who confirms or reviews the decision.

After a response has been implemented, compare the **actual** residual risk with the one that was expected. If it is still above tolerance, the work is not finished: the owner adds a treatment, changes the response, or escalates.

<!-- section: register-treatment-plan | objectives: 2.3.3 -->
## Risk register and treatment plan

The **risk register** is the shared memory of the risks. The **treatment plan** is the list of actions that change them. The first says what the situation is; the second says who does what by when.

| Register field | Why it matters |
| --- | --- |
| Identifier, scenario, category | One risk, one line, the same wording everywhere |
| Current likelihood, impact and level | Starting point, with its date |
| Priority | Order of attention |
| Response and its cost | The decision that was taken |
| Residual level | What the owner accepts |
| Risk owner | One accountable name, not a department |
| Status and next review | Prevents the register from becoming an archive |

The treatment plan adds, for each action: the person responsible, the resources, the milestones, the deadline, the dependencies and the evidence that will show it is complete. In United States federal practice, this role is held by a plan of action and milestones.

An action is closed when somebody has **verified** that the control works and that the level has moved, not when the project manager says that the installation is over. The register is then updated.

| Observation | Best next step |
| --- | --- |
| A deadline has passed and the owner is silent | Contact the owner, find the cause, evaluate the exposure during the delay, then escalate by the agreed path |
| The budget of an action has been cut | Show the owner and management the risk that remains, and obtain a new decision |
| The control is installed but the indicator does not move | Test the control, review the analysis, choose another response if needed |
| A risk no longer exists because the system was retired | Archive it with the reason, and keep the history |
| An audit finds a risk that the register lacks | Assess it, add it with an owner, and look at why it was missed |

> **Exam trap.** The security manager keeps the register, but keeping it does not make this person the owner of its risks. A register where the security function owns every line shows that the business has not taken its decisions.

The register is sensitive: it lists the weak points of the organization. Limit access to it, and share extracts suited to each reader.

<!-- section: indicators-monitoring | objectives: 2.3.4 -->
## Key risk indicators and monitoring

Monitoring answers three questions, which NIST calls compliance, effectiveness and change: was the response implemented, does it reduce the risk as expected, and has something changed around it? The second question is harder than the first. A control can be applied exactly as written and still not lower the risk.

| Indicator | Shows | Example |
| --- | --- | --- |
| Key performance indicator (KPI) | How well an activity meets its goal | Share of critical patches installed on time |
| Key risk indicator (KRI) | That a risk is moving toward or beyond a limit | Number of critical systems still exposed after 20 days |
| Leading | A warning **before** the limit is crossed | Growing number of dormant privileged accounts |
| Lagging | A confirmation **after** the event or the breach of the limit | Number of incidents caused by such accounts |

The same measure can serve as a KPI and as a KRI; what differs is the question it answers. The best KRIs are linked to an identified risk, move early, are measurable at a reasonable cost, and lead to an action.

Each KRI has a definition, a source, a frequency, an owner, and **thresholds** derived from the risk tolerance. Suppose that the tolerance is to correct critical flaws on key systems within 30 days:

| Level | Value | Action |
| --- | --- | --- |
| Normal | All corrected within 20 days | Usual reporting |
| Warning (leading) | A system still exposed after 20 days | The system owner explains and corrects |
| Breach (lagging) | A system still exposed after 30 days | Immediate information of the risk owner; treatment or formal acceptance |

The warning is set below the tolerance on purpose, so that there is still time to act. This follows the logic of [IR 8286C](https://csrc.nist.gov/pubs/ir/8286/c/r1/final): crossing a leading indicator can wait for the normal report, crossing a lagging one is reported without waiting.

> **Exam trap.** A large volume of data is not good monitoring. "Two million blocked connections" tells a risk owner nothing. If no decision depends on a value, it is not a key indicator.

When a KRI crosses its threshold, the first step is to validate the value and find the reason: a real increase, a failing control or a measuring error. Then inform the owner with the consequence and the options. Raising the threshold to return to green is only acceptable if the people who set the tolerance decide to change it.

Accepted risks are monitored too. Their level can leave the tolerance without any action on your side, because the threat, the asset or the law has changed.

<!-- section: enterprise-communication | objectives: 2.3.5 -->
## Enterprise risk management and communication

Information security risk is one risk among others: financial, legal, operational, safety. Enterprise risk management (ERM) compares them and distributes resources. The security manager feeds it with risks that are expressed in its language.

| ERM needs | What the security manager does |
| --- | --- |
| Comparable scales | Uses the enterprise criteria, or a documented conversion |
| A common wording and time frame | Normalizes similar risks from several units before adding them |
| Consolidated view | Groups many system risks into a few enterprise risks, for example "loss of the ordering service" |
| Effect on objectives | Relates each risk to revenue, service, legal duties or reputation |
| Two-way flow | Reports upward, and brings changes of appetite and priorities back to the teams |

Grouping must not hide anything. Ten medium risks that share one supplier can be a high risk at enterprise level, although no single line looked alarming.

The same risk is told differently to each audience:

| Audience | Wants to know | Suitable form |
| --- | --- | --- |
| Board | Is the organization within its appetite, and what decision is expected from us? | One page: main risks, trend, decisions |
| Executives and risk committee | Priorities, costs, options, delays | Ranked list with owners and status |
| Process and risk owners | My risks, my actions, my deadlines | Extract of the register |
| Technical teams | What to correct, in which order, and why | Detailed findings with asset and date |
| Audit and regulators | Evidence that the process works | Method, records, decisions |

> **Exam tip.** Between two reports to leadership, choose the one that links the risk to a business objective and asks for a decision. The number of vulnerabilities is a detail for the technical team.

Be honest about uncertainty, and report bad news early. A risk that exceeds the agreed limits is escalated when it is known, not at the next quarterly meeting.

<!-- section: key-points -->
## Key points

- Accept, avoid, mitigate, share or transfer: the choice brings the risk within tolerance at a reasonable cost.
- Insurance and outsourcing share money or work. Likelihood, reputation and accountability stay.
- The risk owner is a business manager with authority and budget; the security manager advises, records and follows.
- Acceptance is written, given at the right level, conditional and time-limited.
- The register describes risks, the treatment plan describes actions; close an action only after verification.
- A KRI has a threshold linked to tolerance. Leading indicators warn before the limit, lagging ones confirm after it.
- In ERM, use common scales, group related risks and speak of business objectives.
