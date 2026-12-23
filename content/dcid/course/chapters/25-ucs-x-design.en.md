The Cisco UCS X-Series is one chassis with many possible designs. The same eight slots can hold database servers, virtualization hosts or GPUs, and the same rear slots can take modules that connect to external fabric interconnects or modules that are fabric interconnects themselves. This chapter covers objective 2.4.1: how to go from deployment and performance requirements to a chassis, a fabric module, a VIC, a compute node and, if needed, a PCIe node. DCCOR describes these parts. Here each one is judged by what it allows, what it costs and what remains when it fails.

<!-- section: chassis-fabric | objectives: 2.4.1 -->
## Decision 1: fabric modules or fabric interconnects in the chassis

The X9508 chassis occupies 7RU and has eight front slots. It has [no midplane](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/datasheet-c78-2472574.html), so the compute nodes connect directly to the modules at the rear. At the top rear, you install a pair of modules of the same type, and the first decision is which type.

| | X9508 with IFM 9108 25G | X9508 with IFM 9108 100G | X-Series Direct |
| --- | --- | --- | --- |
| Module | Intelligent fabric module | Intelligent fabric module | Fabric interconnect 9108 100G |
| Ports per module | 8 × 25G | 8 × 100G | 8 × 100G, shared by uplinks, storage and extra servers |
| Fabric interconnects | External pair | External pair, 6500 or 6600 Series | In the chassis |
| Growth of the domain | Many chassis | Many chassis | Two chassis and four rack servers, 20 servers at most |
| Fits | Moderate bandwidth per server | High bandwidth, or large single flows | Edge or small site, no space for other equipment |

An **IFM** doesn't switch: it extends the fabric interconnects, so two servers in the same chassis communicate through the fabric interconnect. **X-Series Direct** removes two devices and their cables, but it has one real cost. Its eight ports per side serve every purpose: uplinks to the LAN, appliance ports, the links to the second chassis and to rack servers. Only ports 1 and 2 are unified and can be broken out into 8/16/32G Fibre Channel. A site that will outgrow 20 servers needs external fabric interconnects from the start. You can't mix an IFM and a fabric interconnect module in one chassis, so a later change replaces the modules, and the policies and profiles must be adapted.

> **Exam trap.** "Smallest footprint for 6 servers in a remote site" points to X-Series Direct. "Start with 6 servers, 40 planned" doesn't, even if the first site is small.

<!-- section: bandwidth | objectives: 2.4.1 -->
## Decision 2: VIC, IFM and uplinks

The bandwidth of a server is the smallest value on its path: VIC, IFM, uplinks from the IFM. The [X210c M8 spec sheet](https://www.cisco.com/c/dam/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/x210cm8-specsheet.pdf) gives these combinations:

| Adapter | IFM | Per server | Per fabric | Largest single flow | Rear mezzanine slot |
| --- | --- | --- | --- | --- | --- |
| VIC 15420 | 25G or 100G | 100 Gbps | 50 Gbps | 25 Gbps | Free |
| VIC 15420 + 15422 | 25G or 100G | 200 Gbps | 100 Gbps | 25 Gbps | Used |
| VIC 15230 | 25G | 100 Gbps | 50 Gbps | 25 Gbps | Free |
| VIC 15230 | 100G | 200 Gbps | 100 Gbps | **100 Gbps** | Free |

Cisco's [OpenShift design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_adaptive_openshift_container_virtualization_419_design.html) confirms the last line: 100 Gbps to each fabric module, 200 Gbps per server.

Two servers with the same total are therefore not equal. A pair of VIC 15420 and 15422 and a VIC 15230 both give 200 Gbps, but only the second carries one flow faster than 25 Gbps. It also leaves the rear mezzanine slot free, and GPUs may need that slot.

Then size the uplinks. The one to eight links between an IFM and its fabric interconnect form a port channel. With eight servers at 100 Gbps per fabric:

```text
IFM 25G,  8 links:   8 x 100 = 800 Gbps for 200 Gbps   ->  4:1
IFM 100G, 4 links:   8 x 100 = 800 Gbps for 400 Gbps   ->  2:1
IFM 100G, 8 links:   8 x 100 = 800 Gbps for 800 Gbps   ->  1:1
```

Oversubscription is normal when servers don't peak together. Check two values: the average share in normal operation, and the share **after the loss of one fabric**, when one IFM carries everything. With the 25G module, that is 200 / 8 = 25 Gbps per server, whatever the VIC.

> **Exam trap.** Replacing the VIC doesn't help if the uplinks of the IFM are the bottleneck. With the 25G IFM and its eight links already in use, more bandwidth for the chassis requires the 100G IFM.

<!-- section: compute-nodes | objectives: 2.4.1 -->
## Decision 3: compute nodes

| Node | Sockets and slots | Memory maximum | Requirement it meets |
| --- | --- | --- | --- |
| X210c M8 | 2 Intel Xeon 6, one slot | 8 TB, 32 DIMMs | Virtualization, general applications |
| X215c M8 | 2 AMD EPYC, one slot | 6 TB | The same, for a standard or a licence based on AMD |
| X410c M8 | 4 Intel Xeon 6, two slots | 16 TB, 64 DIMMs | One large database or in-memory application |

The four-socket node takes twice the space: four per chassis. Choose it when **one** operating system needs more memory or cores than a two-socket node offers. Many small virtual machines run just as well on two-socket nodes, and the loss of a node then stops half as much.

Local drives are a decision too. The X210c M8 takes up to six 2.5-inch drives or nine E3.S NVMe drives in front, and two M.2 drives for the boot: SATA with hardware RAID, or NVMe without RAID. A front module with two drives and two small GPUs can replace the front drives. Local boot removes the dependency on the SAN, but it weakens the mobility of the profile (chapter 23).

<!-- section: pcie-nodes | objectives: 2.4.1 -->
## Decision 4: GPUs with a PCIe node

A PCIe node adds GPUs to compute nodes through **X-Fabric** modules, two of them, at the bottom rear of the chassis. Without a PCIe node, X-Fabric isn't needed, but blank panels must close the slots.

| | X440p | X580p |
| --- | --- | --- |
| X-Fabric module | X9416, PCIe Gen4 | X9516, PCIe Gen5 |
| Slots | One | Two: 1-2, 3-4, 5-6 or 7-8 |
| GPUs per node | 2 dual-slot or 4 single-slot | Up to 4 dual-slot |
| Used by | One compute node | Up to two compute nodes, by policy |
| Maximum per chassis | 4 nodes | 2 nodes, 8 GPUs |
| Card needed in the compute node | X-Fabric Gen4 card or a mezzanine VIC | X-Fabric Gen5 card |

A chassis can't hold both types. For a new design, the X580p is the one that accepts current large GPUs. Its rules, from the [Intersight documentation](https://intersight.com/help/saas/resources/server_policies) and the [data sheet of the X9516](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/ucs-9516-x-fabric-module-ds.html), decide the placement:

- It requires Intersight Managed Mode.
- NICs of up to 400G can sit in the X9516 modules, for traffic between GPUs of different servers.
- One server receives 1, 2 or 4 GPUs, never 3, all of the same model. The node itself can hold two models, one in each of its two cages. GPUs joined by NVLink go to the same server.
- In an X210c M8, X-Fabric requires two CPUs.
- GPUs in slots 1 to 4 serve only servers in slots 1 to 4. The same holds for slots 5 to 8.
- Changing the assignment reboots the server immediately.
- The Gen5 card occupies the only rear mezzanine slot of the compute node. A server with X580p GPUs can't also have a VIC 15422, so 200 Gbps then requires a VIC 15230 and the 100G IFM.

> **Exam trap.** "Move GPUs between servers without opening the chassis" is met by the X580p and its policy. It isn't met without an interruption: the servers restart.

<!-- section: power-management | objectives: 2.4.1 -->
## Decision 5: power and management

The chassis has six power supplies of 2,800 W at 200–240 V. The redundancy mode decides how much of this power counts. These are the values of the [installation guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x9508/install/b-ucs-x9508-install/m-ucsx-9508-chassis-overview.html):

| Mode | Usable power | Survives |
| --- | --- | --- |
| N+1 | 14.0 kW | One supply |
| N+2 | 11.2 kW | Two supplies |
| Grid (3+3) | 8.4 kW | One of the two power sources |

A requirement about the loss of a **power feed** means Grid. N+2 isn't enough, because a feed carries three supplies. On 100–127 V, the usable power is halved: 7.0, 5.6 and 4.2 kW.

For management, Intersight and UCS Manager both support the X9508. UCS Manager leaves sale at the end of 2027, and the X580p already requires Intersight. A new design uses Intersight Managed Mode, unless an existing UCS Manager domain must be extended. A site without any connection to Cisco uses the [Private Virtual Appliance](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Cisco_Intersight_Appliance_Getting_Started_Guide/m_appliance_overview.html), made for the air-gapped mode; the Connected Virtual Appliance needs a link back to Cisco.

<!-- section: worked-example | objectives: 2.4.1 -->
## Worked example: a private cloud with a few GPUs

```text
R1  24 two-socket virtualization hosts within two years
R2  Replication sends one flow of 40 Gbps per host
R3  After the loss of one fabric, each host keeps at least 40 Gbps,
    all hosts together
R4  Two of the hosts each receive two 600 W GPUs
R5  The chassis keep running after the loss of one of two power feeds.
    Estimated load: 7.5 kW per chassis at most, GPUs included
```

| Option | Result |
| --- | --- |
| A. X-Series Direct | Fails R1: 20 servers at most |
| B. IFM 25G, VIC 15420 + 15422 | Fails R2 (25 Gbps per flow) and R3 (25 Gbps per host) |
| C. IFM 100G, VIC 15420 | Fails R2 only: 50 Gbps per fabric is enough for R3, but one flow stays at 25 Gbps |
| D. IFM 100G, VIC 15230, 4 links per IFM, X580p with X9516, Intersight, Grid | Meets all |

The sizing of option D:

```text
Slots        24 hosts + 1 X580p x 2 slots = 26  ->  26 / 8 = 3.25, 4 chassis
Uplinks      after a loss: 4 x 100 / 8 hosts    =  50 Gbps per host
             with 3 links: 3 x 100 / 8          =  37.5 Gbps, fails R3
Cables       4 chassis x 2 IFMs x 4 links       =  32 links of 100G,
             so 16 ports on each fabric interconnect
Power        7.5 kW, below 8.4 kW in Grid mode
```

Placement: the X580p in slots 1-2 and its two hosts in slots 3 and 4, each with the Gen5 X-Fabric card. The policy gives two GPUs to each host.

**What it costs.** Sixteen server ports on each fabric interconnect, before the uplinks and the storage ports. Six free slots remain in the fourth chassis, a reserve for growth.

**What remains exposed.** The two GPU hosts share one PCIe node: if it fails, both lose their GPUs. If the service must survive that failure, use two X580p nodes, each serving one host. And no redundancy inside a chassis replaces a second chassis: spread the members of a cluster over several.

| Failure | Effect |
| --- | --- |
| One IFM or one fabric interconnect | Half of the bandwidth, still 50 Gbps per host with option D |
| One link of an IFM | The port channel continues with less bandwidth |
| One power feed | None, in Grid mode and below 8.4 kW |
| One compute node | Its virtual machines restart on other hosts |
| The X580p | The servers that use its GPUs lose them |

<!-- section: key-points -->
## Key points

- IFMs extend external fabric interconnects. X-Series Direct puts them in the chassis, for up to 20 servers, with eight ports per side for every use.
- 25G IFM: 200 Gbps per fabric for the whole chassis. 100G IFM: up to 800 Gbps.
- Only the VIC 15230 with the 100G IFM carries a single flow above 25 Gbps. It also leaves the mezzanine slot for GPUs.
- Calculate the bandwidth per server after the loss of one fabric.
- X210c and X215c for most workloads, X410c when one system needs four sockets or up to 16 TB.
- X580p: two slots, four GPUs, up to two servers in the same half of the chassis, X9516 modules, Intersight only.
- Grid mode, 8.4 kW with six supplies, is the answer to the loss of a power feed.
