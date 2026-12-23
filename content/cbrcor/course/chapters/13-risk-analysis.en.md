A risk exists where a threat can use a vulnerability of an asset and cause harm. Topic 1.6 asks you to analyze these elements in a scenario: name each one correctly, estimate likelihood and impact, combine them, and draw the consequence for the response. The reference is NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments. Exam items describe a situation and ask which element is described, which risk comes first, or what changes when a control is added.

<!-- section: risk-elements | objectives: 1.6.1 -->
## Asset, threat, vulnerability: the combination

| Element | Definition | Question it answers | Example |
| --- | --- | --- | --- |
| Asset | What has value: data, system, service, people, reputation | What do we have to lose? | Patient appointment system |
| Threat source | The origin: an adversary with an intent, an error, a failure, a natural event | Who or what could cause it? | Extortion group; careless administrator; flood |
| Threat event | What happens | What could happen? | Files encrypted after a stolen VPN password is used |
| Vulnerability | A weakness in a system, procedure, internal control or implementation that a threat source could exploit | How could it happen? | VPN without multifactor authentication |
| Predisposing condition | A characteristic that raises or lowers the likelihood of harm | What makes it easier or harder? | Flat network; isolated system with no external connection |
| Likelihood | Probability that the event occurs and causes harm | How probable? | High in the next 12 months |
| Impact | Magnitude of the harm | How bad? | Two days without appointments |
| Control | A measure that lowers likelihood or impact | What reduces it? | MFA; offline backups |

Remove one element and the risk disappears. A flaw that needs physical access, for example, is a high risk only where the attacker can touch the system. SP 800-30 gives the example of an organization without database management systems: it is not vulnerable to SQL injection, so it isn't exposed to that risk, whatever the attackers do.

SP 800-30 sorts threat sources into four types: **adversarial** (individuals, groups, organizations, states), **accidental** (errors by users or administrators), **structural** (failure of equipment, software or environmental controls) and **environmental** (natural or man-made disasters, infrastructure outages). An answer that considers only attackers misses three of them.

Vulnerabilities are not only software flaws. An untested contingency plan, a single supplier, an approval process that can be bypassed or an unclear responsibility are vulnerabilities too.

> **Exam trap.** Read the sentence, not the topic. "An extortion group targets hospitals" is a **threat**. "The backup server uses a shared password" is a **vulnerability**. "The hospital would lose two days of activity" is an **impact**. "The backup server" alone is an **asset**. A risk statement needs all of them.

A good risk statement is a cause and its effect: "If an attacker signs in to the VPN with a stolen password, because no second factor is required, the appointment system could be encrypted and unavailable for two days." NIST IR 8286 Rev. 1 asks for the same elements in every entry of a risk register: threat, asset, method and impact.

<!-- section: likelihood | objectives: 1.6.1 -->
## Estimating likelihood

SP 800-30 determines the overall likelihood in three steps:

1. The likelihood that the event is **initiated** (adversarial) or **occurs** (non-adversarial).
2. The likelihood that the event, once started, **results in harm**, given the vulnerabilities, predisposing conditions and existing controls.
3. The combination of the two.

For an adversary, step 1 depends on **capability**, **intent** and **targeting**. For errors, failures and natural events, it relies on history and statistics. The period must be stated: "high in the next 12 months" means something, "high" alone doesn't.

The two parts react to different facts. A published exploit or active exploitation in your sector raises step 1. Multifactor authentication, segmentation or a removed service lowers step 2. The adversary can also react: SP 800-30 calls **threat shifting** a change of target, timing or method to get around a control, so a new control is a reason to assess the paths that remain.

SP 800-30 combines them with this example scale (Table G-5):

| Initiation or occurrence | Harm: very low | Harm: low | Harm: moderate | Harm: high | Harm: very high |
| --- | --- | --- | --- | --- | --- |
| Very high | Low | Moderate | High | Very high | Very high |
| High | Low | Moderate | Moderate | High | Very high |
| Moderate | Low | Low | Moderate | Moderate | High |
| Low | Very low | Low | Low | Moderate | Moderate |
| Very low | Very low | Very low | Low | Low | Low |

> **Exam trap.** "Our internet-facing server is scanned every day" makes **initiation** very likely. It does not make **harm** likely if the service is patched and requires strong authentication. Many attempts are not a high risk by themselves.

<!-- section: impact-asset-value | objectives: 1.6.1 -->
## Estimating impact

Impact is the harm that follows from a loss of confidentiality, integrity or availability. It can touch operations, assets, individuals, other organizations or the nation. It depends on the **asset** and its role, not on the technical severity of the flaw.

| To estimate impact, ask | Source |
| --- | --- |
| Which business process stops, and after how long does it hurt? | Business impact analysis |
| Which data is held, and how much? | Data classification, DLP discovery |
| Which systems depend on this one? | Asset inventory, architecture, flow data |
| Which legal or contractual duties follow? | Legal and privacy teams (chapter 12) |
| Could someone be hurt? | Business owner, safety team |

Don't forget indirect impact. A small domain controller, a hypervisor or a backup server holds little business data, but its compromise gives access to everything that depends on it. An inventory that lists only "value: low, no customer data" underestimates it.

The **asset owner** in the business estimates the impact; the security team supplies the threat and vulnerability information. Without the owner, the analysis ranks servers instead of activities.

<!-- section: level-of-risk | objectives: 1.6.1 -->
## Combining likelihood and impact

SP 800-30 gives an example matrix for the level of risk (Table I-2). The likelihood is the overall likelihood that the event occurs and causes harm:

| Likelihood | Impact: very low | Impact: low | Impact: moderate | Impact: high | Impact: very high |
| --- | --- | --- | --- | --- | --- |
| Very high | Very low | Low | Moderate | High | Very high |
| High | Very low | Low | Moderate | High | Very high |
| Moderate | Very low | Low | Moderate | Moderate | High |
| Low | Very low | Low | Low | Low | Moderate |
| Very low | Very low | Very low | Very low | Low | Low |

The matrix isn't symmetrical. A very likely event with a low impact stays a low risk, while an unlikely event with a very high impact reaches moderate. Organizations may use another matrix: if the stem gives one, use it.

**Worked example.** An extortion group is active in the sector: initiation is high. The VPN has no second factor and the network is flat, so harm is high if they try. Overall likelihood: high. The appointment system is vital: impact is very high. The risk is **very high**. The team adds multifactor authentication and segmentation, and harm becomes very low: overall likelihood falls to low. The impact on the business hasn't changed, and the risk is now **moderate**. To lower the impact itself, the team needs tested offline backups and a degraded mode of operation.

| Approach | Uses | Strength | Weakness |
| --- | --- | --- | --- |
| Qualitative | Levels: low, moderate, high | Fast, easy to communicate | Few levels, so ranking is coarse; depends on who judges |
| Semi-quantitative | Scales or bins, such as 0 to 100 | Finer ranking, still easy to translate into levels | The numbers have no meaning outside the scale |
| Quantitative | Numbers with real meaning, such as money and frequency | Supports cost-benefit decisions | Needs data, time and explicit assumptions |

The usual quantitative measure, named in NIST IR 8286A Rev. 1 (December 2025), is the **annualized loss expectancy** (ALE): the loss for one occurrence, called the single loss expectancy (SLE), multiplied by the expected number of occurrences per year. An outage that costs 80,000 and is expected once every four years (0.25 per year) gives an ALE of 20,000. A control that costs 6,000 per year and halves the frequency saves 10,000 per year: it is justified. The result is only as good as the two estimates.

> **Exam trap.** A semi-quantitative score isn't money. A risk scored 80 is not "twice" a risk scored 40, and two scores from different tools can't be compared or added.

<!-- section: analysis-approaches | objectives: 1.6.1 -->
## Where to start the analysis

SP 800-30 describes three orientations. They use the same factors in a different order:

| Orientation | Starts with | Choose it when |
| --- | --- | --- |
| Threat-oriented | Threat sources and events, developed into scenarios | New intelligence describes an attacker active in your sector |
| Asset/impact-oriented | The consequences to avoid and the critical assets | Management asks "what could stop production?" |
| Vulnerability-oriented | Weaknesses and predisposing conditions | An audit or a scan has just produced findings |

The starting point can bias the result: a list of scanner findings won't reveal the dishonest administrator or the single supplier. SP 800-30 notes that adding a second orientation makes the analysis more rigorous.

It also warns against pairing one threat with one vulnerability. One event can use several weaknesses in sequence, and one weakness can serve several threats. A **threat scenario**, a set of threat events ordered in time, shows why three "medium" findings (an exposed test server, a reused password, a flat network) can form one high risk. In the same way, look at risks together (**aggregation**): several moderate risks with one common cause, such as a shared identity provider, can exceed moderate for the organization.

The assessment process has four steps: **prepare** (purpose, scope, assumptions, sources, model), **conduct** (threat sources, threat events, vulnerabilities and predisposing conditions, likelihood, impact, risk), **communicate** the results and share the information, and **maintain** the assessment by monitoring the risk factors. A new exploit, a merger or a cloud migration is a reason to update it.

<!-- section: risk-response | objectives: 1.6.1 -->
## From the analysis to the decision

A risk register keeps the result of the analysis and the decision. This extract follows the elements of the NIST IR 8286 Rev. 1 template:

```text
ID  Priority  Risk description                              Category  Likelihood  Impact     Exposure  Response  Owner           Status
11  1         If a stolen VPN password is used, then the    IA        High        Very high  Very high Mitigate  Dir. operations MFA: 40 % of users
              appointment system could be encrypted
12  2         If the HVAC controller is reached from the    SC        Moderate    High       Moderate  Mitigate  Facilities mgr  Segmentation planned
              office network, then cooling could stop
13  3         If the brochure site is defaced, then         SI        High        Low        Low       Accept    Marketing dir.  Reviewed 2026-11-30
              the brand image could suffer
```

- **Proves**: how the organization ranked these risks, who owns them and what was decided.
- **Does not prove**: that risk 11 is under control. The exposure is assessed **before** the response, and only 40 % of users have the second factor.
- **Next**: finish the deployment, starting with privileged users, then reassess the risk.

| Response | Effect | Condition |
| --- | --- | --- |
| Mitigate | Lowers likelihood or impact | A control exists at a reasonable cost |
| Avoid | The activity or technology is removed | The activity isn't worth its risk |
| Transfer or share | Another party bears part of the consequences | Insurance, contract; the harm itself remains |
| Accept | Nothing more is done, except monitoring | The risk is within tolerance and the owner agrees; the register keeps the decision |

What remains after the measures is the **residual risk**. It is compared with the **risk tolerance** set by the organization. If it is above, add a measure or choose another response; if it is within, the owner can accept it. A **compensating control** replaces a recommended control that can't be applied, for example isolating a medical device that can't be patched. The vulnerability is still there, but the risk is lower.

The analyst analyzes and recommends. The **risk owner** decides, because that person answers for the activity.

> **Exam trap.** Ranking by CVSS base score alone isn't a risk analysis. A critical flaw on an isolated test server can come after a medium one that is being exploited on the public payment server: asset, exposure and threat make the difference. Chapter 39 covers scoring.

> **Exam tip.** To find the effect of a control, ask which element it touches. A patch removes the vulnerability; a firewall rule lowers the likelihood; a backup lowers the impact; removing the service avoids the risk; insurance changes who pays.

<!-- section: key-points -->
## Key points

- Risk needs an asset, a threat and a vulnerability. Without one of them, there is no risk to treat.
- Threat sources are adversarial, accidental, structural or environmental. Adversaries are assessed by capability, intent and targeting.
- Overall likelihood combines initiation and harm. Exposure to attempts is not the same as probable damage.
- Impact comes from the asset and the activity, dependencies included, and the business owner estimates it.
- In the SP 800-30 example matrix, high likelihood with low impact is low; low likelihood with very high impact is moderate.
- Qualitative is fast, semi-quantitative ranks better, quantitative supports cost-benefit decisions (ALE = loss per occurrence × occurrences per year).
- Threat, asset/impact and vulnerability orientations use the same factors; a second one reveals what the first missed.
- Compare residual risk with tolerance, then mitigate, avoid, transfer or accept. The risk owner decides.
