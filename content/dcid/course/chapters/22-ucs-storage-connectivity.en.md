The same servers, the same fabric interconnects, but other rules: in a storage network, fabrics A and B never meet, nothing fails over below the operating system, and the mode of the fabric interconnect decides whether an array can be attached at all. This chapter covers objectives 2.2.1 (bandwidth), 2.2.2 (Fibre Channel modes) and 2.2.3 (direct-attached storage). Chapter 21 covers the Ethernet side, chapters 33 and 34 the SAN itself, and chapter 35 the choice of a storage protocol.

<!-- section: connection-options | objectives: 2.2.3 -->
## Ways to reach storage from a UCS domain

| Option | Path | Meets | Limits |
| --- | --- | --- | --- |
| **SAN through Fibre Channel uplinks** | Fabric interconnects to MDS switches, then arrays | Several domains share arrays; growth; zoning in the SAN | A pair of SAN switches to buy and operate |
| **FCoE uplinks** | Fibre Channel and Ethernet on the same uplink cables | Fewer cables and ports | One link failure touches both kinds of traffic; an upstream switch that supports FCoE |
| **IP storage through the LAN** | Ordinary Ethernet uplinks | No storage-specific port; any distance in the LAN | Shares the uplinks with user traffic; QoS (chapter 32) |
| **Direct-attached storage** | Array cabled to the fabric interconnects | No SAN switch, short path | Only this domain reaches the array easily; uses fabric interconnect ports |

Cisco's [UCS Manager 4.3 guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_storage_management_overview-3_2.html) connects storage through northbound switches, and recommends direct attachment for small implementations. The criterion in a stem is usually **who shares the array**: one small domain, now and later, or several.

<!-- section: storage-bandwidth | objectives: 2.2.1 -->
## Bandwidth from the server to the SAN

Inside the domain, Fibre Channel travels as FCoE on the same links as Ethernet, from the adapter to the fabric interconnect. Only the uplinks are separate. So check three places, **per fabric**:

| Place | Shared with | Question |
| --- | --- | --- |
| Adapter and IFM links | All the Ethernet traffic of the chassis | Do LAN and storage together fit? |
| Fibre Channel uplinks | The other servers of the domain | Does one fabric carry the whole storage load? |
| Array ports | The other hosts of the array | Chapter 34 |

```text
Requirement: 32 servers in 4 chassis, 4 Gbps of storage each, also after the loss of a fabric
Nominal link speeds; storage needed on one fabric = 32 x 4 = 128 Gbps

Uplinks per fabric       Capacity     After one more link failure
4 x 32G FC               128 Gbps      96 Gbps
5 x 32G FC               160 Gbps     128 Gbps
3 x 64G FC               192 Gbps     128 Gbps

IFM links, one fabric, one chassis: 8 x 25 = 200 Gbps
Needed: storage 8 x 4 = 32  +  LAN 8 x 10 = 80  = 112 Gbps  -> fits
```

If the requirement is only "after the loss of a fabric", four links of 32G are enough. If one more link may fail at the same time, five are needed. Read which failures the stem combines.

**Port channel or individual uplinks.**

| | Individual uplinks | SAN port channel |
| --- | --- | --- |
| Spread of the load | Each vHBA is pinned to one uplink | Flows spread over the members |
| Loss of a link | Its vHBAs are pinned to another uplink and must log in again | The others carry on, no new pinning |
| Condition | An upstream switch with NPIV | Members of the same speed, and Cisco switches upstream: the guide excludes port channels with other vendors |

**How many members?** Up to 16 in a SAN port channel on the 6400, 6500 and 6600 Series. For the 9108 100G of X-Series Direct, the UCS Manager 6.0 pages give four or eight: design with four at most.

**No vPC on this side.** SAN uplinks don't support vPC as LAN uplinks do. A port channel goes from **one** fabric interconnect to **one** SAN switch of the same fabric. Spreading it over both SAN switches would join fabrics A and B.

**Ports are a budget.** Fibre Channel works only on unified ports. The 6652 and 6664 each have 16, which run either 16/32/64G Fibre Channel or 10/25/50G Ethernet. In X-Series Direct, only ports 1 and 2 of each 9108 accept Fibre Channel, by breakout. Each port given to storage is lost for servers or LAN uplinks.

> **Exam trap.** Adding uplinks doesn't help when the narrow place is the IFM. If all the chassis links are full, more Fibre Channel ports change nothing: add chassis links or a faster IFM.

<!-- section: fc-modes | objectives: 2.2.2 -->
## Fibre Channel end-host mode or switch mode

| | End-host mode (default) | Switch mode |
| --- | --- | --- |
| Role of the fabric interconnect | N Port Virtualization (NPV): presents the vHBAs to the SAN as hosts | A Fibre Channel switch |
| Needs upstream | A switch with NPIV | Nothing; a SAN with an upstream MDS is possible |
| Zoning | On the SAN switches | By UCS for direct-attached storage, or on the upstream switches |
| Fibre Channel storage ports | **Not valid** | Valid |
| SAN pin groups | Available; a pinned vHBA stays down if its uplink fails | Ignored |
| Operation | The SAN team keeps one place to manage; the domain adds no switch to the fabric | Another switch to operate, by the server team |

**Rule.** Stay in end-host mode unless an array is attached directly with Fibre Channel or FCoE. With only NPIV uplinks to an MDS, switch mode adds work and no benefit.

The Fibre Channel mode and the Ethernet mode are **two separate settings**. Direct-attached Fibre Channel storage requires Fibre Channel switch mode and doesn't require Ethernet switch mode. A domain can keep Ethernet end-host mode, with all its advantages (chapter 21).

Plan these consequences of switch mode:

- **Plan the change as a restart of the fabric interconnects.** The UCS Manager guide warns of 10 to 15 minutes of interruption if both reload together. The pages disagree on one case: a Cisco Intersight guide says that only the return to end-host mode restarts them. Decide before production.
- **VSAN numbers.** Some ranges don't work: 3040 to 4078 in switch mode, 3840 to 4079 in end-host mode with trunking or port channels. A number plan outside both ranges avoids a surprise.
- **One owner for zoning in each VSAN.** In Intersight, the VSAN scope expresses it: *Storage* lets the fabric interconnect zone; with *Storage and Uplink*, zones come from the upstream switches. UCS creates one zone for each pair of vHBA and storage port, or one zone per vHBA with several targets if the number of zones nears its limit.

In Intersight, both modes are in the *switch control* policy, and the ports in the *port* policy, of the domain profile.

> **Exam trap.** "The array is cabled to the fabric interconnects, the domain uses its default settings, and no path appears." Cabling isn't the cause: the default is end-host mode, in which storage ports aren't valid.

<!-- section: direct-attached | objectives: 2.2.3 -->
## Direct-attached storage: which port, which mode

| Port type | Storage | Fibre Channel mode | Ethernet mode |
| --- | --- | --- | --- |
| **Fibre Channel storage port** | Array with Fibre Channel ports | **Switch** | Independent |
| **FCoE storage port** | Array with FCoE ports, on an Ethernet port | **Switch** | Not stated by the guide |
| **Appliance port** | NFS and other IP storage | Independent | **End-host** |
| **Unified storage port** | Appliance and FCoE storage on one port | **Switch** | End-host, for its appliance part |

The FCoE storage port is a UCS Manager role. The Intersight port policy lists Fibre Channel storage, appliance and FCoE *uplink* roles, but no FCoE storage role: for a new domain managed by Intersight, choose one of the listed roles.

**Fibre Channel storage ports.** Connect **each array controller to both fabric interconnects**. Then the loss of a fabric interconnect or of a controller leaves a path. On the host, one vHBA per fabric and multipathing software do the rest: a vHBA has no fabric failover.

**Appliance ports** look like simple Ethernet ports, but bring their own rules:

- **No vPC toward the array.** A port channel from a controller goes to one fabric interconnect. Redundancy comes from the array, which moves its address to another controller or port.
- **One VLAN per protocol**, tagged by the array (trunk mode). Use access mode if the array can't tag.
- **The storage VLAN must exist on an uplink.** Appliance ports are pinned like vNICs. If no uplink carries the VLAN, the port stays down.
- **By default, a pinned uplink that fails shuts the appliance port.** A LAN failure then becomes a storage failure, although servers and array are on the same fabric interconnect. In the network control policy of the port, the action on uplink failure decides this: *Warning* keeps the port up.
- **Traffic may need the upstream switches.** Suppose the array is active only on fabric A. Servers active on fabric B reach it through the upstream network, because the fabric interconnects have no data link. The storage VLAN must be allowed there.
- **Scale.** The UCS Manager 6.0 pages disagree on the number of appliance ports for each fabric interconnect: four in the storage guide, 16 in the configuration limits (8 on the 9108 100G). Check the release before you plan more than four. Cisco presents this design for small to medium deployments.

> **Exam trap.** The modes are opposite. Fibre Channel storage needs *Fibre Channel* **switch** mode; an appliance port needs *Ethernet* **end-host** mode. A domain that has both uses exactly this combination: one doesn't exclude the other.

<!-- section: decision | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Decision table

| Requirement in the stem | Choice |
| --- | --- |
| Three UCS domains share two arrays | Fibre Channel uplinks to a SAN, end-host mode |
| One domain, one Fibre Channel array, no SAN switch | Storage ports, Fibre Channel switch mode |
| One domain, a small NFS array, no storage switch | Appliance ports, Ethernet end-host mode |
| The SAN team keeps all the zoning | End-host mode |
| A link failure must not make servers log in again | SAN port channel to a Cisco switch |
| Storage must survive the loss of all LAN uplinks | Fibre Channel, or appliance ports with *Warning* and the array active on both fabrics |

<!-- section: worked-example | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Worked example: a food manufacturer

**Requirements.** One domain of 16 servers in a factory. (a) The servers start from a Fibre Channel array with two controllers, used by this domain only, and no switch may be added. (b) An NFS array is also attached to the domain. (c) 6 Gbps of Fibre Channel per server must remain after the loss of a fabric interconnect or of a controller. (d) Bare-metal servers rely on fabric failover for the LAN.

**Calculation.** 16 × 6 = 96 Gbps.

| Option | a | b | c | d |
| --- | --- | --- | --- | --- |
| 1. Both modes at their default (end-host) | **No**: storage ports not valid | Yes | – | Yes |
| 2. Fibre Channel end-host mode with two MDS switches | **No**: adds switches | Yes | Yes | Yes |
| 3. Both modes set to switch | Yes | **No**: appliance ports | Yes | **No** |
| 4. Fibre Channel switch mode, Ethernet end-host mode, controller 1 on A and controller 2 on B, 2 × 32G each | Yes | Yes | **No**: 64 Gbps remain | Yes |
| **5. Same modes, each controller on both fabric interconnects with 2 × 32G to each** | Yes | Yes | Yes | Yes |

**Failure test of option 5.** Eight links of 32G. Loss of a fabric interconnect: 4 × 32 = 128 Gbps. Loss of a controller: also 4 × 32 = 128 Gbps. Both exceed 96.

**Cost.** Four unified ports on each fabric interconnect, zoning operated in UCS, and a limit accepted from the start: if a second domain needs this array, the design must move to a SAN.

<!-- section: key-points -->
## Key points

- Inside the domain, storage and LAN share the adapter and IFM links. Size each fabric for the whole storage load.
- SAN uplinks: no vPC; one port channel per fabric interconnect, to one SAN switch, never across fabrics A and B.
- Fibre Channel end-host mode is NPV, the default, and needs NPIV upstream. Switch mode is for direct-attached Fibre Channel or FCoE storage.
- Fibre Channel and Ethernet modes are separate. Appliance ports need Ethernet end-host mode.
- vHBAs have no fabric failover: one per fabric, multipathing on the host, each controller on both fabric interconnects.
- Appliance ports: no vPC, storage VLAN on an uplink, down by default when the pinned uplink fails.
- Direct attachment suits one small domain; shared arrays call for a SAN.

Sources: [SAN Ports and Port Channels, UCS Manager 6.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html), [Direct Attached Storage, UCS Manager 6.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-direct-attached-storage.html), [Configuration Limits, UCS Manager 6.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Configuration-Limits/6-0/b_ucs_configuration_limits_6_0.html), [Appliance Port Connectivity](https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-5100-series-blade-server-chassis/116075-ucs-app-connectivity-tshoot-00.html), [Intersight Storage Best Practices](https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/intersight-best-practice-config-guide.html).
