"Evaluate" means that the question gives requirements and the network must follow from them. For AI, the first two are bandwidth and latency, and they lead to four decisions: the speed of each port, the subscription ratio of the fabric, the number of tiers, and how the GPUs are cabled to the leaf switches. This chapter covers objective 2.1.1: turning a workload into bandwidth figures, sizing a non-blocking fabric, finding where latency comes from, and choosing a rail-optimized design. Redundancy, growth and security are in chapter 22, and load distribution in chapter 34. Sources are the Cisco AI POD design guide for training, the Cisco blueprint for AI/ML networking and the Cisco white paper on AI network challenges.

<!-- section: requirements | objectives: 2.1.1 -->
## Start from the traffic, not from the switch

Each workload stresses a different network, for a different reason:

| Workload | Dominant traffic | What limits it | Main requirement |
| --- | --- | --- | --- |
| Training over many servers | GPU-to-GPU exchanges at every step, in bursts at line rate, all GPUs at the same time | The slowest transfer | Backend: full bandwidth, no loss, short queues |
| Fine-tuning in one server | GPU-to-GPU over NVLink | GPUs, sometimes data loading | No backend needed; storage and frontend count |
| Inference on one server | User requests and answers, small volumes | GPU speed and memory | Frontend: latency, availability |
| Inference of a model split over several servers | GPU-to-GPU between servers for each request | Both | Backend with low latency, plus frontend |
| RAG | Queries to a vector database and document store | Lookup time added to each answer | Frontend and storage latency |
| Checkpoints and dataset loading | Large sequential transfers | Bandwidth to storage | Storage bandwidth per server (chapter 25) |

Training is **synchronous**: no GPU starts the next step before the exchange is finished for all. The measure that counts is **job completion time (JCT)**, not the average throughput of the links. If 99% of the transfers finish in 20 ms and 1% need 40 ms, every GPU waits 40 ms. This is **tail latency**.

> **Exam trap.** A low average latency and a low average link utilization do not prove that a training fabric is good. The exchanges come in bursts, and the slowest path sets the pace.

<!-- section: units-transfer-time | objectives: 2.1.1 -->
## Convert, then compare

Network rates are in **bits** per second, while model sizes, GPU memory and NVLink are in **bytes**. Divide by 8. The time to send a message is about:

```text
time = latency + (size in bytes x 8) / rate in bits per second
```

| Message | 100 Gbps | 200 Gbps | 400 Gbps | 800 Gbps |
| --- | --- | --- | --- | --- |
| 1 GB | 80 ms | 40 ms | 20 ms | 10 ms |
| 10 GB | 0.8 s | 0.4 s | 0.2 s | 0.1 s |
| 4 KB frame (4,096 bytes) | 328 ns | 164 ns | 82 ns | 41 ns |

Compare with a latency of 4.5 microseconds across a spine-leaf fabric:

- For a **1 GB** transfer at 400 Gbps, latency is 0.02% of the time. Only bandwidth matters, and doubling the port speed halves the time.
- For a **4 KB** message, latency is 98% of the time. Moving from 400 to 800 Gbps saves 41 ns out of about 4,600 ns, less than 1%. Fewer hops and empty queues help, faster ports do not.

> **Exam tip.** Large messages: choose bandwidth and a non-blocking fabric. Small and frequent messages: choose fewer hops and no queuing. Synchronous training has both, which is why both are required on the backend.

<!-- section: bandwidth-per-fabric | objectives: 2.1.1 -->
## Bandwidth per GPU, fabric by fabric

| Fabric | Starting point | For a server with 8 GPUs | Oversubscription |
| --- | --- | --- | --- |
| Backend, 2-8-9-400 server (UCS C885A M8) | 400 Gbps per GPU | 8 × 400G = 3,200 Gbps | None: 1:1 |
| Backend, 2-8-5-200 server (UCS C845A M8) | 200 Gbps per GPU, one 400G adapter for two GPUs | 4 × 400G = 1,600 Gbps | None: 1:1 |
| Storage | At least 12.5 Gbps per GPU | 100 Gbps | Follow the storage design |
| Frontend with training and inference | At least 25 Gbps per GPU | 200 Gbps | Up to 4:1 is a safe start |

The storage and frontend figures come from NVIDIA's reference architectures and are repeated in the Cisco design guide. They are minimums: a stated checkpoint window or dataset rate takes precedence.

The frontend can be oversubscribed because its traffic is varied and users are rarely all active at once. The backend cannot, because all GPUs send at the same time by design. "Most data center networks run at 3:1" is an argument for the frontend only.

> **Exam trap.** 12.5 Gbps per GPU is not 12.5 GB/s per GPU. For 8 GPUs, the storage minimum is 100 Gbps, which is 12.5 GB/s for the **whole server**.

<!-- section: non-blocking | objectives: 2.1.1 -->
## Sizing a non-blocking fabric

A leaf is **non-blocking** when its uplink bandwidth equals its server-facing bandwidth:

```text
oversubscription = server-facing bandwidth / uplink bandwidth
48 x 400G down and 16 x 400G up  = 19.2 / 6.4 Tbps = 3:1  (blocking)
32 x 400G down and 32 x 400G up  = 12.8 / 12.8 Tbps = 1:1 (non-blocking)
```

At 3:1, each GPU gets only a third of its port speed when all of them send to other leaves, so the exchange takes three times longer. In a non-blocking leaf, half of the ports go to GPUs and half to spines. Compare bandwidth, not port counts: 64 × 400G down and 32 × 800G up is also 1:1.

For a two-tier fabric with one 400G port per GPU, and switches that all have P ports of 400G:

1. Leaves = GPU ports / (P / 2), rounded up.
2. Uplinks = GPU ports. Spines = uplinks / P, rounded up.
3. Check that each leaf spreads its P / 2 uplinks **evenly** over the spines. If not, use more spines.
4. Maximum size of two tiers = P × P / 2 GPU ports.

| GPUs at 400G | 64 ports of 400G per switch | 128 ports of 400G per switch (64 ports of 800G) |
| --- | --- | --- |
| 256 | 8 leaves, 4 spines | 4 leaves, 2 spines |
| 512 | 16 leaves, 8 spines | 8 leaves, 4 spines |
| 1,024 | 32 leaves, 16 spines | 16 leaves, 8 spines |
| Two-tier maximum | 2,048 | 8,192 |

The Cisco blueprint gives the same result for 512 and 1,024 GPUs with 64-port Nexus 9364D-GX2A switches. Its 1,024-GPU design uses 2 links from each leaf to each spine. The Cisco AI POD for 256 GPUs uses six N9364E-SG2 switches.

Step 3 is where designs fail. For 384 GPUs with 64-port switches, the formula gives 12 leaves and 6 spines, but 32 uplinks do not divide by 6. Use 8 spines, with 4 links from each leaf to each spine. Unequal links would create the slow path that the design must avoid.

A fabric that is non-blocking on paper can still congest. If ECMP places two large flows on the same uplink, that link is full while another is idle. This is a load-distribution problem (chapter 34), and adding server ports does not fix it.

> **Exam trap.** The ports that connect GPUs cannot fill a leaf. A 64-port 400G leaf serves 32 GPUs at 400G in a non-blocking design, not 64.

<!-- section: latency | objectives: 2.1.1 -->
## Where latency comes from

| Component | Order of magnitude | How to reduce it |
| --- | --- | --- |
| Forwarding inside a switch | About 1.5 microseconds for the switches in the Cisco blueprint | Fewer switches on the path, fixed switches, cut-through switching |
| Propagation in the cable | 5 ns per meter: 0.5 microsecond for 100 m, 50 microseconds for 10 km | Shorter distance |
| Serialization | 82 ns for a 4 KB frame at 400 Gbps | Faster ports |
| **Queuing** | Variable: about 800 ns behind 10 frames of 4 KB at 400 Gbps, much more under congestion | Non-blocking design, congestion control, load distribution |

The first three are fixed when the network is built. Only queuing changes while it runs, so it is the one to watch in operations.

Count the **switches** on the path. In a two-tier fabric, two servers on the same leaf cross 1 switch, about 1.5 microseconds. On different leaves, they cross 3 (leaf, spine, leaf), about 4.5 microseconds, the maximum given in the blueprint. A third tier, the super-spine, adds two more switches to the longest path. The design guide describes the same paths as one hop inside a leaf and two hops between leaves, so read how a question counts.

Two consequences for an evaluation:

- Prefer **two tiers** as long as the GPU count fits. If a larger design needs a third tier, keep each job inside one pod of the fabric where possible. The alternative is several separate two-tier fabrics, but then no job can span them.
- Distance matters. A backend stretched over 10 km adds 50 microseconds each way, about 11 times the latency of the local fabric. Do not split a synchronous training job across two sites without an explicit design for it. Inference replicas can be in both.

> **Exam trap.** Faster ports reduce serialization only. If the symptom is a long tail latency under load, the cause is queuing: check oversubscription, hashing and congestion control before buying 800G.

<!-- section: rail-optimized | objectives: 2.1.1 -->
## Rail-optimized cabling

A **rail** is the set of GPUs with the same rank (the same position) in all servers. In a **rail-optimized** design, the backend adapters of one rail connect to the same leaf: GPU 1 of every server to one leaf, GPU 2 of every server to its assigned leaf, and so on. Training software usually exchanges data between GPUs of the same rank, so this traffic crosses **one switch** and stays off the spines.

| Design, 8-GPU servers | Leaves per group | Rails per leaf | Consequence |
| --- | --- | --- | --- |
| 2-way | 2 | 4 | Small groups, simple cabling, starting point of the Cisco scale units |
| 4-way | 4 | 2 | Used in the 2-8-9-400 AI POD |
| 8-way | 8 | 1 | Largest rails; each server is cabled to 8 leaves, so rack layout and cable length need care |

The more leaves in the group, the more servers one rail can hold before traffic needs a spine. With 64-port leaves and 32 ports for GPUs, a 2-way group holds 32 / 4 = 8 servers (64 GPUs), and an 8-way group holds 32 servers (256 GPUs).

What about GPUs of **different** ranks in different servers? Two paths exist. The traffic goes through the spines, or NCCL uses **PXN**: the sending GPU passes the data over NVLink to the GPU of the same server that sits on the right rail, and this GPU's adapter sends it through one leaf. PXN depends on NVLink between the GPUs, so it suits HGX servers. It is on by default, and [`NCCL_PXN_DISABLE=1`](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html) turns it off.

The NCCL variable `NCCL_CROSS_NIC` must match the cabling. Value 0 keeps each ring on the same adapter, for networks with one switch per rail and slow links between rails. Value 1 allows different adapters, for servers whose adapters all connect to the same switch. The default, 2, prefers the same adapter but can change it.

> **Exam trap.** Rail-optimized does not mean "all the adapters of a server on one leaf". That is top-of-rack cabling: the GPUs of one server already have NVLink between them, so sharing a leaf brings them nothing. Rail-optimized also does not remove the need for spines and a non-blocking design.

<!-- section: worked-evaluation | objectives: 2.1.1 -->
## A worked evaluation

Example Corp plans 32 servers with 8 GPUs and one 400G backend adapter per GPU. One job will use all the GPUs. The servers also serve inference. The team proposes 64-port 400G leaves with 48 ports to servers and 16 uplinks, "because the average load will be 30%".

1. **Backend bandwidth.** 32 × 8 = 256 ports of 400G, so 102.4 Tbps.
2. **Proposal.** 48 down and 16 up is 3:1. Rejected: a job on all GPUs sends at line rate at the same moment, so the average load does not matter.
3. **Correct size.** 256 / 32 = 8 leaves, 256 / 64 = 4 spines, 8 links from each leaf to each spine.
4. **Cabling.** 8 leaves and 8 rails: one rail per leaf, 32 servers per leaf. Traffic of the same rank crosses one switch.
5. **Frontend.** 25 Gbps × 256 GPUs = 6.4 Tbps for the cluster, or 200 Gbps per server, in a separate fabric that can be oversubscribed.
6. **Storage.** 12.5 Gbps × 256 = 3.2 Tbps, or 400 GB/s, to compare with the storage system.

| Requirement in the stem | Decision |
| --- | --- |
| One training job on all servers | Non-blocking backend, 1:1 |
| Fine-tuning jobs that each fit in one server | NVLink is enough; a backend fabric can wait |
| Lowest latency between GPUs of the same rank | Rail-optimized, one switch |
| 600 GPUs, 64-port 400G switches | Two tiers are enough (maximum 2,048) |
| User-facing inference only | Frontend latency and availability, not a 400G backend |
| Low cost on user traffic | Oversubscribe the frontend, never the backend |

<!-- section: key-points -->
## Key points

- Synchronous training waits for the slowest transfer: judge the fabric on job completion time and tail latency, not on averages.
- Divide bits by 8 to get bytes: 400 Gbps is 50 GB/s, so 1 GB takes 20 ms.
- Bandwidth dominates large messages; latency dominates small ones.
- Backend: 200 or 400 Gbps per GPU and 1:1. Storage: at least 12.5 Gbps per GPU. Frontend: at least 25 Gbps per GPU with inference, and up to 4:1.
- Non-blocking leaf: half of the bandwidth to servers, half to spines, spread evenly. Two tiers of P-port switches connect P × P / 2 GPUs.
- One switch adds about 1.5 microseconds in the Cisco blueprint, so 4.5 microseconds across leaf, spine and leaf. Fiber adds 5 microseconds per kilometer. Queuing is the variable part.
- Rail-optimized: same GPU rank, same leaf, one switch. PXN uses NVLink to change rail inside the server.
