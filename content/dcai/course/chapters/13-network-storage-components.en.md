An AI environment is a set of GPU servers joined by several networks and fed by several kinds of storage. This chapter covers topics 1.5.a (network) and 1.5.f (storage): what each component is, which traffic or data it carries, and how to recognize it in a question. It doesn't size anything in detail. Bandwidth and topology are in chapters 21 and 22, storage sizing in chapter 25, lossless Ethernet in chapters 31 to 34. DCCOR knowledge of VSANs, zoning, NFS and iSCSI is assumed. Design facts come from the [Cisco AI POD for Enterprise Training and Fine-Tuning Design Guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html).

<!-- section: four-networks | objectives: 1.5.1 -->
## Four kinds of traffic, two to four networks

| Network | Connects | Carries | Main property |
| --- | --- | --- | --- |
| **Backend** (east-west, compute fabric) | GPUs of different servers, through one NIC per GPU or per pair of GPUs | Collective operations over RDMA | Lossless, non-blocking, isolated |
| **Frontend** (north-south) | GPU servers to users, services, orchestration and the rest of the data center | Data ingestion, inference requests, orchestration, logs, in-band management | Reachable, redundant, secured |
| **Storage** | GPU servers to shared storage | Dataset reads, checkpoint writes, model loading | High throughput; lossless class if RDMA is used |
| **Out-of-band (OOB) management** | Management ports of servers, switches and storage | Bring-up, console, recovery | Independent of production, 1/10 GbE |

Storage is the one that moves. In many Cisco designs it is **converged** with the frontend: same NICs, same switches, separate VLANs and a QoS policy. A larger cluster can use dedicated NICs, or dedicated storage leaf switches. Checkpoints therefore travel on the frontend or storage network, not on the backend.

The backend deserves its isolation. In Cisco's design, it has no external connectivity at all: everything that enters or leaves the cluster passes through the frontend.

> **Exam trap.** In-band management uses the frontend network, so it disappears with it. If the requirement is to reach a switch or a server while the production network is down, the answer is the out-of-band network.

<!-- section: network-components | objectives: 1.5.1 -->
## The components of the backend and the frontend

- **NICs.** A GPU server has two groups. Backend NICs are paired with GPUs and do RDMA. Frontend NICs carry everything else. Data processing units (DPUs), such as NVIDIA BlueField-3, are NICs with their own processors that can take over network, storage and security functions from the host.
- **GPUDirect RDMA** lets the NIC read and write GPU memory directly, without a copy in host memory.
- **Leaf and spine switches.** In Cisco designs: Nexus 9000 (N9000) switches in a Clos topology. Small clusters may need only a pair of leaf switches.
- **Optics and cables.** With hundreds of 400G or 800G ports, they are a real share of the power budget and a frequent cause of errors.
- **Management software.** Nexus Dashboard for the fabrics, Intersight for the servers.

Two servers of the design guide show how the numbers differ:

| Server (8 GPUs) | Backend | Backend bandwidth per GPU | Frontend |
| --- | --- | --- | --- |
| UCS C885A M8 | 8 x 400GbE, one NIC per GPU | 400 Gb/s | Up to two NICs, so storage can have its own |
| UCS C845A M8 | Up to 4 x 400GbE, one NIC for two GPUs | 200 Gb/s | One NIC, so storage is converged |

The two networks also follow different rules. The backend is **non-blocking**: a leaf has as much uplink bandwidth as server bandwidth. On the frontend, some **oversubscription** is acceptable; the guide calls 4:1 a safe starting point.

**Scale-up and scale-out.** Inside a server, GPUs talk over NVLink. That is scale-up, a subject of chapter 14. Between servers, they use the backend network. That is scale-out. The backend fabric can be **InfiniBand**, a separate technology with its own adapters and switches, or **Ethernet with RoCEv2**, which Cisco builds with Nexus switches and which uses the operational skills and tools of the data center.

> **Exam tip.** Count the servers. A job that fits in one 8-GPU server exchanges its gradients over NVLink and hardly uses the backend network. At two servers or more, the backend network sets the pace.

<!-- section: workload-to-network | objectives: 1.5.1 -->
## Which network does this traffic use?

| Traffic | Network |
| --- | --- |
| AllReduce between GPUs of two servers | Backend |
| AllReduce between two GPUs of the same server | None: NVLink |
| Users send prompts to a chatbot | Frontend |
| Loading a training dataset from a file system | Storage, or converged frontend |
| Writing a checkpoint | Storage, or converged frontend |
| Kubernetes control plane to a worker node | Frontend (in-band) |
| Installing a server with no operating system through its management controller | Out-of-band |

An inference-only cluster, where each model fits in one server, may have no backend network at all. That saving is a legitimate design choice, not an omission.

<!-- section: block-file-object | objectives: 1.5.6 -->
## Block, file and object

The three access methods differ in what the client asks for:

| | Block | File | Object |
| --- | --- | --- | --- |
| The client asks for | A range of blocks on a volume | A path in a directory tree | An object, by bucket and key |
| File system managed by | The host | The storage system | No file system; metadata is stored with each object |
| Usual protocols | Fibre Channel, iSCSI, NVMe over Fabrics | NFS, SMB, parallel file systems | HTTP API, usually compatible with Amazon S3 |
| Sharing between servers | One host per volume, unless a cluster file system coordinates them | Natural: many clients, same files | Natural: any HTTP client |
| Change a part of the data | Yes | Yes | No: write the object again |
| Strength | Low latency, predictable | Shared access at high throughput | Capacity, cost, scale |

In an AI environment, each has its place:

| Data | Usual choice | Reason |
| --- | --- | --- |
| Raw data, archives, old models | Object | Very large volumes, seldom changed |
| Active training dataset, read by all nodes | File, for example NFS over RDMA | Every node sees the same files, at high throughput |
| Checkpoints shared by the job | File | Any node can write, and any node can restart the job |
| Server boot, virtual machine disks, databases | Block | One owner, low latency |
| Persistent volume of one application pod | Block | Mounted by one node at a time |
| Temporary cache during a job | Local NVMe | Fastest, but private to the server |

This matches Cisco's training design: a high-performance file system, typically NFS over RDMA, as primary storage for training data and checkpoints, and object storage for the long-term retention of raw datasets, models and artifacts.

Kubernetes expresses the same difference with the [access modes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) of a volume: `ReadWriteOnce` (read and write from one node), `ReadOnlyMany` (read from many nodes) and `ReadWriteMany` (read and write from many nodes). Pods on several nodes that write to one volume need the last one, and the volume plugin or driver must support it.

> **Exam trap.** Presenting the same LUN to 16 training nodes doesn't create a shared dataset. Without a cluster file system, each node believes that it owns the disk, and they corrupt it. "All nodes read the same files" points to file storage.

<!-- section: san-fibre-channel | objectives: 1.5.6 -->
## SAN and Fibre Channel

A **storage area network (SAN)** is a network that gives servers access to block storage. The volumes look like local disks. **Fibre Channel (FC)** is the classic SAN technology: a dedicated network of host bus adapters (HBAs), FC switches (Cisco MDS 9000) and arrays, normally built as two separate fabrics, A and B. iSCSI builds a SAN on IP.

FC is lossless by construction. Each link uses **buffer-to-buffer credits**: a sender [never transmits a frame that the receiver has no buffer to hold](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interface_buffers.html). Ethernet reaches a similar result for one traffic class only when you configure it, with Priority Flow Control.

In AI projects, FC mostly appears where it already is: enterprise databases that feed the pipeline, virtualization platforms, boot volumes. It doesn't carry GPU-to-GPU traffic, and it isn't the usual way to share a training dataset.

> **Exam trap.** SAN describes the block access network, NAS describes file access. NFS is never SAN, even on a fast and lossless Ethernet network.

<!-- section: nvme-nvmeof | objectives: 1.5.6 -->
## NVMe and NVMe over Fabrics

**NVMe** is a protocol to access non-volatile memory, designed for flash. Inside a server it runs over **PCIe**. Its advantage is parallelism. The [NVM Express overview](https://nvmexpress.org/wp-content/uploads/NVMe_Overview.pdf) compares:

| Interface | Queues | Commands per queue |
| --- | --- | --- |
| SATA | 1 | Up to 32 |
| SAS | 1 | Up to 256 |
| NVMe | Up to 64K | Up to 64K |

Each CPU core can have its own queue, so cores don't wait for one another. NVMe also needs less than half the CPU instructions of SAS or SATA for one I/O.

**Local NVMe drives** in GPU servers cache the dataset and can take checkpoints. But they are not shared: if the server fails, its data is out of reach. A checkpoint written locally must be copied to shared storage to protect the job.

**NVMe over Fabrics (NVMe-oF)** extends the same commands over a network, so that remote flash behaves almost like local flash:

| Transport | Runs on | Condition |
| --- | --- | --- |
| NVMe over Fibre Channel (FC-NVMe) | FC SAN | Compatible HBAs and arrays; Cisco MDS switches carry [SCSI and NVMe at the same time](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/solution-overview-c22-740196.html) |
| NVMe over RDMA | RoCE, InfiniBand or iWARP | RDMA NICs; with RoCEv2, a lossless class end to end |
| NVMe over TCP | Any IP network | No special network or adapter: no RDMA NIC, no lossless class |

The vocabulary changes slightly from SCSI. The host sees **namespaces** instead of LUNs, and hosts and subsystems are identified by an [**NVMe Qualified Name (NQN)**](https://nvmexpress.org/wp-content/uploads/NVMe-over-Fabrics-1.1a-2021.07.12-Ratified.pdf), as an iSCSI node is by its IQN.

> **Exam trap.** NVMe is not a fourth category next to block, file and object. It is a **block** protocol. An NFS server full of NVMe drives still provides file storage: the drive inside the array doesn't decide the access method.

<!-- section: gpudirect-storage | objectives: 1.5.6, 1.5.1 -->
## GPUDirect Storage and the path to the GPU

Without special support, data read from storage lands in CPU memory first, in a **bounce buffer**, and is then copied to the GPU: two copies, and CPU cycles for each. [GPUDirect Storage (GDS)](https://docs.nvidia.com/gpudirect-storage/design-guide/index.html) creates a direct DMA path between storage and GPU memory. It works with local NVMe drives and with remote storage through the NIC, for example NFS over RDMA. The benefits are more bandwidth, lower latency and a less loaded CPU.

GDS needs support from the file system and the drivers. If a condition is missing, its library can fall back to a compatibility mode that goes through CPU memory: the application still works, but without the gain. That is a classic cause of storage throughput below expectations.

| Name | Direct path between |
| --- | --- |
| GPUDirect RDMA | GPU memory and the NIC, typically toward a GPU of another server |
| GPUDirect Storage | GPU memory and storage, local or remote |
| NVLink | GPU and GPU, inside the NVLink domain |

One figure from the design guide links both halves of this chapter. The NVIDIA reference architecture asks for at least 12.5 Gb/s of storage bandwidth per GPU. For a server with 8 GPUs:

```text
8 GPUs x 12.5 Gb/s = 100 Gb/s = 12.5 GB/s
2 TB checkpoint: 2 x 10^12 bytes x 8 / (100 x 10^9 bit/s) = 160 s
Same checkpoint at 400 Gb/s: 40 s
```

These times assume the full line rate and an array that can absorb it. The slowest of the three elements, server NIC, network or array, sets the result. An array has two limits of its own: its controllers, usually given in GB/s, and its network ports, in Gb/s. A copy to local NVMe also depends on the write rate of the local drives.

> **Exam tip.** Watch the units: network figures are in bits, storage figures in bytes. A 100 Gb/s link moves at most 12.5 GB/s.

<!-- section: key-points -->
## Key points

- Backend: GPU to GPU between servers, lossless, non-blocking, isolated. Frontend: users, services, ingestion, orchestration. OOB: recovery when production is down.
- Storage traffic uses the frontend or a dedicated network, never the backend in Cisco's design.
- Block for one owner and low latency, file for shared datasets and checkpoints, object for large and long-lived data.
- FC is lossless through buffer credits. Ethernet needs configuration for one lossless class.
- NVMe is block access with up to 64K queues. NVMe-oF runs over FC, RDMA or TCP; only TCP needs neither a special adapter nor a lossless network.
- Local NVMe is fast but not shared: copy checkpoints to shared storage.
- GPUDirect Storage removes the bounce buffer in CPU memory; GPUDirect RDMA connects NIC and GPU memory.
