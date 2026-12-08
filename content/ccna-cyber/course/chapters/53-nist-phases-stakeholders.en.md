Exam items often give you one element (a jump kit, a precursor, a containment criterion, a lessons learned question) or one stakeholder (legal, HR, the system owner) and ask in which phase of the NIST SP 800-61 Rev. 2 life cycle it belongs. This chapter lists what SP 800-61 Rev. 2 places in each of the four phases, then maps the organization's stakeholders to them, including the incident response requirements that CMMC takes from NIST SP 800-171.

<!-- section: preparation | objectives: 5.4.1 -->
## Preparation

Preparation has two goals: be **ready to respond** and **prevent** incidents. The guide lists the tools and resources a team should have before anything happens:

| Category | Elements |
| --- | --- |
| Incident handler communications and facilities | Contact information (primary and backup, inside and outside the organization, including law enforcement); on-call and escalation information; incident reporting mechanisms (phone, email, online forms, secure messaging), at least one allowing anonymous reports; an issue tracking system; smartphones for off-hours support; encryption software; a war room; a secure storage facility for evidence |
| Incident analysis hardware and software | Digital forensic workstations and backup devices for disk images; laptops; spare workstations, servers and network equipment (or virtual equivalents); blank removable media; a portable printer; packet sniffers and protocol analyzers; digital forensic software; removable media with trusted versions of programs; evidence gathering accessories (hard-bound notebooks, cameras, chain of custody forms, evidence bags, tags and tape) |
| Incident analysis resources | Port lists; documentation of OSs, applications, protocols and security products; network diagrams and lists of critical assets; current baselines of expected network, system and application activity; cryptographic hashes of critical files |
| Incident mitigation software | Access to images of clean OS and application installations for restoration |

A **jump kit** is a portable case holding these items, ready at all times; the team doesn't borrow from it. Each handler should have two computing devices: one for packet sniffing and malware analysis (scrubbed and reinstalled after each incident) and one for reports and email. **Exercises** with simulated incidents (tabletop scenarios) also belong to preparation.

Preventing incidents, which the guide places in preparation although the response team is not usually responsible for it:

- **Risk assessments**: periodic, to prioritize risks and identify critical resources to monitor.
- **Host security**: hardened standard configurations, patching, least privilege, auditing enabled.
- **Network security**: the perimeter denies all activity not expressly permitted.
- **Malware prevention**: at host, application server (email, proxy) and client level.
- **User awareness and training**, including lessons learned from previous incidents.

> **Exam trap.** Creating the policy, the plan, contact lists, the jump kit, baselines and hashes of critical files, and running a tabletop exercise are all **preparation**, even when the stem describes them right after an incident: they are done before the next one.

<!-- section: detection-analysis | objectives: 5.4.2 -->
## Detection and analysis

**Attack vectors** (common methods, a basis for handling procedures): external/removable media; attrition (brute force, DDoS); web; email; impersonation (spoofing, man-in-the-middle, rogue access points, SQL injection); improper usage (an authorized user breaks the acceptable use policy); loss or theft of equipment; other.

**Signs of an incident** come in two kinds:

| Sign | Definition | Examples |
| --- | --- | --- |
| Precursor | A sign that an incident **may occur in the future** (relatively rare) | Web server logs showing a vulnerability scanner; an announced exploit for the organization's mail server version; a group threatening to attack the organization |
| Indicator | A sign that an incident **may have occurred or may be occurring now** (common) | NIDS alert for a buffer overflow against a database server; antivirus detects malware; a filename with unusual characters; an auditing configuration change logged; repeated failed logins from an unfamiliar remote system; many bounced emails with suspicious content; unusual deviation from typical traffic flows |

**Sources** of precursors and indicators: **alerts** (IDPS, SIEM, antivirus and antispam, file integrity checking, third-party monitoring services), **logs** (OS, service and application logs; network device logs; network flows), **publicly available information** (new vulnerabilities and exploits), and **people** (inside and outside the organization; validate every report).

**Analysis practices** the guide recommends: profile networks and systems; understand normal behaviors; create a log retention policy; perform event correlation; keep all host clocks synchronized (NTP); maintain a knowledge base; use internet search engines (from separate workstations); run packet sniffers to collect more data; filter the data; seek assistance from others.

The phase also includes **documentation** (record facts with timestamps from the moment an incident is suspected, ideally with two handlers, one recording), **prioritization** (functional impact, information impact, recoverability; chapter 52) and **notification** (CIO, head of information security, local information security officer, other internal teams, external teams if appropriate, system owner, HR, public affairs, legal, US-CERT for federal agencies, law enforcement if appropriate).

> **Exam trap.** A scan of your web server **today** is a precursor of an attack that has not happened yet; a successful login from the scanning address is an indicator. Correlation, validation of a false positive and prioritization are detection and analysis, not containment.

<!-- section: containment-eradication-recovery | objectives: 5.4.3 -->
## Containment, eradication and recovery

**Containment** happens early, before the incident overwhelms resources. Decisions (shut down, disconnect, disable a function) are easier with predetermined strategies per incident type. Criteria for choosing a strategy:

- Potential damage to and theft of resources
- Need for evidence preservation
- Service availability (connectivity, services to external parties)
- Time and resources needed to implement the strategy
- Effectiveness of the strategy (partial or full containment)
- Duration of the solution (emergency workaround for hours, temporary for weeks, permanent)

Redirecting an attacker to a **sandbox** to monitor them is a form of containment, decided with the legal department. **Delayed containment** is dangerous: an organization that knowingly lets a compromise continue may be liable if the system attacks others. Containment can itself cause damage: malware that pings a host may wipe the disk when the pings fail after disconnection.

**Evidence gathering and handling** belongs to this phase: chain of custody forms for every transfer, and a log with identifying information (location, serial and model numbers, hostname, MAC and IP addresses), the name, title and phone of everyone who handled the evidence, the time and date (with time zone) of each handling, and the storage locations (chapter 54).

**Identifying the attacking host** (validating its IP address, search engines, incident databases, monitoring attacker channels) is also listed here, with a warning: it can be time-consuming and futile, and handlers should stay focused on containment, eradication and recovery.

| Eradication | Recovery |
| --- | --- |
| Eliminate components of the incident: delete malware, disable breached user accounts | Restore systems to normal operation and confirm they function normally |
| Identify and mitigate all exploited vulnerabilities | Restore from clean backups, rebuild from scratch, replace compromised files, install patches, change passwords |
| Identify **all** affected hosts | Tighten perimeter security (firewall rulesets, router ACLs); increase logging and monitoring |

Large-scale recovery is phased: quick high-value changes in days or weeks first, longer-term infrastructure changes later.

> **Exam trap.** Disabling a breached account is **eradication**; changing passwords and restoring from backup is **recovery**; isolating the host is **containment**. Whether to preserve evidence is a containment **criterion**, so evidence is acquired before the host is wiped.

<!-- section: post-incident | objectives: 5.4.4 -->
## Post-incident activity (lessons learned)

A **lessons learned meeting** with all involved parties is held after every major incident (optional after lesser ones, which can be grouped), **within several days** of the end of the incident. Its questions:

- Exactly what happened, and at what times?
- How well did staff and management perform? Were documented procedures followed and adequate?
- What information was needed sooner?
- Were any steps taken that might have inhibited recovery?
- What would staff and management do differently next time?
- How could information sharing with other organizations be improved?
- What corrective actions can prevent similar incidents?
- What precursors or indicators should be watched for in the future?
- What additional tools or resources are needed?

Other elements of the phase:

| Element | Content |
| --- | --- |
| Follow-up report | A formal chronology of events with timestamps and a monetary estimate of damage (both important for legal action), kept per record retention policy |
| Using collected incident data | Number of incidents handled (a measure of workload, not quality); time per incident (labor, time to discovery, to impact assessment, to containment and recovery, to respond, to report); objective assessment (procedures followed, damage before detection, cause and vector identified, recurrence, initial versus final impact); subjective assessment (team members, resource owner) |
| Updating policies and procedures | Missing steps and inaccuracies found in the review are corrected |
| Evidence retention | Policy based on prosecution (keep until legal actions end), data retention rules, and cost |
| Audit of the program | Policies, plans and procedures; tools; team model; training; documentation; measures of success |

<!-- section: stakeholders | objectives: 5.5.1, 5.5.2, 5.5.3, 5.5.4 -->
## Stakeholders across the phases

SP 800-61 Rev. 2 lists the groups every response team depends on (section 2.4.4) but has no stakeholder-by-phase table: this one places each role where the guide's other sections show it acting. HR's disciplinary role and public affairs' statements are not tied to a phase by the guide; they sit in the containment column only because they usually follow detection.

| Stakeholder | Preparation | Detection and analysis | Containment, eradication and recovery | Post-incident activity |
| --- | --- | --- | --- | --- |
| Management (CIO, head of information security) | Establishes policy, budget and staffing; approves the plan | Notified of incidents | Coordinates response among stakeholders, minimizes damage | Receives reports; incident data can justify funding |
| Incident response team (manager, technical lead, incident lead, handlers) | Builds tools, procedures, training | Validates, documents, prioritizes, notifies | Preserves evidence, contains, eradicates, recovers | Leads lessons learned, writes the follow-up report |
| Information assurance (security staff) | Prevention controls | | Alters network security controls such as firewall rulesets | |
| IT support (system and network administrators) | Hardened configurations, patching | Report signs of incidents | Advise whether to disconnect an attacked system; rebuild and restore | |
| Legal department | Reviews plans, policies and procedures for compliance and privacy; agrees on information sharing | Notified when there are legal ramifications | Advises on evidence collection, prosecution, sandboxing an attacker | Evidence retention for prosecution |
| Public affairs and media relations | Media procedures, designated POC | Notified when publicity is likely | Informs the media and the public | |
| Human resources | | Notified when an employee is involved | Assists with disciplinary proceedings | |
| Business continuity planning | Keeps incident response and continuity processes in sync; helps plan responses to DoS | | | Uses incident impacts to fine-tune business impact and risk assessments |
| Physical security and facilities management | | | Access to facilities (for example, to seize a workstation in a locked office) | |
| System owner | | Notified of incidents on the system | | Gives the subjective assessment of how the incident was handled |
| Users | Awareness training, including lessons from past incidents | Report suspected incidents | | |

> **Exam tip.** Match the stakeholder to the verb: legal **reviews and advises**, public affairs **speaks**, HR **disciplines**, management **funds and decides**, IT support and information assurance **change the systems**, the system owner is **notified and consulted**. A blank cell doesn't mean a group never acts in that phase: these are the roles the guide describes.

<!-- section: cmmc | objectives: 5.5.1, 5.5.2, 5.5.3, 5.5.4 -->
## CMMC and the incident response requirements

The exam topic pairs SP 800-61 with **CMMC**, the US Department of Defense's Cybersecurity Maturity Model Certification for defense contractors. CMMC levels and assessments are not taught here: this section uses the NIST incident response requirements that federal contractors apply to controlled unclassified information (CUI) in their systems, NIST SP 800-171 Rev. 2, section 3.6:

| SP 800-171 Rev. 2 requirement | Phases it covers |
| --- | --- |
| 3.6.1 Establish an operational incident-handling capability that includes preparation, detection, analysis, containment, recovery and user response activities | Preparation, detection and analysis, containment and recovery (the text does not name eradication or post-incident activity) |
| 3.6.2 Track, document and report incidents to designated officials and authorities both internal and external to the organization | Detection and analysis (documentation, notification); post-incident reporting |
| 3.6.3 Test the organizational incident response capability (checklists, walk-through or tabletop exercises, simulations, comprehensive exercises) | Preparation, and lessons learned from the tests |

SP 800-171 also names the stakeholders an effective capability coordinates: mission and business owners, system owners, authorizing officials, human resources, physical and personnel security, legal departments, operations personnel, procurement offices and the risk executive. Its "user response activities" are role-based training: regular users need to know how to recognize an incident and whom to call; system administrators learn to handle or remediate incidents; incident responders get training in forensics, reporting, system recovery and restoration.

<!-- section: key-points -->
## Key points

- Preparation: communications and facilities, analysis hardware and software, analysis resources (port lists, diagrams, baselines, hashes), clean images, jump kit, exercises, and prevention (risk assessments, host and network security, malware prevention, awareness).
- Detection and analysis: attack vectors; precursor (may occur) versus indicator (has occurred or is occurring); sources (alerts, logs, public information, people); correlation, clock sync, knowledge base; documentation, prioritization, notification.
- Containment criteria: damage, evidence preservation, service availability, time and resources, effectiveness, duration. Eradication removes the cause; recovery restores and hardens.
- Post-incident: lessons learned meeting within several days, follow-up report, incident metrics, evidence retention, program audit.
- Stakeholders: management, information assurance, IT support, legal, public affairs, HR, business continuity, physical security, system owners, users; match each to what it does in the phase.
- SP 800-171 Rev. 2 incident response requirements (used here for the CMMC topic): 3.6.1 (operational handling capability), 3.6.2 (track, document, report), 3.6.3 (test the capability).
