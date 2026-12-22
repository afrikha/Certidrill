A GPU server is a small network in its own right: CPUs, GPUs, memory, network adapters and drives, joined by PCI Express (PCIe) and, between the GPUs, by NVLink. Where two GPUs sit decides which of these paths their traffic takes, and the paths differ in bandwidth by an order of magnitude. This chapter covers objective 1.5.2: the parts of a GPU server, the two families of GPU server that Cisco sells, NVLink and NVSwitch, NVLink bridges, rack-scale NVLink, and the PCIe path from a GPU to its network adapter. How many servers and which GPU to choose from requirements is the subject of chapter 23. Sources are the Cisco AI POD design guide for training and fine-tuning, Cisco UCS data sheets and NVIDIA documentation.

<!-- section: server-anatomy | objectives: 1.5.2 -->
## What is inside a GPU server

| Component | Role in an AI workload | What happens when it is undersized |
| --- | --- | --- |
| CPU | Runs the operating system, prepares and loads data, launches GPU work, drives I/O | GPUs wait for data; GPU utilization drops while CPU cores are full |
| System memory (DDR5) | Staging area for datasets, page cache, checkpoint preparation | Data loading slows down |
| GPU | Runs the matrix computations in parallel | The job takes longer |
| GPU memory (HBM) | Holds the model, the intermediate results of the current batch and, in inference, the conversation context | The job does not start or stops with an out-of-memory error |
| NVLink and NVSwitch | GPU-to-GPU traffic inside one NVLink domain | Collective operations slow down |
| PCIe Gen5 | Links CPUs, GPUs, network adapters and NVMe drives | GPUs, adapters and drives compete for lanes |
| East-west adapters | GPU-to-GPU traffic between servers (backend fabric) | Training spread over several servers stalls |
| North-south adapters | Users, storage, management (frontend fabric) | Slow data loading and checkpoints |
| Local NVMe drives | Cache for datasets and container images | More reads from shared storage |

Two resources are often confused. **GPU memory capacity** decides whether a model fits. **GPU count and speed** decide how fast it runs. GPU memory belongs to each GPU: an 8-GPU server with 141 GB per GPU has 8 × 141 = 1,128 GB in total, but the software must split the model across the GPUs to use it.

> **Exam trap.** Adding system memory does not solve a GPU out-of-memory error. The model must fit in GPU memory: use GPUs with more memory, or distribute the model over more GPUs.

<!-- section: server-families | objectives: 1.5.2 -->
## Two families: HGX with SXM modules, and PCIe GPUs

GPUs come in two forms, and the form decides how they are interconnected.

| | Module GPUs (NVIDIA SXM on an HGX baseboard, AMD OAM) | PCIe card GPUs (NVIDIA MGX design) |
| --- | --- | --- |
| GPU count | Fixed, usually 8 | Flexible, for example 2, 4, 6 or 8 |
| GPU-to-GPU inside the server | Every GPU reaches every other GPU at full NVLink speed (NVSwitch, on HGX) | PCIe; on some models, NVLink bridges join 2 or 4 cards |
| Backend adapters | One per GPU | Often one for two GPUs |
| Best fit | Large training jobs, large models split over all GPUs | Inference, fine-tuning, several independent jobs, gradual growth |

NVIDIA reference architectures describe a server by four numbers: **CPUs – GPUs – network adapters – backend bandwidth per GPU in Gbps**. Cisco uses the same notation:

| Server | Design | Interconnect and backend |
| --- | --- | --- |
| Cisco UCS C885A M8 (8RU) | 2-8-9-400, HGX or AMD OAM | 8 GPUs, eight 400 Gbps backend adapters, one per GPU |
| Cisco UCS C880A M8 (10RU) | HGX B300 | 8 GPUs, eight integrated ConnectX-8 adapters for an 800G backend |
| Cisco UCS C845A M8 (4RU) | 2-8-5-200, MGX | 2 to 8 PCIe GPUs in even numbers, up to four 400 Gbps backend adapters, so two GPUs share one |
| Cisco UCS X-Series with X580p PCIe Node | PCIe GPUs in a modular chassis | Up to 4 GPUs per node, reached from the compute node through the X9516 X-Fabric modules |

In 2-8-9-400, the nine adapters are eight for the backend, one per GPU, and one DPU for the frontend. In a C845A, GPUs of different models cannot be mixed. In the 2-8-5-200 design, 8 GPUs share 4 × 400 = 1,600 Gbps, which gives the 200 Gbps per GPU of the name. An HGX server at 400 Gbps per GPU has 3,200 Gbps for the backend.

> **Exam tip.** "One large training job that uses all eight GPUs together" points to an HGX server. "Several inference services, start with two GPUs and grow" points to a PCIe GPU server.

<!-- section: nvlink-nvswitch | objectives: 1.5.2 -->
## NVLink and NVSwitch

**NVLink** is a direct GPU-to-GPU interconnect. **NVSwitch** is the chip that connects the NVLinks of all GPUs, so that every GPU communicates with every other at the full NVLink speed. On an HGX baseboard, the NVSwitch chips are on the board; there is nothing to cable.

| Platform | NVLink generation | GPU memory per GPU | Bandwidth per GPU | Total for 8 GPUs |
| --- | --- | --- | --- | --- |
| HGX H100 | Fourth | 80 GB | 900 GB/s | 7.2 TB/s |
| HGX H200 | Fourth | 141 GB | 900 GB/s | 7.2 TB/s |
| HGX B200 | Fifth | 180 GB | 1,800 GB/s | 14.4 TB/s |

These figures are **bidirectional**: 900 GB/s means 450 GB/s sent and 450 GB/s received at the same time. They are also in **bytes**, while Ethernet ports are quoted in **bits per second and per direction**. Convert before you compare:

| Link | As quoted | Per direction, in GB/s |
| --- | --- | --- |
| NVLink, fourth generation, one GPU | 900 GB/s bidirectional | 450 |
| NVLink, fifth generation, one GPU | 1,800 GB/s bidirectional | 900 |
| PCIe Gen5 x16 | 32 GT/s × 16 lanes | About 64 (raw rate) |
| 800G Ethernet adapter | 800 Gbps | 100 |
| 400G Ethernet adapter | 400 Gbps | 50 |

An H100 or H200 GPU therefore sends about 9 times faster to a neighbor in the same server (450 GB/s) than to a GPU in another server through its 400G adapter (50 GB/s). This is why software keeps the most intensive exchanges inside the server.

On HGX systems, a service named **Fabric Manager** configures the NVSwitch chips into one memory fabric, monitors the NVLinks and coordinates with the GPU driver. Stopping it loses the fabric state, and the GPUs must be reset to recover. On HGX H100 and later systems, the [Fabric Manager guide](https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html) gives this restart order:

1. Stop the CUDA applications and the services that use the GPUs, such as DCGM.
2. Stop Fabric Manager.
3. Reset the GPUs (`nvidia-smi -r`).
4. Start Fabric Manager.
5. Start the stopped services, then launch the CUDA applications.

While Fabric Manager is stopped, running CUDA jobs continue, but new ones fail to launch unless persistence mode is enabled. After a GPU reset, they fail even with persistence mode.

On the same systems, each GPU must **register** with the NVLink fabric before CUDA initialization starts. A GPU that fails to register loses NVLink peer-to-peer traffic and remains available for other work. If a link between a GPU and an NVSwitch fails, `nvidia-smi` shows an inactive NVLink. The setting `ACCESS_LINK_FAILURE_MODE`, which can remove such a GPU from NVLink peer-to-peer traffic, belongs to A100 systems: H100 systems ignore it.

> **Exam trap.** 900 GB/s and 400 Gbps are not in the same unit. 400 Gbps is 50 GB/s. An option that says "400G Ethernet is about half as fast as NVLink" confuses bits and bytes.

<!-- section: nvlink-bridges | objectives: 1.5.2 -->
## PCIe GPUs and NVLink bridges

PCIe GPUs have no NVSwitch. Without a bridge, they exchange data over PCIe, through a PCIe switch or through the CPU. Some models accept an **NVLink bridge**, a connector that joins two or four neighboring cards:

| GPU in a UCS C845A M8 | Memory | Bridge in the design guide |
| --- | --- | --- |
| NVIDIA H200 NVL | 141 GB | 2-way or 4-way NVLink |
| NVIDIA RTX PRO 6000 | 96 GB | None: PCIe only |
| NVIDIA L40S | 48 GB | None: PCIe only |

A bridge creates a small island, not an all-to-all fabric. With 2-way bridges, eight GPUs form four pairs. GPU 1 reaches its partner over NVLink and the six other GPUs over PCIe. Bridges are optional parts: they must be ordered, and the cards must be installed in adjacent slots. In the X580p node, only a 2-way bridge exists.

Placement matters even without a bridge. In a server with two CPUs and two PCIe switches, GPUs behind **different PCIe switches** communicate through the CPUs, which adds latency. Follow the population rules of the server's specification sheet, and keep a bridged group under the same CPU.

> **Exam trap.** "The server has eight GPUs, so all eight are connected by NVLink" is true for an HGX server and false for a PCIe GPU server. Check the GPU form, then the bridge.

<!-- section: rack-scale | objectives: 1.5.2 -->
## Scale-up and scale-out

Adding GPUs to a job can be done in two ways:

- **Scale-up**: more GPUs in the same **NVLink domain**. They exchange data over NVLink.
- **Scale-out**: more servers, joined by the **backend fabric**. They exchange data with RDMA over Ethernet (RoCEv2) or InfiniBand.

An HGX server is an NVLink domain of 8 GPUs, and its baseboard cannot be joined to another by NVLink. Rack-scale systems enlarge the domain. In an NVIDIA GB200 or GB300 **NVL72**, 72 GPUs and 36 Grace CPUs sit in 18 compute trays, and 9 NVLink switch trays connect all the GPUs at 1.8 TB/s each. The total is 72 × 1.8 = 129.6 TB/s, which NVIDIA rounds to 130 TB/s. The rack is liquid-cooled. Cisco lists the GB300 NVL72 in its Nexus Hyperfabric solution (chapter 16).

| | Scale-up | Scale-out |
| --- | --- | --- |
| Technology | NVLink and NVSwitch | Ethernet with RoCEv2, or InfiniBand |
| Limit | Size of the NVLink domain: 8 GPUs, or 72 in a rack-scale system | Size of the fabric: thousands of GPUs |
| Managed by | GPU software (Fabric Manager and driver) | Network team (NX-OS, Nexus Dashboard) |
| Typical fault | GPU or NVLink error in the server | Congestion, pause frames, bad optics, wrong QoS |

The two are complementary. A 256-GPU cluster of HGX servers uses NVLink inside each of its 32 servers and the backend fabric between them.

> **Exam trap.** NVLink does not replace the backend network, and Nexus switches do not carry NVLink. A question about GPUs in different HGX servers is always a question about the backend fabric.

<!-- section: gpudirect-pcie | objectives: 1.5.2 -->
## From GPU to network: GPUDirect and PCIe locality

Without help, data leaving a GPU is copied to system memory, then read by the network adapter: two trips and CPU work. Two features remove the detour:

| Feature | Direct path | Used for |
| --- | --- | --- |
| **GPUDirect RDMA** | Network adapter to and from GPU memory | GPU-to-GPU traffic between servers |
| **GPUDirect Storage** | Storage (local NVMe or remote) to and from GPU memory | Loading datasets, writing checkpoints |

In both cases the data skips the bounce buffer in system memory, while the CPU still sets up the transfer. GPUDirect RDMA has a topology condition: the GPU and the adapter must share the same upstream **PCIe root complex**. NVIDIA ranks the paths:

| Path between the GPU and the adapter | Code in `nvidia-smi topo -m` | Result |
| --- | --- | --- |
| Only PCIe switches | `PIX` (one switch), `PXB` (several) | Best performance |
| Through one CPU | `PHB` (PCIe host bridge), `NODE` (between host bridges of one NUMA node) | Works, slower |
| Through the link between two CPUs | `SYS` | Severely limited, or not reliable |

The [same matrix](https://docs.nvidia.com/deploy/nvidia-smi/) shows `NV` and a number between two GPUs joined by that many NVLinks.

A server with one backend adapter per GPU is designed to keep each pair close. An adapter in the wrong slot can therefore slow down a cluster whose network is healthy. A PCIe link that negotiated fewer lanes or an older generation has the same effect, and Intersight reports both values for each GPU (chapter 15).

Collective libraries use this topology. The **NVIDIA Collective Communications Library (NCCL)** detects NVLink, PCIe and the adapters, then picks the paths. With its PXN feature, a GPU hands its data over NVLink to another GPU in the same server, whose adapter is on the right leaf switch (chapter 21).

| Location of the two GPUs | Path |
| --- | --- |
| Same HGX server | NVLink through NVSwitch |
| Same PCIe server, joined by a bridge | NVLink bridge |
| Same PCIe server, not bridged | PCIe, possibly through the CPUs |
| Same NVL72 rack | NVLink through the switch trays |
| Different servers, not in the same NVLink domain | PCIe, adapter, backend fabric, with GPUDirect RDMA |

<!-- section: key-points -->
## Key points

- GPU memory decides whether the model fits; GPU count and interconnect decide how fast it runs. System memory does not replace GPU memory.
- HGX: 8 SXM GPUs, all-to-all NVLink through NVSwitch, one backend adapter per GPU. PCIe servers: 2 to 8 cards, PCIe between them, optional 2-way or 4-way NVLink bridges on some models.
- A design such as 2-8-9-400 reads CPUs, GPUs, adapters, Gbps of backend bandwidth per GPU.
- NVLink: 900 GB/s per GPU on H100 and H200, 1,800 GB/s on B200 and B300, bidirectional and in bytes. A 400G port is 50 GB/s per direction.
- Fabric Manager runs the NVSwitch fabric of an HGX system. Stopping it loses the fabric state: reset the GPUs before you start it again (HGX H100 and later).
- Scale-up is NVLink inside a domain (8 GPUs in HGX, 72 in an NVL72 rack). Scale-out is the backend fabric between servers.
- GPUDirect RDMA links the adapter and GPU memory directly. It is best when only PCIe switches separate them, and worst across two CPUs.
