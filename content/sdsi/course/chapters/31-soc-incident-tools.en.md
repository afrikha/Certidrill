Topic 3.1 asks you to describe how the security operations center (SOC) uses its tools when an incident happens. The question is not what a SIEM is (SCOR covers that) but: at this moment of the incident, which tool holds the data or can take the action, and what happens if that tool is wrong, blind or slow? The chapter follows an incident from the first signal to the recovery, then compares SIEM, SOAR and XDR on stated requirements. Chapter 43 covers the telemetry and the automation that these tools need beforehand.

<!-- section: incident-work | objectives: 3.1.1, 3.1.2 -->
## The work to do, before the tools

NIST SP 800-61 Rev. 3 places incident response inside the six functions of the Cybersecurity Framework 2.0. Three of them describe the incident itself: **Detect**, **Respond** and **Recover**. Govern, Identify and Protect prepare it, and the lessons learned feed all the others.

| Work | Question to answer | Tool that helps most |
| --- | --- | --- |
| Detect and correlate | Do these events belong together? | SIEM, XDR |
| Triage and declare | Is it real? Does it meet our incident criteria? | Threat intelligence, asset inventory, case management |
| Prioritize | Which incident first? | XDR or SIEM scoring, corrected by business context |
| Investigate | What happened, where, since when, and why? | SIEM history, EDR, flow records, forensics |
| Contain | How do we stop the expansion? | EDR isolation, network quarantine, identity provider, SOAR |
| Eradicate | How do we remove the attacker's access? | EDR, identity provider, patching |
| Recover | Can we trust what we restore? | Clean backups, rebuild, monitoring |

Cisco's topic has two halves, **incident handling** tools and **incident response** tools, without a definition. This course puts in the first group the tools that detect, triage, enrich, record and coordinate, and in the second those that contain, eradicate and recover. It only organizes the chapter: NIST draws no such line, and one product often does both.

<!-- section: handling-tools | objectives: 3.1.1 -->
## Handling tools: understand and coordinate

| Tool | Requirement it meets | What it doesn't do | How it fails |
| --- | --- | --- | --- |
| **SIEM** | Collect logs from any source, correlate them, search the past | See what was never logged; act on its own | A source stops sending and nobody notices; untuned rules flood the team |
| **XDR** | Join detections from endpoint, network, email, identity and cloud into one ranked incident | Replace the sensors; keep every log of every application | Blind where no integrated sensor exists |
| **Threat intelligence** | Say whether an address, domain or file is already known, and to whom it relates | Prove that an unknown item is harmless | Old indicators cause false alerts: respect their end of validity (`valid_until` in STIX) |
| **Case management** | One record: summary, indicators, owner, state and time frame of each action, next steps | Detect or act | Work done in chat, outside the case |

Cisco XDR shows the principle. It groups correlated events that share **common indicators**, such as a device, an address, a user name or a file hash. It then ranks the incident with a priority score that combines the detection risk and the value of the assets involved. Asset values come from your inventory: if it is out of date, a payment server looks like a test machine.

**First come, first served is wrong.** SP 800-61 Rev. 3 says so directly: resources are limited, so triage and escalation follow risk factors such as asset criticality, functional impact, data impact, the stage of the activity and recoverability. In the same text, **escalation** generally means more resources or other time frames, and **elevation** usually means involving a higher level of management.

> **Exam trap.** The highest alert severity isn't always the first incident to treat. A "medium" alert on the server that holds patient records can come before a "high" alert on a lab computer that is already isolated.

<!-- section: response-tools | objectives: 3.1.2 -->
## Response tools: contain, eradicate, recover

Each containment tool acts at one point. Choose it by asking what the attacker is using now.

| Attacker uses | Tool and action | What it leaves open |
| --- | --- | --- |
| A laptop with an agent, anywhere | EDR isolation | The stolen password still works elsewhere |
| A device without an agent, on site | Quarantine by network access control, wired or wireless; or shutdown of the switch port, wired only | A device that connects elsewhere; a closed port is reopened by hand |
| A valid account | Identity provider: disable the account, **then** revoke its sessions | Malware on the host; the session that an application created itself |
| A server that must stay online | Firewall or microsegmentation: allow only vital flows | An attack through those vital flows |
| A command domain or address | DNS security, secure web gateway or firewall block | The attacker changes domain |
| A message in many mailboxes | Email security: remove it everywhere | Users who already clicked |
| A flood that fills the link | The provider or a DDoS service, authorized in advance | Slow attacks on the application |

An incident often needs two of them: isolating the host without revoking the session leaves the attacker a second door. The order counts too. If the sessions are revoked while the stolen password still works, the attacker signs in again. A new password alone isn't enough either: an application can keep its own session, which must be ended in the application.

**Forensic tools** need time and care. NIST SP 800-86 advises collecting volatile data, such as memory and network connections, before the computer is powered off. It also warns that even disconnecting a machine from the network can lose information. So prefer isolation to a power-off, and write in advance when evidence comes before speed. Letting an attacker act in a sandbox to collect more evidence delays the containment; NIST asks to discuss it first with the legal department.

**Recovery tools** are part of the response. Backups are checked for signs of compromise **before** they are used, and restored systems are checked again, with the root cause corrected, before they return to production.

> **Exam trap.** Powering off is not the neutral choice. It stops the spread from that machine, but the content of its memory is lost. If the stem asks to preserve evidence, isolate and collect first.

<!-- section: siem-soar-xdr | objectives: 3.1.1, 3.1.2 -->
## SIEM, SOAR or XDR: read the requirement

The three overlap in products, so the exam's answer comes from the requirement:

| Requirement in the stem | Answer | Why the neighbors fail |
| --- | --- | --- |
| Search months of logs, including those of an in-house application | SIEM | XDR correlates the products it integrates; SOAR isn't a log store |
| Write a detection of your own on any data source | SIEM | Same reasons |
| A small team wants related detections joined and ranked, with response in the same place | XDR | A SIEM needs people to write and tune rules; SOAR needs an alert to start |
| Run the same steps in tools of different vendors, with approval and a record | SOAR | A SIEM detects; one tool acts only in its own area |
| Reduce the time between a confirmed alert and the action | SOAR, or the automation of the XDR | More detections don't shorten the action |

They also work as a chain. The SIEM or XDR decides that something is wrong; SOAR enriches the alert, asks for approval, calls the tools and records the result.

> **Exam trap.** SOAR doesn't improve poor detection. A playbook connected to a noisy rule isolates healthy computers faster. If the stem complains about false positives, tune first and automate next.

<!-- section: automate-or-ask | objectives: 3.1.2 -->
## Automate, or ask a person?

SP 800-61 Rev. 3 suggests automatic containment for some actions, and it also asks that handlers can always act manually, instead of or in addition to automation. Three questions decide:

| Question | Automate | Ask for approval |
| --- | --- | --- |
| How sure is the detection? | Confirmed malware, several sources agree | One weak signal |
| What does a mistake cost? | One user works again after a few minutes | A production line or a clinic stops |
| Can it be undone quickly? | Isolation, temporary block | Deletion, rebuild |

Gathering context, opening a ticket and notifying change nothing in production, so they are the first to automate.

Two safeguards protect against a wrong decision. A **maximum number of automatic isolations** in a period stops a false detection from cutting off the whole company; beyond it, a person decides. And a branch that depends on the type of asset is only as good as the inventory: an old or incomplete entry goes to the branch with approval.

Design the approval as carefully as the action. Who answers at 3 a.m.? What happens without an answer? In Splunk SOAR, a request can pass from primary to secondary and then to executive approvers, and an action that nobody approves **expires and doesn't run**. That is a protective choice for the service and a dangerous one for the containment. A deputy, or a softer action that needs no approval, fills the gap.

```text
02:14  EDR detects encryption behavior on workstation WS-118
02:16  XDR joins it with a new logon from WS-118 to file server FS-02
02:17  SOAR adds owner, asset value and reputation, opens a case
02:18  SOAR isolates WS-118 automatically
02:19  SOAR asks approval to restrict FS-02 to backup traffic only
02:34  No answer in 15 minutes: request goes to the deputy
02:41  Deputy approves
02:42  Firewall policy restricts FS-02
```

Read the figures. The workstation is contained 4 minutes after the detection, the server after 28 minutes, and 22 of those 28 minutes are the wait for an approval. Another detection tool would not shorten them. The next design step is a softer action that needs no approval, such as blocking the isolated user's logons to file servers.

<!-- section: tool-failures | objectives: 3.1.1, 3.1.2 -->
## Design the tools for the day they are attacked

- **A silent source.** No event may mean no attack, or no log. Alert when an important source stops.
- **Local logs only.** An intruder with administrator rights can erase them. Send copies to a separate system, with other administrators.
- **Powerful connections.** SOAR can act on many tools, so its accounts are a target. Give each connection only the actions that the playbooks use, and protect the console with strong authentication.
- **Shared dependency.** If the SOC signs in through the directory that the attacker controls, or talks by a mailbox that the attacker reads, the response is visible or impossible. Prepare another channel and emergency accounts.
- **Time.** Without synchronized clocks, the timeline is wrong.
- **Scope.** NIST warns that a superficial search on the other possible targets underestimates the incident, which then continues unseen.

<!-- section: worked-example | objectives: 3.1.1, 3.1.2 -->
## Worked example: a retail chain

A chain of 80 shops has six analysts, who work in office hours. It already has an EDR on workstations and servers.

```text
R1  Twelve months of searchable logs, including those of the chain's own
    ordering application
R2  A workstation with confirmed ransomware is isolated within 5 minutes,
    at any hour, without an analyst
R3  Servers that run the tills are never cut off without the approval of
    store operations
R4  Alerts, actions and approvals of an incident are in one record

Fact: the XDR offer studied has no integration for the ordering application
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. SIEM that sends alerts by email | Met | **Fails**: nobody reads at night | Met | **Fails** |
| B. XDR with automatic response on every host | **Fails**: the application's logs are missing | Met | **Fails** | Met |
| C. SIEM and SOAR; one playbook isolates any host | Met | Met | **Fails** | Met |
| D. SIEM and SOAR; workstations isolated automatically, till servers after approval with a deputy | Met | Met | Met | Met |

**D** is the answer. C has the same tools: only the branch on the type of asset separates them. It needs a correct inventory: a till server recorded as a workstation would be cut off.

**What remains open.** Ransomware can encrypt files before the detection: only tested backups answer that. If both approvers are silent, the till server stays connected; store operations accepts this risk in writing.

**Change one requirement.** Without R1, and with approval on till servers, an XDR with automation would be enough.

<!-- section: key-points -->
## Key points

- Start from the work: correlate, triage, prioritize, investigate, contain, eradicate, recover. Then choose the tool that holds the data or can act.
- SIEM: any log, long history, your own detections. XDR: integrated sensors, ranked incidents. SOAR: the same steps across tools, with approval and a record.
- Priority follows risk and asset value, not the order of arrival or the severity alone.
- Contain what the attacker uses now: host, account, network path, domain. Often two at once. Block the account before you revoke its sessions.
- Collect volatile data before power-off; check backups before a restore.
- Automate sure, cheap and reversible actions. Ask for approval where a mistake stops the business, and plan the case where nobody answers.
- The SOC's own accounts, logs and communication channels must survive the incident.
