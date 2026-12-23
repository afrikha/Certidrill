Several transports can move data between the memories of two servers at hundreds of gigabits per second. They differ less in speed than in what they require from the network and from the team that runs it. This chapter explains what RDMA brings, compares RoCEv2, InfiniBand and ordinary Ethernet as design options, and shows how requirements separate them. Chapter 12 explains why AI traffic needs them, chapter 19 designs the lossless classes, and chapter 35 covers the choice for storage.

<!-- section: rdma | objectives: 1.2.4 -->
## What RDMA changes

With TCP sockets, the operating system takes part in every transfer: it copies the data between the application and its own buffers, on both sides. This work uses CPU time and adds delay.

**Remote Direct Memory Access (RDMA)** removes the operating system from the transfer. It prepares the connection, then the network adapters move the data directly from the memory of one application to that of another. NVIDIA's [RDMA programming guide](https://networking-docs.nvidia.com/doca/archive/3-6-0/rdma-aware-networks-programming-guide) lists the benefits: low latency, less CPU use, less load on the server memory. With GPUDirect RDMA, the adapter reads and writes the memory of the GPU itself.

RDMA is a way to transfer data, not a network. Three technologies carry it:

| Technology | Carried by | Consequence for the design |
| --- | --- | --- |
| **InfiniBand** | Its own links, switches and adapters | A dedicated fabric |
| **RoCE**: RDMA over Converged Ethernet | Ethernet (version 1), or UDP and IP over Ethernet (version 2) | Ethernet switches with a lossless class |
| **iWARP** | Usually TCP over Ethernet | Ordinary network; much less common, and not in the exam topics |

They share the same programming interface, so many applications can use one or the other.

What RDMA costs, whatever the transport:

- **Adapters that support it** in every server that takes part. One end without RDMA is enough to lose the benefit.
- **A network that almost never drops packets.** A lost packet delays the operation, and a synchronized job waits for it.
- **Less visibility for the server.** The traffic bypasses the network stack of the operating system. It doesn't appear in the standard Ethernet counters, only in RDMA counters. Filter in the network, or isolate the RDMA network.

> **Exam trap.** RDMA doesn't increase the speed of a link. A 100G link stays a 100G link. RDMA reduces latency and frees the CPU.

<!-- section: rocev2 | objectives: 1.2.1 -->
## RoCEv2: RDMA on a routed Ethernet fabric

RoCE is a standard of the InfiniBand Trade Association (IBTA), which defines it [inside the InfiniBand specification](https://infinibandta.org/ibta-specification/). It keeps the InfiniBand transport and changes what carries it:

| | RoCE (version 1) | RoCEv2 |
| --- | --- | --- |
| Encapsulation | Directly in Ethernet | UDP and IP, then Ethernet |
| Reach | One Layer 2 domain | Any routed path |
| ECN marking | None, because there is no IP header | Possible |
| Load balancing between equal paths | No IP or UDP header to use | On IP and UDP headers; the UDP destination port is always 4791 |
| Fits | A small, flat network | Leaf-spine fabrics with routed links |

RoCEv2 is therefore the version for a modern fabric. The operations are encapsulated in UDP, which doesn't retransmit; the adapters detect the loss and send again, at a high price in delay. The network must make losses rare:

- **PFC** (Priority Flow Control) stops one traffic class on a link before the buffer overflows, whereas the older 802.3x pause stops the whole link. NVIDIA's [RoCE documentation](https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet) recommends it and says that it must be enabled on **all** endpoints and switches of the path.
- **ECN** (Explicit Congestion Notification) acts earlier. The switch marks packets when its queue grows, the receiver sends a congestion notification packet (CNP) to the sender, and the sender slows this flow down. In Cisco's [AI/ML blueprint](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html), ECN can react first, and PFC is the fail-safe. VXLAN tunnels preserve DSCP and the ECN mark (chapter 19).

| Design point | What to plan |
| --- | --- |
| Cost in ports | None in addition: the same switches carry RoCEv2 and other classes. The bandwidth must still be sized for both |
| Cost in operations | The same class, marking and MTU on every adapter and every switch. One forgotten device breaks the lossless path |
| Failure mode 1 | A wrong marking puts RDMA in the default class. Everything works at low load, then losses appear under load |
| Failure mode 2 | A receiver that stays slow makes the switches pause one another, back to senders that aren't responsible |
| Failure mode 3 | Large flows hashed to the same uplink. ECN slows them, while another uplink stays idle |
| Limit | Distance: a pause takes effect only after it has crossed the link, so longer links need more buffer |

The IEEE describes the networks for which it designed PFC as having a [limited bandwidth-delay product and a limited number of hops](https://1.ieee802.org/dcb/802-1qbb/). Think of a lossless class as a tool for the inside of a data center.

> **Exam trap.** "RoCEv2 is routable" doesn't mean "RoCEv2 works well on any IP network". Routing gives the reach. The lossless class, enabled end to end, gives the performance.

<!-- section: infiniband | objectives: 1.2.3 -->
## InfiniBand: a fabric built for RDMA

InfiniBand is a complete network architecture, with its own links, switches, adapters (host channel adapters) and addresses. Two properties explain its place in supercomputers and AI clusters:

- **Flow control is built in.** A link uses credits: the receiver announces the buffer space that it has, and the sender transmits only within this limit. Nobody has to design a lossless class to prevent congestion drops.
- **Control is central.** A **subnet manager** discovers the fabric, assigns an address to each port, calculates the routes, and applies quality of service and partitions. At least one is required.

| Design point | What to plan |
| --- | --- |
| Separate network | Own switches, adapters, cables, spares and monitoring. Ethernet is still needed for users and management |
| Subnet manager | Critical for changes and failures. Run a second one: with NVIDIA's switches, a [standby node takes over](https://networking-docs.nvidia.com/mlnxosum/3126200lts/subnet-manager-high-availability) when the master is down |
| Isolation | Partitions, with keys that play a role close to VLAN identifiers |
| Reaching Ethernet storage or users | A second adapter in each server, or an [InfiniBand-to-Ethernet gateway](https://networking-docs.nvidia.com/skywayhw/introduction), itself redundant |
| Scale | Tens of thousands of nodes in one subnet, and more with InfiniBand routers, according to the IBTA |
| Skills | A technology that most data center teams don't operate daily |

The IBTA announces links up to 800 Gbps, as fast as Ethernet switches, so the port speed rarely decides. Ignore claims that one is "faster" unless the stem gives measured figures.

> **Exam trap.** A Nexus switch isn't an InfiniBand switch. "Reuse the existing Nexus fabric and its tools" eliminates InfiniBand, and "adapters that only support InfiniBand" eliminates RoCEv2.

<!-- section: ethernet | objectives: 1.2.2 -->
## Ethernet: best effort by default, lossless by design

Ethernet drops frames when a buffer is full, and lets TCP repair the loss. That suits most applications. A high-performance design adds functions, each for a stated reason:

| Requirement | Addition to ordinary Ethernet |
| --- | --- |
| RDMA without congestion drops | A lossless class with PFC, and ECN |
| A guaranteed share for storage or users on the same link | Bandwidth per class, with ETS (chapter 19) |
| Even use of the uplinks by a few large flows | Load balancing based on the load of the links |
| Full rate for all servers at once | A 1:1 leaf-spine fabric (chapter 12) |

For the third line, Cisco's paper on [AI/ML network challenges](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html) describes dynamic load balancing by **flowlet**, which moves a flow during a gap between two bursts, or **per packet**, which uses all the links but can deliver packets out of order. Choose per packet only if the adapters accept packets out of order. The paper gives two other tools: a hash on the **destination queue pair**, which separates RDMA flows with the same addresses and ports, and **static pinning** of each GPU port to its own uplink, which is predictable on a non-blocking leaf.

Ethernet with plain TCP also remains a valid option. It needs no lossless class, and any adapter supports it. Its price is CPU time and latency.

The strength of Ethernet is reuse: one technology and one set of tools for users, storage, management and GPUs. Its weakness is that lossless behavior depends on a configuration, which must be correct everywhere.

<!-- section: choosing | objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4 -->
## Choosing from the requirements

| | RoCEv2 on Ethernet | InfiniBand | Ethernet with TCP |
| --- | --- | --- | --- |
| Bypasses the operating system | Yes | Yes | No |
| Prevents congestion drops | With PFC and ECN, if configured end to end | By its link-level credits | No, TCP retransmits |
| Runs on the existing Ethernet fabric | Yes, if the switches and adapters support it | No | Yes |
| Crosses routed links | Yes | Through InfiniBand routers | Yes |
| Shares links with other traffic | Yes, by class | Usually dedicated to the cluster | Yes |
| Special element to operate | QoS on every device | Subnet manager, second fabric | None |

| Requirement in the stem | Direction |
| --- | --- |
| RDMA between racks, on routed links, with the existing Nexus switches and tools | RoCEv2, with a lossless class |
| Dedicated cluster, team experienced with InfiniBand, adapters already InfiniBand | InfiniBand |
| No change of QoS on the existing network | TCP; RoCEv2 fails |
| Two servers in one VLAN, old adapters with RoCE version 1 only | RoCE works, but it can't grow beyond the Layer 2 domain |

Don't count ports to eliminate InfiniBand automatically. If the GPU network is separate anyway, a cluster of 32 servers with eight GPUs needs 256 server-facing ports with either technology. The difference then lies in skills, tools, spares and suppliers. If the network is shared, InfiniBand does add a complete set of ports.

<!-- section: worked-example | objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4 -->
## Worked example: adding GPU servers to an existing fabric

An engineering company adds 12 GPU servers, spread over three racks. Its leaf-spine fabric uses Nexus switches with routed links between leaves and spines, and has enough free ports and bandwidth. The requirements:

1. The transfers between GPU servers must not use the CPUs of the servers to copy data.
2. They cross the routed links between racks.
3. No additional switches, and no second management tool.
4. Congestion must not cause drops for this traffic, while office applications share the same links.

| Option | Verdict |
| --- | --- |
| A. InfiniBand adapters and two InfiniBand switches | Meets 1 and 4. Fails 3: new switches, and a subnet manager to operate |
| B. RoCE version 1 in one VLAN per rack | Fails 2: it doesn't cross a routed link |
| C. TCP with larger frames | Meets 2 and 3. Fails 1: the operating system still copies the data. Fails 4: TCP repairs the losses, it doesn't prevent them |
| D. RoCEv2 in the default class | Meets 1, 2 and 3. Fails 4: the default class drops packets during congestion |
| E. RoCEv2 in its own class, with ECN and PFC on all adapters, leaves and spines | Meets all four |

The price of option E is operational: the same marking and class on 12 servers and every switch of the path, then monitoring of ECN marks and pause frames.

Change the context: a university builds an isolated cluster of 500 servers, its team already runs an InfiniBand fabric, and nothing else shares the network. Requirement 3 disappears, and option A becomes a sound choice.

<!-- section: key-points -->
## Key points

- RDMA moves data from memory to memory without the operating system. It saves latency and CPU time, not link bandwidth.
- RoCE version 1 stays in one Layer 2 domain. RoCEv2 uses UDP (destination port 4791) and IP, so it is routed and can be marked with ECN.
- RoCEv2 needs a lossless class on every adapter and switch of the path. ECN slows the senders first; PFC is the safety net.
- InfiniBand prevents congestion drops with link-level credits and needs a subnet manager, a separate fabric and the skills to run it.
- Ordinary Ethernet with TCP needs nothing special and pays in CPU time and latency.
- Decide on reuse, reach, sharing, skills and adapters, not on a vendor's performance claim.
