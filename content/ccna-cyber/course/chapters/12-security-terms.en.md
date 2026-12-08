Exam topic 1.3 lists nine terms a SOC analyst must be able to describe and tell apart: threat intelligence, threat hunting, malware analysis, threat actor, run book automation, reverse engineering, sliding window anomaly detection, threat modeling and DevSecOps. Questions give a short situation and ask which term it describes, or which activity fits a need. This chapter defines each term, what it produces and who uses it, with the neighbouring terms the exam sets against it.

<!-- section: threat-intelligence | objectives: 1.3.1 -->
## Threat intelligence

NIST (SP 800-150) defines **threat intelligence (TI)** as threat information that has been aggregated, transformed, analyzed, interpreted or enriched to provide the necessary context for decision-making. Raw data (a list of addresses seen in a firewall log) is not intelligence until someone adds context: who uses these addresses, in which campaign, against which sector, with what confidence.

| Level | Audience | Content | Example |
| --- | --- | --- | --- |
| Strategic | Executives, risk owners | Trends, motivations, business risk | "Ransomware groups increasingly target hospitals in our region" |
| Operational | SOC leads, incident responders | Specific campaigns, their timing and targets | "A phishing campaign impersonating our payroll provider started this week" |
| Tactical | Analysts, detection engineers | Tactics, techniques and procedures (TTPs) | "The group uses scheduled tasks for persistence" |
| Technical | Security tools | Indicators of compromise (IOCs): hashes, IP addresses, domains, URLs | A feed of malicious domains loaded into the DNS security service |

Sources include open-source intelligence (OSINT), commercial feeds, vendor research teams such as Cisco Talos, sector sharing groups (ISACs) and government agencies. Intelligence is exchanged in machine-readable form with **STIX** (the language describing indicators, actors and campaigns) carried over **TAXII** (the transport protocol), and its sharing limits are marked with the **Traffic Light Protocol** (TLP:RED, TLP:AMBER+STRICT, TLP:AMBER, TLP:GREEN, TLP:CLEAR).

> **Exam tip.** IOCs at the bottom of the "pyramid of pain" (hashes, IP addresses, domains) are easy for an attacker to change; TTPs at the top are hard to change. Intelligence about TTPs has a longer useful life than a list of hashes.

<!-- section: threat-hunting | objectives: 1.3.1 -->
## Threat hunting

Cisco describes **threat hunting** as security experts who actively look for and root out threats that have secretly penetrated the network, looking beyond the known alerts to discover new threats. The defining word is **proactive**: hunting starts from a question, not from an alert.

| Activity | Starts from | Assumes | Output |
| --- | --- | --- | --- |
| Security monitoring | An alert raised by a tool | The tools detect the threat | Triage: true or false positive |
| Incident response | A confirmed incident | A compromise has happened | Containment, eradication, recovery |
| Threat hunting | A hypothesis built from intelligence, a TTP or an anomaly | An attacker may already be inside, undetected | A found compromise, or new detection rules, playbooks and logging requirements |

A typical hunt: "The group in last week's report uses scheduled tasks for persistence. Do any of our servers have scheduled tasks created in the last 30 days that launch scripts from user-writable folders?" The hunter queries endpoint and SIEM data, examines the results, and either escalates a finding to incident response or turns the query into a permanent detection. Cisco stresses planning: define the scope and goals, check that the needed logging exists before starting, and use the results to strengthen defenses.

> **Exam trap.** Threat intelligence is **information** about threats, usually from outside; threat hunting is an **activity** inside your own environment. Hunting consumes intelligence; it doesn't produce feeds.

<!-- section: malware-analysis | objectives: 1.3.1 -->
## Malware analysis and reverse engineering

**Malware analysis** determines what a suspicious file or program does, how to detect it and how to remove it. It is done in an isolated environment, never on a production host.

| Technique | How | Gives | Limits |
| --- | --- | --- | --- |
| Static analysis | Examine the file without running it: hash (SHA-256), file type, strings, headers, imported functions, packer detection | Quick IOCs (hash, embedded URLs or addresses), lookup in threat intelligence | Packed or encrypted code hides its real content |
| Dynamic analysis | Run the sample in a **sandbox** and record its behaviour: processes created, files and registry keys written, network connections, DNS queries | Behavioural IOCs and a verdict, even for a new sample | Malware can detect the sandbox, wait (sleep) or need a trigger, and show nothing |
| Reverse engineering | Disassemble or decompile the binary and study its logic with a disassembler and debugger | Full understanding: hidden functions, encryption keys, domain generation algorithm, trigger conditions | Slow and requires specialized skills |

**Reverse engineering** is the deepest form of malware analysis: rebuilding how a program works from its compiled form. It is used when static and dynamic analysis are not enough, for example to find how the malware generates its command-and-control domains so they can be blocked in advance. The term also applies outside malware (understanding a proprietary protocol or a patch to find the vulnerability it fixes).

> **Exam trap.** A sandbox report is **dynamic** analysis: the sample ran. Computing a hash and reading strings is **static**. Reverse engineering is a separate, manual and expert activity, not "running the file in a sandbox".

<!-- section: threat-actor | objectives: 1.3.1 -->
## Threat actor

A **threat actor** is the person or group behind an attack (also called a malicious actor or adversary). The exam distinguishes actors by motivation and capability:

| Actor | Motivation | Typical capability and behaviour |
| --- | --- | --- |
| Nation-state (state-sponsored) | Espionage, sabotage, geopolitical advantage | Highly skilled and funded; long, stealthy campaigns (advanced persistent threats, APT); custom tools and zero-days |
| Organized cybercrime | Money | Ransomware, banking fraud, data theft for sale; often buys tools and access as services |
| Hacktivist | Ideology, publicity | Defacement, DDoS, leaks of embarrassing data |
| Insider | Revenge, money, or simple negligence | Already has legitimate access; bypasses perimeter controls |
| Script kiddie | Curiosity, notoriety | Low skill, uses existing tools and public exploits; noisy |

Don't mix up the actor with neighbouring terms: the **threat** is the potential event (chapter 13), the **threat vector** (or attack vector) is the path used (email attachment, exposed RDP service, USB drive), and the actor is who uses it. Attributing an attack to an actor is a separate topic (chapter 33).

<!-- section: run-book-automation | objectives: 1.3.1 -->
## Run book automation

A **runbook** (or run book) is a documented, step-by-step procedure for a routine operation or response task: "When a phishing email is reported: extract the sender, URLs and attachments; check them against threat intelligence; search all mailboxes for the same message; delete the copies; block the sender." **Run book automation (RBA)** executes these steps with software (scripts, workflows, orchestration platforms) instead of an analyst performing them by hand.

| Benefit | Why |
| --- | --- |
| Speed | Steps that take an analyst 30 minutes run in seconds |
| Consistency | The same steps every time, documented and auditable |
| Scale | Hundreds of repetitive alerts handled without adding staff |
| Focus | Analysts keep the decisions that need judgment |

In a SOC, RBA is what a SOAR platform does with its **playbooks** (chapter 11). Vocabulary varies between vendors; the usual nuance is that a playbook covers the overall response to a type of incident with its decision points, while a runbook is the precise sequence of actions for one task.

> **Exam trap.** RBA automates **known, repeatable** procedures. It doesn't discover new threats (that is hunting) and doesn't replace the analyst's decision on ambiguous cases.

<!-- section: sliding-window | objectives: 1.3.1 -->
## Sliding window anomaly detection

**Anomaly detection** compares current activity with a baseline of normal activity and flags deviations. In **sliding window** anomaly detection, the baseline is computed over a window of the most recent data (for example the last 7 days or the last 60 minutes) that moves forward continuously: each new interval enters the window and the oldest leaves it. The current value is compared with statistics of the window (average, standard deviation, percentile), and a value beyond the threshold raises an alert.

```text
Host 10.1.20.45, outbound DNS queries per 5-minute interval
Sliding window: previous 12 intervals (1 hour), alert above mean + 3 standard deviations

14:00-14:05   41      window mean 38, std dev 4, threshold 50
14:05-14:10   44      window mean 39, std dev 4, threshold 51
14:10-14:15   612     window mean 39, std dev 4, threshold 51   ALERT
```

| Strength | Weakness |
| --- | --- |
| The baseline adapts to normal changes (business hours, growth) without manual tuning | A "low and slow" attack that grows gradually is absorbed into the baseline and never crosses the threshold |
| Detects unknown attacks: no signature needed | Legitimate but unusual events (backups, a patch day) cause false positives |
| Works on any metric: bytes, connections, logins, DNS queries | The window length matters: too short is noisy, too long reacts late |

> **Exam tip.** "Detects deviations from a baseline that is continuously updated with recent traffic" describes sliding window anomaly detection, a **behavioral/statistical** method, as opposed to rule-based (signature) detection (chapter 15).

<!-- section: threat-modeling-devsecops | objectives: 1.3.1 -->
## Threat modeling and DevSecOps

OWASP defines **threat modeling** as a structured, repeatable process used to gain actionable insights into the security characteristics of a system. It is done early, ideally at design time, and answers four questions: What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?

**STRIDE** is the classic method to answer "what can go wrong", one threat category per security property:

| Threat | Property violated | Example |
| --- | --- | --- |
| Spoofing | Authentication | Logging in with stolen credentials |
| Tampering | Integrity | Modifying a price in a web request |
| Repudiation | Non-repudiation (accountability) | A user denies an action and no log proves it |
| Information disclosure | Confidentiality | An API returns other customers' records |
| Denial of service | Availability | Flooding the login service |
| Elevation of privilege | Authorization | A standard user reaches administrator functions |

**DevSecOps** (development, security and operations) integrates security into every stage of the DevOps life cycle instead of testing at the end. Security becomes a shared responsibility of developers, security and operations, and its checks are automated in the CI/CD pipeline so that they run at every change ("shift left": find flaws earlier, when they are cheaper to fix).

| Pipeline stage | Automated security practice |
| --- | --- |
| Plan and design | Threat modeling, security requirements |
| Code | Static application security testing (SAST), secret scanning, peer review |
| Build | Software composition analysis (SCA) of third-party dependencies, container image scanning, signing of artifacts |
| Test | Dynamic application security testing (DAST) on the running application |
| Deploy | Infrastructure-as-code scanning, policy checks before release |
| Operate | Runtime monitoring, logging to the SIEM, vulnerability management |

> **Exam trap.** Threat modeling is a **design** activity on a system you build or run; threat hunting is an **operational** search for attackers already present. Both start from "what could an attacker do", which is why the exam pairs them.

<!-- section: key-points -->
## Key points

- Threat intelligence = analyzed, contextualized threat information (strategic, operational, tactical, technical); shared with STIX/TAXII and marked with TLP.
- Threat hunting = proactive, hypothesis-driven search for undetected attackers; it produces findings and new detections.
- Malware analysis: static (no execution), dynamic (sandbox), reverse engineering (disassembly, deepest and slowest).
- Threat actors differ by motivation and skill: nation-state, cybercrime, hacktivist, insider, script kiddie.
- Run book automation executes documented procedures automatically; SOAR playbooks are its SOC form.
- Sliding window anomaly detection compares current activity with a moving baseline of recent data; slow attacks can blend into it.
- Threat modeling (STRIDE, four questions) happens at design time; DevSecOps automates security checks throughout the CI/CD pipeline.
