Continuity planning decides, before a disruption, which activities must come back first, how fast, with what data and at what cost. The information security manager rarely owns all these plans, but has to make sure that they agree with each other and that security survives the recovery. The exam tests the order of the work (impact first, strategy next), the meaning of the time objectives, and which plan applies when.

<!-- section: business-impact-analysis | objectives: 4.2.1 -->
## Business impact analysis

A **business impact analysis** (BIA) finds out what an interruption does to the organization as time passes. It starts from business processes, not from servers. [SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) describes three steps, and planning then builds on them:

| Step | Work | Result |
| --- | --- | --- |
| 1. Processes and criticality | With process owners and management, identify the processes and the effect of an outage | Impact by category and by duration, tolerable downtime |
| 2. Resources | List what each process needs: people, applications, data, premises, suppliers, other processes | A map of dependencies |
| 3. Priorities | Rank the resources from the results of steps 1 and 2 | The recovery sequence |

Assess the impact **over time**. An outage of a payroll system may be harmless for a week and serious on the day before payment. Typical impact categories are revenue, extra cost, legal or contractual breach, safety, service to customers and reputation.

Dependencies cause the surprises. A "minor" identity service, a shared database or a single supplier may support every critical process. Such a component inherits the criticality of the most demanding process that relies on it.

| | Business impact analysis | Risk assessment |
| --- | --- | --- |
| Main question | What happens to us if this stops, and how soon does it hurt? | What could go wrong, how likely is it, and how bad would it be? |
| Cause of the disruption | Mostly irrelevant | Central |
| Main output | Critical processes, time objectives, priorities | Ranked risks to treat |

> **Exam trap.** The process owner provides and validates the impact. The IT team knows the systems, but does not decide how long the business can live without them. If IT alone filled in the analysis, the next step is to have the owners validate it.

When every department declares its processes critical, do not average the answers or let IT arbitrate. Apply common impact criteria and have senior management settle the ranking, because it is senior management that sees the whole organization and controls the budget.

<!-- section: time-objectives | objectives: 4.2.2 -->
## MTD, RTO and RPO

| Term | Meaning | Applies to | Drives |
| --- | --- | --- | --- |
| Maximum tolerable downtime (MTD) | Longest total interruption that the business accepts, all impacts considered | The business process | The limit that everything else must respect |
| Recovery time objective (RTO) | Longest time a resource may stay unavailable before the impact becomes unacceptable | A system or resource | Recovery technology and alternate site |
| Recovery point objective (RPO) | Point in time, before the disruption, to which data must be recovered: the accepted data loss | Data | Frequency of backup or replication |

The RTO must normally be **shorter** than the MTD, because restoring the system does not finish the work. Data has to be checked, lost transactions entered again and the backlog processed.

```text
last usable copy     disruption          system restored        process normal again
      |-----------------|----------------------|------------------------|
        data lost (RPO)   recovery time (RTO)    checks and backlog
                        |<------------- must fit inside the MTD -------------->|
```

Worked example. A claims process has an MTD of 24 hours. After an outage, checking and re-entering claims takes 6 hours. The system must therefore be back within 18 hours. An RTO of 24 hours looks compliant and would break the limit. If data is copied every 12 hours, up to 12 hours of claims may be lost: if the owner accepts only 1 hour, the copy schedule must change, whatever the RTO is.

**Reconciling** the objectives:

- A resource shared by several processes takes the strictest requirement among them.
- A dependency must be back before what depends on it. An application with an RTO of 4 hours cannot rely on a directory service with an RTO of 8 hours.
- A supplier's recovery commitment must fit inside your own. If it does not, negotiate, find a workaround or an alternative, or have the owner accept the risk.
- An objective is an intention. A **test** shows the time actually achieved. A gap between the two goes to the owner with a treatment plan.

> **Exam trap.** RPO is not a duration of repair. "We may lose no more than 15 minutes of transactions" is an RPO, met by frequent copies or replication. "The service must be back within 2 hours" is an RTO. A faster recovery site does nothing for the first one.

<!-- section: recovery-strategies | objectives: 4.2.3 -->
## Recovery strategies and alternate sites

The longer the outage, the more it costs. The faster the recovery, the more expensive the solution. The right strategy is near the balance point: it meets the objectives **without** paying for speed that nobody needs.

| Alternate site | What is there | Time to operate | Cost | Fits |
| --- | --- | --- | --- | --- |
| Cold site | Space, power, telecommunications links, climate control | Long: equipment must be bought, installed and loaded | Lowest | Long RTO |
| Warm site | Part or all of the hardware, software and connections | Medium | Medium | RTO between the two |
| Hot site | Equipped, configured, staffed, with recent data | Short | High | Short RTO |
| Mirrored site | Identical to the primary, with data copied in real time | Almost none | Highest | Processes that tolerate practically no interruption |
| Reciprocal agreement | The partner's capacity | Uncertain | Low | Secondary option: the partner must carry both workloads, and may be hit by the same event |

Whatever the type, check that the site:

- is far enough away not to suffer the same flood, power failure or regional event;
- offers security controls that match those of the primary site;
- is really available: a commercial provider may sell the same space to several customers, so priority rules belong in the contract;
- can be reached by staff, and can be occupied long enough.

Cloud services and capacity in a second region can play the same roles. The question remains the same: does the solution meet the RTO and RPO, and has it been tested?

**Backups that survive an attack.** Replication protects against the loss of a site, but it also copies encrypted or corrupted data at once. Attackers look for backups before they trigger ransomware. Plan for:

- at least one copy that is offline, isolated or impossible to modify or delete during its retention period;
- administration accounts for backups that are separate from the ordinary domain, with strong authentication;
- several versions, kept longer than an intrusion may stay hidden;
- protected encryption keys, stored where they can be reached when everything else is down;
- regular **restoration** tests. A completed backup job does not prove that the data can be restored.

> **Exam trap.** "Mirrored site" is the best answer only if the stem gives a requirement of almost no downtime. If the process tolerates five days, the cheaper option that meets the need wins. And if the threat is ransomware, a mirror alone is a weak answer.

<!-- section: plan-coordination | objectives: 4.2.4 -->
## Which plan, which trigger, which owner

| Plan | Purpose | Typical trigger | Typical owner |
| --- | --- | --- | --- |
| Incident response plan | Detect, limit and correct a cyber incident | An event meets the incident criteria | Information security |
| Business continuity plan (BCP) | Keep the critical processes going during and after a disruption, if necessary by manual means | The interruption threatens the tolerable downtime | Business management |
| Disaster recovery plan (DRP) | Restore systems, usually at an alternate location, after a major disruption | The primary facility or systems will be unavailable for a long time | IT |
| Crisis management and communication plan | Strategic decisions and a single voice | Effects on the whole organization, its people or its reputation | Senior management, with communications |
| Occupant emergency plan | Protect people in the building | Fire, threat, chemical release | Facilities and safety |

The safety of people comes before every other objective.

These plans often run **at the same time**. In a ransomware case, the incident team investigates and contains, the business applies manual procedures, IT prepares the restoration and executives handle the crisis. Coordination needs:

- **Activation criteria** written in advance: extent of the damage, criticality of the system, expected duration compared with the RTO.
- A **named authority** for each plan, with deputies.
- **Handover rules.** The recovery team must not restore a system before the incident team confirms that the attacker no longer controls the environment. Restoring too early may destroy evidence, warn the attacker or bring the infection back.
- A common situation report, so that the four teams do not give four versions.

> **Exam tip.** The stem says that the estimated repair time exceeds the RTO. The next step is to have the designated authority activate the continuity or recovery plan according to the criteria, not to wait for the investigation to end.

Synchronize the plans during planning too. If the incident plan disconnects the network and the continuity plan relies on that network for its emergency procedures, the conflict must be found in an exercise.

<!-- section: test-maintain | objectives: 4.2.5 -->
## Testing and maintaining the plans

| Method | Proves | Risk to operations |
| --- | --- | --- |
| Document review or checklist | The content is complete and current | None |
| Tabletop exercise | People understand roles and decisions | None |
| Component test (restore a database, call tree) | One element works, with a measured result | Low |
| Functional exercise | Teams can carry out part of the plan | Moderate |
| Full-scale exercise with failover to the alternate site | Systems and people can really recover, and in what time | Highest: needs preparation, approval and a way back |

Start with the least disruptive method and increase the scope as confidence grows. The rigor should follow the impact: a tabletop may be enough for a low-impact system, while a high-impact one deserves a real failover. Measure the achieved recovery time and data loss against the RTO and RPO, not only "success" or "failure".

**Maintenance** has two triggers:

- the calendar: a review at a defined frequency, and more often for contact lists;
- **change**: a new application, a merger, a move to the cloud, a new supplier, a reorganization, a new legal obligation. Attach the question "does this affect the BIA or the plan?" to change management and to projects.

After a significant change, update the **BIA first**, then the objectives, the strategy and the plan. Correcting only the server names leaves the plan recovering last year's business. Control the versions, and keep copies at the alternate site and offline.

> **Exam trap.** A successful restoration test eighteen months ago says little if the main application has since moved to a provider. Look for the answer that reassesses impact and dependencies, then tests again.

<!-- section: decide-continuity | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## Choosing between two good answers

| Situation | Best answer | Why the tempting answer loses |
| --- | --- | --- |
| Management asks for a continuity strategy, and no analysis exists | Conduct a BIA | Choosing a site first means buying before knowing the need |
| A test restores in 10 hours, and the RTO is 6 hours | Report the gap to the owner with options and costs | Changing the RTO to 10 hours hides the problem, unless the owner agrees that the MTD still allows it |
| The solution that meets the RTO costs more than the loss avoided | Review the objectives and options with the owner | Buying it anyway ignores the business case, and cancelling it alone exceeds the security manager's authority |
| Backups succeed every night but have never been restored | Test the restoration | A second daily backup repeats the same uncertainty |

<!-- section: key-points -->
## Key points

- The BIA comes first: processes, impact over time, dependencies, priorities. Business owners validate it.
- MTD limits the process, RTO the system, RPO the data loss. RTO plus the work of catching up must fit inside the MTD.
- Shared components take the strictest requirement, and dependencies recover before what relies on them.
- Choose the cheapest strategy that meets the objectives: cold, warm, hot or mirrored.
- Replication is not a backup against ransomware. Keep isolated versions and test the restoration.
- Response, continuity, recovery and crisis plans run together, with written triggers, named authorities and a controlled handover.
- Update the BIA after significant change, then the plan, then test again.
