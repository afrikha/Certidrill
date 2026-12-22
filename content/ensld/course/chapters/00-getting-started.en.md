ENSLD is the design exam of CCNP Enterprise. It assumes that you know how the protocols work (ENCOR) and asks which design meets a customer's requirements, what a proposed design will do when something fails, and what it costs. Commands matter only when they reveal a design fault. This chapter explains the format, the design method used in every chapter, how to read the questions, the answers the exam sets against each other, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing Cisco Enterprise Networks v1.1 (300-420 ENSLD) |
| Version | v1.1. Cisco revised the topics text in 2025 without changing the version, and no later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300 or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Enterprise Design. With the core exam 350-401 ENCOR, it also earns CCNP Enterprise |

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Advanced Addressing and Routing Solutions | 25 % | 11 to 17 |
| 2.0 Advanced Enterprise Campus Networks | 25 % | 21 to 27 |
| 3.0 WAN for Enterprise Networks | 20 % | 31 to 35 |
| 4.0 Network Services | 20 % | 41 to 44 |
| 5.0 Automation and Artificial Intelligence | 10 % | 51 to 53 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering. Cisco publishes no partial credit, so every type is scored all or nothing. Exhibits are requirement lists, site and link inventories, addressing tables, traffic matrices and, sometimes, a short IOS XE extract.

> **Exam tip.** The 2025 revision added BGP confederations (1.5.d), NSF and NSR (2.1.c) and multicast service reflection (4.5), and renamed section 5.0. Despite that name, no topic in section 5.0 is about AI. Another PDF from 2023, also called v1.1, is still online without these items.

<!-- section: design-method -->
## The design method: requirements, constraints, trade-offs, failure domains

A design is a set of choices that can be justified against a written need. Work in this order, in the exam and on a project:

1. **Requirements**: what the network must do, in measurable terms. "Highly available" is not a requirement; "a WAN link failure interrupts voice for less than one second" is.
2. **Constraints**: what you may not change, such as budget, staff skills, existing equipment, a second vendor, regulation, or a carrier with one duct into the building.
3. **Options**: two or three real designs, not one design and two straw men.
4. **Trade-offs**: what each option costs in money, complexity, convergence time or scale.
5. **Failure domains**: for each option, which users notice when a link, a device, a site or a provider fails, and how far the event spreads.
6. **Choice**: the simplest option that meets every requirement. Extra capability that nobody asked for is a cost.

| Requirement in the text | Design levers | Typical price |
| --- | --- | --- |
| Limit how far a failure spreads | Hierarchy, summarization, areas, stub routers, smaller Layer 2 domains | Less routing detail, possible suboptimal paths |
| Survive one failure | Redundant devices and links on separate physical paths | Money, more states to test |
| Converge fast | Precomputed alternate paths, fast failure detection (BFD), equal-cost links | Processing load, false alarms if timers are too aggressive |
| Grow without redesign | Modular blocks, reserved address space, route reflectors, hubs | Capacity paid for before it is used |
| Keep groups apart | VRFs, virtual networks, security groups, firewalls | More tables and policies to operate |
| Operate with a small team | Fewer protocols, repeated templates, provider-managed services | Less control over detail |

**Redundancy counts only if the failures are independent.** Two paths that are each available 99.9 % of the time give 99.9999 % in parallel, because both must fail together (0.001 × 0.001). If both circuits share a duct, a building entry or a power feed, the real figure falls back toward that of the shared element. In series the effect is the opposite: two 99.9 % devices that must both work give about 99.8 %.

**Worked example.** A regional hospital has 12 clinics, each with one MPLS circuit. Requirements: a clinic keeps access to patient records when any single carrier fails; new cost per clinic stays below that of a second MPLS circuit; the two-person network team manages one routing policy.

| Option | Verdict |
| --- | --- |
| Second circuit from the same carrier | Fails the first requirement: a carrier outage takes both |
| MPLS circuit from a second carrier | Survives the outage, but fails the cost limit |
| Internet or 5G from a different provider, configured by hand on each router with static failover | Survives and is cheap, but leaves 12 separate configurations: fails the third requirement |
| Internet or 5G from a different provider, in an SD-WAN overlay with one central policy | Meets all three |

The answer isn't "SD-WAN is better". It is the only option that fails no stated requirement, and with a different list the second one could win.

<!-- section: reading-questions -->
## Reading a question

| Verb in the topic | Topics | What the question asks |
| --- | --- | --- |
| Create, Design | 1.1–1.5, 2.1–2.3, 3.2, 3.3, 4.2, 4.3, 4.5 | The design that meets a list of requirements, or the flaw in a proposed one |
| Determine, Select | 1.6, 4.1 | The strategy that fits the constraints |
| Describe, Differentiate | 2.4, 2.5, 3.1, 3.4, 3.5, 4.4, 5.1–5.6 | The role of a component, a design consideration, the difference between two technologies |

1. Read the last sentence first: the best design, the flaw, the consequence of a failure, the next step?
2. List the requirements and constraints of the stem one by one. Numbers count: sites, prefixes, milliseconds, link speeds, staff.
3. Test every option against **each** item of the list. One failure eliminates it, however modern it looks.
4. If two options remain, look for the constraint you haven't used yet. It is usually there to separate them.
5. Mentally fail a link and a device in the option you chose, and check the return path too.

| Words in the stem | Think of |
| --- | --- |
| "a flapping link in one region must not affect the others" | Summarization at the region boundary |
| "remote routers with little memory" | Default route only, stub routers or stub areas |
| "multivendor" | Open standards: OSPF, IS-IS, BGP, standard YANG models |
| "without assistance from neighboring devices" | NSR, not NSF |
| "encrypt over the private WAN and keep the original IP addresses visible" | GET VPN |
| "the receivers know the source" | Source-Specific Multicast |

> **Exam trap.** Distractors are sound designs for a different customer. An option isn't wrong because it is bad engineering; it is wrong because it breaks one sentence of the stem. Never choose on "best practice" alone.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| EIGRP stub | EIGRP summarization | Tells neighbors not to query this router; hides detail so that queries are answered at once one hop beyond the summary |
| IS-IS overload bit | IS-IS attached bit | "Don't send transit traffic through me"; "I can reach other areas" |
| Route reflectors | BGP confederations | Reflect iBGP routes to clients inside one AS; split the AS into member ASes. Both remove the full iBGP mesh |
| LOCAL_PREF | AS-path prepending, MED | Chooses how traffic leaves your AS; tries to influence how it enters |
| NSF with graceful restart | NSR | Needs neighbors that help the restart; keeps protocol state internally, so neighbors needn't take part |
| HSRP or VRRP | StackWise Virtual | Two devices share a virtual gateway address; two switches act as one logical switch |
| Macro-segmentation | Micro-segmentation | Virtual networks (VRFs) separate routing tables; security groups filter inside a virtual network |
| Layer 3 VPN | Layer 2 VPN | Your router peers with the provider, which carries your routes; the provider carries frames and you keep the routing |
| GET VPN | DMVPN | No tunnels, original IP header kept, private WAN; GRE tunnels with dynamic spoke-to-spoke, usable over the internet |
| SD-WAN Validator | SD-WAN Controller | Authenticates and introduces components; distributes routes and policy |
| Shaping | Policing | Queues excess traffic, outbound only; drops or re-marks it, inbound or outbound |
| DiffServ | IntServ | Treats marked classes hop by hop; reserves resources with state per flow in the routers |
| SSM | Bidirectional PIM | Source trees with no rendezvous point; one shared tree with no per-source state, for many-to-many |
| NETCONF | RESTCONF | Locks, candidate configuration and confirmed commit where supported; simple HTTP operations, one request at a time |
| Periodic telemetry | On-change telemetry | A value at every interval; an update only when the value changes |

<!-- section: product-names -->
## Product names

| Current name | Formerly |
| --- | --- |
| Cisco Catalyst SD-WAN | Cisco SD-WAN (still printed in topics 3.4 and 3.5) |
| SD-WAN Validator, SD-WAN Controller, SD-WAN Manager | vBond, vSmart, vManage |
| Cisco Catalyst Center | Cisco DNA Center |
| StackWise Virtual on Catalyst 9000 | VSS on earlier platforms |
| Cisco 8000 Series Secure Routers, Catalyst 8000 Edge Platforms | ISR 4000 as the branch router |

A retired name is history, never a correct answer. Out of scope: configuration syntax and troubleshooting for their own sake (ENARSI, ENSDWI), AI, and facts tied to one software release.

<!-- section: study-plan -->
## A study plan that works

1. Start with chapters 11 to 13. Summarization, stub routers and failure domains come back in every later module.
2. For each technology, write one line for each question: which requirement does it meet, what are its limits, what does it cost, how does it fail?
3. Redraw each worked example with one requirement changed, then decide whether the answer changes.
4. Practice addressing arithmetic until you can check block alignment and IPv6 prefix capacity without a calculator.
5. After each module, take a mock exam. For every question, name the requirement that eliminates each wrong option. If you can't, reread the section.
6. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
