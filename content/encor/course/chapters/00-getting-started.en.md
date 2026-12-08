ENCOR is the core exam of CCNP Enterprise. It assumes CCNA-level knowledge and checks that you can design, run and troubleshoot an enterprise network at professional depth: read a configuration or a `show` output and predict what the device does, choose the right command or keyword, and explain how architectures such as Catalyst SD-WAN and SD-Access work. Version 1.2 dropped wireless and kept six sections, from architecture to automation and AI. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Enterprise Network Core Technologies v1.2 (350-401 ENCOR) |
| Version | v1.2 since March 19, 2026; no later version announced in December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no score and no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$400 or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Enterprise Core; the core exam of CCNP Enterprise (with one concentration exam) and of CCIE Enterprise Infrastructure (with the practical exam) |

The six sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Architecture | 15 % | 11 to 14 |
| 2.0 Virtualization | 10 % | 21 to 23 |
| 3.0 Infrastructure | 30 % | 31 to 39 |
| 4.0 Network Assurance | 10 % | 41 to 45 |
| 5.0 Security | 20 % | 51 to 54 |
| 6.0 Automation and Artificial Intelligence | 15 % | 61 to 64 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (configuration or process steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: a configuration, a `show` or `debug` output, syslog lines, a JSON payload or a short Python script, then the question.

> **Exam tip.** v1.2 removed every wireless topic (moved to the 350-101 WLCOR exam), the hardware and software switching mechanisms (CEF, CAM, TCAM, FIB, RIB, adjacency tables) and network access control with 802.1X, MAB and WebAuth. Older books and videos still teach them; Certidrill keeps them as background only.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Explain, Describe, Compare | 1.1–1.3, 2.1, 2.3, 3.2.a, 3.2.d, 3.3.d, 4.5, 5.3, 5.4, 6.3, 6.4, 6.7 | A design requirement or a short situation | The component, the plane, the protocol, the trade-off |
| Interpret | 1.4, 3.3.a, 6.1, 6.5 | A configuration, a script or an API response | What the device or script does, which value results |
| Configure, Configure and verify, Construct | 2.2, 3.1.c, 3.2.b, 3.2.c, 3.3.b, 3.3.c, 4.2–4.4, 4.6, 5.1, 5.2, 6.2, 6.6 | A requirement, often a partial configuration | The missing command or keyword, the mode, the order of the steps, the `show` command that proves it |
| Troubleshoot, Diagnose | 3.1.a, 3.1.b, 4.1 | A symptom and an output | The cause and the fix |

Read an exhibit in this order:

1. Read the question first: a cause, a command, a path, a state?
2. Note the hard facts of the stem: devices, addresses, areas, AS numbers, VRFs, what works and what does not.
3. Scan the output for the field that contradicts the requirement: a mismatched parameter, a missing keyword, a state stuck before the final one, a counter that grows.
4. Eliminate options that are real commands but wrong for this platform, mode, VRF or direction.

Professional-level distractors are rarely absurd: each one is a real command, keyword or behaviour that fails one stated detail. Two options often differ by a single word (`vrf`, `in`/`out`, `prefer`, `preempt`), and that word decides.

> **Exam trap.** CCNA knowledge is assumed, never the point. When an option is correct only for a single-area, single-VRF or IPv4-only case, check whether the stem said multi-area, a VRF or IPv6.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| SD-WAN Controller | SD-WAN Validator | The Controller is the control plane (OMP, route reflector for routes, TLOCs, keys, policies); the Validator authenticates devices first, tells them where the other components are and helps with NAT traversal |
| SD-WAN Manager | Catalyst Center | Manager configures and monitors the Catalyst SD-WAN overlay; Catalyst Center automates and assures the campus, including SD-Access |
| LISP | VXLAN | In SD-Access, LISP is the control plane (where is this endpoint?) and VXLAN the data plane (how is the frame carried?) |
| SD-Access control plane node | Border node | The control plane node keeps the endpoint-to-location database; the border node connects the fabric to external networks |
| SSO | NSF | SSO keeps a hot standby control plane; NSF keeps forwarding and lets routing neighbors help the restarting device without dropping its routes |
| HSRP | VRRP | Cisco protocol, preemption off by default; IETF standard, preemption on by default |
| Policing | Shaping | A policer drops or re-marks excess traffic; a shaper buffers it and sends it later |
| Root guard | BPDU guard | Root guard blocks a port that receives a superior BPDU; BPDU guard err-disables a port (usually a PortFast port) that receives any BPDU |
| EIGRP | OSPF | Advanced distance vector, can load-balance over unequal-cost paths; link state with areas, equal-cost paths only |
| SPAN | RSPAN and ERSPAN | Local copy on one switch; RSPAN carries the copy in a dedicated VLAN, ERSPAN in GRE over IP |
| NETCONF | RESTCONF | RPCs over SSH with XML; HTTP methods over HTTPS with XML or JSON, both on YANG models |
| Type 1 hypervisor | Type 2 hypervisor | Runs on the hardware; runs on top of a host operating system |
| Ansible | Puppet and Chef | Agentless, pushes over SSH or APIs; in their classic model, agents on managed nodes pull their configuration (Chef now also documents an agentless mode over SSH, see chapter 64) |

<!-- section: product-names -->
## Product names in December 2026

ENCOR v1.2 and Certidrill use the current names. Older material uses names that are now history:

| Older name | Current name |
| --- | --- |
| Cisco SD-WAN | Cisco Catalyst SD-WAN |
| vManage | SD-WAN Manager |
| vSmart | SD-WAN Controller |
| vBond | SD-WAN Validator |
| Cisco DNA Center | Cisco Catalyst Center |
| vEdge routers | End-of-life notices published; IOS XE SD-WAN routers are the WAN Edge platform |

Cisco Identity Services Engine (ISE) supplies identity and group policy to SD-Access. A retired name is never a correct answer: if an option says "vSmart", it is history, not a trick.

<!-- section: study-plan -->
## A study plan that works

1. Read module 1 (architecture) first: Catalyst SD-WAN and SD-Access reuse the overlay, VRF and VXLAN vocabulary of modules 2 and 3.
2. Spend the most time on section 3.0 (30 %): build OSPF, eBGP, HSRP/VRRP, NAT and spanning-tree labs in Cisco Modeling Labs or on real devices, then break them on purpose and read the `show` output that results.
3. Type every configuration of the course with its prompt. Know which mode accepts each command and which keyword changes its meaning.
4. For automation, read Python, JSON and API responses until you can predict the output of a short script without running it.
5. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before.
