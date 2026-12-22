A GPU that waits for data costs as much as a GPU that computes. This chapter evaluates storage for objectives 2.3.1 and 2.3.2, from requirements to figures: how much capacity, how much read and write throughput, which protection, and how it all grows. Chapter 13 described block, file, object, SAN and NVMe. Here the question is which quantity decides.

<!-- section: units | objectives: 2.3.1 -->
## Units first

Most wrong answers in a storage calculation come from units, so convert before anything else:

- Networks are rated in **bits**, storage in **bytes**. Divide by 8: 400 Gb/s is 50 GB/s, 200 Gb/s is 25 GB/s and 100 Gb/s is 12.5 GB/s, before protocol overhead.
- Vendors sell **decimal** units and operating systems often show **binary** ones: [`df -h`](https://man7.org/linux/man-pages/man1/df.1.html) divides by powers of 1024. 1 PB (10^15 bytes) is 909.5 TiB. 600 TB is 545.7 TiB.
- **Raw** capacity is what you buy, **usable** is what remains after protection, and **effective** also counts compression and deduplication. Media files and encrypted data hardly compress.

> **Exam trap.** NVIDIA's enterprise designs allocate at least **12.5 Gb/s per GPU** for storage access. This is gigabits, or 1.56 GB/s. NVIDIA's DGX SuperPOD guide speaks of **4 GB/s per GPU** for the heaviest read workloads. This is gigabytes, or 32 Gb/s. The two values look inverted if you do not read the unit.

<!-- section: capacity | objectives: 2.3.1 -->
## Capacity

Add up the data by role, because each role has its own growth and its own suitable store:

| Data | Size driver | Suitable store |
| --- | --- | --- |
| Raw datasets, archives | Sources, retention | Object |
| Prepared training data | Dataset size x versions kept | Shared file, or fast object |
| Checkpoints | Size of one checkpoint x number kept | Shared file with high write throughput, then object for the ones kept |
| Models and versions | Model size x versions | Object registry, cached near the GPUs |
| RAG documents, embeddings and indexes | Documents, vector size, index overhead | Object for documents, low-latency block or file for the index |
| Scratch and cache | Working set per node | Local NVMe |

Checkpoints are the usual surprise. One checkpoint of a large model can reach terabytes, because optimizer states are saved with the weights. A 3 TB checkpoint every hour with 24 kept takes 72 TB for one job.

Then work back to raw capacity: usable need, divided by the highest filling rate you accept, divided by the protection efficiency. Example: datasets 300 TB, prepared data 200 TB, checkpoints 72 TB and models 28 TB make 600 TB. With at most 80 % filling and a protection that leaves 75 % usable:

```text
600 TB / 0.80 / 0.75 = 1,000 TB = 1 PB raw
```

<!-- section: read-performance | objectives: 2.3.1 -->
## Read performance

Training reads the whole dataset at each epoch, in random order. The first epoch comes from shared storage. The next ones may come from a cache in host memory or on local NVMe, if the dataset fits there. The NVIDIA DGX SuperPOD [storage guide](https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-h200/latest/storage-architecture.html) classifies needs on that basis:

| Level | Workload and dataset | Read, one node | Read, one unit of 32 nodes | Write, one unit |
| --- | --- | --- | --- | --- |
| Good | Natural language processing; data fits in the local cache | 4 GB/s | 15 GB/s | 7 GB/s |
| Better | Compressed images, audio and text, LLM training; most datasets fit | 8 GB/s | 40 GB/s | 20 GB/s |
| Best | Large video and images, offline inference, data read once; does not fit | 40 GB/s | 125 GB/s | 62 GB/s |

These figures belong to one generation (H200, 256 GPUs per unit). Later guides use the levels Standard and Enhanced with other values. Learn the logic, not the numbers: **text needs little read throughput, video and images need a lot, and data that does not fit in the cache needs the most**.

Useful calculations:

- **From time**: 100 TB read once in two hours needs 100,000 GB / 7,200 s = 13.9 GB/s.
- **From samples**: 200,000 images per second of 100 kB each need 20 GB/s.
- **From GPUs**: 4 GB/s per GPU for eight GPUs is 32 GB/s, or 256 Gb/s for the server. One 200 Gb/s port is not enough, two are.
- **From start-up**: loading 140 GB of weights takes 5.6 s at 200 Gb/s and 45 s at 25 Gb/s. If 20 replicas start together from a store that delivers 40 GB/s, 2,800 GB need 70 s, whatever the speed of each server.

The slowest element decides: drives, controllers, network, server NIC or CPU.

> **Exam trap.** Throughput and IOPS are different needs. Large sequential files stress GB/s. Millions of small files stress IOPS and metadata. A system that delivers 100 GB/s with large files may starve GPUs on small images. Packing the samples into [tar archives](https://docs.nvidia.com/deeplearning/dali/user-guide/docs/operations/nvidia.dali.fn.readers.webdataset.html) reduces the number of I/O operations and lets the operating system read ahead, which faster drives alone do not do. A vector database for RAG is a third case: small random reads, where **latency** decides.

<!-- section: checkpoint-writes | objectives: 2.3.1 -->
## Write performance: checkpoints

A checkpoint is typically synchronous: training stops while it is written. The write throughput needed is therefore the checkpoint size divided by the pause you accept:

```text
3 TB in 60 s at most     -> 3,000 GB / 60 s  = 50 GB/s (400 Gb/s)
3 TB on a 20 GB/s system -> 3,000 GB / 20    = 150 s
150 s every 30 minutes   -> 150 / 1,800      = 8.3 % of the time
```

The SuperPOD guide recommends a write performance of at least **half the read performance** for LLMs and large models. Check which write rate the vendor gives. A system can absorb a **burst** much faster than it writes for a long time: the [VAST Data on UCS data sheet](https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/vast-data-ucs-ds.html) lists both rates. A checkpoint may fit in the burst, a long import depends on the sustained rate.

Three levers exist when the pause is too long:

1. Increase write throughput. The pause falls in proportion.
2. Lengthen the interval. The pause costs less, but a failure loses more work (chapter 24).
3. Write asynchronously, or write to local NVMe first and copy afterwards. The checkpoint exists in only one place until it is copied or replicated to another node. If each copy must end before the next checkpoint, the shared storage still limits the interval: 6 TB at 10 GB/s take 600 s.

An LLM training job may thus read little and write a lot: do not choose its storage by read throughput alone.

<!-- section: data-path | objectives: 2.3.1 -->
## The path between storage and GPU

| Technique | What it brings | Condition |
| --- | --- | --- |
| **NFS over RDMA** | Higher throughput and less CPU use than NFS over TCP | RDMA support in server, storage and network |
| `nconnect` mount option | Several parallel TCP connections for one NFS mount, [16 at most](https://man7.org/linux/man-pages/man5/nfs.5.html) | Client support |
| `hard` mount option (default) | NFS requests are repeated until the server answers, so a job waits during a failover. With `soft`, the client returns an error, and data can be corrupted | The storage comes back |
| **GPUDirect Storage** | Direct path between storage and GPU memory, without a copy in a CPU buffer | Supported storage and drivers; little gain if the CPU must process the data |
| Local NVMe cache | Next epochs served from the node | The working set fits; data can be rebuilt from shared storage |
| Jumbo frames | Fewer packets for the same data | MTU 9000 from server to storage, on every hop |

The Cisco AI POD design carries storage traffic on the **frontend** fabric, at 100 GbE or faster, and recommends **dedicated storage leaf switches** for larger deployments. The backend remains reserved for GPU-to-GPU traffic. A 256-GPU cluster at 12.5 Gb/s per GPU needs 3,200 Gb/s, or 400 GB/s, of storage network bandwidth. The storage system itself may deliver less, since not all GPUs read at the same time.

> **Exam tip.** GPUDirect Storage does not make slow storage fast. It removes a copy and frees the CPU. If the drives are the bottleneck, it changes nothing.

<!-- section: protection | objectives: 2.3.2 -->
## Redundancy: protection schemes

| Scheme | Usable share of raw | Survives | Remarks |
| --- | --- | --- | --- |
| RAID 0 | 100 % | Nothing | Only for a cache or scratch data |
| RAID 1 or 10 | 50 % | One drive per mirror | Good write performance |
| RAID 5 (7+1) | 87.5 % | One drive per group | Slower writes, exposed during a rebuild |
| RAID 6 (6+2) | 75 % | Two drives per group | Two sets of parity for each write |
| Three copies on three nodes | 33.3 % | Two copies | Simple, fast to read, expensive |
| Erasure coding 4+2 | 66.7 % | Two fragments | At least six nodes for one fragment per node |
| Erasure coding 8+2 | 80 % | Two fragments | At least ten nodes |
| Erasure coding 9+3 | 75 % | Three fragments | At least twelve nodes |

**RAID** protects against drive failures inside a server or a controller. **Erasure coding** spreads data and parity fragments over nodes, so it also survives the loss of whole nodes. With 4+2, an object is cut into six fragments on six nodes, and any four are enough to read it. Compared with three copies, it takes half the raw capacity for the same tolerance of two failures: 900 TB instead of 1,800 TB for 600 TB usable. A Cisco [object storage design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_cloudianhyperstore_c240m5.html) notes the price: somewhat longer latency than replication, and a best fit with large objects on a low-latency network.

The number of nodes limits the choice. With six nodes, 8+2 cannot place each fragment on its own node, so the loss of one node could cost two fragments. To return to full protection after the permanent loss of a node, without a replacement, a store that keeps one fragment per node needs one node more than the number of fragments: seven for 4+2.

Match the protection to the value of the data. A local cache that can be rebuilt from the shared store may use RAID 0. The only copy of a checkpoint may not.

<!-- section: availability | objectives: 2.3.2 -->
## Availability and recovery

Protection keeps the data, and availability keeps the **access**. Check each element of the path:

| Failure | Design answer |
| --- | --- |
| Server port or cable | Two frontend ports in an LACP bond to two switches |
| Storage leaf switch | Pair of leaves, storage attached to both (vPC or equivalent) |
| Storage controller or node | Two or more controllers, or a scale-out system, with a virtual address that moves |
| Drive or blade | RAID or erasure coding, spare capacity for the rebuild |
| Site | Replication to a second site |
| Deletion, corruption, ransomware | Snapshots that an administrator account cannot erase, at least as frequent as the RPO, and backup |

Two terms decide the last rows. The **recovery point objective (RPO)** is the amount of recent data you accept to lose, and the **recovery time objective (RTO)** is the time you accept to be down. Synchronous replication gives an RPO of zero, but each write waits for the second site, which restricts the distance and slows checkpoints. Asynchronous replication sends the data with a delay, so it accepts an RPO of seconds to minutes and does not slow the writes.

Check both objectives with figures. A restore of 45 TB at 2.5 GB/s takes 18,000 s, or 5 hours, and misses an RTO of 4 hours. One copy every two hours cannot meet an RPO of one hour, however fast the restart is.

Requirements differ by role. Training tolerates a short outage, since the job resumes from its last checkpoint. An online service that has its model in GPU memory continues without storage, but cannot start new replicas. A RAG service stops answering correctly as soon as its index is unavailable, so the index needs the highest availability.

> **Exam trap.** RAID, erasure coding and replication are **not backup**. They apply a deletion or an encryption by ransomware like any other write. Only a snapshot or backup taken earlier, and protected against erasure, brings the data back. [NIST SP 800-209](https://csrc.nist.gov/pubs/sp/800/209/final) recommends that such recovery copies are isolated from production and, after an attack, restored to an isolated staging environment first.

<!-- section: storage-scalability | objectives: 2.3.2 -->
## Scalability

| Model | How it grows | Limit |
| --- | --- | --- |
| **Scale-up** | Add drive shelves behind the same controllers | Capacity grows but performance stops at the controllers |
| **Scale-out** | Add nodes or blades that bring capacity and performance together | Network ports, minimum number of nodes |
| **Disaggregated scale-out** | Add protocol nodes for performance or storage nodes for capacity, separately | More network between the two layers |

The question usually says what grows. If the dataset doubles and the number of GPUs does not, capacity must grow. If the number of GPUs doubles on the same dataset, throughput must grow. A scale-up array answers the first and fails the second when its controllers are saturated. A scale-out system answers both, sometimes by buying capacity that is not needed.

Other points to verify:

- **One namespace.** Data scientists should see one file system when nodes are added, without moving data.
- **Several protocols on the same data.** File access for training and S3 access for pipelines, without a second copy.
- **Network growth.** Each added node uses leaf ports. Count them as you count GPU ports.
- **Tiering.** Old datasets and checkpoints move to a cheaper tier. The fast tier is sized for the active data only.

The validated storage partners of Cisco AI PODs include NetApp, Everpure (formerly Pure Storage), VAST Data, Hitachi Vantara and Nutanix.

<!-- section: storage-example | objectives: 2.3.1, 2.3.2 -->
## A complete evaluation

Requirements: 64 GPUs in eight servers, a video dataset of 200 TB that does not fit in the cache, 4 GB/s per GPU, a 3 TB checkpoint in one minute at most, survival of two node failures, and 128 GPUs next year on the same dataset.

| Requirement | Calculation | Result |
| --- | --- | --- |
| Read | 64 x 4 GB/s | 256 GB/s, or 2,048 Gb/s in total |
| Read per server | 8 x 4 GB/s = 32 GB/s | 256 Gb/s, so two 200 Gb/s ports |
| Write | 3,000 GB / 60 s | 50 GB/s. The half-of-read guideline gives 128 GB/s, so the guideline prevails if it is a requirement |
| Protection | Two nodes lost | Erasure coding with two parity fragments, at least six nodes |
| Growth | Throughput doubles, capacity does not | Scale-out, preferably with performance separate from capacity |

One detail remains: if one of the two 200 Gb/s ports fails, 25 GB/s are left for a need of 32. The server keeps working at 78 % of the target. Whether that is acceptable is stated by the requirement, not by the technology.

<!-- section: key-points -->
## Key points

- Divide bits by 8, separate decimal from binary, and separate raw from usable.
- 12.5 Gb/s per GPU is a storage network allocation. 4 GB/s per GPU is the need of heavy image and video training.
- Read needs depend on whether the dataset fits in the cache. Text needs little, video needs a lot.
- Write needs depend on checkpoints: size divided by the accepted pause. The guideline is at least half the read throughput.
- GPUDirect Storage avoids the CPU buffer. It does not correct slow drives or a slow network.
- Usable share: RAID 10 50 %, RAID 6 (6+2) 75 %, three copies 33.3 %, erasure coding 4+2 66.7 % and 8+2 80 %.
- Erasure coding survives node losses if there are at least as many nodes as fragments.
- RAID and replication are not backup. Protected snapshots answer ransomware and deletion.
- Scale-up adds capacity behind the same controllers. Scale-out also adds throughput.
