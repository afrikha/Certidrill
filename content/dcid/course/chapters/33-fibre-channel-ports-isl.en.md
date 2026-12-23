A storage network is simple while every host and every array fit on one switch per fabric. When they don't, three questions appear: which role each port plays, how the switches are arranged, and how the inter-switch links (ISLs) are built. This chapter covers objectives 3.3.1 (port types) and 3.3.2 (ISLs). Chapter 34 sizes oversubscription, buffer credits and distance, and chapter 22 covers the Fibre Channel modes of the fabric interconnects.

<!-- section: port-types | objectives: 3.3.1 -->
## Port types: what is at the other end?

The neighbor decides the port type.

| Port | Faces | Design meaning |
| --- | --- | --- |
| **N** | A switch | The port of a host adapter or of an array. Not a switch port |
| **F** | One N port, or an NP port | The edge of the fabric: a device logs in here |
| **E** | An E port of another switch | An ISL: the two switches form one fabric |
| **TE** | Another TE port | An ISL that carries several VSANs, each frame tagged. Trunk mode is *on* at one end, *on* or *auto* at the other; otherwise the ISL stays an E port with one VSAN |
| **NP** | An F port of a core switch with NPIV | The uplink of a switch in NPV mode: it looks like a host to the core |
| **TF, TNP** | Each other | The same uplink with several VSANs |
| **SD** | An analyzer | The destination of a SPAN session: carries no storage traffic |

FL ports, for arbitrated loops, aren't a choice for a new design.

An array never faces an E port, and an NPV switch never has one: Cisco lists only F, NP and SD ports for that mode.

**Automatic or fixed mode.** The default mode of an MDS interface is *auto*, which can become F, FL, E, TE or TF according to the neighbor.

| | Auto | Fixed mode |
| --- | --- | --- |
| Meets | Quick installation, unknown neighbor | A port that can only do what the design says |
| Risk | A switch connected by mistake to a host port can negotiate an ISL and join the fabric | A wrong plan keeps the link down |

If "nobody can extend the fabric from a server rack", fix **F** on host and array ports, and E on ISLs. The MDS can also use F as the default mode of the whole switch: the ISL ports must then be set to E.

> **Exam trap.** The port that faces an NPV switch is an **F** port, not an E port. No ISL exists there, so the edge switch takes no domain ID and no part in the routing of the fabric.

<!-- section: topologies | objectives: 3.3.2 -->
## Arrange the switches

| Topology | Meets | Limits and cost |
| --- | --- | --- |
| **One switch or director per fabric** | No ISL, no ISL oversubscription, one place to operate | Ends with the ports of the chassis |
| **Core-edge** | Hosts at the edge, arrays at the core: each host is one hop from its storage. Add an edge switch without touching the others | ISL ports on both sides; the core must have free ports |
| **Edge-core-edge** | More ports for hosts **and** for arrays, on their own edge switches | Two hops; two sets of ISLs to size |
| **Full mesh** | A direct link between all switches | *n* × (*n* − 1) / 2 connections; each new switch touches all the others |

Cisco's SAN design paper recommends **core-edge** as the first model to consider when one device can't hold the ports. All the traffic runs between the edge and the core, which makes the ISLs easy to size. One exception: two arrays on two cores of the same fabric replicate through an edge switch, in two hops. An ISL between these two cores gives them one hop.

Compare the ISL cost of six switches, with four links for each connection:

```text
Full mesh:              6 x 5 / 2 = 15 connections x 4 links = 60 links = 120 ports
Core-edge (1 + 5):      5 connections x 4 links = 20 links = 40 ports
```

**Two fabrics, always.** Fabric A and fabric B share no switch and **no ISL**. An ISL between them would merge two fabrics into one: a wrong zone set or a disruptive restart could then reach every path. Two VSANs on the same switches aren't enough: Cisco's paper says that logical segmentation doesn't give the availability of two physical fabrics.

<!-- section: edge-switch-npv | objectives: 3.3.1, 3.3.2 -->
## Edge switch: ISL or NPV uplink

| | Edge in switch mode (E or TE ports) | Edge in NPV mode (NP or TNP ports) |
| --- | --- | --- |
| Domain ID | One per switch and per VSAN | None |
| Zoning and fabric services | Take part in the fabric | On the core only |
| Local traffic | Switched locally | Always goes to the core: no local switching |
| Loss of one uplink | Other paths continue | On individual links, the hosts of this link are logged out and must log in again |

The weak point of NPV is the individual uplink, because each server is assigned to one NP link. Cisco recommends an **F port channel** between the NPV switch and the core: the loss of a member then doesn't log anyone out.

Three more consequences:

- Enabling NPV **erases the configuration** and restarts the switch. Loop devices aren't supported.
- A new uplink doesn't relieve the others: hosts that are already logged in aren't moved automatically.
- A **traffic map** reserves uplinks for chosen server ports, for example for backup servers.

The core needs **NPIV**, which lets several devices log in through one F port. A host that gives each virtual machine its own WWPN needs it too.

A UCS fabric interconnect in Fibre Channel end-host mode is this case: its uplinks end on F or TF ports of the MDS.

<!-- section: isl-options | objectives: 3.3.2 -->
## Separate ISLs or a port channel

| | Separate ISLs, equal cost | SAN port channel |
| --- | --- | --- |
| Seen by FSPF, the routing protocol | Several paths, up to 16 of equal cost | **One** logical link |
| Loss of a link | FSPF computes the routes again | No route change: the other members carry the traffic |
| Limit | 16 paths | 16 members, with the same speed |
| Conditions | None | Same switch at each end, compatible parameters |

Choose the port channel between two switches. Equal-cost paths are still useful **between different switches**, for example from an edge to two cores of the same fabric.

Three rules make the port channel useful:

- **Spread the members.** Use at least two links on two line cards. Members on one card or one ASIC add bandwidth but no protection against the loss of that hardware. Members can also have clearly different lengths, so half of them can follow another fiber route.
- **Active mode.** Both ends negotiate, and a repaired link returns without manual action. The 9.x guide gives it as the default since 8.4(1).
- **Fast members.** By default, one exchange stays on one member, so a member slower than the devices can fill up while the others are idle. Cisco recommends ISLs of a similar or higher speed than the links of the end devices.

```text
Hosts and arrays at 64G, needed between two switches: 256 Gbps

8 x 32G = 256 Gbps    total correct, but one large exchange can fill a 32G member
4 x 64G = 256 Gbps    same total, members as fast as the devices, half the ports
```

**Above 128 Gbps, look at the route cost.** The guide warns that the default FSPF costs become inefficient for large port channels, above 128 Gbps in total: the best path may not be chosen. The *FSPF cost multiplier* corrects this, with the **same value on every switch** of the fabric.

**In-order delivery** is disabled by default. Enable it, for a VSAN or the whole switch, only for devices that can't accept frames out of order: it delays the recovery after a failure.

> **Exam trap.** A SAN port channel ends on **one** switch. To use two cores, build one port channel to each.

<!-- section: vsan-trunking | objectives: 3.3.1, 3.3.2 -->
## Several VSANs: share or separate the ISLs

| Option | Meets | Fails when the stem says |
| --- | --- | --- |
| **One trunk (TE) port channel for all VSANs** | Fewest ports; any VSAN can use idle bandwidth | "Backup must never take bandwidth from production", unless QoS is added (chapter 32) |
| **One port channel per group of VSANs** | Each group has its own bandwidth and failure | "Use as few ISL ports as possible" |

A trunk isolates fabric **services**: a zoning error in one VSAN stays in this VSAN. It doesn't isolate **bandwidth**. A VSAN crosses the ISL only if it is active and allowed at **both** ends: keep the allowed list to the VSANs that the other switch needs. Toward a switch of another vendor, an E port never trunks: plan one ISL for each VSAN.

> **Exam trap.** Trunking and port channels answer different needs. "Several VSANs on the link" is trunking. "More bandwidth, and no route change when a link fails" is a port channel. Both together: a port channel of TE ports.

<!-- section: decision | objectives: 3.3.1, 3.3.2 -->
## Decision table

| Requirement in the stem | Choice |
| --- | --- |
| Ports for all devices exist in one director per fabric | No ISL |
| Growth by racks of servers, arrays don't move | Core-edge |
| Thousands of ports, with arrays on several switches | Edge-core-edge |
| Many small edge switches, few domain IDs | NPV mode with an F port channel |
| A failed link must not change the routes | Port channel |
| A failed line card must leave bandwidth | Members on several cards |
| Several VSANs on the same cables | TE ports (TF and TNP toward an NPV switch) |
| Nobody can add a switch from a server rack | Host ports fixed to F mode |

<!-- section: worked-example | objectives: 3.3.1, 3.3.2 -->
## Worked example: an insurance company

**Requirements, for each of the two fabrics.**

- (a) 160 hosts today on two edge switches of 96 ports (80 hosts each), 320 in two years, without moving an array or changing the existing ISLs.
- (b) 16 array ports of 64G on one director.
- (c) The loss of **one line card of the director** must leave 4 Gbps for each host of an edge switch.
- (d) The loss of one link must not make FSPF compute new routes, nor force hosts to log in again.
- (e) Host adapters have 32G ports. No member of a bundle may be slower than a host.

**Calculation.** 80 × 4 = 320 Gbps for each edge switch, after the loss of a card.

| Option, from each edge switch to the director | a | c | d | e |
| --- | --- | --- | --- | --- |
| 1. Full mesh, arrays spread over all switches, port channels | **No**: new ISLs on the existing switches, arrays move | – | Yes | Yes |
| 2. Ten separate ISLs of 64G on two cards | Yes | Yes | **No** | Yes |
| 3. Port channel of 10 × 64G on one card | Yes | **No**: 0 Gbps | Yes | Yes |
| 4. Port channel of 8 × 64G on two cards | Yes | **No**: 256 Gbps | Yes | Yes |
| 5. Port channel of 16 × 16G on two cards | Yes | **No**: 128 Gbps | Yes | **No** |
| **6. Port channel of 10 × 64G, five on each of two cards** | Yes | Yes: 320 Gbps | Yes | Yes |

**Ports.** Edge switch: 80 + 10 = 90 of 96. Director today: 2 × 10 + 16 = 36. In two years, with four edge switches: 4 × 10 + 16 = 56, so two cards of 48 ports are enough.

**Variant.** NPV mode on the edge switches also meets every requirement, if the uplinks are an F port channel. Choose it if the company wants zoning and domain IDs on the director only. With individual NP uplinks, it fails (d).

**Cost.** Twenty ISL ports for each edge switch, ten at each end.

<!-- section: key-points -->
## Key points

- The neighbor decides the port type: F toward a device or an NPV switch, E between switches, NP from an NPV switch to the core. T means several VSANs.
- Auto mode can create an ISL that nobody planned. Fix the mode of host ports.
- One director per fabric if the ports fit, core-edge next. Never an ISL between fabric A and fabric B.
- NPV saves domain IDs but has no local switching. Use an F port channel, or a failed uplink logs its hosts out.
- A port channel is one link for FSPF: up to 16 members of the same speed, in active mode, on several line cards.
- Members at least as fast as the devices. Count the bandwidth that remains after the loss of a card.
- A trunk separates fabric services, not bandwidth.

Sources: [MDS 9.x, interfaces](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interfaces.html), [MDS 9.x, port channels](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_portchannels.html), [MDS 9.x, NPV](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html), [MDS 9.x, trunking](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_trunking.html), [MDS 9.x, FSPF](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_fc_routing_services.html), [Design a reliable and highly available Fibre Channel SAN](https://www.cisco.com/c/dam/en/us/td/docs/dcn/whitepapers/design-a-reliable-and-highly-available-fibre-channel.pdf), [Slow-drain detection white paper](https://www.cisco.com/c/dam/en/us/products/collateral/storage-networking/mds-9700-series-multilayer-directors/whitepaper-c11-737315.pdf).
