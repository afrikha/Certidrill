The CCNA Cybersecurity exam checks that you can work as a tier 1 analyst in a security operations center (SOC): read a log line, an alert, a packet capture or a NetFlow record and say what happened, name the concept or framework a situation belongs to, and follow the incident-handling process without breaking the evidence. It asks almost no configuration: its questions are about recognizing, interpreting and classifying. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the framework versions to keep in mind and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Understanding Cisco Cybersecurity Operations Fundamentals (200-201 CCNACBR) v1.2 |
| Former names | Cisco Certified CyberOps Associate, exam 200-201 CBROPS (renamed on February 3, 2026; exam content unchanged) |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no score and no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years |
| Prerequisites | None |

The five sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Security Concepts | 20 % | 11 to 15 |
| 2.0 Security Monitoring | 25 % | 21 to 25 |
| 3.0 Host-Based Analysis | 20 % | 31 to 34 |
| 4.0 Network Intrusion Analysis | 20 % | 41 to 45 |
| 5.0 Security Policies and Procedures | 15 % | 51 to 56 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (process steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: log lines, a SIEM alert, tcpdump or Wireshark text, a NetFlow record, a Windows or Linux artifact, a sandbox report extract, a regular expression or a CVSS vector, then the question.

> **Exam tip.** The exam is defensive. You are asked what an attack looks like in the data and what the analyst does next, never how to build the attack. If an option describes attacking back or "hacking the attacker", it is wrong.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | What the question gives you | What it asks |
| --- | --- | --- |
| Describe, Define, Explain | A short situation or a term | The concept, the term, the property affected |
| Compare, Differentiate | Two or more neighbouring concepts | The one that fits the stated detail |
| Identify, Classify, Map | An event, an artifact or a situation | The category, the source, the phase, the vertex |
| Interpret, Analyze, Extract | An exhibit (log, capture, report, regex) | The field that decides: the host, the port, the file, the verdict |

Read an exhibit in this order:

1. Read the question first: what exactly must you find (an attacker address, a protocol, an outcome, a phase)?
2. Note the facts of the stem: which host is internal, what is normal for it, what time window matters.
3. Scan the exhibit for the one field that decides: a destination port, a TCP flag, a byte count, a parent process, a file hash, a time stamp out of sequence.
4. Eliminate options that are real terms but belong to the wrong layer, the wrong phase or the wrong data type.

Many stems are built on a single word. "Proactively searches" points to threat hunting, not monitoring; "the system blocked" describes a prevention device inline, "the system alerted" may be a passive sensor; "no payload is available" rules out full packet capture.

> **Exam trap.** Stems often describe a situation without the textbook word. Translate it yourself: "an employee's laptop sent 4 GB to an unknown cloud storage address at 3 a.m." is a confidentiality question about data exfiltration, not an availability question about bandwidth.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Threat | Vulnerability | The potential danger (an actor or event) versus the weakness it could use |
| Vulnerability | Exploit | The weakness versus the code or technique that takes advantage of it |
| Risk | Threat | Risk combines likelihood and impact of a threat using a vulnerability |
| CVSS Base metrics | CVSS Environmental metrics | Intrinsic to the vulnerability, set by the vendor or analyst; specific to your organization, set by you |
| SIEM | SOAR | Collects, normalizes and correlates events into alerts; runs playbooks that act on them |
| Threat intelligence | Threat hunting | Analyzed information about threats; a proactive search in your own environment |
| Agent-based | Agentless | Software installed on each host versus data collected from the network or through APIs |
| DAC | MAC | The owner grants access; the system enforces labels and clearances |
| NetFlow | Full packet capture | Who talked to whom, when and how much; the complete packets with payload |
| IOC | IOA | Evidence that a compromise happened; behaviour showing an attack in progress |
| False positive | False negative | An alert on benign activity; malicious activity with no alert |
| Inline (IPS) | Tap or SPAN (IDS) | Sees and can block traffic; sees a copy and can only alert |
| Best evidence | Corroborative evidence | The original item; evidence that supports another piece of evidence |
| Cyber Kill Chain phase | Diamond Model vertex | A step of the intrusion; adversary, capability, infrastructure or victim |

<!-- section: framework-versions -->
## Framework versions in December 2026

Version 1.2 of the exam topics dates from July 2025 and names the frameworks as they were written then. Certidrill teaches what the exam states and tells you what changed since:

| Framework in the topics | What the exam uses | Current context |
| --- | --- | --- |
| CVSS (topic 1.7) | Version 3.1 metric names: Scope, Temporal metrics | FIRST's CVSS v4.0 retired Scope and renamed Temporal to Threat metrics |
| NIST SP 800-61 (topics 5.2 to 5.5) | Rev. 2 incident-handling life cycle: Preparation; Detection and Analysis; Containment, Eradication, and Recovery; Post-Incident Activity | Rev. 3 (April 2025) supersedes Rev. 2 and organizes incident response around the NIST Cybersecurity Framework (CSF) 2.0 functions |
| Certification and exam names | CCNA Cybersecurity, exam 200-201 CCNACBR | Older books say "CyberOps Associate" and "200-201 CBROPS" |
| TLS 1.3 (topic 2.11) | The protocol version | RFC 9846 (July 2026) replaces RFC 8446 for TLS 1.3 and obsoletes RFC 5246; older material cites RFC 8446 |
| MITRE ATT&CK (context only) | Tactic names as examples | The matrix is revised regularly (tactics renamed, techniques renumbered): no Certidrill question depends on a tactic count or a technique ID |

Every Certidrill question that depends on a version names it in the stem ("Using CVSS v3.1…"). Retired names are never a correct answer.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (concepts, CVSS, access control, detection methods) gives the vocabulary that every other module uses.
2. Get hands-on with data, not with attacks: open public sample captures in Wireshark, run `tcpdump -nn -r` on them, read Windows Event Viewer and Linux `/var/log` files on your own machines, and look at a sandbox report of a known malware sample published by a security vendor.
3. Learn the tables by heart: CVSS v3.1 metrics and values, access control models, data types of security monitoring, evidence types, the four SP 800-61 Rev. 2 phases, the seven Kill Chain phases and the four Diamond Model vertices.
4. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before.
