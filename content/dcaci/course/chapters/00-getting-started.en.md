DCACI is the Cisco ACI concentration exam of CCNP Data Center. It assumes the ACI overview of the core exam (DCCOR) and checks that you can build and operate a fabric from the APIC: which object is missing, which setting changes the forwarding, which contract lets two groups talk, and which output proves it. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Application Centric Infrastructure v1.2 (300-620 DCACI) |
| Version | v1.2, live since May 21, 2025. No later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Result | Pass or fail, available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Data Center ACI Implementation. With the core exam 350-601 DCCOR, it also earns CCNP Data Center |

The six sections of the exam topics have different weights:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 ACI Fabric Infrastructure | 20 % | 11 to 17 |
| 2.0 ACI Packet Forwarding | 15 % | 21 and 22 |
| 3.0 External Network Connectivity | 20 % | 31 to 34 |
| 4.0 Integrations | 15 % | 41 to 43 |
| 5.0 ACI Management | 20 % | 51 to 55 |
| 6.0 ACI Anywhere | 10 % | 61 and 62 |

Sections 2.0 and 3.0 weigh 35 % together but list only four topics: endpoint learning, bridge domain settings, Layer 2 out and Layer 3 out. No other part of the exam gives so many points to so few subjects.

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Every type is scored all or nothing. Exhibits are policy trees, contract or filter tables, REST payloads, and `moquery`, `acidiag` or leaf `show` outputs. APIC screens are described in words.

> **Exam tip.** Version 1.2 added Virtual APIC (1.1.b), endpoint security groups (1.6.g), Nutanix VMM integration (4.1.b), Nexus Dashboard insights (5.2.b) and Remote Leaf (6.3). Study material written for an earlier version may miss them.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1, 1.2, 1.4, 2.1, 4.2, 6.1–6.3 | A design question or a short situation | The component, the role, the order of steps, the difference between two mechanisms |
| Utilize | 1.3, 5.2 | A fault, a log entry, a score, a monitoring need | What it means, or which tool answers the question |
| Implement | 1.5, 1.6, 2.2, 3.1, 3.2, 4.1, 4.3, 5.1, 5.3, 5.4 | A requirement and a partial configuration, or a symptom | The missing object, the wrong setting, the relation to create |
| Configure | 5.5 | An upgrade scenario | The order and grouping of nodes |

Read an implementation question in this order:

1. Read the last sentence: a cause, a fix, an object, a setting?
2. Note the facts of the stem: which leaf, which port, which VLAN, which EPG, same or different bridge domain, same or different VRF.
3. Place the problem on one side: **access policies** (can this port carry this VLAN?), **tenant networking** (bridge domain, subnet, VRF), **security policy** (contract, scope, direction) or **outside** (L3Out, route reflector, external EPG).
4. Walk the chain of objects of that side and look for the broken relation.
5. Eliminate options that are real objects acting on another side. A contract never repairs a missing AAEP, and a VLAN pool never repairs a missing contract.

Professional-level distractors are real features that fail one stated detail. Two options often differ by one word, such as provider or consumer, resolution or deployment, advertised or shared, and that word decides.

> **Exam trap.** ACI accepts many incomplete configurations. An EPG without a domain, a bridge domain without a usable VRF or a static port outside the VLAN pool can all be saved: the APIC raises a fault instead of refusing. "The configuration was accepted" is never proof that it works.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Domain | AAEP | Says which VLAN pool a type of device uses; says on which interfaces those domains are allowed |
| Access policies | Fabric policies | Leaf ports toward servers, routers and APICs; leaf-to-spine ports and fabric-wide services |
| Access port policy group | vPC policy group | Reusable on many ports; identifies one bundle, so one group per vPC |
| Fault | Event | Stateful condition with a lifecycle; stateless record of something that happened |
| Hardware proxy | Flood | Unknown unicast goes to the spine proxy; it is flooded in the bridge domain |
| Bridge domain subnet | EPG subnet | The usual place of the gateway; used mainly by a provider EPG that shares services |
| Advertised Externally | Shared between VRFs | Subnet can be announced by an L3Out; subnet can be leaked to another VRF |
| Provider | Consumer | Offers the service (the server side); starts the connection (the client side) |
| Apply Both Directions | Reverse Filter Ports | Applies the filter consumer to provider and provider to consumer; swaps source and destination ports for the return |
| vzAny | Preferred group | All EPGs of the VRF take part in a contract; chosen EPGs talk without a contract |
| EPG | ESG | Bridge domain construct, classified by port and VLAN; VRF construct, classified by selectors |
| Resolution immediacy | Deployment immediacy | When the leaf software receives the policy; when it enters the hardware policy CAM |
| Go-to device | Go-through device | Routed Layer 4 to Layer 7 device; transparent device |
| Snapshot | Export policy | Copy kept for quick comparison and rollback; file sent to a remote location |
| Replace | Merge (import) | Removes what isn't in the file; adds the file to what exists |
| Login domain | Security domain | Chooses the authentication source; limits which objects a user can see or change |
| Multi-Pod | Multi-Site | One APIC cluster, IPN with PIM Bidir; one cluster per site, intersite network without multicast |

<!-- section: product-names -->
## Version notes and product names

The course is written for APIC 6.2(x). Answers don't depend on a release, but some behavior described in older material is gone:

| You may read elsewhere | Current situation |
| --- | --- |
| "vCenter DVS" (topic 4.1.a) | VMware vSphere Distributed Switch (VDS) |
| Nexus Dashboard Insights, Orchestrator, Multi-Site Orchestrator | Functions of one product, Cisco Nexus Dashboard |
| Microsoft SCVMM integration | Unsupported from APIC 6.1(2) |
| VMware NSX-T integration | Deprecated in APIC 6.2(1) |
| ACI Virtual Edge and AVS | End of support |
| Mini ACI | Superseded by clusters that use virtual APICs |
| APIC CLI configuration mode, `show running-config` on the APIC | Removed in 6.1(2). Use the GUI or the REST API; the CLI remains for `show`, `moquery` and `acidiag` |

A retired product is history, never a correct answer.

Out of scope, even though nearby material includes them: transit routing and VRF route leaking, which Cisco excludes in topic 3.2, and generic NX-OS configuration from DCCOR.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11 to 17 first. Every later question assumes that you know the object tree, the access policy chain and the contract model.
2. Work on a real APIC GUI, in a lab fabric or an online sandbox. Build one application from the VLAN pool to the contract, by hand, then repeat it with REST. Forwarding and vPC need real switches.
3. Break things on purpose. Remove the domain from the EPG, take the VLAN out of the pool, delete the VRF, reverse provider and consumer. Read the fault each time and predict its text before you open it.
4. For every setting of a bridge domain, a subnet and an L3Out, write one sentence: what changes in the forwarding when I tick it?
5. Give domains 2.0 and 3.0 more time than their number of chapters suggests.
6. Learn the defaults and limits: cluster of 3, node IDs above 100, fault intervals of 120, 120 and 3600 seconds, static or dynamic allocation, immediacy values.
7. After each module, take a mock exam. For every question, including the ones you got right, explain why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
