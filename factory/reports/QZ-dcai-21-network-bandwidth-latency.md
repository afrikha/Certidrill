# QZ-dcai-21-network-bandwidth-latency — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/21-network-bandwidth-latency.yaml`, all on 2.1.1: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct option is the longest in 0 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco: AI POD training design guide (characters 0–200,000 of 235,000), networking blueprint for AI/ML, white paper on AI/ML network challenges, GPUaaS VXLAN EVPN white paper (its 16 spine and 24 leaf switches for 96 servers match the answer of question 10).
- NVIDIA: NCCL environment variables (whole page: `NCCL_PXN_DISABLE`, "using NVLink and an intermediate GPU").
- WebFetch answers with short extracts, so the long pages were not read in full wording. No site refused access. Never two www.cisco.com pages in one message, but two of these fetches shared their message with local shell commands, against the rule "no other call".

## Doubts

1. All exhibits (cabling table, latency pairs, port plans, designs) are invented. The figures were recomputed by script: 0.6 s (03), 1.7 / 5.0 / 9.0 / 16.0 microseconds (07), 40 / 60 / 80 / 90 / 100 ms (08), 200 Gbps per server for the checkpoint (09).
2. Question 07: 1.5 microseconds per switch is the blueprint's figure for its own switches; 5 ns per meter is general knowledge. Both are given in the stem. The stem says "switch crossed", never "hop". The direct link between the spine switches of two pods is an invented topology, described in the stem.
3. Question 04: the NCCL page says that PXN uses NVLink and an intermediate GPU. A recent release also lets PXN use the C2C link of Grace systems (search extract of the release notes); the stem therefore names PCIe GPUs without NVLink.
4. Question 09: the rule "the larger of the storage minimum and the checkpoint need applies" is reasoning, as in the chapter ("a stated checkpoint window or dataset rate takes precedence"). The exhibit says that the minimum covers all the storage traffic.
5. Question 10: the number of servers per rail group (GPU ports of a leaf switch divided by the rails that it holds) is computed.

## Chapter to complete / correct

No error found in `21-network-bandwidth-latency`. Optional additions:

- Section `rail-optimized`, after "PXN depends on NVLink between the GPUs, so it suits HGX servers.": say that `NCCL_PXN_DISABLE=1` turns it off, and that it is on by default. Source: https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html
- Section `non-blocking`, after the oversubscription formula: say what it costs, for example at 3:1 each GPU gets a third of its port speed when all send to other leaf switches, so the exchange takes three times longer. This is arithmetic; the principle ("non-blocking with no oversubscription") is in https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html

No mock-exam question found wrong. No git command, no sub-agent.
