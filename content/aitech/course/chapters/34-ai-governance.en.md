An insurance company discovers that it uses 23 AI tools. The IT department knew about nine. One of the others scores job applications, and nobody can say who chose it. The company does not control what it does with AI. **Governance** is the set of rules, roles and checks that gives this control: who may use AI for what, who decides, how risks are assessed and followed, and how the company proves that it respects its obligations. This chapter follows that company through policy, risk management and compliance. The principles behind the rules are in chapter 31.

<!-- section: three-parts | objectives: 3.4.1, 3.4.2, 3.4.3 -->
## Three parts that work together

| Part | Question it answers | Typical evidence |
| --- | --- | --- |
| **Policy** | What do we allow, forbid and require? | Written rules, list of approved tools, named roles |
| **Risk management** | What can go wrong in this use, how serious is it, what do we do? | Assessment, risk register, measures, tests, monitoring |
| **Compliance** | Which laws, contracts and standards apply, and can we prove we follow them? | Records, notices, audit results |

They need each other. A policy without risk management treats a spelling assistant and a credit score in the same way. A risk assessment without a policy ends with nobody obliged to act. And the law sets a minimum, not the company's own limits.

Governance is not the work of the IT department alone. It brings together the business owner, security, privacy, legal, human resources and the people who know the task.

<!-- section: policy | objectives: 3.4.1 -->
## Policy: rules people can apply

An AI policy is short, concrete and known. It covers at least:

| Element | Example |
| --- | --- |
| Scope | Employees, contractors and suppliers; bought tools, internal models, and AI functions inside other software |
| Approved tools | A list, with the class of data allowed in each (chapter 32) |
| Allowed uses | Drafts, summaries, search in internal documents, code suggestions with review |
| Forbidden uses | Final decision on a person without human review; secret data in a public tool |
| Conditions | Check facts before sending, tell customers when they talk to a machine, keep a record |
| Roles | Owner of each system, committee for sensitive cases, contact for questions |
| Exceptions | How to ask, who answers, for how long the exception is valid |
| Incidents | What to report, to whom, how fast |

An extract from the insurer's policy:

```text
4.1 Generated text sent to a customer is read by an employee first.
4.2 A tool that ranks, scores or selects people needs the approval of
    the AI committee before any test with real data.
4.3 A new tool is requested with the form AI-1. Answer: 10 working days.
4.4 An exception has an owner and an end date of 6 months at most.
```

The human resources team wants to try a CV-scoring tool next week, with real applications, "only as a test". Rule 4.2 applies: the approval comes before any test with real data, and calling it a pilot changes nothing. The team can use invented applications while it waits, because the rule covers real data only.

> **Exam trap.** A policy without a control is a wish. "Employees must not paste confidential data" needs an approved alternative, training, a technical check and a consequence. When a case says that the rule exists and is not followed, writing the rule again is not the answer.

A policy that forbids everything pushes people towards hidden use. A policy that nobody updates describes last year's tools: give it an owner and a review date.

<!-- section: inventory-roles | objectives: 3.4.1, 3.4.2 -->
## First step: know what is used, and who owns it

Nobody can assess an unknown tool, so the **inventory** comes first. For each system it records the purpose, the owner, the supplier and version, the data used, the people affected, the level of risk and the date of the last review. AI functions that appear in existing software after an update belong there too.

| Role | Decides or does |
| --- | --- |
| Executive leadership | Sets how much risk the company accepts; answers for it |
| AI committee | Examines sensitive uses, arbitrates, follows incidents |
| Business owner of the system | Defines the purpose, accepts the remaining risk within the limits, can stop the system |
| Technical team | Builds, tests, monitors, documents |
| Security, privacy, legal | Assess their part, advise, can block according to the policy |
| Users | Follow the conditions, check results, report problems |

The owner is a person with a name and authority over the use. "The data team" or "the supplier" is not an owner. If the owner leaves, a new one is named. The insurer suspends a system without an owner.

<!-- section: risk-management | objectives: 3.4.2 -->
## Risk management: the four functions

The NIST AI Risk Management Framework (AI RMF 1.0) is a voluntary framework for organizations of any size or sector. It has four functions.

| Function | Meaning | At the insurer, for a claims assistant |
| --- | --- | --- |
| **GOVERN** | Culture, policies, roles, accountability; it runs through the three others | The policy, the committee, the training, the named owner |
| **MAP** | Establish the context: purpose, people affected, what could go wrong | It proposes an amount; a wrong one hurts a customer in difficulty |
| **MEASURE** | Test, analyze and follow the risks with suitable measures | Error rate by type of claim and by group of customers, before launch and after |
| **MANAGE** | Prioritize, treat, respond, watch; decide whether to continue | Employee approval above an amount, monthly review, procedure to switch off |

Remember the direction. You can't measure what you haven't mapped. Still, it is not a checklist to run once: the work repeats throughout the life of the system. The framework doesn't say how much risk is acceptable. That limit, the **risk tolerance**, belongs to the organization, within the law.

> **Exam trap.** Place the activity, not the word. Listing who could be harmed is MAP. Computing the error rate is MEASURE. Deciding to suspend the tool is MANAGE. Writing the policy and defining the roles is GOVERN.

<!-- section: assess-treat | objectives: 3.4.2 -->
## Assess a risk and choose a response

Assess the **use**, not the technology. The same language model carries little risk when it suggests titles for a newsletter, and a lot when it sorts claims for refusal. Two dimensions are enough to begin: the likelihood of the event and its impact. The insurer scores each from 1 to 5 and multiplies them. Its tolerance: up to 6, the owner accepts; from 7 to 14, a measure is required; from 15, no launch before the committee's decision.

| Use | Likelihood | Impact | Score | Result |
| --- | --- | --- | --- | --- |
| Titles for the internal newsletter | 4 | 1 | 4 | Accepted by the owner |
| Summary of claims for employees | 3 | 4 | 12 | Measure required |
| Automatic refusal of claims | 3 | 5 | 15 | Committee, no launch |

This scale is the insurer's own: another company may choose other limits. A score helps to compare and to prioritize; it doesn't replace judgment.

There are four possible responses:

- **Mitigate**: reduce the likelihood or the impact. An employee approves each refusal.
- **Avoid**: don't do it, or stop. The automatic refusal is abandoned.
- **Transfer**: share the consequences with another party, by insurance or contract. Accountability towards customers stays.
- **Accept**: a decision written and signed by someone entitled to take it, within the tolerance.

The risk that remains after the measures is the **residual risk**. It is documented and accepted by the right person; don't assume it is zero.

A risk also moves. Assess again when the purpose, the model, the data, the users or the law change, and after an incident. The insurer's summary tool was approved for employees. Opening it to customers is a new use, with new people exposed to its errors: the old approval doesn't cover it.

> **Exam trap.** A successful pilot with 20 trained volunteers doesn't validate a deployment to 5,000 customers. The assessment comes before the change of scale.

<!-- section: third-party-incidents | objectives: 3.4.1, 3.4.2 -->
## Suppliers, incidents and end of life

**Suppliers.** Buying a tool transfers work, not responsibility. Before the purchase, ask for the intended use, the known limits, the tests, the use made of your data and the notice given before a change of model. After it, follow the versions and keep a plan for the day the service fails or closes.

**Incidents.** An AI incident is not always an attack: a biased series of refusals, an invented clause sent to a customer or a leak all count. Someone must be able to stop the system, use another method, correct the cases already affected, and record the lesson. People know the channel before the first incident.

**End of life.** A tool that is no longer used still holds data and access rights. Remove the accounts and keys, delete or archive the data according to the rules, tell the users, and update the inventory.

<!-- section: compliance | objectives: 3.4.3 -->
## Compliance: obligations, and the proof

Compliance starts with a list: laws on personal data, on AI, on employment and on consumers, sector rules, contracts, licences of models and data. Which laws apply depends on the place, the sector and the use: the legal team decides, on exact facts about the system.

The **EU AI Act** is a good example of a law built on risk. The level depends on the use:

| Level | Consequence | Examples |
| --- | --- | --- |
| Unacceptable risk | Prohibited | Social scoring; emotion recognition in the workplace, except for medical or safety reasons |
| High risk | Strict obligations: risk management, data quality, documentation, logs, human oversight, accuracy, security | Sorting CVs for recruitment; assessing a person's credit |
| Transparency risk | People must be informed | A chatbot; a deepfake |
| Minimal or no risk | No rule specific to this level | A spam filter; AI in a video game |

The act separates the **provider**, who develops the system or puts it on the market under its name, from the **deployer**, who uses it at work: both can have obligations. The deployer of a high-risk system, for example, keeps the logs it controls for at least six months, unless other law provides otherwise. The obligations of each level start on their own date: check the text in force. The act can apply to a company outside the Union, for instance when the output of its system is used in the Union. Other laws, such as those on personal data, continue to apply beside it.

Laws, frameworks and standards have different force:

| Type | Example | Force |
| --- | --- | --- |
| Law | EU AI Act | Mandatory where it applies |
| Framework | NIST AI RMF 1.0 | Voluntary, unless a contract or an authority requires it |
| Management system standard | ISO/IEC 42001 | Voluntary; it can support trust, without replacing the law |
| Internal policy | The insurer's rules | Binding inside the company |

Compliance must be **shown**. For the claims assistant, the file holds the purpose, the assessment, the tests, the versions, the approvals, the notice given to customers, the logs and the incidents. The best evidence is a record made at the time of each decision.

> **Exam trap.** Following a voluntary framework doesn't prove legal compliance, and a supplier's certificate doesn't, alone, prove that your use of its tool complies. The company checks its own purpose, its own data and its own people.

<!-- section: key-points -->
## Key points

- Policy says what is allowed, risk management says what can go wrong and what is done about it, compliance shows that obligations are met.
- Begin with an inventory and a named owner for each system.
- A policy needs an approved alternative, training, controls and a review date.
- AI RMF 1.0: GOVERN (rules and roles, across the rest), MAP (context), MEASURE (tests), MANAGE (priorities and decisions). Voluntary and continuous.
- Assess the use, not the technology: likelihood and impact, against the tolerance of the organization.
- Mitigate, avoid, transfer or accept. Residual risk is written down and accepted by the right person.
- A new purpose, public, model or data set means a new assessment. A pilot doesn't cover it.
- The EU AI Act classifies uses by risk; providers and deployers both have duties.
- Buying a tool doesn't transfer accountability.
