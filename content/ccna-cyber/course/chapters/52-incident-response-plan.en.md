The exam topics take their incident response vocabulary from **NIST SP 800-61 Rev. 2**, *Computer Security Incident Handling Guide* (August 2012): what an incident is, which documents an organization needs (policy, plan, procedures), how the team is organized, who it talks to, and the four-phase handling process. This chapter teaches those elements as the exam states them, then applies the process to an event. NIST has since replaced Rev. 2 with Rev. 3 (April 2025); the last section says what changed.

<!-- section: events-incidents | objectives: 5.2.1 -->
## Events, adverse events and incidents

| Term (SP 800-61 Rev. 2) | Definition | Examples |
| --- | --- | --- |
| Event | Any observable occurrence in a system or network | A user connects to a file share; a firewall blocks a connection attempt; a server receives a web request |
| Adverse event | An event with a negative consequence | A system crash, a packet flood, unauthorized use of system privileges, execution of malware that destroys data |
| Computer security incident | A violation or imminent threat of violation of computer security policies, acceptable use policies or standard security practices | A botnet floods a web server until it crashes; users open a fake "quarterly report" that installs malware; an attacker steals data and demands payment; a user exposes sensitive data through peer-to-peer file sharing |

An **imminent threat of violation** means the organization has a factual basis for believing a specific incident is about to occur, for example a vendor bulletin about rapidly spreading malware. SP 800-61 covers only security-related adverse events, not those caused by natural disasters or power failures.

> **Exam trap.** Every incident is an event, but most events are not incidents. A blocked connection is an event; a firewall log showing thousands of blocked attempts is still only events until analysis shows a policy violation or an imminent threat. Expect stems that ask you to classify one line as event, adverse event or incident.

<!-- section: policy-plan-procedures | objectives: 5.2.1 -->
## Policy, plan and procedures

SP 800-61 Rev. 2 distinguishes three documents. The policy comes first, the plan is based on the policy, and the procedures are based on both.

| Document | Purpose | Elements |
| --- | --- | --- |
| Incident response **policy** | The foundation of the program: what counts as an incident, who has authority, what must be reported | Statement of management commitment; purpose and objectives; scope (to whom, what and under what circumstances it applies); definition of computer security incidents and related terms; organizational structure and definition of roles, responsibilities and levels of authority; prioritization or severity ratings of incidents; performance measures; reporting and contact forms |
| Incident response **plan** | The roadmap for implementing the incident response capability, with the resources and management support it needs | Mission; strategies and goals; senior management approval; organizational approach to incident response; how the incident response team will communicate with the rest of the organization and with other organizations; metrics for measuring the incident response capability and its effectiveness; roadmap for maturing the incident response capability; how the program fits into the overall organization |
| **Procedures** (standard operating procedures, SOPs) | The specific technical processes, techniques, checklists and forms the team uses | Step-by-step handling for each phase; tested, distributed to team members, and used for training |

The policy's "roles, responsibilities and levels of authority" element should include the team's authority to **confiscate or disconnect equipment** and to **monitor suspicious activity**, the reporting requirements, the rules for external communications and information sharing, and the handoff and escalation points.

Once management approves the plan, the organization implements it and **reviews it at least annually** to check that it is following the roadmap and meeting its goals. The plan also states how often incident handlers should be trained.

> **Exam trap.** Learn the eight **plan** elements as a set: mission, strategies and goals, senior management approval, organizational approach, communication, metrics, maturity roadmap, fit in the organization. "Definition of incident" and "severity ratings" are **policy** elements, and "a checklist for isolating an infected host" is a **procedure**.

<!-- section: team-structure | objectives: 5.2.1 -->
## Team models, staffing and services

| Team model | Description | Suits |
| --- | --- | --- |
| Central | One incident response team handles incidents throughout the organization | Small organizations, little geographic diversity |
| Distributed | Several teams, each responsible for a logical or physical segment, coordinated as one entity | Large organizations, distant major sites |
| Coordinating | Advises other teams without having authority over them (a CSIRT for CSIRTs) | Departments over several agencies |

Staffing models are **employees** (all work in-house), **partially outsourced** (most commonly, 24/7 monitoring of sensors and firewalls by a managed security services provider, MSSP, which reports incidents to the internal team) and **fully outsourced** (typically an onsite contractor, supervised by employees). Factors for the choice: need for 24/7 availability, full-time versus part-time members, employee morale, cost and staff expertise. Outsourcing raises its own issues: quality of work, division of responsibilities (who may disconnect a server), sensitive information revealed to the contractor, lack of organization-specific knowledge and of correlation, handling incidents at several locations, and keeping basic skills in-house.

Within the team, one person (with designated alternates) is in charge. The **team manager** liaises with management and other teams and secures resources; the **technical lead** is responsible for the quality of the technical work; an **incident lead** is the primary point of contact (POC) for one specific incident and coordinates its handlers.

Besides incident response, teams commonly provide **intrusion detection**, **advisory distribution** (only one group should issue security advisories), **education and awareness**, and **information sharing** with groups such as ISACs.

<!-- section: outside-parties | objectives: 5.2.1 -->
## Communicating with outside parties

The plan says how the team communicates with other organizations. SP 800-61 Rev. 2 asks the team to agree with public affairs, the legal department and management **before** an incident on what can be shared, and to document every contact with outside parties for liability and evidence.

| Outside party | Guidance |
| --- | --- |
| Media | A single designated POC with at least one backup; training and mock interviews; never reveal technical details of countermeasures |
| Law enforcement | One team member as primary POC; meet representatives beforehand to agree on what evidence to collect and how; normally contact **one** agency, to avoid jurisdictional conflicts |
| Incident reporting organizations | US federal agencies must report to US-CERT (now part of CISA); other organizations can report to their CSIRT or sector ISAC |
| Internet service provider | Help blocking a major network-based attack or tracing its origin |
| Owners of attacking addresses | Alert them or ask them to collect evidence, preferably through US-CERT or an ISAC |
| Software vendors | Questions about log entries, known false positives, or a suspected unknown vulnerability |
| Other incident response teams | Share information on similar incidents (FIRST and APWG promote sharing between teams) |
| Affected external parties | Notify them, ideally before the media does; some jurisdictions require notification of breaches of personal data |

> **Exam trap.** The plan defines **how** the team will communicate with outside parties; it does not let any analyst call the press or several police agencies. Media questions go to the designated POC, and law enforcement contact goes through the designated team member.

<!-- section: handling-process | objectives: 5.3.1 -->
## The incident handling process

SP 800-61 Rev. 2 describes a four-phase life cycle:

1. **Preparation**: establish and train the team, acquire tools and resources, and limit the number of incidents with controls chosen from risk assessments.
2. **Detection and analysis**: detect, validate and analyze precursors and indicators; document, prioritize and notify.
3. **Containment, eradication and recovery**: limit the damage, remove the cause, restore normal operations.
4. **Post-incident activity**: lessons learned, follow-up report, use of incident data, evidence retention.

Two loops matter. Containment, eradication and recovery often **cycles back** to detection and analysis, for example to check whether more hosts are infected while eradicating malware. Post-incident activity feeds **back into preparation**.

The guide's handling checklist (Table 3-5) gives the major steps. It guides the handler but does not dictate an exact sequence for every incident:

| Phase | Steps |
| --- | --- |
| Detection and analysis | 1. Determine whether an incident has occurred: analyze precursors and indicators, look for correlating information, research (search engines, knowledge base), and begin documenting and gathering evidence as soon as you believe an incident occurred. 2. Prioritize handling (functional impact, information impact, recoverability effort). 3. Report to the appropriate internal personnel and external organizations |
| Containment, eradication and recovery | 4. Acquire, preserve, secure and document evidence. 5. Contain the incident. 6. Eradicate it: identify and mitigate all exploited vulnerabilities, remove malware and other components, and if more affected hosts are found, repeat detection and analysis for them, then contain and eradicate. 7. Recover: return systems to an operationally ready state, confirm they function normally, add monitoring if needed |
| Post-incident activity | 8. Create a follow-up report. 9. Hold a lessons learned meeting (mandatory for major incidents, optional otherwise) |

Prioritization uses three factors, rated with the guide's example scales:

| Factor | Categories |
| --- | --- |
| Functional impact | None; Low (all critical services still provided, efficiency lost); Medium (a critical service lost for a subset of users); High (some critical services lost for all users) |
| Information impact | None; Privacy breach (sensitive PII accessed or exfiltrated); Proprietary breach (unclassified proprietary information accessed or exfiltrated); Integrity loss (sensitive or proprietary information changed or deleted) |
| Recoverability effort | Regular (predictable with existing resources); Supplemented (predictable with additional resources); Extended (unpredictable, outside help needed); Not recoverable (for example data exfiltrated and posted publicly: launch an investigation) |

Incidents are prioritized on business impact (functional plus information impact) and recovery effort, never first-come, first-served.

<!-- section: applying-the-process | objectives: 5.3.1 -->
## Applying the process to an event

A hospital's SIEM raises an alert: a nurse's workstation, `10.20.4.31`, has connected every 60 seconds since 02:10 to `203.0.113.77` over TCP 443, and the email gateway logged a message with a macro-enabled attachment delivered to that user the previous afternoon.

| Step | What the analyst does | Checklist step |
| --- | --- | --- |
| Validate | Correlate the SIEM alert with the email log, proxy log and endpoint alerts; the attachment was opened at 16:42 and the antimalware log shows a quarantined dropper but the beacon continues: an incident, not a false positive | 1 |
| Document | Open a ticket in the issue tracking system; record facts and timestamps only | 1 |
| Prioritize | Functional impact Low (the ward loses one workstation's efficiency but every critical service is still provided); information impact possibly Privacy breach (the workstation reaches patient records); recoverability Regular: high priority because of the data at risk | 2 |
| Notify | Inform the incident response manager and the system owner per policy; legal and the privacy officer because patient data may be involved | 3 |
| Preserve evidence | Capture volatile data and memory before shutting anything down; record the chain of custody (chapter 54) | 4 |
| Contain | Isolate the host from the network (endpoint isolation or a quarantine VLAN); block `203.0.113.77` at the firewall and proxy | 5 |
| Eradicate | Search for the same file hash and beacon pattern on other hosts (back to detection and analysis); remove the malware; reset the user's credentials | 6 |
| Recover | Reimage from a clean build, restore user data from a clean backup, monitor the host and the indicator more closely | 7 |
| Post-incident | Follow-up report; lessons learned meeting within several days: why was the macro allowed, what indicator should be watched for, was the procedure followed | 8, 9 |

> **Exam tip.** Ordering questions follow the life cycle: you cannot contain what you have not detected and analyzed, evidence is acquired before systems are wiped or rebuilt, recovery comes after eradication, and the lessons learned meeting closes the cycle. When the stem says new infected hosts were found during eradication, the next step is to go back to detection and analysis for those hosts.

<!-- section: rev3-context | objectives: 5.2.1, 5.3.1 -->
## SP 800-61 Rev. 3: current context

NIST published SP 800-61 Rev. 3, *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*, in April 2025. It supersedes Rev. 2 and replaces the circular four-phase model with the six CSF 2.0 functions, because incidents are now frequent, recovery can take weeks or months, and lessons learned should be shared as soon as they are identified.

| Rev. 2 phase (exam topics) | CSF 2.0 functions in Rev. 3 |
| --- | --- |
| Preparation | Govern, Identify (all categories), Protect |
| Detection and analysis | Detect, Identify (Improvement) |
| Containment, eradication and recovery | Respond, Recover, Identify (Improvement) |
| Post-incident activity | Identify (Improvement) |

Answer exam questions with the Rev. 2 elements and phase names; Certidrill questions name the revision when it matters.

<!-- section: key-points -->
## Key points

- Event: any observable occurrence. Adverse event: negative consequence. Incident: violation or imminent threat of violation of security policies, acceptable use policies or standard security practices.
- Policy (foundation: management commitment, scope, incident definition, roles and authority, severity ratings, performance measures, forms) → plan (roadmap) → procedures (SOPs).
- Plan elements: mission; strategies and goals; senior management approval; organizational approach; communication inside and outside; metrics; maturity roadmap; fit in the organization. Reviewed at least annually.
- Team models: central, distributed, coordinating. Staffing: employees, partially outsourced (MSSP monitoring), fully outsourced.
- Outside parties: one POC for media, one for law enforcement (one agency), report to CSIRT/ISAC (US-CERT for federal agencies), document every contact.
- Life cycle: preparation; detection and analysis; containment, eradication and recovery; post-incident activity. Containment loops back to detection; lessons learned feed preparation.
- Prioritize by functional impact, information impact and recoverability, not first-come, first-served.
- SP 800-61 Rev. 3 (April 2025) maps the phases to the CSF 2.0 functions; the exam uses Rev. 2.
