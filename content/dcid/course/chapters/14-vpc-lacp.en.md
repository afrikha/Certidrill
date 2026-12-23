A virtual port channel (vPC) lets a server, a firewall or a switch build **one port channel to two Nexus switches**. All links forward, and the loss of a link or of a switch leaves a working path. The design questions are: how to attach each device, what each failure does to it, how large the peer link must be, and when it can disappear. Chapter 15 compares vPC with the other Layer 2 designs.

<!-- section: requirements | objectives: 1.3.5 -->
## What vPC brings and what it costs

| Requirement | What vPC offers | Limit to check |
| --- | --- | --- |
| Use every uplink | No port blocked by spanning tree | One flow is hashed to one member link |
| Survive the loss of a switch | The other peer carries the traffic | It must have the capacity |
| Keep faults separate | Each peer runs its own control plane | The two configurations must stay consistent |
| Two active default gateways | HSRP or VRRP forwards on both peers | Only the active router answers ARP |
| Attach any device | It only needs LACP or a static bundle | No protection for a device with one link |

A vPC domain holds **exactly two** switches, and a switch belongs to **one** domain. A requirement such as "the server must stay connected after the loss of two leaf switches" therefore excludes vPC.

vPCs can be stacked. In a **double-sided** vPC, an access pair connects to an aggregation pair, and all the links between them form a single vPC. The two domains need **different domain IDs**, because the ID is used in the LACP system identity: with the same ID, the vPC between the pairs flaps.

<!-- section: lacp-choice | objectives: 1.3.5 -->
## LACP or a static port channel

| | LACP | Static (`mode on`) |
| --- | --- | --- |
| Negotiation | Yes, `active` on both sides recommended | None |
| Link moved by mistake to another device | Detected: the port doesn't join the bundle | **Not detected**: traffic can be lost or looped |
| Minimum number of links | Can be required (`lacp min-links`) | Not available |
| Use it when | Always, if the device supports it | The device has no LACP |

Three design consequences follow:

- **Bandwidth per flow.** Each flow uses one member. Four 25G links carry many flows at 100 Gb/s in total, but one backup stream never exceeds 25 Gb/s. A larger flow needs a faster port, not more links. The vPC guide recommends a hash on IP addresses, Layer 4 ports and VLAN, so that the sessions between two hosts spread.
- **Minimum links.** With `min-links`, a bundle that has lost too many members goes down. This helps only if another path exists.
- **Servers that boot from the network.** By default, NX-OS suspends a port that receives no LACP packet (`lacp suspend-individual`). A server that starts before its operating system runs LACP can't boot. Plan this exception for these ports only.

> **Exam trap.** "The team wants to detect miscabling between racks" excludes a static bundle, even if both ends are set to `on` and the links are up. A static bundle checks nothing.

<!-- section: peer-link-keepalive | objectives: 1.3.5 -->
## Peer link and keepalive: sizing and separation

The **peer link** synchronizes the peers and carries flooded traffic. In steady state, unicast traffic leaves by a local port and rarely crosses it. It carries data in three cases: a member port is down on one side, a device is attached to one peer only, or multicast is copied to the other peer.

Size it for a failure, not for the normal state:

```text
Traffic that can't be delivered locally (worst case)
  Single-attached devices on one peer    8 x 10 Gb/s   =  80 Gb/s
  One downstream vPC leg of 100G down                  = 100 Gb/s
  Total                                                = 180 Gb/s
Peer link of n x 100G, after the loss of one member: (n - 1) x 100 >= 180
  n = 2 -> 100 Gb/s  not enough
  n = 3 -> 200 Gb/s  enough: 3 links of 100G on each peer
```

Cisco asks for at least two links of 10 Gb/s or more, and for different modules when the chassis has several.

The **peer keepalive** answers one question when the peer link is lost: is the other peer alive? It needs almost no bandwidth, but it needs a **path that doesn't fail with the peer link**. The management network (its VRF is the NX-OS default) or a dedicated routed link fits; a VLAN of the peer link doesn't. With two supervisors per chassis, connect the `mgmt0` ports through a switch, not back to back: only the port of the active supervisor works.

Size the uplinks too. A pair with four 100G uplinks per switch offers 800 Gb/s, and a peak of 360 Gb/s looks comfortable. After the loss of one switch, 400 Gb/s remain and the load is 90 %. If the requirement is "at most 75 % after a failure", each switch needs five uplinks: 360 / 500 = 72 %.

<!-- section: failures-orphans | objectives: 1.3.5 -->
## Failures and orphan ports

An **orphan port** connects a device attached to a single peer and carries a vPC VLAN.

| Failure | Dual-attached device | Orphan device |
| --- | --- | --- |
| One member link | Flows move to the other links; some traffic crosses the peer link | Not concerned |
| One vPC switch | Served by the other peer | **Lost** if it is on the failed switch |
| Peer link, keepalive still up | The **secondary** suspends its vPC ports and its vPC VLAN interfaces; the primary carries all | **Isolated** if it is on the secondary |
| Keepalive only | No effect: repair it quickly | No effect |
| Keepalive, then peer link | **Dual-active**: both peers act as primary, without synchronization; new flows can suffer | Same |
| Peer link, then the primary switch | Outage until the secondary misses three keepalives and takes over with **auto-recovery**; without it, the vPCs stay down | Same |
| Both switches, only one returns | Its vPCs stay down, unless auto-recovery is configured (240 s by default) | Same |

Auto-recovery is **off by default** on Nexus 9000. Plan it on both peers. Also plan the delay that keeps the vPC ports of a restarted peer down until its routing has converged (`delay restore`): without it, the peer attracts traffic that it can't yet route. The roles aren't preemptive: a primary that returns becomes operational secondary.

For a device with a single link, the vPC design guide gives an order of preference:

1. Connect it to an **access switch that is itself attached by vPC**.
2. Connect it in a **VLAN that isn't a vPC VLAN**, with a separate trunk between the peers for these VLANs.
3. Connect it in a vPC VLAN, on the **primary** peer. After a failover, the "primary" may be the other switch: this is the weakest choice.

**Active/standby devices** (a pair of firewalls, for example) are single-attached on each peer. If the peer link fails, the port on the secondary stays up by default, but it leads nowhere, and the device sees no reason to switch. `vpc orphan-ports suspend` shuts this port together with the vPC ports, so the device moves to its link on the primary.

> **Exam trap.** `vpc orphan-ports suspend` helps a device that has **another link** to the primary. For a server with a single cable on the secondary, it only makes the isolation visible.

<!-- section: layer3 | objectives: 1.3.5 -->
## Gateways and routers on a vPC pair

With HSRP or VRRP, both peers forward the traffic sent to the virtual MAC address. Two older habits are therefore harmful:

- **Aggressive timers** bring no gain, since both peers already forward. Keep the defaults.
- **HSRP tracking of the uplinks** is discouraged. When it acts, the peer sends its frames across the peer link, and the loop-avoidance rule then forbids the other peer to send them out of a vPC. Use a **routed link between the peers** as a backup path instead.

Don't confuse this with **vPC object tracking**. That feature suspends the vPC ports of the primary when the objects that it follows fail, for example when a module holds both the uplinks and the peer link. All traffic then moves to the secondary.

To connect a **router or a routed firewall**, the first choice is a separate point-to-point Layer 3 link to each peer: equal-cost paths, no dependence on the peer link, no VLAN. Routing adjacencies over a vPC are possible on Nexus 9000 with `layer3 peer-router`, for **unicast only**.

> **Exam trap.** "The routers also run multicast with the pair" excludes a peering over the vPC: use Layer 3 links.

<!-- section: fabric-peering | objectives: 1.3.5 -->
## Physical peer link or vPC fabric peering

In a VXLAN EVPN fabric, the two leaf switches already reach each other through the spines. **vPC fabric peering** uses this path as a *virtual peer link* and frees the physical ports.

| | Physical peer link | vPC fabric peering |
| --- | --- | --- |
| Ports | At least two fast ports per switch | None between the peers |
| Dependence | Direct cables | Fabric uplinks and spines |
| Where | Any vPC pair | Leaf pair of a VXLAN fabric, on supported Nexus 9300 models; not Nexus 9500 |
| Orphan hosts | Reached through the shared address of the pair | Advertised with the **own address** of their switch: a direct path |
| Quality of service | Not needed between the peers | Spines must protect the peering traffic (DSCP 56 by default) in a priority queue |
| Multi-Site border gateway | Possible | **Not supported** |
| Scale | The pair counts as one VTEP | The pair counts as **three** VTEPs |

Other limits decide some questions. Uplinks must be routed physical ports or routed port channels, not VLAN interfaces or subinterfaces. Every VLAN that crosses the peering needs a VXLAN segment. Moving an existing pair to fabric peering is disruptive and needs a maintenance window. Since NX-OS 10.6(1)F, auto-recovery needs a working fabric uplink.

Choose fabric peering when ports are scarce or many hosts are single-attached. Keep the physical link outside a VXLAN fabric and on vPC border gateways.

<!-- section: worked-example | objectives: 1.3.5 -->
## Worked example: attaching a mixed rack

A hospital equips a rack with two leaf switches of a VXLAN EVPN fabric. All devices share the server VLANs.

```text
R1  30 servers, 2 x 25G each, LACP available: use both links
R2  2 firewalls, active/standby, one cable each to a different leaf
R3  A failure of the link between the leaves must not isolate the active firewall
R4  Each leaf has 6 uplink-speed ports; 5 are needed for uplinks
R5  Cabling errors must be detected
```

| Option | Verdict |
| --- | --- |
| Static bundles, physical peer link of 2 ports | Fails R5 (no detection) and R4 (5 + 2 = 7 ports) |
| LACP vPC, physical peer link of 1 port | Fits in R4; fails R3: the loss of this cable isolates the firewall on the secondary |
| Active/standby network cards on the servers | Fails R1: one link of each server is idle |
| **LACP vPC, fabric peering, orphan-port suspend on the firewall ports** | Meets all five |

For R3, there is no direct link left to lose: the leaves reach each other through every spine. Cisco also asks for orphan-port suspend on both peers, to avoid a disruption when the VXLAN interface of a leaf fails. Before the choice is final, check that the leaf model supports fabric peering and that the pair isn't a border gateway.

<!-- section: key-points -->
## Key points

- vPC: two switches per domain, all links active, separate control planes. Stacked pairs need different domain IDs.
- LACP `active` on both sides detects miscabling; a static bundle doesn't. One flow never exceeds one member link.
- Size the peer link for single-attached devices and failed legs, after the loss of one member. Size the uplinks for the loss of one switch.
- The keepalive needs a path that doesn't share the fate of the peer link. Losing it first and the peer link next gives a dual-active pair.
- Peer link down: the secondary suspends its vPC ports and VLAN interfaces, and its orphan devices are isolated.
- Orphan-port suspend serves active/standby devices. A single-cable device belongs behind a vPC-attached access switch.
- Routers: point-to-point Layer 3 links first; peering over a vPC is for unicast only.
- Fabric peering frees ports in a VXLAN fabric, but excludes border gateways and depends on the uplinks.
- Auto-recovery is off by default on Nexus 9000.
