A risk assessment is only as good as the decisions made before it starts: what is in scope, what the business wants to protect, and how much risk leadership is ready to carry. Exam questions on this part rarely ask for a definition. They describe a manager who is about to skip one of these steps, and ask what to do first.

<!-- section: risk-frame | objectives: 2.1.1 -->
## Setting the frame of the assessment

The **frame** is the set of choices that make results comparable and usable. NIST describes framing as the first component of risk management, before assessing, responding and monitoring ([SP 800-39](https://csrc.nist.gov/pubs/sp/800/39/final)).

| Element | Question it answers | What goes wrong without it |
| --- | --- | --- |
| Purpose | Which decision will this assessment support? | A long report that nobody uses |
| Scope | Which processes, systems, sites, suppliers and period? | Effort spread thin, or a critical dependency left out |
| Criteria | Which scales for likelihood and impact, and which level needs action? | Two teams rate the same risk "low" and "high" |
| Assumptions | Which threats, controls and conditions are taken as given? | Results that cannot be challenged or updated |
| Constraints | Which budget, deadline, law or contract limits the choices? | Recommendations that cannot be applied |
| Roles | Who provides information, who owns the risks, who decides? | Findings without a decision |

Criteria are agreed **before** the analysis. If the scale is set once the results are known, it will be bent to fit them.

Three terms describe how much risk is wanted, allowed and survivable:

| Term | Meaning | Who sets it | Example for an online retailer |
| --- | --- | --- | --- |
| Risk appetite | The amount and type of risk that the organization is willing to take to reach its objectives. Broad | The most senior leadership | "We accept little disruption of online sales" |
| Risk tolerance | The acceptable variation around an objective. Narrow and measurable | Management, for a unit or an activity, inside the appetite | "The shop may be unavailable for 30 minutes a month at most" |
| Risk capacity | The most that the organization could absorb before its survival is in doubt | It is a fact of finances, law and operations, not a preference | The loss that would exhaust the cash reserves |

Appetite should stay below capacity, and every tolerance statement should be traceable to the appetite. The security manager helps to write these statements and translates them into security terms, but does not choose the appetite. When none exists, the best step is to work with senior management to define it, not to borrow the figures of another company.

> **Exam trap.** Appetite and tolerance are not synonyms. A general statement of direction from leadership is appetite; a limit with a number, a duration or a percentage is tolerance.

The scope follows business processes rather than network boundaries. For a payroll process, it includes the staff who prepare the figures, the hosted application, the bank interface and the supplier that prints the statements. A dependency that you leave out on purpose is written down as an exclusion, with its reason, so that the reader knows what the result does not cover.

> **Exam tip.** When a stem says that business units produce results that cannot be compared, look for the answer about common criteria and a common method. More frequent assessments would only produce more results that cannot be compared.

<!-- section: asset-inventory | objectives: 2.1.2 -->
## Information assets, owners and value

You cannot rate the impact of losing something that you do not know you have. The inventory is therefore the starting point of risk identification, and it covers more than hardware:

- information (customer records, designs, contracts) and the systems that store or process it;
- software, cloud services and services provided by suppliers;
- business processes, facilities and people with rare knowledge;
- less visible assets, such as reputation or a license to operate.

A useful record has a description, a location, the process that depends on it, a classification, a value or criticality rating, and an **owner**. Without an owner, nobody can say what the asset is worth, approve access to it or decide on its risks.

| Role | Decides or does | Typical holder |
| --- | --- | --- |
| Information or asset owner | Sets the value and classification, the rules for use and the access policy; answers for the protection of the asset | A business manager whose process depends on it |
| Custodian | Applies the protection that the owner requires: backups, access settings, patches | IT operations or a service provider |
| Information security manager | Provides the method, the criteria and advice; checks that the process works | Security function |
| User | Follows the handling rules | Any employee or partner |

NIST's Risk Management Framework makes the same separation: the information owner sets the rules for the information and keeps that responsibility even when the information is shared with another organization ([SP 800-37](https://csrc.nist.gov/pubs/sp/800/37/r2/final)).

> **Exam trap.** The IT department that runs a system is usually its custodian. If the question asks who should rate the value of the customer data, the answer is the business owner, even when the database administrator knows the data better.

**Value means value to the business**, not the purchase price. A laptop that costs little may hold the only copy of a bid worth a year of revenue. To rate an asset, ask what would happen if its confidentiality, integrity or availability were lost:

| Loss | Questions for the owner |
| --- | --- |
| Confidentiality | Would disclosure break a law or a contract, help a competitor, or harm individuals? |
| Integrity | Which decisions, payments or safety functions rely on this information being right? |
| Availability | How long can the process run without it, and what does each day cost? |

Two ideas are easily mixed. **Sensitivity** concerns the harm caused by disclosure; **criticality** concerns the harm caused by losing the process or the service. A public price list has low sensitivity and may still be critical to sales. A business impact analysis gives the criticality side in a consistent way, and prevents every manager from declaring their own system vital.

When a system holds several types of information, a cautious practice is to rate each security objective at the highest level found among them, the "high water mark" of FIPS 199. Look also at aggregation: many records of low value can form a set of high value.

Priority goes to the few assets that would stop the organization or break a legal duty. An inventory that is complete for those assets, with owners, is more useful than a list of every device with none.

<!-- section: threats-intelligence | objectives: 2.1.3 -->
## Threat sources, events and intelligence

A **threat source** is what could cause harm. A **threat event** is what it does or what happens. A **vulnerability** is the weakness that the event uses. Risk needs all of them, plus an impact on something of value.

| Family of sources | Examples | What helps to estimate it |
| --- | --- | --- |
| Adversarial | Criminal groups, competitors, activists, states, malicious insiders | Capability, intent and targeting |
| Accidental | An administrator who deletes a table, an employee who sends a file to the wrong person | History of errors, workload, quality of procedures |
| Structural | Failure of equipment, software, cooling or power | Age, maintenance, single points of failure |
| Environmental | Flood, fire, storm, loss of a telecom operator | Location, regional statistics, dependency on others |

This grouping follows [SP 800-30](https://csrc.nist.gov/pubs/sp/800/30/r1/final). Its practical value is completeness: a workshop led by technical staff tends to list only hackers, and to forget the flood zone and the tired operator.

Threat information has several levels, with different readers:

| Level | Content | Reader and use |
| --- | --- | --- |
| Strategic | Trends, motives, sectors under pressure | Leadership: priorities and investment |
| Operational and tactical | Campaigns, techniques and procedures of the attackers | Security team: scenarios, control choices, exercises |
| Technical | Addresses, domains, file hashes | Monitoring tools: detection and blocking, with a short life |

Raw data becomes **intelligence** when it has been analyzed and given enough context to support a decision ([SP 800-150](https://csrc.nist.gov/pubs/sp/800/150/final)). The questions to ask of any source are: is it relevant to our sector, technology and assets? Is it recent? Is it reliable? Can we act on it?

Sharing communities of a sector are often the most relevant source, because their members face the same attackers. Joining one creates duties too: agree with legal counsel what may be shared, and respect the handling restrictions that come with each item.

> **Exam trap.** News of an attack on a competitor is not an incident and not yet a reason to buy a tool. First determine whether the technique applies to your environment and what it would change in your risk assessment. Then propose a response in proportion.

A feed that nobody reads reduces no risk. The value appears when intelligence changes something: a scenario in the register, a detection rule, a patch priority, the theme of the next exercise.

<!-- section: vulnerabilities-control-deficiencies | objectives: 2.1.4 -->
## Vulnerabilities and control deficiencies

A weakness is not always a missing patch. It can be in the organization (nobody decides on priorities), in a process (accounts are not closed when people leave), in the architecture (one supplier for every link) or in a contract (no duty to report incidents). A **control deficiency** is a control that is missing, badly designed, or well designed but not operating.

| Source | What it finds | Its limit |
| --- | --- | --- |
| Vulnerability scan | Known technical flaws and wrong settings, over many systems | False positives; says little about business impact; misses unknown flaws and process weaknesses |
| Penetration test | How weaknesses combine into a real path, and whether defenders react | A sample at one moment, limited by its rules of engagement; may disturb systems |
| Control assessment or self-assessment | Whether controls exist, work and give the expected result | Self-assessment lacks independence |
| Internal or external audit | Independent view of design and operation against criteria | Periodic, and bounded by the audit scope |
| Incidents and near misses | Weaknesses that were really used, and their causes | Shows only what was detected |
| Threat modeling and design review | Flaws before the system exists | Depends on the skill and information of the reviewers |

Before you act on a finding, validate it: is it real, is the system exposed, and which control already reduces the risk? NIST notes that scanners can report flaws that do not exist, and that assessors should not simply take over the risk levels assigned by the tool ([SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final)).

Then look for the **cause**. Fifty servers without a patch are one process deficiency, not fifty problems. Correcting the servers and leaving the process unchanged means that the finding returns next quarter.

> **Exam trap.** A technical severity score is not a risk level. A flaw rated critical on an isolated test machine can come after a medium flaw on the system that takes customer payments. The missing information is asset value, exposure and existing controls.

The manager who receives a report with hundreds of findings does not send it to IT as it is, and does not show it to the board. The useful step is to relate the findings to assets and business impact, rank them, and give owners a short list with dates.

A test also needs permission. Written authorization, agreed scope, timing and contacts come before any intrusive test, and the owner of the system must know the possible effect on production. If a supplier hosts the system, its agreement is needed as well.

<!-- section: key-points -->
## Key points

- Agree purpose, scope, criteria and assumptions before the analysis; otherwise results cannot be compared.
- Appetite is broad and set by senior leadership; tolerance is specific and measurable; capacity is what the organization can survive.
- Every asset has a business owner who rates its value; IT or a provider is the custodian; the security manager gives the method.
- Value is the effect on the business, never the purchase price. Sensitivity and criticality are two different ratings.
- Threats are adversarial, accidental, structural and environmental. Intelligence is information analyzed for a decision.
- A scan lists flaws, a penetration test shows a path, an audit gives independence: none of them gives the risk level alone.
- Validate a finding, put it in its business context, and treat its cause.
