Compute is chosen in the opposite order from a classic server. The model decides how much GPU memory is needed, the GPU memory decides how many GPUs must cooperate, their cooperation decides the interconnect, and only then come the CPUs, the host memory and the NICs. This chapter follows that order for objective 2.2.1, with the arithmetic that turns a requirement into a server choice. Chapter 14 described the components. GPU sharing, scaling and failures are in chapter 24.

<!-- section: gpu-memory-inference | objectives: 2.2.1 -->
## GPU memory for inference

A model that does not fit in GPU memory does not run, however fast the GPU is. A Cisco [validated design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cch_nutanix_gpt.html) gives the sizing formulas for a large language model:

```text
Model memory  = parameters x precision (bytes)
KV cache      = 2 x batch size x context size x layers x model dimension x precision (bytes)
Total memory  = model memory + KV cache
```

The factor 2 stands for keys and values. The context size counts input **and** output tokens. Parameters, layers and model dimension come from the model card, while batch size and context are your choices. One billion parameters at one byte each is 1 GB, so the weights are easy to estimate:

| Weights | FP32 (4 bytes) | FP16 (2 bytes) | INT8 (1 byte) | INT4 (0.5 byte) |
| --- | --- | --- | --- | --- |
| 8 billion parameters | 32 GB | 16 GB | 8 GB | 4 GB |
| 70 billion | 280 GB | 140 GB | 70 GB | 35 GB |
| 405 billion | 1,620 GB | 810 GB | 405 GB | 202.5 GB |

The validated design's own example is a Llama 2 model of 6.74 billion parameters in FP16, with 32 layers, a model dimension of 4,096, 1,024 input tokens, 1,024 output tokens and a batch of 8:

```text
Model memory = 6.74e9 x 2                           = 13.48 GB
KV cache     = 2 x 8 x (1024 + 1024) x 32 x 4096 x 2 =  8.59 GB
Total                                                = 22.07 GB
```

The weights are a fixed cost and the KV cache grows with use. Multiply the batch by four, from 8 to 32, and the cache becomes 34.36 GB, more than the weights, for a total of 47.84 GB. Multiplying the context by four has exactly the same effect. This is why an inference server that worked in the pilot runs out of memory with real users. The formula is an upper estimate for recent models: many use grouped-query attention, which stores fewer keys and values. Runtime overhead comes on top, so keep a margin.

> **Exam trap.** "A 70B model in FP16 needs 140 GB and the GPU has 141 GB, so one GPU is enough" is wrong. Only 1 GB is left for the KV cache and the runtime. The answer is two GPUs, or a lower precision such as INT8, if the accuracy loss is acceptable.

<!-- section: gpu-memory-training | objectives: 2.2.1 -->
## GPU memory for training and fine-tuning

Training needs several times the memory of the weights, because gradients, optimizer states and activations are kept too. Parameter-efficient methods train only a small part of the model. The Cisco AI POD [training design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) publishes estimates for a Llama 3.1 model of 70 billion parameters on 141 GB GPUs (NVIDIA H200):

| Method | Precision | Memory | GPUs |
| --- | --- | --- | --- |
| Full fine-tuning | 32-bit | 1,200 GB | 9 |
| Full fine-tuning | 16-bit | 600 GB | 5 |
| LoRA | 16-bit | 160 GB | 2 |
| QLoRA | 8-bit | 80 GB | 1 |
| QLoRA | 4-bit | 48 GB | 1 |

Divide the memory by the GPU memory and **round up**: 600 / 141 = 4.3, so five GPUs. The guide says that real needs vary with the dataset, the optimizations and the architecture.

Then compare with what a server can hold. Nine GPUs do not fit in an eight-GPU server, so the 32-bit case needs a backend network between servers. The 16-bit case stays inside one server, on NVLink. A change of precision can remove a network requirement.

> **Exam tip.** Read the method before the model size. Full fine-tuning of a 70B model fills most of an eight-GPU server, while QLoRA of the same model fits on one GPU. Proposing an HGX cluster for QLoRA is overspending.

<!-- section: gpu-memory-or-speed | objectives: 2.2.1 -->
## Memory, bandwidth or compute: which GPU property decides

GPU count alone means little. Eight 48 GB GPUs offer 384 GB in total, and four 96 GB GPUs offer the same 384 GB. The second set is better for a model of 80 GB, which fits on one GPU and needs no traffic between GPUs. The first is better for many small, independent models.

Three properties answer three different symptoms:

| Property | It limits | Typical sign |
| --- | --- | --- |
| Memory **capacity** | Model size, batch size, context length, concurrent users | Out-of-memory errors, requests queued with a small batch |
| Memory **bandwidth** | The **decode** phase, which produces the tokens one after the other | Slow token rate with modest compute use |
| Compute | The **prefill** phase, which reads the prompt, and training | Long time to first token with long prompts |

NVIDIA's Dynamo documentation describes prefill as compute-bound and decode as memory-bound. This is the basis of **disaggregated serving**, which places the two phases on different GPU pools that scale separately. The KV cache must then move from one pool to the other, so the design needs NVLink inside a node, or RDMA between nodes. It is [not automatically better](https://docs.nvidia.com/dynamo/kubernetes/disaggregated-serving/overview): with small models, short prompts, few simultaneous requests or no fast path for the cache, one pool is simpler and often faster.

<!-- section: gpu-connectivity | objectives: 2.2.1 -->
## GPU connectivity inside the server

When a model is split over several GPUs, they exchange data for every step. Three paths exist, with very different speeds. All figures below are per direction:

| Path | Bandwidth per direction | In Gb/s |
| --- | --- | --- |
| NVLink on an HGX H200 board (900 GB/s bidirectional) | 450 GB/s | 3,600 |
| PCIe Gen5 x16 | About 63 GB/s | About 504 |
| One 400 Gb/s NIC | 50 GB/s | 400 |

NVLink is thus nine times faster than the 400 Gb/s NIC of the same GPU, and about seven times faster than PCIe. A vendor's "900 GB/s" counts both directions, and a "400G" port counts one, in bits. Convert before comparing.

The Cisco UCS choices follow from this table:

| Server | GPU connectivity | Fits |
| --- | --- | --- |
| UCS C885A M8 | Eight GPUs on a baseboard, all connected through NVSwitch with NVIDIA HGX options, or a full mesh with AMD GPUs; one backend NIC per GPU | Large training jobs, very large models |
| UCS C845A M8 | 2, 4, 6 or 8 PCIe GPUs; two-way or four-way NVLink bridges with H200 NVL; two GPUs per backend NIC | Fine-tuning, inference, RAG, mixed workloads |
| UCS X-Series with X580p PCIe node | Up to four PCIe GPUs per node, reached from the compute nodes through X9516 X-Fabric modules, shared by up to two compute nodes | Inference and enterprise applications in an existing chassis |

Check the GPU model as well as the server. The design guide notes that the L40S and the RTX PRO 6000 **do not support NVLink**. In a C845A with these GPUs, everything exchanged between GPUs crosses PCIe. They suit models that fit on one GPU. For a model split over four GPUs, H200 NVL cards with a four-way bridge are the better choice in the same chassis.

> **Exam trap.** Bridges connect groups of two or four cards. They do not turn an eight-GPU PCIe server into an NVSwitch system, where any GPU reaches any other at full speed. "All eight GPUs communicate at NVLink speed" requires a baseboard design such as the C885A.

GPU options change quickly: several C885A options passed their last order date in 2026, and the UCS C880A M8 carries the NVIDIA HGX B300. Verify the current data sheet before a purchase, and take the GPU and its memory from the exhibit in a question.

<!-- section: nic-ratio | objectives: 2.2.1 -->
## GPU to NIC: the way out of the server

The names of the reference designs give the ratio: **CPUs-GPUs-NICs-bandwidth**. In 2-8-9-400, two CPUs and eight GPUs come with nine network adapters, eight for the backend and one for the frontend, at 400 Gb/s per GPU. In 2-8-5-200, four backend adapters serve eight GPUs, which leaves 200 Gb/s per GPU.

| Requirement | Ratio |
| --- | --- |
| Training over many servers, all GPUs exchanging gradients | 1:1 |
| Fine-tuning that mostly stays in one server, inference on one or a few GPUs | 2:1 is acceptable |
| Inference on one GPU with no GPU-to-GPU traffic between servers | Frontend NICs may be enough |

**Placement** matters as much as speed. With GPUDirect RDMA, the NIC reads and writes GPU memory directly. The path is short if the GPU and its NIC sit under the same PCIe switch, and long if data crosses the link between the two CPU sockets. A balanced server spreads GPUs and NICs evenly over both sockets. A 400 Gb/s NIC needs a Gen5 x16 slot: about 504 Gb/s are available there, and only half of that in an x8 slot.

<!-- section: cpu-resources | objectives: 2.2.1 -->
## CPU resources

The CPU does not train the model, but it can starve the GPUs. It loads and decodes data, tokenizes text, runs the storage and network stacks, schedules GPU work and hosts the containers. For eight-GPU HGX servers, NVIDIA's [reference architecture](https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/components.html) asks for:

| Item | Minimum | Recommended |
| --- | --- | --- |
| Sockets | 2 | |
| Physical cores per socket | 48 | 56 |
| Cores per GPU (derived) | 12 | 14 |
| Base clock | 2.1 GHz | |

The C885A, with two 64-core processors, offers 16 cores per GPU. For the PCIe GPUs of a C845A M8 or of an X-Series node, Cisco's [FlashStack AI POD guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html) quotes another NVIDIA minimum: seven physical cores per GPU, plus two per GPU for the operating system or virtualization. What moves the need up or down:

- **More cores**: image and video pipelines with decoding and augmentation on the CPU, many small inference containers, retrieval and vector search on the CPU in a RAG application.
- **Higher clock**: work that depends on a few threads, such as launching GPU kernels.
- **Fewer cores**: data prepared in advance, or [GPUDirect Storage](https://docs.nvidia.com/gpudirect-storage/design-guide/gpudirect-storage-benefits.html), which avoids the copy through a CPU buffer. GPUDirect Storage brings little if the CPU must still process the data.

Low GPU utilization with the CPUs at 100 % is a CPU or data-pipeline problem. Adding GPUs makes it worse.

**NUMA**: each socket has its own memory and PCIe devices. Keep a model-serving instance, its cores, its memory and its GPUs in one NUMA domain when possible, and treat a placement across domains as an exception.

<!-- section: host-memory | objectives: 2.2.1 -->
## Host memory

Host memory holds the file cache, the data-loading buffers, model weights during loading, and KV cache moved out of the GPU. The published rules have different scopes:

| Source | Rule | Applied to |
| --- | --- | --- |
| Cisco AI POD [with FlashStack](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html) (August 2026) | At least **three times** the combined memory of the GPUs assigned to the compute node | UCS X-Series compute nodes with an X580p. Four 96 GB GPUs: 384 GB, so at least 1,152 GB |
| Same guide | A minimum for each GPU model and number of GPUs, in the table below | UCS C845A M8 |
| NVIDIA HGX reference architecture | At least 1.5 TB, spread evenly over sockets and channels | An eight-GPU HGX server |

| GPUs in a C845A M8 | RTX PRO 6000 (96 GB) | H200 NVL (141 GB) |
| --- | --- | --- |
| 2 | 384 GB | 1 TB |
| 4 | 768 GB | 2 TB |
| 6 | 1 TB | 3 TB |
| 8 | 2 TB | 4 TB |

Do not carry a rule over to another server. Eight RTX PRO 6000 GPUs hold 768 GB, and the C845A table asks for 2 TB, not for three times 768 GB (2,304 GB). Apply the rule that the requirement names.

Capacity is not the only criterion. Memory bandwidth depends on the number of populated channels and on their speed, and the NVIDIA architecture asks for modules on **all** the channels. On a server with 24 channels, 24 modules of 128 GB give 3,072 GB at full bandwidth. Twelve modules of 256 GB give the same capacity, but half of the channels stay empty, and the theoretical bandwidth is halved.

> **Exam tip.** Host memory never replaces GPU memory for a model that does not fit. Moving weights over PCIe at about 63 GB/s, when the GPU's own memory delivers terabytes per second, keeps the job alive but not its performance.

<!-- section: sizing-example | objectives: 2.2.1 -->
## From requirement to server

A hospital group wants to serve a 70B model on its own servers, in FP16 because the clinical team refuses lower precision. The exhibit gives 60 GB of KV cache at the required concurrency and 10 % overhead.

1. Memory: 140 + 60 = 200 GB, plus 10 % = 220 GB.
2. GPUs: 220 / 141 = 1.56, so **two** H200 NVL GPUs per instance. With 96 GB GPUs, 220 / 96 = 2.3, so three, and in practice four, because the split must divide the attention heads of the model evenly.
3. Connectivity: the two GPUs exchange data for every token, so they need an NVLink bridge. No backend network is required for an instance that stays in one server.
4. Server: a C845A with two or four GPUs. A C885A would work, but its NVSwitch and eight backend NICs would be paid for and not used.
5. Host: the C845A table asks for at least 1 TB of system memory with two H200 NVL GPUs, and 2 TB with four.

If the same group later trains a model over 64 GPUs, every answer changes: 1:1 NICs, NVSwitch, lossless backend.

<!-- section: key-points -->
## Key points

- Weights = parameters x bytes per parameter: 70B is 140 GB in FP16, 70 GB in INT8 and 35 GB in INT4. Add the KV cache and overhead.
- The KV cache grows in proportion to batch size and context length. It is why memory runs out when users arrive.
- Full fine-tuning needs several times the memory of the weights. LoRA and QLoRA reduce it to one or two GPUs for a 70B model.
- Divide by the memory of one GPU and round up. Then check whether the result fits in one server.
- Decode is bound by memory, prefill by compute.
- NVLink at 900 GB/s bidirectional is 450 GB/s per direction, nine times a 400 Gb/s NIC (50 GB/s).
- C885A: eight GPUs on a baseboard and 1:1 NICs. C845A: 2 to 8 PCIe GPUs, bridges only with some models, 2:1 NICs.
- CPU: at least 12 cores per GPU and 14 recommended in NVIDIA's HGX design; seven, plus two for the system, for the PCIe GPUs of Cisco's FlashStack AI POD guide. Keep a GPU, its NIC and its memory in one NUMA domain.
- Host memory: three times the GPU memory for X-Series compute nodes with an X580p, a table by GPU model for the C845A M8 (1 TB for two H200 NVL), at least 1.5 TB for an HGX server. Populate every channel.
