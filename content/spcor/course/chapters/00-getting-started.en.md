SPCOR is the core exam of CCNP Service Provider: it covers the networks that carry other people's traffic. It assumes that you know networking at CCNA level. Nothing in this course assumes that you have ever used IOS XR, MPLS, BGP or IS-IS. The exam covers many subjects, but a small set of questions returns everywhere: which router keeps this information, who distributes it, and on which system am I? This chapter explains the format, how to read stems and exhibits, the answers that the exam sets against each other, the current names and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Operating Cisco Service Provider Network Core Technologies v1.1 (350-501 SPCOR) |
| Version | v1.1 since September 20, 2024, the only version; no later one announced in December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | No list published; Cisco mentions performance-based testing |
| Result | Pass or fail, online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$400 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist - Service Provider Core; the core exam of CCNP Service Provider and the qualifying exam of CCIE Service Provider |

For CCNP Service Provider, you add one concentration exam: 300-510 SPRI (routing), 300-515 SPVI (VPN services) or 300-540 SPCNI.

The five sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Architecture | 15 % | 11 to 19 |
| 2.0 Networking | 30 % | 21 to 29, then 210 to 213 |
| 3.0 MPLS and Segment Routing | 20 % | 31 to 37 |
| 4.0 Services | 20 % | 41 to 49 |
| 5.0 Automation and Assurance | 15 % | 51 to 55 |

Cisco calls its list "general guidelines": related topics may also appear.

Certidrill questions come in four types:

- one answer among four;
- several answers: "(Choose two.)" with five options, "(Choose three.)" with six;
- matching by drag and drop: items onto categories or definitions;
- ordering: configuration or process steps in sequence.

Every type is scored all or nothing, because Cisco publishes no partial credit. Performance-based items become exhibits here: an IOS XR or IOS XE configuration, a `show` output, a route policy, a table of links and metrics, or a short script, then the question.

> **Exam trap.** A Cisco course is named "SPCOR v1.2". This is the version of the course, not of the exam. Older books for exam v1.0 also miss SRv6, Flexible Algorithm, MACsec, BGP PIC, routed optical networking and Secure ZTP, and they teach OpenStack, Chef and Puppet, which left the topics.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic announces the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1–1.4, 1.6, 2.3, 2.7, 3.2, 3.3, 4.1, 5.1, 5.3–5.6 | A requirement or a short situation | The behavior, the role, the right technology |
| Configure, Implement | 1.5, 1.7, 2.1, 2.2, 2.4, 2.5, 2.8, 3.1, 4.2–4.5, 5.7–5.10 | A requirement, often a partial configuration | The missing line, the effect of a line, the output that proves it |
| Troubleshoot | 2.6 | A symptom and outputs of two routers | The cause or the fix |
| Interpret | 5.2 | A script and an API exchange | What the script does to the device |

So segment routing, traffic engineering, EVPN and Inter-AS VPN are asked as behavior and choices, while LDP, L3VPN and multicast can be asked as configuration.

Read an exhibit in this order:

1. Read the question first. Does it want a cause, a line, a path or a value?
2. Find the system. The prompt `RP/0/RP0/CPU0:R1#` is IOS XR; `R1#` is IOS XE.
3. Name the role of the router: CE, PE, P, border router, route reflector or headend.
4. Separate the layers: the interface, the IGP, the labels, BGP, then the service. A fault in one layer shows in all the layers above it.
5. Look for the value that differs between the two sides, or that contradicts the requirement.

A short example. PE1 and PE2 belong to one provider. A customer's northern site can't reach the southern one. The engineer collects these facts:

```text
Check on PE1                              Result
IGP route to the loopback of PE2          present
Label for the loopback of PE2             present
BGP session with PE2, VPN address family  established
Route target exported by PE2              64496:20
Route target imported by the VRF on PE1   64496:10
```

You will learn these words in chapter 41, but the logic is already visible. The first three lines say that the transport and the session work. The last two should match and don't, so PE1 ignores the route. An option such as "enable LDP toward the core" names a real action, but the exhibit shows that a label exists.

> **Exam tip.** When a calculation is needed (a metric, a label from a block and an index, a bandwidth pool), every figure is in the stem or the exhibit. Write the sum down instead of doing it in your head.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

Read this table once now, then come back after each module: a line that you can explain with an example is a line that you know.

| Don't confuse | With | Difference | Chapter |
| --- | --- | --- | --- |
| Transport label | Service label | The first leads to the PE; the second identifies the customer's service there | 11 |
| `commit` | `install commit` | The first applies a configuration; the second keeps active software after a reload | 12 |
| Fronthaul | Backhaul | From radio unit to distributed unit; from the base station to the mobile core | 13 |
| LPTS | CoPP | IOS XR protects its processors without configuration; on IOS XE, you write the policy | 16 |
| Origin validation | BGPsec | One checks which AS may originate a prefix; the other protects the AS path | 17 |
| Destination RTBH | Source RTBH | The first drops all traffic to the victim; the second drops traffic from the attacker, with uRPF | 19 |
| Route policy | Route map | IOS XR and IOS XE; a route policy drops what no line accepts | 26 |
| Weight | Local preference | Local to one router; shared inside the AS | 27 |
| Graceful restart | NSR | One needs the help of the neighbor; the other hides the restart from it | 213 |
| BFD | Fast reroute | BFD detects the failure; fast reroute moves the traffic | 213, 33 |
| LDP synchronization | LDP session protection | One keeps traffic off a link without labels; the other keeps the bindings when the link fails | 31 |
| Prefix SID | Adjacency SID | The shortest path to a prefix; one precise link | 34 |
| PCE | PCC | One computes the path; the other asks for it and installs it | 35 |
| Route distinguisher | Route target | One makes routes unique; the other decides which VRF imports them | 41 |
| E-LAN | E-Tree | Every site reaches every site; leaves reach only the roots | 43 |
| Policing | Shaping | Drops or re-marks the excess; delays it in a queue | 49 |
| Dial-in | Dial-out | The collector opens the telemetry session; the router opens it | 54 |

> **Exam trap.** The abbreviation RPL has two meanings in this exam. In section 2.0 it is the routing policy language of IOS XR. With G.8032 Ethernet rings, in section 4.0, it is the ring protection link. Certidrill always writes the full name.

<!-- section: product-names -->
## Names in December 2026

| Older name or product | Today |
| --- | --- |
| MEF | Mplify |
| WAN Automation Engine (WAE) | Retired; replaced by Crosswork Planning |
| Cisco Virtualized Infrastructure Manager | Retired |
| Network Services Orchestration (exam topics) | The product is Network Services Orchestrator (NSO) |
| Provider backbone bridging (802.1ah) on IOS XR | Removed from recent releases; learn the principle only |
| Telnet on IOS XR | Removed from recent releases; use SSH |
| EXP bits of the MPLS header | Traffic class (TC); many commands still say `exp` or `experimental` |

The hardware model, the exact release, the price and the maximum rate never decide a question.

<!-- section: study-plan -->
## A study plan that works

1. Start with chapters 11 and 12. All the others use their words: PE and P, label, underlay, commit, rollback.
2. Learn the course from the bottom up: IGP, then BGP, then labels, then services. A VPN question is easy when the three lower layers are clear, and impossible when they aren't.
3. Spend the most time on section 2.0. It weighs 30 %, and sections 3.0 and 4.0 build on it.
4. Draw one network of six routers on paper and keep it for the whole course. On it, write the IS-IS levels, the best path to one prefix, the label stack at each hop, then the routes of one VPN.
5. Keep two columns in your notes, IOS XR and IOS XE. For each task, write what changes: the place of the command, the default behavior, the check.
6. Practise in a lab with virtual routers if you can. Break one thing at a time, such as an area, a route target or a policy, and note which `show` output reveals it.
7. After each module, take a mock exam. For every question, even a correct one, say why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes, on questions that you haven't seen before.

Watch the clock. With about 100 questions in 120 minutes, you have a little more than one minute for each. Answer the short "Describe" questions quickly and keep the time for the exhibits.

> **Exam tip.** SPRI teaches more on routing, multicast and segment routing. Dampening, MSDP, Auto-RP, the mapping server and 6PE belong to it: don't study them for SPCOR.

<!-- section: key-points -->
## Key points

- 350-501 SPCOR v1.1: 120 minutes, English only, pass or fail, no published question count or passing score.
- Networking weighs 30 %; MPLS and Services 20 % each; Architecture and Automation 15 % each.
- "Describe" topics ask for behavior and choices; the others also ask for lines and outputs.
- In an exhibit, find the system, then the role of the router, then the layer that fails.
- Many wrong options are real features of another layer or of the other system.
- RPL is the routing policy language or the ring protection link: read the context.
- Start with chapters 11 and 12, then learn from the IGP up to the services.
