SNCF is the firewall concentration exam of CCNP Security. It assumes the firewall knowledge of the core exam (350-701 SCOR) and checks that you can deploy Secure Firewall Threat Defense, configure it from Secure Firewall Management Center, find out why a packet is dropped, and connect the firewall to the rest of the security stack. Version 1.2 is a minor update of v1.1: same four sections, same weights, a few topics added and removed. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Securing Networks with Cisco Firewalls v1.2 (300-710 SNCF) |
| Version | v1.2 since August 27, 2026 (v1.1 last test date August 26, 2026); no later version announced in December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300 or Cisco Learning Credits; English (some Cisco pages also list Japanese; Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Securing Networks with Cisco Firewalls; with the core exam 350-701 SCOR, the CCNP Security certification |

The four sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Deployment | 30 % | 11 to 16 |
| 2.0 Configuration | 30 % | 21 to 29, then 210 to 212 |
| 3.0 Management and Troubleshooting | 25 % | 31 to 35 |
| 4.0 Integration | 15 % | 41 to 44 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (configuration or troubleshooting steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: an access control, prefilter or NAT rule table, an event, an interface table, or Threat Defense CLI output such as `show failover`, `show route`, `packet-tracer` or `capture`, then the question.

> **Exam tip.** v1.2 added the Splunk integration and AI-driven threat intelligence (4.8), firewall engine debug (3.3.c) and System Support Trace (3.3.d), and names network analysis policy, health policy, zero trust network access, unified events and the network map. It removed Cisco Defense Orchestrator, and SecureX became Cisco XDR. Intrusion, file, decryption and prefilter policies are no longer listed one by one in topic 2.2, but the wording is "such as": they are still part of the packet flow you must know.

<!-- section: which-version -->
## Which software version to study

The exam topics name no release. Cisco's exam author advises working with version 10, so this course follows the 10.x guides. Many production networks still run 7.x: on December 18, 2026 Cisco's compatibility guide gave 7.6.6 as the suggested release. Two consequences:

- **Menus moved in 10.0.** Learn what a setting does and which policy or object holds it, rather than the path to its page. When this course gives a path, it is only a help.
- **Snort 3 is the only engine to study.** Version 7.6.0 is the last major version that supports Snort 2.

The configuration lives in the Management Center. The device CLI is for looking and testing (`show`, `packet-tracer`, `capture`, `system support`), plus a few setup commands such as `configure firewall`. An answer that types configuration commands on a managed device is usually wrong, and so is one that forgets to **deploy** the change.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Implement | 1.1–1.3, 4.3 | A network and a requirement (no readdressing, two ISPs, a third-party feed) | The mode, interface type, redundancy option or source that fits, and its prerequisite |
| Configure | 2.1–2.5, 3.2, 4.1, 4.2 | A requirement, often with a partial policy | The missing rule, action, object or setting, or the order of the steps |
| Troubleshoot, analyze | 3.1, 3.3, 3.4 | A symptom with CLI output or an event | The cause, the next tool to use, or the rule that matched |
| Describe | 1.4, 2.6, 3.5, 4.4–4.8 | A short situation | The manager, engine or integration that does the job |

Read an exhibit in this order:

1. Read the question first: a cause, a fix, a tool, a verdict?
2. Note the hard facts of the stem: firewall mode, interface type, registered or not, what must keep working, what must not change.
3. Walk the packet the way the device does: prefilter first, then Security Intelligence and decryption, then the access control rules from top to bottom, then the intrusion and file policies attached to the rule that matched.
4. In CLI output, look for the line that contradicts the expected design: `Tap mode is on`, a route that is missing, an interface that is down.
5. Eliminate options that are real features but fail one stated detail: a routed-mode feature on a transparent firewall, a blocking action on a passive interface.

Professional-level distractors are rarely absurd. Two options often differ by a single word (Fastpath or Trust, active or passive, tap or inline), and that word decides.

> **Exam trap.** Read what the stem forbids before what it wants. "Without changing the IP addressing", "without any risk of dropping traffic" or "without exempting the traffic from Security Intelligence" each eliminate two options before you compare features.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Transparent firewall mode | Inline set | A full firewall with bridge groups and BVIs; an IPS-only pair of interfaces, available in both firewall modes |
| Passive interface | Inline set in tap mode | A copy sent by a switch SPAN or mirror port; the device is in the path and analyzes its own copy. Neither can drop |
| Snort fail open | Hardware bypass | Traffic passes uninspected when the Snort process is down or busy; the interface pair is bridged when the device crashes or loses power |
| High availability (failover) | Clustering | An active unit and a standby unit; several nodes that act as one device, for more throughput and redundancy |
| Failover link | State link | Unit state, hello messages and configuration replication; connection state for stateful failover |
| Spanned EtherChannel | Individual interfaces (cluster) | Routed and transparent firewall modes; routed interfaces only |
| ECMP zone | Security zone | Groups interfaces so that equal-cost routes can use them; groups interfaces so that policies can match them |
| Prefilter **Fastpath** | Access control **Trust** | Bypasses all further inspection and handling; exempts from intrusion inspection and discovery only |
| Prefilter **Analyze** | Access control **Allow** | Hands the traffic to access control; permits it, with the intrusion and file policies of the rule |
| Auto NAT | Manual NAT | A parameter of a network object, section 2 of the NAT table; one rule for source and destination, section 1 by default (or section 3) |
| Passive authentication | Active authentication | Learns the user from another source (ISE, passive identity agent, TS Agent); the user logs in through captive portal or remote access VPN |
| **Malware Cloud Lookup** | **Block Malware** | Obtains and logs the disposition, the file passes; blocks files that are threats |
| Packet Tracer | Capture with trace | Injects a virtual packet that you describe; shows what happened to real packets |

> **Exam trap.** Remote access VPN is an **active** authentication source in Cisco's identity policy chapter, although no captive portal appears: the user typed credentials to open the tunnel.

<!-- section: product-names -->
## Product names in December 2026

SNCF v1.2 and Certidrill use the current names. Older material uses names that are now history:

| Older name | Current name |
| --- | --- |
| Firepower Threat Defense (FTD) | Cisco Secure Firewall Threat Defense, or Firewall Threat Defense |
| Firepower Management Center (FMC) | Cisco Secure Firewall Management Center |
| AMP for Firepower, AMP for Networks | Malware Defense |
| AMP for Endpoints | Cisco Secure Endpoint |
| Threat Grid | Cisco Secure Malware Analytics |
| AnyConnect | Cisco Secure Client |
| SecureX | Retired in July 2024; investigations are done in Cisco XDR |
| Secure Firewall App for Splunk | End of life in July 2024; Cisco Security Cloud app |
| Cisco Defense Orchestrator | Cisco Security Cloud Control Firewall Management |

FTD and FMC are still everyday abbreviations, and Certidrill names devices `FTD1` and `FMC1`. The exam topics say Security Cloud Control Firewall Management was "formerly Cloud-delivered Firewall Management Center", while Cisco's guides call the renamed product Cisco Defense Orchestrator and keep "Cloud-Delivered Firewall Management Center" for the manager inside it. Know both; Certidrill never tests which name replaced which.

<!-- section: study-plan -->
## A study plan that works

1. Start with module 1 (30 %): firewall modes, IPS-only interfaces, EtherChannels, ECMP, tracking, failover and clustering. Most questions are requirement-to-design matches with one disqualifying limit.
2. Learn the packet flow in chapter 22 before the other policy chapters. Each policy then has a place, and "why did this rule not match?" becomes a question of order.
3. Build a lab with a Management Center and one virtual device. For each policy: create it, deploy it, send traffic, find the event, then break it on purpose.
4. Repeat every troubleshooting case with more than one tool: connection events, Packet Tracer, capture with trace, engine debug. Know what each one can't tell you.
5. Keep module 4 (15 %) for the end. Most of its topics say "Describe": what the integration does, what it needs, what flows in which direction.
6. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
7. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- 300-710 SNCF v1.2: 90 minutes, performance-based, multiple choice and drag-and-drop, pass or fail; US$300; valid 3 years.
- Passing earns Cisco Certified Specialist – Securing Networks with Cisco Firewalls; with 350-701 SCOR, CCNP Security.
- Weights: Deployment 30 %, Configuration 30 %, Management and Troubleshooting 25 %, Integration 15 %.
- New in v1.2: Splunk and AI-driven threat intelligence, firewall engine debug, System Support Trace. Gone: Cisco Defense Orchestrator and SecureX.
- Study version 10.x and Snort 3; learn what settings do, not menu paths. Changes made in the Management Center need a deployment.
- Prefilter comes before Security Intelligence, which comes before the access control rules.
- Use current names: Threat Defense, Management Center, Malware Defense, Secure Endpoint, Cisco XDR, Security Cloud Control.
