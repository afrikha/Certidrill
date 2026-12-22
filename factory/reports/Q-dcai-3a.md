# Q-dcai-3a — QUESTIONS, DCAI, `deployment` (2026-12-22)

48 questions in `content/dcai/questions/deployment/`, prefix `dcai-3a-`: 29 for 3.1.1, 19 for 3.1.2. Types: 35 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 / 24 / 12. 28 questions have an exhibit. The correct option is the longest in 8 of the 35 singles. Check: 0 problem.

The DCCOR bank has about 50 questions on the same subject (prefix `dccor-4c-`). Their stems were read first, and these questions test other decisions.

## Sources and access

- Cisco, through WebFetch, one page per message: PFC and queuing chapters of the NX-OS 10.6(x) QoS guide, networking blueprint for AI/ML, validated design, RoCE storage paper, RoCEv2 guide for UCS VIC. For the first two and the validated design, I also searched the text that other agents saved earlier in the shared scratch folder.
- NVIDIA: RoCE, Ethernet QoS, ECN, DCQCN and telemetry pages (networking-docs.nvidia.com), NCCL environment variables. IEEE 802.1Qaz and 802.1Qbb pages, RFC 3168.
- WebFetch gives extracts and summaries. The telemetry guide, the NCCL page and RFC 3168 were read up to character 100,000 only.
- No refusal. All figures were recomputed by script (1 KB = 1,000 bytes, said in the exhibits).

## Doubts

1. All counters, captures and policies in the exhibits are invented and follow documented formats. Nothing was tried on a switch or an adapter.
2. `ets-unused-share`: the guide says that unused bandwidth is shared, not the exact rule. The stem says that it is shared in proportion to the weights.
3. `roce-mtu-packets`: the MTU rule (power of two below the Ethernet MTU) is written for Cisco VIC adapters, so the stem names them. The page describes Windows and VIC 1400.
4. `wred-default-threshold-sg2`: that about 10 percent of the packets are marked is deduced from the guide (threshold 0, probability 10 percent, applied whatever the buffer use).
5. `pfc-headroom-size`: 5 ns per meter is given in the exhibit. No Cisco page was read for this value.
6. `roce-host-trust-pcp`: that an untagged packet does not enter priority 3 in mode `pcp` is deduced from "prioritized by the PCP field".
7. `ecn-minimum-too-low`, `pfc-trace-origin` and `mu-faulty-host-signs` are reasoning on documented mechanisms. The exhibit or the stem gives the facts that decide.
8. The names of the RDMA settings and counters come from the archive pages of DOCA 3.3 to 3.6.

## Chapter to complete / correct

No error found. These points are tested and are missing from the chapters, or said only in part.

`31-congestion-control`
- Section `pfc-configuration`, after "Rules from the guide:": the global command `priority-flow-control override-interface mode off`; a class that matches a DSCP takes all protocols with this DSCP; no PFC on MACsec ports of the Nexus 9800; continuous XON frames of the Nexus 9800, visible in `show interface` only. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- Section `pfc-watchdog`, after "Some platforms do not support it: the 10.6(x) guide excludes the Nexus 9164E-NS4-O.": the same platform classifies the no-drop class by DSCP only, not with an access list. Same page.
- Section `ecn-wred`, after "**Choosing the thresholds.**": the default thresholds of `random-detect` depend on the platform (100 to 120 KB on the 9300-GX2, 0 on the 9364E-SG2 and 9800), with a probability of 10 percent (burst-optimized) or 90 percent (mesh-optimized). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html
- Section `ecn-wred`, after "**AFD is the alternative to WRED**": the AFD profiles mesh (aggressive), burst (default) and ultra-burst (conservative). Same page.
- Section `ecn-wred`: a later switch leaves a CE mark unchanged. https://www.rfc-editor.org/rfc/rfc3168

`32-rocev2`
- Section `verify`, counter table: add `rp_cnp_ignored` (check that ECN is enabled on the adapter). https://networking-docs.nvidia.com/doca/archive/3-6-0/doca-telemetry-service-guide
- Section `host-marking`, after "**The application can set its own value.**": `NCCL_IB_FIFO_TC` for the control messages. https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html
- Section `gid-and-version`, after "NVIDIA advises against setting `NCCL_IB_GID_INDEX` by hand": `NCCL_IB_ROCE_VERSION_NUM` (default 2) works only when no index is set. Same page.
- Section `packet-and-versions`, after "The source port is not fixed.": acknowledgments and CNPs also use destination port 4791, so a rule for return traffic must not match source port 4791. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html

## For the orchestrator

- `shuffle: false` is a field of the question, not of `body`. Six files of `dcai-1a-` and eleven of `dcai-2b-` (being written today) have it inside `body`, where the validator accepts it without an effect: the numeric options are shuffled. To list them: `grep -l "^  shuffle" -r content/dcai/questions`.

No git command, no sub-agent.
