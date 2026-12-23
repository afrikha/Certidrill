# QZ-dcid-35-storage-deployment-options: quiz report (2026-12-23)

`content/dcid/quizzes/35-storage-deployment-options.yaml`: 10 questions, all 3.4.1. Types: single 8, multi 1, dragdrop 1. The right answer is the longest option in 1 of 8 `single` questions. Check: 0 problem, 0 warning.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch, each page alone in its message (extracts, not the full text): NVMe over Fabrics paper (c11-743772); UCS and MDS paper; RoCE storage over VXLAN; FlexPod M7 design guide (read, not cited); MDS 9.x interface buffers and Nexus 9000 10.6(x) queuing (read for chapters 34 and 32).
- SAN design paper (2017, PDF): WebFetch returned it unreadable. The text was extracted from the copy that WebFetch stored outside the repository.
- NVM Express, questions and answers on NVMe/TCP.

## Doubts

- All loads, distances, CPU costs and free capacities are invented and given in the stem or exhibit. Calculations use nominal speeds.
- `35-04`: the RoCE paper asks for PFC on all the interfaces, and the NVMe paper says that RDMA storage doesn't tolerate loss. That one replaced switch causes problems only under load is the consequence, not a sentence of a page.
- `35-07`: direct attachment that serves one domain rests on chapter 22 and on the topology. It isn't in the two pages cited.
- `35-08`: "60 km" is invented. The paper recommends several sites only in the same buildings or campus, with hosts and targets close to each other. The exhibit says that the no-drop class exists everywhere, so only this advice eliminates RoCEv2.
- `35-10`: the UCS Manager 4.2 guide for RoCEv2 on Linux doesn't support Layer 3 routing (report Q-dcid-3c). The exhibit places the array in the subnets of the hosts, so this limit plays no part.
- Avoided: latency figures of the NVMe transports, and any speed comparison between products.

## Overlap

Neighbours in the mock exam: `35-10` and `dcid-3c-opt-host-cpu-budget` (here, the UCS uplinks to the SAN also decide); `35-09` with `dcid-3c-opt-ethernet-uplinks-to-add` and `dcid-3c-opt-san-port-count` (total number of new ports here); `35-07` and `dcid-3c-opt-dd-need-to-protocol` (reasons for rejection here); `35-08` and `dcid-3c-opt-array-place-rocev2` (distance).

## Chapter to complete / correct

- `35-storage-deployment-options`, section `coexistence`, table row "MDS switches | 32G-capable hardware, NX-OS 8.1(1) or later": confirmed. In the row "UCS", add UCS release 4.0(2) as the minimum. Source: https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9700-series-multilayer-directors/cisco-ucs-mds.html
- `35`, section `high-performance`, table row "How loss is avoided or repaired", cell "PFC, with ECN; loss is costly": the RoCE paper names PFC and ECN together and requires PFC on all the interfaces of the fabric. The NVMe paper only names PFC. Cite the RoCE paper for this cell. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html
- `35`, section `cost`, table row "New switch ports | 80 + 14 = 94 | 8": the text after the table says that full uplinks change the comparison. A short example with numbers would help: each new uplink uses a leaf port and a spine port (tested by `35-09`).
- The other proposals of Q-dcid-3c for this chapter remain valid.

No wrong sentence found in the chapter.

## Access

No refusal, no instruction addressed to an AI, no git command, no sub-agent.
