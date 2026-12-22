CBRFIR is one of the two concentration exams of CCNP Cybersecurity. It assumes CCNA Cybersecurity knowledge (evidence types, sandbox reports, packet captures, regular expressions, incident response phases) and checks what comes next: read an artifact, say what it proves, and recommend the next step. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the names that changed since the topics were written, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity v1.2 (300-215 CBRFIR) |
| Version | v1.2 since January 21, 2025; no later version announced in December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, typically online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| What it earns | Cisco Certified Specialist - Cybersecurity Forensic Analysis and Incident Response; with the core exam 350-201 CBRCOR, CCNP Cybersecurity |

The five sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Fundamentals | 20 % | 11 to 17 |
| 2.0 Forensics Techniques | 20 % | 21 to 26 |
| 3.0 Incident Response Techniques | 30 % | 31 to 37 |
| 4.0 Forensics Processes | 15 % | 41 to 44 |
| 5.0 Incident Response Processes | 15 % | 51 to 53 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (investigation or response steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Performance-based items are rendered as text exhibits: an event record, a process list, a web server log, a YARA rule, a hex dump, a NetFlow record, a STIX object, then the question.

> **Exam tip.** Version 1.2 added two topics to v1.1: memory forensics tools (1.6.d) and network traffic analysis for anomaly detection (2.3.c). It also replaced old product names (Sourcefire IPS, AMP for Endpoints, Stealthwatch, SecureX). Study material written for v1.1 misses both changes.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe, Recognize | 1.2–1.7, 2.1, 2.6, 3.11, 4.1, 5.1 | A technique, a tool, an encoded string, a short situation | The technique, the tool for the job, what a rule or tool does |
| Analyze, Interpret, Evaluate | 1.1, 2.3, 3.1, 3.9, 3.10, 4.2, 4.3, 4.5, 5.2, 5.3, 5.5 | Logs, tool output, a report, a playbook, a threat feed | What the artifact shows, which line matters, what is missing |
| Determine | 2.2, 2.4, 3.2, 3.3 | A host, a snippet, an incident type | The file to collect, the language, the data to correlate, the attack vector |
| Recommend | 3.4–3.8, 4.4, 5.4 | An evaluated alert, a suspicious file, a finding | The next step, the mitigation, the product |
| Construct | 2.5 | A script with a gap or a parsing need | The line that completes it, the output, the bug |

Read an exhibit in this order:

1. Read the question first: a meaning, a next step, a mitigation, a missing element?
2. Note the hard facts of the stem: is the host still running, is evidence needed for a court or a disciplinary case, is a service critical, has containment already happened?
3. Find the field that decides: a parent process, a logon type, a status code, a time zone, a header byte, a relationship type.
4. Say what the exhibit does **not** prove. Many wrong options state a conclusion that the evidence only suggests.
5. Eliminate options that are right at another moment: eradication before containment, analysis before preservation, attribution before scoping.

Three habits solve many "next step" questions: **preserve before you change**, **contain before you eradicate**, **confirm with a second source before you conclude**.

> **Exam trap.** "Unknown" is not "clean" and "suspicious" is not "malicious". A hash with no reputation, a file with a low threat score or a memory region listed as injected-looking is a reason to look further. An option that closes the case, or wipes the host, on one weak indicator is usually the distractor.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Isolate a host | Power it off | Isolation stops the spread and keeps memory; power-off destroys memory, connections and process lists |
| Encoding | Encryption | Encoding (Base64, hex) needs no key and hides nothing from an analyst; encryption needs the key |
| Obfuscation | Packing | Makes code hard to read; compresses or encrypts the whole program behind an unpacking stub |
| `windows.pslist` | `windows.psscan` | Walks the kernel's list of active processes; scans memory for process structures, so it also finds unlinked or ended ones |
| IOC | IOA | An artifact left by a compromise (hash, address, registry key); a behavior that shows an attack in progress |
| CVSS | EPSS | Severity of a vulnerability; probability that it is exploited in the next 30 days |
| EPSS | KEV catalog | A prediction; a list of vulnerabilities already known to be exploited |
| Tactic | Technique | The goal of a step (why); the method used (how) |
| Capture filter | Display filter | Decides what is recorded (`tcp port 443`); decides what Wireshark shows (`tcp.port == 443`) |
| NetFlow | Packet capture | Who talked to whom, when and how much, no payload; the packets themselves |
| File extension | Magic number | A name anyone can change; the first bytes, which show the real format |
| `objdump -d` | `objdump -D` | Disassembles the sections expected to contain code; disassembles all sections |
| STIX | TAXII | The language that describes threat intelligence; the protocol that transports it |
| Threat score | Behavioral indicator | A number that sums up a sandbox run; the observed action that explains it |

> **Exam trap.** The same facts serve two different topics. In section 1.0 or 4.0 the question about a cleared log is "what did the attacker do and what remains?"; in section 3.0 it is "what do you recommend?". Check whether the options are explanations or actions before you compare them.

<!-- section: product-names -->
## Names that changed since the topics were written

The exam topics keep some old names and spellings. Recognize them in a stem; use the current ones elsewhere:

| Written in the topics or in older material | Current name |
| --- | --- |
| ThreatGrid report (5.3) | Cisco Secure Malware Analytics |
| Firepower (3.11) | Cisco Secure Firewall |
| AMP for Endpoints, Stealthwatch (v1.1) | Cisco Secure Endpoint, Cisco Secure Network Analytics |
| SecureX (v1.1) | Retired in July 2024; topic 3.5 now names Cisco XDR |
| Systernals (2.6), Evans Debugger (1.6.b) | Sysinternals; edb-debugger |
| MITRE attack framework (2.1) | MITRE ATT&CK |
| ATT&CK tactic Defense Evasion | Split in April 2026 (v19) into **Stealth** and **Defense Impairment** |
| Volatility 2 commands with `--profile` | Volatility 3, no profiles, plugin names such as `windows.pslist` |
| NIST SP 800-61 Rev. 2 and its four phases | Withdrawn in April 2025, replaced by Rev. 3, organized by the CSF 2.0 Functions |

Cisco Umbrella keeps its name in the topics; chapter 37 explains where the product is going. For ATT&CK, rely on technique names (Timestomp, Process Injection): they survived the split, while several identifiers moved.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11 to 13 first. Evidence handling is not a numbered topic, but the order of volatility, imaging, hashes and the chain of custody decide the answer in every section.
2. Practice on harmless data. Take a memory image and a disk image of your own lab virtual machine, run the Volatility 3 process plugins, then check each result against what you know was running.
3. Decode by hand until it is quick: a Base64 string, a UTF-16LE PowerShell argument, a file header in hex, a NetFlow port in hex.
4. Spend the most time on section 3.0 (30 %). For each alert you meet, write one sentence each for evidence, conclusion, containment and longer-term fix.
5. Read the scripts of chapter 25 line by line and predict their output before you run them on a sample log.
6. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
7. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes on questions you haven't seen before.
