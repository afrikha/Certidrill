A bank has two offices, one in the north of the country and one in the south. It asks a national provider to connect them, and it wants its private addresses to stay private. This chapter follows one packet of that bank through the provider's network and defines the words that every later chapter uses. Then it compares the six core architectures of the exam topics.

<!-- section: provider-roles | objectives: 1.1.1 -->
## The parts of a provider network

```text
 customer        access       aggregation     edge          core           edge       customer
 CE1 ----------- AN1 --------- AG1 ---------- PE1 ---- P1 ---- P2 -------- PE2 ------- CE2
 bank, north                                                                          bank, south
```

| Part | Role | What it knows |
| --- | --- | --- |
| Customer network | The customer's own sites and equipment | Its own routes |
| Access | Brings the customer's line to the provider: copper, cable, fiber or radio (chapter 13) | Lines and ports, little routing |
| Aggregation | Collects many access nodes into fewer, larger links | Many customers' traffic, few services |
| Edge | Where the services live: VPN, Internet access, customer limits | The customers and their routes |
| Core | Moves large amounts of traffic between edges, fast and without interruption | The provider's own routers and links |

Three abbreviations name the devices of a VPN service (RFC 4364):

- **CE**, customer edge: the customer's device that connects to the provider. CE1 has a routing relationship with PE1, not with CE2.
- **PE**, provider edge: the provider's router to which a CE is attached. It holds the customer's routes.
- **P**, provider: a router of the provider that is attached to no CE. It holds no customer route.

> **Exam trap.** A Layer 2 switch between the customer's router and the PE isn't the CE. The CE is the router or the host that talks with the PE through the switch.

<!-- section: planes-underlay | objectives: 1.1.1 -->
## Planes, underlay and service

**Control plane and data plane.** The control plane decides: routing protocols exchange information and build tables. The data plane, also called the forwarding plane, applies the decision to each packet. A fault can hit one and spare the other: a session can be up while packets are lost.

**Underlay and service.** The underlay is the transport that connects the provider's own routers. The service is what the customer buys on top: a Layer 3 VPN, a Layer 2 connection, Internet access. When a service fails, check the underlay first.

Two families of routing protocols share the work:

| | IGP (interior gateway protocol) | BGP (Border Gateway Protocol) |
| --- | --- | --- |
| Protocols | IS-IS or OSPF | BGP, inside the provider (iBGP) and toward other networks (eBGP) |
| Carries | The links and loopbacks of the provider's routers | Internet routes, customer routes and service information |
| Goal | The shortest path between two provider routers | A choice by policy, among a very large number of routes |

BGP on PE1 says "the bank's southern network is behind PE2". The IGP says how to reach PE2. So the customer's routes stay out of the IGP: an IGP isn't designed to carry hundreds of thousands of prefixes.

<!-- section: metro-ethernet | objectives: 1.1.1 -->
## Metro Ethernet

**Metro Ethernet** uses Ethernet as the technology of a metropolitan network. The customer sees a port, the **UNI** (user-network interface), and a virtual connection between ports. The standard name of these services is Carrier Ethernet, defined by Mplify, formerly MEF. Chapter 43 details them.

In its simplest form, the network is a set of Ethernet switches. Three limits appear when it grows:

- an 802.1Q VLAN ID has 12 bits, so about 4,000 VLANs for all the customers;
- switches learn the customers' MAC addresses, and flood the frames whose destination they don't know;
- an Ethernet frame has no time to live, so loops must be prevented by blocking a link.

Ethernet has its own answers: a second VLAN tag, and rings with fast protection (chapter 44). The other answer is to keep the Ethernet service for the customer and to change the transport underneath: the frames then cross an MPLS network.

<!-- section: mpls-labels | objectives: 1.1.1 -->
## MPLS: forwarding on labels

With **MPLS** (Multiprotocol Label Switching), the first provider router adds a short header with a **label**, and the next routers forward on this label. They don't read the customer's destination address. The path is a **label switched path** (LSP).

One MPLS header has 32 bits: the label (20 bits), the traffic class for QoS (3 bits, formerly named EXP), a bit that marks the bottom of the stack, and a time to live (8 bits). Several headers can be stacked.

| Operation | Meaning | Usual place |
| --- | --- | --- |
| **Push** | Add a label | The first router of the path (ingress) |
| **Swap** | Replace the top label with another one | The routers in the middle |
| **Pop** | Remove the top label | The last router, or the one before it |

The bank's packet carries two labels: the **transport label** leads to PE2, and the **service label** tells PE2 which customer the packet belongs to. PE2 chose this second label and announced it to PE1 with BGP.

| Router | Action | Label stack on the outgoing link, top first |
| --- | --- | --- |
| PE1 | Pushes the service label, then the transport label | 24010, 24001 |
| P1 | Swaps the transport label | 24020, 24001 |
| P2 | Pops the transport label | 24001 |
| PE2 | Reads the service label, removes it, sends the packet to CE2 | none |

P1 and P2 never look at the label 24001 or at the bank's addresses. So the core needs no customer route. P2 removes the transport label because PE2 asked for it: this is **penultimate hop popping**, and it saves PE2 a lookup.

In a classic MPLS network, **LDP** (Label Distribution Protocol, chapter 31) distributes the transport labels. Each router chooses its own label for each destination, so the label changes at each hop. LDP follows the path of the IGP. To choose another path or reserve bandwidth, the provider adds tunnels signaled with RSVP-TE (chapter 33), and the routers on the way keep state for every tunnel.

> **Exam trap.** The transport label can change at each hop, but the service label doesn't change between the two PEs of one autonomous system.

<!-- section: unified-mpls | objectives: 1.1.1 -->
## Unified MPLS

The provider now wants MPLS down to thousands of aggregation and access nodes. One IGP for everything would give every small node the whole topology and every change.

**Unified MPLS**, also called seamless MPLS, arranges known protocols:

- the core and each aggregation region are separate IGP and LDP domains, so tables stay small;
- BGP carries the loopbacks of the PEs from one domain to another, **each with a label** (BGP labeled unicast, RFC 8277);
- the border routers between domains reflect these routes and set themselves as next hop.

The result is one end-to-end path. The price is one more label. From top to bottom, a VPN packet can carry the LDP label to the border router, the BGP label to the distant PE, then the service label. Chapter 32 builds this network.

<!-- section: segment-routing | objectives: 1.1.1 -->
## Segment routing and SR-TE

**Segment routing** (SR, RFC 8402) is a form of source routing. The first router writes the path into the packet as a list of instructions, called **segments**. A segment has an identifier, the **SID**. Examples: "go to PE2 by the shortest path", "leave P1 through this link".

On MPLS (**SR-MPLS**), a segment is a label and a list of segments is a label stack. The data plane doesn't change: push, swap and pop remain. The control plane does:

| | MPLS with LDP | SR-MPLS |
| --- | --- | --- |
| Who distributes the transport labels | LDP, a separate protocol | The IGP itself, in its own advertisements |
| Label for PE2 | Normally different at each hop | The same at each hop when all routers use the same label block |
| IGP and labels out of step | Possible, so they must be synchronized | No second protocol to synchronize |

**SR-TE** (segment routing traffic engineering) uses the list of segments to leave the shortest path. Suppose that the bank buys a low-delay service, and that a third core router, P3, offers a faster way than the IGP path. PE1 applies an **SR policy** to the bank's traffic: "go to P1, take its link to P3, then go to PE2".

| | RSVP-TE | SR-TE |
| --- | --- | --- |
| Where the path is kept | On every router of the tunnel | On the first router, the **headend**, and in the packet |
| Set up by | Signaling hop by hop | A list applied at the headend, computed there or by a controller |
| Several equal-cost paths | One tunnel follows one path | A segment can use all of them |
| Bandwidth reservation | Routers reserve it along the tunnel | No reservation hop by hop; a controller must keep the account |

> **Exam trap.** SR and SR-TE aren't synonyms. Segment routing alone replaces LDP and follows the shortest path. SR-TE is the use of a policy to steer traffic onto another path.

<!-- section: srv6-architecture | objectives: 1.1.1 -->
## SRv6

**SRv6** applies the same idea without MPLS: a segment is an **IPv6 address**. PE1 puts the customer's packet inside an IPv6 packet, whose destination address is the current segment. If the path needs several segments, they can travel in an extension header, the segment routing header.

A SID has three parts (RFC 8986): the **locator**, which leads to a router; the **function**, which says what this router must do; and optional arguments. The IGP advertises the locator as an ordinary IPv6 prefix. Two consequences follow:

- a router in the middle that isn't an endpoint of any segment only needs to forward IPv6;
- the function can be the service, for example "remove the outer header and look up the packet in the bank's table". One SID then replaces the transport label and the service label.

The price is a larger header. Micro-segments, which pack several instructions into one address, reduce it (chapter 37).

<!-- section: architectures-compared | objectives: 1.1.1 -->
## The six architectures side by side

| Architecture | Forwards on | Transport built by | Choose it when the stem says |
| --- | --- | --- | --- |
| Metro Ethernet | Ethernet frames, with VLAN tags | Switching, or another transport underneath | The customer wants an Ethernet port between sites of a city or region |
| MPLS | Labels | IGP and LDP, plus RSVP-TE for tunnels | A core without customer routes must carry several services |
| Unified MPLS | Labels, one level more | An IGP and LDP per domain, BGP labeled unicast between domains | One MPLS path must cross core and aggregation without one big IGP |
| SR (SR-MPLS) | Labels | The IGP | Keep MPLS forwarding, remove LDP |
| SR-TE | Labels or SRv6 segments | A policy at the headend | Steer some traffic by delay, link or constraint, without state in the core |
| SRv6 | IPv6 addresses | The IGP, which advertises locators | An IPv6 core without MPLS; transport and service in one address |

These lines combine: a provider can sell an Ethernet service on an SR-MPLS core and steer part of it with SR-TE.

> **Exam tip.** Ask three questions about each architecture: what does a middle router read, which protocol gave it this information, and what state does it keep?

<!-- section: key-points -->
## Key points

- The CE belongs to the customer; the PE holds customer routes; the P router holds none.
- The underlay connects the provider's routers; the service runs on top.
- The IGP carries loopbacks and links; BGP carries customer, Internet and service information.
- Push, swap, pop. The transport label leads to the PE, the service label identifies the customer's service.
- LDP follows the IGP; RSVP-TE keeps state on each router of the tunnel.
- Unified MPLS separates IGP domains and joins them with BGP labeled unicast; the border routers become the next hop.
- Segment routing distributes labels in the IGP; SR-TE steers with a policy that only the headend keeps.
- SRv6 segments are IPv6 addresses: locator, function, arguments.
