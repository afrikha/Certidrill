CBRCOR is the core exam of CCNP Cybersecurity. It assumes CCNA Cybersecurity knowledge and checks that you can make the decisions of an experienced analyst: apply a playbook, rank a risk, recommend a control, choose the next investigation step, read a script or an API response and decide what to automate. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the versions and product names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Performing Cybersecurity Using Cisco Security Technologies v1.2 (350-201 CBRCOR) |
| Version | v1.2 since January 21, 2025; no later version announced on December 22, 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$400 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Cybersecurity Core; the core exam of CCNP Cybersecurity, with one concentration exam (300-215 CBRFIR or 300-220 CBRTHD) |

The certification changed its name twice without changing the exam code: Cisco Certified CyberOps Professional became Cisco Cybersecurity Professional on January 21, 2025, then CCNP Cybersecurity on February 3, 2026. "Performing CyberOps Using Cisco Security Technologies" is the v1.1 title. Its 58 topics are the same subjects; only some wording changed.

The four sections of the exam topics don't weigh the same:

| Section | Weight | Topics | Course chapters |
| --- | --- | --- | --- |
| 1.0 Fundamentals | 20 % | 10 | 11 to 15 |
| 2.0 Techniques | 30 % | 25 | 21 to 212 |
| 3.0 Processes | 30 % | 10 | 31 to 39 |
| 4.0 Automation | 20 % | 13 | 41 to 45 |

A topic in section 3.0 therefore carries more weight on average than a topic in section 2.0: the same 30 % is shared between 10 topics instead of 25.

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (workflow or investigation steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Performance-based items are rendered as text exhibits: a playbook extract, a SIEM alert, a risk timeline, tcpdump lines, a sandbox report, a list of vulnerabilities with CVSS, EPSS and KEV data, a detection rule, a Python or Bash script, an HTTP exchange or a pipeline file.

> **Exam tip.** The topics name no Cisco product. They name categories (SIEM, SOAR, UEBA, DLP, threat intelligence platform, sandbox) and a few standards, formats and languages. Learn what each category sees, decides and does; the product is only an example.

<!-- section: reading-questions -->
## Reading a question

The verb of the topic tells you the shape of its questions. At this level most verbs ask for a decision:

| Verb in the topic | What the question gives you | What it asks |
| --- | --- | --- |
| Interpret, Analyze | An exhibit: playbook, risk entry, packet capture, script, API response | What it means, what it proves, what it does not prove |
| Determine, Infer | A scenario with facts | The tool, the industry, the technique, the next step or action |
| Recommend, Evaluate | A requirement with constraints (cost, downtime, staff, regulation) | The option that meets every constraint |
| Apply | A situation and a process | The next step, or the steps in order |
| Describe, Compare, Differentiate | A short situation or two close concepts | The one that fits the stated detail |

Read an exhibit in this order:

1. Read the question first: do you need a cause, a next step, a control, a category or an interpretation?
2. Note the hard facts of the stem: what is confirmed, what is only suspected, which asset is affected, who may authorize what.
3. Find the constraint that decides: "without interrupting the service", "before the patch is available", "with no agent on the device", "evidence is needed for legal action".
4. Eliminate the options that are correct in general but break that constraint, come too early or too late in the process, or belong to another team.

For "What should the analyst do next?", place the scenario on the incident timeline. A single alert is not a confirmed incident: validate and scope first. A confirmed, spreading incident is contained before the cause is fully understood. Evidence is preserved before a system is reimaged. Recovery starts only when the attacker's access is gone.

> **Exam trap.** The most drastic action is rarely the best one. Shutting down the business service, wiping the host or blocking a whole country "solves" the alert and fails a constraint of the stem. Choose the action that is proportionate, authorized and preserves evidence.

> **Exam trap.** Separate what the exhibit shows from what you would guess. An outbound connection to a rare domain proves a connection, not data theft; a high CVSS score proves severity, not exploitation; an absence of logs proves nothing until you know that logging worked.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Incident response plan | Playbook | The organization's framework, roles and authority; the steps for one type of scenario |
| Playbook | Runbook | Guides decisions through a scenario; the exact procedure for one task |
| Threat | Vulnerability | What could cause harm; the weakness it could use |
| Likelihood | Impact | How probable the harm is; how large it would be |
| Risk transfer | Risk mitigation | Shares the financial consequences; lowers likelihood or impact |
| Compensating control | Patch | Reduces the exposure while the flaw remains; removes the flaw |
| IaaS | PaaS | The customer secures the operating system and above; the provider also runs the operating system and platform |
| Macrosegmentation | Microsegmentation | Large zones such as VLANs or sites; policy between individual workloads |
| SAST | DAST | Analyzes source code without running it; tests the running application |
| Aggregation | Correlation | Groups similar events together; links different events into one story |
| Full packet capture | Flow record | Includes payload; shows who, when and how much, without payload |
| Static analysis | Dynamic analysis | Examines a file without running it; observes its behavior in a sandbox |
| IOC | IOA | Evidence that a compromise happened; behavior that shows an attack under way |
| CVSS | EPSS | Severity of a vulnerability; probability that it is exploited in the next 30 days |
| 401 | 403 | Authentication missing or invalid; request understood but refused |
| Continuous delivery | Continuous deployment | Every change can be released, on a decision; every change that passes is released automatically |
| Declarative | Imperative | Describes the wanted state; describes the steps |

Four abbreviations have no single definition: MTTD, MTTA, MTTC and MTTR (mean time to detect, acknowledge, contain, and respond or recover). Organizations start and stop the clock at different events, so use the definition the stem gives.

<!-- section: versions-names -->
## Versions and names in December 2026

The topics were written in 2024. Several frameworks changed since, and each change is a source of outdated answers:

| Subject | Current state | In older material |
| --- | --- | --- |
| NIST SP 800-61 | Rev. 3 (April 2025) organizes incident response around the six functions of the Cybersecurity Framework (CSF) 2.0 | The four phases (preparation; detection and analysis; containment, eradication, and recovery; post-incident activity) are Rev. 2, withdrawn in April 2025 but still widely used in playbooks |
| CVSS | v4.0 | v3.1 metrics: check which version a vector states before reading it |
| MITRE ATT&CK | v20.1 (October 2026); the former Defense Evasion tactic is split into Stealth and Defense Impairment | "Defense Evasion" as a tactic |
| PCI DSS | v4.0.1 | v3.2.1 |

Product examples in this course use current names: Splunk Enterprise Security (SIEM), Splunk SOAR, Cisco XDR, Cisco Secure Malware Analytics (formerly Threat Grid), Cisco Secure Endpoint (formerly AMP for Endpoints), Cisco Secure Network Analytics (formerly Stealthwatch) and Cisco Secure Access. Cisco SecureX has reached end of life, and Cisco Umbrella, Cisco Vulnerability Management and the standalone Splunk User Behavior Analytics are being withdrawn: Certidrill never uses them as a correct answer.

"AI" in the topics means analytics and machine learning: anomaly detection, clustering, prediction, scoring. The topics name no generative AI.

> **Exam tip.** The whole exam is defensive. Malware analysis and reverse engineering appear as the choice of a technique, the order of the steps and the reading of a report. An option that attacks back, or probes a system you don't own, is wrong.

<!-- section: study-plan -->
## A study plan that works

1. Read the Fundamentals module first. Playbooks, risk and the incident response workflow give the vocabulary of every scenario in the other modules.
2. Spend about 60 % of your time on Techniques and Processes, which are 60 % of the exam. For each technique, write one line: what it sees, what it misses, when to choose it.
3. Don't postpone Automation. It is 20 % of the exam and new to many analysts: read short Python scripts that parse JSON, send requests with `curl` to a test API, and explain every status code you receive.
4. Practice with data you are allowed to use: public sample captures in Wireshark, logs of your own machines, sandbox reports published by vendors, public CVE entries with their CVSS vector and EPSS score.
5. Write a playbook of your own for one scenario, then test it on a colleague. You will find the missing trigger, the missing authority and the missing way back.
6. After each module, take a mock exam. For every question, including the ones you got right, name the detail of the stem that makes each wrong option fail.
7. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before. Before you book, check the exam page for a new version.
