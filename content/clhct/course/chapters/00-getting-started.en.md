CLHCT is a concentration exam of CCNP Collaboration, about the cloud side of the job: Webex, its administration portal Control Hub, and the links with what a company still runs on its own premises. It assumes the knowledge of the core exam, 350-801 CLCOR: telephony vocabulary, SIP, dial peers, QoS and the basic configuration of Webex Calling. This chapter explains the format, how to read stems and exhibits, the answers that the exam sets against each other, the current product names and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Collaboration Hybrid and Cloud Technologies v2.0 (300-820 CLHCT) |
| Version | v2.0, first tested on February 3, 2026, the only version; no later one announced in December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, usually online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Collaboration Hybrid and Cloud; with the core exam 350-801 CLCOR, the CCNP Collaboration certification |

The seven sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Suite and Devices Configuration | 25 % | 11 to 17 |
| 2.0 Cloud Management | 10 % | 21 to 23 |
| 3.0 Suite and Devices Management | 25 % | 31 to 36 |
| 4.0 Suite and Device Administration | 10 % | 41 to 44 |
| 5.0 Hybrid and Migration to the Cloud | 10 % | 51 to 53 |
| 6.0 Security | 10 % | 61 to 64 |
| 7.0 APIs and Programmability | 10 % | 71 to 74 |

> **Exam trap.** The number 300-820 belonged to another exam, CLCEI, until February 2026. That exam was mostly about Expressway and mobile and remote access, and almost nothing of it remains. Look for the letters CLHCT on a book or a video, not only for the number.

Certidrill questions come in four types:

- one answer among four;
- several answers: "(Choose two.)" with five options, "(Choose three.)" with six;
- matching by drag and drop: items onto categories or definitions;
- ordering: configuration or process steps in sequence.

Every type is scored all or nothing, because Cisco publishes no partial credit. Cisco's performance-based items become exhibits here: a gateway configuration, a SIP message, a call record, a table of settings, a synchronization report, an API request or a short macro, then the question.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic announces the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Configure, Implement | 1.1–1.6, 5.1, 5.2, 6.1, 6.3 | A requirement, often a partial configuration | The missing setting, the prerequisite or the order of the steps |
| Troubleshoot, Diagnose | 2.1, 2.2, 3.1–3.5 | A symptom and an output | The cause, the next check or the fix |
| Describe | 4.1–4.3, 6.2, 7.1, 7.2 | A company and a need | The tool, the role, the service or the effect of a choice |
| Construct | 7.3 | A task and a part of an HTTP request | The method, the field, the token or the meaning of an answer |

Read an exhibit in this order:

1. Read the question first. Does it want a cause, a setting, a tool or a step?
2. Find who owns the function. The same service may depend on the identity provider, the company directory, Control Hub, a gateway on the premises or the mail system. A repair on the wrong side changes nothing.
3. Find who is affected: one user, one location, one direction of calls, or everybody.
4. Look for the value that contradicts the requirement.
5. Remove the options that describe a real function, but on another side or at another stage.

A short example. A regional hospital uses Webex Calling. Its clinic has a Survivability Gateway, a local router that takes over the phones when the cloud can't be reached. The internet connection of the clinic fails, and the administrator notes this:

```text
Site: clinic                       Internet connection: down
Phones registered to the Survivability Gateway: 18 of 18
Call from a clinic phone to another clinic phone: succeeds
Call from a clinic phone to +1 555 0142: fails
PSTN circuit or SIP trunk on the gateway: none
```

All the phones are registered to the gateway, and they call each other. The gateway and the phones therefore do their part. The last line decides: external calls in this mode need a local PSTN circuit or a SIP trunk, and the clinic has none. An option such as "synchronize the gateway with Control Hub again" names a real action, but the registered phones exclude it. An option about the dial plan in Control Hub acts in the cloud, which the clinic can't reach.

> **Exam trap.** A partial failure is evidence. When one user signs in and another doesn't, a common element, such as an expired certificate, is unlikely. When nobody can sign in, the settings of one user explain nothing.

> **Exam tip.** Webex pages change every month, so no question depends on a menu path, a price, a licence or a capacity limit. If a threshold matters, for example a delete threshold or a packet loss target, it is in the stem or in the exhibit.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

Read this table once now, then come back after each module.

| Don't confuse | With | Difference | Chapter |
| --- | --- | --- | --- |
| Single sign-on | Directory synchronization | The first checks who signs in; the second creates, updates and deactivates accounts | 11, 12 |
| Service provider certificate | Identity provider certificate | The first belongs to Webex and its renewal goes to the identity provider; the second takes the opposite way | 11 |
| Dry run | Full synchronization | A dry run only shows the changes; a full synchronization makes them | 12 |
| Registration-based trunk | Certificate-based trunk | Digest credentials, on CUBE only; or a certificate that contains the gateway's name, checked by TLS | 14, 15 |
| Hot desking | Hoteling | A hot desk only device has no number of its own until a user signs in; hoteling lets a user borrow a host phone while the main desk phone keeps its functions | 17 |
| Hunt group | Call queue | A hunt group rings its members by a pattern; a queue also holds the callers until an agent is free | 17 |
| Translation pattern | Dial plan | The first changes the dialed digits; the second sends matching numbers to a trunk or a route group | 33 |
| Domain verified | Domain claimed | Verified proves that you own the domain; claimed also reserves its new users for your organization | 42 |
| Cloud-Connected UC | Webex Calling | The first watches and manages on-premises clusters from Control Hub, and calls stay on them; the second moves call control to the cloud | 51 |
| Full administrator | Compliance officer | By default, only the second can read what users wrote | 22, 62 |
| Retention policy | Legal hold | The first deletes content after a period; the second keeps it for a legal case, even past that period | 62 |
| Integration | Service app | An integration acts for the user who authorized it; a service app has its own account, authorized by an administrator | 72 |
| Scope | Administrator role | A scope limits what a token may do; the role limits what the person behind it may do | 72 |
| 401 | 403 | The token is missing or invalid; or it is valid, but the action isn't allowed | 72 |

> **Exam trap.** "Encrypted" isn't one answer. The Webex cloud can work on content that it has the keys for. With Zero-Trust end-to-end encryption, only the participants have the keys: cloud recording, transcription and telephone callers are then not available. Hybrid Data Security is a third idea: the company runs the key service itself (chapters 62 to 64).

<!-- section: product-names -->
## Product names in December 2026

The exam topics were written in 2025, and Webex has renamed several things since. Certidrill uses the current names:

| Older name | Today |
| --- | --- |
| Webex Teams | Webex App; "Spark" survives only in addresses and API scopes |
| Alert Center | Notifications, in Control Hub |
| Customer Experience Essentials | Webex Calling Customer Assist |
| Master key (Hybrid Data Security) | Main key |
| Azure Active Directory | Microsoft Entra ID |
| Cisco Webex gallery application for Entra ID (SCIM 1.1) | Still works, called legacy; new setups use SCIM 2.0 or the Entra ID Wizard App |
| Hybrid Call Service | Retired in 2021 |
| Cloud Connected UC, Room OS (exam topics) | Written Cloud-Connected UC and RoomOS by Webex: the same products |

Expressway, Jabber, Meeting Server, Video Mesh and Dedicated Instance exist, but they don't appear in the exam topics. This course names them only when a contrast helps.

<!-- section: study-plan -->
## A study plan that works

1. Check your base first. If "dial peer", "calling search space" or "SIP 200 OK" needs an explanation, begin with the CLCOR course. This one recalls a rule in a line, then moves to the setting, the check and the failure.
2. Give half of your time to sections 1.0 and 3.0: together, they are 50 % of the exam. Study them as pairs. Configure a trunk in chapters 14 and 15, then break it in chapter 34. Configure a feature in chapter 17, then find why its calls go elsewhere in chapter 32.
3. For each service, write four lines: who owns it, its prerequisite, the test that proves it works, and what the user sees when it fails. This sheet is the best summary of the course.
4. Draw the path of three things: a sign-in (chapter 11), a call toward the premises (chapter 33) and a message with its key (chapter 63). Many wrong options are misplaced steps of one of these paths.
5. Practise what you can in a Webex test organization. Without one, read configurations and reports line by line until each line has a meaning.
6. Don't neglect section 7.0. It weighs as much as security, and its questions are precise: a method, a field, a status code. Write ten requests by hand.
7. After each module, take a mock exam. For every question, even a correct one, say why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions that you haven't seen before.

Watch the clock. With 55 to 65 questions in 90 minutes, you have about a minute and a half for each. "Describe" questions are short: answer them quickly, and keep the time for gateway configurations and call records.

> **Exam tip.** If you come from on-premises collaboration, watch your reflexes. In the cloud, you can't restart the call control or read its traces. The evidence is in Control Hub, in the call history, on the gateway and on the user's own device.

<!-- section: key-points -->
## Key points

- 300-820 CLHCT v2.0: 90 minutes, English only, pass or fail, no published question count or passing score.
- Configuration (1.0) and management (3.0) weigh 25 % each; the five other sections weigh 10 % each.
- Material for the old 300-820 CLCEI doesn't prepare you for this exam.
- First find which side owns the function: identity provider, directory, Control Hub, gateway or mail system.
- Ask who is affected: one user, one location or everybody. The answer removes half of the options.
- Thresholds are given in the question; menu paths, prices and licences never decide.
- CLCOR knowledge is assumed: strengthen it before you start.
