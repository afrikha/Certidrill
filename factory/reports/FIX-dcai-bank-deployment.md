# FIX-dcai-bank-deployment — correction pass, DCAI question bank, domain `deployment`

Date: 2026-12-22. Scope: `content/dcai/questions/deployment/**` (205 files, `dcai-3a` to `dcai-3d`). Every file was read. 53 files were changed: 13 in their content, 40 only in a reference title. None was created or deleted. Ids, objectives, types, difficulty and `status: draft` are unchanged. Answer keys are unchanged, except in the rewritten question (compared by script with a copy made before the edits).

Checks:
- `npm run -s content:validate -- --cert dcai`: 0 problem(s), 0 warning(s).
- The correct answer is strictly the longest option in 33 of 150 `single` questions (59 with ties).
- `shuffle` is never inside `body`. A keyword search found no explanation that describes a test made by the authors.
- Drift detection: `3d-is-bios-drift-imm` is the only question on it, and it agrees with the documented exclusions (BIOS, Boot Order, Storage, Virtual Media, Syslog in Intersight Managed Mode). https://intersight.com/help/saas/configure/servers
- QoS policy on the NVE interface: not supported on N9364E-SG2-Q and -O. Only `3d-nd-where-classification` depended on it without naming a platform. The other VXLAN QoS questions name 9300-FX3. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_qos_93x.html
- Figures recomputed by hand (ETS shares, incast time, headroom, watchdog timers, ToS and bitmaps, Jain index, WCMP, VXLAN MTU, chassis power, RAID capacity, queues and interrupts, NTP timeline, port and profile counts): none had to be corrected.

## Changed files: content

- `3a-pfc-trace-origin`: rewritten. It made the same decision as `4c-pfc-follow-pauses`, which is kept. It now asks what share of the time the received pause frames stop a queue, from the pause timer in quanta (65,535 x 512 bits / 400 Gbps = 83.9 µs every 200 µs, so 42%). No other question or quiz of the certification mentions quanta. All the rules are in the exhibit. https://1.ieee802.org/dcb/802-1qbb/, https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- `3b-lb-policy-mixed-mode`: the explanation said that the maximum size of an ECMP group falls from 512 to 256. It is the number of supported groups. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html
- `3b-lb-pending-mode-silicon-one`: `show system config reload-pending` removed from the explanation. For DLB, the guide says that it shows a pending interface list, not a pending mode. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html
- `3a-pfc-dscp-other-protocols`: `match-all` replaced with `match-any` in the exhibit. The guide doesn't support `match-all` in `type qos`. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-classification.html
- `3a-pfc-headroom-size`: the rule for cables longer than 100 m is listed for Nexus 9300-GX platforms, which the explanation now names. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- `3a-roce-mtu-packets`: the MTU rule is documented for SMB Direct on Windows. Stem and explanation now say so. Reference title completed. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/RoCEv2-Configuration/4-1/b-RoCE-Configuration-Guide-4-1/b_RoCE_Config_Guide_Test_chapter_010.html
- `3a-roce-host-trust-pcp`: the priority of untagged packets in trust state `pcp` and the mapping of DSCP 24 were deductions. The stem now gives both. https://networking-docs.nvidia.com/doca/archive/3-6-0/ethernet-qos
- `3b-pwr-first-discovery-n1`: the technical note confirms N+1 at first discovery, but gives no explicit reason. The reason is no longer attributed to it. https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/unified-computing-system/223066-configure-power-policy-on-ucs-x9508.html
- `3c-qos-class-mtu`: the stem now gives the rule (a class drops the frames larger than its MTU). Reference titles completed. https://intersight.com/help/saas/resources/domain_policies
- `3c-qos-trust-host-cos`: the stem now states the requirement (use the CoS values set by the host). Reference titles completed. https://intersight.com/help/saas/resources/server_policies
- `3d-nd-where-classification`: Nexus Dashboard 4.3.1 and Nexus 9300-GX2 switches added to the stem, which states that these switches support QoS policies on the NVE interface. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html, https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_qos_93x.html
- `3d-nd-role-change-refused`: release 4.1.1 added to the stem. Rule confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-411/working-with-inventory-lan-ipfm.html
- `3d-nd-tenants-overlay`: explanation of option a. The settings page of AI Routed also mentions a VXLAN overlay option, so the text no longer says that this type builds none. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-routed.html

## Changed files: reference title only

The short title was replaced with the full page title.

- `3a-mu-roce-host-comparison`: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/RoCEv2-Configuration/4-1/b-RoCE-Configuration-Guide-4-1/b_RoCE_Config_Guide_Test_chapter_010.html
- `3c-lan-backend-nic-not-vic`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-dd-subpolicies`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-esxi-rss-queues`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-mu-roce-vnic-limits`: https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-guidelines--limitations--and-requirements.html, https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-configuring-rdma-over-converged-ethernet--roce--v2-.html
- `3c-lan-ord-rdma-vnic`: https://intersight.com/help/saas/resources/server_policies, https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-configuring-rdma-over-converged-ethernet--roce--v2-.html
- `3c-lan-pci-order`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-single-core-rx`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-sriov-roce-conflict`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-standalone-vlans`: https://intersight.com/help/saas/resources/server_policies
- `3c-lan-template-override`: https://intersight.com/help/saas/resources/Cisco_Intersight_Managed_Mode_Configuration, https://intersight.com/help/saas/resources/server_policies
- `3c-ntp-c8xx-three-servers`: https://intersight.com/help/saas/resources/intersight_standalone_mode_policies, https://intersight.com/help/saas/resources/domain_policies
- `3c-ntp-domain-not-server`: https://intersight.com/help/saas/configure/fabric_interconnects, https://intersight.com/help/saas/resources/intersight_standalone_mode_policies
- `3c-ntp-fi-metrics-missing`: https://intersight.com/help/saas/monitoring/monitoring_data_collection, https://intersight.com/help/saas/resources/domain_policies
- `3c-ntp-max-servers-domain`: https://intersight.com/help/saas/resources/domain_policies, https://intersight.com/help/saas/configure/fabric_interconnects
- `3c-ntp-mu-diverse-sources`: https://intersight.com/help/saas/resources/domain_policies
- `3c-ntp-mu-standalone-hostname`: https://intersight.com/help/saas/resources/intersight_standalone_mode_policies
- `3c-ntp-os-clock-slurm`: https://intersight.com/help/saas/configure/fabric_interconnects
- `3c-ntp-time-zone-offset`: https://intersight.com/help/saas/resources/domain_policies
- `3c-ntp-timeline-offset`: https://intersight.com/help/saas/resources/domain_policies, https://intersight.com/help/saas/monitoring/monitoring_data_collection
- `3c-ntp-vs-ptp-host`: https://intersight.com/help/saas/resources/server_policies, https://intersight.com/help/saas/resources/domain_policies
- `3c-qos-cos3-conflict`: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01000.html, https://intersight.com/help/saas/resources/domain_policies
- `3c-qos-dd-where`: https://intersight.com/help/saas/resources/domain_policies, https://intersight.com/help/saas/resources/server_policies
- `3c-qos-mu-fixed-classes`: https://intersight.com/help/saas/resources/domain_policies
- `3c-qos-mu-uplink-chain`: https://intersight.com/help/saas/resources/domain_policies, https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01000.html
- `3c-qos-priority-not-cos`: https://intersight.com/help/saas/resources/server_policies, https://intersight.com/help/saas/resources/domain_policies
- `3c-qos-rate-limit`: https://intersight.com/help/saas/resources/server_policies
- `3c-qos-silver-weight`: https://intersight.com/help/saas/resources/domain_policies
- `3c-qos-watchdog-product`: https://intersight.com/help/saas/resources/domain_policies
- `3c-sto-dd-need-to-setting`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-delete-virtual-drive`: https://intersight.com/help/saas/resources/server_policies, https://intersight.com/help/saas/operate/servers
- `3c-sto-expand-to-available`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-hybrid-slots`: https://intersight.com/help/saas/resources/server_policies, https://intersight.com/help/saas/operate/servers
- `3c-sto-mu-m2-boot`: https://intersight.com/help/saas/resources/server_policies, https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x210c-m8/install/b-x210c-m8-install/m-servicing-the-compute-node.html
- `3c-sto-mu-trimode-m1`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-raid-two-failures`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-scrub-on-unassign`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-single-drive-future`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-unused-disks-jbod`: https://intersight.com/help/saas/resources/server_policies
- `3c-sto-write-policy`: https://intersight.com/help/saas/resources/server_policies

## Doubts settled without a change

- `3a-ets-cap-with-shape`: the guide says to set the minimum shaper value to 0 when only a limit is wanted. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html
- `3b-qos-port-channel-policy-wins`: the policy of the port channel applies even when members have their own policy. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-mqc.html
- `3d-apic-node-policy-disabled`: factory thresholds are used only when both the global and the node policies are disabled. https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/kb/Cisco-APIC-and-QoS.html
- `3d-nd-adaptive-routing`: adaptive routing is configured on leaf switches only. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html
- `3d-nd-pfc-without-class`, `3d-nd-aging-without-effect`: Enable QoS Configuration is what enables the classification on a host port, and the aging timer isn't effective in per-packet mode. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-routed.html
- `3c-qos-cos3-conflict`: other traffic with the CoS of FCoE is re-marked to 0. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01000.html
- `3c-lan-backend-nic-not-vic`, `3d-is-gpu-change-reboots`, `3d-is-policy-on-rack-node`: confirmed. https://intersight.com/help/saas/resources/server_policies

## Not confirmed / left as is

- What a UCS class does with a frame larger than its MTU, and the priority of untagged packets in trust state `pcp`: not stated in the pages read. The stems give both rules.
- `3a-pfc-trace-origin`: the timer values were not looked up on a page. The exhibit gives them.
- Support for a QoS policy on the NVE interface of 9300-GX2: the chapter lists the platform for VXLAN QoS and doesn't exclude it, but has no sentence on the NVE policy for it. The stem gives the fact.
- Enable Trust Host CoS: the Intersight page describes it only briefly. The stem gives the requirement, and the other options don't meet it.
- `3d-nd-dscp-outside-policy`, `3d-nd-cli-change-to-keep`: the consequence follows from the documented behavior, but isn't written as such in the pages read.
- Titles of the Data Collection and Servers (operate) pages: the suffix of the other Help Center pages was applied without reading these two titles.
- Near-duplicates: compared by reading, not by script. No pair with opposite answers was seen. `3d-nd-tenants-overlay` and target t2 of `3d-nd-dd-fabric-type` make the same choice in two types of question; both kept.
- Process: the rule "one www.cisco.com WebFetch per message, nothing else in it" was broken twice: two fetches sent together (marking, RIB and FIB chapters), and one fetch sent with a shell command (VXLAN QoS chapter).

## Chapter to complete / correct

- Chapter 34 (`34-load-distribution.en.md`): "`show system config reload-pending` confirms it." The guide says that for DLB this command displays the pending interface list, and its example shows only that. For a mode, compare the configured and applied modes in `show hardware profile dlb`. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html
- Chapter 38 (`38-nexus-dashboard-ai-fabrics.en.md`): "the classification policy on the NVE interface, in a VXLAN fabric;". Add that NX-OS doesn't support a QoS policy on the NVE interface of N9364E-SG2. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_qos_93x.html
- Chapter 31 (`31-congestion-control.en.md`): "For cables **longer than 100 meters**, the pause buffer thresholds must be configured". The guide lists this rule for Nexus 9300-GX platforms. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
