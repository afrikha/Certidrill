# C-dcai-3 — course report (2026-12-22)

Chapters 22, 23, 24 and 25 of `dcai`, English only. About 2,000 to 2,200 words each, code and table symbols excluded. `check-cert.ts`: 0 problems on the four chapters. All figures recomputed by script.

## References for course.yaml (`references: []`, not edited: outside the task)

- 22: `www.cisco.com` — `…/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html`, `…/UCS_CVDs/cisco_ai_pod_for_training_design.html`, `…/whitepapers/building-aiml-dc-fabric-using-vxlan-evpn-for-gpuaas.html`; controls: `…/artificial-intelligence/secure-ai-factory-nvidia-faq.html`; frontend figures (12.5 and 25 Gb/s per GPU): `…/servers-unified-computing/ai-pod-ucs-c885a-servers-nexus-9364e-sg2-switches.html`.
- 23: `…/UCS_CVDs/cch_nutanix_gpt.html` (memory formulas), `…/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html`, `docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/components.html`.
- 24: `docs.nvidia.com` MIG user guide (supported GPUs, supported profiles, deployment considerations), GPU Operator (`gpu-sharing.html`, `gpu-operator-mig.html`), vGPU reference and NVSwitch pages of NVIDIA AI Enterprise release 9, Megatron Bridge resiliency.
- 25: DGX SuperPOD H200 storage architecture, Cisco UCS Servers RAID Guide (RAID overview), Cloudian HyperStore design guide (erasure coding).

## Points where sources disagree (for the question writers)

- **Host memory**: Cisco's FlashStack AI POD guide recommends at least 3 times the GPU memory; NVIDIA's HGX design asks for at least 1.5 TB. A C885A with eight 141 GB GPUs cannot reach 3 times with 24 x 128 GB. State the rule in the stem.
- **Hypershield on Smart Switches**: the FlashStack guide (August 2026) says it can enforce Layer 4 stateful segmentation in the frontend; the N9300 Smart Switch data sheet (September 2026) calls Layer 4 zone-based segmentation "coming soon". The course gives the role only. No question on availability.
- **C845A maximum memory**: 8 TB in the data sheet, 4 TB in the training design guide. Not used.
- **X580p**: the data sheet allows four nodes of up to four GPUs in a chassis but gives 8 GPUs per chassis. Not used.
- **VAST**: the Cisco guide says "shared-nothing". The course only says disaggregated scale-out.
- **SuperPOD storage levels** change with the generation (Good/Better/Best for H200, Standard/Enhanced for B300). Always give the table in the exhibit.
- **Full fine-tuning of a 70B model**: 500 GB in one table of the training guide, 600 GB (16-bit) in another. The course uses the second.

## Not directly sourced (reasoning or general knowledge)

- That a filter in the host kernel does not see RDMA traffic: deduced from NVIDIA's "bypass the CPU and kernel networking stack". The claim that a firewall does not belong in the backend is design reasoning.
- PCIe Gen5 x16 at about 63 GB/s per direction (computed), the R²/2 limit, headroom per node count, mean loss of half a checkpoint interval, RPO/RTO definitions, scale-up versus scale-out, and most of the workload table of chapter 24.
- Usable share of RAID 5 (7+1) and RAID 6 (6+2): computed from the parity count.

## Access

- `docs.redhat.com` answered 403 (OpenShift secondary networks). Not worked around; the point about network policies on SR-IOV interfaces was dropped.
- Long www.cisco.com pages were read through WebFetch in parts, which gives short extracts. The end of the training design guide (power, validation), most of the Everpure guide and the last part of the VAST guide were not read. The erasure coding facts come from an older Cisco design (UCS C240 M5), not from an AI design.
- WebFetch summarized the pages, so tables were cross-checked by arithmetic where possible (scale units, GPU counts, KV cache example).
