A security strategy explains how the organization will move from the protection it has to the protection it needs, in what order and at what cost. It is judged by the decisions it makes possible, not by its length. This chapter follows the path that exam questions follow: establish where you are, agree on where to go, choose and adapt a framework, justify the money, then keep leaders on board while the world changes.

<!-- section: gap-analysis | objectives: 1.2.1 -->
## From the current state to the target state

The order matters more than the documents:

1. **Set the scope and the objectives.** Whole organization, one subsidiary, one critical service? Which business goals are concerned?
2. **Describe the current state.** Use what exists: risk assessments, audit reports, incidents, inventories, interviews. Record what is really done, not what the policy says.
3. **Define the target state** with the business: the outcomes needed to stay within the risk appetite and to meet obligations, taking into account foreseeable changes such as a new market or a cloud migration.
4. **Analyze the gaps** between the two, in people, processes and technology.
5. **Prioritize** and build the action plan: action, priority, owner, deadline, resources.
6. **Carry it out, measure, and update** the description of the current state.

The [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) uses the same logic with a Current Profile and a Target Profile.

The target is **the level the business needs**, not the highest level that exists. A small wholesaler and a payment processor can use the same framework and aim for very different results. Going beyond the need spends money that would reduce a larger risk elsewhere.

What decides the priority of a gap?

| Criterion | Question to ask |
| --- | --- |
| Risk reduced | Which business loss becomes less likely or less severe? |
| Obligation | Is there a legal or contractual deadline? |
| Dependency | Do other actions need this one first (for example, an inventory before a patching target)? |
| Cost and effort | What can be done quickly with the present team? |
| Capacity for change | How many changes can the business units absorb at the same time? |

> **Exam trap.** If the stem says that the current state is unknown, the answer is to assess it, not to write the roadmap or select a solution. If the current state is known and the target isn't agreed, the next step is to define the target with the business.

<!-- section: roadmap | objectives: 1.2.1 -->
## Strategy, roadmap and plan

| Document | Horizon | Contains | Main reader |
| --- | --- | --- | --- |
| Strategy | Several years | Objectives tied to business goals, principles, target state, main choices | Board and senior management |
| Roadmap | The same period, in steps | Initiatives in order, dependencies, milestones, decision points | Senior management, steering committee |
| Annual plan | One year | Projects, budget, people, measures and targets | Program and project leaders |

A usable roadmap mixes early results with foundations. Quick improvements that remove a visible risk (closing unused remote access, testing the restoration of critical backups) show progress and win confidence. Foundations (inventory, ownership, identity management) take longer and make the rest possible. A roadmap made only of foundations loses its sponsors before the first result.

Every initiative should point back to a strategic objective, and every objective to a business goal. If you can't trace the link, question the initiative.

<!-- section: frameworks | objectives: 1.2.2 -->
## Choose a framework, then tailor it

A framework provides a common vocabulary, a reasonably complete list of subjects and a basis for comparison. The families answer different needs:

| Need | Kind of reference | Example |
| --- | --- | --- |
| Discuss outcomes with leaders and describe current and target states | Outcome framework | NIST Cybersecurity Framework 2.0 |
| Prove to customers that a management system exists, through certification | Certifiable management system standard | ISO/IEC 27001 |
| Choose and specify controls | Control catalog and baselines | NIST SP 800-53 and SP 800-53B |
| Decide, system by system, whether the risk of operating is acceptable | Risk management process | NIST SP 800-37 (Risk Management Framework) |
| Satisfy a regulator or a sector | Prescribed scheme | The one named by the regulator or the contract |

These references combine well. An organization can describe its goals with the Cybersecurity Framework, select controls from a catalog and certify one part of its activity. The Framework states desired outcomes and doesn't prescribe how to reach them, so it can't replace a control standard. Its four Tiers (Partial, Risk Informed, Repeatable, Adaptive) describe how rigorous risk governance and management are. They don't replace a risk assessment, and reaching Tier 4 everywhere is not an objective in itself.

**Selection criteria**, in the usual order: obligations and customer requirements, fit with the business and its size, what the organization or its group already uses, skills and cost, then popularity in the sector.

**Tailoring** means keeping what the risks justify, and explaining the rest. [NIST SP 800-53B](https://csrc.nist.gov/pubs/sp/800/53/b/upd1/final) describes the usual operations: identify the controls shared by several systems, set aside those that don't apply, choose compensating controls, assign values to parameters, and add controls where the risk requires more.

Three limits apply:

- A control isn't removed just because it is inconvenient. Each removal has a risk-based reason, is recorded and is approved by the person responsible.
- A control required by law, regulation or contract can't be tailored out by an internal decision.
- Adding is part of tailoring. A baseline protects a typical organization, not yours.

> **Exam trap.** "Implement the whole framework to reach best practice" and "write our own framework from scratch" are the two extremes. The better answer starts from a recognized reference and adapts it to risks, obligations and resources, with the reasons documented.

<!-- section: business-case | objectives: 1.2.3 -->
## Build the business case

A business case helps leaders choose between spending on this and spending on something else. It answers their questions in their order:

1. **The problem in business terms**: which objective is threatened, how, and what a loss would cost.
2. **The options**, always including the present situation continued.
3. **Full cost over the life of each option**: purchase, integration, staff, training, maintenance, effect on productivity, end of life.
4. **Benefits**: risk reduced, obligations met, savings, new business made possible.
5. **Risks and assumptions**, with the uncertainty stated honestly.
6. **Recommendation, timetable, sponsor** and the decision requested.
7. **Measures of success**, fixed before approval: a target, a date and a responsible person.

An example. A wholesaler estimates that an extended stoppage of its ordering platform would cost 900,000 and could happen about once in five years. The average expected loss is therefore 900,000 × 0.2 = 180,000 a year. Over three years:

| Option | Cost over 3 years | Expected loss over 3 years | Total | Net benefit compared with A |
| --- | --- | --- | --- | --- |
| A. Continue as today | 0 | 540,000 | 540,000 | 0 |
| B. Better procedures and training | 60,000 | 360,000 | 420,000 | 120,000 |
| C. Continuous detection and tested recovery | 210,000 | 180,000 | 390,000 | 150,000 |
| D. Rebuild the platform | 600,000 | 60,000 | 660,000 | -120,000 |

Option D reduces the risk most but costs more than it saves. Option B is the cheapest to buy. Option C offers the best net benefit. The table isn't the whole decision, though: if leadership has set a limit of 100,000 a year for this expected loss, B (120,000 a year) fails that limit, while C (60,000) meets it. If a law required the rebuild, D would be examined for that reason. And a frequency of "once in five years" is an estimate, so show what happens to the ranking if it is wrong.

Non-financial effects belong in the case too: patient safety, trust, a license to operate. Describe them concretely instead of inventing a figure.

After the investment, compare the results with the promise. Did the expected risk reduction happen, at the expected cost? A review of this kind protects the credibility of your next request.

> **Exam trap.** Fear, a competitor's incident or a vendor's figures attract attention, but they don't make a case. The best justification links the spending to a business objective and a risk reduction that leaders can weigh against its cost. The most secure option isn't automatically the best one.

<!-- section: sponsorship | objectives: 1.2.4 -->
## Win and keep sponsorship

Support shows in actions: resources granted, decisions made on time, managers held to the rules, leaders who follow the policy themselves. A signature on a policy without these isn't support.

| To obtain it | To keep it |
| --- | --- |
| Speak with key leaders individually before the meeting, and learn what each one fears and needs | Report results against what was promised, including delays |
| Link the proposal to an objective they already defend | Bring decisions, not only information |
| Find an executive sponsor who presents the case with you, ideally from the business and not only from IT | Give credit to the business units for their progress |
| Offer real options with consequences | Ask for the sponsor's help early, before a problem becomes a crisis |

A **steering committee** makes support durable, because units that took part in setting priorities defend them. When a business unit resists, look for the reason first. The control may block its work, or nobody may have explained the risk. An adapted solution lasts longer than an order from above; escalate if the disagreement leaves a risk outside tolerance.

If leadership refuses the budget, don't hide the consequence and don't stop at the refusal. Explain which risks stay above the agreed level, propose a reduced or phased option, and obtain an explicit decision from someone with the authority to accept them. Then record it.

<!-- section: strategy-revision | objectives: 1.2.4 -->
## Revise the strategy

Review the strategy at a planned interval, usually once a year with the business planning cycle, and whenever an event changes its assumptions. [NIST SP 800-100](https://csrc.nist.gov/pubs/sp/800/100/upd1/final) names the main families of triggers: a change in the law, a change in the organization's priorities, and new security issues such as new threats or technologies.

| Event | First question | Likely effect on the strategy |
| --- | --- | --- |
| Acquisition of a company | What risks, obligations and commitments come with it? | New scope, integration plan, two cultures to reconcile |
| Decision to move main systems to the cloud | Which responsibilities change hands, and which stay? | Different skills, contracts and controls |
| New privacy or sector law | Does it apply to us, and from when? | New requirements and deadlines on the roadmap |
| Business units adopt AI tools | Which uses exist already, with which data? | Rules of use, supplier assessment, training |
| Serious incident | Which assumption proved wrong? | Priorities revised after the lessons learned |
| Budget cut | Which objectives can no longer be reached on time? | Reordered roadmap and risks to accept |

The method doesn't change: measure the effect on risks and objectives, revise the target and the priorities, obtain approval again, then tell the people who carry out the plan. A strategy changed without a new approval is no longer the one that leadership supports.

> **Exam trap.** When the business strategy changes, the first step is to assess the effect on the security strategy. Keeping the approved plan until the annual review leaves it out of step; replacing it entirely discards work that may still be valid.

<!-- section: key-points -->
## Key points

- Current state, agreed target, gaps, priorities, roadmap: a missing step is usually the right answer to "what FIRST?".
- The target is the level that the business needs and accepts to pay for, not the maximum.
- A framework is a starting point. Tailor it with documented, approved, risk-based reasons, and never remove a legal or contractual requirement that way.
- A business case compares options, including doing nothing, over their full life, and fixes the measures of success in advance.
- Net benefit and tolerance decide together: the cheapest option may leave too much risk, and the strongest may cost more than it saves.
- Sponsorship is visible in resources and decisions. A refused budget leads to an explicit, recorded risk decision.
- Business, technology, legal and threat changes all trigger a review of the strategy, followed by a new approval.
