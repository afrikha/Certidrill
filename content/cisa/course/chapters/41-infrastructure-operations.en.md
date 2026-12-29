Infrastructure is where many small gaps become one large failure: a server that nobody owns, a night job that stops without an alert, a disk that fills up, a file that arrives with half its records. You do not need to configure anything for the exam. You need to know what each component does, what can go wrong, and which evidence shows that it is under control.

<!-- section: components | objectives: 4.1.1 -->
## Components and their main risks

| Component | Role | Main risk for the auditor | First thing to look at |
| --- | --- | --- | --- |
| Server and storage | Run programs, keep data | Failure of a part that has no spare; data left on retired disks | Redundancy, maintenance, disposal records |
| Operating system | Controls hardware, memory, files, accounts | Weak settings or missing patches that expose every application above it | Approved baseline compared with real settings |
| Utilities with high privileges | Repair, copy, change data directly | Application controls are bypassed | Who can use them, log and review |
| Network equipment | Connects and filters | Wrong rule, single path, default password | Rule reviews, diagrams, saved configurations |
| Hypervisor | Runs several virtual machines on one host | One weakness reaches all the machines above it | Access to the management console, patches |
| Containers | Isolate applications that share one system kernel | Vulnerable images, secrets inside images, containers with too many rights | Source and scan of images, rights at run time |
| Cloud service | Resources used on demand | Unclear share of responsibilities, public exposure by a setting | Contract, configuration of the customer's part |

**Virtual machines** bring their own habits. A copy takes a few clicks, so their number grows and some are forgotten. Machines that are switched off miss patches. An image holds what was on the disk, and a snapshot can also hold what was in memory, passwords included. Either may be started again with old flaws. NIST recommends restricting the management system to authorized administrators and protecting images against unauthorized access or change ([SP 800-125](https://csrc.nist.gov/pubs/sp/800/125/final)).

**Containers** are not small virtual machines. They share the kernel of the host, so the separation between them is thinner. An image is not patched in place: it is rebuilt and deployed again. [SP 800-190](https://csrc.nist.gov/pubs/sp/800/190/final) groups the risks by image, registry, orchestrator, container and host.

**Cloud** models change who does what. With infrastructure as a service, the customer still manages the operating system and everything above it. With software as a service, the provider manages nearly everything, but the customer keeps its users, its data and its settings.

> **Exam trap.** The most serious infrastructure finding is usually the one that defeats other controls: uncontrolled access to a hypervisor console, a system utility that changes data without a log, or shared administrator accounts. An old server with no critical service on it comes after.

<!-- section: asset-inventory | objectives: 4.1.2 -->
## Inventory, licences and end of support

You cannot patch, protect or recover what you do not know. The inventory is the starting point of most operational audits, and often of the audit sample itself.

A useful record holds: a unique identifier, type and model, location, version, **business owner**, technical custodian, criticality, support end date, licence and links to the services it supports. NIST asks for an inventory that is accurate, complete, without double counting and updated when components are installed, removed or changed (SP 800-53, CM-8).

**Test in both directions:**

| Direction | Method | Finds |
| --- | --- | --- |
| Record to reality | Choose lines of the inventory and locate the assets | Records of assets that are lost, sold or destroyed |
| Reality to record | Choose assets seen on the floor, on the network scan or in the cloud account, and look for the line | Assets that nobody recorded |

> **Exam trap.** To test **completeness**, start from reality, not from the list. A sample taken from the inventory can never show what is missing from it.

An automated scan is a strong source, but it does not see machines that are off, isolated networks or services bought with a payment card. Compare several sources: scans, purchase records, directory accounts, cloud invoices.

**Licences.** Two opposite failures exist: more installations than rights, which creates legal and financial exposure, and more rights than use, which wastes money. The evidence is a reconciliation between installed or used software and purchased rights, with the contract terms (per user, per device, per processor, per subscription). The auditor does not remove software. Management corrects the gap.

**Life cycle.** When a supplier ends support, new flaws stay open. The expected response is a plan known in advance: replace, buy extended support, or isolate with compensating controls and a formal, time-limited acceptance by the risk owner. "It still works" is not a treatment.

<!-- section: jobs-unattended | objectives: 4.1.3 -->
## Scheduled jobs and unattended processing

Much of the processing takes place when nobody watches: interest calculation, payment files, backups, data feeds. A review covers four points.

| Point | What should exist | Typical weakness |
| --- | --- | --- |
| Authorization | Each job has an owner; new jobs and changes to the schedule follow change management | An operator adds a job directly in production |
| Dependencies | The order is documented and enforced: a job starts only after the previous one succeeds | Jobs start at a fixed time, whether or not the input is ready |
| Failures | Alert, procedure for restart, escalation, record of what was done | A failed job is run again and records are processed twice |
| Account | A service account with minimum rights and a protected secret | A job runs under the account of an employee who has left |

The restart procedure deserves attention. After a stop in the middle of a file, running everything again may create duplicates, and starting at the next record may lose one. Good designs use checkpoints, control totals, or jobs that can be repeated without harm.

**Operator logs** show starts, stops, manual interventions, errors and overrides. They are useful only if someone independent of the operator reviews them and if the operator cannot modify them. The best evidence that jobs run as authorized is a comparison between the approved schedule and the log produced by the system, not the statement of the shift manager.

> **Exam tip.** When a job fails repeatedly and is restarted each time with success, ask for the cause. Restarting restores the service. It does not solve the problem, and it belongs in problem management.

<!-- section: capacity-availability | objectives: 4.1.4 -->
## Capacity, performance and availability

| Notion | Question | Direction in time | Example of measure |
| --- | --- | --- | --- |
| Availability | Was the service usable when it was needed? | Past | Share of agreed hours during which the service worked |
| Performance | How fast does it respond? | Present and past | Response time for most requests |
| Capacity | How much can it handle, and when will that be insufficient? | Future | Storage used, growth per month, date of saturation |

Availability is the time the service was usable divided by the time agreed:

```text
Agreed service time in a 30-day month (24 x 7):   43,200 minutes
Unplanned interruption:                              216 minutes
Availability: (43,200 - 216) / 43,200 = 99.5 %
```

A percentage means nothing without its definition: agreed hours, treatment of planned maintenance, place of measurement, length of the period. A server can be "up" while users cannot work because the database or the network is down. Measure the service as the user sees it.

> **Exam trap.** A record of 99.9 % availability does not show that next year's volume will be handled. It is a measure of the past. A capacity decision needs a **forecast**: trend, business plans, seasonal peaks and the time needed to buy or add resources.

Good capacity management takes business projects into account, sets warning thresholds early enough to act, and is reviewed with the business. Elastic cloud resources reduce the risk of shortage, but add another: uncontrolled cost, and limits set by the account or the application design. Capacity also matters in a crisis, because the recovery site must carry the essential load.

Look for both extremes. Regular saturation is a service risk. Large unused resources that are paid for each month are a waste that management should know.

When a threshold is crossed, the question is what happened next. A monitoring tool whose alerts are ignored, or sent to a mailbox that nobody reads, is not an effective control.

<!-- section: interfaces | objectives: 4.1.5 -->
## Data exchanges between systems

An interface joins two systems, and often two teams who each believe that the other one checks. Four qualities are needed:

| Quality | Control | Evidence |
| --- | --- | --- |
| Complete | Record count, amount total, sequence number of files, acknowledgement | Totals from sender **and** receiver compared for the same day |
| Accurate | Format and value checks at reception, controlled mapping tables | Trace of a sample from source to destination |
| Protected | Authentication of both sides, encryption in transit, restricted transit folders | Settings, access list of the folder, certificate dates |
| Timely and followed up | Alert when a file is late, queue of rejects with an owner | List of rejects and their age |

Transit folders are a classic weak point. A file may be encrypted on the network, then wait in a shared folder where many people can change it before it is loaded. Transmission controls do not protect against this. Restricted rights, a hash or a signature checked at loading, and a short stay in the folder do.

Encryption protects confidentiality. It does not show that all records arrived. A **reconciliation** does.

Exchanges with another organization need an agreement: purpose, data, protection, responsibilities, incident notice, review and end of the exchange. NIST describes the life of an exchange in four phases: plan, establish, maintain, discontinue ([SP 800-47 Rev. 1](https://csrc.nist.gov/pubs/sp/800/47/r1/final)). The last phase is often forgotten: the partnership is over, but the account and the connection still work.

> **Exam trap.** If the two systems disagree, the auditor does not correct the difference. Determine first whether it is a timing difference or a real error, how long it has existed, and why the reconciliation did not reveal it.

<!-- section: key-points -->
## Key points

- Give priority to components that can defeat other controls: hypervisor consoles, powerful utilities, shared administrator accounts.
- Completeness of an inventory is tested from reality to the record.
- An asset without support needs a replacement plan or compensating controls with an acceptance that has an end date.
- Jobs need an owner, enforced dependencies, a safe restart and an independent review of the log.
- Availability looks back; capacity looks forward.
- Percentages need a definition: agreed hours, exclusions, place of measurement.
- Interfaces are proven by reconciliation on both sides; encryption alone proves nothing about completeness.
