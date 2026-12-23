A blade that fails at night should be replaced by a spare that looks identical to the network and to the storage array. The Cisco UCS answer has two halves. The **service profile** holds the identity and the connectivity of the server, and the **Cisco virtual interface card (VIC)** creates the network and storage adapters that the profile describes. This chapter covers objective 2.3.1: what to put in a profile, how to lay out vNICs and vHBAs over the two fabrics, and when fabric failover is the right protection. The tuning of the adapters is in chapter 24, templates are in chapter 44, and the modes of the fabric interconnects are in chapters 21 and 22.

<!-- section: profile-as-design | objectives: 2.3.1 -->
## What a service profile holds, and what it buys

A service profile is the software definition of one server in Cisco UCS Manager. It holds four kinds of information: the server it needs, its identity (UUID, MAC addresses, WWNs), its firmware, and its connectivity. Two types exist, and the choice between them is a design decision.

| | Profile that overrides the identity | Hardware-based profile (inherits the identity) |
| --- | --- | --- |
| Identity | Taken from pools or typed in | The values burned into the server |
| Can move to another server | Yes | No, it is tied to one server |
| Requirement it meets | Fast replacement, no change on the switches, the zoning or the array | A few servers that will never move, with the least preparation |
| Cost | Pools to plan, and addresses to keep unique between domains | Manual work after each hardware failure |

Moving the profile is only half of the mobility. The rest depends on what stays behind in the failed server:

- **Boot from SAN** (Fibre Channel or iSCSI): the operating system is on the array. The spare presents the same WWPN or initiator name, finds the same boot LUN and starts the same system.
- **Boot from local drives**: the identity moves, but the operating system does not. Someone must move the drives or reinstall.
- **Different hardware**: unless you restrict migration, UCS Manager makes no compatibility check before the move, and [Cisco warns](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_guide_6_0/m-service-profiles.html) that the association might fail if the two servers are not similar. Keep the spare identical, or put similar servers in one server pool.

> **Exam trap.** "The zoning and the LUN masking must not change when a server is replaced" is a requirement about the **WWPN**. It excludes the hardware-based profile, whatever the boot method.

<!-- section: intersight-equivalent | objectives: 2.3.1 -->
## The Intersight equivalent

UCS Manager reaches its end of sale on 2027-12-31, so a new design should also work in Intersight Managed Mode. The ideas are the same, and the words change.

| UCS Manager | Intersight Managed Mode | Difference that matters in a design |
| --- | --- | --- |
| Service profile | Server profile | A change stays *Inconsistent* until someone deploys it, and some changes also need an activation, which reboots the server |
| vNICs, LAN connectivity policy | LAN Connectivity policy | A policy with a **static** MAC address can be attached to only one profile, and to no template: use pools |
| vHBAs, SAN connectivity policy | SAN Connectivity policy | Same rule for a static WWPN or WWNN |
| Server pool | Resource pool | Qualification policies can fill it automatically |
| Move: disassociate, then associate | Unassign the server, then assign the new one | A deployed profile must be unassigned first, and this resets the configuration of the old server to defaults |

In UCS Manager, connectivity policies and vNICs created locally in the profile exclude each other: adding a LAN connectivity policy [erases the existing vNICs](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html). Policies suit many similar servers, and local vNICs only suit an exception.

<!-- section: vic-virtualization | objectives: 2.3.1 -->
## What the VIC virtualizes

The VIC presents vNICs and vHBAs to the server as if they were physical adapters. Cisco gives [512 virtual interfaces](https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ds.html) for the VIC 15000 family, but the useful number is set by the design, not by this maximum. Three rules help:

1. **A vNIC separates policies, not bandwidth.** VLANs, MTU, QoS class and adapter settings are chosen per vNIC. The capacity of the card stays the same.
2. **One vNIC belongs to one fabric at a time.** On an X210c M8 with a VIC 15420, the [spec sheet](https://www.cisco.com/c/dam/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/x210cm8-specsheet.pdf) gives 100 Gbps for the node, 50 Gbps for one vNIC, and two vNICs needed to reach the maximum.
3. **Every vNIC consumes queues and interrupts** of the adapter, which have a limit (chapter 24).

A server that hosts virtual machines can go further and give adapter resources to the machines themselves:

| Option | Requirement it meets | Limit |
| --- | --- | --- |
| Ordinary vNIC and a virtual switch | General virtualization | The hypervisor processes every packet |
| VMQ | A dedicated hardware queue for a virtual machine that stays on the virtual switch | Number of queues in the policy; several queues for one machine need VMMQ |
| SR-IOV | A virtual machine that bypasses the hypervisor, for more throughput and less CPU | Up to 64 virtual functions per vNIC; not on a vNIC with VXLAN, GENEVE offload, QinQ, VMQ, RoCE or usNIC |
| usNIC | An application that bypasses the kernel, for low latency | Application support |

> **Exam trap.** Adding vNICs to a host that lacks bandwidth changes nothing once both fabrics are used. The answer is a faster adapter or more links (chapters 21 and 25).

<!-- section: failover-or-teaming | objectives: 2.3.1 -->
## Fabric failover or teaming in the operating system

Each vNIC is created on fabric A or fabric B. What happens when that fabric is lost is the main design decision of the chapter.

| | Fabric failover | Teaming or multipathing in the host |
| --- | --- | --- |
| vNICs | One, with *Enable Failover* | Two, one per fabric, without failover |
| Who reacts | The fabric interconnects | The operating system or the hypervisor |
| Normal use of the links | One fabric per vNIC | Both fabrics |
| Suits | An operating system or appliance that sees one interface and can't bond | Hypervisors, clusters, storage traffic |
| Doesn't work with | Ethernet switch mode; RoCEv2 vNICs | Modes that need a port channel on the switch |

Cisco's [teaming guide](https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-b-series-blade-servers/200519-UCS-B-series-Teaming-Bonding-Options-wi.html) says to use one or the other, never both together. It also limits the choice of teaming mode, because a fabric interconnect can't form a port channel with the VIC of the server, and because a MAC address must stay on one fabric except during a failover:

| System | Supported behind fabric interconnects | Not supported |
| --- | --- | --- |
| VMware ESXi | Originating port ID, source MAC hash | IP hash, physical NIC load |
| Windows Server | Switch-independent, with Hyper-V port balancing | LACP, static teaming, address hash |
| Linux | Active-backup (mode 1), and a few modes that keep a MAC address on one fabric | 802.3ad (mode 4), round robin (mode 0) |

Two settings can cancel the protection. In Ethernet switch mode, fabric failover isn't supported: if all the uplinks of a fabric interconnect fail, the vNICs don't move. In end-host mode, *Action on Uplink Fail* must stay on **Link Down**, its default. With **Warning**, the vNIC stays up for traffic between local servers, and [failover is disabled](https://intersight.com/help/saas/resources/server_policies) when the uplinks are lost.

**vHBAs have no fabric failover.** Redundancy for Fibre Channel is always two vHBAs, one per fabric, with multipathing in the host. Failover would also break the separation between SAN A and SAN B. iSCSI follows the same logic: one vNIC per fabric without failover (chapter 31).

> **Exam trap.** LACP between a blade and its two fabric interconnects is never the answer. LACP is used between a fabric interconnect and the upstream switches.

<!-- section: vnic-layout | objectives: 2.3.1 -->
## Layouts to start from

| Server | vNICs | vHBAs | Failover |
| --- | --- | --- | --- |
| Hypervisor, Fibre Channel storage | Management A and B, data and vMotion A and B: 4 | 2, one per fabric | Off |
| Hypervisor, iSCSI storage | The same 4, plus iSCSI-A and iSCSI-B: 6 | None | Off |
| Bare metal with one interface | 1 | 2 if the SAN is used | On |
| Host with storage over RoCEv2 | 1 or 2 for data, plus one RoCEv2 vNIC per fabric | None | Off on the RoCEv2 vNICs |

The first two lines follow Cisco's [FlashStack design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_vsi_xseries_70u2_design.html) for the X-Series. Two RoCEv2 vNICs per adapter is also the maximum, which leaves exactly one per fabric.

Spread the vNICs that carry the most traffic over both fabrics. After the loss of one fabric, everything runs on the other: check that the remaining 50 or 100 Gbps is enough for the services that must stay fast.

<!-- section: worked-example | objectives: 2.3.1 -->
## Worked example: 20 servers and one spare

```text
R1  A failed server is replaced by the spare within 15 minutes, with no
    change on the LAN switches, in the zoning or on the array
R2  18 ESXi hosts use both fabrics in normal operation
R3  2 Linux appliances see one interface; the vendor forbids bonding.
    They must survive the loss of one fabric interconnect
R4  All servers use Fibre Channel through two separate fabrics
R5  Fabric interconnects run in Ethernet end-host mode
```

| Option | Result |
| --- | --- |
| A. Hardware-based profiles, local boot | Fails R1: the WWPNs and the operating system stay with the failed server |
| B. Pools and SAN boot, one vNIC with failover for every server | Fails R2: each host uses one fabric at a time |
| C. Pools and SAN boot, vNICs on A and B in an LACP bond on ESXi | Fails R2: this teaming isn't supported behind the fabric interconnects |
| D. Pools and SAN boot; ESXi with 4 vNICs, no failover, originating port ID; appliances with 1 vNIC and failover; 2 vHBAs everywhere | Meets all |

Option D mixes the two protections in the domain, but never on the same server interface. That is allowed and usual.

The pools follow from the profiles, not from the servers. The spare has no profile of its own, so it needs no address:

```text
MAC addresses   18 x 4 + 2 x 1 = 74
WWPN            20 x 2         = 40, that is 20 per fabric
WWNN            20
UUID            20
```

One pool per fabric for the MAC addresses and the WWPNs makes a trace readable, since the address then tells the fabric. Add room for growth, and use different blocks in each UCS domain: two domains connected to the same LAN or SAN must never give out the same address.

**What remains exposed.** The spare covers one failure. If two servers fail, the second waits. R1 also depends on the array and on both SANs, since every server boots from them. And a spare of another model would turn a planned operation into a test.

| Failure | Effect with option D |
| --- | --- |
| One server | Its profile moves to the spare; same addresses, same boot LUN |
| Fabric interconnect A | ESXi moves its traffic to the B vNICs; the appliances fail over; storage continues on the B vHBAs |
| All uplinks of A | The same, because *Action on Uplink Fail* is Link Down |
| The only VIC of a server | The server is isolated: treat it as a server failure |

<!-- section: key-points -->
## Key points

- A profile that takes its identity from pools can move; a hardware-based profile can't. Mobility also needs SAN boot and a similar spare.
- Intersight equivalents: server profile, LAN and SAN Connectivity policies, resource pools. Changes must be deployed, and a deployed profile must be unassigned before it moves.
- A vNIC separates policies and lives on one fabric at a time. Two vNICs, one per fabric, are needed to use the whole adapter.
- Fabric failover suits a server with one interface. Teaming or multipathing suits hypervisors and storage. Never use both on the same interfaces.
- Fabric failover needs Ethernet end-host mode and *Action on Uplink Fail* on Link Down. It isn't supported with RoCEv2 vNICs, and it doesn't exist for vHBAs.
- LACP and IP hash don't work between a server and two fabric interconnects.
- Count addresses per profile: vNICs, vHBAs, one WWNN and one UUID, with unique blocks per domain.
