# QZ-dcai-22-network-redundancy-scalability-security — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/22-network-redundancy-scalability-security.yaml`, all on 2.1.2: 7 single, 1 multi (choose three), 1 dragdrop, 1 ordering. The correct option is the longest in 1 of the 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco: white paper on AI/ML network challenges, networking blueprint for AI/ML, AI POD training design guide (characters 0–200,000 of 235,000), FlashStack AI POD design guide (both parts), GPUaaS VXLAN EVPN white paper, NX-OS Unicast Routing guide 10.5(x), "Configure Layer 3 virtualization".
- The guessed 10.6(x) address of the Layer 3 virtualization chapter answered 404. The 10.5(x) page, found by a search, is cited in question 10 only for "its own address space and routing tables" (its example gives the same address to two VRFs).
- WebFetch answers with short extracts. No site refused access.

## Doubts

1. All exhibits are invented. Recomputed by script or by hand: ECMP and WCMP shares (05: 500 / 500, then 667 / 333 Gbps), spine ports and two-tier limit (07), 150 / 200 / 350 / 400 / 500 Gbps (08), 300 Gbps after the loss of one plane of four (09), 93.75 % and 87.5 % (10).
2. Question 09: the white paper says that multi-plane networks give high availability "when designed correctly and supported by the GPU nodes". How a server spreads its traffic over the planes is not detailed there, so the stem states it for both kinds of servers.
3. Question 06: route leaking to a shared storage VRF, the limits of VRFs with NVLink, and the out-of-band network that connects the CIMC ports are in the training design guide; "subnet-scoped access" is in the FlashStack guide. That an export open to any client lets a customer mount the data of another one is the direct consequence of the exhibit.
4. Question 07: "bonding is not useful" follows the white paper (link aggregation "ineffective" for GPU-to-GPU traffic).
5. Not asked: availability of Hypershield segmentation, Live Protect procedure, MACsec with PFC (mock exam), overlapping prefixes with leaked routes.

## Chapter to complete / correct

- `22-network-redundancy-scalability-security`, section `scalability`, "Beyond that, the choices are a third tier (super spine), which adds hops and latency, or several planes.": add that downlink ports must be reserved on the spine switches for this tier, which lowers the maximum size of the two-tier fabric. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html
- Section `tenant-isolation`, after "a VNI isolates each tenant at Layer 2 and a VRF gives it a separate routing table.": add that each VRF has its own address space, so two tenants can use the same prefix, and that route leaking between each tenant VRF and a shared storage VRF gives access to common storage. Sources: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/105x/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_layer_3_virtualization.html and the training design guide.
- Section `security-controls`, table row "Protect switch, server and BMC management | Separate out-of-band network": say that inference and storage traffic must not use this network. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html

No mock-exam question found wrong. No git command, no sub-agent.
