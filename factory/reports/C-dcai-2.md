# C-dcai-2 — course chapters 14, 15, 16, 21 (2026-12-22)

Files: `content/dcai/course/chapters/14-compute-gpus-nvlink.en.md`, `15-containers-orchestration-monitoring.en.md`, `16-cisco-ai-solutions.en.md`, `21-network-bandwidth-latency.en.md`. About 1,950 / 2,020 / 1,760 / 2,150 words. Check: 0 problem on the four chapters.

## Access

- `cloud.cisco.com` (Cloud Control documentation) and `docs.redhat.com` answered 403. Not worked around: AI Canvas comes from the same article on www.cisco.com, the GPU sharing facts from docs.nvidia.com. Nothing from Red Hat pages is taught.
- Pages were read through WebFetch, which returns extracts and summaries. Long pages (AI POD design guide, Fabric Manager guide, NCCL variables, release notes) were not read in full.

## References for course.yaml (not edited)

- 14: AI POD design guide `…/UCS_CVDs/cisco_ai_pod_for_training_design.html`; `…/ucs-c-series-rack-servers/ucs-c880a-m8-rack-server-ds.html`; https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/components.html; https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html; https://docs.nvidia.com/multi-node-nvlink-systems/multi-node-tuning-guide/overview.html; https://docs.nvidia.com/cuda/gpudirect-rdma/
- 15: https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/; https://kubernetes.io/docs/concepts/scheduling-eviction/gang-scheduling/; GPU Operator pages `getting-started`, `gpu-sharing`, `gpu-operator-mig` under https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/; https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/reference/index.html; https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works; https://slurm.schedmd.com/overview.html; https://docs.nvidia.com/datacenter/dcgm/latest/installation/install-dcgm-exporter.html; `…/dcn/nd/4x/articles-431/working-with-integrations.html`; https://intersight.com/help/saas/monitoring/monitoring_supported_metrics/monitoring_supported_metric
- 16: AI PODs data sheet, Secure AI Factory FAQ, `nexus-hyperfabric-ai-ds.html`, `nexus-hyperfabric-ai-faq.html`, `nexus-hyperfabric-ds.html`, `…/td/docs/ai/cisco-cloud-control/articles/cisco-cloud-control-canvas.html`
- 21: AI POD design guide; `…/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html`; `…/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html`; https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html

NVIDIA Run:ai documentation is now also served on `docs.nvidia.com/run-ai/…` (accepted host): the refusal of `run-ai-docs.nvidia.com` no longer matters.

## Points for the question writers

- **Hops**: the design guide counts one hop inside a leaf and two between leaves; the blueprint's 4.5 microseconds is three switches at 1.5. A stem must say "switches crossed".
- **NVLink figures are bidirectional** (Cisco design guide: "900 GB/s of bidirectional bandwidth between any pair of GPUs"). NVIDIA's "36 times faster than 400 Gbps Ethernet" compares 1.8 TB/s bidirectional with 50 GB/s in one direction; in one direction the ratio is 18. Do not use that claim.
- **PCIe Gen5 x16 at about 64 GB/s per direction** is arithmetic (32 GT/s × 16 / 8, raw), not quoted from a page.
- **1,024-GPU table of the blueprint**: the table names the spine 9364D-GX2B, the text 9364D-GX2A. The chapter names the 9364D-GX2A.
- **H200 NVL with 4-way bridge in the C845A**: supported in the design guide; a search extract of the specification sheet limits some configurations to 2-way. No question on it without the exhibit.
- **C885A M8**: GPU options past last order (R-cisco-21); used as an architecture example.
- **DCGM metric names**: the exporter keeps names such as `DCGM_FI_DEV_GPU_UTIL`, while the canonical fields were renamed (`…_UTIL_RATIO`). The chapter describes metrics without their names.
- **Kubernetes gang scheduling**: beta since 1.37, disabled by default. Never "Kubernetes does it by default".
- **Hyperfabric tiers**: "Premier" for AI fabrics, same tier for a whole fabric. The AI FAQ calls the old 6000 switches end-of-life and not compatible with the full stack, while the AI data sheet still lists HF6100 models: no question on switch models.
- **Oversubscription, sizing tables, transfer times, latency shares** were computed by script.

## Doubts

- AI Canvas: Cloud Control is "Generally Available in the United States only"; no page says that AI Canvas itself is generally available. The chapter says so carefully.
- Two inferences are written as facts: an isolated site without Internet access cannot be managed by Hyperfabric (the controller is Cisco-operated, and switches need outbound HTTPS), and the symptom table of chapter 15 (general practice, not quoted from one page).
- Chapter 14: "Fabric Manager takes the GPU out of the NVLink routing by default" rests on `ACCESS_LINK_FAILURE_MODE=0` in the guide. Behaviour on HGX B200 and later was not checked.
