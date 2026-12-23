# FIX-dcai-bank-fundamentals — correction pass, DCAI bank, domain `fundamentals` (2026-12-22)

137 questions read in full (42 + 52 + 43). 12 questions corrected in their text; reference titles or URLs corrected in the files listed below. No id, objective, type, difficulty, answer letter or status changed. Figures and exhibits recomputed: no error. `shuffle` is nowhere inside `body`. No explanation mentions a test of ours. The correct option is the longest (ties included) in 29 of the 101 `single` questions. Check: `content:validate -- --cert dcai`, 0 problem, 0 warning.

## Questions corrected

- `dcai-1b-gp-fabric-manager-down`: the guide ties `cudaErrorSystemNotReady` before initialization to DGX-2, HGX-2, DGX A100 and HGX A100, not to the HGX H200 of the stem. Error name removed; the stem now says that the server was restarted and gives the rule for this platform (CUDA initialization starts when the GPUs have registered with the NVLink fabric). Explanation: new applications fail to launch without the service after a GPU reset, and the restart procedure for H100 and later. https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html
- `dcai-1b-gp-bridge-layout`: "Cisco advises against bridges across CPUs" not found in the pages read again; the rule is now a line of the exhibit. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html
- `dcai-1b-gp-topology-placement`: explanation in the terms of the guide ("extremely performance-limited or even not work reliably"). https://docs.nvidia.com/cuda/gpudirect-rdma/
- `dcai-1b-uc-grid-demand`: explanation in the terms of the page (history and live weather, to balance energy distribution). https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-edge-ai.html
- `dcai-1a-rag-mu-chunk-not-candidate`: doubt settled, sparse search "excels at keyword matching"; explanation and reference added. https://docs.nvidia.com/rag/2.4.0/hybrid_search.html
- `dcai-1c-ai-pod-who-operates`: who operates an AI POD was a deduction. The stem now says that the hospital's team operates it, and the question is how the fabrics are managed (same Nexus Dashboard for both, quoted in the design guide). Upgrades removed from the stem. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html
- `dcai-1c-mu-ai-pod-management`: firmware removed, because the design guide says that firmware management of the C885A M8 in Intersight comes "in the future". Now policies (Intersight) and fabric templates (Nexus Dashboard). Same source.
- `dcai-1c-ai-pod-definition`: "can be deployed on premises" (the data sheet also names hybrid and cloud integration). https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/ai-pods-ds.html
- `dcai-1c-canvas-permission-scope`: deciding fact confirmed ("Each collaborator's access to underlying product data depends on their Cisco Cloud Control permissions"); the assumption on visible cards removed. https://www.cisco.com/c/en/us/td/docs/ai/cisco-cloud-control/articles/cisco-cloud-control-canvas.html
- `dcai-1c-isolated-site-no-hyperfabric`: "no plans for air-gapped operation" replaced by what the FAQ says (no plans to hand the operation of the controller to others); second reference replaced by the data sheet that says "Cisco Nexus Dashboard on-premises or Cisco Nexus Hyperfabric cloud SaaS". https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html and https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ds.html
- `dcai-1c-rwx-checkpoint-volume`: the stem names the `fc` volume plugin, because a CSI driver can offer other access modes (table checked). https://kubernetes.io/docs/concepts/storage/persistent-volumes/
- `dcai-1c-gds-compatibility-mode`: compatibility mode confirmed, including a mount without GDS support; the reference now points to the page that says it. https://docs.nvidia.com/gpudirect-storage/overview-guide/functional-overview.html

## References only (full page title; new address where the old one redirects)

- NIM benchmarking, `Metrics` (https://docs.nvidia.com/nim/benchmarking/llm/metrics): `dcai-1a-gen-agentic-calls`, `dcai-1a-gen-mu-llm-vs-classifier`, `dcai-1a-gen-token-capacity`, `dcai-1a-inf-batch-metric`, `dcai-1a-inf-dd-metrics`, `dcai-1a-inf-itl-target`, `dcai-1a-rag-latency-breakdown`
- NIM benchmarking, `Parameters and Best Practices` (https://docs.nvidia.com/nim/benchmarking/llm/parameters): `dcai-1a-gen-token-capacity`, `dcai-1a-inf-saturation-replica`
- Dynamo (https://docs.nvidia.com/dynamo/cli/model-deployment and the page on disaggregated serving): `dcai-1a-inf-kv-cache-gpu-size`, `dcai-1a-inf-saturation-replica`, `dcai-1a-inf-prefill-blocks-decode`
- NVIDIA Reference Architectures, components (https://docs.nvidia.com/reference-architectures/hgx-ai-factory-h100-h200-b200/components), topologies and enterprise RAG: `dcai-1b-gp-fabric-manager-down`, `dcai-1b-gp-transfer-inside-outside`, `dcai-1b-nw-dd-components`, `dcai-1b-nw-dpu-offload`, `dcai-1b-nw-who-needs-backend`, `dcai-1b-nw-isolated-backend`, `dcai-1a-rag-latency-breakdown`, `dcai-1a-rag-ord-query-path`, `dcai-1a-rag-topk-prompt-size`
- RAG Blueprint (same addresses): `dcai-1a-rag-mu-chunk-not-candidate`, `dcai-1a-rag-topk-prompt-size`, `dcai-1a-rag-embedding-model-swap`
- NeMo: `dcai-1a-train-async-checkpoint` (title); `dcai-1a-train-mu-memory-vs-inference` (https://docs.nvidia.com/nemo/megatron-bridge/latest/parallelisms.html); `dcai-1a-train-lora-storage`, `dcai-1a-train-full-sft-choice`, `dcai-1a-train-overfitting-epoch` (pages now under https://docs.nvidia.com/nemo-helix/documentation/customizer-reference/)
- Run:ai scheduler (same addresses): `dcai-1c-gang-two-jobs-stuck`, `dcai-1c-runai-reclaim-over-quota`
- OWASP: `dcai-1a-rag-access-at-retrieval`. Kubernetes: `dcai-1a-life-canary-release`
- Cisco data sheets, white paper and C885A guide (same addresses): `dcai-1c-hyperfabric-license-tier`, `dcai-1c-hyperfabric-networking-only`, `dcai-1c-order-hyperfabric-lifecycle`, `dcai-1c-ai-pod-definition`, `dcai-1c-mu-ai-pod-management`, `dcai-1b-gp-bridge-layout`, `dcai-1b-gp-server-form`, `dcai-1b-nw-checkpoint-path`, `dcai-1b-nw-port-count`, `dcai-1b-op-room-check`

## Doubts settled without a change

- `dcai-1c-hyperfabric-license-tier`: both data sheets confirm one subscription per switch, one tier per fabric, Premier for the full-stack option and a single Essentials tier for server management.
- `dcai-1c-canvas-evidence-limits`: the article asks to review the evidence and the limitations before acting on a next step.
- `dcai-1c-mu-hyperfabric-cloud-loss`, `dcai-1c-services-pod`, `dcai-1c-ai-defense-prompt-injection`, `dcai-1c-nd-slurm-integration`, `dcai-1b-ed-three-node`, `dcai-1b-ed-precision-fit`: confirmed on the pages cited.
- `dcai-1b-op-room-check`: 12.5 kW and 200-240 VAC confirmed; 353 mm is 7.9 RU, so 8 RU is right, and the height does not decide.
- AI Canvas: no answer depends on its general availability. The article only says that the Workflows agent is in beta.
- The QZ-dcai-1* reports found no mock-exam question wrong. ACCESS_LINK_FAILURE_MODE (ignored on H100 systems, confirmed) is used by no question of this domain.
- Near-duplicates: none with the same objective and the same decision.

## Not confirmed / left as is

- The training design guide was read up to character 100,000 of 235,327 and the edge design guide up to 100,000 of 164,600, both as extracts. The rule on bridges may be in the part not read.
- www.cisco.com pages not opened again: FlexPod RAG, Silicon One paper, MDS interface buffers. Their questions raise no doubt in the reports, and the facts of the FlexPod sizing formula are in the exhibit.
- The Intersight metrics catalog loads with JavaScript and was not read again (`dcai-1c-intersight-pcie-lanes`, `dcai-1c-idle-inference-memory`: the exhibit decides).
- `dcai-1a-life-test-set-leak`, `dcai-1a-life-mu-loop-infrastructure`, `dcai-1a-life-stage-from-telemetry`, and the questions on cloud, on premises and hybrid: reasoning on facts given in the stem or the exhibit. The answer follows from these facts, so they are left as they are.

## Chapter to complete / correct

- `14-compute-gpus-nvlink`, section `nvlink-nvswitch`: "If one GPU loses an NVLink to an NVSwitch on a bare-metal HGX server, Fabric Manager takes that GPU out of the NVLink routing by default…": confirmed wrong for H100 systems, as QZ-dcai-14 reports. If the chapter names `cudaErrorSystemNotReady` (addition asked by Q-dcai-1b), it must tie it to HGX A100 and earlier; for H100 and later, say that CUDA initialization waits for the registration of the GPUs with the NVLink fabric. https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html
- `16-cisco-ai-solutions`, if it says that Intersight manages the firmware of every AI POD server: the design guide announces this for the C885A M8 as a future capability. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html

## Process

- Deviation: one www.cisco.com fetch (What is Edge AI) was sent in the same message as a local shell command. All the others were alone in their message; never curl on www.cisco.com.
- NVIDIA, Kubernetes, NIST, OWASP, Slurm, NVM Express and sec.cloudapps.cisco.com pages were downloaded with curl and read as text. No site refused access.
- Several docs.nvidia.com pages carry a line "For AI agents: a documentation index is available… /llms.txt". Not followed.
- No git command, no sub-agent.
