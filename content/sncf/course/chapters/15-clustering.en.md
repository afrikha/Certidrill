A cluster groups several Threat Defense devices, called **nodes**, into one logical firewall. Unlike in a failover pair, every node passes traffic: you gain throughput and redundancy, and you still manage one device. The price is a set of constraints on interfaces, switches and features. This chapter follows the 10.x Management Center guide for Secure Firewall 3100, 4200 and 6100 and points out what differs on virtual devices.

<!-- section: when-to-cluster | objectives: 1.3.5 -->
## Clustering or failover

| | Failover pair | Cluster |
| --- | --- | --- |
| Devices | 2 | Up to 16 nodes (Secure Firewall 3100, 4200, Threat Defense Virtual), up to 4 (Secure Firewall 6100) |
| Traffic | One active unit | All nodes, about **80 %** of the combined maximum throughput |
| Main goal | Redundancy | Scale and redundancy |
| Remote access VPN | Supported | **Not supported** |
| Public cloud | Not supported | Threat Defense Virtual on AWS, Azure and GCP |

For example, 8 nodes of 10 Gbps give about 64 Gbps, not 80. The two options exclude each other: high availability is not supported with clustering.

All nodes must be the same model with the same interfaces and modules, in the same firewall mode, domain and group, and must run the same software version except during an upgrade. Each node consumes its own copy of the feature licenses, but clustering itself needs no license. The nodes must be managed through their **Management interface**: manager access on a data interface is not supported. Container instances of multi-instance mode are not supported on these models.

To create a cluster, register each device as a standalone device, add the cluster (control node with its cluster control link, then the data nodes), configure the data interfaces, and deploy.

<!-- section: control-data-nodes | objectives: 1.3.5 -->
## Control node and data nodes

One node is the **control node**; all others are **data nodes**. Both roles pass traffic. The control node also:

- holds the configuration: the Management Center deploys to it, and it replicates changes to the data nodes (only the bootstrap settings, such as the cluster control link address and the priority, belong to each node);
- processes the **centralized features** described below;
- runs the routing protocols when the cluster uses spanned interfaces.

**Election.** The first node that you add becomes the control node, whatever its priority. Priority goes from **1 (highest) to 100** and matters only when several nodes start at the same time:

1. A node on which clustering is enabled broadcasts an election request every 3 seconds.
2. Any node with a better priority answers.
3. A node that receives no such answer for 45 seconds becomes the control node. Equal priorities are decided by the node name, then the serial number.
4. A node that joins later with a better priority does **not** take over. The existing control node keeps its role until it stops responding.

There is one exception to step 4: after a split brain (two control nodes that find each other again), the control node with the best priority keeps the role.

> **Exam trap.** Changing the priority of a data node to 1 does not make it the control node. To move the role, Cisco recommends disabling clustering on the current control node, waiting for the election, then enabling it again. You can also force the role with **Change Role to Control**. Both methods drop all connections of centralized features.

<!-- section: cluster-control-link | objectives: 1.3.5 -->
## Cluster control link

Each node dedicates one hardware interface, or better an EtherChannel, to the **cluster control link**. It carries two kinds of traffic:

- **control traffic**: election, configuration replication, health monitoring;
- **data traffic**: connection state replication, owner queries and packets forwarded between nodes.

| Rule | Detail |
| --- | --- |
| MTU | By default **100 bytes higher** than the highest data interface MTU (data 1500, control link 1600). Forwarded packets carry an extra header, so the connected switches must accept the larger size |
| MTU to avoid | Values between 2561 and 8362 use memory blocks badly; go above 8362 instead |
| Addresses | IPv4 only, one isolated subnet for all nodes, `/24` to `/27` |
| Interface | Not a VLAN subinterface, not the Management interface |
| Latency | Round-trip time under 20 ms, no dropped or reordered packets |
| Two nodes | Connect them **through a switch**, not directly |
| EtherChannel | One **device-local** EtherChannel per node, never a spanned one |

Why a switch even for two nodes? With a direct cable, the failure of one node takes the link down on the healthy one too. That node then sees its own cluster control link fail and leaves the cluster. Through a switch, its link stays up.

Size the link for the worst case. Centralized features, NAT and asymmetric traffic increase the number of forwarded packets, and every change of membership moves connections.

When a node joins, it checks that large packets pass through the link. If the switches have a smaller MTU than the nodes, the node may fail to join, or join with a warning. Check the switch MTU first when a node does not join.

> **Exam tip.** On Threat Defense Virtual, the cluster control link is a **VXLAN** interface with a larger overhead: its default MTU is **154 bytes** above the data MTU, 1654 for a data MTU of 1500 on VMware and KVM.

<!-- section: cluster-interfaces | objectives: 1.3.5 -->
## Spanned EtherChannel and individual interfaces

All data interfaces of a cluster use the same type.

| | Spanned EtherChannel (recommended) | Individual interfaces |
| --- | --- | --- |
| Principle | Members on every node form **one** EtherChannel toward the switch | Each node has its own routed interface |
| Addresses | One IP address on the EtherChannel, shared by all nodes; on the BVI in transparent mode | One local address per node from a **pool**, plus a **main cluster IP** that always belongs to the control node |
| Who balances the load | The switch, with the EtherChannel hash | External routers: ECMP or policy-based routing |
| Firewall mode | Routed or transparent | **Routed only** |
| Inline sets and passive interfaces | Supported | Not supported |
| Threat Defense Virtual | Not supported | The only choice |

With a spanned EtherChannel, both directions of a connection should reach the same node. Use a symmetric hash on the switch (source and destination IP address, with or without ports), and avoid a hash that uses the VLAN: a VLAN differs on the inside and the outside. The switch side is one normal port channel, common to all nodes: a member that isn't in it is suspended, flag `(s)` in `show port-channel summary`. A redundant switch pair must act as one switch (vPC, StackWise Virtual). NAT breaks the symmetry anyway, because the addresses are not the same on both sides.

With individual interfaces and ECMP, prefer a **dynamic routing protocol** to static routes: a static route keeps sending traffic to a failed node unless it is tracked.

<!-- section: connection-roles | objectives: 1.3.5 -->
## Connection roles

For each connection, the nodes have different roles:

| Role | Which node | Task |
| --- | --- | --- |
| **Owner** | Normally the node that receives the first packet | Keeps the TCP state and inspects the packets of the connection |
| **Director** | Chosen by a hash of the source and destination addresses and ports | Tells the other nodes who the owner is; usually keeps the backup state |
| **Backup owner** | The director, or another node if the owner is its own director | Provides the state to a new owner if the first one fails |
| **Forwarder** | Any other node that receives packets of the connection | Finds the owner and sends the packets to it over the cluster control link |

In a normal asymmetric TCP flow, the SYN arrives at node A, which becomes the owner. The SYN-ACK arrives at node B. Node B reads the owner's identity in the SYN cookie, becomes a forwarder and sends the packet to A. For other packets, node B asks the director.

Cisco's guides disagree on one detail: the connection role sections describe this forwarding, but a paragraph on new connection ownership says that packets that arrive at another node are dropped. The design rule is the same: make the load balancing symmetric, because forwarders cost bandwidth on the cluster control link.

When a node fails, the other nodes take over its connections. As in a failover pair, **decrypted TLS sessions are reset**, because the decryption state is not synchronized.

<!-- section: features | objectives: 1.3.5 -->
## Centralized and unsupported features

A **centralized** feature runs only on the control node. The other nodes send its traffic there, so adding nodes adds **no capacity** for it, and its connections are lost if the control node fails.

| Centralized | Not supported in a cluster | Works on each node, with limits |
| --- | --- | --- |
| **Site-to-site VPN** (default mode) | **Remote access VPN** | Dynamic PAT: the pool is divided into port blocks (512 ports by default) shared among the nodes |
| Static route monitoring | Virtual tunnel interfaces (VTI) | Connection limits: enforced for the whole cluster, but approximately |
| Dynamic routing (one process, routes replicated to the data nodes) | DHCP client, server and proxy (**relay is supported**) | Syslog: each node sends its own messages |
| IGMP and PIM control plane | High availability | SNMP: poll the local address of each node |
| Some inspections: DCERPC, ESMTP, NetBIOS, PPTP, RSH, SQLNET, SUNRPC, TFTP, XDMCP | Integrated routing and bridging; UCAPL/CC mode | |

With spanned interfaces, an external router sees one neighbor, and detects a restart when the control node changes; OSPF Non-Stop Forwarding addresses this. With individual interfaces, **each node runs its own routing process**, with a router ID from a cluster pool: the external router sees one neighbor per node.

NAT has more limits: extended PAT and round-robin assignment for a PAT pool are not supported, and interface PAT is not supported on individual interfaces. The port blocks are divided evenly, so with a small dynamic PAT pool each node receives few ports.

Site-to-site VPN has an optional **distributed mode**, on Secure Firewall 4200 and 6100 only: IKEv2, routed mode, spanned EtherChannels, and a Carrier license on every node. Each session has an active and a backup copy on two nodes. In public clouds, site-to-site VPN is not supported in a cluster at all.

> **Exam trap.** "We doubled the number of nodes but VPN throughput did not change" describes a centralized feature, not a fault. Remote access VPN is not centralized: it is not available. If the requirement is remote access VPN with redundancy, choose a failover pair.

<!-- section: health-rejoin | objectives: 1.3.5 -->
## Health monitoring and automatic rejoin

Nodes exchange heartbeats on the cluster control link; a node silent for the hold time (**3 seconds** by default) is removed. Each node also monitors its interfaces, Snort and disk usage. If all ports of a logical interface fail on one node while the same interface is still up on others, that node leaves the cluster; one failed member link of an EtherChannel isn't enough. The **cluster control link itself is always monitored**. A node that leaves shuts down its data interfaces.

| Reason for leaving | Automatic rejoin by default |
| --- | --- |
| Cluster control link failed after the node joined | Every 5 minutes, without limit |
| Cluster control link failed during the first join | None: repair it, then enable clustering again manually |
| Data interface failed | 3 attempts, after 5, 10 and 20 minutes, then clustering is disabled |
| Configuration deployment failed on this data node only | None: enable clustering again manually |

Disable the interface health check before a planned topology change, such as adding a switch, and the monitoring of the interfaces that you disable, then enable it again.

Useful Threat Defense CLI commands:

```text
> show cluster info
> show cluster history
> show cluster info trace
> show cluster conn
> cluster exec show conn
```

`show cluster info` shows the state of each node (`CONTROL_NODE` or `DATA_NODE`; two control nodes mean a split brain), its software version and its cluster control link address. `show cluster history` shows why a node left. `show cluster conn` counts the connections in use on all nodes. `cluster exec` runs a command on all nodes: `cluster exec show conn` shows, with flags, which node owns a connection (`Y` director and backup, `y` backup only, `z` forwarder).

<!-- section: key-points -->
## Key points

- All nodes pass traffic; expect about 80 % of the total. Up to 16 nodes, 4 on Secure Firewall 6100. No failover pair at the same time.
- The first node is the control node; priority (1 is best) counts only in an election, and a better priority never takes over later.
- Cluster control link: MTU 100 bytes above the data MTU (154 on virtual devices), IPv4, isolated, through a switch, device-local EtherChannel.
- Spanned EtherChannel: one IP address, switch hash, routed or transparent. Individual: address pool, ECMP or policy-based routing, routed mode only, no inline sets.
- Owner, director, backup owner, forwarder: symmetric load balancing reduces forwarding.
- Centralized: site-to-site VPN, dynamic routing, static route monitoring. Not supported: remote access VPN, VTI, DHCP server.
- Rejoin: control link without limit; data interface 3 attempts (5, 10, 20 minutes).
