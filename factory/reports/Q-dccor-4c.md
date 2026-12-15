# Q-dccor-4c — 55 questions on objective 4.3.1 (AI networking), English only

Date: 2026-12-15. Folder: `content/dccor/questions/automation/`, files `dccor-4c-*.yaml` (55 files, all `status: draft`, English only, no NOTE sentence). The `dccor-4a-*` files of the same folder were not touched.

- Types: single 40, multi 9 (8 "Choose two." with 5 options, 1 "Choose three." with 6 options), dragdrop 4, ordering 2 (4 items each).
- Difficulty: easy 13, medium 28, hard 14 (24 / 51 / 25 %).
- Single answers: a 8, b 11, c 12, d 9. Exhibits: 14 questions (NX-OS configuration and two command outputs).
- Topics: RDMA and RoCE v1/v2, ECMP entropy and IB queue-pair hashing, ECN codepoints, CNP, WRED with ECN (`forward-nonecn`), AFD and elephant trap, PFC (per priority, headroom, hop-by-hop, mode auto/on with DCBXP, asymmetric receive, >100 m cables, qos-group mismatch, tagged frames and 802.1p), PFC watchdog (shutdown, timing, disable-action, manual recover, workflow), network-qos MTU and disruptive changes, DCQCN, NX-OS DLB (flowlet, aging, DRE levels, ECMP member list, DLB MAC, reload, CloudScale limits, `set dlb-disable`, policy-driven DLB), DPP vs no-drop queue, rail-optimized and non-blocking design, queuing delay, Nexus Dashboard AI QoS.

Check: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-4c-` → `55 files, 0 problem(s). Types: single=40 dragdrop=4 multi=9 ordering=2`.

## Sources fetched (2026-12-15, full pages downloaded and read)

- Cisco Data Center Networking Blueprint for AI/ML Applications; its Cisco Validated Design; Cisco Nexus 9000 Series Switches for AI Clusters white paper; Cisco Data Center Networking Solutions: Addressing the Challenges of AI/ML Infrastructure.
- NX-OS 10.6(x) QoS guide: Configuring Priority Flow Control, Configuring Network QoS, Configure Queuing and Scheduling, Configure Policy-driven Dynamic Load Balancing, Monitoring QoS Statistics, Configuring Micro-Burst Monitoring.
- NX-OS 10.6(x) Unicast Routing guide: Configure Dynamic Load Balancing.
- Nexus Dashboard 4.3.1: Creating Fabrics and Fabric Groups; AI/ML routed and VXLAN fabric settings pages (read, not cited).
- RFC 3168 (rfc-editor.org); IEEE 802.1Qbb-2011 page (standards.ieee.org).

## Doubts and points for review

1. **Contradictions logged in the pipeline** (no-drop class limit 3 vs 2, WRED on a no-drop queue, RoCEv2 DSCP 24 vs 26, ND watchdog range 101 vs 100 ms): no correct answer depends on them. DSCP values appear only as given stem values.
2. **RoCEv2 UDP 4791**: now found on a Cisco page (the "Addressing the Challenges of AI/ML Infrastructure" white paper). Used in `dccor-4c-ecmp-low-entropy` (option a) and cited there. The pipeline note says no accepted source confirmed it: please confirm this page counts.
3. **`congestion-control random-detect forward-nonecn`**: the QoS guide calls it a global command but its example shows it under a queuing class prompt. `dccor-4c-wred-forward-nonecn` gives the command without a prompt and asks only about its effect.
4. **WRED thresholds on Nexus 9300**: the queuing chapter has a note that minimum and maximum thresholds are not supported on some 9300 platforms, while the CVD sets them. The WRED questions do not name a 9300 model.
5. **DCBXP**: the PFC chapter lists DCBXP support for the 9300-FX2 only, so `dccor-4c-pfc-mode-on-dcbxp` uses a 9300-FX2 in its stem.
6. **PFC watchdog timing** (`dccor-4c-pfcwd-shutdown-timing`, answer 1000 ms): computed as interval × shutdown multiplier from the FX/FX2 note of the PFC chapter. Please check the formula still holds for the platform in the stem.
7. **Exhibit of `dccor-4c-pfcwd-queue-shutdown`**: a trimmed per-queue section of `show queuing pfc-queue interface … detail`, copied from the guide layout; the stem says it is a section.
8. **DLB flowlet aging** (`dccor-4c-dlb-flowlet-aging-rtt`): the reason a too-short aging time causes reordering (a new flowlet overtakes packets in flight) is inferred from Cisco's recommendation to set it above the path delay difference, not quoted.
9. **Nexus Dashboard**: the routed AI fabric page contradicts itself on the default AI QoS speed (400G vs a list with 800G and user-defined); fabric type names vary ("AI VXLAN EVPN" vs "AI Data Center VXLAN EVPN"). No answer depends on either. The blueprint still uses older names (NDFC, Nexus Dashboard Insights); questions say "Nexus Dashboard".
10. **Cisco typos seen**: the challenges white paper writes "Approximate Fair Detection" for AFD; the AI clusters white paper table header reads 9364D-GX2B. Neither appears in a question.
11. **Overlap**: `dccor-4c-nd-host-interface-pfc` and `dccor-4c-multi-nd-ai-qos` may overlap with Nexus Dashboard questions of another batch (4.2.4); they test the AI QoS policy only.
