A provider sells two promises. A mobile operator wants its traffic to survive a cut fiber without a noticeable pause. A trading firm wants the path with the lowest delay, even if the IGP prefers another one. Both answers use the prefix and adjacency SIDs of chapter 34. **TI-LFA** prepares a repair before the failure. **Flexible Algorithm** makes the IGP compute several kinds of best path on the same links.

In this chapter, the segment routing global block (SRGB) is 16000 to 23999 on every router, so the label of a prefix is 16000 + its index.

<!-- section: ti-lfa-purpose | objectives: 3.3.4 -->
## What TI-LFA solves

When a link fails, routers must learn it, compute new paths and update their tables. Packets are lost meanwhile. With fast reroute, the router next to the failure already has a second path in its forwarding table. This router is the **point of local repair** (PLR).

Chapter 33 showed the loop-free alternate (LFA): a direct neighbor that doesn't send the traffic back. Many topologies have no such neighbor. **TI-LFA** means topology-independent loop-free alternate (RFC 9855). The PLR writes the repair path into the packet as a list of segments.

| | RSVP-TE fast reroute | LFA | TI-LFA |
| --- | --- | --- | --- |
| Protects | The traffic of TE tunnels | IP and LDP traffic, if a neighbor is loop-free | Every destination of the IGP, if another path exists |
| Repair path | A backup tunnel, signaled in advance | One neighbor | A list of segments pushed by the PLR |
| State in the other routers | Yes, for the backup tunnel | None | None |
| Coverage | Where a backup tunnel exists | Depends on the topology | Any topology that has an alternate path |

Three properties define TI-LFA:

- **Precomputed.** The backup is calculated and installed for each destination before any failure. Cisco announces a repair in less than 50 ms.
- **Local.** The PLR acts alone, on the failure of something directly connected to it. It tells nobody and waits for nobody.
- **On the post-convergence path.** The repair uses the path that the IGP will choose after it has converged.

So the traffic moves once, not to a temporary path and then to the final one. The operator can also predict which links must carry the extra load.

> **Exam trap.** TI-LFA doesn't detect the failure. The loss of the link signal or BFD does (chapter 213). TI-LFA gives the router something to do at once.

<!-- section: ti-lfa-example | objectives: 3.3.4 -->
## One repair, step by step

Five routers form a ring. Every link has metric 10. R2 has index 2, R4 has index 4.

```text
        R1 ===X=== R2          X = the link that fails
       /             \         destination: R2, label 16002
     R5               R3
       \             /
        ----- R4 ----
```

R1 normally sends the traffic for R2 on the direct link. Can R5 help?

1. **LFA fails.** R5 reaches R2 through R1, at a cost of 20. That is not less than its distance to R1 (10) plus the distance from R1 to R2 (10). A packet for R2 given to R5 would come back.
2. **R4 is safe.** R5 reaches R4 directly (10). R4 reaches R2 through R3 at a cost of 20, against 30 through R5 and R1. So R4 can be reached without the failed link, and it can reach R2 without it.
3. **TI-LFA builds the list.** R1 pushes 16004 above 16002 and sends the packet to R5.

| Router | Receives | Does |
| --- | --- | --- |
| R1 | The failure, then packets for R2 | Sends to R5 with the labels 16004, 16002 |
| R5 | 16004, 16002 | Next to last router before R4: pops 16004 |
| R4 | 16002 | Shortest path to R2: sends to R3 |
| R3 | 16002 | Pops 16002, sends to R2 |

R5, R4 and R3 don't know that a repair is in progress.

**When a node segment isn't enough.** Suppose that the link R5–R4 has metric 50. R5 now reaches R4 through R1, R2 and R3 (40), across the failed link. The label 16004 would bring the packet back to R1. So R1 uses the **adjacency SID** of R5 for its link to R4, which forces the packet onto this link. Then 16002 finishes the job.

| Situation on the post-convergence path | Repair list |
| --- | --- |
| A neighbor is loop-free | No extra segment, as with LFA |
| One router is safe on both sides | Its prefix SID |
| The two safe areas touch only through one link | An adjacency SID for this link, after the prefix SID of its owner if this router is farther away |

RFC 9855 calls these areas the **P-space** (routers that the PLR reaches without the failed element) and the **Q-space** (routers that reach the destination without it).

<!-- section: ti-lfa-limits | objectives: 3.3.4 -->
## What is protected, and what isn't

The PLR computes its backup under one assumption about what failed:

| Mode | The backup path avoids | Example |
| --- | --- | --- |
| Link protection | The link | A cut fiber |
| Node protection | The neighbor at the end of the link | A router that reloads |
| SRLG protection | All local links in the same shared risk link group | Two links in one duct |

On IOS XR, link protection is the base. Node and SRLG protection are added to it as preferences between the possible backups.

Four limits decide most questions:

- **One failure.** TI-LFA covers one link, one node or one group. If the repair path itself is broken at the same moment, the traffic isn't guaranteed.
- **A path must exist.** No method protects a router that has one single link.
- **A dead destination stays dead.** Node protection avoids a transit router. It can't save the traffic addressed to the failed router itself.
- **Microloops are another subject.** After the failure, routers converge at different speeds. If R1 finishes before R5, it sends the packet to R5 with 16002 only, and R5 still sends it back. This short loop is a **microloop**. Microloop avoidance is a separate function that completes TI-LFA.

TI-LFA stays inside one IGP area. The failure of a link between two autonomous systems needs BGP tools, such as PIC edge (chapter 29).

> **Exam trap.** "Topology independent" doesn't mean "any number of failures". It means any topology, for **one** failure, as long as another path exists.

<!-- section: flex-algo-idea | objectives: 3.3.6 -->
## Flexible Algorithm: several best paths in one IGP

An IGP knows one kind of best path: the lowest sum of the metrics. This is **algorithm 0**. To give the trading firm another path, chapter 35 used an SR policy: the headend pushes a list of segments.

**Flexible Algorithm**, or Flex-Algo (RFC 9350), puts the intention into the IGP itself. The operator defines a new algorithm, with a number from **128 to 255**. The definition contains:

| Element | Choices |
| --- | --- |
| Metric to minimize | IGP metric, delay, or traffic engineering metric. IOS XR adds generic and bandwidth metrics |
| Constraints | Links to exclude or include by color (**affinity**), shared risk groups to exclude, a minimum bandwidth or a maximum delay |

The number has no meaning of its own: on another network, 128 can mean "encrypted links only".

Three roles must not be confused:

- **Define.** At least one router advertises the definition in the IGP. Two are better, for redundancy. If definitions differ, all routers elect the same one, by priority. Without any valid definition, the routers leave the algorithm and remove its paths.
- **Participate.** Each router says which algorithms it takes part in.
- **Offer a destination.** An egress router advertises one **prefix SID per algorithm** for its loopback. In SRv6, it is one locator per algorithm (chapter 37).

Then every participating router computes the paths by itself and installs the labels. **One label** is enough to follow the whole constrained path.

> **Exam trap.** Participating and defining are independent. A router can advertise the definition without participating, and most participants define nothing.

<!-- section: flex-algo-example | objectives: 3.3.6 -->
## Four algorithms on one topology

PE1 and PE2 are joined by two planes, an upper one (P1, P2) and a lower one (P3, P4).

```text
        P1 ------- P2
       /  |         |  \
    PE1   |         |   PE2
       \  |         |  /
        P3 ------- P4
```

| Link | IGP metric | Delay |
| --- | --- | --- |
| PE1–P1, P2–PE2 | 10 | 3 ms |
| P1–P2 (red: not encrypted) | 10 | 9 ms |
| PE1–P3, P3–P4, P4–PE2 | 20 | 4 ms |
| P1–P3, P2–P4 | 5 | 2 ms |

All routers take part in 128 and 129. Only PE1, PE2, P3 and P4 take part in 130.

| Algorithm | Definition | Label of PE2 | Path from PE1 | Total |
| --- | --- | --- | --- | --- |
| 0 | IGP metric | 16002 | P1, P2 | 30 |
| 128 | Delay | 16802 | P3, P4 | 12 ms, against 15 ms through P1, P2 |
| 129 | IGP metric, exclude red | 16902 | P1, P3, P4, P2 | 10 + 5 + 20 + 5 + 10 = 50 |
| 130 | IGP metric | 17002 | P3, P4 | 60 |

Algorithm 130 has no constraint, but its path costs 60 when 30 is possible: P1 and P2 don't participate, so they are **removed before the calculation**. An operator can build two separate planes in this way.

The calculation always follows the same order: remove the routers that don't participate, remove the links that break a constraint or don't advertise the wanted metric, then take the shortest path on what is left. With algorithm 128, a link whose delay isn't advertised is therefore ignored, even if it is fast.

If the link P3–P4 fails, algorithm 130 has no path left. The traffic with the label 17002 is dropped, although the upper plane works: it never falls back to algorithm 0.

<!-- section: flex-algo-steering | objectives: 3.3.6 -->
## Putting traffic on an algorithm, and protecting it

Defining an algorithm moves no traffic. On IOS XR, a Flexible Algorithm path gets only MPLS-to-MPLS entries, and ordinary IP forwarding stays on algorithm 0. Something must push the label 16802. The usual method is the color of chapter 35: PE2 marks the customer's BGP route with a color, and PE1 has an SR policy for this color that uses the SIDs of algorithm 128.

**TI-LFA works inside each algorithm.** The backup respects the same constraints as the primary path and uses the SIDs of the same algorithm. So the backup of algorithm 129 never crosses the red link. If only the red link remains, it has no backup.

| Need | Choose |
| --- | --- |
| The same intention for many destinations: low delay, one plane, encrypted links | Flexible Algorithm |
| One particular path for some traffic, through named routers | SR policy with an explicit list |
| Bandwidth reserved hop by hop | RSVP-TE (chapter 33) |

On IOS XR, PE2 defines algorithm 128, takes part in it, and offers a SID:

```text
router isis CORE
 flex-algo 128
  metric-type delay
  advertise-definition
 !
 interface Loopback0
  address-family ipv4 unicast
   prefix-sid index 2
   prefix-sid algorithm 128 index 802
```

| Evidence | Meaning |
| --- | --- |
| PE1 has 16002 but not 16802 | PE2 offers no SID for 128, PE1 doesn't take part, or no path satisfies the constraints |
| The path for 16802 avoids a fast router | This router doesn't take part, or its links advertise no delay |
| 16802 is installed, and the customer's traffic stays on the IGP path | Nothing steers the traffic: check the color and the policy |

<!-- section: key-points -->
## Key points

- TI-LFA: a repair computed in advance by the router next to the failure, as a list of segments on the post-convergence path.
- It covers one link, node or SRLG failure, in any topology that has another path. It neither detects the failure nor prevents microloops.
- A prefix SID follows the shortest path; the adjacency SID forces a link that the metrics refuse.
- A Flexible Algorithm (128 to 255) = one metric plus constraints, computed by every participating router.
- Define, participate, offer a SID: three separate roles. Non-participants are pruned first.
- One prefix SID per algorithm, one label for the whole path. Traffic must still be steered onto it.
- The TI-LFA backup of an algorithm obeys the constraints of this algorithm.
