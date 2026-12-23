Every evening, the link P1–P2 of a provider is full, while the longer way through P3 is almost empty. The IGP can't help: it sends everything on the shortest path, even when that path is congested. **MPLS traffic engineering** (MPLS TE) lets a router open a labeled tunnel on a path that it chooses. This chapter describes its three parts: what IS-IS and OSPF must announce, how RSVP builds the tunnel, and how fast reroute protects it.

```text
PE1 ---10--- P1 ---10--- P2 ---10--- PE2
              \         /            /
               15     15            /
                \     /            /
                   P3 ------30-----
```

The numbers are the metrics, equal in both directions. The shortest path from PE1 to PE2 is PE1–P1–P2–PE2, with a cost of 30.

<!-- section: te-idea | objectives: 3.2.1, 3.2.2 -->
## The idea: choose the path at the entrance

A **TE tunnel** is a label switched path that starts on one router, the **headend**, and ends on another, the **tail**. It goes one way only: the return traffic needs its own tunnel or follows the IGP.

| Step | Who works | Tool |
| --- | --- | --- |
| 1. Announce what each link can offer | Every router | IS-IS or OSPF, with TE extensions |
| 2. Compute a path that respects the constraints | The headend | CSPF, constrained shortest path first |
| 3. Build the tunnel, router by router | Every router of the path | RSVP-TE |
| 4. Send traffic into the tunnel | The headend | A static route, or the IGP computation of the headend (*autoroute*) |

A tunnel that is up carries nothing until step 4 sends traffic into it.

A tunnel on IOS XR shows most of the vocabulary. This one asks for 3 Gb/s (the unit is kbps):

```text
interface tunnel-te1
 ipv4 unnumbered Loopback0
 signalled-bandwidth 3000000
 autoroute announce
 destination 10.0.0.4
 fast-reroute
 path-option 10 dynamic
```

`dynamic` leaves the path to the headend; an explicit path lists the routers to cross.

<!-- section: igp-extensions | objectives: 3.2.1 -->
## What IS-IS and OSPF add

With TE extensions, a router also announces for each link:

| Attribute | Meaning |
| --- | --- |
| Maximum bandwidth | The capacity of the link |
| Maximum reservable bandwidth | How much RSVP may reserve on it: can be lower or higher than the capacity |
| Unreserved bandwidth | What remains, **for each of the eight priorities** (0 to 7) |
| TE metric | A second metric, for tunnels only. It can express delay, for example |
| Administrative group (affinity, color) | 32 bits that the operator defines: "satellite link", "leased link" |

The routers store this in a **TE database**. Normal routes don't use it.

| | IS-IS (RFC 5305) | OSPFv2 (RFC 3630) |
| --- | --- | --- |
| Link attributes | Sub-TLVs of the extended IS reachability TLV (22) | Opaque LSA of type 10 |
| Router address for TE | TLV 134, TE router ID | Router address TLV in the same LSA type |
| Scope | One level | One **area** |
| Condition | **Wide metrics**: the old TLVs have no place for these attributes | Opaque LSA support |

So the headend knows only its own area or level. It can't compute a complete path to a tail in another one.

**When does a router announce a change?** Periodically, and when the reserved bandwidth crosses a threshold. So the headend can work with a slightly old value, and the routers of the path make the final check.

> **Exam trap.** The IGP announces resources. It reserves nothing and distributes no TE label. RSVP does both.

<!-- section: cspf-example | objectives: 3.2.1 -->
## How the headend computes

**CSPF** works in two moves: remove the links that don't satisfy the constraints, then find the shortest path in what is left. Every link here can reserve 8 Gb/s:

| Link | Metric | Reserved | Free |
| --- | --- | --- | --- |
| PE1–P1 | 10 | 1 | 7 |
| P1–P2 | 10 | 6 | 2 |
| P2–PE2 | 10 | 3 | 5 |
| P1–P3 | 15 | 1 | 7 |
| P3–P2 | 15 | 2 | 6 |
| P3–PE2 | 30 | 0 | 8 |

| Request from PE1 to PE2 | Links removed | Path | Cost |
| --- | --- | --- | --- |
| 2 Gb/s | None | PE1–P1–P2–PE2 | 30 |
| 3 Gb/s | P1–P2 | PE1–P1–P3–P2–PE2 | 50 |
| 6 Gb/s | P1–P2, P2–PE2 | PE1–P1–P3–PE2 | 55 |
| 7.5 Gb/s | All but P3–PE2 | None: the tunnel stays down | – |

An affinity works in the same way. If the tunnel must avoid leased links and P3–P2 is one, the 3 Gb/s request goes by P3–PE2, cost 55.

"Free" means **not reserved**. It isn't the measured load. A link without traffic can refuse a tunnel, and a congested link can accept one.

<!-- section: rsvp-signaling | objectives: 3.2.2 -->
## RSVP builds the tunnel

**RSVP** is a signaling protocol, not a routing protocol. RSVP-TE (RFC 3209) is its extension for tunnels. Two messages are essential:

| Message | Direction | What it does |
| --- | --- | --- |
| **Path** | Headend to tail | Follows the computed list of routers, asks each one for a label, and gives the bandwidth and the priorities. Each router creates a state |
| **Resv** | Tail to headend, through the same routers | Each router gives its label to the previous one, and the reservation is made |

**PathErr** tells the headend about a refusal or a failure; **ResvErr** goes the other way, about a reservation. **PathTear** and **ResvTear** delete the states.

For a 1 Gb/s tunnel PE1–P1–P2–PE2, the Resv messages carry these labels:

| From | To | Label | Meaning for data |
| --- | --- | --- | --- |
| PE2 | P2 | Implicit null | P2 pops |
| P2 | P1 | 24302 | P1 swaps 24301 for 24302 |
| P1 | PE1 | 24301 | PE1 pushes 24301 |

**Admission control.** Each router compares the request with the bandwidth that is still free. If there isn't enough, it refuses with a PathErr, and the headend looks for another path.

**Soft state.** The states live only if they are refreshed. Without refreshes, the state expires. *Summary refresh* renews many states in one message. This state **on every router of the path** is the price of RSVP-TE, and segment routing removes it (chapter 34).

> **Exam trap.** The reservation is an account kept at signaling time. It isn't a policer: to limit the real traffic of a tunnel, you need a QoS policy (chapter 49).

<!-- section: priorities-make-before-break | objectives: 3.2.2 -->
## Priorities, and changes without loss

Each tunnel has two priorities, from **0 (best) to 7 (worst)**:

- **setup priority**: its strength when it asks for bandwidth;
- **holding priority**: its strength when it defends what it has.

A new tunnel can take the bandwidth of an established one if its setup priority is better than the holding priority of the other. This is **preemption**. On P1–P2, 6 Gb/s are held by tunnels with holding priority 5:

| New request: 3 Gb/s | Sees as available on P1–P2 | Path |
| --- | --- | --- |
| Setup priority 6 | 8 − 6 = 2 Gb/s | Through P3, cost 50 |
| Setup priority 3 | 8 Gb/s | PE1–P1–P2–PE2, cost 30; some old tunnels can be preempted |

The setup priority of a tunnel shouldn't be better than its own holding priority. Otherwise two tunnels could keep taking the place of each other.

**Make-before-break.** When a tunnel must move or grow, the headend builds the new path first, moves the traffic, then removes the old one. Where both use the same link, RSVP shares the reservation (*shared explicit* style). A tunnel that grows from 3 to 4 Gb/s on the same link reserves 4 there, not 7.

<!-- section: frr-link-node | objectives: 3.2.3 -->
## Fast reroute: repair next to the failure

Without protection, the headend must learn of the failure, compute a path and signal it. That is slow. **Fast reroute** (FRR, RFC 4090) prepares a **backup tunnel** before the failure. The router just before the failure uses it at once, to repair in tens of milliseconds.

| Term | Meaning |
| --- | --- |
| **PLR**, point of local repair | The router before the failure; headend of the backup tunnel |
| **MP**, merge point | Where the backup tunnel joins the original path again |
| **NHOP** backup tunnel | Ends at the **next hop**: protects against the failure of the **link** |
| **NNHOP** backup tunnel | Ends at the **next-next hop**: protects against the failure of the next **node**, and of the link to it |

The tunnel PE1–P1–P2–PE2, seen from P1:

| Protection | Backup tunnel | Merge point | If the link P1–P2 fails | If the router P2 fails |
| --- | --- | --- | --- | --- |
| Link (NHOP) | P1–P3–P2 | P2 | Repaired | **Lost** until the headend acts: the backup ends on the dead router |
| Node (NNHOP) | P1–P3–PE2 | PE2 | Repaired | Repaired |

One backup tunnel can serve many tunnels, thanks to the label stack. When P1–P2 fails with link protection:

| Router | Action | Stack that leaves |
| --- | --- | --- |
| PE1 | Nothing changes | 24301 |
| P1 | Swaps 24301 for 24302 as before, then **pushes** 24401, the label of the backup tunnel | 24401, 24302 |
| P3 | Pops 24401 | 24302 |
| P2 | Receives the label that it expects, and continues | None (P2 pops) |

With an NNHOP tunnel, P1 must use the label that the merge point expects, not that of P2. It learns it from the labels recorded in the Resv message.

Two conditions: the headend asks for protection (`fast-reroute` in the extract above), **and** a backup tunnel exists on the router before the failure. It must not cross the element that it protects.

**Afterwards.** The backup path is temporary. The headend, informed by RSVP or the IGP, signals a new path and moves the traffic to it.

> **Exam trap.** The PLR repairs, the headend reoptimizes. And a tunnel protected against a link failure isn't protected against a node failure.

<!-- section: lfa-idea | objectives: 3.2.3 -->
## Fast reroute without tunnels: the loop-free alternate

IP networks without RSVP have another tool. A **loop-free alternate** (LFA, RFC 5286) is a neighbor that can take the traffic without sending it back. The router finds it alone, from its link-state database, and installs it in advance.

The rule: neighbor N is loop-free for destination D, seen from S, if **distance(N, D) is less than distance(N, S) + distance(S, D)**. For P1 toward PE2, the distance is 20 through P2. If P1–P2 fails:

| Neighbor of P1 | Its distance to PE2 | Its distance to P1 + 20 | Loop-free? |
| --- | --- | --- | --- |
| P3 | 25 (through P2) | 15 + 20 = 35 | Yes: 25 is less than 35 |
| PE1 | 30 | 10 + 20 = 30 | No: 30 isn't less than 30, its path can return to P1 |

P3 protects the link here, but not the router P2, because its own shortest path crosses P2.

| | RSVP-TE fast reroute | LFA |
| --- | --- | --- |
| Protects | TE tunnels that ask for it | Prefixes of the IGP |
| Prepared by | A signaled backup tunnel | A local computation |
| Coverage | Any failure that a backup tunnel can avoid | Depends on the topology and the metrics |

TI-LFA (chapter 36) removes this limit with segment routing.

<!-- section: key-points -->
## Key points

- The IGP announces, the headend computes, RSVP signals, a steering method fills the tunnel.
- IS-IS needs wide metrics; OSPF uses opaque LSAs of type 10. The view stops at the area or level.
- CSPF removes the links that fail a constraint, then takes the shortest path.
- Path goes to the tail; Resv returns with the labels and the reservation. States need refreshes.
- Priorities: 0 is best. Setup attacks, holding defends.
- A reservation is an account, not a limit on traffic.
- NHOP protects the link; NNHOP protects the node and the link. The PLR repairs, the headend reoptimizes.
- An LFA doesn't send the packet back; not every topology offers one.
