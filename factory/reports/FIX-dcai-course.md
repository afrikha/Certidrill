# FIX-dcai-course

## Chapters 00, 11 to 16 and their quizzes

`00-getting-started`: read again, nothing to correct. No sentence in these chapters tells how something was tested. No id, objective, type, difficulty, answer or status changed. `factory/profiles/dcai.md` and the bank are unchanged.

### Chapters (`content/dcai/course/chapters/`)

- `11-ai-workload-types`: asynchronous checkpoint (https://docs.nvidia.com/nemo-framework/user-guide/latest/nemotoolkit/checkpoints/dist_ckpt.html); delays compared per step (calculation); when to choose full fine-tuning, and overfitting (https://docs.nvidia.com/nemo-helix/documentation/customizer-reference/tutorials/sft-customization-job); separate prefill and decode, KV cache transfer (https://docs.nvidia.com/dynamo/knowledge-base/concepts/system-architecture/disaggregated-serving); model collapse (https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf); hybrid search and pool of candidates (https://docs.nvidia.com/rag/2.4.0/hybrid_search.html, https://docs.nvidia.com/rag/2.4.0/accuracy_perf.html); permission-aware stores (https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/). Two NVIDIA links updated after redirects.
- `12-lifecycle-use-cases-infrastructure-types`: source for drift (Appendix B), TEVV by stage, results by segment, deactivation of a system (MANAGE 2.4), all in https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf; AI BOM (https://sec.cloudapps.cisco.com/security/center/resources/SecuringAIMLOps); canary release (https://kubernetes.io/docs/concepts/workloads/management/); IaaS (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf); criteria for on premises (https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-ai-infrastructure.html); sizing from the historical consumption (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html); dataset in place before a burst (calculation); single-node or three-node cluster (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ucs_edge_red_hat_design.html).
- `13-network-storage-components`: Kubernetes access modes (https://kubernetes.io/docs/concepts/storage/persistent-volumes/); link for the NQN (https://nvmexpress.org/wp-content/uploads/NVMe-over-Fabrics-1.1a-2021.07.12-Ratified.pdf, not opened again); two limits of an array (calculation).
- `14-compute-gpus-nvlink`: **error corrected**, failed NVLink on HGX H100 and later (inactive NVLink in `nvidia-smi`; `ACCESS_LINK_FAILURE_MODE` belongs to A100 systems and is ignored on H100 systems); registration with the NVLink fabric; restart order of Fabric Manager; effect of a stopped service on new jobs (https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html). Codes of `nvidia-smi topo -m` (https://docs.nvidia.com/deploy/nvidia-smi/). The "9" of 2-8-9-400 (https://docs.nvidia.com/reference-architectures/hgx-ai-factory-h100-h200-b200/components).
- `15-containers-orchestration-monitoring`: order consolidation, reclaim, preemption, and priority inside a project only (https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works); sequence of a Slurm job (https://slurm.schedmd.com/sbatch.html); memory isolation of a time-sliced vGPU (https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/reference/index.html); `single` strategy (https://docs.nvidia.com/datacenter/cloud-native/kubernetes/latest/index.html); XID (https://docs.nvidia.com/deploy/xid-errors/latest/introduction.html); thermal slowdown (https://docs.nvidia.com/deploy/nvidia-smi/).
- `16-cisco-ai-solutions`: **error corrected**, Cisco UCS or Supermicro servers in the full-stack option, starting with the GB300 NVL72; buffered telemetry; server management in one Essentials tier; Intersight as a separate option (https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html, https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ds.html). Limits of Intersight on the C885A M8 and C845A M8, firmware announced for later (training design guide, as in 12). Cisco Cloud Control for unified management (https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/secure-ai-factory-nvidia-faq.html). Up to three agents, Workflows in Default mode only (https://www.cisco.com/c/en/us/td/docs/ai/cisco-cloud-control/articles/cisco-cloud-control-canvas.html).

### Quizzes (`content/dcai/quizzes/`)

The rule or the fact that decides is now in the stem or the exhibit. Sources are the references of each question.

- `11`: 06 (the assistant can print the source of a passage). Titles and addresses of four NVIDIA references updated.
- `12`: 02 (units of capacity), 04 (the team wants to correct the mistakes of the model), 05 (inference with fixed weights).
- `13`: 05 (the access rule links a server name to a volume), 08 (NVMe commands from end to end).
- `14`: reference "Components" updated (new address). 06 is unchanged: the chapter now teaches the order.
- `15`: unchanged. 06 and 09 are now taught by the chapter.
- `16`: 05 (the controller also covers servers; the team wants the separate product that Cisco names), 07 (the handover contains only checked conclusions), 08 (explanation, in the terms of the FAQ), 10 (**corrected**: the server is an X-Series node with a server profile, because Intersight doesn't yet manage the firmware of the C885A M8 and C845A M8 in the design guide).

Other doubts of the QZ reports (11-07, 11-09, 12-06 to 12-08, 14-08 to 14-10, 15-08 to 15-10): the stem or the exhibit already gives the deciding fact, or the source confirms it.

### Not confirmed / left as is

- The AI data sheet of Hyperfabric names only Cisco UCS servers (report QZ-dcai-16, page not opened again). The FAQ and the general data sheet name both, so the chapter follows them.
- The FAQ doesn't say how Hyperfabric server management and Intersight share the work. The chapter says only what each one is named for.
- "Some AI Canvas functions were still limited to selected customers" comes from the Cloud Control release notes read for R-cisco-21; the Canvas article doesn't mention it. Not read again.
- The design guides were read up to character 100,000 only, as extracts. X-Series nodes in the training design: taken from chapter 310.
- Not added, because the exhibit gives them or no question needs them: the KV cache formula, `cudaErrorSystemNotReady`.

### For the agent of chapter 310

- The table of the two options (row "Full stack") names only Cisco UCS servers: add Supermicro (FAQ above). The sentence "Hyperfabric manages the servers at a high level…" can follow the new wording of chapter 16.

### Process

- Deviation: the first fetch of the Hyperfabric AI FAQ and the fetch of the Canvas article were each sent in a message that also held local shell commands. All the other www.cisco.com fetches were alone in their message; never curl on www.cisco.com.
- sec.cloudapps.cisco.com, NVIDIA, NIST, Kubernetes, Slurm and OWASP pages were downloaded with curl and read as text. No site refused access; two guessed docs.nvidia.com addresses returned 404.
- Several docs.nvidia.com pages carry a line for AI agents that points to an index (`llms.txt`). Not followed.
- Checks: `content:validate`, `check-cert` and `check-quiz` for dcai, 0 problem, 0 warning. No git command, no sub-agent.
