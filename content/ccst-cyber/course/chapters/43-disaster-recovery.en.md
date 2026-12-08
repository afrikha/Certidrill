A flood, a fire or a ransomware attack can stop a business as surely as a hardware failure. Disaster recovery and business continuity planning prepare the response before it is needed. The exam asks you to classify disasters, tell a disaster recovery plan (DRP) from a business continuity plan (BCP), choose a backup method, and classify recovery controls as preventive, detective or corrective.

<!-- section: disaster-types | objectives: 4.4.1 -->
## Natural and human-caused disasters

| Category | Examples | Planning consequence |
| --- | --- | --- |
| Natural | Flood, hurricane, earthquake, wildfire, tornado, severe winter storm, pandemic | Choose sites away from the same hazard; plan for staff who cannot travel |
| Human-caused, intentional | Ransomware, sabotage, arson, theft of equipment, terrorism | Security controls, offline backups, incident response |
| Human-caused, accidental | An administrator deletes a database, a bad configuration change, a cable cut during construction work, a spill in the server room | Change management, training, backups, redundancy |
| Technical or utility failure | Power outage, cooling failure, disk or server failure, internet provider outage | UPS, generators, redundant links and hardware |

Some events combine categories: a storm (natural) cuts the power (utility), and the generator fails because nobody tested it (human-caused). NIST SP 800-34 advises that an alternate site be in an area unlikely to be affected by the same hazard as the primary site.

> **Exam trap.** A cyberattack is a **human-caused** disaster when it stops the business. Ransomware is the classic case where a recovery plan and the incident response plan both run: one restores the systems, the other contains the attacker. NIST SP 800-34 limits the DRP to disruptions that require relocation to an alternate site; restoring systems in place falls under the ISCP.

<!-- section: drp-bcp | objectives: 4.4.2 -->
## Features of DRPs and BCPs

NIST SP 800-34 Rev. 1 describes several related plans:

| Plan | Focus | Example |
| --- | --- | --- |
| Business continuity plan (BCP) | Sustaining the organization's **business processes** during and after a disruption | Keep taking customer orders by phone and paper while the order system is down |
| Disaster recovery plan (DRP) | Restoring **information systems** at an **alternate site** after a major, usually physical disruption | Restart the data center's servers at the recovery site after a fire |
| Information system contingency plan (ISCP) | Recovering one system, at its current location or elsewhere | Rebuild the mail server from backup |
| Cyber incident response plan | Detecting, containing and recovering from cyberattacks | Handle a ransomware infection |
| Occupant emergency plan (OEP) | Safety of people in a facility | Evacuate the building during a fire |

The BCP is the broader, business-level plan; the DRP is its IT, site-level part. People's safety always comes first.

**Business impact analysis (BIA).** Before writing the plans, the BIA identifies the critical processes and systems and how long they can be unavailable:

| Term | Meaning | Example |
| --- | --- | --- |
| Maximum tolerable downtime (MTD) | Total outage the business can accept for a process | Online sales: 24 hours |
| Recovery time objective (RTO) | Maximum time a system can stay down before the impact becomes unacceptable; must be shorter than the MTD | Web shop servers back within 8 hours |
| Recovery point objective (RPO) | The point in time to which data can be recovered, so the amount of data loss tolerated | At most 1 hour of orders lost, so backups or replication at least every hour |

Features of a good DRP or BCP: a defined scope and activation criteria, roles and responsibilities with an up-to-date contact list, recovery priorities from the BIA, step-by-step recovery procedures, the alternate site, a communication plan (staff, customers, authorities), and a schedule for testing and updates.

Alternate sites, from cheapest and slowest to most expensive and fastest:

| Site | Contents | Setup time |
| --- | --- | --- |
| Cold site | Space, power, network connections, cooling; no equipment | Long |
| Warm site | Some or all hardware and connections | Medium |
| Hot site | Fully equipped and staffed for the systems | Short |
| Mirrored site | Identical to the primary site, with real-time data mirroring | Almost immediate |

Plans are tested: a **tabletop exercise** is a discussion of a scenario around a table, without touching equipment; a **functional exercise** has people perform their tasks in a simulated situation. A plan that is never tested or updated fails when it is needed.

> **Exam trap.** RTO is about **time** (how fast the system must be back); RPO is about **data** (how much data, measured in time, can be lost). An hourly backup gives an RPO of at most one hour, whatever the RTO.

<!-- section: backup | objectives: 4.4.3 -->
## Backup

NIST SP 800-34 describes three common backup methods:

| Method | What it copies | Backup speed and size | To restore you need |
| --- | --- | --- | --- |
| Full | All selected files | Slowest, largest | The last full backup only |
| Incremental | Files created or changed since the **last backup of any type** | Fastest, smallest | The last full backup **plus every incremental** since |
| Differential | Files created or changed since the **last full backup** | Grows each day until the next full | The last full backup **plus the last differential** |

Worked example: a full backup runs on Sunday night and the disk fails on Thursday morning.

| Scheme | Backups needed to restore |
| --- | --- |
| Full Sunday, incremental Monday to Wednesday | Sunday full, then Monday, Tuesday and Wednesday incrementals, in order |
| Full Sunday, differential Monday to Wednesday | Sunday full, then Wednesday differential |

Good backup practice:

- Keep at least one copy **off site** and one copy **offline** or immutable, so that ransomware or a fire cannot reach every copy. A widely used rule is 3-2-1: three copies, on two different media, one off site.
- **Encrypt** backups and protect access to them: a stolen backup is a data breach.
- **Test restores** regularly: a backup that cannot be restored is useless.
- Match the frequency to the RPO and the restore speed to the RTO.

> **Exam tip.** Replication or RAID is not a backup: if a file is deleted or encrypted by ransomware, the change is copied to the replica within seconds. Only a separate, versioned copy lets you go back in time.

<!-- section: dr-controls | objectives: 4.4.4 -->
## Disaster recovery controls

Controls are classified by **when** they act:

| Type | Purpose | Disaster recovery examples |
| --- | --- | --- |
| Preventive | Stop the event or reduce its likelihood before it happens | UPS and generators, redundant power supplies and links, surge protection, patching, change management, staff training, siting servers away from flood zones |
| Detective | Discover that an event is happening or has happened | Monitoring that alerts when a server stops responding, log review, backup job failure alerts, IDS |
| Corrective | Restore normal operations after the event | Restoring from backup, failover to the alternate site, reimaging infected machines, replacing failed hardware, executing the DRP |

> **Exam trap.** Classify by the moment the control acts, not by the device. A generator that keeps the servers running during a power cut **prevents** the outage; an alert that a backup job failed **detects** a problem; restoring a database from last night's backup **corrects** it. Environmental sensors are a grey zone: NIST SP 800-34 lists smoke detectors and water sensors among its "preventive controls" (measures that deter, detect or reduce impacts), so read what the question says the control does.

<!-- section: key-points -->
## Key points

- Disasters are natural (flood, earthquake, pandemic) or human-caused (intentional like ransomware, accidental like a deleted database); utility and hardware failures are planned for too.
- BCP: keep business processes running. DRP: restore IT systems, usually at an alternate site. People's safety first.
- The BIA sets MTD, RTO (time to recover, shorter than MTD) and RPO (acceptable data loss).
- Cold, warm, hot, mirrored sites: cost rises as recovery time falls. Test plans with tabletop and functional exercises.
- Full backup restores alone; incremental needs the full plus every incremental; differential needs the full plus the last differential.
- Keep backups off site and offline, encrypted, and test restores; replication is not a backup.
- Preventive controls stop or reduce the event, detective controls reveal it, corrective controls restore operations.
