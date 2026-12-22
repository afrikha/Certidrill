# FIX-dcai-bank-architecture — correction pass, question bank, domain `architecture` (2026-12-22)

205 questions read (`dcai-2a-` 50, `dcai-2b-` 49, `dcai-2c-` 46, `dcai-2d-` 60). 14 questions corrected, plus reference titles in 43 files (one of them, `dcai-2d-bw-vpn-backup-flows`, is in both lists). Ids, objectives, types, difficulty and `status: draft` are unchanged. `content:validate --cert dcai`: 0 problem, 0 warning. The correct option is the longest in 19 of the 150 `single` questions.

## Changed questions

- `dcai-2a-or-live-protect`: the first step was a deduction. The stem now gives the rule (confirm the protection before any change), and the explanation says what the support depends on (switch model, NX-OS release, shield). https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html
- `dcai-2b-host-memory-shared-pcie-node`: the stem now limits the "three times" rule to X-Series compute nodes with an X580p. Same guide; sharing by two compute nodes: https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/ucs-x580p-pcie-node-ds.html
- `dcai-2b-live-migration-target-host`: the exclusion of the L40S was a deduction. host-5 now has an H800 NVL, which the page excludes by name. https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/live-migration.html
- `dcai-2b-mig-plus-time-slicing`: time-slicing is set for each resource type, so the two instances have different profiles (option c and explanation). https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html
- `dcai-2b-ord-mig-change`: the page also says that the MIG Manager terminates the GPU pods, so the stem now requires that the pods leave before the layout is requested. https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-mig.html
- `dcai-2c-async-replication-link`: 3,000 GB in 1,800 s is 13.3 Gbps; 13.4 is the lowest sufficient value of the list (explanation). Arithmetic.
- `dcai-2c-cache-faster-array-gain`: the exhibit had 2 % of the reads on the array after epoch 1, against option a ("only the first epoch reads from the array"). It is now 0 %. Arithmetic (20 / 628 min).
- `dcai-2c-dd-outage-effect`: the stem now says that checkpoints and the weights of new replicas are on the shared storage, and the explanation names the right job. https://man7.org/linux/man-pages/man5/nfs.5.html
- `dcai-2c-or-recover-after-ransomware`: "isolate first" was not in the stem; the procedure now gives this rule. https://csrc.nist.gov/pubs/sp/800/209/final (only the title was checked again in this pass)
- `dcai-2c-rto-restore-too-slow`: "the RPO is met" ignored the transfer time, against `dcai-2d-ds-rpo-interval-plus-transfer`. The stem now gives 10 minutes, so the worst case is 40 minutes. Arithmetic.
- `dcai-2d-bw-vpn-backup-flows`: with a fair share, inference could get 300 Mbps, exactly its need, so option b could be defended. Inference now needs 400 Mbps. Arithmetic.
- `dcai-2d-cl-residual-air-limit`: 720 / 102 = 7.06, not 7.05. The rack-scale FAQ says nothing on residual heat; replaced by https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview
- `dcai-2d-cl-no-facility-water`: the FAQ says nothing on coolant distribution units; replaced by a page that says that a CDU transfers the heat to facility water or air. https://docs.nvidia.com/dsx-exchange/bms-integration
- `dcai-2d-cl-mu-liquid-prerequisites`: same replacement; the page describes leak detection at rack level. https://docs.nvidia.com/dsx-exchange/bms-integration

## Reference titles

`dcai-2a-mu-frontend-improvements`, `dcai-2a-se-out-of-band`, `dcai-2b-cluster-size-concurrent-jobs`, `dcai-2b-cpu-cores-rag-server`, `dcai-2b-dd-ucs-server-fit`, `dcai-2b-full-tuning-servers`, `dcai-2b-memory-per-gpu-copies`, `dcai-2b-mig-instance-limit`, `dcai-2b-mu-pretraining-server`, `dcai-2b-mu-resume-after-node-loss`, `dcai-2b-same-gpu-model-instance`, `dcai-2b-split-model-needs-nvlink`, `dcai-2b-tuning-method-two-gpus`, `dcai-2c-cap-raw-from-need`, `dcai-2c-ec-node-for-rebuild`, `dcai-2c-ec-six-nodes-choice`, `dcai-2c-ec-vs-copies-small-objects`, `dcai-2c-mu-ec-8-2-facts`, `dcai-2d-bw-nightly-window`, `dcai-2d-bw-vpn-backup-flows`, `dcai-2d-cl-dd-methods`, `dcai-2d-cl-inlet-not-return`, `dcai-2d-cl-warmest-not-best`, `dcai-2d-ds-compute-near-data`, `dcai-2d-ds-dd-copy-methods`, `dcai-2d-ds-index-model-mismatch`, `dcai-2d-ds-mu-residency-copies`, `dcai-2d-ds-rpo-interval-plus-transfer`, `dcai-2d-en-idle-gpus`, `dcai-2d-pue-consolidation`, `dcai-2d-re-annual-matching`, `dcai-2d-re-solar-share`, `dcai-2d-sec-ai-defense-direction`, `dcai-2d-sec-dd-connection-options`, `dcai-2d-sec-hosted-connection-tls`, `dcai-2d-sec-ipsec-over-macsec`, `dcai-2d-sec-pilot-vpn`, `dcai-2d-sec-private-not-encrypted`, `dcai-2d-sec-rag-passages-leave`, `dcai-2d-sec-temporary-credentials`, `dcai-2d-wm-migration-interruption`, `dcai-2d-wm-mu-design-sheet`, `dcai-2d-wm-ord-move-training-job`

The full page title now replaces the short one. The titles of docs.nvidia.com, docs.aws.amazon.com and www.energystar.gov come from the HTML title; those of www.cisco.com are the ones that WebFetch reported (the final " - Cisco" of the training design guide follows the other references of the bank).

## The points of the assignment

1. System memory: only `dcai-2b-host-memory-shared-pcie-node` uses the "three times" rule, for an X580p. `dcai-2b-host-memory-gpu-swap` (C845A M8) shows the table of the guide, and its eight values are confirmed.
2. S3 replication: no question of this domain gives 99.99 % or 99.9 %. The AWS page contains both values.
3. PFC and MACsec: the 10.6(x) guide says "Link-level flow control (LLFC) and priority flow control (PFC) are not supported with MACsec". `dcai-2a-se-macsec-pfc-conflict` is right, and `dcai-2a-se-macsec-between-buildings` excludes PFC in its stem.
4. The figures that decide were recomputed in the 205 questions. Corrected above: 13.3 Gbps, 7.06, the share of the VPN, the reads of the cached epochs, and the worst-case age of the backup.
5. No explanation says how a fact was tested by us.
6. `shuffle` is at the level of the question everywhere.

Doubts of the Q-dcai-2* reports settled without a change: NVSwitch and full-size time-sliced vGPUs in the same virtual machine, `MIG-INVALID` label, GPU instances and MIG profiles, SuperPOD storage levels, VAST sizing data, erasure coding latency, one GPU model per C845A M8, H200 NVL bridges, 4+2 power supplies and altitude of the C885A M8, outbound connection of AI Defense, ExpressRoute MACsec key mismatch, hosted connections without MACsec, link aggregation in the backend, multi-plane condition.

Near-duplicates: no pair with the same objective and the same decision. No opposite answers left (see `dcai-2c-rto-restore-too-slow`).

## Not confirmed / left as is

- Number of compute nodes per X580p: the data sheet says up to two, the FlashStack guide pairs one. The questions follow the data sheet, and the sizing question states the sharing.
- `dcai-2b-cpu-cores-rag-server`: the guide adds two cores per GPU for the system or the virtualization to the seven per GPU. The stem gives its own value (12 cores), so the answer doesn't depend on it.
- `dcai-2a-rd-upgrade-during-job`: the white paper describes GIR before an upgrade, not the upgrade of spines during a job. The answer follows from the stem (one port per GPU, four spines).
- Reasoning on the data of the stem, not a quote: `dcai-2a-se-firewall-in-backend`, `dcai-2b-bare-metal-tenants`, `dcai-2b-batch-inference-placement`, `dcai-2b-ord-sizing-steps`, `dcai-2c-ec-node-for-rebuild`, `dcai-2d-pw-psu-feed-loss`, `dcai-2d-pw-cap-uneven`.
- Not reopened in this pass: the pages of FlexPod, Cloud OnRamp for Multicloud, the DLB guide, GPT-in-a-Box and the Intersight Help Center (loads only with JavaScript). The last 35,000 characters of the training design guide, and of the MACsec chapter the last 25,000, were not read.

## Chapter to complete / correct

- `23-compute-cpu-gpu-memory`, table of host memory ("At least **three times**…"), step 5 of the example ("Host: three times 282 GB is 846 GB for one instance, on the socket that hosts the pair.") and key point ("Host memory: three times the GPU memory in Cisco's FlashStack AI POD guide, with every channel populated."): the rule is for X-Series compute nodes with an X580p. For the C845A M8, give the table (1 TB for two H200 NVL). FlashStack guide, address above.
- `23-compute-cpu-gpu-memory`, CPU part: add seven physical cores per PCIe GPU, plus two per GPU for the system or the virtualization. Same guide.
- `26-power-cooling-sustainability`: source for the liquid-to-air sidecar where there is no water loop: https://docs.nvidia.com/dsx-exchange/bms-integration

## Access

- No site refused access. Three guessed or old NVIDIA addresses answered 404.
- One www.cisco.com WebFetch (Cisco IT sustainability paper) shared its message with a local shell command, against the rule of one call alone. Never two www.cisco.com pages in one message, and never curl on this site.
- Several docs.nvidia.com pages start with a line addressed to AI agents (an index in `/llms.txt`). It was ignored.
- WebFetch returns extracts, not the full text. No git command, no sub-agent.
