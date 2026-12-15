ENARSI is a concentration exam of CCNP Enterprise. It assumes the knowledge of the core exam (ENCOR) and checks that you can implement and, above all, **troubleshoot** advanced routing and infrastructure services on IOS XE: read a configuration, a routing table or a `debug` output, find the one detail that breaks the requirement and choose the fix. This chapter explains the format, how to read troubleshooting stems and exhibits, the answers the exam sets against each other, the names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Enterprise Advanced Routing and Services v1.1 (300-410 ENARSI) |
| Version | v1.1; Cisco revised the topics text in 2025 without changing the version, and announced no later version as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300 or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Enterprise Advanced Infrastructure Implementation; with the core exam 350-401 ENCOR, the CCNP Enterprise certification |

The four sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Layer 3 Technologies | 35 % | 11 to 19 |
| 2.0 VPN Technologies | 20 % | 21 to 23 |
| 3.0 Infrastructure Security | 20 % | 31 to 34 |
| 4.0 Infrastructure Services | 25 % | 41 to 46 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering (configuration or troubleshooting steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: a running-configuration extract, a `show` or `debug` output, syslog lines, a routing, NHRP or BFD table, then the question.

> **Exam tip.** The 2025 revision of the topics added telemetry (4.3) and IPFIX (4.6), removed NetFlow v5, and renamed Cisco DNA Center to Cisco Catalyst Center (4.7). Cisco's exam description also mentions "infrastructure automation", but no section or topic covers it: Certidrill writes nothing for it.

<!-- section: reading-questions -->
## Reading a troubleshooting question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Troubleshoot | 1.1–1.5, 1.9–1.11, 3.1–3.3, 4.1–4.7 | A symptom and an exhibit | The cause, the fix, or the command that proves the cause |
| Configure and verify | 1.6 PBR, 1.7 VRF-Lite, 2.3 DMVPN | A requirement and a partial configuration | The missing or wrong command, its mode, the verification command |
| Describe | 1.8 BFD, 2.1 MPLS, 2.2 MPLS Layer 3 VPN, 3.4 IPv6 First Hop security | A design question or a short situation | The role, the behaviour, the difference between two mechanisms |

Read a troubleshooting exhibit in this order:

1. Read the question: a cause, a fix, a command, a path?
2. Note the hard facts of the stem: devices, addresses, AS numbers, areas, VRFs, what works and what does not.
3. Find the stage that fails: neighbor, route in the database, route in the routing table, forwarding, return path. Each stage has its own `show` command.
4. In the output, look for the value that contradicts the requirement: a state stuck before the final one, a missing keyword, a mismatched parameter, a distance or metric that explains the choice.
5. Eliminate options that are real commands but act on the wrong router, direction (`in` or `out`), VRF or address family.

Professional-level distractors are real commands that fail one stated detail. Two options often differ by one word (`default`, `vrf`, `in`, `subnets`, `include-connected`), and that word decides.

> **Exam trap.** A fix must solve the stated problem without breaking a stated requirement. "Disable split horizon everywhere" or "raise the administrative distance of OSPF" may restore one route and break another; the correct option is usually the narrowest change on the right router.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Administrative distance | Metric | AD chooses between sources offering the same prefix; the metric chooses between paths inside one protocol; longest match beats both |
| `deny` in a redistribution route map | `deny` in a PBR route map | Not redistributed; routed normally (PBR never drops by itself) |
| `set ip next-hop` | `set ip default next-hop` | Policy first; routing table first, policy only when there is no explicit route |
| Tags | AD changes | Tags stop routes from returning to their source domain; AD changes decide which source a boundary router installs |
| OSPF `area range` | OSPF `summary-address` | ABR, inter-area (type 3) routes; ASBR, external (type 5 or 7) routes |
| OSPF `distribute-list in` | An LSA filter | It filters only the local routing table; LSAs are still flooded |
| VRF-Lite | MPLS Layer 3 VPN | One subinterface per VRF on every hop, no labels; a provider core with labels and MP-BGP carrying VRF routes |
| Route distinguisher (RD) | Route target (RT) | The RD makes overlapping VPN prefixes unique in MP-BGP; the RT controls which VRFs import and export them |
| BFD | Routing protocol hellos | BFD detects a failed path in milliseconds and notifies; the routing protocol still forms the adjacency and reroutes |
| EIGRP successor | Feasible successor | The best path in use; a backup whose reported distance is lower than the feasible distance, used without a query |
| OSPF stub area | NSSA | No external routes at all; external routes allowed from an ASBR inside the area as type 7 LSAs |
| `soft-reconfiguration inbound` | Route refresh | Keeps an unmodified copy of the neighbor's updates in memory; asks the neighbor to resend its updates, no extra memory |
| uRPF strict mode | uRPF loose mode | The source must be reachable through the receiving interface; any route to the source is enough |
| RA guard | DHCPv6 guard | Blocks router advertisements from ports not allowed to send them; blocks DHCPv6 server and relay replies from ports not allowed to send them |
| TACACS+ | RADIUS | TCP, whole body encrypted, authorization separate from authentication; UDP, only the password encrypted, authentication and authorization combined |

<!-- section: product-names -->
## Version notes and product names

ENARSI is about protocols and IOS XE features, so it names only one product: Cisco Catalyst Center, whose Assurance feature is topic 4.7. Older books and labs say Cisco DNA Center; the topics now write "Cisco Catalyst Center Assurance (formerly Cisco DNA Center)". A retired name is history, never a correct answer.

Out of scope, even though older material may include them: NetFlow v5 (removed in 2025), Catalyst SD-WAN (another concentration exam), DMVPN with several hubs (2.3 says "single hub"), and the BGP features that 1.11.d excludes: multiple route reflectors, confederations and dynamic peers.

<!-- section: study-plan -->
## A study plan that works

1. Read the Layer 3 module first (35 %): route maps, redistribution and summarization (chapters 11 and 12) reappear in EIGRP, OSPF, BGP and DMVPN questions.
2. Build each chapter's topology in Cisco Modeling Labs or on real IOS XE devices, then break it on purpose: wrong area, missing `vrf`, missing seed metric, `deny` entry in the wrong place. Note the symptom each fault produces and the `show` command that reveals it.
3. Type every configuration with its prompt, and learn which mode accepts each command (`config-router`, `config-router-af`, `config-route-map`, `config-if`).
4. For each protocol, learn the troubleshooting order: interface and addressing, neighbors, database, routing table, forwarding, return path.
5. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes on questions you haven't seen before.
