This chapter follows an incident from the first alert to the return to normal operation. The security manager does not run the forensic tools. The manager checks that the facts are solid, sets priorities by business impact, protects evidence, brings the right decisions to the right people and refuses to declare victory too early. Most questions on this subject ask for the first or best action at a precise moment, so start by asking: what is already established, and what is not?

<!-- section: triage-declaration | objectives: 4.3.1 -->
## From event to declared incident

| Step | Question | Output |
| --- | --- | --- |
| Validate | Is it real, or a false positive, a test, an authorized change? | A confirmed or closed event |
| Categorize | What type is it? | The playbook to use |
| Estimate | What is affected, and how far might it spread? | First scope and impact, to be revised |
| Prioritize | How urgent is it compared with other work? | Severity, resources, delay |
| Declare | Do the facts meet the criteria? | Plan activated, incident lead named, people informed |

An alert, a user's message or a call from a third party is a **report**, not yet an incident. Take outside reports seriously: many organizations learn about a compromise from a customer, a supplier or an authority. Validation should take minutes or hours. It means having enough facts to apply the criteria, not waiting for certainty about the cause.

Incidents are **not** handled in order of arrival. [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) suggests risk factors such as the criticality of the asset, the functional impact, the impact on data, the stage of the activity, the type of attacker and the recoverability. Two examples:

| Events at the same time | Handle first | Reason |
| --- | --- | --- |
| Commodity malware blocked on 40 office computers, one unexplained administrator sign-in on the payment server | The payment server | Critical asset, activity not contained, potentially wide effect |
| Defaced page on an old event site, slow leak from the customer database | The database | Continuing harm to people and legal exposure, although the first is more visible |

Once declared, name one incident lead, open a log and record decisions with their time and reason. Review the severity whenever new facts arrive, up or down.

> **Exam trap.** Alert received, nothing verified: the first action is to validate. Incident confirmed: validation is behind you, and the first action is to follow the plan, usually limiting the damage and informing the people it names. The same option can be right in one stem and wrong in the other.

<!-- section: investigation-evidence | objectives: 4.3.2 -->
## Directing the investigation and preserving evidence

The investigation answers four questions: what happened and in what order, what was touched, how the attacker got in and stays in, and why the organization was exposed. The manager sets the priority questions, supplies resources and refuses conclusions that go beyond the evidence.

**Scope.** Look for the same signs on other systems, not only on the one that raised the alert. An underestimated scope is the usual reason why an attacker comes back after the "recovery".

**Evidence.** Decide early, with legal counsel, whether the case may lead to prosecution, litigation or disciplinary action. While that is unclear, preserve. [SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final) gives the principles:

- **Chain of custody**: a record of everyone who held each item, what they did with it and when. A gap in it lets the other side claim that the item was altered.
- **Work on copies.** Keep the original in secure storage and verify the integrity of original and copy, for example with hash values.
- **Volatile data first.** Memory, running processes and network connections disappear when the machine is switched off or restarted. Sometimes even disconnecting it from the network loses information.
- **Document** each action and tool, so that another analyst could repeat the work.
- **Trained people only.** Well-meaning administrators who sign in "to have a look" change dates and files.

| Action on a suspect server | Effect on evidence |
| --- | --- |
| Reinstall it at once | Destroys nearly everything |
| Restart it | Loses memory, may trigger malicious code |
| Isolate it from the network and leave it running | Limits the damage, keeps memory, loses some live connections |
| Take an image after capturing the memory | Best preservation, but takes time and may stop the service |

Chain of custody has a cost, and most ordinary malware cases will never reach a court. The policy says which cases require the full procedure, and the incident lead applies it.

> **Exam tip.** The stem mentions possible prosecution, dismissal or a lawsuit: look for the answer that preserves evidence and involves legal counsel, before the answer that cleans or restores.

<!-- section: containment-decisions | objectives: 4.3.3 -->
## Choosing a containment action

Containment stops the incident from spreading. It is not the cure. Weigh four elements:

| Element | Question |
| --- | --- |
| Damage | What will be lost in the next hour if we wait? |
| Evidence | What will this action destroy? |
| Service | Which business process stops, and does its owner agree? |
| Attacker | Will the action warn them, and could they destroy data or dig in deeper? |

Typical options, from the narrowest to the broadest: disable an account, block an address or a domain, isolate one machine, cut a network segment, stop a service, disconnect the organization from the internet. Prefer the **narrowest action that really stops the harm**. Isolating one machine is useless if the attacker already holds domain administrator rights.

Plan the duration as well. An emergency block that lasts a few hours, a workaround for two weeks and a permanent correction do not call for the same approval or the same follow-up. Temporary measures need an end date, or they stay for years.

**Watch or act?** Observing an attacker can reveal the full scope and the entry points, and a coordinated action on all of them at once prevents the attacker from moving elsewhere. But the delay is dangerous: access may be extended and data may leave. Such a choice needs legal advice, an informed decision by management, limits and a stop condition. When damage is in progress, such as encryption or a transfer of customer data, contain immediately.

**Who decides?** The team applies the pre-authorized actions alone. If containment stops a critical service, the manager presents the options and their consequences to the person who has the authority: the business owner or senior management, as the plan says.

> **Exam trap.** "Shut down the server" sounds decisive, but it may lose evidence and stop the business. "Isolate the system from the network" is usually the better containment. The exception is a stem in which harm continues despite isolation, or in which safety is at stake.

<!-- section: eradication-recovery | objectives: 4.3.4 -->
## Eradication, recovery and return to normal

| Phase | Aim | Done when |
| --- | --- | --- |
| Eradication | Remove malicious code, persistence mechanisms and entry points, disable or reset compromised accounts, fix the exploited weaknesses | The checks find no remaining trace on any affected system |
| Recovery | Restore services from clean sources, in business order | Integrity and function are verified, and the owner accepts |
| Closure | Declare the end according to criteria, complete the file | After-action report prepared, actions assigned, monitoring reinforced |

Before restoring widely, two points must be sufficiently understood ([SP 800-184](https://csrc.nist.gov/pubs/sp/800/184/final)): what the attacker was after, and how they keep their access. The search for the deepest cause can then continue in parallel. Waiting for a perfect explanation would keep the business stopped. Restoring with no idea of how the attacker got in invites them back.

Rules for a sound recovery:

- **Order**: the business priorities of the BIA and technical dependencies decide, not the ease of the task. Identity and network services often come first because everything else depends on them.
- **Clean source**: check that the backup predates the intrusion and holds no sign of compromise. If trust in a system is lost, rebuild it instead of cleaning it.
- **Correct before exposing**: close the exploited weakness and change the credentials before the system goes back into production.
- **Verify with the owner**: the technical team confirms integrity, the business owner confirms that the process works.
- **Watch more closely** for a period after the return, because attackers often try again.

> **Exam trap.** After the malware is deleted, "return the server to production" is not the next step. The next step is to find and close the way in, and to verify that nothing remains. Restoring the last backup has the same defect if it already contains the intrusion or the weakness.

<!-- section: difficult-cases | objectives: 4.3.5 -->
## Four difficult cases

**Ransomware.** Isolate the affected systems and protect the backups, establish the scope, and find out whether data was also stolen. Activate the continuity plan if the outage threatens the time objectives. Paying is a decision for **senior management**, with legal counsel, the insurer and, where appropriate, law enforcement. The security manager supplies the facts: viable backups, realistic recovery time, data concerned. [NCSC guidance](https://www.ncsc.gov.uk/guidance/organisations-considering-payment-in-ransomware-incidents) recalls that payment guarantees neither recovery nor the deletion of stolen data, may be unlawful if the recipient is under sanctions, and does not remove regulatory obligations. Restoring from backups may also be faster than decrypting.

**Personal data breach.** Contain the leak, then determine which data, which people, how many and what harm they could suffer. Bring in legal and privacy functions **early**, because they decide whether notification is due, to whom and when. Encrypted data whose key stayed safe does not carry the same risk as readable data. If the leak is at a supplier, the contract should oblige it to inform you, and your own duties to the people concerned do not disappear.

**Supplier compromise.** Do not wait for the supplier's final report. Identify what it can reach (connections, accounts, data, software updates), restrict or suspend this access in proportion to the risk, look for signs in your own environment, and use the contract to obtain information. Involve the owner of the service, because suspending the supplier may stop a process.

**Insider.** Keep the circle small. Involve human resources and legal counsel **before** confronting the person or extending the monitoring, preserve evidence discreetly, then coordinate the removal of access with the interview or the departure. Do not entrust the inquiry to the person's own team or manager if they may be involved. An honest mistake is not treated like a malicious act.

| Case | First concern | Must be involved | Typical wrong answer |
| --- | --- | --- | --- |
| Ransomware | Stop the spread, protect backups | Senior management, legal, insurer | Pay quickly to restart |
| Personal data breach | Stop the leak, assess the harm to people | Legal, privacy, data owner | Tell all customers before knowing who is affected |
| Supplier compromise | Limit the supplier's access, check your own systems | Service owner, procurement, legal | Leave it to the supplier |
| Insider | Preserve evidence, confidentiality | Human resources, legal | Confront the employee at once |

> **Exam trap.** The security manager does not decide alone to pay a ransom, dismiss an employee, notify a regulator or stop a critical service. The best answer gives the authorized decision maker what is needed to decide.

<!-- section: decide-handling | objectives: 4.3.1, 4.3.3, 4.3.4 -->
## Choosing between two good answers

| Situation | Best next step | Why the tempting answer loses |
| --- | --- | --- |
| A monitoring tool reports possible data theft at night | Validate the alert with other sources | Informing the board of an unverified alert costs credibility |
| Theft confirmed and still in progress from one server | Isolate the server | Finishing the root cause analysis lets data leave meanwhile |
| Contained intrusion, unknown entry point | Establish how access was obtained and maintained | Restoring now risks a second intrusion |
| Four services down, and staff can restore only one at a time | Follow the recovery priorities agreed in the BIA | Starting with the quickest one serves the team, not the business |

<!-- section: key-points -->
## Key points

- Validate, categorize, estimate, prioritize, declare. A report is not an incident, and arrival order is not priority.
- Limit damage and preserve evidence together: isolate rather than switch off, capture volatile data first, work on copies.
- Containment weighs damage, evidence, service and the attacker's reaction. The narrowest effective action wins.
- Stop observation at once when serious harm is in progress, and never observe without legal advice and a management decision.
- Eradicate before recovering, restore from verified clean sources in business order, confirm with the owner, then monitor.
- Payment, dismissal, notification and critical shutdown belong to the authorized decision makers, informed by the security manager.
