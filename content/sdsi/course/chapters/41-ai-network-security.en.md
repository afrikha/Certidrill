Topic 4.1 asks you to describe the functions, uses and role of artificial intelligence (AI) in securing network infrastructure. Here AI is a **tool of the defender**: it classifies, detects, sorts, recommends and sometimes acts. Protecting the AI applications that a company builds, or the use of AI by its employees, is the subject of chapter 27. For each use, a designer asks the same questions: which requirement does it meet, which data does it need, how does it fail, and who decides in the end?

<!-- section: functions | objectives: 4.1.1 -->
## What AI does for a network

| Function | Question it answers | Example in an infrastructure | What it doesn't do |
| --- | --- | --- | --- |
| **Classify** | What is this device, this application, this file? | Group unknown devices that behave alike | Authenticate the device |
| **Detect** | Does this look like an attack, or differ from normal? | A server that suddenly sends far more data than usual | Prove malicious intent |
| **Prioritize** | Which alerts belong together, and which come first? | Join ten alerts into one incident | See what no source recorded |
| **Recommend** | Which rule or change would help? | Propose access rules from observed flows; flag duplicate rules | Know the business reason of a flow |
| **Assist** | Can you explain or find this? | Answer a question about the firewall policy in plain language | Guarantee a correct answer: its explanation can be wrong too |
| **Act** | Can the response start now? | Isolate a device after a high-confidence detection | Weigh the consequences for the business, unless the design does |

Two families of techniques are behind these functions:

- **Machine learning** learns from data. Trained on labeled examples, it recognizes what resembles them. Without labels, it learns what is usual and reports the **anomalies**, or forms groups.
- **Generative AI** produces text: a summary, an explanation, a draft rule. It helps a person work faster. It isn't the engine to choose for examining every connection in real time. NIST warns that it can also [invent the logic or the citations](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) that justify an answer: ask for a link from each statement to a recorded event.

> **Exam trap.** An anomaly isn't an attack. It means "different from what was learned". A yearly inventory transfer is an anomaly. A theft already running during the learning period isn't one.

<!-- section: uses-by-place | objectives: 4.1.1 -->
## Where it helps in the infrastructure

| Place | Requirement | How AI meets it | Limit |
| --- | --- | --- | --- |
| **Internet edge** | Recognize malicious software in encrypted sessions that can't be decrypted | Compare the start of the TLS session with learned fingerprints | Gives a confidence level; doesn't read the content |
| **Internal network** | See lateral movement between devices without agents | Learn normal flows and report deviations | Needs flow records from the right places |
| **Access layer** | Reduce the number of unknown devices; notice a device that imitates another | Group similar devices; compare behavior with the type | A suggestion to validate |
| **Data center, cloud** | Write segmentation rules for hundreds of applications | Propose rules from observed traffic | Learns bad flows too; misses the jobs that didn't run during the [observation](https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html) |
| **Management** | Keep a rule base of thousands of lines readable | Flag duplicates, explain rules, draft new ones | A draft can be wrong; a rule without recent traffic may serve a backup link |
| **SOC** | Handle more alerts than the team can read | Group, score, summarize | Hides an incident if the score is wrong |

Four Cisco examples show the pattern:

- The [Encrypted Visibility Engine](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html) of Secure Firewall identifies the client process from the first packet of the TLS handshake and the destination, without decryption. It can only report, or block above a chosen threat level, with exceptions.
- [Secure Network Analytics](https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html) builds a baseline of network behavior from flow records and flags the changes.
- [AI Endpoint Analytics](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/endpoint-analytics-1-0.html) in Catalyst Center groups unknown devices and proposes classification rules to an administrator. A device whose behavior doesn't match its type gets a low trust score, and the administrator can have it quarantined through ISE.
- The [AI Assistant](https://www.cisco.com/c/en/us/td/docs/security/cdo/cloud-delivered-firewall-management-center-in-cdo/managing-firewall-threat-defense-services-with-cisco-defense-orchestrator/ai-assistant-user-guide.html) for firewall management answers questions about policies and drafts access rules. A rule it creates is **disabled** until an administrator enables it.

The last one is a good design pattern: the machine prepares, a person decides.

> **Exam trap.** AI on encrypted traffic isn't decryption. If the requirement is to find card numbers inside a TLS session, a fingerprint is useless: the content must be decrypted (chapter 22) or controlled on the endpoint (chapter 23).

<!-- section: signature-anomaly-rule | objectives: 4.1.1 -->
## Fixed rule, signature or learned model

AI adds a layer. It doesn't replace the simpler ones, which are often better. NIST compares signatures and anomalies in its [guide to intrusion detection](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf) (SP 800-94):

| Approach | Best when | Weakness |
| --- | --- | --- |
| **Fixed rule**: "cameras talk only to the video server" | The permitted behavior is known and short | Someone must write it and maintain it |
| **Signature** | The threat is known; a precise reason is needed | Largely ineffective against unknown threats |
| **Anomaly detection** | The threat is unknown but changes the behavior | Many false positives where activity is diverse; alerts hard to explain |
| **Model trained on examples** | Variants of known families | Misses what resembles nothing it has learned |

| Requirement | Choice | Why not AI, or why AI |
| --- | --- | --- |
| Forbid office computers to reach the controllers | Fixed rule | The answer is known: a model would add doubt |
| Notice a slow, unusual copy of files by a valid account | Anomaly detection | No signature exists for a legitimate protocol |
| Block an exploit published last week | Signature, then patch | Precise and explainable |
| Admit 4,000 devices of unknown types | Classification, validated by a person, then segmentation | Manual identification would take too long |

> **Exam tip.** If the stem gives the exact permitted flows, the answer is a rule. If it says "never seen before", "unusual" or "too many to examine", AI becomes the good candidate.

<!-- section: requirements-failures | objectives: 4.1.1 -->
## What it needs, and how it fails

**Before**: telemetry that covers the area to watch, a learning period that covers the usual cycles and contains no known incident, an owner for the alerts, and a way to return the analyst's verdict to the tool.

| Failure | What happens | Design answer |
| --- | --- | --- |
| **Contaminated baseline** | An attack present during learning becomes "normal" | Look for known threats first; exclude those periods |
| **Short learning period** | A legitimate monthly job was never seen, so it raises an alert | Learn over several cycles |
| **Frozen baseline** | The network changes and the alerts multiply | Relearn after a merger or migration |
| **Slow manipulation** | A baseline that adapts constantly follows an attacker who increases activity little by little | Keep fixed limits beside the model |
| **Evasion and poisoning** | The attacker shapes the activity, or the training data, to mislead the model | Several different detections; protect the training data. After a poisoning, go back to the last sound model and retrain without the false data |
| **Opacity** | Nobody can explain the alert | Require the evidence with the score |
| **Dependence** | The analysis runs in the cloud and the link is cut | Local rules continue to protect |

NIST lists evasion, which targets a deployed model, and poisoning, which targets its training, in its [taxonomy of attacks on machine learning](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf).

**False positives are a question of numbers.** Suppose a detector finds 95 % of malicious connections and is wrong on only 0.1 % of the legitimate ones:

```text
Connections per day          1,000,000   of which malicious: 20
Malicious, reported                 19   (95 % of 20)
Legitimate, reported             1,000   (0.1 % of 999,980)
Share of alerts that are real      1.9 % (19 of 1,019)
```

The detector is good, and yet about 98 alerts in 100 are false, because attacks are rare. If each alert blocked a connection, users would suffer long before the attackers. The design must therefore combine the score with a second source, or with the value of the asset, before a person or a playbook acts.

> **Exam trap.** "Raise the sensitivity" reduces missed attacks and increases false alerts. It is never free.

<!-- section: role-human | objectives: 4.1.1 -->
## The role of AI: suggest, ask or act

The [AI Risk Management Framework](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) of NIST notes that the arrangement between people and AI ranges from fully manual to fully autonomous, and that the roles must be defined. Three levels are enough for a design:

| Level | Suitable when | Example |
| --- | --- | --- |
| **Suggest** | The error would be costly, or the business context matters | A proposed segmentation rule |
| **Act after approval** | The action is clear but affects a service | Isolate a production server |
| **Act alone** | Confidence is high, the effect is limited, and the action can be reversed | Move a guest's laptop to quarantine |

Two criteria from the stem decide: the **impact of an error** and the **time available**. Ransomware on office computers at 3 a.m. with no night duty justifies automatic isolation of workstations. The same automatic action on a controller that runs a furnace doesn't.

Limit what an AI that acts can do, as you would for a person: a dedicated account, only the necessary rights, protected assets excluded, every action recorded, and a quick way back. The system that receives the order must [enforce these limits](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/). An instruction to the model isn't enough, because manipulated data can change what it decides. Chapter 43 covers the playbooks that carry out the action.

> **Exam trap.** AI doesn't transfer responsibility. An answer that removes the analysts, the approval of changes or the segmentation "because the AI detects everything" is wrong.

<!-- section: worked-example | objectives: 4.1.1 -->
## Worked example: a hospital network

A hospital has 6,000 connected devices, half of them unidentified, and four security analysts who work office hours.

```text
R1  Detect unusual behavior of medical devices, on which nothing can
    be installed
R2  No automatic action may interrupt a medical device
R3  An infected office computer is contained within minutes, day and night
R4  The analysts must be able to say why a device was reported
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. AI-based agent on all devices, automatic isolation | **Fails**: no installation possible | **Fails** | Met on computers | Depends on the tool |
| B. Signature-based IPS at the internet edge | **Fails**: doesn't see internal behavior | Met | **Fails** | Met |
| C. Flow analysis with a learned baseline, automatic quarantine for all | Met | **Fails** | Met | Met with the flows |
| D. Flow analysis and classification of devices; alert only for medical devices; automatic isolation for office computers with high confidence | Met | Met | Met | Met, if the alert shows the flows |

**D** is the answer. C has the same detection; the level of autonomy makes the difference.

**The order of the work.** Collect the flows, classify the devices and have biomedical staff validate the groups, let the baseline settle, begin with alerts only, measure the false positives, and only then allow the action on office computers.

**What remains open.** At night, an alert on a medical device waits until morning, or until the on-call duty that the hospital must organize. Segmentation (chapter 15) limits the damage meanwhile. AI didn't remove the need for it.

**Change one requirement.** Without R2, C would meet the list.

<!-- section: key-points -->
## Key points

- Functions: classify, detect, prioritize, recommend, assist, act. Each one needs data and an owner.
- Machine learning finds resemblances and anomalies; generative AI explains and drafts.
- A known, short list of permitted flows calls for a rule, a known threat for a signature, unusual behavior for a baseline.
- AI on encrypted traffic gives an indication without decryption; it doesn't read the content.
- Failures: contaminated or frozen baseline, learning period too short, slow manipulation, evasion, poisoning, opacity, too many false alerts when attacks are rare.
- Suggest, act after approval, or act alone: decide by the impact of an error, the time available and the way back.
- AI complements segmentation, patching and people. The controlled system enforces the limits of an AI that acts. Responsibility stays with the organization.
