DCIT is the troubleshooting concentration exam of CCNP Data Center. It doesn't ask how vPC, a UCS server profile or a Fibre Channel zone works: it assumes that you know, and shows you one that is broken. Your job is to name the cause, the next check or the fix, and to do it from the evidence on the screen. This chapter explains the format, how to read a troubleshooting question, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Troubleshooting Cisco Data Center Infrastructure v1.2 (300-615 DCIT) |
| Version | v1.2, live since May 21, 2025. No later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco ("the number of questions on your exam may vary"). Certidrill mock exams have 55 to 65 |
| Result | Pass or fail, available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist - Data Center Operations. With the core exam 350-601 DCCOR, it also earns CCNP Data Center |

The five sections of the exam topics:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network | 25 % | 11 to 19, and 110 |
| 2.0 Compute Platforms | 25 % | 21 to 26 |
| 3.0 Storage Network | 15 % | 31 to 34 |
| 4.0 Automation | 15 % | 41 to 44 |
| 5.0 Management and Operations | 20 % | 51 to 56 |

Topics 2.5 and 5.1 have exactly the same wording: "Troubleshoot firmware upgrades, packages, and interoperability". Cisco doesn't explain the difference. In this course, chapter 26 covers UCS firmware (topic 2.5) and chapter 51 covers NX-OS switches, ACI fabrics and MDS (topic 5.1).

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Every type is scored all or nothing. Exhibits are `show` output, faults, log messages, configurations, API answers, and extracts of playbooks or scripts. Screens of APIC, UCS Manager, Intersight and Nexus Dashboard are described in words.

> **Exam tip.** This course assumes DCCOR knowledge. It recalls a rule in one line, then goes from symptom to proof. If route targets, service profile templates or VSANs are new to you, study them first.

<!-- section: reading-questions -->
## Reading a troubleshooting question

Every topic of this exam starts with the same verb, "Troubleshoot". What changes is what the question asks you to produce:

| The question asks | What it gives you | What the right answer must do |
| --- | --- | --- |
| "What is the cause?" | A symptom and one or two outputs | Explain every line of the evidence, not only one |
| "What should the engineer check next?" | A symptom and a first result | Separate the causes that remain. A check whose result is already in the exhibit is useless |
| "Which action fixes the problem?" | A symptom, and evidence that identifies the cause | Correct the cause, with the least impact |
| "Which two statements are true?" | A longer output | Be proven by a line of the output |
| "Put the steps in order" | A procedure | Respect dependencies: what must exist before the next step works |

Work in this order:

1. Read the last sentence first. A cause, a check and a fix are three different answers.
2. Write down what works. If other VLANs, other hosts or the other fabric work, everything they share is healthy.
3. Find what changed: an upgrade, a new switch, a replaced server, a moved cable.
4. Look for the state that is not final: `EXSTART`, `Idle`, `suspended`, `isolated`, `Pending`. Each protocol stops at a precise step, and the step points to the cause.
5. For each option, ask: "If this were true, what would the exhibit show?" Eliminate it if the exhibit shows something else.

Here is the method on a small case. Hosts in VLAN 20 can't reach their gateway through a vPC pair. Hosts in VLAN 10, on the same servers and the same port channels, can. An option says that the peer keepalive link is down. Another says that VLAN 20 is missing from the peer link. A dead keepalive would not choose between two VLANs. A VLAN that is allowed on the vPC but not on the peer link is suspended, and only that VLAN suffers. The healthy VLAN 10 is the evidence that eliminates the first option.

> **Exam trap.** A real fault is not always the cause. An exhibit can show an old log message or a warning that doesn't explain the symptom. Compare the time, the interface, the VLAN or VSAN, and the direction of the traffic before you accept it.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | What separates them |
| --- | --- | --- |
| OSPF stuck in EXSTART | OSPF stuck in INIT | Hellos pass both ways and the database exchange fails (MTU); hellos arrive in one direction only |
| EVPN routes not received | EVPN routes not imported | Session or address family; route targets or missing extended communities |
| No RP for the group | No RPF path | No mapping in `show ip pim rp`; a mapping exists, but there is no usable route toward the RP or the source |
| LACP member suspended | LACP member individual | The NX-OS default when no LACP packets arrive; the result with `no lacp suspend-individual` |
| vPC type 1 mismatch | vPC type 2 mismatch | Suspends the vPC or its VLANs; only gives a warning |
| Peer keepalive down | Peer link down | Traffic continues; the secondary switch suspends its vPC ports if the keepalive still works |
| `peer-gateway` | `peer-switch` | Routes frames sent to the MAC address of the other peer; makes the pair one spanning tree root |
| ACI interface policy fault | ACI contract problem | The EPG is not deployed on the port; the EPG is deployed, but traffic between EPGs is dropped |
| Firmware update | Firmware activation | Copies the image to the component; makes it run |
| Firmware version | Driver version | Comes from Cisco bundles; is installed in the operating system. The compatibility list (HCL) checks both |
| Low buffer credits | Credit loss recovery | A congestion symptom; an action that resets the link after a full starvation period |
| NPV | NPIV | Runs on the edge switch; must be enabled on the core switch |
| Full zone set | Active zone set | What you edit; what the fabric enforces after activation |
| Fabric binding | Port security (Fibre Channel) | Controls which switches may join; controls which devices or switches may use an interface |
| Configuration drift | Failed `apply` | Someone changed the device outside Terraform; Terraform itself received an error |
| Authentication | Authorization | Who you are; what your role and domain let you do |

Three habits help with this table:

- **Name the layer.** Most wrong options are true statements about another layer.
- **Name the side.** NPV and NPIV, active and passive, or core and edge are often swapped.
- **Name the step.** "Configured", "activated", "committed" and "saved" are different states, and many faults are a missing last step.

> **Exam trap.** On a vPC pair, the HSRP standby switch also forwards traffic sent to the virtual MAC address. "Traffic goes through the standby switch" is therefore normal behavior, not a fault.

<!-- section: product-names -->
## Product names and versions

The course is written for NX-OS 10.6(x) on Nexus 9000 switches, APIC 6.2(x), MDS NX-OS 9.4 or later, UCS Manager 6.0, Intersight and Nexus Dashboard 4.x. The exam topics name no release.

| You may read | Current situation |
| --- | --- |
| RSTP+ (topic 1.2) | Rapid PVST+, the spanning tree mode of NX-OS |
| "Dynamic ARP" (topic 5.3.c) | Dynamic ARP Inspection (DAI) |
| UCS Manager | Still supported, but its end of life is announced: last support date December 31, 2030. Intersight replaces it |
| Blade chassis, IOM (topics 2.2 and 2.4) | UCS Manager vocabulary. The UCS X-Series chassis uses intelligent fabric modules (IFMs) in place of IOMs |
| UCS 5108 chassis and B200 M6 | No longer sold since December 31, 2025 |
| DCNM, and NDFC, Insights or Orchestrator as separate products | Functions of one product, Cisco Nexus Dashboard |
| Cisco N9000 Series | Newer name of the Nexus 9000 Series; the guides use both |

UCS has two management modes, and the same symptom can have a different fix in each one. In UCS Manager mode, you work with service profiles and templates on the fabric interconnects. In Intersight Managed Mode, you work with domain profiles, chassis profiles, server profiles and policies in Intersight. The UCS chapters give both. In a question, look for the mode before you read the options.

Out of scope: FCoE and FEX, which left the exam topics with v1.2, design choices, prices, licenses, and lists of hardware models. When a question depends on whether two components are compatible, the fact that decides must be given.

> **Exam trap.** Old study material is common for this exam. An exam called 300-180 DCIT was retired in 2020, and v1.1 of 300-615 still covered FCoE. Check the version of your material before you learn a command from it.

<!-- section: study-plan -->
## A study plan that works

1. Start with chapter 11. It teaches the general method that every other chapter applies.
2. Read sections 1.0 and 2.0 next. Together they are half of the exam. Give extra time to vPC (15), VXLAN EVPN (16) and the four ACI chapters (17 to 110).
3. For every technology, learn the healthy output first. You can't see a wrong state if you don't know the right one.
4. Build a table with four columns: symptom, evidence, cause, fix. Fill it from memory after each chapter, then compare it with the chapter.
5. Break things on purpose. In Cisco Modeling Labs or on spare switches, change one MTU, one route target or one hello timer, and read the output before you repair it.
6. For topics that you can't practice, such as MDS or UCS hardware, cover the "cause" column of the tables and find the cause from the evidence.
7. For section 4.0, read API answers, playbook errors and Terraform plans until you can say which side is wrong: the request, the credentials, the network or the device.
8. After each module, take a mock exam. For every question, including the ones you got right, name the line of evidence that eliminates each wrong option.
9. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.

In the exam, 90 minutes for about 60 questions leaves a minute and a half for each. Long exhibits take more, so answer the short questions quickly. If two options remain, go back to the evidence and look for the line that you haven't explained yet.
