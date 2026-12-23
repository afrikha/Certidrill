An AI project usually reaches the data center team as a wish: "we need GPUs". A design needs figures: how large the model is, how many copies must run, how fast the GPUs must exchange data, and how many kilowatts the rack can feed. This chapter covers objective 2.5.1. It turns these figures into compute requirements, in the order in which they constrain each other, and compares the Cisco UCS options. Chapter 11 introduced training, inference, GPUs and DPUs, and chapters 12 and 13 cover the network between the servers.

<!-- section: workload-to-requirement | objectives: 2.5.1 -->
## From the workload to the resource that limits it

| Workload | Limiting resource | Consequence for the servers |
| --- | --- | --- |
| Training a large model from the start | Number of GPUs and the exchange between them | Many identical eight-GPU servers, one network adapter per GPU |
| Full fine-tuning of a large model | GPU memory, several times the size of the model | Often one eight-GPU server |
| Fine-tuning of a small part of the model (LoRA, QLoRA) | GPU memory, much less | One or two GPUs |
| Inference on a large language model | GPU memory and its bandwidth, then the number of users | A few GPUs per copy, and as many copies as the load requires |
| Classic machine learning on tables, data preparation | CPU cores and system memory | Ordinary compute nodes, no GPU in many cases |
| Inference at a remote site | Space, power, no local staff | One or two small GPUs in a compact, remotely managed system |

Cisco's [AI POD design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) shows the distance between these lines for one 70-billion-parameter model. Its training used more than 256 GPUs. Full fine-tuning in 16-bit precision needs about 600 GB of GPU memory, and QLoRA in 4-bit precision about 48 GB.

> **Exam trap.** "The model has 70 billion parameters" doesn't size anything alone. Ask what is done with it, at which precision and for how many users.

<!-- section: gpu-memory | objectives: 2.5.1 -->
## GPU memory and the number of GPUs

GPU memory comes first, because a model that doesn't fit doesn't start. For inference, add three parts:

```text
Weights          parameters x bytes per parameter
                 16-bit = 2 bytes, 8-bit = 1 byte, 4-bit = 0.5 byte
Context cache    grows with the number of simultaneous requests
                 and with the length of the text
Margin           software and working memory
```

Then divide by the memory of **one** GPU and round up. A copy that needs 170 GB takes two 141 GB GPUs, but four 48 GB GPUs. The total memory is similar in both cases. The difference is the traffic: a model split over four GPUs exchanges more data between them.

System memory doesn't replace GPU memory. It is a staging area for data and model files.

| Symptom in service | Missing resource | What doesn't help |
| --- | --- | --- |
| The model doesn't load | GPU memory per copy | More CPU cores, faster network |
| Requests wait at peak hours, each answer is fast | Copies of the model | A larger GPU for the single copy, if it is already fast enough |
| GPUs often idle, CPUs at 100 % | CPU cores or data preparation | More GPUs |
| Training slows down when a second server joins | Network between GPUs | More memory |

<!-- section: interconnect | objectives: 2.5.1 -->
## How the GPUs talk to each other

| Situation | Requirement | Server design |
| --- | --- | --- |
| The model fits in one GPU | None between GPUs | Independent PCIe GPUs |
| The model is split over 2 or 4 GPUs | A fast link between these GPUs | PCIe GPUs with NVLink bridges, on models that support them |
| All eight GPUs work on one job | Every GPU reaches every other at full speed | Eight-GPU baseboard with a switched interconnect |
| The job is larger than one server | GPUs exchange data between servers with RDMA | One backend adapter per GPU, and a lossless fabric (chapters 13 and 19) |

Not all GPUs accept a bridge. In Cisco's [FlashStack AI design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html), the H200 NVL does, while the L40S, the RTX PRO 4500 and the RTX PRO 6000 exchange data over PCIe. They suit models that fit in one GPU.

> **Exam trap.** Eight GPUs in one chassis aren't one group of eight. In a server with PCIe cards or in an X-Series chassis, the fast groups contain two or four GPUs.

<!-- section: host-resources | objectives: 2.5.1 -->
## CPU, memory, storage and adapters around the GPUs

A GPU that waits is the most expensive component of the rack. The rest of the server exists to feed it. The FlashStack guide gives usable rules:

| Resource | Rule | Example |
| --- | --- | --- |
| CPU cores | At least 7 physical cores per GPU, plus 2 per GPU for the operating system or the hypervisor | 4 GPUs: 4 × 9 = 36 cores |
| System memory, X-Series with X580p | At least three times the memory of the GPUs assigned to the node | 2 GPUs of 141 GB: 3 × 282 = 846 GB |
| Placement | A copy of the model, its cores, its GPUs and its adapter in one CPU and PCIe domain | One copy per CPU socket |
| Local NVMe drives | A cache for models and data. Shared storage keeps the reference copy | |

The memory rule belongs to that platform. For its C845A server, the same guide publishes minimums per GPU model instead.

Network adapters have two separate roles. The **frontend** carries users, storage and management, and a pair of ordinary high-speed ports is often enough. The FlashStack guide targets at least 25 Gbps per GPU for applications and inference, plus 12.5 Gbps per GPU for storage. The **backend** carries the traffic between GPUs of different servers. An inference service whose copies each fit in one server has no need for a backend. In that design, a group of two GPUs has a **single** backend link: its loss is covered by copies on other servers behind another leaf, not by a second link.

<!-- section: ucs-options | objectives: 2.5.1 -->
## The Cisco UCS options

| | UCS C885A M8 | UCS C845A M8 | X-Series with X580p |
| --- | --- | --- | --- |
| GPUs | 8 on a baseboard, fixed | 2, 4, 6 or 8 PCIe cards of one model | Up to 4 per PCIe node, 8 per chassis |
| Interconnect | All eight | Bridges of 2 or 4 (H200 NVL) | Bridges of 2 (H200 NVL) |
| Backend adapters | One 400G per GPU | One 400G for two GPUs | One 400G for two GPUs, in the X-Fabric module |
| Fits | Large training jobs | Dedicated inference and fine-tuning, growth by two GPUs | GPUs next to ordinary workloads, shared chassis and policies |
| Limits | Power, no smaller size | A dedicated server | Two hosts per PCIe node ([Intersight](https://intersight.com/help/saas/resources/server_policies)), two PCIe nodes per chassis |

A copy split over four GPUs with NVLink therefore needs a C845A M8. The FlashStack design pairs each X580p with one host only; the Intersight policy lets two share it.

Two points decide many designs:

- **Operations.** X-Series nodes with GPUs use the same server profiles as the other nodes, with a policy that assigns the GPUs (chapter 25). The AI POD guide describes narrower Intersight functions for the C885A: inventory, health, power and metrics, without firmware management. A team that requires one procedure for all servers must check this point.
- **Virtualization.** A GPU can be given whole to a virtual machine, or divided between several. If a requirement asks for several small services on one GPU, choose a GPU and a software stack that support this division. With MIG, an H200 NVL gives up to seven isolated instances.

<!-- section: power-cooling | objectives: 2.5.1 -->
## Power and cooling as a limit

The [specifications of the C885A M8](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/c885A/install/b_c885a-m8-server-hig/m_server-specifications.html) give a maximum of about 12.5 kW. Many racks were built for less, so the calculation rounds **down**:

```text
Rack budget 30 kW:   30 / 12.5 = 2.4   ->  2 servers, 16 GPUs
Rack budget 10 kW:   10 / 12.5 = 0.8   ->  none
```

Free rack units mean nothing here. If the budget can't change, the choices are fewer GPUs per rack, smaller GPUs or another room. Practically all this power becomes heat, so the cooling must follow the same figure. Redundancy counts too: each of the two feeds must carry the whole load alone.

> **Exam trap.** The rack has 20 free units and the server takes 8, so two servers fit. This is true for the space and false for a 20 kW budget: 2 × 12.5 = 25 kW.

<!-- section: worked-example | objectives: 2.5.1 -->
## Worked example: an internal assistant in an existing chassis

```text
R1  One copy of the model needs 170 GB of GPU memory, all included
R2  The GPUs of one copy exchange data at every step: NVLink required
R3  One copy carries the full load. The service survives the loss of
    one server or one PCIe node
R4  Use the existing X9508 chassis, already managed by Intersight:
    2 nodes in slots 4 and 8, 6 free slots, no X-Fabric modules.
    No other rack space
R5  Grid power mode, 8.4 kW usable. The chassis draws 3.0 kW today

Estimates   new compute node 1.0 kW, GPU 0.6 kW
```

1. **GPUs per copy**: 170 / 141 = 1.2, so two 141 GB GPUs with a bridge. With 48 GB GPUs, 170 / 48 = 3.5, so four, and R2 fails because this model has no NVLink.
2. **Copies**: R3 asks for two, on different servers: 2 × 2 = 4 GPUs.
3. **PCIe nodes**: one X580p holds four GPUs, but its loss would stop both copies. Two X580p nodes with two GPUs each are needed.
4. **Slots**: GPUs in slots 1 to 4 serve only servers in slots 1 to 4. The first X580p goes in slots 1-2 with its new server in slot 3, the second in slots 5-6 with its server in slot 7. The existing nodes keep slots 4 and 8, and the chassis is full.
5. **Host**: at least 846 GB of memory and 2 × 9 = 18 cores per server.
6. **Power**: 3.0 + 2 × 1.0 + 4 × 0.6 = 7.4 kW, below 8.4 kW.

| Option | Result |
| --- | --- |
| A. One C885A M8 | Fails R3 (one server) and R4 |
| B. Two C845A M8 with two H200 NVL each | Fails R4 only: no rack space |
| C. One X580p with four H200 NVL, shared by two servers | Fails R3: the PCIe node is a single point of failure |
| D. Two X580p with 48 GB GPUs | Fails R2 |
| E. Two X580p with two H200 NVL each, two new servers, two X9516 modules | Meets all |

**Cost of option E.** Two X-Fabric modules, two PCIe nodes that stay half empty, and no free slot. The X580p also requires Intersight Managed Mode, which R4 gives.

**What remains exposed.** Both copies are in one chassis. R3 doesn't ask for more, but a requirement such as "survives the loss of a chassis" would need a second one. For growth, two more GPUs fit in each PCIe node, and the power decides: 4 × 0.6 = 2.4 kW more gives 9.8 kW, above the 8.4 kW of the Grid mode.

<!-- section: key-points -->
## Key points

- Size in this order: use of the model, GPU memory per copy, GPUs per copy, interconnect, copies, then CPU, system memory, adapters and power.
- Divide by the memory of one GPU and round up. Divide the rack budget by the power of one server and round down.
- System memory and CPU cores feed the GPUs. They never replace GPU memory.
- One job over eight GPUs needs a baseboard server. Models that fit in one, two or four GPUs suit PCIe cards.
- Backend adapters are for jobs that span several servers. Inference inside one server doesn't need them.
- C885A for large training, C845A for dedicated inference and fine-tuning, X580p for GPUs in a chassis with other workloads.
- Availability of inference comes from copies on separate servers and separate PCIe nodes.
