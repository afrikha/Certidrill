Once the GPU and the server are chosen (chapter 23), four questions remain: can the GPUs be shared, how does the platform grow, what happens when a GPU or a server fails, and which design fits which workload? This chapter answers them for objective 2.2.2. Training and inference often need opposite answers: a training job wants whole servers and restarts from a checkpoint, while an inference service wants many small replicas and must not stop.

<!-- section: sharing-options | objectives: 2.2.2 -->
## Ways to give a workload its GPU

A GPU can be dedicated, divided in space, or divided in time. The names are close and the guarantees are not.

| Option | What the workload receives | Memory isolation | Guaranteed compute | Typical use |
| --- | --- | --- | --- | --- |
| Bare metal, whole GPU | The physical GPU | Not shared | All | Training, maximum performance |
| GPU passthrough | One physical GPU for one virtual machine | Not shared | All | One demanding application that must run in a VM |
| Time-sliced vGPU | A virtual GPU with fixed memory, engines used in turn | Yes | Depends on the scheduler | Several VMs with moderate or irregular use |
| MIG | A hardware slice of the GPU | Yes, with its own cache and memory bandwidth | Yes, fixed fraction | Several tenants or models with predictable latency |
| MIG-backed vGPU | A MIG slice given to one VM, or time-shared by several | Yes | Yes, with one VM per slice | The same, between VMs |
| Kubernetes time-slicing | Shared access to one GPU | **No** | **No** | Development, notebooks, light tests |

Read the requirement for two words. **Isolation** or **quality of service** points to MIG. **Live migration** excludes passthrough: NVIDIA's [comparison](https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/reference/index.html) says that it is supported for vGPU on compatible hypervisors and vGPU types, and not supported for a GPU in passthrough. Plan the same GPU model on all the hosts: live migration is [not supported](https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/live-migration.html) between H100, H200 and H800 boards, or between the 80 GB PCIe and 94 GB NVL variants.

> **Exam trap.** Passing a MIG-capable GPU through to a VM gives **all** of it to that VM. The VM can create MIG instances for its own containers, but the hypervisor cannot give two instances to two VMs that way. Distinct instances for distinct VMs require MIG-backed vGPU.

The vGPU scheduler decides what happens when the VMs of one GPU are busy at the same time:

| Policy | Share of each vGPU | Idle time |
| --- | --- | --- |
| Best effort (default) | Round robin, no guarantee | Given to the others |
| Equal share | 1/N of the GPU, where N is the number of active vGPUs | Not redistributed |
| Fixed share | Constant, whatever starts or stops | Not redistributed |

<!-- section: mig-sizing | objectives: 2.2.2 -->
## Sizing with MIG

MIG (Multi-Instance GPU) divides one GPU into up to seven instances, each with its own streaming multiprocessors, L2 cache and memory bandwidth. The maximum depends on the model: seven on an H200, four on an RTX PRO 6000 Blackwell Server Edition. Not every GPU supports it. NVIDIA's [supported GPU table](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/supported-gpus.html) is the reference. The main profiles of the 141 GB H200 are:

| Profile | Memory | Compute | Instances per GPU |
| --- | --- | --- | --- |
| `1g.18gb` | 1/8 | 1/7 | 7 |
| `1g.35gb` | 1/4 | 1/7 | 4 |
| `2g.35gb` | 2/8 | 2/7 | 3 |
| `3g.71gb` | 4/8 | 3/7 | 2 |
| `7g.141gb` | Full | Full | 1 |

Choose the profile by memory first, then by compute. Example: a team serves copies of an 8B model in FP16. Weights take 16 GB and the KV cache 8 GB, so each copy needs 24 GB. The `1g.18gb` profile is too small, although it offers the most instances. `1g.35gb` gives four copies per GPU. If one seventh of the GPU is too slow for the latency target, `2g.35gb` doubles the compute and allows three.

Limits that decide questions:

- **No large models across slices of several GPUs.** With driver R570, [peer-to-peer access](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/deployment-considerations.html) works only between instances of the same GPU, not between instances of two GPUs, or between an instance and a GPU without MIG mode. MIG serves small workloads and does not combine GPUs.
- **Changes are disruptive.** The MIG Manager of the GPU Operator requires that no user workload runs on the GPUs being reconfigured, stops the GPU pods, and may reboot the node. The sequence is: cordon the node, remove its GPU workloads, set the label [`nvidia.com/mig.config`](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-mig.html), wait until `nvidia.com/mig.config.state` shows `success`, and uncordon. Do not plan to resize instances every hour.
- **Kubernetes strategy.** With `single`, all GPUs of the node use the same profile and appear as `nvidia.com/gpu`. If this is not the case, the product label of the node ends in `MIG-INVALID`. With `mixed`, each profile is a separate resource such as `nvidia.com/mig-1g.18gb`.

**Kubernetes time-slicing** needs no special hardware, and it also works on GPUs without MIG or on top of MIG instances. The administrator declares a number of replicas for each GPU. NVIDIA warns that replicas have neither memory nor fault isolation, and that requesting two replicas does **not** give twice the compute. One pod that fills the memory can bring the others down.

> **Exam trap.** "Ten notebooks for ten data scientists on two older GPUs without MIG, at low cost": time-slicing. "Seven customers on one GPU, none may slow another": MIG. Do not swap these two answers.

<!-- section: virtualization-support | objectives: 2.2.2 -->
## When virtualization costs too much

Virtual machines bring isolation of the operating system, live migration and existing operations tools. They also restrict the GPU interconnect. On systems with NVSwitch, NVIDIA AI Enterprise [release 9](https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/nvswitch.html) supports only full-size time-sliced vGPUs, which take the whole memory of the GPU, and no MIG-backed vGPU. All vGPUs that communicate with one another directly must belong to the same VM. On VMware vSphere, passthrough on these systems is a full-node configuration.

| Requirement | Evaluation |
| --- | --- |
| Many small inference applications, existing hypervisor, maintenance without downtime | vGPU on PCIe GPUs, same GPU type in all hosts |
| Training on all eight GPUs of an HGX server | Bare metal containers, or one VM that owns the whole node |
| Tenants on separate servers | Bare metal is acceptable: the server is the boundary |
| Tenants sharing one eight-GPU server | Hypervisor with a supported NVSwitch partitioning model, not only VRFs |
| Containers from several teams of one company | Kubernetes namespaces, quotas and network policies, with MIG where latency must be stable |

Containers and virtualization are not alternatives here. Kubernetes can run on bare metal or in VMs. The question is whether the hypervisor's benefits are required.

<!-- section: scaling-up-and-out | objectives: 2.2.2 -->
## Scaling up, scaling out

**Scale-up** puts more GPUs or memory in one NVLink domain. **Scale-out** adds servers over the backend network. Up is faster, and it ends at the size of the server or rack. Out is nearly unlimited, but each GPU communicates about nine times slower through its 400 Gb/s NIC than through NVLink on an HGX H200 board.

| Growth need | Choice |
| --- | --- |
| The model no longer fits in one GPU | More GPUs in the same server, connected by NVLink |
| The model no longer fits in one server | Scale-out over the backend, or a rack-scale NVLink system |
| More simultaneous users of the same model | More **replicas**, each complete. The replicas do not need to talk to each other |
| Shorter training time | More servers in the job, if the network keeps up |
| Start with two GPUs, grow to eight | UCS C845A M8, which accepts 2, 4, 6 or 8 GPUs |
| Add GPUs to existing compute nodes | UCS X-Series with an X580p PCIe node, whose GPUs can be shared by up to two compute nodes |

An eight-GPU baseboard such as the C885A's is bought complete. It scales in steps of eight. Doubling the servers of a training job never halves its duration, because synchronization grows with the number of GPUs. The benchmarks of chapter 41 measure the real gain.

Growth also needs identical nodes. A synchronous job that mixes two GPU generations runs at the pace of the slower one, so put different generations in different pools. Intersight server profile templates keep firmware, BIOS and network settings the same on all nodes of a pool.

<!-- section: redundancy-inference | objectives: 2.2.2 -->
## Redundancy for inference: replicas and headroom

An inference service is protected like any other service: several independent replicas on separate servers. Cisco's [FlashStack AI POD design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html) recommends placing the replicas of critical instances on separate compute nodes and keeping enough headroom to absorb the failure of a node or a GPU, and planned maintenance.

Headroom follows from the number of nodes. To lose one node without overload:

| Nodes | Capacity lost with one node | Highest safe load in normal operation |
| --- | --- | --- |
| 2 | 50 % | 50 % |
| 4 | 25 % | 75 % |
| 8 | 12.5 % | 87.5 % |

Placement counts as much as quantity. A service must deliver 12,000 tokens per second. One replica uses two GPUs and delivers 2,500, so 12,000 / 2,500 = 4.8, rounded up to **five** replicas that must survive. With 16 GPUs in total:

- **Two servers** with four replicas each: losing one leaves four replicas and 10,000 tokens per second. The requirement is not met.
- **Three servers** with three, three and two replicas: losing the fullest leaves five replicas and 12,500 tokens per second. The requirement is met with the same 16 GPUs.

> **Exam tip.** For N+1 questions, compute what is **left** after losing the largest failure domain, not the total installed. This domain can be a rack: two servers of the same rack can fail together. Smaller servers often win on availability with the same number of GPUs.

On Kubernetes, three functions support this design:

- [Topology spread constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/) distribute the replicas over the domains named by `topologyKey`. A spread by host name ignores the racks, which need a node label of their own. `DoNotSchedule` (default) is a hard rule, and `ScheduleAnyway` only a preference.
- A [PodDisruptionBudget](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) limits **voluntary** disruptions, such as the drain of a node. It cannot prevent a hardware failure.
- [Pod priority](https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/) lets the scheduler evict pods of lower priority when an important replica finds no free GPU.

<!-- section: redundancy-training | objectives: 2.2.2 -->
## Redundancy for training: checkpoints and spares

A synchronous job has no replicas. If one GPU, NIC or server fails, the whole job stops. Protection means losing little time:

- **Checkpoints.** The job restarts from the last one, and on average half an interval is lost. With one failure per day, a one-hour interval wastes about 30 minutes, or 2.1 % of the day. A 15-minute interval wastes 7.5 minutes, or 0.5 %. Shorter intervals load the storage more (chapter 25).
- **Asynchronous checkpoints.** NVIDIA's [resiliency documentation](https://docs.nvidia.com/nemo/megatron-bridge/latest/training/resiliency.html) describes background workers that write while training continues, and local checkpoints on node storage, replicated to other nodes.
- **Automatic restart.** The scheduler or launcher detects a hang and restarts the job. Straggler detection reports a slow GPU, but does not stop the training by default. Preemption handling saves a checkpoint when the job receives SIGTERM.
- **Spare nodes.** A 32-node job on a 32-node cluster waits for the repair. With a 33rd identical node, it restarts at once.

Hardware redundancy inside the server prevents some of these stops:

| Component | Protection |
| --- | --- |
| Power supplies | C885A M8: 54 V supplies N+2 and 12 V supplies N+1. C845A M8: N+1 |
| Boot drives | Two M.2 drives in RAID 1 |
| Frontend NIC | Two ports to two switches |
| Backend NIC, GPU | None: a failure takes the node out of the job |
| Kubernetes control plane | At least three nodes, apart from the GPU servers |

> **Exam trap.** N+1 power supplies or a dual-homed frontend do not make a training job highly available. If the requirement is "resume within 15 minutes after a server failure", the answer combines frequent checkpoints on shared storage with a spare node.

<!-- section: workload-types | objectives: 2.2.2 -->
## Matching the design to the workload type

| Workload | GPUs | Sharing | Scaling | Redundancy |
| --- | --- | --- | --- | --- |
| Pre-training of a large model | All GPUs of many NVSwitch servers, 1:1 NICs | None | Out, in scale units | Checkpoints, spare nodes |
| Full fine-tuning of a 70B model in 16-bit | Five or more 141 GB GPUs, one server | None | Up | Checkpoints |
| LoRA or QLoRA | One or two GPUs | Possible between jobs | More jobs in parallel | Restart the job |
| Online inference, large model | A few GPUs with NVLink per replica | None inside a replica | Replicas | Replicas on separate nodes, headroom |
| Online inference, small models | Part of a GPU | MIG | Replicas | Same |
| Batch inference | Any free GPU | Possible | Out, tolerates queues | Requeue |
| RAG | GPUs for embedding, reranking and generation, CPU and fast storage for retrieval | MIG for the small models | Each stage separately | Replicas of every stage |
| Development and notebooks | Part of a GPU | Time-slicing | On demand | Low priority |
| Edge inference | One or two low-power GPUs | Possible | More sites | A second node, or local fallback |

Mixed use is common: inference by day, fine-tuning by night. It works if the two do not share a node at the same time, and if the scheduler can take GPUs back from batch jobs when users return. Batch jobs must then write checkpoints, because they will be interrupted.

> **Exam tip.** Let the verb of the requirement guide you. "Train", "pre-train" and "synchronize" call for whole servers and 1:1 NICs. "Serve", "respond" and "concurrent users" call for replicas and headroom. "Share", "isolate" and "tenants" call for MIG or whole servers per tenant.

<!-- section: key-points -->
## Key points

- MIG divides a GPU in space, with isolated memory, cache and bandwidth. Kubernetes time-slicing divides it in time, with no memory or fault isolation.
- Passthrough dedicates a GPU to one VM and excludes live migration. MIG instances for different VMs need MIG-backed vGPU.
- Choose a MIG profile by memory first. Changing the MIG layout stops the workloads of the GPU.
- vGPU on NVSwitch systems must take the full memory of the GPU.
- More users means more replicas. A bigger model means more GPUs in one NVLink domain, and then more servers.
- Inference redundancy: replicas on separate nodes, and enough capacity after losing the largest one.
- Training redundancy: checkpoints and spare nodes. The mean loss is half a checkpoint interval.
- Same number of GPUs, more servers: better availability.
