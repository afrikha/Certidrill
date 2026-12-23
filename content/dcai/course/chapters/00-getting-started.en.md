DCAI is the AI infrastructure concentration exam of CCNP Data Center. It doesn't ask you to build models. It asks whether you can choose, configure, monitor and repair the network, compute, storage and power that models run on. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Data Center AI Infrastructure v1.0 (300-640 DCAI) |
| Version | v1.0, the first version, available since February 2026. No later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Result | Pass or fail, available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist - Data Center AI Infrastructure. With the core exam 350-601 DCCOR, it also earns CCNP Data Center |

The four sections of the exam topics don't weigh the same, and their number of topics doesn't follow their weight:

| Section | Weight | Topics | Course chapters |
| --- | --- | --- | --- |
| 1.0 AI Fundamentals and Applications | 20 % | 6 | 11 to 16 |
| 2.0 AI Infrastructure Components and Architecture | 30 % | 5 | 21 to 27 |
| 3.0 AI Infrastructure Deployment and Data Management | 30 % | 3 | 31 to 39, and 310 |
| 4.0 AI Infrastructure Operations and Troubleshooting | 20 % | 4 | 41 to 45 |

Section 3.0 puts 30 % of the exam on three topics: lossless networking on Cisco switches, Cisco UCS policies, and the orchestration tools. No other section is so concentrated. Its title mentions data management, but no topic covers it.

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Every type is scored all or nothing. Exhibits are requirement tables, sizing data, NX-OS QoS configuration and `show` output, Intersight policies written as tables, benchmark results, and telemetry or log extracts. Screens are described in words. Cisco says that its exams may contain performance-based items; Certidrill renders their substance as exhibits.

> **Exam tip.** The course assumes DCCOR knowledge: Nexus switching, Fibre Channel basics, UCS and Intersight Managed Mode. If VSANs, `qos-group` or domain profiles are new to you, review them first.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1 to 1.6 | A short situation, a workload, a component | What it is, which type it belongs to, what sets it apart |
| Evaluate | 2.1 to 2.5 | Requirements with figures: GPUs, link speeds, dataset size, watts | The design that meets every requirement, or the one figure that rules a design out |
| Configure, Deploy | 3.1 to 3.3 | A partial configuration, a policy table, a goal | The missing command, the wrong value, the policy that holds a setting |
| Implement, Monitor | 4.1 to 4.3 | Benchmark results, counters, alerts | What the result means, or which tool measures what you need |
| Troubleshoot | 4.4 | A symptom and outputs from two or three layers | The cause, or the next check |

Read a requirements question in this order:

1. Read the last sentence. Does it want a component, a design, a figure or a cause?
2. Name the workload: training, fine-tuning, inference or RAG. It decides which resource matters most.
3. Name the traffic: backend, frontend, storage or management. Many wrong options are correct for another network.
4. Underline the units. Links are in gigabits per second, storage throughput is usually in gigabytes per second: divide by 8.
5. Do the arithmetic before you look at the options, then eliminate those that fail one stated figure.

A typical trap in one line: a server with eight 400 Gb/s backend NICs has 3.2 Tb/s of backend bandwidth, which is 400 GB/s, not 3,200 GB/s.

> **Exam trap.** The most powerful option is not automatically the right one. If the stem describes a batch job that may finish overnight, a low-latency design answers a requirement that nobody stated.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Training | Inference | Changes the weights of the model; uses fixed weights to answer |
| Fine-tuning | RAG | Changes the weights with new examples; leaves them alone and adds documents to the prompt |
| Backend network | Frontend network | GPU to GPU between servers; users, storage access, management and orchestration |
| Scale-up | Scale-out | GPUs inside one NVLink domain; servers joined by the network |
| GPU memory | GPU count | Decides whether the model fits; decides how fast the work finishes |
| MIG | Time-sliced vGPU | Isolated hardware partitions; turns on a shared GPU |
| GPUDirect RDMA | GPUDirect Storage | NIC to GPU memory; storage to GPU memory |
| PFC | ECN | Pauses one class on one link; marks packets so that the sender slows down, end to end |
| CNP sender | ECN marker | The receiving host sends the CNP; the switch marks |
| `bandwidth percent` | `shape` | Guaranteed minimum; maximum |
| Flowlet | Per-packet | Moves a flow during a gap, which keeps the order; sprays packets, so the endpoint must accept reordering |
| Domain profile | Server profile | Configures a pair of fabric interconnects; configures one server |
| Power priority | Power redundancy mode | Server power policy; chassis power policy |
| `ib_write_bw` | gdsio | Tests the network; tests the storage path to the GPU |
| Correlation in time | Threshold alert | Compares events from several systems, so it needs NTP; watches one value |
| PUE of 1.2 | PUE of 1.6 | 1.2 is better: total facility energy is closer to IT energy |

<!-- section: product-names -->
## Product names and versions

The course is written for NX-OS 10.6(x), APIC 6.2(x) and Nexus Dashboard 4.x. The exam names no release.

| You may read | Current situation |
| --- | --- |
| Hyperfabric AI (topic 1.6.c) | "AI Solutions with Cisco Nexus Hyperfabric" in the data sheet |
| AI Canvas (topic 1.6.b) | Part of Cisco Cloud Control |
| Nexus Dashboard Fabric Controller, Insights, Orchestrator | Functions of one product, Cisco Nexus Dashboard |
| Cisco N9000 Series | Newer name of the Cisco Nexus 9000 Series; the guides use both |
| Pure Storage | Renamed Everpure in 2026 |
| Run:ai | NVIDIA Run:ai |
| UCS C885A M8 with H100 or H200 GPUs | Used in Cisco's design guides. Learn the architecture; the exam topics list no GPU model |

> **Exam trap.** Some values depend on the product and the release. The default DSCP for RoCEv2 changed between Nexus Dashboard releases. The default PFC watchdog interval is 100 ms in NX-OS and 500 ms in the Intersight System QoS policy. Answer with the value of the product named in the stem.

Out of scope: writing or tuning models, GPU programming, ordering information, and lists of GPU models. Vendor claims, such as "Ethernet matches InfiniBand", are never a correct answer.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11 to 16 quickly but completely. They give the vocabulary that every later question uses.
2. For section 2.0, practice with numbers. Take one cluster, for example 16 servers with 8 GPUs each, and compute its backend ports, leaf uplinks, storage throughput and power by hand.
3. Give section 3.0 the most time. Write a complete lossless class on NX-OS from memory: classification, queuing, `network-qos`, interface settings. Then list what must match on the host.
4. Open Intersight and find where each policy of topic 3.2 lives: domain profile, chassis profile or server profile. Placement questions are easy points once you have seen the screens.
5. For section 4.0, build a table with three columns: symptom, first output to read, likely cause.
6. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
7. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
