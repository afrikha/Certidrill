A multicampus network connects several sites, each with its own core, over fiber, wavelengths or provider Ethernet services that the enterprise routes itself. The connections are expensive, few and long, so the topology decides almost everything: how a failure is detected, whether an alternate path already exists, and whether both paths carry traffic. This chapter covers the shape of the Layer 3 network, its convergence and its load sharing. Summarization, filtering, redistribution and VRFs follow in chapter 25.

<!-- section: layer3-between-campuses | objectives: 2.3.6 -->
## Route between campuses

The first decision is to keep each campus a separate Layer 2 domain, with routed links between them. Extending VLANs through a core brings blocked paths and broadcast failures from one site to the other; Cisco's design guides advise against it. If an application really needs one subnet on two campuses, use an overlay on top of the routed network, so that the underlay keeps its fast convergence.

| Transport between campuses | Behavior the design must handle |
| --- | --- |
| Dark fiber | Link-down is seen at both ends; capacity depends on your optics; diversity depends on the ducts |
| Wavelength service (DWDM) | Same IP design; optical protection switching can cause short flaps |
| Provider Ethernet service | The local interface can stay up when the remote end or the provider path fails: plan BFD |

Two contracts do not mean two paths. Ask for the route of each fiber: two circuits in the same duct are one failure.

Links that leave your buildings may also need encryption. MACsec protects a point-to-point link, hop by hop; check that the transport is really point-to-point and passes the frames.

<!-- section: optimal-topologies | objectives: 2.3.6 -->
## Optimal topologies: triangles, not squares

In a **triangle**, a switch has two equal-cost next hops toward the destination. If one link fails, the switch removes one entry from its forwarding table and continues with the other: no routing protocol convergence is needed. In a **square**, each switch has one path only. After a failure, the routing protocol must find the way around, which takes longer and varies.

| | Triangle | Square |
| --- | --- | --- |
| Links from a distribution pair to a core pair | 4 | 2 |
| Alternate path | Already in the forwarding table | Computed after the failure |
| Recovery | Local, deterministic | Depends on detection, flooding or queries, and calculation |
| Cost | More fiber and ports | Fewer links |

Cisco presents the triangle as a recommendation, not an obligation: a square is acceptable when fiber or budget is missing, if the requirements accept the slower recovery.

Between campuses, compare the shapes by the number of paths for N sites:

| Topology | Paths | Strength | Weakness |
| --- | --- | --- | --- |
| Star with one hub | N - 1 | Cheapest | The hub is a single point of failure |
| Ring | N | One failure tolerated at low cost | Sites carry the traffic of others; long detour; a second failure splits the ring |
| Dual hub | 2 x (N - 2) + 1 | Two equal paths between any two spokes; predictable | All traffic crosses the hubs |
| Full mesh | N x (N - 1) / 2 | Shortest path between any two sites | Cost and adjacencies grow fast: 6 sites need 15 paths |

Three supporting rules:

- **Peer only on transit links.** Make access-facing SVIs passive. Otherwise two distribution switches form one adjacency per VLAN, which consumes resources and can make an access switch a transit path.
- **Link the two switches of a distribution pair at Layer 3** when they summarize. Without that link, a switch that loses its path to a closet still attracts traffic through the summary and drops it. The link must belong to the same area or summary scope (chapter 25).
- **Do not let a user campus become a transit site.** In a dual hub design, if the path between the hubs fails, the IGP may route hub-to-hub traffic through a small campus. Prevent it with EIGRP stub routers. In OSPF, a high cost or the maximum metric only makes the path less preferred: with no other path left, it is still used (RFC 6987). The cure is a second, diverse path between the hubs, or an area per user campus: a hub with an active connection to area 0 ignores the summaries that it receives through other areas (RFC 3509).

> **Exam trap.** A logical pair can turn a square into a triangle. If two standalone border switches each hold one uplink, each has one path. If the same two switches form a StackWise Virtual pair, the logical switch has both paths. The fiber count did not change.

<!-- section: convergence | objectives: 2.3.1 -->
## Convergence: detect, propagate, compute, install

| Phase | Default behavior | Design levers |
| --- | --- | --- |
| **Detect** | Link-down in hardware; otherwise the hold time (EIGRP 15 s) or dead interval (OSPF 40 s) | Direct point-to-point fiber on a **routed port** (an SVI stays up while another port of its VLAN is up); `carrier-delay msec 0` on critical links; BFD when the link can stay up |
| **Propagate** | OSPF floods LSAs; EIGRP queries its neighbors if it has no feasible successor | Areas, summarization, EIGRP stub |
| **Compute** | OSPF SPF delay of 50 ms, then a hold time of 200 ms, on Catalyst 9500 | Small areas; SPF throttling |
| **Install** | The FIB is updated entry by entry | Fewer prefixes: summaries, totally stubby areas, a default route |

The largest gain is normally in **detection**. With 40 seconds of dead interval, a faster SPF changes nothing. The second gain is to have the alternate path ready before the failure:

| Precomputed path | Condition | Note |
| --- | --- | --- |
| Equal-cost path (ECMP) | Same total cost | Both paths carry traffic; the simplest answer |
| EIGRP feasible successor | The reported distance of the neighbor is lower than the feasible distance | Used at once, without queries |
| Loop-free alternate (LFA) fast reroute, OSPF or EIGRP | The neighbor does not send the packet back through you | Cisco announces less than 50 ms for EIGRP. On Catalyst 9500, not supported when the primary or backup path is ECMP |

The LFA condition of RFC 5286 shows why shape matters. With S the source, N the neighbor and D the destination: distance(N, D) must be lower than distance(N, S) + distance(S, D). All links cost 10:

```text
Triangle S-D-N                    Square S-D-X-N
N to D directly       = 10        N to D through X      = 20
N to S + S to D       = 20        N to S + S to D       = 20
10 lower than 20: protected       20 not lower than 20: no alternate
```

The same arithmetic applies to EIGRP: in the square, the reported distance of N is not lower than the feasible distance of S, so S must send queries.

**Stability is a requirement too.** A link that flaps with an immediate reaction disturbs every campus. IP event dampening suppresses an unstable interface, and summarization hides it. On optical paths with protection switching, a link debounce timer hides the switchover, at the price of slower detection: the default on Catalyst 9500 is 240 ms, and the maximum is 1,200 ms, the value that Cisco advises behind DWDM protection modules.

> **Exam trap.** Read whether the interface goes **down**. On a direct fiber, BFD adds little to link-down detection. Through a provider's switch, the interface stays up, and without BFD the failure lasts until the hold time or dead interval expires.

> **Exam tip.** "Reroute without waiting for the routing protocol" means a path that is already installed: ECMP first, a feasible successor or LFA when the costs differ. Faster hellos are the distractor.

<!-- section: load-sharing | objectives: 2.3.2 -->
## Load sharing between campuses

Catalyst switches share traffic **per flow**: a hash of the addresses selects a path, and all the packets of a flow stay in order on it. Per-packet sharing would reorder packets and harm voice.

| Situation | Answer | Limit |
| --- | --- | --- |
| Two parallel links between the same two switches | EtherChannel: one adjacency, one metric | All members between the same two (logical) switches |
| Two paths through different switches | ECMP | Costs must be equal; the hardware uses up to 16 paths on Catalyst 9500 |
| Unequal bandwidth, both paths used | EIGRP `variance` | The second path must be a feasible successor; OSPF has no equivalent |
| Some applications on a chosen path | Policy, or a more specific route | More to operate; plan the failover |

**Bandwidth and OSPF cost.** The default reference bandwidth is 100 Mbps, so 1, 10 and 100 Gbps links all have a cost of 1. OSPF then shares traffic **equally** between a 10 and a 100 Gbps path, and the slower one saturates. Raise the reference bandwidth, on **all** routers, when the speeds of alternative paths differ.

There is a trade-off with EtherChannel. With the default reference, a bundle that loses one member keeps a cost of 1: routing stays stable, but the traffic remains on a smaller bundle. With a higher reference, the cost rises, equal-cost sharing stops, and all traffic moves to the other path. Cisco's Borderless Campus guide keeps the default reference in a campus built with EtherChannels, to avoid topology changes. Choose according to whether the remaining members can carry the load. LACP `min-links` is a middle way: the bundle goes down, and leaves the routing table, only when too few members remain.

**Polarization.** If successive layers use the same hash with the same input, all flows that chose "left" at the first switch choose "left" again, and links stay idle. The remedy is to vary the input: the universal algorithm of Cisco Express Forwarding, the default on IOS XE routers, adds a different identifier on each device, and Layer 4 ports can be included for a better spread.

```text
ip cef load-sharing algorithm include-ports source destination
```

**Capacity after a failure.** Two shared links at 70 percent each cannot replace one another. For two paths, keep each one below 50 percent in the busy hour, or state in the design which traffic class is dropped first.

> **Exam trap.** "Both circuits are used at 65 percent" is a hidden availability fault: ECMP works, routing converges, and users still suffer after a failure.

<!-- section: worked-example | objectives: 2.3.1, 2.3.2, 2.3.6 -->
## Worked example: six campuses of a manufacturer

**Requirements.** Two campuses (H1, H2) host the data centers; four (U1 to U4) host users. (1) The loss of any fiber path or of one data center campus must not isolate another campus. (2) Traffic between two user campuses uses two paths in normal operation. (3) No user campus carries the traffic of another one. (4) At most 10 leased fiber paths.

| Option | Paths | Verdict |
| --- | --- | --- |
| Star on H1, two diverse paths per site | 10 | Fails 1: the loss of H1 isolates everyone |
| Ring of six | 6 | Fails 3: user campuses are in the transit path; neighbors in the ring also share only one shortest path (2) |
| Full mesh | 15 | Fails 4; the direct path also attracts all the traffic between two sites (2) |
| Dual hub, U1 to U4 connected to H1 and H2, two diverse paths H1-H2 | 4 x 2 + 2 = 10 | **Meets all four** |

**Details that make it work.** Each user campus ends its two paths on a StackWise Virtual pair, one path per chassis, so that the logical border forms a triangle with H1 and H2. All spoke links have the same cost: U1 to U2 has two equal paths, one through each hub. Traffic from U1 to H1 has one best path, and H2 is a valid alternate (10 is lower than 20). User campus borders are EIGRP stub routers, so they never become transit. This works because each border is **one** logical router: two standalone stubs do not pass learned routes to each other, so the one that loses its path is isolated (chapter 13, `stub-site`). Each path stays below 50 percent. If one path uses a provider Ethernet service, BFD runs on it.

**What is accepted.** Traffic between user campuses crosses a hub. If direct delay between U1 and U2 became a requirement, one extra U1-U2 path would answer it, and the budget would have to change.

<!-- section: key-points -->
## Key points

- Route between campuses; extend a subnet only with an overlay.
- Triangles give an alternate path that is already installed; squares wait for the routing protocol.
- Paths: ring N, dual hub 2 x (N - 2) + 1, full mesh N x (N - 1) / 2. Check physical diversity, not only the count.
- Convergence is detection, propagation, computation and installation; improve detection first, with link-down events or BFD.
- ECMP, feasible successors and LFA are ready before the failure; a square has no LFA when costs are equal.
- EtherChannel for parallel links, ECMP for different switches, EIGRP variance for unequal feasible paths.
- The OSPF reference bandwidth of 100 Mbps makes all links of 100 Mbps and more equal.
- Keep each of two shared paths below 50 percent, and prevent user campuses from becoming transit.
