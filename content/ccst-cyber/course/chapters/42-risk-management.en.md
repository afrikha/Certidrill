Risk management decides which security problems get fixed first, which are handed to someone else and which are simply lived with. The exam checks that you can tell a vulnerability from a risk, rank risks by likelihood and impact, choose a response (avoid, mitigate, transfer, accept), see why some data carries more risk than other data, and say what a security assessment of an IT system looks at.

<!-- section: vulnerability-vs-risk | objectives: 4.3.1 -->
## Vulnerability, threat and risk

NIST SP 800-30 defines a **vulnerability** as a weakness in an information system, system security procedures, internal controls or implementation that could be exploited by a threat source. A vulnerability on its own is not yet a risk: **risk** is a function of the **likelihood** that a threat event occurs and the **impact** it would have.

| Term | Meaning | Example |
| --- | --- | --- |
| Asset | Something of value to protect | The customer database server |
| Vulnerability | A weakness that could be exploited | The server runs an unpatched database version |
| Threat | A person or event that could exploit the weakness or cause harm | A ransomware gang scanning the internet |
| Likelihood | How probable it is that the threat event happens and causes harm | High if the server is reachable from the internet |
| Impact | The harm if it happens | Customer data stolen, service down for days |
| Risk | Likelihood combined with impact | High risk: exposed server, sensitive data |

The same vulnerability can give very different risks. An unpatched web server facing the internet and holding customer data is a high risk; the same unpatched version on an isolated test machine with dummy data is a low risk, because both the likelihood and the impact are smaller.

> **Exam trap.** A vulnerability scan lists **vulnerabilities** with a severity (for example a CVSS score). A **risk** assessment adds the context: how exposed the asset is, what it holds and what the business would lose. "Critical CVSS score" does not automatically mean "highest risk".

<!-- section: ranking-risks | objectives: 4.3.2, 4.3.5 -->
## Ranking risks and levels of risk

Risks are ranked so that limited time and money go to the worst ones first. NIST SP 800-30 describes three ways to assess them:

| Approach | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Qualitative | Categories such as low, medium, high | Quick, easy to communicate to managers | Subjective; hard to compare two "high" risks |
| Quantitative | Numbers, usually money | Supports cost-benefit decisions | Needs reliable figures, which are often missing |
| Semi-quantitative | Scores or bins (1–10, 0–100) translated into categories | Allows ranking inside a category | Still relies on expert judgment |

A common quantitative calculation expresses the loss for each occurrence (single loss expectancy, SLE) and the total loss over a year (annualized loss expectancy, ALE). The formulas below are an industry convention, not taken from a NIST publication:

| Value | Formula | Example |
| --- | --- | --- |
| Single loss expectancy (SLE) | Asset value × exposure factor (the share of the value lost) | 200,000 USD × 25 % = 50,000 USD |
| Annualized rate of occurrence (ARO) | Expected events per year | Once every two years = 0.5 |
| Annualized loss expectancy (ALE) | SLE × ARO | 50,000 × 0.5 = 25,000 USD per year |

A control that costs more per year than the yearly loss it removes is usually not worth buying.

A qualitative **risk matrix** combines likelihood and impact. The exam names four **levels of risk**: low, medium, high and extremely high. An organization defines its own matrix; here is a typical one:

| Likelihood / impact | Low impact | Medium impact | High impact |
| --- | --- | --- | --- |
| High likelihood | Medium | High | Extremely high |
| Medium likelihood | Low | Medium | High |
| Low likelihood | Low | Low | Medium |

| Level | Typical handling |
| --- | --- |
| Extremely high | Act immediately; senior management decides; the activity may be stopped until the risk is reduced |
| High | Treat as a priority with a deadline; management is informed |
| Medium | Plan treatment within normal schedules; monitor |
| Low | Usually accepted and reviewed periodically |

> **Exam tip.** NIST SP 800-30 uses five levels (very low, low, moderate, high, very high). The CCST topics use low, medium, high and extremely high. The logic is the same: the level comes from likelihood **and** impact together, and the highest level is handled first.

<!-- section: risk-management-approaches | objectives: 4.3.3 -->
## Approaches to risk management

NIST describes risk management as four components that repeat continuously:

1. **Frame**: set the context: risk tolerance, priorities, constraints, assumptions.
2. **Assess**: identify threats, vulnerabilities, impact and likelihood, then determine the risk.
3. **Respond**: choose and implement a course of action for each risk.
4. **Monitor**: check that responses work and watch for changes (new systems, new threats) that call for a new assessment.

Risk assessments can start from different points (NIST SP 800-30 analysis approaches):

| Approach | Starts from | Question asked |
| --- | --- | --- |
| Threat-oriented | Threat sources and events | Who could attack us and how? |
| Asset or impact-oriented | Critical assets and the impacts the organization fears | What would hurt us most? |
| Vulnerability-oriented | Known weaknesses | Which weaknesses could be exploited, and by whom? |

**Risk appetite** (or tolerance) is how much risk the organization is willing to accept to reach its goals. A hospital or a bank usually has a low tolerance; a start-up testing a new product may accept more. Risk management is a **management** decision informed by security staff, not a purely technical task.

<!-- section: risk-responses | objectives: 4.3.4 -->
## Risk responses and mitigation strategies

NIST SP 800-30 lists the possible risk responses: acceptance, avoidance, mitigation, sharing or transfer.

| Response | What it means | Example |
| --- | --- | --- |
| Avoid | Stop the activity that creates the risk | Stop storing card numbers; retire a legacy service nobody needs |
| Mitigate (reduce) | Add controls to lower likelihood or impact | Patch, enable MFA, segment the network, encrypt, train users |
| Transfer (share) | Share some of the consequences with another party | Buy cyber insurance; replace an in-house application with a SaaS whose provider patches it |
| Accept | Knowingly keep the risk, with a documented decision | Keep a low-risk kiosk PC as it is because the fix costs more than the loss |

Common **mitigation strategies** combine several controls (defense in depth): patching and hardening, least privilege and MFA, network segmentation and firewalls, encryption, backups, monitoring and user awareness training. What remains after the controls is the **residual risk**; management must accept it.

Software that can never be patched is not left as it is: NIST SP 800-40 Rev. 4 mitigates it with other controls, such as firewalls and network segmentation that isolate it. When one change does two things, name the response by its effect: no longer storing the data or removing the vulnerable asset is avoidance; sharing the consequences with a provider or an insurer is transfer.

> **Exam trap.** Insurance **transfers** the financial loss but not the responsibility: the organization still suffers the outage and the damage to its reputation, and still answers to regulators. "Ignoring" a risk is not acceptance: acceptance is a documented decision by someone with the authority to make it.

<!-- section: data-classification | objectives: 4.3.6 -->
## Risks linked to data types and classifications

Some data carries more risk because its loss harms people or brings fines:

| Data type | Main risks | Typical rules |
| --- | --- | --- |
| Personally identifiable information (PII) | Identity theft, privacy breach | GDPR in the EU, national privacy laws |
| Protected health information (PHI) | Privacy breach, fraud, harm to patients | HIPAA in the US |
| Cardholder data | Payment fraud | PCI DSS |
| Intellectual property, trade secrets | Loss of competitive advantage | Contracts, internal policy |
| Credentials and keys | Access to everything else | Vaults, rotation, MFA |
| Public information | Integrity (defacement, false information) rather than confidentiality | Change control |

**Data classification** labels data by sensitivity so that each level gets the right controls. The data owner assigns the label.

| Scheme | Typical levels, most to least sensitive |
| --- | --- |
| Government (US) | Top Secret, Secret, Confidential, Unclassified |
| Commercial (defined by each company) | Restricted, Confidential, Internal, Public |

US federal systems also use FIPS 199, which rates the potential impact of a loss of confidentiality, integrity or availability as low, moderate or high.

> **Exam trap.** A set of data takes the classification of its **most sensitive** element: a spreadsheet of public product names plus customers' card numbers is cardholder data. Combining low-sensitivity records can also create sensitive data (names plus birth dates plus addresses).

<!-- section: security-assessments | objectives: 4.3.7 -->
## Security assessments of IT systems

A security assessment checks whether the controls an organization relies on exist and work. The CCST topics name four areas:

| Area | What the assessment checks |
| --- | --- |
| Information security | Policies, access control and account reviews, password and MFA settings, encryption, patch levels, vulnerability scan results, physical security |
| Change management | Every change is requested, reviewed, approved, tested, documented and has a rollback plan; emergency changes are reviewed afterwards; no unauthorized changes |
| Computer operations | Day-to-day IT: backups run and restores are tested, jobs and monitoring work, logs are reviewed, incidents are handled, environmental controls (power, cooling) are in place |
| Information assurance | That information keeps its confidentiality, integrity and availability, plus authentication and non-repudiation, across its whole life cycle |

Assessments can be internal (self-assessment, internal audit) or external (an independent auditor, a regulator, a penetration testing company). Their output is a **report**: findings, the risk level of each, and recommendations, which feed the next risk-management cycle.

> **Exam tip.** Change management is a security control: an unapproved firewall change can open a hole as surely as a missing patch. If a scenario describes an outage or a breach caused by an untested, undocumented change, the missing control is change management.

<!-- section: key-points -->
## Key points

- Vulnerability = weakness. Threat = who or what could exploit it. Risk = likelihood × impact for a given asset.
- Rank risks with a likelihood and impact matrix (qualitative), money (quantitative: SLE = asset value × exposure factor, ALE = SLE × ARO) or scores (semi-quantitative).
- Exam levels: low, medium, high, extremely high; treat the highest first.
- Risk management cycle: frame, assess, respond, monitor.
- Responses: avoid (stop the activity), mitigate (add controls), transfer (insurance, outsourcing), accept (documented decision). Residual risk is what remains.
- PII, PHI and cardholder data bring legal and financial risk; a data set takes its most sensitive classification.
- Security assessments cover information security, change management, computer operations and information assurance, and end with a report of findings and recommendations.
