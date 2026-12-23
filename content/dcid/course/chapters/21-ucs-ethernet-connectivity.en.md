A UCS domain is two fabrics, A and B, that meet only in the server and in the upstream network. Good designs respect this: each fabric can carry the critical load alone, and the network above doesn't mistake the fabric interconnects for ordinary switches. This chapter covers objectives 2.1.1 (redundancy), 2.1.2 (bandwidth) and 2.1.3 (Ethernet modes). Chapter 22 covers storage and the Fibre Channel modes; chapter 23 covers fabric failover in service profiles.

<!-- section: redundancy-layers | objectives: 2.1.1 -->
## Redundancy, layer by layer

Follow the path from a server to the LAN:

```text
Server VIC --- IFM A --- Fabric interconnect A --- uplinks --- Upstream switch 1
          \--- IFM B --- Fabric interconnect B --- uplinks --- Upstream switch 2
```

| Element lost | What takes over | Design condition |
| --- | --- | --- |
| One link from chassis to fabric interconnect | The other links of the port channel | Enough links left for the load |
| One intelligent fabric module (IFM), or one fabric interconnect | The other fabric | Each server has a path on both, and **each fabric can carry the load** |
| One uplink | Other uplinks of the same fabric interconnect | Port channel, or dynamic pinning |
| One upstream switch | The other one | Uplinks of each fabric interconnect spread over both switches |
| All the uplinks of one fabric interconnect | The other fabric | The server's interface must go down, so that the server notices |

Two properties explain most of the wrong answers:

- **The two fabric interconnects are independent for data.** The links between them carry management of the pair, not server traffic. When a server active on A talks to a server active on B, the frame goes up through an upstream switch and down again. Put chatty flows, such as live migration, on the same fabric.
- **They aren't vPC peers.** Cisco states that vPC isn't supported on the fabric interconnects. Nothing can build one LACP port channel with a leg on each: not a server, not a storage array. The *upstream* switches can form a vPC pair; that is another matter.

A server therefore uses both fabrics in one of two ways:

| Method | How | Fits | Limit |
| --- | --- | --- | --- |
| **Two vNICs, teaming in the operating system** | One vNIC per fabric, no LACP between them | Hypervisors; use of both fabrics at once | Must be configured in each system |
| **One vNIC with fabric failover** | The adapter moves the vNIC to the other fabric | Bare-metal systems without teaming software | Ethernet end-host mode only; one fabric at a time per vNIC |

**Planned maintenance.** In UCS Manager, *fabric evacuation* stops the server traffic through the subordinate fabric interconnect before an upgrade. It doesn't cover rack servers connected directly to the fabric interconnects.

> **Exam trap.** *Action on Uplink Fail* decides what happens when a fabric interconnect loses its last uplink. **Link Down**, the default, brings the vNIC down, so failover starts. **Warning** keeps it up: servers of this fabric still reach each other, but traffic to the LAN is lost without failover.

<!-- section: uplinks | objectives: 2.1.1, 2.1.2 -->
## Connecting the uplinks

In end-host mode each vNIC is **pinned** to one uplink, a port or a port channel. This gives three designs:

| Uplinks of each fabric interconnect | Loss of an uplink or an upstream switch | Verdict |
| --- | --- | --- |
| Individual links to two switches | Its vNICs are pinned again to another uplink, with a short interruption; load per link is uneven | Works with any pair of switches |
| Port channel to **one** switch | Loss of that switch empties the whole fabric | Avoid: one switch failure costs half of the domain |
| **Port channel to a vPC pair** | Remaining members carry the traffic, no new pinning | Recommended |

The last design uses one port channel per fabric interconnect, each with members to both switches. It needs a vPC pair upstream and free ports on both.

**Pin groups.** Static pinning sends chosen vNICs to a named uplink. It gives a predictable path, but if that uplink fails, the vNIC isn't pinned again and stays down. Dynamic pinning is Cisco's recommendation. When a pin group is required, choose a port channel as its target.

**Disjoint Layer 2 networks.** Production and backup, or two customers, may use upstream networks that never meet. End-host mode supports this: assign each VLAN to the uplinks of its own network. The rules cost ports and vNICs:

- A VLAN belongs to only one of the networks: no overlap.
- A vNIC reaches **one** network. A server that needs both has a pair of vNICs for each.
- Configure the same VLANs on both fabric interconnects.
- With dynamic pinning, a vNIC goes down if no uplink carries all its VLANs. With a pin group, only the traffic of the missing VLAN is dropped.
- VLAN 1 stays on all the uplinks and can't be assigned to one network: no vNIC should use it.

**Agree with the LAN team.** The upstream switch ports should be spanning tree edge ports. The LACP rate sets the timeout of a silent member: 3 seconds with *Fast*, 90 with *Normal*. MACsec on the uplinks needs end-host mode and a model that supports it.

In Intersight, the port policy, Ethernet network groups and pin groups of the domain profile express the same choices.

<!-- section: bandwidth | objectives: 2.1.2 -->
## Bandwidth and oversubscription

Oversubscription is the bandwidth that the lower side can offer divided by the bandwidth toward the upper side. Compute it **per fabric** and at **each** stage.

```text
One X9508 chassis, 8 compute nodes, values for ONE fabric
  Adapter of a node toward this fabric    2 x 25 Gbps =  50 Gbps
  All nodes                               8 x 50      = 400 Gbps
  IFM 25G toward the fabric interconnect  8 x 25      = 200 Gbps   -> 400 / 200 = 2:1

Four such chassis on the same fabric interconnect
  From the chassis                        4 x 200     = 800 Gbps
  Uplinks to the LAN                      2 x 100     = 200 Gbps   -> 800 / 200 = 4:1

End to end, node to LAN                   1600 / 200  = 8:1 (= 2 x 4)
```

Then ask the question that decides: **what is left after a failure?**

| State | Uplink bandwidth of the domain | For each of the 32 servers |
| --- | --- | --- |
| Normal, both fabrics active | 400 Gbps | 12.5 Gbps |
| One fabric interconnect lost | 200 Gbps | 6.25 Gbps |
| One upstream switch lost, port channels to both switches | 2 × 100 = 200 Gbps | 6.25 Gbps |

If the requirement is 10 Gbps per server after the loss of a fabric interconnect, each fabric needs 320 Gbps, so four 100G uplinks. The normal state never shows the problem.

Where to act when the ratio is too high:

| Bottleneck | Action | Cost |
| --- | --- | --- |
| Chassis to fabric interconnect | More IFM links (from 1 to 8 in the port channel), or the 100G IFM: 8 × 100 Gbps per module | Server ports on each fabric interconnect; compatible interconnects |
| Fabric interconnect to LAN | More or faster uplinks | Ports on both sides |
| Between servers of both fabrics | Place the group on one fabric | That fabric carries more |

Two limits must be remembered:

- **A port channel shares flows, not packets.** One flow uses one member. Eight links of 25 Gbps don't give a 40 Gbps flow. That requirement needs a faster link.
- **Storage shares these links.** Fibre Channel and Ethernet storage use the same IFM links as the LAN (chapter 22). Add both loads before you compare with the capacity.

On the 6536 and on the 9108 100G of X-Series Direct, the links toward the chassis always form a port channel. Choose this mode wherever there is a choice: Cisco recommends it for redundancy and bandwidth.

> **Exam trap.** Two active fabrics of 200 Gbps are often presented as "400 Gbps available". For a requirement that must hold during a failure, count **one** fabric.

<!-- section: ethernet-modes | objectives: 2.1.3 -->
## End-host mode or switch mode

The Ethernet mode decides how the fabric interconnect behaves toward the upstream network. It is separate from the Fibre Channel mode.

| | End-host mode (default) | Switch mode |
| --- | --- | --- |
| Seen by the network as | One host with many addresses | A switch |
| Spanning tree | None; loops avoided by forwarding rules | Runs on the uplinks (PVST+); its parameters, such as the bridge priority, can't be tuned |
| Uplinks | **All active** | Some blocked by spanning tree |
| Unknown unicast | Not flooded | Flooded |
| Fabric failover, disjoint Layer 2, pin groups | Available | **Not available** |
| Appliance ports (direct-attached IP storage) | Yes | The X-Series Direct guide requires end-host mode |
| Failure domain | Stops at the uplinks | The domain joins the spanning tree of the LAN |

Switch mode answers only a few requirements:

| Requirement | Why end-host mode doesn't fit |
| --- | --- |
| Fabric interconnects connected **directly to a pair of HSRP or VRRP routers** | The active gateway may be behind the other uplink. End-host mode works only with static pinning; Cisco's paper recommends switch mode for the best path |
| An application that depends on flooding of unknown unicast, such as Microsoft NLB in unicast mode | Those frames are dropped |

Before you accept switch mode, look for a way to remove the need: a pair of Layer 2 switches between the fabric interconnects and the routers, or another load-balancing method for the application.

**A change of mode restarts the fabric interconnects.** Decide before production, or plan an interruption. In Intersight, the mode is in the *switch control* policy of the domain profile.

> **Exam trap.** "We need spanning tree for redundant uplinks" is a false reason for switch mode. End-host mode keeps all uplinks active without spanning tree. Switch mode blocks some of them and removes fabric failover.

<!-- section: worked-example | objectives: 2.1.1, 2.1.2, 2.1.3 -->
## Worked example: an insurance company

**Requirements.** A new domain has 32 servers. (a) Each server keeps 10 Gbps toward the LAN when a fabric interconnect is lost. (b) The loss of one upstream switch must not pin vNICs again. (c) The bare-metal servers have no teaming software, and must survive the loss of a fabric. (d) The backup network has its own switches, never connected to the production network.

**Calculation for (a).** 32 × 10 = 320 Gbps on one fabric: at least four 100G uplinks per fabric interconnect.

| Option, for each fabric interconnect | a | b | c | d |
| --- | --- | --- | --- | --- |
| 1. End-host mode, 2 × 100G in a port channel to a vPC pair | **No**: 200 Gbps | Yes | Yes | **No** backup uplink |
| 2. End-host mode, 4 × 100G as individual links to two switches | Yes | **No** | Yes | **No** backup uplink |
| 3. Switch mode, 4 × 100G, plus backup uplinks | Depends on blocked links | – | **No** fabric failover | **No** disjoint Layer 2 |
| **4. End-host mode, 4 × 100G in a port channel to the production vPC pair, plus separate backup uplinks** | Yes | Yes | Yes | Yes |

**Choice: option 4.** Bare-metal vNICs use fabric failover with *Link Down*. Each server that needs backup gets separate vNICs with backup VLANs only.

**Failure test.** Loss of one production switch: each fabric interconnect keeps 2 × 100G, so the domain has 400 Gbps for 320 needed. Loss of a fabric interconnect: 400 Gbps on the other. Both at once: 200 Gbps, below the need, but the requirements don't ask for a double failure.

**Cost.** Eight production ports of 100G on each side, plus the backup uplinks, and more vNICs per server.

<!-- section: key-points -->
## Key points

- Fabrics A and B are independent: no data path and no vPC between fabric interconnects. Traffic from A to B goes through the upstream network.
- A server uses two vNICs with teaming, or a vNIC with fabric failover.
- Best uplink design: one port channel per fabric interconnect, spread over an upstream vPC pair.
- Compute oversubscription per fabric and per stage, then again with one fabric lost. One flow never exceeds one member link.
- End-host mode: default, no spanning tree, all uplinks active, fabric failover, disjoint Layer 2.
- Switch mode: direct attachment to HSRP or VRRP routers, or need for unknown unicast flooding. A mode change restarts the fabric interconnects.
- A statically pinned vNIC stays down when its uplink fails.

Sources: [Cisco UCS Ethernet Switching Modes](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/unified-computing/whitepaper_c11-701962.html), [Upstream Disjoint Layer 2 Networks, UCS Manager 6.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/6-0/b_cli_ucsm_network_management_guide_6_0/m_cli_upstream_disjoint_l2_networks_6-0.html), [LAN Connectivity](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_011.html), [Getting Started, UCS Manager 6.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Getting-Started/6-0/b-cisco-ucs-manager-getting-started-guide-release-6_0/m_overview.html), Intersight [domain](https://intersight.com/help/saas/resources/domain_policies) and [server](https://intersight.com/help/saas/resources/server_policies) policies, [X-Series Direct: connecting](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x-series-direct/hw/s9108/install/ucs-x-series-direct-9108-100g/m-connecting.html).
