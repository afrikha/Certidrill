# FIX-dcid-course-1: course correction, DCID chapters 11 to 19 and their quizzes (2026-12-23)

Nine chapters and four quizzes changed. Largest chapter: 2,200 words (`wc -w`). Some sentences were shortened or removed to make room; none of them carried a fact that a quiz uses. No bank question changed, and `factory/profiles/dcid.md` needed no change for these chapters.

Checks: `check-cert.ts dcid` 0 problem; `check-quiz.ts dcid` 0 problem, 0 warning; `content:validate -- --cert dcid` 0 problem, 0 warning.

`G/` = `https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/`; `W/` = `https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/`.

## Changed files

- `11-ai-concepts-hardware.en.md`: 32 to 64 GPUs for the fine-tuning of a large model; Zero Trust mode named, with its effect. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html , https://networking-docs.nvidia.com/doca/archive/3-6-1/bluefield-modes-of-operation
- `12-ai-network-needs-sustainability.en.md`: the job halts even when one GPU is cut off (the paper speaks of the link between adapter and leaf, not of the loss of a leaf); failed leaf-spine link and weighted ECMP. `W/cisco-addressing-ai-ml-network-challenges.html`
- `13-rdma-rocev2-infiniband-ethernet.en.md`: hash on the destination queue pair, static pinning, 802.3x pause against PFC, DSCP and ECN across VXLAN, separate RDMA counters. The deduction about the firewall of the operating system is removed. Same paper; `W/roce-storage-implementation-over-nxos-vxlan-fabrics.html`; https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet
- `14-vpc-lacp.en.md`: hash fields, `lacp suspend-individual`, management VRF by default, `mgmt0` through a switch with two supervisors, three missed keepalives, roles not preemptive. `G/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_vpcs_9x.html` and `m_configuring_port_channels_93x.html` (same folder); vPC guide of 2021, https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf
- `15-layer2-redundancy-convergence.en.md`: "the topology doesn't change" limited to a bundle that is the only path (table and key points); half-duplex ports, edge ports, root guard, BPDU guard, storm control. Port channel chapter above; `G/layer-2-switching/cisco-nexus-9000-series-nx-os-layer-2-switching-configuration-guide-106x/m-configuring-rapid-pvst.html` and `m-configuring-stp-extensions.html`; `G/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m_configuring_traffic_storm_control.html`
- `16-endpoint-ip-mobility.en.md`: HSRP and the anycast gateway (section and key points); 3 and 5 blocks in 24 hours; filter of the remote host routes optional with BGP, required otherwise; outside VRF extended between the sites; ACI host routes for moved endpoints only; intersite L3Out. `G/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-default-gateway-coexistence-of-hsrp-and-vxlan-evpn.html` and `m_configuring_vxlan_bgp_evpn.html`; https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html ; `W/cisco-vxlan-multi-site-and-service-node-integration.html`; https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html
- `17-layer3-redundancy-convergence.en.md`: helper role refused, planned restarts only, grace LSA before and after the restart, periodic refresh, standard and enhanced ISSU, no BFD on a VLAN interface carried by a vPC, fast external fallover; NSR row: "a second supervisor for a switchover" instead of "for a supervisor failure". `G/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html` and `configuring-bgp.html`; BFD chapter, `b-cisco-nexus-9000-nx-os-interfaces-configuration-guide-93x_chapter_01111.html` in the interfaces folder; `W/nx-os_high_availability.html`; https://www.rfc-editor.org/rfc/rfc3623.txt
- `18-service-insertion.en.md`: inline sets, tap mode, hardware bypass; BPDUs pass by default; ACI PBR inside one bridge domain, tracking for active/standby, action with and without a threshold (table, exam trap, key points), backup policy; ePBR actions, probe, symmetry with bypass. https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html ; `G/epbr/cisco-nexus-9000-series-nx-os-epbr-configuration-guide/m-configuring-epbr-l2.html` and `m-configuring-epbr-l3.html`; https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/interfaces-settings-ifcs-ips.html and `get-started-tfw.html` (same folder)
- `19-qos-lossless-ethernet.en.md`: AFD against WRED; port that stays up and automatic restore of the watchdog. `W/cisco-data-center-networking-blueprint-for-ai-ml-applications.html`; `G/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html`
- `quizzes/12-*.yaml`, question 4: the stem says that the job saves checkpoints (the restart was general practice).
- `quizzes/14-*.yaml`, question 7: the stem says that a firewall takes over when the link of its partner goes down.
- `quizzes/16-*.yaml`, question 10: **part 4 of the plan was wrong only without BGP**, because the filter is optional with BGP. The stem now says OSPF toward the WAN, and the explanation gives the rule. Service-node paper above.
- `quizzes/18-*.yaml`, question 9: the stem says that the clients accept replies only from the virtual address.

## Notes of the pipeline

- **Auto-recovery**: confirmed, "not enabled by default on Cisco Nexus 9000 Switches"; 240 to 3600 seconds, default 240. Chapter 14 was right.
- **Delay restore**: the 240 seconds belong to auto-recovery. In the 10.6(x) vPC chapter, both parts read, I found no default for `delay restore`. The 30 seconds come only from the 2021 guide. Chapters 14 and 15 give no figure. For DCIT `dcit-1b-vpc-delay-restore-routing` (not opened): put the value in the exhibit.
- **HSRP beside the anycast gateway**: settled. The Multi-Site paper excludes it as of NX-OS 7.0(3)I7(1); the 10.6(x) guide describes it for a migration, on border leaves. Chapter 16 gives both and keeps the rule of the paper for border gateways. Chapter 110 is left to its agent.
- **ACI PBR, all nodes down**: the paper separates two cases. With a threshold, the down action applies, permit by default. Without one, the traffic is dropped. Its part on Layer 1 and Layer 2 devices gives deny with tracking, and no permit, for APIC 4.1.
- **OSPF restart after a supervisor failure, BFD during a switchover**: still not settled; chapter 17 asserts nothing on them.
- **Containment** (chapter 12): kept. The paper gives it both as in use and as being evaluated.
- Operational sustainability, SmartNIC against DPU: unchanged, no definition given.

## Not confirmed / left as is

- Intersite L3Out: the text of the paper gives ACI 4.2(1), its table 4.2(4). The chapter says "4.2 or later".
- "The port stays up" (watchdog, chapter 19): the page describes the drop and the shut state for the queue; it has no sentence on the state of the interface.
- That a direct eBGP session closes at once when the interface goes down is the usual meaning of fast external fallover. The BGP page gives only the command and its default.
- vPC guide of 2021 (written for Nexus 7000): read from the text that A-dcid extracted, not fetched again. Hash fields, three missed keepalives and roles without preemption come from it.
- Quiz answers that follow from general bridge behavior (15, question 6: flooding after the flush) or from a pause per priority (19, question 5) are kept.
- WebFetch gives extracts, not the full text; long pages were read in the parts that concern these points.

## Priority for the human review

- Chapter 16, section `gateway`: two Cisco sources that differ on HSRP and the anycast gateway.
- Chapter 18, row "Action when the devices are down": with and without a threshold.
- `dcid-qz-16-10`: new condition in the stem (OSPF toward the WAN).

## Access

- **One slip**: the Rapid PVST+ and STP extensions pages of www.cisco.com were fetched in the same message. Every other www.cisco.com page was fetched alone. No `curl` on that site.
- No refusal. I saw no instruction addressed to an AI in the text returned. No git command, no sub-agent. Private files only in the scratch folder.
