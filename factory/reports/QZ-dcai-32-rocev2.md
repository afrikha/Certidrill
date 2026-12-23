# QZ-dcai-32-rocev2 — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/32-rocev2.yaml`, all on 3.1.2: 7 single, 2 multi, 1 dragdrop. The correct option is the longest in 2 of the 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco, one WebFetch per message: RoCE storage paper, RoCEv2 guide for UCS VIC, PFC chapter of the NX-OS 10.6(x) QoS guide.
- NVIDIA: RoCE, ECN, Ethernet QoS and Flow Control pages (the last two read, not cited), telemetry guide and NCCL variables (first 100,000 characters each), NIC configuration operator. IEEE 802.1Qbb page. `ping(8)` manual page.
- `docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet/index.html` redirects to networking-docs.nvidia.com; the quiz cites the new address. WebFetch answers with extracts. No site refused access.

## Doubts

1. All exhibits are invented. Nothing was run on an adapter or a switch.
2. Question 1: the Cisco paper says that the queue pair and the sequence number make the flow reliable. That the data is sent again is implied by the counter `packet_seq_err` (NAK sequence errors), not by a sentence read on this subject.
3. Question 2: the IEEE page only says that PFC is similar to the 802.3x PAUSE "but operating on individual priorities". That the older pause stops the whole link follows from this comparison.
4. Question 4: the operator page calls the trust, PFC and ToS settings non-persistent. The pages on `mlnx_qos` and on `traffic_class` do not mention a reboot.
5. Question 5: the cause is reasoning on the exhibit (no drop, per-packet balancing, adapters that do not accept reordering).
6. Question 7: the page of the operator lists `trust`, `pfc` and `tos` as optional parameters, without an example for RoCE. The question gives no YAML.
7. Question 8: the exact text printed by `cma_roce_mode` was not found in the documentation. `-m 2` for RoCEv2 comes from the chapter.
8. Question 9: the MTU rule and the overhead of 82 bytes are given. The rates were computed by script (370.3, 384.6 and 392.1 Gbps).
9. Question 10: classification by 802.1p for tagged frames is written in the exhibit and matches the NX-OS guide.

## Chapter to complete / correct

- Section `mtu`, sentence "the highest power of two that is less than the Ethernet MTU": the Cisco page gives this rule, but its own example says that an Ethernet MTU of 4096 gives a RoCEv2 MTU of 4096. No question uses the value 4096. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/RoCEv2-Configuration/4-1/b-RoCE-Configuration-Guide-4-1/b_RoCE_Config_Guide_Test_chapter_010.html
- Section `host-marking`, command "cma_roce_tos -d mlx5_0 -t 96": the extract of the current NVIDIA page does not mention this tool. It shows the configfs file `default_roce_tos` under `/sys/kernel/config/rdma_cm/`. To check, then replace or complete. https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet
- Section `host-marking`, sentence "without a configured value it uses traffic class 0": since NCCL 2.32u1, the default is AUTO, which uses 0 unless the traffic class of the communicator is configured. https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html
- Section `end-to-end-requirements`, table line "VLAN tag, if used | 802.1p priority equal to the no-drop CoS": say how the host sets it, with the egress map of the VLAN interface (or `mqprio`, which takes precedence). https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet

No mock-exam question found wrong. No git command, no sub-agent.
