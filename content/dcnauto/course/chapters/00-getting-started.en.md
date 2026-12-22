DCNAUTO is the data center concentration exam of CCNP Automation, and it also counts for CCNP Data Center. It checks that you can automate a data center network built on Cisco NX-OS, Cisco Nexus Dashboard and Cisco ACI: read a YANG path, complete a playbook or a Terraform file, fix a script that fails, configure telemetry, and judge what an AI tool proposes. This chapter gives the format, a method for reading the questions, the pairs that are easy to confuse, the names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Automating Cisco Data Center Networking Solutions v2.0 (300-635 DCNAUTO) |
| Version | v2.0, first test date February 3, 2026. No later version had been announced in December 2026 |
| Duration | 90 minutes |
| Questions | Number not published. Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice, drag-and-drop |
| Result | Pass or fail, available online within 48 hours. The passing score isn't published |
| Certidrill pass mark | 80 % on mock exams |
| Price | US$300, or Cisco Learning Credits |
| Languages | English and Japanese (Certidrill: English only) |
| Prerequisites and validity | None; valid for 3 years, and it counts toward recertification |
| What it earns | Cisco Certified Automation Specialist - Data Center Automation and Programmability |
| CCNP | Concentration exam of CCNP Data Center (core exam 350-601 DCCOR) and of CCNP Automation (core exam 350-901 AUTOCOR) |

Three sections share three quarters of the exam:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network Automation Foundation | 15 % | 11 to 15 |
| 2.0 Infrastructure as Code | 25 % | 21 to 27 |
| 3.0 Network Element Programmability | 25 % | 31 to 37 |
| 4.0 Operations | 25 % | 41 to 46 |
| 5.0 AI in Automation | 10 % | 51 and 52 |

Certidrill uses four question types: one answer among four; several answers ("Choose two." among five, "Choose three." among six); drag-and-drop matching; and ordering. Cisco publishes no partial credit, so every type is scored all or nothing. Performance-based items become exhibits: a playbook, a plan output, a `ncclient` script, a telemetry configuration, a packet capture, followed by a question.

> **Exam tip.** Many books and courses still follow v1.1, whose acronym was DCAUTO. UCS and Intersight automation, the ACI Cobra SDK, the ACI App Center, the guest shell, EEM and iPXE are no longer listed. DPUs, gNOI, GitOps, Jinja2, Nexus Dashboard templates, topology simulation, pyATS, sources of truth, Linux container networking and the whole AI section are new.

<!-- section: reading-questions -->
## Reading a question

The verb of the topic announces the shape of the question:

| Verb | Typical topics | You receive | You must find |
| --- | --- | --- | --- |
| Construct, Implement, Configure | Jinja2, Ansible, Terraform, ncclient, POAP, Nexus Dashboard templates, pyATS, telemetry | A requirement and an incomplete file or command | The missing line, argument, state, path or order of steps |
| Troubleshoot | Ansible and Terraform, container packet flows | An error message, a plan, an `ip link` output, a capture | The cause, then the fix |
| Integrate | Source of truth | Two systems and an objective | Which one holds the intent, and how data moves |
| Describe | YANG, network-centric ACI, DPUs, protocols, NX-API, simulation, AI | A short design situation | The component, the property or the risk |

A method for exhibits:

1. Read the last sentence first. "Which line is missing?" and "Why does it fail?" don't need the same reading.
2. Locate where the code runs: on your workstation, on the switch, or in a controller. A `cli` import belongs to Python inside NX-OS; `ncclient` runs outside.
3. Name the interface that carries the change, and the feature it needs on the switch: `feature nxapi`, `feature netconf`, `feature grpc`, `feature telemetry`, `feature openconfig`, `feature bash-shell`.
4. Compare the current state with the wanted state. Most wrong Ansible and Terraform answers change more, or less, than the stem asks.
5. Reject the options that work but break a stated constraint: no secret in the file, no other VLAN removed, no change on the device.

> **Exam trap.** Distractors are real keywords used in the wrong place. `sample_interval` in a gNMI subscription is in nanoseconds, while `sample-interval` in the NX-OS telemetry configuration is in milliseconds. The word is right in both cases; the unit decides.

<!-- section: confusing-pairs -->
## Pairs that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Native YANG model | OpenConfig model | `Cisco-NX-OS-device`, full access to the switch; vendor-neutral subset, needs `feature openconfig` |
| gNMI dial-in | gRPC dial-out | The collector opens the session and subscribes; the switch connects to a configured destination with Cisco's own `.proto` file |
| gNMI | gNOI | Reads, changes and streams data; runs operational tasks |
| NX-API CLI | NX-API REST | Sends CLI commands over HTTP(S); works on objects identified by distinguished names |
| `cli()` | `clid()` | Returns raw text; returns JSON, and fails if the command has no structured output |
| `merged` | `replaced`, `overridden` | Adds or updates; makes the listed items match exactly; makes the whole resource type match |
| Ansible check mode | `terraform plan` | Predicts the changes of a playbook; compares configuration, state and real objects |
| Drift | Pending change | The device changed outside the code; the code changed and isn't applied yet |
| Template | Policy | A reusable text with variables; an instance of a template on a switch, with its values and a priority |
| `genie parse` | `genie learn` | Structures the output of one command; collects a feature through several commands |
| Bridge domain | EPG | Layer 2 domain that holds the subnets; security group |
| NPU | DPU | Switches and routes; applies services such as stateful segmentation |
| veth pair | Bridge | A virtual cable between two network namespaces; a virtual switch in the host |
| Source of truth | Monitoring | The state you want; the state you observe |

<!-- section: product-names -->
## Names to use

| Current name | Formerly or variants | Note |
| --- | --- | --- |
| Cisco Nexus Dashboard | DCNM, then Nexus Dashboard Fabric Controller, Insights and Orchestrator as separate services | One product. The three names now designate functions of it |
| Cisco ACI, Cisco APIC | | The exam covers the network-centric mode |
| Cisco N9300 Series Smart Switches | | NX-OS switches with DPUs; security comes from Cisco Hypershield |
| Cisco Nexus Hyperfabric | "Hyberfabric" in the exam description, a typo | Cloud-managed fabrics. It is in the description of the exam, but no topic names it |
| `cisco.nxos`, `cisco.aci` | | The Ansible collections used in this course. `cisco.nd` and `cisco.dcnm` also exist |
| `CiscoDevNet/nxos`, `CiscoDevNet/aci` | | The Terraform providers used in this course |
| Jinja | Jinja2 | `Jinja2` is still the package name and the wording of topic 2.2 |

The course is written for NX-OS 10.6(x), APIC 6.2(x) and Nexus Dashboard 4.x. The exam names no release, so learn mechanisms, not version numbers. The AI chapters are vendor-neutral: no answer depends on a given language model.

AUTOCOR and DCCOR knowledge is assumed: Git, pipelines, REST, basic Ansible and Terraform, VXLAN EVPN and vPC.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11, 14 and 15 first. Paths, protocols and payloads return in ncclient, Terraform and telemetry.
2. Build a small lab: two Nexus 9000v nodes in Cisco Modeling Labs, or a DevNet sandbox, and a Linux host with Python, Ansible, Terraform, `ncclient`, pyATS and `pyang`.
3. Choose one change, such as a VLAN with its interface, and make it six ways: CLI, `ncclient`, NX-API, Ansible, Terraform and a Nexus Dashboard template. Note what each method needs on the switch and how it proves that nothing else changed.
4. Break each version on purpose: disabled feature, wrong namespace, wrong state, wrong credentials, object changed by hand. Topic 2.5 asks you to recognize these symptoms.
5. Take a `genie learn` snapshot before and after a change, and compare them with `genie diff`.
6. For topic 4.7, create two network namespaces, a veth pair and a bridge on any Linux host. An hour of `ip` and `tcpdump` teaches more than reading.
7. After each module, take a mock exam and explain why every wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
