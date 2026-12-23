# Q-dcai-2b — questions report (2026-12-22)

49 questions, English only, all draft: `2.2.1` 25, `2.2.2` 24. Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 12 hard. 23 questions have an exhibit. The correct answer is the longest option in 2 `single` questions of 36. `CERT=dcai npx tsx factory/validate.ts --prefix dcai-2b-`: 0 problem.

## Choices

- Figures (KV cache, GPU counts, replicas after a failure, checkpoint losses, PCIe lanes, host memory) were recomputed by script or by hand, in decimal units. Rules that sources state differently are given in the stem.
- Host memory: the "three times" rule is used only for an X580p shared by two compute nodes, and the C845A question shows the table of the design guide.
- Five first drafts were replaced after reading the `dcai-1b-` and `dcai-1c-` stems (time-slicing memory error, `mixed` resource name, passthrough to vGPU, NVLink against a 400 Gb/s adapter, precision that fits). Neighbours to compare in review: `2b-topo-matrix-nic-slot` with `1b-gp-topology-placement`, `2b-dd-sharing-per-workload` with `1c-dd-gpu-sharing-methods`, `2b-mu-time-slicing-config` with `1c-time-slicing-out-of-memory`.
- GPUs W to Z (`decode-gpu-choice`) and A to D (`gpu-cost-split-count`), with their costs, are fictional.

## Doubts

- **X580p**: the data sheet shares its GPUs "across up to two compute nodes"; the FlashStack guide pairs each X580p with one compute node. `host-memory-shared-pcie-node` and `x-series-add-gpus` follow the data sheet, and the first one states the sharing in the stem.
- `mig-single-invalid`: the guide gives the label as `<model>-MIG-INVALID`. The model part in the exhibit (`NVIDIA-H200`) is an example.
- `live-migration-target-host`: the page excludes H100/H200 and 80 GB PCIe/94 GB NVL migrations by name. That an L40S cannot receive an H100 vGPU is deduced.
- `mig-plus-time-slicing`: the page says that both can be combined. Time-slicing only one of two instances was not tested.
- Reasoning, not a quote: `ord-sizing-steps`, `new-gpu-generation-pool`, `batch-inference-placement`, `bare-metal-tenants`, `n-plus-one-fewest-gpus`, the half-interval mean loss of `checkpoint-interval-budget`. The stems give the constraint that decides.
- `nic-pcie-lanes`: the results per adapter are simulated; the lane rates are computed (128b/130b encoding).
- WebFetch summarizes pages. Most reference titles were checked against the HTML title on NVIDIA, Kubernetes and Slurm sites; the nvidia-smi page has no title, so its NAME line is used. The www.cisco.com titles are those that WebFetch reported.

## Chapter to complete / correct

- `23-compute-cpu-gpu-memory`, section `host-memory`, table row "At least **three times** the combined memory of the server's GPUs | Eight 96 GB GPUs: 768 GB, so at least 2,304 GB": wrong scope. The guide gives this rule for the UCS X-Series with X580p ("the GPUs assigned to that compute node"). For the C845A M8 it gives a table: RTX PRO 6000 384 GB / 768 GB / 1 TB / 2 TB and H200 NVL 1 / 2 / 3 / 4 TB for 2 / 4 / 6 / 8 GPUs. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html
- Same chapter, section `sizing-example`, "Host: three times 282 GB is 846 GB for one instance, on the socket that hosts the pair.": the example uses a C845A, so take 1 TB for two H200 NVL (2 TB for four). Key point "Host memory: three times the GPU memory in Cisco's FlashStack AI POD guide": same correction. Same source.
- Same chapter, section `cpu-resources`: add that the same guide quotes an NVIDIA minimum of seven physical cores per GPU for its PCIe GPU options, against 12 for the HGX servers. Same source.
- Same chapter, section `gpu-memory-or-speed`, "The KV cache must then move from one pool to the other": add that disaggregated serving is not the default choice (small models, short prompts, low concurrency or a slow path favor one pool). Source: https://docs.nvidia.com/dynamo/kubernetes/disaggregated-serving/overview
- Same section: add that "GPU utilization" in `nvidia-smi` is the share of time with at least one kernel running, not the share of busy compute units. Source: https://docs.nvidia.com/deploy/nvidia-smi/index.html
- `24-compute-virtualization-scalability`, section `sharing-options`, "The destination host also needs the same type of GPU.": add the exclusions by name (H100 with H200, 80 GB PCIe with 94 GB NVL). Source: https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/live-migration.html
- Same chapter, section `mig-sizing`, "With `single`, all GPUs of the node use the same profile and appear as `nvidia.com/gpu`.": add the `MIG-INVALID` label when profiles differ, and the steps of a change (cordon, drain, label `nvidia.com/mig.config`, state `success`, uncordon). Source: https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-mig.html
- Same chapter, section `redundancy-inference`: add the Kubernetes tools that three questions use: topology spread constraints (`DoNotSchedule` or `ScheduleAnyway`), PodDisruptionBudget (voluntary disruptions only), pod priority. Sources: https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/ , https://kubernetes.io/docs/concepts/workloads/pods/disruptions/ , https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/

## Access

No site refused access. Two guessed `docs.nvidia.com` addresses answered 404. HTML titles of the NVIDIA, Kubernetes and Slurm pages were read with curl (never on Cisco sites). www.cisco.com pages were read only through WebFetch, never two in one message, and long ones in part; two of these messages also held WebFetch calls to docs.nvidia.com. No git command, no sub-agent.
