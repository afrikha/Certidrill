# QZ-dcai-23-compute-cpu-gpu-memory — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/23-compute-cpu-gpu-memory.yaml`, all on 2.2.1: 7 single, 1 multi, 1 dragdrop, 1 ordering. The correct option is the longest in 1 of the 7 singles (by one character). `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco: GPT-in-a-Box 2.0 design (memory formulas, second part of the page), FlashStack AI POD design guide (both parts: memory table of the C845A M8, seven cores per GPU, NVLink per GPU model), AI POD training design guide.
- NVIDIA: HGX reference architecture "Components", GPUDirect Storage Design Guide (benefits), Dynamo "Disaggregated Serving". `nvidia-smi` page read, not cited.
- WebFetch answers with short extracts. No site refused access. Never two www.cisco.com pages in one message, but the two fetches of the GPT-in-a-Box page shared their message with other calls (shell; NVIDIA page and search), against the rule "no other call".

## Doubts

1. All exhibits are invented, except the memory minimums and the core rule of question 10 (FlashStack guide). Figures recomputed by script: 85.9 / 42.9 / 64.4 / 171.8 GB of KV cache (06), 220 and 88 GB (07), 1,229 / 1,024 / 922 / 819 / 614 GB/s (08), 21 GB and 0.84 / 0.42 / 0.21 / 0.10 s (09), 242 GB (10).
2. Questions 02 and 08: NVIDIA asks for memory on all the channels, evenly, and gives a minimum bandwidth. That the bandwidth follows the number of populated channels and their speed is general computing knowledge; question 08 gives the formula in its stem.
3. Questions 07 and 10: the possible splits (1, 2, 4 or 8 GPUs) are stated in the stem, because the pages read do not give a general rule.
4. Question 09: the Dynamo page says that efficient KV transfer is the key to disaggregation. The sequence of the stem (complete transfer before the first token) is a simplification, stated in the stem.
5. Question 10: the 16-core processors that 32 cores imply were not checked against the ordering options of the C845A M8. Two-way bridges are supported on this server in the FlashStack guide.
6. Question 04: the pairs of GPUs that share an adapter are given in the stem; the numbering is not that of a Cisco server.

## Chapter to complete / correct

- `23-compute-cpu-gpu-memory`, section `host-memory`, table row "At least **three times** the combined memory of the server's GPUs | Eight 96 GB GPUs: 768 GB, so at least 2,304 GB": wrong scope, as Q-dcai-2b already reports. The guide gives this rule for the GPUs assigned to an X-Series compute node with the X580p. For the C845A M8 it gives 384 GB / 768 GB / 1 TB / 2 TB (RTX PRO 6000) and 1 / 2 / 3 / 4 TB (H200 NVL) for 2 / 4 / 6 / 8 GPUs. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html
- Section `sizing-example`, "Host: three times 282 GB is 846 GB for one instance, on the socket that hosts the pair.": the example uses a C845A M8, so 1 TB for two H200 NVL and 2 TB for four. Same correction in the key point "Host memory: three times the GPU memory in Cisco's FlashStack AI POD guide, with every channel populated.". Same source.
- Section `cpu-resources`: add the minimum of seven physical cores per GPU for PCIe GPUs, next to the 12 of the HGX servers. Same source.
- Section `cpu-resources`, "GPUDirect Storage, which avoids the copy through a CPU buffer": source to cite: https://docs.nvidia.com/gpudirect-storage/design-guide/gpudirect-storage-benefits.html

No mock-exam question found wrong. No git command, no sub-agent.
