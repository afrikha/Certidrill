The CCST Cybersecurity exam checks that you have the vocabulary and the reflexes of an entry-level security technician: name the threat in a short situation, pick the control that answers it, read a simple log line or command output, and follow the right procedure when something goes wrong. It asks for no attack tooling and almost no device configuration. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names and versions to keep in mind, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Cisco Certified Support Technician (CCST) Cybersecurity, exam 100-160 |
| Duration | 50 minutes |
| Questions | Not published by Cisco ("the number of questions on your exam may vary"); Certidrill mock exams have 40 to 50 |
| Formats | Not listed by Cisco, which mentions performance-based items; Certidrill renders them as exhibits |
| Result | Cisco publishes no passing score; Certidrill mock exams pass at 80 % |
| Delivery | Certiport |
| Languages | English, Arabic, Chinese, Spanish, French, Japanese, Portuguese |
| Price | US$125 |
| Prerequisites | None formal |
| Validity | 5 years for a certification earned on or after July 15, 2025 |

The exam topics (dated January 23, 2023) have five sections. Cisco publishes no weights: Certidrill weights its mock exams by the number of objectives in each section.

| Section | Certidrill weight | Course chapters |
| --- | --- | --- |
| 1. Essential Security Principles | 10 % | 11 to 13 |
| 2. Basic Network Security Concepts | 20 % | 21 to 24 |
| 3. Endpoint Security Concepts | 30 % | 31 to 33 |
| 4. Vulnerability Assessment and Risk Management | 25 % | 41 to 43 |
| 5. Incident Handling | 15 % | 51 to 53 |

Certidrill questions come in four types: one answer among four; two answers among five ("Choose two."); drag-and-drop matching (items onto categories or definitions); and ordering (steps in sequence). Every question is scored all or nothing.

> **Exam tip.** The exam is defensive. When an option describes attacking back, "testing" a system without permission or keeping quiet about an incident, it is wrong.

<!-- section: reading-questions -->
## Reading a question

Most stems describe a short support situation (a user, a laptop, a ticket, an alert) and ask for a concept, a control or the next step. Turn the situation into a keyword:

| Words in the question | Think of |
| --- | --- |
| "an unauthorized person read the file" | Confidentiality |
| "the amount was changed in transit" | Integrity, hashing, digital signature |
| "the website is unreachable for customers" | Availability, denial of service |
| "a text message with a link from the bank" | Smishing |
| "followed an employee through the badge door" | Tailgating |
| "verify who the user is" / "what the user may do" / "record what the user did" | Authentication / authorization / accounting |
| "something you know plus something you have" | Multifactor authentication |
| "the same key encrypts and decrypts" | Symmetric encryption |
| "prove the file has not changed" | Hash |
| "laptop stolen, data must stay unreadable" | Encryption of data at rest |
| "detects and alerts" / "detects and blocks" | IDS / IPS |
| "identifier of a published vulnerability" | CVE |

For "What should the technician do first?" questions, the answer is usually the step that limits damage or preserves evidence (disconnect the infected laptop from the network, report to the security team) rather than the step that fixes everything (reinstall the system).

> **Exam trap.** Absolute words ("always", "only", "completely", "never") deserve a second look. MAC address filtering does not "completely" protect a wireless network, and antivirus does not "always" detect malware.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Threat | Vulnerability | The potential danger versus the weakness it could use |
| Vulnerability | Risk | The weakness versus the likelihood and impact of its being used |
| Authentication | Authorization | Who you are versus what you may do |
| Hashing | Encryption | One-way fingerprint versus reversible with a key |
| Phishing | Spear phishing | A mass message versus a message aimed at one person or group |
| IDS | IPS | Alerts on a copy of the traffic versus sits inline and blocks |
| Vulnerability scan | Penetration test | Lists known weaknesses versus actively exploits them with permission |
| Active reconnaissance | Passive reconnaissance | Touches the target (port scan) versus public sources only |
| CVE | CVSS | Identifier of a vulnerability versus its severity score |
| SIEM | SOAR | Collects and correlates events versus automates the response |
| Disaster recovery plan | Business continuity plan | Restores IT after a disaster versus keeps the business running |
| Preventive control | Detective control | Stops the event versus discovers it |

<!-- section: names-versions -->
## Names and versions in December 2026

The exam topics were written in 2023. Certidrill teaches what they state and uses today's names:

| In the exam topics | What Certidrill teaches | Current context |
| --- | --- | --- |
| NIST SP 800-61 (topic 5.4) | The Rev. 2 incident response life cycle: Preparation; Detection and Analysis; Containment, Eradication, and Recovery; Post-Incident Activity | Rev. 3 (April 2025) supersedes Rev. 2 and organizes incident response around the NIST Cybersecurity Framework 2.0 |
| Windows Defender (topic 3.1) | Microsoft Defender Antivirus and Windows Firewall | The products were renamed; the old names appear only as history |
| "Cisco's CyberOps" as the next certification | CCNA Cybersecurity (exam 200-201 CCNACBR) | "CyberOps Associate" is the former name |
| Windows (topic 3.1) | Windows 11 | Windows 10 is out of support since October 14, 2025 |
| Vulnerability databases (topic 4.2.1) | CVSS v3.1 base metrics and qualitative ratings | CVSS v4.0 (2023) is the current version; the qualitative ratings are the same |
| Password policies (topic 1.3.4) | NIST SP 800-63B-4: 15 characters for a password used alone, 8 with MFA | The previous revision set 8 characters; no Certidrill answer depends on the difference |
| MITRE ATT&CK (topic 5.2.1) | Tactics (why) and techniques (how) | MITRE revises the matrix regularly: no Certidrill answer depends on the number of tactics, a tactic renamed in a recent version or a technique ID |

A Certidrill question that depends on a version names it in the stem. Retired names are never a correct answer.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (principles, threats, access and encryption) gives the vocabulary that every other module uses.
2. Practise on your own machines, never on someone else's: run `netstat`, `nslookup` and `ipconfig` or `ip a`, open Event Viewer on Windows or the files in `/var/log` on Linux, check the firewall and antivirus settings, and look at the certificate of a website in your browser.
3. Learn the tables by heart: the CIA triad, the social engineering attacks, the AAA functions, strong versus weak algorithms, the encryption protocols and their ports, the four risk treatments and the four NIST incident response phases.
4. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 50 minutes on questions you haven't seen before.
