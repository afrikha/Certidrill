A UCS server has no fixed Ethernet ports toward the fabric: its Cisco UCS Virtual Interface Card (VIC) presents vNICs, and policies decide how many exist, which fabric interconnect carries them, how many queues they own and whether they speak RDMA. A mistake here does not stop the server from booting. It shows up later as swapped interfaces, storage that never uses RDMA, or drops under load. This chapter covers objective 3.2.4: the LAN Connectivity Policy of Cisco Intersight, vNIC placement, adapter settings, and RoCEv2 on a VIC. System classes and the Ethernet QoS Policy are in the chapter on UCS domain profiles.

<!-- section: lan-connectivity-policy | objectives: 3.2.4 -->
## What the LAN Connectivity Policy contains

A **LAN Connectivity Policy** is one server policy that lists the vNICs of a server. It is attached to a server profile or a server profile template. Each vNIC then points to its own sub-policies:

| Sub-policy or pool | What it sets for the vNIC | Applies to |
| --- | --- | --- |
| **MAC Address Pool** (or a static MAC) | Identity | Pool: all; static: FI-attached only |
| **Ethernet Network Group** | Allowed VLANs, native VLAN, QinQ VLAN | FI-attached |
| **Ethernet Network Control** | CDP, LLDP, MAC registration, action on uplink failure, forged MACs | FI-attached |
| **Ethernet Network** | Access or trunk mode, default VLAN | Standalone |
| **Ethernet QoS** | MTU, rate limit, system class (or CoS) | All, but the class field differs |
| **Ethernet Adapter** | Queues, rings, interrupts, offloads, RSS, RoCE | All |

The target platform decides which fields matter. In the Ethernet QoS Policy, **Priority** (Platinum, Gold, and so on) is read only by FI-attached servers, and **Class of Service** (0 to 6) only by standalone servers.

Know where these vNICs sit in an AI cluster. In Cisco's AI POD training design, the backend ports of a UCS C885A M8 are eight dedicated 400G NICs such as NVIDIA BlueField-3 SuperNICs or ConnectX-7, and its frontend ports are also NVIDIA adapters. The policies of this chapter describe **Cisco VIC** interfaces: the frontend, management and storage paths of X-Series and C-Series servers with a VIC, for example control nodes, or inference nodes that take their GPUs from a PCIe node.

> **Exam trap.** "Enable RoCEv2 for GPU-to-GPU traffic" on a server whose backend NICs are ConnectX-7 is not solved by an Ethernet Adapter Policy. That policy programs VIC vNICs. The NVIDIA NICs are configured with their own tools.

<!-- section: vnic-placement | objectives: 3.2.4 -->
## vNIC placement: slot, fabric and order

Placement answers three questions: on which adapter, toward which fabric interconnect, and in which order the operating system discovers the interfaces.

| Option | Behavior |
| --- | --- |
| **Auto vNIC placement** | Done during profile deployment. FI-attached servers only |
| **Manual, Simple** | The system sets the slot and the PCI link. vNICs go to the **first VIC**; slot numbering starts with MLOM, then 1 |
| **Manual, Advanced** | You choose the **Slot ID** (MLOM or 1 to 15). The PCI link matters only on a few VIC 1300 models |

Fields to read in every exhibit:

- **Switch ID** (A or B): the fabric interconnect that carries the vNIC.
- **PCI Order**: starts at 0, unique and without gaps across **all** Ethernet and Fibre Channel interfaces of a PCI link. vHBAs count too. You cannot swap the order of two vNICs without deleting and recreating them.
- **Consistent Device Naming (CDN)**: the name offered to the operating system, taken from the vNIC or typed by hand.
- **Failover**: fabric failover, done by the fabric interconnects. The vNIC moves to the other fabric and the operating system sees no link change.
- **Pin Group Name**: ties the vNIC to an uplink port or port channel of the port policy. Without it, the uplink is chosen dynamically and can change after a flap or a reboot.

Example for an FI-attached inference node with one VIC in the MLOM slot:

| vNIC | Slot | Switch ID | PCI order | Failover | MTU | Use |
| --- | --- | --- | --- | --- | --- | --- |
| `eth0` | MLOM | A | 0 | Enabled | 1500 | Management, one interface in the OS |
| `eth1` | MLOM | A | 1 | Disabled | 9000 | Storage path A, RoCEv2 |
| `eth2` | MLOM | B | 2 | Disabled | 9000 | Storage path B, RoCEv2 |

`eth0` relies on the fabric for redundancy. `eth1` and `eth2` rely on storage multipathing in the host.

> **Exam trap.** Do not stack two redundancy methods. If the host runs multipathing or teaming over an A vNIC and a B vNIC, leave fabric failover disabled on both. Fabric failover is for the vNIC that has no partner in the operating system.

<!-- section: vlan-and-control | objectives: 3.2.4 -->
## VLANs, uplink failure and MAC security

The **Ethernet Network Group Policy** lists the allowed VLANs. The native VLAN is optional. Several groups can be attached to one vNIC, with two rules: the native VLAN is the same in all of them or set in only one, and a vNIC with QinQ accepts a single group. Changing the native VLAN flaps the port for about 20 to 40 seconds. A VLAN allowed here must also exist in the VLAN policy of the domain profile, otherwise the fabric interconnect does not carry it.

Defaults of the **Ethernet Network Control Policy**:

| Setting | Default | Alternative |
| --- | --- | --- |
| MAC Register Mode | Only Native VLAN | All Host VLANs |
| Action on Uplink Fail | **Link Down**: the vNIC goes down, and fabric failover works | **Warning**: the vNIC stays up for server-to-server traffic, and fabric failover is disabled |
| MAC Security, Forge | Allow | Deny: after the first packet, other source MACs are silently dropped |

> **Exam trap.** A vNIC with Failover enabled does not move when fabric A loses its uplinks. Check **Action on Uplink Fail**: with *Warning*, the vNIC stays up on a fabric that leads nowhere. *Link Down* is the setting that lets failover and host multipathing react.

<!-- section: adapter-settings | objectives: 3.2.4 -->
## Ethernet Adapter Policy: queues, rings and offloads

The **Ethernet Adapter Policy** sets how the host side of the vNIC works. The usual goal for storage and data-loading traffic is to spread receive processing over several CPU cores.

| Setting | Rule |
| --- | --- |
| Receive and transmit queue count | More queues spread the work over more cores |
| **Completion queue count** | Transmit queues + receive queues |
| **Interrupts** | Typically equal to the completion queues. Cisco's Linux example adds 2; the ESXi procedure adds 2 and rounds up to a power of 2 |
| Interrupt mode | **MSIx** is recommended, and required for RoCEv2 on Linux |
| Ring size | Up to 4096 descriptors on VIC 1400/14000, up to **16384** on VIC 15000 |
| **Receive Side Scaling (RSS)** | Distributes incoming flows over the receive queues; enabled by default |

Two worked cases:

- Linux, 16 receive queues and 1 transmit queue: 16 + 1 = **17** completion queues, 17 + 2 = **19** interrupts. A Cisco OpenShift AI design uses these values with a ring size of 16384.
- ESXi 8.0 U3, 16 receive and 16 transmit queues: 32 completion queues, 32 + 2 = 34, rounded up to **64** interrupts. RSS is enabled and the VMQ connection disabled, because active VMQ takes over queue distribution.

The vNIC **Connection** field is separate: disabled, **usNIC** (user-space, bypasses the kernel), **VMQ** (queues per virtual machine) or **SR-IOV** (1 to 64 virtual functions, default 64). With SR-IOV on a vNIC, RoCE, VMQ, usNIC, VXLAN, NVGRE, GENEVE offload and QinQ must be off, or the profile deployment fails.

> **Exam tip.** Many receive queues without RSS leave the load on one core for a single vNIC. If a symptom says "one CPU at 100%, link far from full", look at the receive queue count **and** RSS before the MTU.

<!-- section: vnic-rdma | objectives: 3.2.4 -->
## RoCEv2 on a VIC vNIC

RoCE is a section of the **Ethernet Adapter Policy**, not of the QoS policy. **Enable RDMA over Converged Ethernet** reveals the version, queue pairs, memory regions and resource groups. Cisco's VIC guide gives these values for NVMe over Fabrics with RoCEv2. They depend on the **operating system**:

| Field | Linux | ESXi |
| --- | --- | --- |
| Version | **Version 2** | **Version 2** |
| Queue pairs / memory regions / resource groups | 256 / 131072 / 2 | 1024 / 131072 / 8 |
| Class of Service | 5 | 5 |
| Interrupts, mode | At least 8, MSIx | 256, MSIx |
| Receive / transmit / completion queues | Not given | 1 / 1 / 2 |

VIC 1400, 14000 and 15000 adapters do not support version 1. On ESXi, the guide requires a VIC 15000.

A working RDMA path needs every link of this chain:

| Where | Requirement |
| --- | --- |
| Ethernet Adapter Policy | RoCE enabled, version 2 |
| Ethernet QoS Policy | Jumbo MTU, **Priority** = the no-drop class |
| System QoS Policy (domain) | That class enabled, **Allow Packet Drops** cleared, MTU 9216 (Cisco uses Platinum, CoS 5) |
| Upstream switches | The same CoS or DSCP in a no-drop class, with PFC |
| Host | Matched `enic` and `enic_rdma` drivers from Cisco, IOMMU enabled, `nvme-rdma` module |

Limits that become questions:

- At most **two** RoCEv2 vNICs per adapter.
- **No fabric failover** on a RoCEv2 vNIC in Intersight (stated for Linux and ESXi), and **no bonding** on Linux. Use one vNIC per fabric and storage multipathing.
- Not on the same vNIC as VMQ, NVGRE or QinQ, and not with usNIC. For VXLAN and GENEVE offload, check the guide of the operating system: the Help Center matrix refuses GENEVE and RoCEv2 even on two different vNICs of the adapter, while the VIC guide accepts it on different interfaces.
- Cisco's VIC guide lists Layer 3 routing and booting from the NVMe namespace as unsupported for this NVMe over RoCEv2 use, even though the RoCEv2 protocol is routable.
- For Windows, the guide derives the RDMA MTU from the Ethernet MTU: a power of two, capped at **4096**. Its examples are 1500 → 1024, 4096 → 4096 and 9000 → 4096. It gives no such rule for Linux or ESXi.

On Linux, the order of the procedure is: enable IOMMU and reboot, install the matched drivers and reboot, load `nvme-rdma`, set the RoCE type of service, then discover and connect. The type of service is **186**, written to `default_roce_tos` under `/sys/kernel/config/rdma_cm/` after every reboot. In binary, 186 is DSCP 46 plus ECN bits `10`, and the first three bits of DSCP 46 equal 5, the CoS of the Platinum class. The host mark and the UCS class therefore agree.

```bash
cat /proc/cmdline | grep iommu
modprobe nvme-rdma
nvme discover --transport=rdma --traddr=192.168.50.10
nvme connect --transport=rdma --traddr=192.168.50.10 -n nqn.2026-01.com.example:dataset01
nvme list
```

> **Exam trap.** The Help Center text for the RoCE switch says that RoCE links hosts in the same broadcast domain. That describes version 1. Select version 2, and remember that jumbo frames alone change nothing: a RoCEv2 vNIC with the *Best Effort* priority still lands in a class that drops.

<!-- section: templates-deploy | objectives: 3.2.4 -->
## vNIC templates, deployment and checks

A **vNIC template** holds the settings shared by many vNICs. A derived vNIC shows them read-only, except the parameters for which the template allows an **override**. Once a parameter is overridden, later template changes no longer reach it.

Order for a new RDMA-capable server:

1. In the domain profile: VLANs, and the System QoS class with drops disabled. Deploy it.
2. MAC pools, then the network group, network control, QoS and adapter policies.
3. vNIC templates if several servers share them, then the LAN Connectivity Policy with placement.
4. Attach the policy to the server profile template and derive the profiles.
5. Deploy and activate. Deploying the LAN Connectivity Policy automatically includes the SAN Connectivity and Boot policies, which depend on it.
6. Check the interfaces, the MTU and the RDMA devices in the operating system.

| Symptom | First check |
| --- | --- |
| Interfaces in the wrong order in the OS | PCI order, slot and CDN, including vHBAs |
| Deployment fails with a resource error | Too many queues, interrupts or virtual functions for the adapter |
| Storage works over TCP, no RDMA device | RoCE disabled in the adapter policy, or inbox driver used with the Cisco `enic_rdma` |
| RDMA works, then stalls under load | vNIC priority, "Allow Packet Drops", no-drop class on the switches |
| Ping works, large frames fail | vNIC MTU above the class MTU somewhere on the path |
| Policy edited, nothing changed | The profile is *Inconsistent*: deploy, then activate |

> **Exam tip.** Drift detection ignores the CDN and PCI Order fields, on a standalone server and in Intersight Managed Mode. A profile shown as *OK* does not prove the interface order: look in the operating system.

<!-- section: key-points -->
## Key points

- The LAN Connectivity Policy lists the vNICs; network group, network control, QoS and adapter sub-policies configure each one. FI-attached servers use **Priority**, standalone servers use **Class of Service**.
- Placement: slot (MLOM first), Switch ID (A or B), PCI order from 0 without gaps, shared with vHBAs.
- Fabric failover suits a single vNIC. With host multipathing, use one vNIC per fabric and no failover. *Action on Uplink Fail* must be *Link Down*.
- Completion queues = transmit + receive queues; interrupts at least as many in Cisco's examples; RSS spreads the load over cores; ring size up to 16384 on VIC 15000.
- RoCE is enabled in the Ethernet Adapter Policy, version 2, with at most two RoCEv2 vNICs per adapter and no fabric failover.
- RDMA needs the whole chain: adapter policy, QoS priority, no-drop system class, upstream PFC class, host drivers.
- These policies program Cisco VIC vNICs, not the NVIDIA backend NICs of a dense GPU server.

Sources: [Configuring UCS Server Policies](https://intersight.com/help/saas/resources/server_policies), [Configuring RoCEv2 (Intersight VIC guide)](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-configuring-rdma-over-converged-ethernet--roce--v2-.html), [Guidelines, Limitations, and Requirements (Intersight VIC guide)](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-guidelines--limitations--and-requirements.html), [AI POD training design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html).
