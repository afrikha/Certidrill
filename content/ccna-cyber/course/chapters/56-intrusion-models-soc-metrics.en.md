An alert is one event; an intrusion is a sequence of events by an adversary with a goal. Two models give analysts a shared vocabulary for placing each event: the **Cyber Kill Chain** (Lockheed Martin, 2011) says **where in the intrusion** an event sits, and the **Diamond Model of Intrusion Analysis** (Caltagirone, Pendergast and Betz, 2013) says **who did what, with which means, against whom**. The exam asks you to classify events into the categories of both models. The chapter ends with the SOC time metrics (time to detect, respond, contain and control) and how they relate to the **scope** of an incident.

<!-- section: cyber-kill-chain | objectives: 5.10.1 -->
## The Cyber Kill Chain: seven phases

The Kill Chain describes an intrusion as seven phases that the adversary must complete in order. Its defensive idea: the attacker must succeed at every phase, the defender only needs to break one, and the earlier the better.

| Phase | What the adversary does | What a defender can observe |
| --- | --- | --- |
| 1. Reconnaissance | Researches and selects targets: harvests email addresses and staff names, studies the website, scans internet-facing services | Web server logs of crawling, scans in firewall logs; much of it (public sources) is invisible |
| 2. Weaponization | Couples an exploit with a backdoor into a deliverable payload, for example a malicious document or a trojanized installer | Not observable when it happens: it takes place on the adversary's side; analysis of a captured payload reveals the builder's artifacts, which defenders turn into detections |
| 3. Delivery | Transmits the weapon to the target: email attachment or link, compromised website, USB drive, supply chain | Email gateway, web proxy and DNS logs; attachment sandbox verdicts |
| 4. Exploitation | Triggers the payload: a vulnerability is exploited, or the user runs the file | EDR and HIDS alerts, application crashes, an Office process spawning a shell |
| 5. Installation | Installs a backdoor or remote access tool to keep access (persistence) | New service, Run registry key, scheduled task, web shell, file in a startup folder |
| 6. Command and Control (C2) | The implant connects out to the adversary's server, giving "hands on keyboard" control | Periodic beacons, long sessions, DNS queries to newly registered domains, connections to known C2 addresses |
| 7. Actions on Objectives | Pursues the goal: collects and exfiltrates data, destroys or encrypts it, or uses the host to move laterally to further targets | Large outbound transfers, mass file changes, new logons from the compromised host to other systems |

The original paper pairs the phases with six **courses of action** in a matrix: **detect, deny, disrupt, degrade, deceive, destroy**. In the paper's example matrix, delivery is detected by a vigilant user, denied by a proxy filter, disrupted by in-line antivirus and degraded by queuing; C2 is detected by a network IDS, denied by a firewall ACL and deceived by a DNS redirect. Learn the six actions and the idea of a control per phase, not the cells of one example.

> **Exam trap.** **Weaponization** happens before any contact with the target, so no log of the victim records it. An email with a malicious attachment arriving in a mailbox is **delivery**; the user opening it and the macro running is **exploitation**; the dropped file that survives a reboot is **installation**.

<!-- section: kill-chain-classification | objectives: 5.10.1 -->
## Classifying events into Kill Chain phases

Classify by **what the event proves the adversary achieved**, not by the tool that saw it.

| Event | Phase |
| --- | --- |
| An external address probes every TCP port of the DMZ web servers | Reconnaissance |
| A threat report says the group builds PDF files that exploit a reader vulnerability | Weaponization |
| The proxy logs a user downloading `invoice.iso` from a link in an email | Delivery |
| EDR: `WINWORD.EXE` spawned `powershell.exe -enc ...` | Exploitation |
| A new service `UpdateSvc` points to `C:\Users\Public\svc.exe` | Installation |
| The host resolves a random-looking domain and connects to it every 300 seconds | Command and control |
| 12 GB compressed archive uploaded to an external storage service | Actions on objectives |
| Ransomware encrypts the file share | Actions on objectives |

```text
IDS alert (generic format), sensor DMZ-1
2026-11-24 09:42:13  rule: TCP port scan  src 198.51.100.23  dst 192.0.2.10
                     ports probed: 1,024 in 20 s  priority: medium  action: logged
```

A scan alert is reconnaissance whatever its priority: it proves the adversary was looking, not that anything was delivered. A sequence of alerts on one host can then be read as a walk along the chain, which is how an analyst judges how far an intrusion got.

> **Exam tip.** Lateral movement and privilege escalation from an already compromised host fall under **actions on objectives** in the original model: the adversary is using its foothold. MITRE ATT&CK splits these into finer tactics (Lateral Movement, Privilege Escalation, Exfiltration); the Kill Chain stays at seven phases.

<!-- section: diamond-model | objectives: 5.10.1 -->
## The Diamond Model of Intrusion Analysis

The Diamond Model's atomic element is the **event**: for every intrusion event, an **adversary** uses a **capability** over an **infrastructure** against a **victim** to produce a result. The four core features are the vertices of a diamond, and each edge is a relationship that analysts can follow.

| Core feature | Definition | Examples |
| --- | --- | --- |
| Adversary | The actor responsible: an operator (who conducts the intrusion) and possibly a customer (who benefits) | A named threat group, an insider, a persona behind an email account |
| Capability | The tools and techniques used | A malware family, an exploit for a CVE, a phishing kit, a password-spraying technique |
| Infrastructure | The physical and logical communication structures used to deliver the capability and control it | C2 IP addresses and domains, sending email addresses and mail servers, compromised websites, USB drives |
| Victim | The target: the victim persona (organization, people) and the victim assets (hosts, networks, email addresses, accounts) | The finance department of Example Corp; host 10.20.5.14; `payroll@example.com` |

The paper distinguishes **Type 1** infrastructure, fully controlled or owned by the adversary, from **Type 2** infrastructure, controlled by a witting or unwitting intermediary (zombie hosts, hop-through points, compromised email accounts): what the victim usually sees, and what hides the adversary's origin.

Each event also carries **meta-features**: timestamp, **phase** (where it sits in a chain such as the Kill Chain), result (success, failure, unknown), direction (for example infrastructure-to-victim), methodology (the class of activity, such as spear phishing) and resources (software, knowledge, funds, access the event needs). Two extended axes link the vertices: the **socio-political** axis (adversary to victim: why this victim, what the adversary wants) and the **technology** axis (capability to infrastructure: how the tool communicates).

```text
Event: spear-phishing email, 2026-11-24 08:57 UTC
Sender address and relay       compta-audit@example.net via 203.0.113.45
Attachment                     Q4-audit.xlsm, macro dropper of a known loader family
Recipient                      j.morel@example.com, accounts payable team
Threat report attribution      financially motivated group tracked as FIN-EX
Result                         delivered, not opened
```

Diamond classification: the sender address and relay 203.0.113.45 are **infrastructure**, the macro dropper is the **capability**, the recipient and her team are the **victim**, the group named by the threat report is the **adversary**. Kill Chain phase meta-feature: **delivery**; result: failure for the adversary so far.

> **Exam trap.** An IP address or a domain is **infrastructure**, even when it hosts the malware; the malware itself is **capability**. A host compromised in one event and then used to attack another is the **victim** of the first event and **infrastructure** (Type 2) of the second.

<!-- section: diamond-pivoting | objectives: 5.10.1 -->
## Pivoting, activity threads and using both models together

The Diamond Model is built for **pivoting**: start from one known feature and discover the others along the edges.

| Start from | Pivot to | How |
| --- | --- | --- |
| Infrastructure (a C2 domain) | Other infrastructure, then other victims | Passive DNS, certificate and registration data; which internal hosts contacted the domain |
| Capability (a malware hash) | Infrastructure | Sandbox report: domains and addresses the sample contacts |
| Victim (a compromised host) | Capabilities and infrastructure | Host forensics: files, processes, connections on that host |
| Adversary (a tracked group) | Capabilities and infrastructure | Threat intelligence reports on the group's known tools and servers |

Events are linked into an **activity thread**, ordered by the phase meta-feature: one diamond per Kill Chain phase of the same intrusion. Threads that share features (same infrastructure, same capability) are grouped into **activity groups**, which is how analysts attribute separate intrusions to one adversary.

| Question in the stem | Model and category |
| --- | --- |
| How far did the intrusion get? | Kill Chain phase |
| What was the C2 domain? | Diamond: infrastructure |
| Which malware family was used? | Diamond: capability |
| Which department was targeted? | Diamond: victim |
| Why this victim? | Diamond: socio-political axis between adversary and victim |

<!-- section: soc-time-metrics | objectives: 5.11.1 -->
## SOC time metrics

SOC time metrics measure how fast the team moves through the incident life cycle. Their start and stop points must be defined by the organization and applied the same way to every incident; NIST SP 800-61 Rev. 2 suggests measuring the elapsed time from the beginning of the incident to its discovery, to the initial impact assessment and to each stage of handling such as containment and recovery.

| Point | Moment |
| --- | --- |
| T0 | First malicious activity (often only known after investigation) |
| T1 | Detection: an alert or report that the SOC recognizes as a possible incident |
| T2 | Response starts: an analyst triages and the incident is declared and assigned |
| T3 | Containment achieved: the adversary can no longer spread or reach new data |
| T4 | Under control: eradication and recovery done, the adversary has no remaining access |

| Metric | Measured as | Phase of SP 800-61 Rev. 2 | Improved by |
| --- | --- | --- | --- |
| Time to detect | T1 − T0 (dwell time before detection) | Detection and analysis | Visibility, tuned detections, threat hunting, profiling baselines |
| Time to respond | T2 − T1 | Detection and analysis | Alert triage, staffing, prioritization, SOAR playbooks |
| Time to contain | T3 − T1 | Containment, eradication and recovery | Prepared containment strategies, network segmentation, EDR isolation |
| Time to control | T4 − T1 | Containment, eradication and recovery | Complete scoping, eradication procedures, tested backups |

Averaged over incidents, these become MTTD, MTTR and so on; "MTTR" is ambiguous (respond, recover or remediate), so always check the definition.

```text
Incident IR-2026-114 timeline
2026-11-02 14:10  phishing macro runs on WS-0412            (T0, found later in EDR telemetry)
2026-11-05 09:30  proxy alert: beacon to 203.0.113.77      (T1)
2026-11-05 10:15  analyst triages, incident declared        (T2)
2026-11-05 13:00  WS-0412 and WS-0598 isolated by EDR       (T3)
2026-11-07 18:00  accounts reset, hosts reimaged, monitored (T4)
```

Time to detect: 2 days 19 h 20 min. Time to respond: 45 min. Time to contain: 3 h 30 min after detection. Time to control: 2 days 8 h 30 min after detection.

<!-- section: metrics-scope-analysis | objectives: 5.11.1 -->
## How the metrics relate to scope analysis

**Scope analysis** determines how far the incident reaches. SP 800-61 Rev. 2 describes the initial analysis as determining which networks, systems or applications are affected, who or what originated the incident, and how it is occurring. The scope then grows or shrinks as the investigation goes on.

The time metrics and the scope drive each other:

- **Time to detect sets the starting scope.** Every hour of dwell time lets the adversary move along the Kill Chain: more hosts infected, more accounts stolen, more data taken. A detection at delivery has a scope of one mailbox; a detection after weeks of C2 may cover the whole domain.
- **Time to respond and time to contain decide how much more it grows.** Until containment, the scope keeps expanding; a slow response turns one infected workstation into several.
- **Scope accuracy decides time to control.** If scoping misses one compromised host or one stolen account, the adversary keeps access, re-infects cleaned systems and the incident is not under control; containing every affected asset at once, from a complete scope, ends it sooner.
- **The gap between initial and final scope** is itself a lessons-learned measure: SP 800-61 Rev. 2 lists the difference between the initial and the final impact assessment among the objective assessments of an incident.

Profiling (chapter 55) feeds both: baselines shorten time to detect, and the critical asset address space tells whether the scope reaches the most valuable systems. Raw counts mean little on their own: SP 800-61 Rev. 2 notes that handling more incidents is not necessarily better, since a falling count may reflect better controls.

> **Exam trap.** A large incident scope is usually the consequence of a long **time to detect**, not of a slow time to control. When a stem says the adversary was present for months before the first alert and dozens of hosts were affected, the metric to improve is time to detect.

> **Exam tip.** The exam uses the SP 800-61 Rev. 2 life cycle (preparation; detection and analysis; containment, eradication and recovery; post-incident activity). Rev. 3 (April 2025) supersedes it and organizes incident response around the CSF 2.0 functions; answer with the Rev. 2 phases unless a question names Rev. 3.

<!-- section: key-points -->
## Key points

- Kill Chain, in order: reconnaissance, weaponization, delivery, exploitation, installation, command and control, actions on objectives. Break any phase to stop the intrusion; earlier is better. Courses of action: detect, deny, disrupt, degrade, deceive, destroy.
- Weaponization is invisible to the victim; arrival is delivery, execution is exploitation, persistence is installation, beaconing is C2, exfiltration, encryption and lateral movement are actions on objectives.
- Diamond Model event: adversary, capability (tools), infrastructure (IPs, domains, email addresses, relays; Type 1 owned, Type 2 intermediary), victim (persona and assets). Meta-features include timestamp, phase, result, direction, methodology, resources; axes socio-political and technology.
- Pivot from one vertex to find the others; events form activity threads, threads with shared features form activity groups.
- Time to detect (compromise to detection), respond (detection to triage), contain (detection to spread stopped), control (detection to adversary removed). Long detection means large scope; incomplete scoping delays control.
