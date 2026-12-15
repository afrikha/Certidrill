ENSDWI is the Catalyst SD-WAN concentration exam of CCNP Enterprise. It assumes the SD-WAN overview of the core exam (ENCOR) and checks that you can deploy and operate a Cisco Catalyst SD-WAN overlay. You need to know which component does what, how devices join, how OMP, TLOCs and policies steer traffic, and how security, QoS and operations work from the SD-WAN Manager. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Catalyst SD-WAN Solutions v1.2 (300-415 ENSDWI) |
| Version | v1.2. Cisco revised the topics text in 2025 without changing the version, and no later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300; English and Japanese (Certidrill: English only) |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Enterprise SD-WAN Implementation. With the core exam 350-401 ENCOR, it also earns CCNP Enterprise |

The six sections of the exam topics have different weights:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Architecture | 20 % | 11 to 14 |
| 2.0 Controller Deployment | 15 % | 21 and 22 |
| 3.0 Router Deployment | 20 % | 31 to 36 |
| 4.0 Policies | 20 % | 41 to 45 |
| 5.0 Security and Quality of Service | 15 % | 51 to 54 |
| 6.0 Management and Operations | 10 % | 61 and 62 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items become exhibits in Certidrill: a configuration extract, a policy definition, a `show sdwan` output, or a description of an SD-WAN Manager screen, followed by the question.

> **Exam tip.** The 2025 revision renamed the products (SD-WAN Validator, Manager and Controller) and added a few items to existing topics. These are policy groups (3.7), VPN membership (4.3.a), AI-driven Predictive Path Recommendations (4.4), next-generation firewall (5.5.f) and troubleshooting from SD-WAN Manager (6.1). The domains and their weights didn't change.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1–1.3, 2.1, 2.2, 3.1, 3.6, 3.7, 5.2, 5.3, 5.5, 6.1, 6.3, 6.4 | A design question or a short situation | The component, the role, the difference between two mechanisms |
| Configure | 2.3, 3.2–3.5, 4.1–4.5, 5.1, 5.4, 6.2 | A requirement and a partial template, policy or CLI | The missing or wrong field, sequence, match, action or command |
| Troubleshoot | 2.4 control plane connectivity | A symptom and an output | The cause (certificate, allow list, organization name, clock, NAT, port) and the fix |

Read a configuration or policy question in this order:

1. Read the question: a cause, a fix, a field, a component?
2. Note the facts of the stem: site IDs, system IPs, colors, VPNs, which device is the hub, what works and what doesn't.
3. Place the problem in a plane. Onboarding is the Validator, configuration is the Manager, routes and policy are the Controller, and tunnels and forwarding are the Edge routers.
4. For a policy, check the type (control, data, application-aware routing), where it applies (which site list, VPN list and direction), the match, the action, and the default action at the end.
5. Eliminate options that are real settings but act on the wrong component, direction, VPN or color.

Professional-level distractors are real features that fail one stated detail. Two options often differ by one word, such as `in` or `out`, `restrict`, `private` or `public`, or a site list, and that word decides.

> **Exam trap.** A route or TLOC that matches no sequence of a centralized control policy is rejected, and a packet that matches no sequence of a data policy is dropped, unless the policy sets `default-action accept`. A policy that matches only the traffic it wants to change can silently block everything else.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| SD-WAN Validator | SD-WAN Controller | Onboarding, authentication and NAT discovery, with a public IP address; OMP, routes, keys and policy |
| SD-WAN Manager | SD-WAN Controller | Builds and pushes configuration and policy; enforces centralized policy and reflects routes |
| Centralized policy | Localized policy | Defined in the Manager and applied by the Controller to OMP or sent to routers; configured on the router itself (ACLs, QoS, route policy) |
| Control policy | Data policy | Changes OMP routes and TLOCs (topology); acts on packets (steering, filtering, NAT) |
| Application-aware routing | Data policy | Chooses a tunnel that meets an SLA class measured by BFD; forces a path whatever its quality |
| OMP route preference | TLOC preference | Ranks prefixes from different sites; ranks the transports to one site |
| TLOC preference | TLOC weight | Picks the preferred TLOC; shares traffic among TLOCs of equal preference |
| Private color | Public color | Peers use private addresses when both ends are private; public addresses otherwise |
| `restrict` | `carrier` | Allows tunnels only to the same color; chooses private or public address between private colors behind NAT |
| VPN 0 | VPN 512 | Transport, where tunnels and control connections terminate; out-of-band management, not carried by OMP |
| BFD hello | Control connection hello | Times data tunnels between routers (`bfd color`); times DTLS or TLS connections to control components (`tunnel-interface`) |
| IPsec | GRE encapsulation | Encrypted, works through most NAT types; unencrypted, one-to-one NAT only |
| PnP | ZTP | IOS XE devices, through the PnP Connect portal; vEdge devices, history |
| Feature templates | Configuration groups | Feature templates combined into a device template; feature profiles grouped into a configuration group (chapter 36) |
| Border router | Transport gateway | Joins an access region to the core region in Multi-Region Fabric; re-originates routes so sites without direct reachability can connect |

<!-- section: product-names -->
## Version notes and product names

Write and answer with the current names. Cisco renamed the components, but many keywords, commands and outputs keep the old ones.

| Current name | Formerly | Where the old name survives |
| --- | --- | --- |
| Cisco Catalyst SD-WAN | Cisco SD-WAN, Viptela | Topic 3.6 still says "Cisco SD-WAN" |
| SD-WAN Validator | vBond | The `vbond` command |
| SD-WAN Manager | vManage | `vmanage-connection-preference` |
| SD-WAN Controller | vSmart | `vsmart` as the peer type in outputs |
| Catalyst SD-WAN Analytics | vAnalytics | Older guides |
| Multi-Region Fabric | Hierarchical SD-WAN | Older guides and releases |
| Cisco Catalyst SD-WAN portal | Self-Service Portal | Cloud-hosted control components |

A retired name is history, never a correct answer. The course is written for Cisco Catalyst SD-WAN Release 26.x. Where no 26.x guide exists, it uses the IOS XE Catalyst SD-WAN 17.x and Control Components 20.x guides. vEdge routers (Viptela OS) appear only as history: they are end of sale, and IOS XE Catalyst SD-WAN devices replace them. For cloud security, the Catalyst SD-WAN guides document both Cisco Umbrella and Cisco Secure Access. The course names each as the guides do, and no answer depends on choosing between the two names.

Out of scope, even though nearby material includes them: generic OSPF, BGP and EIGRP behavior (ENARSI), the ENCOR-level overview when it is the only thing asked, Meraki SD-WAN, and other vendors.

<!-- section: study-plan -->
## A study plan that works

1. Read the Architecture module first (chapters 11 to 14). Every later question assumes you know which plane and component is involved.
2. Build a lab, for example in Cisco Modeling Labs: one Validator, one Manager, one or two Controllers and three Edge routers on two transports. Onboard the routers yourself, then break things on purpose: a wrong organization name, a router missing from the allow list, a wrong clock, a private color behind NAT. Note what `show sdwan control connections` and the Manager show for each fault.
3. For every policy chapter, write the policy, predict its effect, then check it with `show sdwan omp routes` or the Manager's monitoring screens. Learn which component applies each policy type and in which direction.
4. Learn the defaults the exam relies on: BFD hello and multiplier, OMP graceful restart, port 12346 and port hopping, TLOC preference and weight, `vmanage-connection-preference`, the anti-replay window, and the policy default action.
5. After each module, take a mock exam. For every question, including the ones you got right, explain why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
