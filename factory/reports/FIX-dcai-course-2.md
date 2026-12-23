# FIX-dcai-course-2 — correction pass, DCAI course chapters 21 to 27 and their quizzes

Date: 2026-12-22. Scope: `content/dcai/course/chapters/21` to `27` and `content/dcai/quizzes/21` to `27`. Seven chapters and five quizzes changed; quizzes 22 and 27 were read and needed no change. Ids, objectives, types, difficulty, answer keys, section markers and `status: draft` are unchanged. No bank question and no profile line was changed: no chapter fix makes one wrong.

Checks: `content:validate --cert dcai`: 0 problem(s), 0 warning(s). `check-cert.ts dcai`: 0. `check-quiz.ts dcai`: 0. The correct option is the longest in at most 1 `single` question of each quiz. All figures touched were recomputed.

Short names:
- FS = https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html
- TDG = https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html
- VGPU = https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/

## Errors corrected

- `23-compute-cpu-gpu-memory`: the "three times the GPU memory" rule is limited to X-Series compute nodes with an X580p (four 96 GB GPUs: at least 1,152 GB); the C845A M8 has its own table; sizing example (1 TB for two H200 NVL, 2 TB for four) and key point corrected. FS
- `27-hybrid-ai`: the figure of 99.99 % is removed, because AWS pages give 99.9 % and 99.99 %. https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-time-control.html
- `27-hybrid-ai`, "Replication is not a backup": S3 doesn't replicate the deletion of an object version. https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html
- `22-network-redundancy-scalability-security`: PFC and link-level flow control are not supported with MACsec (exam trap, table, key point). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-macsec.html
- `22`, RDMA and host filters: a deduction ("a filter in the kernel does not see them") is replaced by the documented limit of Cilium policies on secondary interfaces. FS
- `24-compute-virtualization-scalability`: "Straggler detection finds a slow GPU before it fails" is replaced: it reports a slow GPU and doesn't stop the training by default. https://docs.nvidia.com/nemo/megatron-bridge/latest/training/resiliency.html
- `24`, live migration: "same type of GPU" is replaced by the documented exclusions (H100, H200 and H800; 80 GB PCIe and 94 GB NVL). VGPU + live-migration.html
- `25-storage-evaluation`: "helps more than buying drives" had no source; replaced by what the DALI page says of tar archives. https://docs.nvidia.com/deeplearning/dali/user-guide/docs/operations/nvidia.dali.fn.readers.webdataset.html

## Additions that a question relies on

- `21`: effect of 3:1 on the exchange time (arithmetic); `NCCL_PXN_DISABLE`, PXN on by default. https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html
- `22`: GIR before an upgrade, https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.html ; spine ports reserved for a super spine, route leaking to a storage VRF, TDG; address space of a VRF, https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/105x/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_layer_3_virtualization.html ; Live Protect modes, out-of-band network without inference or storage traffic, FS
- `23`: seven cores per PCIe GPU plus two for the system, FS; memory on all the channels, https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/components.html ; disaggregated serving is not always better, https://docs.nvidia.com/dynamo/kubernetes/disaggregated-serving/overview ; source of GPUDirect Storage, https://docs.nvidia.com/gpudirect-storage/design-guide/gpudirect-storage-benefits.html
- `24`: steps of a MIG change and `MIG-INVALID`, https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-mig.html ; peer-to-peer limits, https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/deployment-considerations.html ; release named for NVSwitch, VGPU + nvswitch.html; rack as a failure domain, topology spread, PodDisruptionBudget, pod priority, https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/ , https://kubernetes.io/docs/concepts/workloads/pods/disruptions/ , https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/ ; SIGTERM, same resiliency page as above
- `25`: `df -h`, https://man7.org/linux/man-pages/man1/df.1.html ; `nconnect` limit and `hard`, https://man7.org/linux/man-pages/man5/nfs.5.html ; burst and sustained write rates, https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/vast-data-ucs-ds.html ; copy time and checkpoint interval, one node more for the rebuild, RPO and RTO example (arithmetic); isolation of recovery copies, https://csrc.nist.gov/pubs/sp/800/209/final (PDF text searched)
- `26`: power swings of synchronous workloads, https://docs.nvidia.com/multi-node-nvlink-systems/multi-node-tuning-guide/power-thermals.html ; liquid to water or to air, https://docs.nvidia.com/dsx-exchange/bms-integration ; UPS below 50 % of its capacity, https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/reduce-energy-losses-uninterruptible-power-supply-ups-systems ; several limits of a room, four supplies after a feed loss, PUE that falls while the energy rises (arithmetic)
- `27`: MACsec not supported on hosted connections, `should_encrypt` and `must_encrypt`, https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html ; multi-architecture image, https://kubernetes.io/docs/concepts/containers/images/ ; ConfigMap, https://kubernetes.io/docs/concepts/configuration/configmap/ ; readiness probe, https://kubernetes.io/docs/concepts/workloads/pods/probes/

## Quiz questions changed

- `dcai-qz-21-09`: the rule "the larger of the two storage values" is now in the exhibit.
- `dcai-qz-23-02`: the rule on channels and bandwidth is now in the stem; the question asks what the proposal changes, with new options (answer still c). NVIDIA "Components" page, address above.
- `dcai-qz-23-10`: 32 cores were below the seven plus two cores per GPU of the guide. The rule is now 9 cores per GPU and configuration 1 has 64 cores. FS
- `dcai-qz-24-10`: the stem names NVIDIA AI Enterprise release 9. VGPU + nvswitch.html
- `dcai-qz-25-06`: the stem says that erasure coding and replication apply deletions too.
- `dcai-qz-26-03`: second reference added (power swings of synchronous workloads).
- `24`, `25`, `26`: reference titles aligned with those of the question bank.

The other questions that the QZ reports list as deductions already give the rule in their stem or exhibit, or need only arithmetic: 21-07, 21-10, 22-06, 22-09, 23-07, 23-08, 23-09, 24-04, 24-09, 25-01, 25-07, 25-08, 26-05, 26-07, 26-08, 27-06 to 27-09.

## Not confirmed / left as is

- `22`: "an inline firewall in the backend would add latency" is design reasoning. Upgrading spines during a job, but not backend leaves, follows from the single path of each GPU; the white paper describes GIR only for the isolation.
- `23`: the split of a model over four GPUs instead of three ("divide the attention heads evenly") has no source. The quiz questions state the possible splits.
- `27`: the text `exec format error` is not in the Kubernetes page; it is the usual Linux message for a program of another architecture.
- Not added, because no question of the domain relies on it: meaning of "GPU utilization" in `nvidia-smi`, MIG instances that do not persist after a reboot.
- The 16-core and 32-core processor options of the C845A M8 were not checked; no question depends on them now.

## Access

No site refused access. Each www.cisco.com page was fetched alone in its message; the AMD M8 memory guide (PDF) was read but not cited. WebFetch returns extracts of long pages. No instruction addressed to an AI was seen in the extracts. No git command, no sub-agent.
