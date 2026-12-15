SCOR is the core exam of CCNP Security. It assumes CCNA-level networking and security knowledge and checks that you can explain threats and cryptography, configure and troubleshoot network security on IOS XE and Cisco Secure Firewall, and choose the right cloud, secure service edge, endpoint and access controls. Version 2.0 is the first major revision of the exam: content security (email gateway, web appliance, Umbrella) is gone, and AI/LLM vulnerabilities, zero trust, Cisco Secure Access, Splunk and Cisco Duo are in. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Operating Cisco Security Core Technologies v2.0 (350-701 SCOR) |
| Version | v2.0 since August 27, 2026 (v1.1 last test date August 26, 2026); no later version announced in December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no score and no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$400 or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Security Core; the core exam of CCNP Security (with one concentration exam) and the qualifying exam for the CCIE Security practical exam |

The six sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Security Concepts | 20 % | 11 to 16 |
| 2.0 Network Security | 25 % | 21 to 26 |
| 3.0 Cloud Security | 15 % | 31 to 34 |
| 4.0 Secure Service Edge | 10 % | 41 to 43 |
| 5.0 Endpoint Protection and Detection | 15 % | 51 to 54 |
| 6.0 Network Access, Visibility, and Enforcement | 15 % | 61 to 64 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (configuration or process steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: an IOS XE configuration or `show` output, a firewall or ISE policy described in text, a short Python script calling a security API, a Splunk search, a CVSS vector, then the question.

> **Exam tip.** The v2.0 topics have no lettered sub-items: each of the 47 topics is one line, and its "such as" list names what the exam can ask. Older books and videos for v1.1 still teach Secure Email Gateway, Secure Web Appliance, Umbrella Secure Internet Gateway, SDN northbound and southbound APIs and Cisco DNA Center APIs; none of them is a v2.0 topic.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Explain, Describe | 1.1–1.9, 2.1, 2.2, 2.5, 3.1, 3.4, 3.6, 3.7, 4.1, 5.1–5.4, 6.1, 6.2, 6.5–6.8 | A requirement, an attack scenario or a short situation | The threat, the control, the component, the protocol, the difference between two solutions |
| Select | 2.4, 3.2, 3.3 | Constraints: scale, location, cloud model, who manages what | The management option, cloud model or security solution that fits every constraint |
| Interpret | 1.10, 4.5, 5.6 | A Python script, an Investigate result, a Secure Endpoint event | What the script does or returns, what the score or event means, the next action |
| Configure, Implement | 2.3, 2.7, 2.8, 2.9, 3.5, 4.2–4.4, 5.5, 5.7, 6.3, 6.4 | A requirement, often a partial configuration or policy | The missing command, setting or rule, the order of the steps, how to verify |
| Troubleshoot | 2.6, 2.10 | A symptom and an output | The cause and the fix |

Read an exhibit in this order:

1. Read the question first: a threat, a cause, a command, a product, a policy result?
2. Note the hard facts of the stem: devices, addresses, users, the cloud model, what must be allowed and what must be blocked.
3. Scan the exhibit for the detail that contradicts the requirement: a missing keyword, a rule in the wrong order, a trust setting on the wrong port, a state that never reaches the final one.
4. Eliminate options that are real features but solve another problem (detect instead of prevent, encrypt instead of authenticate, endpoint instead of network).

Professional-level distractors are rarely absurd: each one is a real product, protocol or command that fails one stated detail. Two options often differ by a single word (`authPriv` or `authNoPriv`, inline or passive, EPP or EDR, SSE or SASE), and that word decides.

> **Exam trap.** "Security" answers are not interchangeable. Hashing proves integrity, encryption gives confidentiality, a signature proves origin; an IDS alerts, an IPS blocks; SPF checks the sending server, DMARC protects the visible From domain. Match the control to the exact goal the stem states.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Vulnerability | Exploit | A weakness in code, configuration or design; the code or technique that takes advantage of it |
| CVE | CVSS | An identifier for one publicly disclosed vulnerability; a score from 0.0 to 10.0 for its severity |
| Hashing | Encryption | One-way fingerprint for integrity, no key to reverse it; reversible with the right key, for confidentiality |
| IKEv1 | IKEv2 | Main mode and quick mode, two phases; `IKE_SA_INIT` and `IKE_AUTH`, four messages for the first tunnel |
| ESP | AH | Encryption and integrity, works through NAT with UDP 4500; integrity only, protects the outer IP header, so it cannot cross NAT |
| IDS | IPS | Passive, works on a copy of the traffic and alerts; inline, can drop the traffic |
| TACACS+ | RADIUS | TCP port 49, protects the whole packet body (RFC 8907 calls it obfuscation), separates authorization and can authorize each command (device administration); UDP, hides only the password, combines authentication and authorization (network access) |
| EPP | EDR | Prevents known threats before they run; records endpoint activity to detect, investigate and respond after the fact |
| SSE | SASE | Cloud-delivered security services (DNS-layer security, secure web gateway, CASB, ZTNA, firewall as a service); the same security services plus SD-WAN networking |
| SIEM | SOAR | Collects and correlates logs and raises alerts; automates the response with playbooks |
| 802.1X | MAB | The endpoint authenticates with EAP credentials; the switch uses the endpoint's MAC address because it has no supplicant |
| BPDU guard | Root guard | Err-disables a PortFast port that receives any BPDU; blocks a port that receives a superior BPDU |

<!-- section: product-names -->
## Product names in December 2026

SCOR v2.0 and Certidrill use the current names. Older material uses names that are now history:

| Older name | Current name |
| --- | --- |
| Firepower Threat Defense, Firepower Management Center | Cisco Secure Firewall Threat Defense (FTD), Firewall Management Center (FMC) |
| Cisco Defense Orchestrator (CDO) | Cisco Security Cloud Control (renamed November 2024) |
| AnyConnect Secure Mobility Client | Cisco Secure Client (including AnyConnect) |
| AMP for Endpoints | Cisco Secure Endpoint |
| Threat Grid | Cisco Secure Malware Analytics |
| Stealthwatch | Cisco Secure Network Analytics (not named in the v2.0 topics) |

Cisco's product page now presents Security Cloud Control as "Security in Cisco Cloud Control"; the exam topics and the documentation keep "Security Cloud Control". Topic 5.7 writes "Cisco Security Email Threat Defense"; the product is Cisco Secure Email Threat Defense. Cisco Umbrella still exists as a product, but the v2.0 topics use Cisco Secure Access for secure internet access, private access and Investigate. A retired name is never a correct answer: if an option says "AMP for Endpoints", it is history, not a trick.

<!-- section: study-plan -->
## A study plan that works

1. Read module 1 (security concepts) first: threats, vulnerabilities, cryptography and VPN types are the vocabulary of every other module.
2. Spend the most time on section 2.0 (25 %): build Layer 2 security, AAA with TACACS+ and RADIUS, SNMPv3 and authenticated NTP in Cisco Modeling Labs or on real devices, then break them on purpose and read the `show` output that results.
3. Learn the Cisco security portfolio by job, not by name: which product prevents, which detects, which investigates, which enforces access, and where each one runs (network, cloud, endpoint, identity).
4. Read Python scripts that call security APIs, and Splunk searches, until you can predict their output without running them.
5. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before.
