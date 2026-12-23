A new array often accepts Fibre Channel, iSCSI, NVMe/TCP and NVMe over RoCEv2. The array doesn't decide: the network that you already have, the adapters of the servers and the team that operates them do. This chapter compares the storage deployments of a traditional data center with those of a high-performance one, and shows how requirements separate them. Chapter 31 designs iSCSI paths, chapter 32 sets priorities, chapters 33 and 34 size the SAN, and chapter 19 builds lossless Ethernet classes.

<!-- section: questions-first | objectives: 3.4.1 -->
## Two choices, not one

People say "Fibre Channel or NVMe", but these words belong to two different layers:

| Layer | Choices | What it decides |
| --- | --- | --- |
| **What the host asks for** | SCSI blocks, NVMe blocks, or files (NFS) | The host software, the array, the multipathing |
| **What carries the request** | Fibre Channel, TCP, or RDMA on Ethernet | The adapters, the switches, the QoS, the team |

Fibre Channel carries SCSI **and** NVMe. Ethernet carries SCSI (iSCSI), NVMe and files. "We want NVMe" therefore doesn't eliminate the SAN, and "we want Ethernet" doesn't mean RDMA.

Before you compare options, look for these facts in the requirements:

1. **Access:** blocks for one host or cluster, or files shared by many clients?
2. **Existing network:** a SAN with free ports, or only Ethernet?
3. **Adapters:** can the servers receive a Fibre Channel or an RDMA adapter?
4. **Tolerance:** may the Ethernet team add a lossless class on every device?
5. **Free capacity:** which network still carries the load after a failure?
6. **Sharing:** one UCS domain, or many servers and sites?

<!-- section: traditional | objectives: 3.4.1 -->
## Options for a traditional network

| Option | Meets | Network needs | Limits |
| --- | --- | --- | --- |
| **Fibre Channel SAN (SCSI)** | Many hosts share block storage on a network isolated from the LAN | Two separate fabrics, HBAs, zoning | Its own switches, cables and skills |
| **iSCSI** | Block storage without a SAN | Ordinary Ethernet; one VLAN and one vNIC per fabric | Shares the links with other traffic; TCP work on the host |
| **NFS** | The same files for many hosts | Ordinary Ethernet, usually one VLAN | Files, not blocks. Redundancy relies on the IP network: the array moves its address, so the VLAN must exist on both sides |
| **Direct-attached storage** | A small domain, no storage switch | Ports of the fabric interconnects | Hard to share outside the domain (chapter 22) |
| **Local drives** | Boot, cache, scratch data | None | Data unavailable if the server stops, unless software replicates it |

FCoE puts Fibre Channel frames in a lossless Ethernet class. Inside a UCS domain, it carries the storage traffic between the adapter and the fabric interconnect. Beyond, it saves cables and needs switches that support it, for each hop.

Some Nexus 9000 models switch Ethernet and Fibre Channel at the same time. In one version of Cisco's FlexPod design, two of them carry the LAN together and one SAN fabric each, instead of two Nexus and two MDS switches.

What separates the first two rows is rarely the array:

- **Isolation.** Fibre Channel has its own links and its own credits, so a backup on the LAN can't fill them. With iSCSI, the same protection comes from bandwidth guarantees (chapter 32) or from dedicated links.
- **Redundancy.** Both use two paths and multipathing on the host. In a SAN, fabrics A and B are separate networks. With iSCSI, two VLANs often cross the same leaf-spine fabric, so one mistake on that fabric can touch both paths.
- **Cost.** A SAN adds ports for each server. iSCSI adds load to ports that already exist.

> **Exam trap.** iSCSI doesn't need a lossless network. TCP sends lost data again. An answer that adds PFC "because it is storage" adds work without meeting a requirement.

<!-- section: high-performance | objectives: 3.4.1 -->
## Options for a high-performance network

NVMe was designed for flash. It gives the host many queues in parallel instead of the SCSI model. **NVMe over Fabrics** extends it to a shared array, with three usual transports:

| | NVMe/FC | NVMe/TCP | NVMe over RoCEv2 |
| --- | --- | --- | --- |
| Network | Fibre Channel SAN | Any IP network | Ethernet with a lossless class |
| Host adapter | An HBA or VIC that supports NVMe/FC | Ordinary Ethernet adapter | RDMA adapter (RNIC) |
| How loss is avoided or repaired | Buffer credits | TCP sends again | PFC on all the interfaces of the fabric, with ECN; loss is costly |
| CPU work on the host | In the adapter | Highest: TCP runs in the operating system unless the adapter offloads it | Low |
| Work for the network team | Zoning, as for SCSI | MTU, bandwidth share | Same class, marking and MTU on **every** adapter and switch |
| Reach | The SAN | Routed links, any size | Routed links, but keep it inside a building or a campus |
| Main failure mode | A slow device holds credits (chapter 34) | A congested uplink raises latency | One device without the class: losses under load |

According to [NVM Express](https://nvmexpress.org/answering-your-questions-nvme-tcp-what-you-need-to-know-about-the-specification-webcast-qa/), NVMe/TCP doesn't require changes such as a lossless Ethernet, while NVMe over RDMA *can* have a lower latency, depending on the workload, and typically uses less CPU. Cisco's [paper on NVMe over Fabrics](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743772.html) states the other side: operations over RDMA don't tolerate packet loss, so PFC should be enabled.

This gives a simple order of choice:

- A SAN that works, with free capacity: **NVMe/FC**.
- Only Ethernet, no wish to change its QoS: **NVMe/TCP**.
- A lossless class already operated for RDMA, and hosts whose CPU or latency budget requires it: **RoCEv2**.

**Files too can use RDMA.** NFS over RDMA ([RFC 8267](https://www.rfc-editor.org/rfc/rfc8267.html)) keeps the shared files and reduces the CPU work of the hosts. On Ethernet with RoCEv2, it needs the same lossless class.

**The adapter can be stricter than the protocol.** For RoCEv2 on Linux, the [UCS Manager 4.3 VIC guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/VIC-Configuration-Guide/4-3/b-vic-configuration-guide-4-3/m_guidelines-and-limitations.html) supports neither Layer 3 routing, nor bonding, nor fabric failover, nor a boot from an NVMe over Fabrics namespace.

> **Exam trap.** "Routable" isn't "suitable for any distance". Cisco's paper on [RoCE storage over VXLAN](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html) recommends several VXLAN sites only when they are in the same buildings or campus, with hosts and targets close to each other.

<!-- section: coexistence | objectives: 3.4.1 -->
## Moving to NVMe without a second network

Cisco's [UCS and MDS paper](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9700-series-multilayer-directors/cisco-ucs-mds.html) says that UCS, MDS 9000 and Nexus 9000 support **SCSI and NVMe at the same time** on a Fibre Channel or FCoE fabric. Companies can therefore add NVMe hosts and arrays in phases, on the same SAN. The conditions are part of the design:

| Element | Condition |
| --- | --- |
| MDS switches | 32G-capable hardware, NX-OS 8.1(1) or later |
| UCS | Fourth-generation fabric interconnects and VIC, or later; UCS release 4.0(2) or later |
| Hosts | Separate vHBAs for SCSI and for NVMe, on each fabric (chapter 24) |
| Array | Support for NVMe/FC; one port can serve both in some arrays |

Cisco's [FlexPod design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flexpod_m7_imm_vmware_design.html) shows the result: four vHBAs per server, one for SCSI and one for NVMe on fabric A, and the same on fabric B. In its IP version, NVMe/TCP follows the pattern of iSCSI: two more VLANs, on the same two vNICs, and two more VMkernel ports on each ESXi host.

Two limits come from Cisco's [FlashStack design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html) for vSphere 8.0. A volume isn't presented over two protocols, so the data moves to a new NVMe volume. Boot from SAN uses Fibre Channel with SCSI, or iSCSI, but no NVMe over Fabrics transport.

So both networks accept a gradual change. A migration to NVMe is a reason to check the switches and the adapters, not a reason to replace the network.

<!-- section: cost | objectives: 3.4.1 -->
## Counting ports and bandwidth

Compare the options on the same load, after the same failure. Here 40 servers need 10 Gbps of storage each at peak, also when one fabric or one leaf is lost:

```text
Load on the surviving side: 40 x 10 = 400 Gbps (nominal link speeds)

                       Separate SAN, 64G ports     Storage on the leaf pair
Server ports           40 x 2 = 80 SAN ports       0 new (2 x 100G already there)
Array ports per side   400 / 64 = 6.25 -> 7        400 / 100 = 4
Array ports, total     14                          8
New switch ports       80 + 14 = 94                8
New load per server    none on the LAN links       10 Gbps on one 100G link
```

The Ethernet option saves 86 switch ports. That is only valid if the leaf switches, and the uplinks if the array is on other leaves, have 400 Gbps free after the failure. If the uplinks are full, the "free" network needs new ones. Four more uplinks on each of two leaf switches use 16 ports, because an uplink takes a port on the leaf and one on the spine. The saving falls from 86 to 70 ports.

Add the cost of operations: a SAN means a second type of switch, with its upgrades and zoning. Lossless Ethernet means a policy to check on each device after each change. TCP storage means a bandwidth share to supervise.

<!-- section: decision | objectives: 3.4.1 -->
## Decision table

| Requirement in the stem | Choice | Why the neighbor fails |
| --- | --- | --- |
| NVMe array, existing 32G SAN with free capacity, no new switches | NVMe/FC | RoCEv2 needs a lossless class that nobody operates |
| NVMe on existing Ethernet, standard adapters, no QoS change for loss | NVMe/TCP | RoCEv2 needs RDMA adapters and PFC |
| NVMe without TCP work on the host CPU, on a fabric that already has a no-drop class | NVMe over RoCEv2 | NVMe/TCP usually runs TCP on the host CPU |
| Block storage for a few hosts, existing Ethernet, SCSI array | iSCSI | A SAN adds switches |
| Storage traffic physically separate from the LAN | Fibre Channel | iSCSI in a VLAN is only logically separate |
| Same data set read by many servers as files | NFS | A block volume doesn't share files by itself |
| One small UCS domain, no storage switch | Direct attachment (chapter 22) | A SAN needs two switches |

> **Exam tip.** Look for the word that eliminates: "existing", "no change", "standard adapters", "separate". Speed alone rarely decides, because Ethernet and Fibre Channel both offer fast links.

<!-- section: worked-example | objectives: 3.4.1 -->
## Worked example: a hospital buys an all-flash array

```text
Today    60 hosts on SCSI arrays, through two 32G MDS fabrics
         NX-OS and UCS releases support NVMe/FC; 10 free 32G ports per fabric
         Ethernet: leaf uplinks 4 x 100G per leaf, peak load 290 Gbps
New      12 database hosts, NVMe array with FC and 100G Ethernet ports
         LAN: the array and the hosts are on different leaves
         SAN: the UCS domain of the hosts has 200 Gbps free per fabric

R1  The databases use NVMe commands from host to array
R2  160 Gbps of storage at peak, also after the loss of one fabric
R3  Leaf uplinks stay at or below 80 % of their capacity
R4  The 60 hosts keep their arrays and adapters
R5  No additional switches or uplinks
```

The Ethernet limit is 80 % of 400, so 320 Gbps. If one leaf of the hosts' pair is lost, the other carries all the storage load: 290 + 160 = 450 Gbps, without counting the other traffic that moves with it.

| Option | Result |
| --- | --- |
| A. iSCSI on the leaf-spine fabric | Fails R1: iSCSI carries SCSI. Fails R3 |
| B. NVMe over RoCEv2 | Meets R1 and R4. Fails R3: a lossless class doesn't create bandwidth |
| C. NVMe/TCP | Meets R1 and R4. Fails R3 for the same reason, and new uplinks would break R5 |
| D. A new SAN for NVMe only | Meets R1 to R4. Fails R5 |
| E. NVMe/FC on the existing SAN, 6 array ports per fabric | Meets all: 6 × 32 = 192 Gbps on each fabric |

Five array ports per fabric would be exactly enough (5 × 32 = 160). The sixth one keeps R2 true if a link fails during the outage of the other fabric. Four of the ten free ports remain, which is little for growth: the designer writes this limit in the document, with the next step (64G ports or more switches).

**What changes the answer.** If R3 disappears because the uplinks are upgraded to 4 × 400G, option C becomes valid and frees the SAN ports. If the company had no SAN at all, NVMe/TCP would be the natural first choice.

<!-- section: key-points -->
## Key points

- Separate the command set (SCSI, NVMe, files) from the transport (Fibre Channel, TCP, RDMA).
- Fibre Channel isolates storage and costs ports, switches and skills. iSCSI and NFS reuse Ethernet and share its load.
- NVMe/FC reuses a SAN whose hardware and software support it. SCSI and NVMe can share the same fabrics, with separate vHBAs.
- NVMe/TCP runs on any IP network with standard adapters, and costs CPU time.
- NVMe over RoCEv2 needs RDMA adapters and a lossless class on every device; keep it local.
- iSCSI, NVMe/TCP and NFS over TCP don't need PFC.
- Compare options after the failure: ports, uplink load, then operations.
