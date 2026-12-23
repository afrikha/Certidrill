# Q-dcai-1b — QUESTIONS, DCAI, domain `fundamentals` (2026-12-22)

52 questions in `content/dcai/questions/fundamentals/`, prefix `dcai-1b-`: 1.3.1 (14), 1.4.1 to 1.4.4 (6 each), 1.5.1 (7), 1.5.2 (7).
Types: single 38, multi 8, dragdrop 4, ordering 2. Difficulty: easy 13, medium 27, hard 12. Exhibits: 17.
Validator: `52 files, 0 problem(s)`. The correct option is the longest (ties included) in 12 of 38 `single` questions; its position is spread evenly (9 or 10 per letter).

## Checks

- Figures recomputed by script: WAN shares, inspection cycle, scan transfer, video retention, dataset copy, break-even, server sizing, NVLink and Ethernet transfer, bridge sizing. Decimal units. Prices, loads and delays are invented and given in the stem or the exhibit.
- Compared with the stems of `dcai-1a-` and `dcai-1c-` present at the end: three drafts too close to `dcai-1a-gen-*` were replaced (agent call volume, tokens as capacity unit, matching of workload types).
- Avoided, as asked: drift, NIST stage names, 12.5 Gb/s per GPU, "36 times faster", hops, DCGM metric names, GPU share per RAG service. The bridge question gives the bridge options in its exhibit.

## Doubts

- Cloud, on-premises and hybrid: Cisco's page "What is AI infrastructure?" gives the criteria. The scenarios and cost models are reasoning on figures given in the question.
- `gp-fabric-manager-down`: the guide links `cudaErrorSystemNotReady` to an application started before Fabric Manager has initialized the system, or to a failed initialization. The inactive service as the cause is deduced from this. The `Fabric State` field with the service stopped is not documented on the part read, so it is not shown.
- `gp-topology-placement`: the matrix is composed for the question, with the codes and layout of `nvidia-smi topo -m`, not captured on a server.
- `ed-precision-fit`: the 24 GB card is not named; the 75 W limit of the XE130c slot is from the Cisco guide.
- `op-room-check`: the height of 8 RU comes from chapter 14; the specification page gives 353 mm.
- WebFetch summarizes long pages: the wording of Cisco and NVIDIA pages was read as extracts. The NIST PDF was read in full text (section 2). Page titles are as WebFetch returned them.

## Chapter to complete / correct

- `12-lifecycle-use-cases-infrastructure-types`, section `edge-ai`, after "Cisco Intersight manages the sites centrally, with zero-touch provisioning.": add the choice between a single-node cluster (occasional downtime acceptable) and a compact three-node cluster (minimum downtime, local data persistence). Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ucs_edge_red_hat_design.html
- Same chapter, sections `cloud`, `on-premises` and `hybrid`: the comparison can now cite a Cisco page, https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-ai-infrastructure.html (C-dcai-1 found none).
- Same chapter, section `on-premises`, after "The price is an initial investment, a delivery time, and responsibility for everything": add that a migration from the cloud is sized from the historical consumption, not from the rented capacity. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html
- `14-compute-gpus-nvlink`, section `gpudirect-pcie`, after the table that ranks the paths: add the codes of `nvidia-smi topo -m` (NV#, PIX, PXB, PHB, NODE, SYS), used by two questions. Source: https://docs.nvidia.com/deploy/nvidia-smi/
- Same chapter, section `nvlink-nvswitch`, after "Stopping it loses the fabric state, and the GPUs must be reset to recover.": add that a CUDA application started before the fabric is initialized fails with `cudaErrorSystemNotReady`. Source: https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html

## Access

No site refused access. Three guessed `docs.nvidia.com` addresses returned 404 (not used). No git command, no sub-agent.
