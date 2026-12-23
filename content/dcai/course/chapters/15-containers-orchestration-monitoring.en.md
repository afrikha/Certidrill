GPUs are expensive, and most of the software around them exists to keep them busy: to share one GPU between small workloads, to give a large job all the GPUs it needs at once, and to show when a GPU is idle and why. This chapter covers objectives 1.5.3 (virtualization and containerization), 1.5.4 (orchestration) and 1.5.5 (monitoring): the ways to give a GPU to a virtual machine or a container, what Kubernetes, Slurm and NVIDIA Run:ai each do, and which tool shows which layer. Choosing a sharing mode from requirements is in chapter 24, and the monitoring tools are used in detail in chapters 42 to 44. Sources are the Kubernetes, Slurm and NVIDIA documentation, and the Cisco Nexus Dashboard 4.3.1 and Intersight documentation.

<!-- section: virtualization | objectives: 1.5.3 -->
## Giving a GPU to a virtual machine

A hypervisor can present a physical GPU to virtual machines (VMs) in three ways:

| | GPU passthrough | Time-sliced vGPU | MIG-backed vGPU |
| --- | --- | --- | --- |
| VMs per GPU | One | Several | Several |
| Sharing | None: the VM has the whole GPU | In time: VMs take turns on the compute engines | In space: each VM has its own hardware partition |
| GPU memory per VM | All | A fixed fraction, set by the vGPU profile | The memory of its MIG instance |
| Influence of neighbors | None | Latency and throughput depend on what else runs | Isolated in hardware |
| Live migration of the VM | Not supported for the GPU device | Supported on compatible hypervisors and vGPU types | Supported on compatible hypervisors and vGPU types |
| Best for | One VM that needs full GPU performance | Many light or irregular users, GPUs without MIG | Several tenants with guaranteed performance |

A time-sliced vGPU shares only the compute engines. Its memory stays [isolated from the other VMs](https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/reference/index.html) by the IOMMU, unlike time-slicing between containers, described below.

**Multi-Instance GPU (MIG)** is a hardware feature, available from the NVIDIA Ampere generation on supported models. It splits a GPU into up to **seven** instances. Each has its own path through the memory system (cache, memory controllers, DRAM), so a busy instance does not slow down its neighbor. MIG does not need a hypervisor: containers on a bare-metal server can use MIG instances too.

> **Exam trap.** MIG and vGPU are not synonyms. MIG partitions the GPU hardware. vGPU is software that shares a GPU between VMs, with or without MIG underneath. "Bare-metal containers with hardware isolation" is MIG, not vGPU.

<!-- section: containers | objectives: 1.5.3 -->
## Why AI runs in containers

A VM carries a full guest operating system. A container carries only the application and its libraries, and shares the kernel of the host. AI software depends on precise versions of frameworks and GPU libraries, so a container image that freezes them gives the same result on a laptop, in the training cluster and in production.

| | Virtual machine | Container |
| --- | --- | --- |
| Isolation | Own kernel, strong | Shared host kernel, lighter |
| Start time | Longer: a system boots | Shorter: a process starts |
| GPU driver | In the guest (passthrough or vGPU guest driver) | On the **host**; the image holds only the user-space libraries |
| Typical use | Separate tenants, existing applications, Kubernetes nodes | Training jobs, inference services, notebooks |

The two combine: Kubernetes nodes are often VMs for the control plane and bare-metal servers for the GPUs. Training usually runs on bare metal, to keep direct access to GPUs, NVLink and RDMA adapters.

A container does not see a GPU by default. The **NVIDIA Container Toolkit**, a set of libraries and utilities for the container runtime, makes the GPUs and the host driver visible inside the container.

> **Exam tip.** If `nvidia-smi` works on the host but the container finds no GPU, the driver is good. Suspect the container toolkit or, in Kubernetes, the device plugin or a missing GPU limit in the manifest.

<!-- section: kubernetes-gpus | objectives: 1.5.3, 1.5.4 -->
## GPUs in Kubernetes

Kubernetes does not know GPUs natively. The vendor's **device plugin** runs on each GPU node and advertises a resource such as `nvidia.com/gpu`. A pod then asks for a number of GPUs:

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: finetune
spec:
  backoffLimit: 4
  template:
    spec:
      restartPolicy: Never
      nodeSelector:
        accelerator: h200
      containers:
        - name: trainer
          image: registry.example.com/ai/trainer:1.4
          resources:
            limits:
              nvidia.com/gpu: 8
```

The rules to know:

- GPUs are specified under `limits`. If `requests` is also present, the two values must be **equal**. A GPU request without a limit is refused.
- The number is a whole number, and all the GPUs of a pod are on **one node**. A job that needs 32 GPUs on 8-GPU servers needs four pods.
- If the cluster has several GPU models, labels on the nodes and a node selector or node affinity direct the pod to the right one. **Node Feature Discovery (NFD)** can create such labels automatically. The label `accelerator` above is an example set by the administrator.

Installing drivers, toolkit and plugins by hand on each node does not scale. The **NVIDIA GPU Operator** automates it: it deploys the driver, the Container Toolkit, the device plugin, the DCGM Exporter and the MIG Manager as pods on each GPU node, and it relies on NFD to find these nodes. The **NVIDIA Network Operator** does the same for the network side: adapter drivers and what GPUDirect RDMA needs. The Cisco AI POD designs with Red Hat OpenShift use both.

| Kubernetes object | AI use |
| --- | --- |
| Job | Training, fine-tuning, batch inference: runs to completion |
| Deployment | Inference service: identical replicas kept running |
| DaemonSet | One pod per node: device plugin, metrics exporter |
| StatefulSet | Components with an identity and their own storage, such as a vector database |

> **Exam trap.** The GPU Operator installs and maintains GPU software on the nodes. It does not decide which job goes first: that is the scheduler.

<!-- section: gpu-sharing | objectives: 1.5.3 -->
## Sharing a GPU between containers

| Mode | How it works | Memory and fault isolation |
| --- | --- | --- |
| Whole GPU | One container has the GPU | Full |
| **MIG** | Each container gets a hardware instance | **Yes**, in hardware |
| **Time-slicing** | The plugin advertises each GPU several times; processes take turns | **No** |

Time-slicing is set in the configuration of the device plugin:

```yaml
version: v1
sharing:
  timeSlicing:
    resources:
      - name: nvidia.com/gpu
        replicas: 4
```

A node with 8 GPUs now advertises 32 `nvidia.com/gpu`. This does not add capacity: four pods share one GPU and its memory. One of them can use so much memory that the others fail. Asking for two replicas does not guarantee twice the compute either.

With MIG, the name of the resource depends on the strategy:

| MIG strategy | Condition | Resource that pods request |
| --- | --- | --- |
| `single` | All GPUs of the node use the same MIG profile | `nvidia.com/gpu` |
| `mixed` | Several profiles, or some GPUs without MIG | One name per profile, such as `nvidia.com/mig-1g.10gb` |

With `single`, a pod that requests one `nvidia.com/gpu` therefore receives [one MIG instance](https://docs.nvidia.com/datacenter/cloud-native/kubernetes/latest/index.html), not a whole GPU.

The MIG Manager applies the profile named in the node label `nvidia.com/mig.config`. It first stops the GPU pods it manages on the node, and the node may have to be cordoned, so plan the change.

> **Exam trap.** "Two teams must not affect each other on the same GPU" excludes time-slicing. "The GPU does not support MIG" excludes MIG and leaves time-slicing, vGPU in VMs, or whole GPUs.

<!-- section: orchestration | objectives: 1.5.4 -->
## Orchestration: who places the jobs

| Tool | What it is | Strong point | Typical question |
| --- | --- | --- | --- |
| **Kubernetes** (OpenShift, Nutanix Kubernetes Platform, upstream) | Container orchestrator | Services that must stay up: replicas, restarts, rolling updates | Deploy and scale inference services |
| **Slurm** | Open-source workload manager for clusters | Queues of batch jobs over whole nodes | Research teams submit training jobs to a shared queue |
| **NVIDIA Run:ai** | Kubernetes-native platform for AI workloads, with its own scheduler | Quotas by project, borrowing of idle GPUs, GPU fractions | Share a GPU cluster fairly between departments |
| **Cisco Intersight, Nexus Dashboard** | Infrastructure management | Server profiles, firmware, fabrics | Configure the hardware below the platforms above |

Two scheduling notions separate AI from ordinary applications.

**Gang scheduling.** A distributed training job needs all its pods together. Suppose that 32 GPUs are free and that two jobs of 32 GPUs each start half of their pods. Both wait forever and 32 GPUs do nothing, although one of the jobs could have run. Gang scheduling places a group **all or nothing**. The Run:ai scheduler does it. In Kubernetes itself, the feature is beta since version 1.37 and disabled by default, so do not assume it. Slurm allocates all the nodes of a job before it starts it.

**Quotas and preemption.** Run:ai gives each project a guaranteed quota per node pool. A project can use idle GPUs over its quota, and the scheduler takes them back when their owner needs them. This keeps utilization high, on condition that preemptible training jobs save checkpoints. By default, the scheduler uses **bin-packing**: it fills nodes before opening empty ones, which keeps whole servers free for large jobs.

If a workload is entitled to resources but doesn't fit, the scheduler tries [three actions in this order](https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works):

1. **Consolidation**: move preemptible workloads to other nodes to make room, only if all of them can be placed again immediately.
2. **Reclaim**: take back resources from projects that are over their quota or fair share.
3. **Preemption**: stop preemptible workloads of lower priority in the same project.

Workload priority counts only inside a project. Between projects, quota and fairness decide.

In Slurm, a controller (`slurmctld`) manages the queue and a daemon (`slurmd`) runs on each compute node. Nodes are grouped in **partitions**, which act as job queues. A batch script states the resources, and `srun` starts the tasks:

```bash
#!/bin/bash
#SBATCH --partition=train
#SBATCH --nodes=4
#SBATCH --gpus-per-node=8
#SBATCH --ntasks-per-node=8
srun python train.py
```

This job receives 4 × 8 = 32 GPUs and runs one task per GPU. Its [life](https://slurm.schedmd.com/sbatch.html) has five moments:

1. `sbatch` transfers the script to the controller, returns a job ID and exits at once.
2. The job waits in the queue of its partition until all its resources are available.
3. The controller allocates the four nodes.
4. Slurm runs a single copy of the script, on one of the allocated nodes.
5. `srun` starts the tasks on all the nodes.

Apart from the script, Slurm doesn't move user files: the dataset must be on shared storage, or the script must copy it.

> **Exam tip.** "Queue, partition, batch job" is Slurm. "Replica, rolling update, service" is Kubernetes. "Department quota, idle GPUs borrowed, fractions of a GPU" is Run:ai.

<!-- section: monitoring | objectives: 1.5.5 -->
## Monitoring: one tool per layer

A slow job can come from the GPU, the server, the network, the storage or the job itself. No single metric shows all five.

| Layer | Source | What it shows |
| --- | --- | --- |
| GPU | **NVIDIA DCGM** (Data Center GPU Manager) and DCGM Exporter | Utilization, memory used, power, temperature, NVLink traffic, XID errors |
| Server | **Cisco Intersight** | Hardware health, power, fans, and GPU metrics |
| Network | **Cisco Nexus Dashboard** | Interface use, drops, ECN marks, PFC pauses, anomalies |
| Job | Slurm or Kubernetes; AI job monitoring in Nexus Dashboard | Which nodes and GPUs a job uses, its state and duration |
| Whole stack and applications | **Splunk** observability for Cisco AI PODs | Correlation across layers, performance and cost |

**DCGM Exporter** converts DCGM data to the Prometheus format. One instance runs on each GPU node, as a DaemonSet in Kubernetes, and Prometheus collects the metrics over HTTP (port 9400 and path `/metrics` in NVIDIA's examples). With its Kubernetes option, it adds the pod, namespace and container to each metric, so that you see **which workload** uses a GPU. DCGM also runs health checks: background checks do not disturb jobs, while active diagnostics need exclusive access to the GPUs.

An **XID error** is a message of the NVIDIA driver in the kernel log. Its cause can be the [hardware, NVIDIA software or the application](https://docs.nvidia.com/deploy/xid-errors/latest/introduction.html), so look up the number before you replace a GPU.

**Intersight** reports GPU utilization, memory utilization, power and received and transmitted bytes. It also reports the PCIe link generation and width **in use** next to the **maximum** of the GPU: a GPU that can use 16 lanes but runs on 8 is a hardware fault that a utilization graph does not explain. Certain GPU metrics exist only when the GPU driver is installed on the host.

**Nexus Dashboard** 4.3.1 links the job to the network. It integrates with Slurm to learn the jobs, reads GPU data from the DCGM Exporter on the servers, and shows them with switch interface data and adapter metrics such as CRC errors, discards and CNPs. The Slurm integration must exist before job details appear.

| Observation | Probable meaning |
| --- | --- |
| GPU utilization low on all GPUs, CPU high | Data preparation is too slow |
| GPU utilization drops at regular intervals, storage traffic peaks | Checkpoints |
| One GPU slower and hotter than the others | Cooling or hardware on this server; all the others wait for it. `nvidia-smi` confirms it with *HW Thermal Slowdown* or *SW Thermal Slowdown*: the clocks are reduced because of heat |
| GPU memory nearly full, utilization low | The model is loaded but few requests arrive: normal for a quiet inference service |
| PFC pauses and ECN marks increase on some uplinks | Congestion or uneven load distribution |

> **Exam trap.** GPU memory use and GPU utilization are two different metrics. An idle inference server keeps its model in memory: 90% of memory used and 0% utilization is not a fault.

<!-- section: key-points -->
## Key points

- Passthrough: one VM, whole GPU, no live migration of the GPU device. Time-sliced vGPU: shared in time. MIG-backed vGPU: hardware partitions.
- MIG gives up to seven isolated instances and works without a hypervisor. Time-slicing isolates neither memory nor faults.
- A container uses the driver of the host, through the NVIDIA Container Toolkit.
- Kubernetes: a device plugin advertises `nvidia.com/gpu`; put whole numbers under `limits`; the GPUs of a pod are on one node.
- The GPU Operator installs driver, toolkit, device plugin, DCGM Exporter and MIG Manager. It is not a scheduler.
- Slurm queues batch jobs, Kubernetes runs services, Run:ai adds quotas, borrowing and gang scheduling on Kubernetes.
- DCGM shows the GPU, Intersight the server, Nexus Dashboard the fabric and, with Slurm, the job. Splunk correlates the whole stack.
