An auditor does not write the continuity plan, choose the recovery site or run the restore. The auditor checks that recovery needs were set by the business, that the plan and the backups can meet them, and that somebody has proved it. Most questions of this chapter follow that chain: business impact, objectives, strategy, plan, backup, exercise. A break in the chain is the finding, and the break nearest the start is usually the most serious.

<!-- section: impact-analysis | objectives: 4.4.1 -->
## Reviewing the business impact analysis

A **business impact analysis** (BIA) identifies the business processes, what an interruption costs as time passes, and the resources each process needs. [SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) puts it before the choice of a recovery strategy, because the strategy has to answer the needs that the analysis reveals.

| What to test | Good evidence | Warning sign |
| --- | --- | --- |
| Scope | Processes reconciled with the organization chart, the application inventory and the service catalogue | A list of servers instead of processes |
| Impact over time | Effects rated at several durations, with common criteria: money, legal duty, safety, customers, reputation | A single "high" for every process |
| Dependencies | People, applications, data, premises, suppliers and upstream processes named for each process | Shared services such as directory, network or a cloud provider missing |
| Ownership | Interviews and written approval by the process owners, ranking settled by senior management | Values filled in by IT alone |
| Currency | Update after a merger, a new system or a new supplier | An analysis older than the main application |

Dependencies deserve the closest look. If a critical process relies on an identity service ranked "low", the ranking is wrong: the service must recover before the process that needs it.

> **Exam trap.** "The BIA was prepared by the IT manager and not reviewed by the business" weakens everything built on it. It is usually a greater concern than an outdated phone list or a missing appendix in the plan, because the plan may be recovering the wrong things in the wrong order.

A BIA is not a risk assessment. The risk assessment asks what may go wrong and how likely it is. The BIA asks what the interruption does, whatever its cause.

<!-- section: recovery-objectives | objectives: 4.4.2 -->
## Comparing MTD, RTO and RPO

| Term | Question answered | Set for | What it drives |
| --- | --- | --- | --- |
| Maximum tolerable downtime (MTD) | How long can the process stay interrupted, all effects considered? | The business process | The outer limit |
| Recovery time objective (RTO) | How soon must the system or resource be available again? | A system resource | Recovery technology, site, staffing |
| Recovery point objective (RPO) | Back to what moment must the data be recovered? | Data | Frequency of copies or replication |

The RTO is normally **shorter** than the MTD. Once the system is back, users still have to check data, re-enter lost transactions and clear the backlog. The RPO is not a part of the MTD: it measures tolerated data loss, not repair time.

Worked example. Order processing has an MTD of 12 hours, and re-entering orders takes 3 hours. The system must be available within 9 hours. The recovery plan states an RTO of 12 hours, the last exercise took 10 hours, and data are copied every 6 hours while the owner accepts the loss of 1 hour.

| Comparison | Result | Finding |
| --- | --- | --- |
| Planned RTO (12 h) with the time available (9 h) | Exceeds it by 3 h | The objective itself does not protect the process |
| Achieved time (10 h) with the time available (9 h) | Exceeds it by 1 h | Actual capability is insufficient |
| Copy interval (6 h) with the RPO (1 h) | Up to 6 h of orders lost, or more if the last copy failed | Backup frequency does not meet the need |

Note that the exercise "met" the planned RTO. An auditor who only compares the test with the plan would miss the problem.

> **Exam trap.** A faster alternate site shortens recovery time and does nothing for lost data. More frequent copies reduce lost data and do little for recovery time. Read which objective the stem says is missed before you choose the remedy.

When an objective cannot be met, the auditor does not adjust it. The gap goes to the process owner and management, who fund a better solution or accept the risk formally.

<!-- section: plans | objectives: 4.4.3 -->
## Evaluating continuity and recovery plans

A **business continuity plan** keeps critical activities going, if necessary by manual means. A **disaster recovery plan** restores systems and infrastructure, often at another location, after a major disruption. The second supports the first. An organization that has only the second can restart its servers without knowing how its staff will serve customers in the meantime.

| Element | What the auditor looks for |
| --- | --- |
| Scope | Every process that the BIA ranks as critical is covered, with its dependencies |
| Activation | Written criteria (extent of damage, criticality, outage expected to exceed the RTO) and a named authority with a deputy |
| Roles | Teams, alternates and contact details that are current, tested on a sample of names |
| Order of recovery | Sequence consistent with priorities and technical dependencies |
| Communication | Staff, customers, authorities and media, with a channel that does not rely on the failed systems |
| Suppliers | Contracts whose recovery commitments fit the organization's own objectives, and evidence of the supplier's tests |
| Security | Controls at the recovery site equivalent to those of the primary site |
| Return to normal | Steps to validate, back up and switch back, and a debriefing |
| Access to the plan | Copies away from the primary site, protected because the plan contains sensitive details |

**Upkeep** follows two triggers: a periodic review, and significant change. The strongest arrangement is a question about continuity inside the change management process, so that a new application cannot go live without the plan being considered. Contact lists need more frequent checks than the rest.

> **Exam tip.** If the only copy of the plan is on a file server in the primary data centre, the plan may be excellent and still useless on the day. Availability of the plan itself is a quick and revealing test.

**Supplier dependence** is a frequent scenario. A provider promises recovery in 24 hours, and the process it supports must be back in 8. The contract does not transfer the consequence: the organization still fails its customers. The auditor reports the mismatch, and management negotiates, finds a workaround or accepts the risk.

The safety of people comes before systems and data in any plan.

<!-- section: backup | objectives: 4.4.4 -->
## Judging the backup regime

| Type | Copies | To restore | Trade-off |
| --- | --- | --- | --- |
| Full | Everything selected | The last full copy | Simple restore, long backup, most storage |
| Differential | Changes since the last **full** backup | Full copy, then the latest differential | Grows each day until the next full backup |
| Incremental | Changes since the last backup of **any** type | Full copy, then every incremental in order | Quick to run, longer and more fragile to restore |

```text
Full on Sunday night, then one copy each night; failure on Friday at 10:00
Incremental : Sunday + Monday + Tuesday + Wednesday + Thursday = 5 sets
Differential: Sunday + Thursday                                = 2 sets
Data lost   : everything entered since the Thursday night copy, in both cases
```

The type of backup changes the **restore time**. The interval between copies decides the **data loss**. A nightly backup cannot meet an RPO of one hour, whatever its type.

Then test the protection of the copies:

- **Separation.** At least one copy far enough away to escape the same event, with controls equivalent to the primary site.
- **Isolation.** At least one copy offline or unalterable for its retention period, with administration accounts separate from the ordinary ones. [Attackers often target backups first](https://www.ncsc.gov.uk/collection/ransomware-resistant-backups), so that the victim has nothing to restore.
- **Encryption.** Copies leaving the site are encrypted, and the keys are recoverable without the failed system. An encrypted backup whose key was lost in the disaster is lost too.
- **Completeness.** Configuration, software, licences and directory data as well as business data. Reconcile the backup job list with the application inventory.
- **Retention.** Long enough to find a clean version when corruption is discovered late, and consistent with legal duties.

**Replication** copies each change to another site within moments, including deletions, corrupted records and encrypted files. It serves the RTO and RPO for a site failure. It does not replace versioned backups.

> **Exam trap.** A log showing 365 successful backup jobs proves that the jobs ran. The better evidence is a restoration, on a sample, compared with the original data and timed. If no restore has been tested, recoverability is unknown, and that is what the finding should say.

<!-- section: strategies | objectives: 4.4.5 -->
## Choosing a recovery strategy in proportion

| Option | What is ready | Setup time | Cost | Main audit question |
| --- | --- | --- | --- | --- |
| Cold site | Space, power, cooling, communication links | Long | Low | Can equipment be delivered and installed within the RTO? |
| Warm site | Some or all equipment, data to be loaded | Medium | Medium | Is the equipment compatible and kept current? |
| Hot site | Equipment configured and staffed, recent data | Short | High | Are changes in production also applied there? |
| Mirrored or fully redundant site | Same as production, data copied in real time | Almost none | Highest | Does the need justify the cost, and are there separate backups? |
| Reciprocal agreement | Spare capacity of a partner | Uncertain | Low | Can the partner carry both workloads, and was it tested? |
| Cloud recovery | Capacity started on demand in another region | Depends on design and rehearsal | Variable | Are data, configuration and access ready there, and is capacity assured? |

The best strategy is the least expensive one that meets the approved objectives. A process that tolerates five days of interruption does not need a hot site: recommending one is a waste. A process with an RTO of one hour cannot rely on a cold site: that is an exposure.

Whatever the option, three questions recur. Is the site exposed to the **same event** as the primary site? If a commercial provider sells the same capacity to several customers, who is served **first** when all of them declare a disaster? Can staff reach the site and work there for as long as needed?

> **Exam trap.** Two organizations in the same industrial park sign a reciprocal agreement. The low cost is attractive, but one flood stops both. Location and capacity decide, not the signature.

<!-- section: exercises | objectives: 4.4.6 -->
## Assessing exercises and what follows

| Method | What it shows | Effect on operations |
| --- | --- | --- |
| Checklist or document review | The plan is complete and current | None |
| Walk-through or tabletop | People understand their roles and decisions, by discussion of a scenario | None |
| Functional exercise or simulation | Teams perform part of the plan in a simulated setting | Limited |
| Parallel test | Recovery systems process real work while production continues | Low to moderate |
| Full interruption test | Production is stopped and the recovery site takes over | Highest: approval, preparation and a way back are required |

Assurance and disruption rise together. A tabletop exercise can suffice for a low-impact system. For a high-impact system, only an exercise that includes failover to the alternate location shows that the objectives can be met. An organization that has never exercised its plan would not begin with a full interruption.

Audit the exercise in three steps:

1. **Before**: objectives, scope and success criteria are written, and the business takes part, not only IT.
2. **During**: the auditor observes and keeps to that role. Directing the recovery would compromise the evaluation.
3. **After**: results are measured (time achieved, data lost, transactions reconciled), a report lists the problems, each has an owner and a date, the plan is corrected, and the weak point is tested again.

> **Exam trap.** An exercise that revealed failures is not itself the bad news: that is its purpose. The finding of greatest concern is an exercise whose problems were noted and left without owner, correction or retest. Be equally wary of a "success" obtained with prior notice, senior staff only and data prepared in advance.

<!-- section: decide-continuity-audit | objectives: 4.4.1, 4.4.2, 4.4.3, 4.4.4, 4.4.5, 4.4.6 -->
## Choosing between two defensible answers

| Situation | Better answer | Why the other one loses |
| --- | --- | --- |
| First step in the review of a recovery plan | Compare it with the BIA and its approved objectives | Testing the call tree first checks a detail of a plan whose aim is unverified |
| The plan is two years old and the main system moved to a cloud provider last month | Determine the effect of the move on impact, objectives and recovery | Correcting names and phone numbers leaves the old strategy in place |
| No restore was ever tested | Report that recoverability is unproven, and recommend periodic restore tests | More frequent backups repeat the same uncertainty |
| The exercise took longer than the RTO | Report the gap to the owner with its business effect | Lengthening the RTO hides the gap unless the owner agrees that the MTD allows it |
| Backups are kept in the next building | Report exposure to a common event | Encryption is useful, but it protects confidentiality, not availability |

<!-- section: key-points -->
## Key points

- The BIA comes first, belongs to business owners, covers dependencies and is revised after significant change.
- MTD limits the process, RTO the system, RPO the data. RTO plus catch-up work must fit inside the MTD.
- Compare three things: the need, the plan and the result achieved in an exercise.
- Backup frequency answers the RPO. Backup type and site answer the RTO. Only a restore proves recoverability.
- Replication spreads errors and encryption: keep isolated versions as well.
- The right strategy is the cheapest one that meets the approved objectives and escapes the same event.
- An exercise has value when its lessons have an owner, a date, a correction and a new test.
