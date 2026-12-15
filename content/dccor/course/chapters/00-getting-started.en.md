DCCOR is the core exam of CCNP Data Center. It assumes CCNA-level networking but no data center experience, and it checks that you can build and run the main data center technologies at professional depth: NX-OS routing and switching, vPC, VXLAN EVPN and ACI; UCS servers; the Fibre Channel storage network on MDS switches; automation, including networking for AI clusters; and security. Most questions show a configuration, a `show` output or a policy and ask what it does or what is missing. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Operating Cisco Data Center Core Technologies (350-601 DCCOR) v1.2 |
| Version | v1.2 since May 21, 2025; no later version announced in December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco ("the number of questions on your exam may vary"); Certidrill mock exams have 95 to 105 |
| Result | Pass or fail, online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$400 or Cisco Learning Credits; English (the exam page also lists Japanese; Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Data Center Core; the core exam of CCNP Data Center (with one concentration exam) and the qualifying exam of CCIE Data Center (with the lab exam) |

The CCNP Data Center concentration exams are 300-610 DCID, 300-615 DCIT, 300-620 DCACI, 300-635 DCNAUTO and 300-640 DCAI. Topics found only in those exams are out of scope here. The five sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network | 25 % | 11 to 19 |
| 2.0 Compute | 25 % | 21 to 27 |
| 3.0 Storage Network | 20 % | 31 to 34 |
| 4.0 Automation and Artificial Intelligence | 15 % | 41 to 45 |
| 5.0 Security | 15 % | 51 to 54 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (configuration or process steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco describes its exam as performance-based testing; in Certidrill, those items become exhibits: an NX-OS configuration or `show` output, an ACI or UCS policy described in a table, an API payload or a short script.

> **Exam tip.** v1.2 removed HyperFlex and the FCoE unified fabric, and added UCS X-Series in Intersight Managed Mode (2.3), Intersight as an orchestration tool (4.2.g), networking for AI (4.3) and MACsec (5.1.e). Section 4.0 was renamed "Automation and Artificial Intelligence". Older books and videos still teach FCoE and HyperFlex; Certidrill keeps them as background only.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe, Explain | 1.6, 1.7, 1.10, 1.11, 2.3, 2.4, 3.2, 3.3, 4.3 | A requirement or a short situation | The component, the model, the trade-off |
| Apply | 1.1–1.4, 5.1–5.3 | A requirement and often a partial configuration or policy | The missing command, keyword or object, the result of a configuration |
| Implement | 1.8, 1.9, 2.1, 2.2, 2.5, 2.6, 3.1, 3.4, 4.1 | A task on a switch, a fabric interconnect, an MDS or a tool | The steps, their order, the `show` command that proves it |
| Analyze | 1.5 | A topology and a packet | The path, the lookup, the encapsulation at each hop |
| Evaluate | 4.2 | An automation need | The tool that fits (Ansible, Python, Terraform CLI, PowerShell, Nexus Dashboard, Intersight, POAP) and why |

Read an exhibit in this order:

1. Read the question first: a cause, a command, a state, a path?
2. Note the hard facts of the stem: devices, roles (vPC primary, spine, fabric interconnect A), VLANs, VSANs, VNIs, what works and what does not.
3. Check the platform of the exhibit: an NX-OS prompt such as `N9K-1(config-if)#`, an MDS prompt, an APIC policy or a UCS Manager object. A real IOS command can be wrong on NX-OS.
4. Scan the output for the field that contradicts the requirement: a failed consistency check, a missing `feature`, a state stuck before the final one.
5. Eliminate options that are real commands or objects but wrong for this platform, mode or scope.

Professional-level distractors are rarely absurd. Each one is real but fails one stated detail, and two options often differ by a single word (`active` or `passive`, `peer-switch` or `peer-gateway`, initial or updating).

> **Exam trap.** NX-OS enables almost nothing by default. If an exhibit shows a correct OSPF, BGP, PIM, HSRP, LACP or vPC configuration that does nothing, check for the missing `feature` command before you look for a subtler cause.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| vPC peer link | vPC peer-keepalive | The peer link is a port channel that synchronizes state and carries traffic; the keepalive is a Layer 3 heartbeat used only when the peer link fails |
| Type 1 consistency | Type 2 consistency | A type 1 mismatch suspends the vPC (on the secondary with graceful consistency check); a type 2 mismatch only warns |
| `peer-switch` | `peer-gateway` | One STP root for the pair; routing of frames sent to the other peer's MAC |
| Rapid PVST+ | MST | One instance per VLAN (NX-OS default); VLANs mapped to a few instances inside a region |
| HSRP | VRRP | Cisco protocol, preemption off by default; standard protocol, preemption on by default; with vPC, both peers forward for either |
| EVPN route type 2 | EVPN route type 5 | MAC and IP of a host; IP prefix |
| Ingress replication | Multicast underlay | The VTEP sends one unicast copy of BUM traffic per peer; the underlay replicates it with PIM |
| SPAN | ERSPAN | Copy to a local destination port; copy carried in GRE over IP to a remote destination |
| Telemetry dial-in | Telemetry dial-out | The collector opens the session to the switch; the switch opens the session to the collector |
| Initial template | Updating template | Changes are not pushed to the service profiles already created; changes are pushed to them |
| UCS Manager | Intersight Managed Mode | Management on the fabric interconnects with service profiles; management from Intersight with server profiles and policies |
| VSAN | Zone | A separate fabric with its own services; access control between devices inside one VSAN |
| Basic zoning | Enhanced zoning | No fabric lock; a session locks the fabric and commits all changes at once |
| Device alias | fcalias | Fabric-wide name, not tied to a VSAN; name that belongs to the zone database of one VSAN |
| NPIV | NPV | Several logins on one F port; an edge switch that proxies logins to the core and uses no domain ID |
| NFS | iSCSI | File access over IP; block access over TCP/IP (Fibre Channel gives block access on a dedicated fabric) |
| Bash shell | Guest Shell | Access to the Linux underneath NX-OS; an isolated Linux container for your applications |
| NX-API CLI | NX-API REST | CLI commands carried in JSON or XML; objects of the NX-OS data model |

ACI access policies form a chain that the exam often asks in order: VLAN pool, domain, attachable access entity profile (AAEP), interface policy group, interface profile, switch profile.

<!-- section: product-names -->
## Product names in December 2026

DCCOR v1.2 and Certidrill use the current names. Older material uses names that are now history:

| Older name or product | Current situation |
| --- | --- |
| Data Center Network Manager (DCNM) | Fabric Controller, a capability of Cisco Nexus Dashboard; DCNM 11 reached end of support on April 30, 2026 |
| Nexus Dashboard Fabric Controller, Insights and Orchestrator as separate products | One unified Cisco Nexus Dashboard (4.x), with these as capabilities |
| UCS B-Series blades and 5108 chassis | End of sale December 31, 2025; new blade deployments use UCS X-Series |
| HyperFlex | End of sale; removed from v1.2 |
| FCoE unified fabric | Still documented, but removed from v1.2 |

The Nexus 9000 switches are sold as Cisco N9000 Series and run NX-OS (this course: release 10.6(x)); ACI is managed by the APIC cluster. A retired name is never a correct answer: if an option says "DCNM", it is history, not a trick.

<!-- section: study-plan -->
## A study plan that works

1. Read module 1 (network) first: vPC, VXLAN EVPN and ACI vocabulary returns in the compute, storage and security modules.
2. Spend the most time on sections 1.0 and 2.0 (50 % together). Build NX-OS labs (OSPF, BGP EVPN, vPC, HSRP) in Cisco Modeling Labs or on real switches, break them on purpose and read the `show` output that results.
3. Type every configuration of the course with its prompt. Know which mode accepts each command and which `feature` it needs.
4. For UCS and ACI, draw the object chain (pools, policies, templates, profiles; tenants, VRFs, bridge domains, EPGs, contracts) until you can rebuild it from memory.
5. For automation, read JSON payloads, Ansible tasks and short Python scripts until you can predict the result without running them.
6. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
7. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before.
