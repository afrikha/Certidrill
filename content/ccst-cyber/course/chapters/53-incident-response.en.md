When an incident touches regulated data, the law or a contract decides who must be told and how fast. The exam asks you to match a type of data to its compliance framework, to know the classic notification deadlines, to tell a policy from a plan and a procedure, and to put the phases of the NIST SP 800-61 incident response life cycle in order.

<!-- section: compliance-frameworks | objectives: 5.3.1 -->
## Compliance frameworks

| Framework | Protects | Applies to | Set by |
| --- | --- | --- | --- |
| **GDPR** (General Data Protection Regulation) | **Personal data** of people in the European Union | Organizations that process that data, including some based outside the EU | EU law |
| **HIPAA** (Health Insurance Portability and Accountability Act) | **Protected health information (PHI)** | US covered entities (health plans, healthcare providers, clearinghouses) and their business associates | US federal law |
| **PCI DSS** (Payment Card Industry Data Security Standard) | **Cardholder data** and sensitive authentication data | Every entity that stores, processes or transmits card data: merchants, processors, acquirers, issuers, service providers | PCI Security Standards Council (industry), enforced by the payment brands and acquirers |
| **FERPA** (Family Educational Rights and Privacy Act) | **Education records** of students | Schools and universities that receive US Department of Education funds | US federal law |
| **FISMA** (Federal Information Security Modernization Act of 2014) | Information systems of the **US federal government** | Federal agencies and the systems operated on their behalf | US federal law; NIST writes the standards |

- Under FERPA, the parents' rights pass to the student at 18 or on entering postsecondary education (the "eligible student").
- PCI DSS is a set of technical and operational requirements, not a statute: whether an entity must comply, and validate its compliance, is decided by the payment brand or the acquirer that runs the compliance program.
- One incident can fall under several frameworks: a stolen laptop at a university hospital can hold PHI, student records and card numbers.

> **Exam trap.** Match the **data**, not the industry. A hospital's online shop that leaks card numbers is a PCI DSS incident; the same hospital leaking patient files is a HIPAA incident. PCI DSS is the only one of the five that is not a law.

<!-- section: reporting-notification | objectives: 5.3.2 -->
## Reporting and notification requirements

Compliance frameworks change incident handling mainly through **who must be notified, and by when**. The clock usually starts when the organization becomes aware of the breach, not when the investigation ends.

| Framework | Who is notified | Deadline |
| --- | --- | --- |
| GDPR, Article 33 | The **supervisory authority** (data protection authority) | Without undue delay and, where feasible, **within 72 hours** of becoming aware; a later notification must give the reasons for the delay. Not needed if the breach is unlikely to result in a risk to people |
| GDPR, Article 34 | The **data subjects** | Without undue delay, when the breach is likely to result in a **high risk** to them (not needed if, for example, the data was encrypted) |
| GDPR, processor | The **controller** | Without undue delay after becoming aware |
| HIPAA | Each affected **individual** | Without unreasonable delay, **no later than 60 calendar days** after discovery |
| HIPAA | Prominent **media** outlets | Same deadline, when **more than 500 residents** of a state or jurisdiction are affected |
| HIPAA | The **Secretary of HHS** | 500 or more people: at the same time as the individuals. Fewer than 500: kept in a log and reported within 60 days after the end of the calendar year |
| FISMA | **CISA** (the 2012 guide names US-CERT) | **Within one hour** of identification by the agency's top-level CSIRT, SOC or IT department |
| PCI DSS | The payment brands and acquirer | As their compliance programs require |
| FERPA | No breach-notification provision in the regulation | The school follows its incident plan and any other law that applies |

What this means for a support technician:

- **Report internally, at once**, through the channel the incident response policy names. Outside notifications (authorities, customers, media) are made by designated people with the legal department, never by the technician on their own.
- **Record times and facts**: when the incident was found, what was seen, what was done. Notification deadlines and later legal action depend on them.
- Inside the organization, NIST SP 800-61 lists the parties typically notified: the CIO, the head of information security, the system owner, human resources (cases involving employees), public affairs (publicity), the legal department, and law enforcement if appropriate.

> **Exam tip.** Remember three numbers: GDPR **72 hours** (to the authority), HIPAA **60 days** (to individuals), FISMA **one hour** (to CISA). If a stem gives a different deadline, use the stem's.

<!-- section: policy-plan-procedures | objectives: 5.4.1 -->
## Policy, plan and procedure elements

NIST SP 800-61 Rev. 2 (section 2.3) separates three documents, from the most general to the most detailed:

| Document | Answers | Typical elements |
| --- | --- | --- |
| **Policy** | Why, and who has authority | Statement of management commitment; purpose and objectives; scope; definition of computer security incidents and related terms; organizational structure, roles, responsibilities and levels of authority (including the team's authority to confiscate or disconnect equipment, and reporting requirements); prioritization or severity ratings; performance measures; reporting and contact forms |
| **Plan** | How the capability is organized and improved | Mission; strategies and goals; senior management approval; organizational approach to incident response; how the team communicates with the rest of the organization and with other organizations; metrics; roadmap for maturing the capability; how the program fits into the organization. Reviewed at least annually |
| **Procedures** | Exactly what to do | Standard operating procedures (SOPs): specific technical processes, techniques, checklists and forms, tested and taught to the team |

The policy and procedures also settle **sharing information with outside parties** before an incident happens, with public affairs, the legal department and management:

- **Media**: one designated point of contact and a backup, briefed before any interview.
- **Law enforcement**: a designated contact; usually contact a single agency to avoid jurisdictional conflicts.
- **Incident reporting organizations**: federal agencies must report to the national incident response team; other organizations can report to their CSIRT or an ISAC (Information Sharing and Analysis Center).
- **Others**: the ISP, software vendors, other incident response teams, affected external parties. Every contact is documented.

> **Exam trap.** A checklist of steps to isolate an infected laptop is a **procedure**. The document that says who may disconnect a server and how incidents are rated is the **policy**. Senior management approval and a roadmap belong to the **plan**.

<!-- section: nist-lifecycle | objectives: 5.4.2 -->
## The NIST incident response life cycle

An **event** is any observable occurrence in a system or network (a user logging on, a firewall blocking a connection). A **computer security incident** is a violation, or imminent threat of violation, of security policies, acceptable use policies or standard security practices. Not every event is an incident.

The life cycle in SP 800-61 Rev. 2 has **four phases**:

| Order | Phase (section) | Goal |
| --- | --- | --- |
| 1 | **Preparation** (3.1) | Build the team, tools and contacts; reduce incidents with controls based on risk assessments |
| 2 | **Detection and Analysis** (3.2) | Decide whether an incident is happening, its scope and its priority; document it and notify |
| 3 | **Containment, Eradication, and Recovery** (3.3) | Stop the damage, remove the cause, restore normal operation |
| 4 | **Post-Incident Activity** (3.4) | Lessons learned, follow-up report, evidence retention |

The cycle loops: containment work often returns to detection and analysis (to find more infected hosts), and post-incident lessons feed preparation.

NIST replaced Rev. 2 in April 2025 with **SP 800-61 Rev. 3**, which maps incident response to the six NIST Cybersecurity Framework (CSF) 2.0 functions: Govern, Identify, Protect, Detect, Respond and Recover. The exam topics cite the Rev. 2 sections, so answer with the four phases.

> **Exam trap.** Containment, eradication and recovery form **one** phase, and it comes **after** detection and analysis. "Lessons learned" is not a separate fifth phase: it is part of post-incident activity.

<!-- section: lifecycle-phases | objectives: 5.4.2 -->
## What happens in each phase

**Preparation**: contact lists with backups, on-call and escalation information, a way for users to report incidents (one at least anonymous), an issue tracking system, a war room, secure evidence storage, a **jump kit** (a ready-to-go case with a laptop, analysis software, blank media and cables), clean OS images, baselines and hashes of critical files, exercises.

**Detection and analysis**:

- **Precursor**: a sign that an incident **may occur** (a web log showing a vulnerability scanner, an announced exploit for your mail server, a threat from a group). **Indicator**: a sign that an incident **may have occurred or is occurring** (antivirus alert on an infected host, many failed logons from an unknown system, an unusual traffic flow).
- Sources: IDPS, SIEM, antivirus, file integrity checking, logs, network flows, public vulnerability information, people.
- Validate alerts (false positives are common), correlate events, keep clocks synchronized with NTP, document every step with timestamps.
- **Prioritize** by functional impact, information impact and recoverability, not first come, first served.

**Containment, eradication and recovery**:

- **Containment** first, using a strategy chosen in advance: shut down a system, disconnect it, disable functions. Criteria include potential damage, need to preserve evidence, service availability, time and resources, effectiveness and duration.
- **Evidence**: preserve it, keep a log of who handled it and when, and use **chain of custody** forms whenever it changes hands.
- **Eradication**: delete malware, disable breached accounts, fix the exploited vulnerabilities on every affected host.
- **Recovery**: restore from clean backups or rebuild, patch, change passwords, tighten firewall rules, increase monitoring.

**Post-incident activity**: a lessons learned meeting within several days of the end of a major incident, a follow-up report with a timestamped chronology and a damage estimate, updated procedures, incident metrics, and an evidence retention policy.

| Action | Phase |
| --- | --- |
| Assembling a jump kit and an on-call list | Preparation |
| Confirming that an IPS alert is not a false positive | Detection and Analysis |
| Rating an incident by its functional and information impact | Detection and Analysis |
| Moving an infected PC to an isolated VLAN | Containment, Eradication, and Recovery |
| Reimaging the PC and restoring data from a clean backup | Containment, Eradication, and Recovery |
| Meeting to decide what to change next time | Post-Incident Activity |

> **Exam tip.** "What should the technician do first?" after confirming an infection: **contain** (isolate the host), before removing malware or restoring. Tracing the attacker is not the priority: NIST says to stay focused on containment, eradication and recovery.

<!-- section: key-points -->
## Key points

- GDPR: personal data in the EU. HIPAA: PHI. PCI DSS: card data, industry standard. FERPA: education records. FISMA: federal systems.
- GDPR 72 hours to the authority; HIPAA 60 days to individuals, media above 500 residents; FISMA one hour to CISA.
- The technician reports internally and documents; designated people notify outsiders.
- Policy (authority, definitions, severity), plan (mission, roadmap, approval), procedures (SOPs, checklists).
- Four NIST phases: preparation; detection and analysis; containment, eradication and recovery; post-incident activity.
- Precursor: may happen. Indicator: has happened or is happening. Contain before you eradicate.
- SP 800-61 Rev. 3 (2025) uses the CSF 2.0 functions; the exam uses the Rev. 2 phases.
