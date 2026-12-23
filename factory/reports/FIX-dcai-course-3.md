# FIX-dcai-course-3

## Chapters 31 to 39 and 310 and their quizzes

No id, objective, type, difficulty, answer, reference or status changed. The bank and `factory/profiles/dcai.md` are unchanged.

### Chapters (`content/dcai/course/chapters/`)

- `31-congestion-control`: 100-meter rule (platform named), interface policy before system policy, restart of the restore timer, removal of the interface multiplier, `override-interface mode off`, PFC priority and qos-group on 9808 and 9804 (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html). Default WRED thresholds, AFD profiles, shaper with a bandwidth setting (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html, from the reports, not opened again). A CE mark is kept (https://www.rfc-editor.org/rfc/rfc3168, from the reports).
- `32-rocev2`: **errors corrected**. `default_roce_tos` replaces `cma_roce_tos` (https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet); default of `NCCL_IB_TC` and use of `NCCL_IB_FIFO_TC` (https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html); the MTU rule is the one for SMB Direct on Windows, with the case of 4096 (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/RoCEv2-Configuration/4-1/b-RoCE-Configuration-Guide-4-1/b_RoCE_Config_Guide_Test_chapter_010.html). Counter `rp_cnp_ignored` added, because quiz 32-06 uses it (https://networking-docs.nvidia.com/doca/archive/3-6-0/doca-telemetry-service-guide, reference of the question).
- `33-qos-end-to-end`: **error corrected**, a QoS policy on the NVE interface isn't supported on N9364E-SG2, 9808 and 9804; input direction only; pipe mode (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_qos_93x.html). First matching class, `permit` and `deny` ignored, port-channel policy, `set dscp` for hosts that can't mark (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-mqc.html and the classification and marking chapters, from the reports, not opened again).
- `34-load-distribution`: **error corrected**, `show system config reload-pending` shows only the interface list for DLB; mixed mode and its scale, CloudScale `set dlb mode global` (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html). Deduction on one class for `set qos-group` and `set dlb mode` removed. "Cisco's test" is now a published result. Jain's index (calculation, bank question).
- `35-ucs-domain-profile-qos-ntp`: **error corrected**, meaning of the watchdog product in Intersight; three NTP servers on standalone C8XX (https://intersight.com/help/saas/resources/domain_policies); template overrides an attached profile (https://intersight.com/help/saas/configure/fabric_interconnects); four independent sources (https://www.rfc-editor.org/rfc/rfc8633); PTP (https://intersight.com/help/saas/resources/server_policies).
- `36-power-storage-policies`: Grid 2+2 with extended capacity (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x9508/install/b-ucs-x9508-install/m-ucsx-9508-chassis-overview.html); replacement of M.2 drives (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x210c-m8/install/b-x210c-m8-install/m-servicing-the-compute-node.html); *Insufficient Power* and 10 % buffer (Intersight Help Center, power groups page, from the capture of QZ-dcai-36); Scrub policy, access policy on Tri-Mode M1 (https://intersight.com/help/saas/resources/server_policies).
- `37-lan-connectivity-vnic`: **errors corrected**, separate values for Linux and ESXi, order of the Linux procedure (https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-configuring-rdma-over-converged-ethernet--roce--v2-.html); MTU rule for Windows only, VIC 15000 for ESXi (https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-guidelines--limitations--and-requirements.html); drift exclusions in both modes (https://intersight.com/help/saas/configure/servers).
- `38-nexus-dashboard-ai-fabrics`: **errors corrected**, AI Settings appear in Advanced mode only, content of the Default mode, one team is a recommendation and not a limit (https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html); NVE policy not supported on some platforms (VXLAN chapter, as in 33); limits with SONiC (https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-routed.html); Bootstrap, *Preserve Config*, role changes (https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-411/working-with-inventory-lan-ipfm.html).
- `39-apic-ai-fabrics`: condition of Forward Non-ECN Traffic; Custom QoS policy needed on each EPG that sends (https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/kb/Cisco-APIC-and-QoS.html).
- `310-hyperfabric-intersight`: **errors corrected**. Supermicro servers in the full-stack option, same wording as chapter 16 (https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html); claim code, no claim by BMC, binding effective after review and push (https://www.cisco.com/c/en/us/td/docs/dcn/hyperfabric/software/cisco-nexus-hyperfabric-getting-started.html); policies without drift detection in Intersight Managed Mode, exam trap limited to standalone servers (https://intersight.com/help/saas/configure/servers); OS installation on the C885A M8 (https://intersight.com/help/saas/operate/servers); "Intersight refuses both at the same time" removed, wizard rules added (https://intersight.com/help/saas/resources/installing_an_operating_system); Advantage features (https://intersight.com/help/saas/getting_started/licensing_requirements/lic_infra). The sentence "The documentation read for this course shows no…" is removed.

### Quizzes (`content/dcai/quizzes/`)

The deciding rule is now in the stem or the exhibit. Sources are the references of each question.

- `32`: 04 (commands change the running state only), 05 (reordering treated as loss, meaning of `out_of_sequence`), 08 (the exact command output isn't in the documentation: the exhibit is now a table).
- `35`: 03 (an unsynchronized clock drifts steadily), 06 (exhibit with the four rules), 10 (vNIC MTU not above the class MTU).
- `38`: 09 (ECN marking starts at the WRED minimum threshold).
- `39`: 07 (a Custom QoS policy acts on what its EPG sends), 10 (a node policy replaces the global one).
- `31`, `33`, `34`, `36`, `37`, `310`: unchanged. The stem or exhibit already gives the deciding facts, or the chapter now teaches them.

### Bank questions

No bank question is contradicted by these corrections. Read again for this: 3a, 3b, 3c and 3d questions on NVE, watchdog, DLB modes, NTP, fabric types, binding and drift.

### Not confirmed / left as is

- The 100-meter rule: the guide lists it under the guidelines of the Nexus 9300-GX and repeats it in a note of the configuration procedure. The chapter says both.
- The VXLAN chapter names the platforms, not the word "CloudScale". It also excludes 9504 and 9508 with -R and -RX line cards (not added).
- The documentation of Nexus Dashboard says nothing on the number of tenants of an AI Routed fabric. The settings page mentions an "Enable EVPN VXLAN Overlay" option, not explained in the chapter.
- "The model must match" for a Hyperfabric binding isn't on the Getting Started or Configure Fabrics pages. The source is the On-site page, reference of `dcai-3d-hf-bind-model-mismatch`, which wasn't opened again. According to that question, a binding from the On-site page needs no push; the chapter says "in the portal".
- C885A M8: the Help Center lists a page on its firmware upgrade. Not read, so the chapter doesn't mention it.
- Linux: the VIC guide gives no number of queues. `cma_roce_tos` appears only in NVIDIA support articles (search result).
- Buffer tuning limits on GX2, H1 and H2R (chapter 39, unchanged): in the part of the QoS document after character 100,000, not read this time.
- The inventory article 4.1.1 was read up to character 100,000. Most pages were read as extracts.

### Process

- Deviation: the fetch of the X210c M8 page was sent in a message that also held a local shell command. The other www.cisco.com fetches were alone in their message; never curl on www.cisco.com. No site refused access.
- The Intersight pages were read from the text captures of earlier tasks.
- No instruction for an AI was seen in the extracts. The report on chapters 11 to 16 notes such a line on docs.nvidia.com pages; nothing was followed.
- Checks: `content:validate`, `check-cert` and `check-quiz` for dcai, 0 problem, 0 warning. No git command, no sub-agent.
