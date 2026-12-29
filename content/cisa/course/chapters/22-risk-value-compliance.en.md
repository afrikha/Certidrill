Every IT decision balances three things: the risk taken, the value expected and the obligations that can't be negotiated. Management makes that balance. The auditor checks that it was made knowingly, by the right person, with reliable figures, and that somebody looks again when circumstances change. This chapter covers risk management, indicators, investment, legal duties and the newest item on the list, artificial intelligence.

<!-- section: it-risk | objectives: 2.2.1 -->
## Auditing the management of IT risk

The process has the same steps in most organizations: identify, analyze, treat, accept what remains, follow up. An audit asks whether each step gives a usable result.

| Step | What good looks like | Frequent weakness |
| --- | --- | --- |
| Identify | Business and IT staff contribute; suppliers, projects and new technology are included | A list written by the security team alone, copied from last year |
| Analyze | The same scales everywhere; likelihood and business impact are explained | Everything is "medium", or the score has no basis |
| Treat | A response chosen, with an owner, a date and a budget | An action without money or deadline |
| Accept | A person with authority signs for the residual risk | The IT manager accepts a risk of the sales process |
| Follow up | Status, indicators and changes are reviewed regularly | The register is opened once a year, before the audit |

[NIST IR 8286 Rev. 1](https://csrc.nist.gov/pubs/ir/8286/r1/final), published in December 2025, describes four responses to a harmful risk:

| Response | Meaning | Point to check |
| --- | --- | --- |
| Mitigate | Reduce the likelihood or the impact with controls | Are the controls in place and effective, or only planned? |
| Transfer | Share part of the consequences, for example with insurance | What isn't transferred: reputation, customer trust, legal duty |
| Avoid | Don't carry out the activity | Was the lost opportunity considered? |
| Accept | Live with the risk, within tolerance, and keep watching it | Is it within tolerance? Who signed, and until when? |

**The right owner.** The risk owner answers for the activity that would suffer and has the authority to act. The person who discovered the risk, the security manager and the auditor aren't owners. If the residual risk is above the tolerance that senior leadership set, the owner can't simply sign: the decision moves up to a level with more authority.

**The link with the enterprise.** IT risk must reach enterprise risk management in a form that can be compared with financial, legal or operational risk. A list of 400 technical weaknesses isn't a risk report. The IT register is grouped, expressed as an effect on objectives and passed upward. Then the decisions have to come back down, so that owners know which priorities changed.

Suppose that you find an accepted risk concerning an old billing server. The form is signed by the infrastructure manager, two years ago, with no expiry date. Since then, the number of invoices has tripled. Three defects appear: the signatory doesn't own the billing process, nobody reviewed the acceptance, and the facts behind it have changed. The correct request is a new assessment and a decision by the business owner. It isn't for the auditor to declare that the risk is unacceptable, although the auditor can report it to a higher level if management accepts more than the organization allows.

> **Exam trap.** Without an inventory of assets and processes, a risk assessment can't be complete. If a stem describes an elaborate scoring method and mentions in passing that the inventory is out of date, the inventory is the greater concern.

<!-- section: indicators | objectives: 2.2.2 -->
## Performance and risk indicators

A key performance indicator (KPI) tells whether an activity achieves its aim. A key risk indicator (KRI) warns that exposure is rising. [NIST SP 800-55 Vol. 1](https://csrc.nist.gov/pubs/sp/800/55/v1/final) also separates **leading** indicators, which give notice before an event, from **lagging** ones, which record what has happened.

| Indicator | Type | What it tells |
| --- | --- | --- |
| Share of incidents resolved within the agreed time | KPI, lagging | Whether the service met its commitment |
| Number of critical systems whose support ends within 12 months | KRI, leading | Exposure that will grow unless somebody acts |
| Hours of unplanned downtime last quarter | Lagging | Damage already done |
| Share of privileged accounts not reviewed on time | KRI, leading | A control is weakening |

Judge an indicator with four questions:

1. **Which objective does it serve?** A number that nobody would use to decide is noise.
2. **What is the target or threshold,** who approved it, and does it follow the risk tolerance?
3. **Are the data reliable?** Look at the source, the completeness of the population, the calculation, and who produces the figure. When people measure their own performance, somebody else should check.
4. **What happens at the threshold?** There must be a named person, an action and a time limit.

The third question often decides the exam answer. Suppose that a dashboard shows 98% of servers patched on time. The figure comes from the patching tool, which knows 1,000 servers: 980 are up to date. The network scan finds 1,250. The proven rate is 980 out of 1,250, or about 78%, and the 250 unknown servers are probably the least well managed. The calculation was right; the population was wrong.

The fourth question finds the other classic defect. An indicator has been red for five months, each report shows it, and there is no decision in the minutes. The measurement works and the governance doesn't.

Beware of measures that change behavior. A service desk judged only on closed tickets will close them, solved or not. Add a quality measure, such as the share of reopened tickets.

> **Exam trap.** Before you use a management figure as evidence, check that it is complete and accurate. "Accept the dashboard because the tool is automated" is wrong: a tool can calculate perfectly on incomplete data.

<!-- section: portfolio-value | objectives: 2.2.3 -->
## Portfolio, funding and benefits

The IT portfolio is the whole set of investments: projects, services in operation and assets. Managing it means choosing between them, not approving each request on its own merits. [NIST SP 800-100](https://csrc.nist.gov/pubs/sp/800/100/upd1/final) presents a cycle in three phases, taken from the United States audit office: select, control, evaluate.

| Phase | Management's question | What the auditor tests |
| --- | --- | --- |
| Select | Which investments, in which order? | The same criteria for all: benefit, cost, risk, strategic contribution. Decisions by a body that represents the business |
| Control | Is the investment on course? | Comparison with the approved baseline; decisions to correct, reduce or stop |
| Evaluate | Did we get what we paid for? | Benefits measured against the business case, by someone other than the project team; lessons used in the next selection |

What to look for:

- **Mandatory work comes first, then ranking.** A legal requirement may outrank a more profitable project. But "it's mandatory" must be proved, because the label is an easy way around the queue.
- **Total cost.** The purchase price is a part. Operation, support, licenses, training, integration and removal complete it.
- **Decisions to stop.** A portfolio in which no project has ever been stopped deserves a question. Money already spent isn't a reason to continue; only future costs and benefits count.
- **Run and change.** If maintenance absorbs nearly all of the budget, the strategy can't be delivered, whatever the plan says.
- **Benefits have an owner.** A business manager must be accountable for them after the project team has left. If nobody recorded the situation before the project, no one can prove the improvement.

Who pays also influences behavior. When IT looks free, demand has no limit. When costs are charged to departments, some may buy cheaper services outside and escape the controls. Neither model is wrong if the rules are clear and reviewed.

> **Exam trap.** "Delivered on time and within budget" proves good project management. It doesn't prove value. The best evidence of value is a measured result compared with the approved business case.

<!-- section: obligations | objectives: 2.2.4 -->
## Legal, contractual and privacy obligations

An organization can't comply with a rule that it doesn't know. The Cybersecurity Framework asks for legal, regulatory and contractual requirements, privacy included, to be understood and managed. The audit trail runs in one direction:

```text
Obligation -> applicability -> owner -> requirement -> control -> evidence -> review
```

Choose a few obligations and follow each to the end. Then go backwards: take a new product, a new country or a new supplier, and ask who examined the obligations that came with it.

| Link in the chain | Evidence | Typical gap |
| --- | --- | --- |
| Known | A register covering laws, contracts and commitments; a watch on changes | Contracts are forgotten, or the register covers the head office only |
| Interpreted | An opinion from legal counsel or the privacy function | IT decided alone that the law doesn't apply |
| Owned | One name per obligation | "Legal department" as owner of a technical control |
| Turned into controls | A mapping between requirement and control, tested | A policy quotes the law and no control exists |
| Reviewed | Updates after a change of law, activity or supplier | The register is dated two years ago |

**Privacy** brings its own questions, wherever the organization operates: which personal data are held, for what purpose, on what legal basis, who receives them, in which countries they are stored, how long they are kept, and how the organization answers a request from the person concerned. The starting point is an inventory of processing. Without it, neither retention nor access requests can be handled reliably. Collecting less is also a control: data that were never collected can't leak.

The auditor's role has limits. You compare practice with obligations as counsel has interpreted them; you don't give a legal opinion. When you discover a possible breach of the law, gather the facts, preserve the evidence and inform the appropriate level, with legal counsel. You don't contact the authority or the customer on your own initiative, unless your mandate or the law requires it.

> **Exam trap.** A new regulation has just been published. The FIRST step is to establish whether and how it applies, with legal counsel. The gap analysis comes next, and controls after that.

<!-- section: ai-oversight | objectives: 2.2.5 -->
## Oversight of artificial intelligence

Artificial intelligence (AI) systems are software, so the usual controls apply. They add particular risks: a model can be wrong with confidence, treat groups of people unequally, reveal data, or lose accuracy as the world changes. The [NIST AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf), which is voluntary, organizes the work into four functions: Govern, Map, Measure and Manage. Here is how its ideas become audit questions:

| Theme | Question | Evidence |
| --- | --- | --- |
| Inventory | Do we know every use, including features added by suppliers and tools used by staff without approval? | Register compared with purchases, network traffic and interviews |
| Accountability | Which executive answers for decisions about the risk? Which business owner answers for each use? | Named roles, approvals before launch |
| Purpose and level of risk | What is it used for, who could be harmed, and may it proceed? | Assessment by use; stricter rules for hiring, credit or health |
| Data | Where do training and input data come from? Are they lawful, relevant, representative and protected? | Origin records, quality tests, contract terms |
| Human review | Can a competent person understand, question and override the result? | Reversal rates, time spent per case, training |
| Monitoring | Is performance measured after launch, and not only by those who built the model? | Thresholds, trends, incidents, a way to switch the system off |

**Start with the inventory.** Testing the fairness of one model has little value for governance if twenty others are unknown.

**Human review must be real.** Suppose that a lender uses a model to reject applications, and employees "confirm" each result. The log shows 600 confirmations per person per day and not one reversal in a year. The control exists on paper. The likely cause is time or training, and the finding is that the decision is in fact automatic.

**Suppliers remain in scope.** Buying a model doesn't transfer responsibility for the decisions made with it. Check the contract for the use of your data, notice of changes to the model, test information and support after an incident.

> **Exam tip.** When several AI answers look modern and attractive, prefer the one that establishes governance: known uses, an accountable owner, and a rule about which uses need approval. A ban on all AI rarely wins, since staff would simply go on without telling anyone.

<!-- section: situations | objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5 -->
## Situations and best next steps

| Situation | Best next step for the auditor | Why not the tempting alternative |
| --- | --- | --- |
| Management accepts a risk that you consider too high | Compare it with the approved tolerance, discuss it, then report to a higher level if it exceeds the limit | Refusing the acceptance isn't your decision |
| All indicators are green, yet customers complain | Check what the indicators measure and where the data come from | Adding more indicators repeats the defect |
| A project ended a year ago with no benefits review | Ask who owns the benefits and whether a starting value exists | Calculating the benefits yourself puts you in management's place |
| Staff use a public AI service with customer data | Establish which data and how widespread it is, and tell management promptly | Waiting for the final report leaves the exposure open |

<!-- section: key-points -->
## Key points

- A risk needs an owner with authority over the activity, a response and a date. Acceptance is limited by tolerance and reviewed.
- IT risks are expressed as effects on objectives, so that they can join enterprise risk management.
- An indicator needs an objective, a threshold, complete data and an action. Check the population before the percentage.
- Select with common criteria, control against a baseline, evaluate the benefits. Money already spent doesn't justify more.
- Follow each obligation from applicability to evidence. Legal counsel interprets; the auditor doesn't.
- For AI: inventory first, then accountability, data, genuine human review and monitoring after launch.
