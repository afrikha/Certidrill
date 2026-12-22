# QZ-dcai-37-lan-connectivity-vnic — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/37-lan-connectivity-vnic.yaml`, all on 3.2.4: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct option is the longest in 0 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Intersight Help Center (Chromium, text of the shadow DOM): server policies (LAN Connectivity, Ethernet Adapter, QoS, Network Group, Network Control), domain policies, Servers (drift), Intersight Managed Mode configuration guide.
- Cisco Intersight VIC Configuration Guide through WebFetch, one call per message, read as extracts: RoCEv2 chapter (twice), guidelines and limitations.
- No site refused access. No page contained instructions for an AI.

## Doubts

1. Exhibits are invented from documented fields. Nothing was tested in Intersight or on a host.
2. Question 6: the Help Center says that Warning "disables fabric failover when uplink connectivity is lost" and that Link Down "enables fabric failover". The loss of all uplinks and the end-host mode are in the stem.
3. Question 7: the chain (class of the vNIC = no-drop class, drops disabled) follows the Cisco procedure. The use of CoS 5 upstream is in the exhibit.
4. Question 8: the stem gives the constraints that force the order (IOMMU before the drivers, ToS after the module, unknown NQN). The guide also generates a host NQN and installs `nvme-cli`; these steps are not in the list.
5. Question 10: "completion queues = receive + transmit" is the general rule of the Help Center ("in general").
6. Not used, as asked by the pipeline or the reports: GENEVE with RoCEv2 on one adapter, queue pair values, RDMA MTU, a template setting whose override is allowed but not used.

## Chapter to complete / correct

`37-lan-connectivity-vnic`
- Section `vnic-rdma`, sentence "Values Cisco gives for NVMe over Fabrics with RoCEv2 on Linux:" and its table ("Queue pairs / memory regions / resource groups | 1024 / 131072 / 8", "Interrupts, mode | 256, MSIx", "Receive / transmit / completion queues | 1 / 1 / 2"): **wrong operating system**. These are the values of the **ESXi** procedure. The Linux procedure gives 256 / 131072 / 2 and no number of interrupts or queues in the extracts read (three readings, two agents). Correct the title of the table or the values. https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-configuring-rdma-over-converged-ethernet--roce--v2-.html
- Section `vnic-rdma`, sentence "The RDMA MTU is the highest power of two below the Ethernet MTU, capped at **4096**: 1500 gives 1024, 9000 gives 4096.": the guide states this rule in its **Windows** guidelines only, and its table also gives 4096 for an Ethernet MTU of 4096 (so "below or equal"). https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-guidelines--limitations--and-requirements.html
- Section `vnic-rdma`, sentence "On Linux, Cisco's procedure sets the RoCE type of service to 186 after every reboot.": add the order of the host steps (IOMMU and reboot, matched drivers and reboot, `nvme-rdma`, ToS, discover, connect), because the code block shows only a part. First page above.
- Section `adapter-settings`, sentence "With SR-IOV on a vNIC, RoCE, VMQ, usNIC, VXLAN, NVGRE, GENEVE offload and QinQ must be off, or the profile deployment fails.": add that too many virtual functions, or queues per function, give a resource error at deployment. https://intersight.com/help/saas/resources/server_policies
- Section `templates-deploy`, sentence "The drift check of a standalone server ignores the CDN and PCI Order fields.": the page says the same for servers in Intersight Managed Mode, with the interrupts and completion queues in addition. https://intersight.com/help/saas/configure/servers

No mock-exam question found wrong. No git command, no sub-agent.
