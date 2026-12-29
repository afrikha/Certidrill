Most interruptions come from ordinary events: a change that was not tested, a patch that was postponed, a fault that returns every month. This chapter covers the processes that keep a service stable. The exam likes to mix their purposes, so learn first what each one tries to achieve.

| Process | Purpose | Success looks like |
| --- | --- | --- |
| Incident management | Restore the service quickly | Short interruption |
| Problem management | Remove the cause | The incident does not return |
| Service level management | Agree on and keep promises | Targets met, or action taken |
| Change and release management | Change without damage | Approved, tested, reversible changes |
| Configuration management | Know the real state | Real state equals approved state |
| Patch management | Close known flaws and defects | Patches installed and verified by priority |

<!-- section: incidents-problems | objectives: 4.3.1 -->
## Incidents and problems

An **incident** is an interruption or a loss of quality. The team restores the service, if necessary with a temporary solution. A **problem** is the cause, known or unknown, of one or more incidents. The team analyses it, finds a lasting correction, and passes the correction through change management.

| Clue in the question | Process |
| --- | --- |
| "Users cannot work", "restart", "workaround" | Incident |
| "Fifth time this quarter", "root cause", "trend" | Problem |
| "Known cause, correction waiting" | Problem (known error), then change |
| "Suspected intrusion" | Security incident response, with its own rules and evidence |

The two goals may conflict. A restart restores the service but can erase what the analysis needs. A good procedure says what to collect first: logs, memory, screen, time.

**Testing incident handling:**

- are all incidents recorded, including those reported directly to a technician?
- is the priority set from impact and urgency, and not from the rank of the caller?
- are escalation times respected, by function and by management level?
- does the user confirm before closure?
- are tickets closed and opened again to make the resolution time look better?

**Testing problem management:**

- are incidents analysed for repetition by cause, component and time?
- does each important problem have an owner and a date?
- were corrections implemented, and did the incidents stop?

> **Exam trap.** A short average resolution time can hide weak problem management. If the same fault is resolved in ten minutes a hundred times a year, incident handling works and problem management does not. The best recommendation is to analyse the cause, not to add staff to the service desk.

A review after a major incident looks for facts and improvements, without blame. [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) makes the same point for cybersecurity incidents: lessons and root cause analysis feed risk management, and they need not wait for the end of the incident.

<!-- section: service-levels | objectives: 4.3.2 -->
## Service level management

| Document | Between | Content |
| --- | --- | --- |
| Service level agreement (SLA) | Service provider, internal or external, and its customer | Targets seen by the customer |
| Operational level agreement (OLA) | Internal teams | What each team must do so that the SLA can be met |
| Supplier contract | The organization and a third party | Targets and obligations of the supplier, consequences |

The three must fit together. If the business is promised a repair in four hours while the hardware supplier answers the next day, the promise has no basis. This inconsistency is a design finding, before any measure of performance.

A good target is defined by the **business need**, measurable, realistic and linked to an owner. NIST notes that the meaning of a measure such as availability varies between cloud providers, for instance in the exceptions, so definitions must be compared before figures ([SP 500-307](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-307.pdf)).

What to examine:

1. **agreement**: approved by the business, current, covering critical services;
2. **measurement**: source of the data, exclusions, independence from the team being measured;
3. **reporting**: understandable, on time, to the people who decide;
4. **action**: shortfalls lead to a plan, with an owner, and the plan is followed.

> **Exam trap.** All targets are met and the users complain. The first suspicion is that the SLA measures the wrong thing: for example the availability of a server instead of that of the service. Review the relevance of the targets with the business before questioning the users.

When the supplier supplies its own figures, recalculate a period from raw data, or compare with your own monitoring. Service credits compensate a small part of the loss. They do not restore the service and do not replace oversight.

<!-- section: change-release | objectives: 4.3.3 -->
## Change and release management

A complete change follows this path:

```text
request -> impact and risk analysis -> approval -> build -> test
        -> approval to deploy -> deployment by another person or a protected pipeline
        -> verification -> closure and update of the records
```

| Step | What the auditor looks for |
| --- | --- |
| Request | Reason and business owner; all types of change covered: code, settings, infrastructure, tables of parameters |
| Impact analysis | Dependencies, security, availability, users, time window |
| Approval | A person with authority, **before** the work, independent of the author |
| Test | Results against expected results, acceptance by the user when the function changes |
| Way back | Tested, or a justified reason why return is impossible |
| Deployment | Separate from development; same version as the one tested |
| Verification | Service checked, records and documentation updated |

NIST includes the same elements: proposal, justification, implementation, testing, review and disposition, with explicit attention to effects on security and privacy (SP 800-53, CM-3).

**Types of change.** A **standard** change is frequent, low risk and approved in advance as a model. A **normal** change follows the full path, with a level of approval that depends on risk. An **emergency** change responds to an urgent situation.

**Emergency changes** are controlled differently, not left without control. Expected: a short approval by a named person, access for a limited time, a record of the actions, minimum testing, then a complete review and documentation soon after. NIST's configuration guide also states that unscheduled changes remain managed and are reviewed as soon as practical ([SP 800-128](https://csrc.nist.gov/pubs/sp/800/128/upd1/final)).

> **Exam trap.** An emergency change with approval after the event is not automatically a finding. The absence of any later review is. A high share of "emergency" changes is another warning: it suggests poor planning or a way around the normal path.

**The best test for unauthorized changes** begins with the system. Take the list of modifications recorded in production (file dates, deployment log, configuration history) and look for the approved request of each one. A sample of approved forms shows only that declared changes were approved.

| Finding | Why it matters | Compensating control to look for |
| --- | --- | --- |
| A developer deploys their own code | Error or fraud without a second look | Independent review of every deployment log |
| Approval dated after deployment | Approval had no effect on the decision | Proof of an earlier agreement, or an emergency process |
| Tests done in production | Users act as testers | None that is fully satisfactory; examine the decision |
| Documentation not updated | Recovery and later changes rest on false information | Automated configuration records |

**Release management** groups changes, plans their order and informs users and support. In frequent automated deployment, approval may be given for the rules of the pipeline and for each merge, not in a weekly meeting. The absence of a meeting is not a weakness if review, tests and traceability are enforced by the tool.

<!-- section: baselines-patching | objectives: 4.3.4 -->
## Configuration baselines and patching

A **baseline** is a documented and approved state: version, settings, open services, accounts. It is the criterion against which reality is compared. A **deviation** is either authorized, with a reason and an approval, or it must be corrected.

| Need | Control |
| --- | --- |
| Start from a safe state | Hardened standard image, based on a recognized guide |
| Detect drift | Automated comparison of real settings with the baseline |
| Detect altered files | Integrity monitoring with cryptographic hashes |
| Know the links | Configuration database with components and relations |
| Return to a known state | Earlier versions of the baseline kept |

> **Exam trap.** A baseline that nobody compares with reality is only a document. If detection finds an unknown modification, first determine whether it was approved, then its effect. Restoring the baseline at once may stop an authorized service or destroy evidence.

**Patching.** NIST presents it as preventive maintenance, a normal cost of using technology ([SP 800-40 Rev. 4](https://csrc.nist.gov/pubs/sp/800/40/r4/final)). The sequence: know the assets, learn about the flaw, decide on the response, test and deploy in stages, verify, then keep watching.

**Priority depends on risk**, not on the publisher's score alone:

| Factor | Raises the priority |
| --- | --- |
| Threat | The flaw is already exploited |
| Exposure | The system can be reached from the internet |
| Value | Critical service or sensitive data |
| Remaining protection | No other control reduces the exposure |

A medium flaw that attackers are using on an internet-facing payment server can therefore come before a critical one on an isolated test machine.

**Testing and deployment.** A patch can break a service. A first group of representative machines receives it, then the others. In an emergency, this first stage becomes shorter: hours, perhaps minutes. It does not disappear without a reason.

**When a patch is impossible**, because support has ended or the machine cannot stop, the answer is a documented exception: isolation or other compensating controls, approval by the risk owner, end date, periodic review. A temporary measure used while waiting for a patch also needs an end date, and is removed when the correction is in place.

**Verification.** A deployment tool that says "sent" does not prove "installed". The best evidence is an independent scan with sufficient access to the machines, compared with the **complete** inventory. A 98 % success rate says little if the missing 2 % are the payment servers, or if a hundred machines are unknown to the tool.

> **Exam tip.** For a patching measure, prefer one that crosses the importance of the asset, the severity of the flaw and the delay. A single percentage for the whole organization does not help anyone decide.

<!-- section: key-points -->
## Key points

- Incident management restores; problem management removes the cause.
- Repeated incidents with quick repairs point to weak problem management.
- SLA, internal agreements and supplier contracts must be coherent, and targets must measure what users need.
- Approve before the work, test, deploy by someone else, verify, and keep a way back.
- An emergency change is recorded and reviewed soon afterwards.
- To find unauthorized changes, go from the production records to the approvals.
- Compare real settings with an approved baseline, and investigate before restoring.
- Patch by risk, deploy in stages, document exceptions with an end date, and verify with an independent scan against a complete inventory.
