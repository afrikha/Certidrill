A security program is the organized set of decisions, responsibilities and controls that protects information. This chapter follows the auditor from the top, who directs the program and what it reports, down to the data centre door. Questions often give a control that exists on paper and ask what is missing: an owner, an approval, a consequence, or proof that it works.

<!-- section: security-program | objectives: 5.1.1 -->
## Evaluating the security program

A framework such as the [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework) gives the program a structure and a common language. It does not say which controls this organization needs: that depends on its risks and duties. Compliance with a framework is therefore not proof of adequate security.

| Component | What it should show | Evidence to obtain |
| --- | --- | --- |
| Mandate | Senior management approves the program and accepts responsibility for risk | Approved program plan, minutes, budget |
| Leadership | One person coordinates the program, with authority and access to decision makers | Job description, reporting line, access to the board or a committee |
| Responsibilities | Business owners, IT, human resources, suppliers and users each know their part | Role descriptions, interviews with a sample of people |
| Policies | Objectives and rules, approved at the right level, communicated and reviewed | Versions, approvals, acknowledgements, exception register |
| Baselines | A minimum set of controls for each kind of system, then adapted to risk | Baseline documents, a sample of systems compared with them |
| Measurement | Indicators linked to objectives and used for decisions | Reports, data sources, actions decided |

A **baseline** is a starting point. Adapting it to a system is legitimate when the reason is documented and approved. A system that departs from the baseline without justification is a deviation; one that departs with an approved compensating control is not.

**Reporting line.** A security manager who reports to the head of IT operations may see security requests lose against delivery dates, because the same person decides both. Hierarchy alone does not prove a problem. The auditor looks for signs that it matters (risks not escalated, budgets cut without discussion) and for a route to senior management that bypasses the conflict.

**Indicators.** "12 million attacks blocked" describes activity. Management needs to know whether the risk is within tolerance: share of critical systems patched within the agreed time, privileged accounts without strong authentication, overdue audit actions, time to contain an incident. Test the data as well: a correct formula on an incomplete inventory gives a comforting and false result.

> **Exam trap.** The best sign of an effective program is not the number of policies, tools or certificates. Prefer the option that links security to business objectives and risk, with management involved and results measured.

When policies exist but staff do not follow them, look for the cause before proposing sanctions. The policy may be unknown, impractical, contradicted by a manager, or impossible to respect with the tools provided.

<!-- section: classification | objectives: 5.1.2 -->
## Data classification and handling

Classification lets the organization spend protection where loss would hurt most. [FIPS 199](https://csrc.nist.gov/pubs/fips/199/final) bases the level on the effect of a loss of confidentiality, integrity or availability. A public price list may need no confidentiality and strong integrity.

| Role | Decides or does | Does not |
| --- | --- | --- |
| Data owner (a business manager) | Sets the level, approves who has access, reviews both | Configure the servers |
| Custodian (IT, hosting provider) | Applies protection: backup, access settings, encryption | Choose the level or approve access |
| User | Handles data according to its label | Lower the level for convenience |
| Security function | Writes the scheme and advises | Replace the owner's judgement |
| Auditor | Tests that the scheme is applied | Classify the data |

> **Exam trap.** "The database administrator classified the tables because they know them best" is a finding. The administrator knows the structure. The owner knows what disclosure or alteration would cost the business.

Handling rules turn a label into action, at each stage: marking, storage, transmission, copying, sharing with third parties, disposal. A scheme with labels and no handling rules changes nothing in practice.

Points to test on a sample:

- Is there an **inventory** of information with a named owner? Without one, nobody can classify completely. It is the natural first step.
- Does a system take the level of the **most sensitive** data it processes? Do collections receive a higher level when many harmless items reveal something sensitive together?
- Do **copies** keep the level: extracts, reports, test databases, backups, attachments?
- Are levels **reviewed**? Financial results are sensitive before publication and public the day after.
- Are the levels few and clear? If everything is "confidential", the label no longer guides anyone.

<!-- section: awareness | objectives: 5.1.3 -->
## Awareness and role-based training

General awareness addresses everyone, managers and contractors included. **Role-based training** addresses people whose work carries particular risk: administrators, developers, finance staff who release payments, executives, incident responders. It is most useful **before** the access or the duty begins, and again when systems or threats change. [SP 800-50 Rev. 1](https://csrc.nist.gov/pubs/sp/800/50/r1/final) presents the aim as a change of behaviour that reduces risk.

| Measure | What it proves |
| --- | --- |
| Attendance or completion rate | People were present, or clicked to the end |
| Quiz result just after the course | Short-term knowledge |
| Rate of suspicious messages **reported**, and speed | A useful reflex in real conditions |
| Trend of click rate in simulations of similar difficulty | Some change in behaviour |
| Incidents caused by handling errors, over several periods | Effect on the risk itself |
| Observation: locked screens, challenged strangers, documents left on printers | What people do when nobody asks |

A single simulation proves little. A lower click rate may only mean that the message was easier to detect. Compare like with like, over time, and look at reporting: one early report can protect the whole organization, even if other people clicked.

> **Exam trap.** "98% completed the annual course" answers "was the training delivered?". If the stem asks whether it is **effective**, choose evidence of behaviour or of fewer incidents.

Awareness is one layer. People will sometimes be deceived, so technical controls such as message filtering and phishing-resistant authentication must limit the effect. Punishing those who click tends to reduce reporting. The auditor also checks that lessons from real incidents reach the training content, and that new staff are trained within the planned time.

<!-- section: physical-access | objectives: 5.1.4 -->
## Physical access and visitors

Physical access can defeat logical controls: a person alone with a server can remove a disk or connect a device. Protection works in layers, from the site boundary to the building, the room and the cabinet.

| Control | Purpose | Test by the auditor |
| --- | --- | --- |
| Access list and badges | Admit authorized people | Compare a sample of active badges with current staff and with the owner's approval |
| Interlocking doors or turnstiles | Stop someone from following an authorized person | Observe at a busy hour |
| Visitor procedure | Identify, record, escort, recover the badge | Compare the register with badges issued, observe a visit |
| Cameras and alarms | Detect and support investigation | Check coverage, recording, retention, and who reviews alerts |
| Keys and codes | Restrict rooms and cabinets | Inventory, and change after loss, compromise or departure |
| Access logs | Reveal unusual entries | Evidence of review, for example entries by a person on leave |

The badge system deserves the same review as an application: joiners, movers, leavers, periodic review, administrator rights. A frequent finding is a departed employee whose computer account was closed the same day and whose badge still opens the data centre, because the two processes are not linked.

> **Exam trap.** A policy that requires escorts is not evidence that visitors are escorted. **Observation** shows what happens, with the limit that people behave better when watched. Combine it with records.

**Equipment leaving the site** needs an authorization, a record and protection of the data it holds. Reconcile exit records with the asset inventory. Include equipment sent for repair, returned to a lessor or taken home. Sanitization before disposal is covered in the chapter on data protection.

Remote working places are part of the scope too. Controls there differ, but the organization still has to define them and check that they work.

<!-- section: environment | objectives: 5.1.4 -->
## Power, fire, water and temperature

| Threat | Control | What to verify |
| --- | --- | --- |
| Short power loss | Uninterruptible power supply (UPS) on batteries | Load compared with capacity, battery tests and replacement |
| Long power loss | Generator | Start-up tests under load, fuel and refuelling contract |
| Danger to people or equipment | Emergency power shut-off | Accessible, labelled, protected against accidental use |
| Fire | Detection, then suppression suited to the room | Inspection dates, alert to staff and fire service, power supply independent of the room |
| Water | Location away from pipes, leak detection, shut-off valves | Valves work and staff know where they are |
| Heat and humidity | Air conditioning with redundancy, sensors | Alarm thresholds, who is called at night, records of excursions |

The UPS and the generator complement each other. The **UPS** takes over at once for a short time: enough for an orderly shutdown or for the generator to start. The **generator** supplies power for long periods, but not instantly. With a generator and no UPS, systems stop during the start-up. With a UPS and no generator, they stop when the batteries are empty.

Rooms without permanent staff need automatic detection, automatic notification and automatic suppression.

> **Exam tip.** For environmental controls, the best evidence is normally a recent maintenance and test record, supported by your own inspection. The presence of an extinguisher or a generator does not prove that it works.

Location is a control as well. A data centre in a basement below water pipes, or next to a public car park, carries a risk that later equipment only reduces. In any emergency, the protection of people comes first: doors must allow evacuation, and suppression must not endanger occupants.

<!-- section: decide-program | objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4 -->
## Choosing between two defensible answers

| Situation | Better answer | Why the other one loses |
| --- | --- | --- |
| Sensitive files are found on an open share | Inform management promptly, with the owner and the level of the data established | Encrypting or moving the files is management's task, and changes the evidence |
| Policies are complete but were not approved by senior management | Report the lack of authority and support | Rewriting details improves a document nobody has to follow |
| Phishing clicks fell from 20% to 5% after training | Check that the simulations were comparable, and look at the reporting rate | Concluding at once that the program works ignores the difficulty of the message |
| Data centre door held open for deliveries | Establish how often and why it happens, and whether a guard or another compensating control applies | A finding based on one observation, without cause or context, leads to the wrong correction |

<!-- section: key-points -->
## Key points

- A sound program has a mandate from senior management, named responsibilities, risk-based baselines and measures that lead to decisions.
- A framework organizes the work. It does not prove that risks are controlled.
- The owner classifies data and approves access. The custodian protects. The auditor tests.
- Begin classification with an inventory and owners. Copies and extracts keep the level.
- Judge awareness by behaviour, reporting and incidents, not by attendance.
- Badges follow the same life cycle as accounts: check departures and transfers.
- The UPS covers the first minutes, the generator the hours that follow. Test records matter more than the presence of equipment.
