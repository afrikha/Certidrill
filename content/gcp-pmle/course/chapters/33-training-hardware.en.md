Hardware choices decide how long training takes and what it costs. The exam gives a model, a framework, a dataset size and a constraint (deadline, budget, operational overhead) and asks for the processor and the way to spread training across several accelerators. Know when CPUs, GPUs or TPUs fit, and the difference between data parallelism and model parallelism.

<!-- section: compute-options | objectives: 3.3.1 -->
## CPUs, GPUs and TPUs

| Processor | Fits | Avoid when |
| --- | --- | --- |
| **CPU** | Quick prototyping, small or simple models, classic ML (linear models, gradient-boosted trees on moderate data), models dominated by custom operations written for the CPU, workloads limited by I/O or network bandwidth | Large deep networks: training takes days instead of hours |
| **GPU** (NVIDIA) | Deep learning in PyTorch, TensorFlow or JAX; models with many custom operations or CUDA kernels; medium to large models; framework operations not supported on TPUs | The model is a huge matrix-heavy workload where TPU pods cost less per step |
| **TPU** (Cloud TPU) | Models dominated by matrix multiplications, no custom operations in the main training loop, training runs of weeks or months, very large models with large effective batch sizes, large embeddings (recommendation, ranking); code compiled by XLA (JAX, TensorFlow, PyTorch/XLA) | Custom operations that must run on the CPU, frequent branching, small batches, code tied to CUDA |

GPU machine families on Google Cloud (accelerator-optimized): **A series** for training and large-scale inference (A2 with A100, A3 with H100 and H200, A4 with B200, A4X with GB200) and **G series** for cost-efficient inference, small training jobs and graphics (G2 with L4, G4). N1 machines accept attachable GPUs such as T4 and V100. TPU generations include Ironwood (TPU7x), Trillium (v6e), v5p and v5e; TPU chips are grouped in **slices** connected by a high-speed interconnect. On serverless training, a TPU job uses a single worker pool with one replica (for example `ct5lp-hightpu-*` for v5e, `ct6e-standard-*` for Trillium).

Practical constraints:

- Accelerators are **zonal**: not every type exists in every zone or region. Check availability where the data lives.
- **Quotas** limit accelerators per region and project; request increases before large runs.
- Capacity for large runs: **reservations** (assured capacity), scheduling based on resource availability (Dynamic Workload Scheduler `FLEX_START`: the job waits until all requested GPUs are free, for up to `maxWaitDuration`, default 1 day; the job's timeout must be 7 days or less, and once running its resources are not preempted), **Spot VMs** (deep discount, can be preempted: checkpoint often).
- **Mixed precision** (bfloat16 on TPUs, FP16 or bfloat16 on GPUs) speeds training and reduces memory.
- Profile before scaling: low accelerator utilization usually comes from the input pipeline, not the processor.

| Scenario | Choice |
| --- | --- |
| Gradient-boosted trees on 20 GB of tabular data | CPU machines (or BigQuery ML); a GPU adds little |
| PyTorch vision model with custom CUDA operations | GPUs (A3 or A2) |
| JAX transformer pre-training for weeks on a huge corpus | TPU slice (v5p or Trillium) |
| Fine-tune a medium open model cheaply, job can wait for capacity | GPUs with flex-start or Spot VMs and checkpoints |
| Training run that must start on a fixed date with many accelerators | Reservation |
| GPU job that can wait for capacity but runs longer than 7 days | Reservation (or split into checkpointed jobs); `FLEX_START` caps the timeout at 7 days |

> **Exam trap.** TPUs are not automatically faster. A model with many custom operations that TPUs do not support, or code written directly in CUDA, runs better on GPUs. A scikit-learn model gains nothing from any accelerator.

> **Exam tip.** "Lowest cost, the job tolerates interruptions" is Spot VMs with checkpoints to Cloud Storage. "Must not be interrupted and must start on time" is a reservation.

<!-- section: distributed-training | objectives: 3.3.2 -->
## Distributed training: data and model parallelism

Distribute training when one accelerator is too slow (data parallelism) or the model does not fit in one accelerator's memory (model parallelism).

| Strategy | How it works | Use when |
| --- | --- | --- |
| **Data parallelism**, synchronous | Every accelerator holds a full model copy and processes a different slice of each batch; gradients are averaged with **all-reduce** after each step | The model fits on one accelerator and you want faster training; most common case |
| Data parallelism, asynchronous with **parameter servers** | Workers compute gradients and send them to parameter servers that hold the weights, without waiting for each other | Many CPU workers, unreliable workers, very large sparse embeddings |
| **Sharded data parallelism** (FSDP, ZeRO) | Parameters, gradients and optimizer states are split across accelerators instead of copied | Model plus optimizer state slightly too large for one accelerator |
| **Model parallelism**, tensor | Individual layers (large matrix multiplications) are split across accelerators | Layers too large for one accelerator; needs a fast interconnect |
| Model parallelism, pipeline | Consecutive groups of layers run on different accelerators, micro-batches flow through them | Very deep models; accept some idle time (pipeline bubbles) |
| Hybrid | Data parallelism across groups, model parallelism inside each group | Large language model pre-training |

Framework support:

| Framework | Data parallelism | Model or sharded parallelism |
| --- | --- | --- |
| TensorFlow | `MirroredStrategy` (one machine, several GPUs), `MultiWorkerMirroredStrategy` (several machines), `TPUStrategy`, `ParameterServerStrategy` (asynchronous) | DTensor |
| PyTorch | DistributedDataParallel (DDP) | Fully Sharded Data Parallel (FSDP), tensor and pipeline parallel libraries |
| JAX | Sharding a batch across devices | Sharding parameters across a device mesh (GSPMD), natural fit for TPU slices |

On Agent Platform serverless training, a distributed job uses **worker pools**: the first pool is the primary replica, the second holds workers, the third parameter servers (or Reduction Server replicas), the fourth evaluators. The service sets cluster information in environment variables (such as `CLUSTER_SPEC`, and `TF_CONFIG` for TensorFlow), so the framework finds its peers.

**Reduction Server** is an all-reduce algorithm for multi-node training on NVIDIA GPUs: reducer replicas, on cheap CPU machines in their own worker pool, aggregate gradients and increase throughput while lowering latency compared with plain all-reduce between GPU nodes. It applies to synchronous data-parallel training with NCCL.

```yaml
workerPoolSpecs:
- machineSpec: {machineType: a3-highgpu-8g, acceleratorType: NVIDIA_H100_80GB, acceleratorCount: 8}
  replicaCount: 1
  containerSpec: {imageUri: us-central1-docker.pkg.dev/example-ml/train/llm:2.0}
- machineSpec: {machineType: a3-highgpu-8g, acceleratorType: NVIDIA_H100_80GB, acceleratorCount: 8}
  replicaCount: 3
  containerSpec: {imageUri: us-central1-docker.pkg.dev/example-ml/train/llm:2.0}
- machineSpec: {machineType: n1-highcpu-16}
  replicaCount: 4
  containerSpec: {imageUri: REDUCTION_SERVER_IMAGE_URI}
```

Scaling rules:

- Synchronous data parallelism multiplies the **global batch size**: adjust the learning rate (warm-up, scaling) or accuracy may drop.
- Communication grows with the number of nodes: prefer fewer, larger machines (8 GPUs per VM) with fast interconnect before adding many small VMs.
- Distributed jobs fail together when one node fails: checkpoint to Cloud Storage and resume.
- For training beyond what serverless training jobs suit (thousands of accelerators, Slurm users), Google Cloud offers Managed Training Clusters on Agent Platform and GKE with GPU or TPU node pools.

> **Exam trap.** If the model fits in one GPU's memory and training is just slow, the answer is data parallelism (more replicas), not model parallelism. Model parallelism is for models that do not fit, and it adds communication overhead.

> **Exam tip.** "Multi-node GPU training is bottlenecked by gradient aggregation" points to Reduction Server. Parameter servers are the asynchronous alternative, mostly for CPU or embedding-heavy workloads.

<!-- section: key-points -->
## Key points

- CPUs for prototyping, classic ML and I/O-bound work; GPUs for deep learning with custom or CUDA operations; TPUs for large matrix-heavy XLA workloads, long runs and large batches.
- Accelerators are zonal and quota-limited; use reservations for assured capacity, flex-start for jobs that can wait, Spot VMs with checkpoints for the lowest cost.
- Data parallelism (all-reduce) when the model fits and training is slow; sharded data parallelism (FSDP) when it barely fits; tensor or pipeline model parallelism when it does not fit.
- Worker pools: primary, workers, parameter servers or Reduction Server, evaluators. Reduction Server speeds multi-node NVIDIA GPU all-reduce.
- Larger global batches need learning-rate adjustment; checkpoint distributed jobs.
