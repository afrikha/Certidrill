DCID is the design exam of CCNP Data Center. It assumes that you know how the technologies work (DCCOR) and asks which one meets a list of requirements, how large it must be, and what is left when something fails. You configure nothing: a command or a JSON extract appears only as evidence. This chapter explains the format, how to read a stem, the simple calculations, the answers that the exam sets against each other, the names in use today, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing Cisco Data Center Infrastructure for Traditional and AI Workloads v1.2 (300-610 DCID). Cisco's exam page uses the shorter title Designing Cisco Data Center Infrastructure |
| Version | v1.2, in use since May 21, 2025. No later version had been announced on December 23, 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Result | Pass or fail, available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Prerequisites | None |
| Validity | 3 years. The exam also counts toward recertification |
| What it earns | Cisco Certified Specialist – Data Center Design. With the core exam 350-601 DCCOR, it also earns CCNP Data Center |

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network Design | 35 % | 11 to 19, then 110 to 113 |
| 2.0 Compute Design | 25 % | 21 to 26 |
| 3.0 Storage Network Design | 20 % | 31 to 35 |
| 4.0 Automation Design | 20 % | 41 to 47 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); matching by drag and drop; and ordering. Cisco publishes no partial credit, so every type is scored all or nothing. Exhibits are tables of requirements, flows, bandwidth or ports, topologies described in text, and two designs to compare.

With 65 questions in 90 minutes, you have about 83 seconds per question. A calculation takes longer, so save time on the definitions.

> **Exam tip.** Version 1.2 added AI/ML concepts, high-performance transports, lossless QoS, segmentation, UCS X-Series and Nexus Dashboard deployment. It removed hyperconverged infrastructure and FCIP. Study material written for v1.1 is out of date on both points.

<!-- section: reading-questions -->
## Reading a question

The verbs of the exam topics tell you what to expect:

| Verb | Where | What the question asks |
| --- | --- | --- |
| Evaluate | 16 of the 21 topics | Compare options against requirements, and give the reason |
| Describe | 1.1 AI/ML concepts, 2.5 compute for AI, 4.3 Intersight workflows | The role of a component, or the difference between two concepts |
| Plan | 3.1 iSCSI | Paths, VLANs and addresses that work together |
| Determine | 3.3 Fibre Channel interfaces | The port type, the number of ISLs, the oversubscription |

Work through a stem in this order:

1. **Read the last sentence first.** Does it ask for the design, the reason, the flaw, or what happens after a failure?
2. **List the requirements and the constraints.** A requirement says what the design must do. A constraint says what you can't change: a budget, a distance, equipment already in place, the size of the team.
3. **Mark the figures**: milliseconds, Gbps, number of servers, free ports, kilometers. A figure that seems useless usually eliminates an option.
4. **Test every option against every item of the list.** One failure eliminates it.
5. **If two options remain**, look for the requirement that you haven't used yet.
6. **Fail one link and one device** in the option you chose, then check what is left.

Chapter 11 applies this method to a complete case. The table below links common wording to a direction, not to an automatic answer.

| Words in the stem | Think of |
| --- | --- |
| "all GPUs exchange data at the same time" | A non-blocking network, and a class without congestion drops |
| "the address and the gateway stay the same after a move" | Distributed anycast gateway, with a stretched segment |
| "a failure in one site must not affect the other" | Separate failure domains: Multi-Site, not one stretched fabric |
| "the neighbor can't help during the restart" | NSR, not NSF with graceful restart |
| "the firewall must see both directions of the session" | Symmetric redirection to the same node |
| "no more than 15 minutes of data may be lost" | RPO |
| "the service must be back within two hours" | RTO |
| "connect the array directly to the fabric interconnects" | Port type and operating mode of the fabric interconnect |
| "change 200 servers by editing one object" | An updating template, or a policy shared by all of them |

> **Exam trap.** The wrong options are sound designs for another customer. An option isn't wrong because it is old or less elegant. It is wrong because it breaks one sentence of the stem. "Best practice" alone never decides.

<!-- section: calculations -->
## The calculations you need

Every figure you need is in the stem or the exhibit, model limits and port counts included. Four habits prevent most errors:

- **Compare bandwidth, not ports.** Six 100G uplinks carry as much as twenty-four 25G server ports.
- **Oversubscription** is the bandwidth toward the hosts divided by the bandwidth toward the core.
- **Recalculate after a failure.** A design that respects the ratio with every link up may break it with one link down.
- **Round ports and links up**, and round the number of servers per rack down.

```text
Leaf: 48 server ports of 25G, 6 uplinks of 100G

Normal:           48 x 25 = 1,200G    6 x 100 = 600G    1,200 / 600 = 2:1
One uplink lost:  48 x 25 = 1,200G    5 x 100 = 500G    1,200 / 500 = 2.4:1
```

If the requirement is "at most 2:1 after the loss of one uplink", this leaf needs a seventh uplink: 1,200 / 7 is about 171G, so seven uplinks give 1.7:1 in normal operation and exactly 2:1 after a loss.

Network rates are in bits per second, while storage sizes and memory are in bytes. Divide by 8 to go from gigabits to gigabytes.

> **Exam trap.** In storage documents, "fan-in" and "fan-out" have been given opposite definitions. Read the ratio in words, for example "eight host ports for one storage port".

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Training | Inference | Many GPUs work together on one job that can restart; independent requests from users who are waiting |
| PFC | ECN | The neighbor stops one traffic class on a link; the sender slows down one flow |
| RoCE | RoCEv2 | Stays in one Layer 2 domain; is routed in UDP and IP |
| vPC peer link | vPC fabric peering | Dedicated ports between the two peers; a logical peer link through the fabric |
| NSF with graceful restart | NSR | Needs neighbors that help; the router keeps the protocol state itself |
| Transparent insertion | Routed insertion | The firewall is a bridge in the path; it is a routing hop with its own addresses |
| VRF lite | VXLAN EVPN | One interface and one routing session per VRF on each link; many VRFs over one routed underlay |
| VXLAN EVPN Multi-Site | One fabric stretched over two sites | Two failure domains joined by border gateways; one failure domain |
| RPO | RTO | Data that may be lost, measured backward from the outage; time to restore the service |
| Ethernet mode | Fibre Channel mode | Two separate settings of the fabric interconnect. End-host mode is the default of both |
| Fabric failover | Teaming in the operating system | Done by the VIC, for vNICs only and in end-host mode; done by the host with two vNICs |
| Appliance port | FC storage port | Ethernet storage, such as an NFS or iSCSI array; a Fibre Channel array, which needs FC switch mode |
| Initial template | Updating template | No link after the profile is created; later changes reach the profiles |
| Global policy | Local policy | Defined in UCS Central for many domains; defined in one UCS Manager domain |
| NVMe/FC | NVMe/TCP, NVMe over RoCE | Uses the Fibre Channel SAN; ordinary Ethernet; Ethernet designed to avoid drops |
| Declarative tool | Imperative script | You describe the final state; you write the steps |
| In-band management | Out-of-band management | Shares the production network and fails with it; a separate network |

<!-- section: product-names -->
## Names to know

The exam topics date from January 2025, and several names have changed since.

| Exam wording | What to know today |
| --- | --- |
| Intersight Cloud Orchestrator | Renamed Cisco Intersight Automation in 2025. The function is the same |
| Service profile, global and local policies | Words of UCS Manager and UCS Central. Intersight has server profiles, server profile templates and policies |
| UCS Manager | Still supported, but its end of sale is announced for December 31, 2027. Intersight is the direction for new designs |
| Nexus Dashboard | One product. Fabric Controller, Insights and Orchestrator are now functions of it |
| UCS-X | UCS X-Series, with the X9508 chassis |
| ROCEv2 | The usual spelling is RoCEv2 |

Products that can no longer be ordered are never the right choice for a new design. This is the case for UCS B-Series blades and for the UCS 6400 Series fabric interconnects.

Out of scope: configuration steps, troubleshooting, prices, licenses, hyperconverged systems and FCIP. A vendor's performance claim, such as "our Ethernet is as fast as InfiniBand", is never a fact to rely on.

<!-- section: study-plan -->
## A study plan that works

1. **Check your DCCOR knowledge first.** If vPC, VXLAN EVPN, VSANs, NPV or service profiles are unclear, review them before you start. This course doesn't explain how to configure them.
2. **Read chapter 11, then 14 to 113.** Network Design is the largest section, and its failure analysis comes back everywhere.
3. **Continue with compute (21 to 26), then storage (31 to 35).** Chapters 22, 31 and 34 rely on each other: server bandwidth, iSCSI paths and SAN oversubscription.
4. **Finish with automation (41 to 47).** Its 20 % weighs as much as storage. Learn what each tool is for, not its syntax.
5. **For each technology, write four lines**: the requirement it meets, its limit, its cost in links, ports or operations, and what happens when it fails.
6. **Redo each worked example with one requirement changed.** Decide whether the answer changes, and why.
7. **Take a mock exam after each module.** For every question, name the requirement that eliminates each wrong option. If you can't, reread the section.
8. **Book the exam** when three full mock exams in a row reach 80 % or more within 90 minutes, on questions that you haven't seen before.

<!-- section: key-points -->
## Key points

- 300-610 DCID v1.2: 90 minutes, English, pass or fail. Network 35 %, compute 25 %, storage 20 %, automation 20 %.
- The exam asks you to evaluate: several options work, and one meets every requirement of the stem.
- List requirements, constraints and figures, then look for the one sentence that each option breaks.
- Calculate in bandwidth, then again after a failure.
- Use current names, and never choose a product that is no longer sold for a new design.
