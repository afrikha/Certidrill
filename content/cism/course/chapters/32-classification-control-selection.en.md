Controls cost money and slow people down, so a security manager spends them where the information deserves it. This chapter follows that logic: the owner classifies, the class sets the handling rules and points to a baseline, risk adjusts the baseline, and access, patches and configurations are then run by business risk rather than by technical habit.

<!-- section: classification | objectives: 3.2.1 -->
## Classifying information

Classification answers one question: **what would it cost the organization if this information were disclosed, altered or unavailable?** The answer comes from the business, not from the technology that stores the data.

| Role | Part in classification |
| --- | --- |
| Information (data) owner | A business manager. Assigns the class, approves access, reviews the class when the value changes |
| Security manager | Writes the scheme and the handling rules, advises owners, checks that they are applied |
| Custodian (often IT) | Applies the protection that the class requires: storage, backup, access settings |
| User | Handles and labels information according to its class |

A usable scheme has few levels, each with a plain definition of the harm, an example and a set of handling rules. NIST's FIPS 199 shows the reasoning: rate the impact of a loss of **confidentiality, integrity and availability** separately, as low (limited harm), moderate (serious harm) or high (severe or catastrophic harm). For a whole system, each objective takes the **highest** rating found among the types of information it holds.

Three situations change the answer:

- **Aggregation.** Records that are harmless one by one can be sensitive together. A list of job titles is dull; the same list joined to names, badge numbers and shift times is not.
- **Dependency.** Information of modest value can deserve strong protection because another critical system relies on it.
- **Time.** Financial results are sensitive before publication and public after it. Without a review date, everything stays at the highest level, handling costs rise and people stop respecting the labels.

> **Exam trap.** Encryption, access lists and data loss prevention are consequences of classification. When a stem says that protection is inconsistent, or that a tool cannot tell what to block, the first step is to identify the information, its owner and its class. Buying or tuning the tool comes later.

<!-- section: information-life | objectives: 3.2.1 -->
## Handling rules, from creation to disposal

The class must follow the information through its whole life. A policy that covers storage only is incomplete.

| Stage | Question the rule must answer | Typical weakness |
| --- | --- | --- |
| Creation, collection | Who is the owner? Do we need this data at all? | Data collected "just in case" |
| Storage, use | Where may it be kept, who may see it, how is it labelled? | Copies in test systems and personal folders |
| Sharing | With whom, by which channel, under which agreement? | Sent to a supplier without equivalent protection |
| Retention | How long do law, contract and the business require it? | Kept forever because storage is cheap |
| Disposal | How is it made unrecoverable, and what proves it? | Leased copiers and disks returned with their contents |

**Retention** is a legal and business decision before it is a technical one. The security manager does not choose the period alone: legal, privacy, records management and the owner do. Keeping too little breaks an obligation; keeping too much enlarges the damage of a breach and the volume to search in a dispute. If litigation or an investigation is expected, legal counsel can suspend normal deletion, and that instruction wins over the schedule.

**Disposal** depends on the sensitivity of the information and on what happens next to the medium. NIST SP 800-88 Rev. 2 (September 2025) describes three methods:

| Method | What it withstands | Medium reusable? |
| --- | --- | --- |
| Clear | Simple recovery through the normal interface | Usually yes |
| Purge | Recovery even with advanced laboratory techniques. Includes cryptographic erase when its conditions are met | Often yes |
| Destroy | Same, and the medium can no longer store data | No |

Paper can only be destroyed. In every case the result is checked, accepted or rejected, and recorded, for example in a certificate for each device. Overwriting is a weak choice for flash storage, because the device keeps areas that ordinary writes never reach.

> **Exam tip.** Between "delete the files", "reformat" and "sanitize according to the class and keep evidence", the third wins as soon as the medium leaves the organization's control.

<!-- section: control-selection | objectives: 3.2.2 -->
## Selecting and tailoring controls

A **baseline** is a starting set of controls for a level of impact. It saves time and avoids forgetting the obvious, but it knows nothing about your organization. **Tailoring** closes that gap: remove what does not apply, set the parameters, add what a specific risk requires, replace what cannot work, and write down why.

A defensible order:

1. Know the class of the information, the criticality of the process and the obligations that apply.
2. Take the baseline that matches.
3. Assess the risk that remains in this environment.
4. Compare options by risk reduction, full cost (purchase, staff, training, maintenance) and effect on operations.
5. Obtain the risk owner's agreement on the residual risk, and document the decision.

| Fact in the stem | Best direction |
| --- | --- |
| The control costs more each year than the loss it prevents | Look for a cheaper option or have the owner consider acceptance |
| The control is required by law or contract | It is not tailored out to save money; find how to comply |
| Users work around the control | Learn why and redesign it with them. A bypassed control protects nothing |
| The legacy system cannot support the control | Compensating control, documented and accepted |
| Two business units need different strengths | Different treatment by risk, not one maximum for all |

A **compensating control** stands in for a control that cannot be applied, and must give equivalent or comparable protection. A small finance team that cannot separate the entry and the approval of payments can have every payment reviewed by a manager outside the team. Three conditions keep it honest: it addresses the **same risk**, the reason is recorded, and someone with authority accepts what remains. When the obstacle is temporary, the compensating control has an end date too.

> **Exam trap.** "Implement the strongest control available" is rarely the best answer. The best control brings the risk within what the organization tolerates, at a cost and with a disruption that the business accepts.

<!-- section: layers-zero-trust | objectives: 3.2.3 -->
## Layers, shared controls and zero trust

Controls are described by **when** they act:

| Function | Purpose | Examples |
| --- | --- | --- |
| Preventive | Stop the event | Access rules, segregation of duties, hardening, training |
| Detective | Reveal it | Log review, reconciliation, intrusion detection, file integrity checks |
| Corrective | Limit the effect and restore | Isolation, restoration from backup, patching after an incident |

**Defense in depth** combines them so that the failure of one does not mean the failure of all. Two rules follow. First, layers must be independent: three controls that rely on the same administrator account are one layer. Second, prevention without detection leaves the organization unaware of what got through, and detection without anyone to respond is only a record of the damage.

> **Exam tip.** Read what the stem already has. If the firewall, the hardening and the access rules are described and an intruder still stayed for months, the missing layer is detection and response, not another preventive product.

**Shared controls** (NIST says *common* controls) are run once and inherited by many systems: the identity service, the physical security of a site, central logging, incident response. They reduce cost and give consistent results. They also concentrate risk: one failure touches everything that inherits them. Each one therefore needs a named owner, its own assessment, and a clear statement of what the inheriting system must still do itself. A control that is part shared and part local is called *hybrid*, and the split must be written down.

**Zero trust** is a set of design principles, not a product. As NIST SP 800-207 presents it, being on the internal network gives no trust by itself; access is granted per session, to one resource, with the least privilege needed; the decision uses the identity, the state of the device and the context; and it is re-evaluated as conditions change.

For a manager, this means a phased program: know the users, assets and flows, start with a business process whose disruption would do limited harm, and extend to more critical ones as experience grows. A plan that begins with a purchase, or that promises to remove every perimeter control in one project, misses the point.

<!-- section: identity-access | objectives: 3.2.4 -->
## Governing identities and access

| Decision | Who decides |
| --- | --- |
| Who may use this information or application | The information owner, or the business manager to whom the owner delegated it |
| How the access is technically granted | The custodian or the identity team |
| Which rules apply to all (strength of authentication, review frequency) | Policy and standards, prepared by security |
| Whether the person still needs it | The owner or the line manager, at each review |

Principles to apply:

- **Least privilege**: only the access the task requires, for people, services and automated processes alike.
- **Segregation of duties**: no one person can carry out and hide a harmful action. Those who administer access should not also administer the audit trail.
- **Joiner, mover, leaver**: access starts from an approved role, changes with the role and ends with the relationship. The mover is the one often forgotten, and rights then pile up.
- **Privileged accounts**: few, named, separate from the account used for everyday work, strongly authenticated, granted for the time needed where possible, and logged where the administrators cannot alter the record.
- **Recertification**: owners confirm periodically that each access is still justified. Reviews are more frequent for privileged and sensitive access.

| Situation | Best next step |
| --- | --- |
| An audit finds former employees with active accounts | Disable them now, check whether they were used, then fix the link between human resources and the access process |
| A manager approves 400 access rights in two minutes | The review is not effective: give reviewers fewer, risk-ranked and readable items |
| Administrators share one account | Individual accountability is lost: move to named accounts, and control any shared emergency account |
| A transferred employee kept the old rights | Remove them, then tie access changes to the transfer process |

> **Exam trap.** IT grants access but does not decide who deserves it, and neither does the security manager. If the stem asks who should **approve**, look for the owner of the information.

<!-- section: vulnerabilities-configuration | objectives: 3.2.5 -->
## Vulnerabilities, patches and configurations

A severity score describes the flaw in general. **Priority** depends on your situation: is the flaw being exploited, is the asset exposed, how critical is the process it supports, and what already protects it? A medium flaw that attackers use on an internet-facing payment server can outrank a critical one on an isolated test machine.

Deciding case by case for every flaw does not scale. NIST SP 800-40 Rev. 4 advises planning in advance: group assets by their maintenance needs, and agree what will be done in each scenario.

| Scenario | Planned response |
| --- | --- |
| Routine patch | Normal schedule through change management, with a limit after which installation is no longer optional |
| Severe or actively exploited flaw, patch available | Accelerated schedule, with a short trial on a few machines first |
| No patch yet, or the patch is faulty | Temporary mitigation: disable the feature, isolate, restrict access. Replace it with the fix, then remove it |
| Asset that cannot be patched | Long-term isolation and other controls, reviewed periodically, with a plan to replace it if its value no longer justifies the cost |

**When a fix must wait**, the order is: describe the risk in business terms, put interim protection in place, obtain a decision from the risk owner, record it with an expiry date, and follow it up. The security manager neither forces an outage on the business nor accepts the risk in its place. Not updating is a senior risk decision, and the organization owns the consequences.

**Configuration management** keeps systems in a known, approved state. A secure baseline is defined and approved; changes go through change control with an analysis of their effect on security; monitoring finds deviations. An emergency change may shorten the approval, but it is still authorized, recorded and reviewed afterwards.

> **Exam trap.** "Percentage of vulnerabilities patched" says little to leadership. "Critical assets patched within the agreed deadline", with the exceptions and their owners, shows where risk remains.

<!-- section: key-points -->
## Key points

- The information owner classifies and approves access; the custodian implements; security sets the rules and advises.
- Rate confidentiality, integrity and availability separately; watch aggregation, dependency and change over time.
- Retention is set with legal and the business. Disposal matches the class and leaves evidence.
- Baseline first, then tailor by risk, cost and effect on operations. A compensating control covers the same risk and is documented and accepted.
- Combine prevention, detection and correction in independent layers. Shared controls save money and concentrate risk.
- Zero trust is an approach introduced in phases: no trust from network location alone.
- Patch by exploitation, exposure and business criticality. A delayed fix needs interim protection, a risk owner's decision and an expiry date.
- Sources to go further: [NIST FIPS 199](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf), [SP 800-53B](https://csrc.nist.gov/pubs/sp/800/53/b/upd1/final), [SP 800-88 Rev. 2](https://csrc.nist.gov/pubs/sp/800/88/r2/final), [SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final), [SP 800-40 Rev. 4](https://csrc.nist.gov/pubs/sp/800/40/r4/final), [SP 800-128](https://csrc.nist.gov/pubs/sp/800/128/upd1/final).
