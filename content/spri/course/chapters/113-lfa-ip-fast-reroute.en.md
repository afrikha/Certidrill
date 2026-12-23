After a link failure, the IGP needs time to flood, calculate and program the new next hops. Until then, the router next to the failure discards the packets, often for hundreds of milliseconds. IP fast reroute (IPFRR) prepares the answer in advance: for each prefix, the router stores a second next hop that is known to be safe. This second next hop is a **loop-free alternate**, or LFA (1.7.f). Cisco's target is a switch to the backup in about 50 ms.

This chapter covers LFA with plain IP. Segment routing removes its main limit: TI-LFA is in chapter 45.

<!-- section: idea | objectives: 1.7.6 -->
## A local repair, for a short time

The router that sees the failure is the **point of local repair**. It acts alone:

1. **Before the failure**, it calculates its normal routes, then checks each neighbor as a possible backup. The backup is installed in the forwarding table next to the primary path.
2. **At the failure**, detected by loss of signal or by BFD (chapter 112), it switches to the backup. No other router has to know anything yet.
3. **Afterwards**, the IGP converges as usual, and the new best path replaces the backup.

Nothing is signaled and nothing is added to the packet. So the neighbor that receives a diverted packet forwards it with **its own** normal routing table. All the theory of LFA comes from that: the neighbor must not send the packet back.

An equal-cost path is already a repair. If two next hops share the load and one fails, the other takes all the traffic.

> **Exam trap.** LFA protects only against a failure next to the router that repairs. For a link two hops away, that router has nothing to do: the router attached to the link repairs.

<!-- section: conditions | objectives: 1.7.6 -->
## The three inequalities

RFC 5286 uses four letters: S is the router that repairs, E its primary next hop, N the neighbor tested, D the destination. The distances are the shortest IGP distances.

| Condition | Inequality | What it proves |
| --- | --- | --- |
| Loop-free (link protection) | `D(N,D) < D(N,S) + D(S,D)` | N doesn't send the packet back through S |
| Downstream path | `D(N,D) < D(S,D)` | N is closer to D than S is |
| Node protection | `D(N,D) < D(N,E) + D(E,D)` | N doesn't go through E either |

Four remarks answer many questions:

- The sign is **strictly less than**. In case of equality, N may have an equal-cost path back through S, so it is refused.
- Every downstream neighbor is loop-free; the reverse is false.
- The first inequality protects against the failure of the **link** S–E. If the **router** E fails, only the third one guarantees that the backup avoids it.
- A neighbor that has the IS-IS overload bit set is never an alternate, even if it passes the tests (RFC 5286).

On a broadcast link, a fourth condition checks that N doesn't use the same LAN. This is a reason to configure core links as point-to-point.

<!-- section: worked-example | objectives: 1.7.6 -->
## A calculation to know how to do

R1 is S, R2 is E, and the destination is behind R4. The metrics are symmetric.

| Link | Metric |
| --- | --- |
| R1–R2 | 10 |
| R2–R4 | 10 |
| R1–R3 | 10 |
| R3–R4 | 15 |
| R1–R5 | 15 |
| R5–R2 | 5 |
| R1–R6 | 10 |
| R6–R4 | 40 |

The primary path is R1–R2–R4, with a distance of 20. First, write the distances of each neighbor. Always look for the shortest path: R6 reaches R4 through R1, for 30, not by its direct link of 40.

| Neighbor N | D(N,R4) | D(N,R1) | D(N,R2) |
| --- | --- | --- | --- |
| R3 | 15 | 10 | 20 |
| R5 | 15 | 15 | 5 |
| R6 | 30 | 10 | 20 |

Then apply the conditions. D(R1,R4) is 20 and D(R2,R4) is 10.

| N | Loop-free? | Downstream? | Node-protecting? | Result |
| --- | --- | --- | --- | --- |
| R3 | `15 < 10 + 20`: yes | `15 < 20`: yes | `15 < 20 + 10`: yes | Protects against the loss of the link and of R2 |
| R5 | `15 < 15 + 20`: yes | `15 < 20`: yes | `15 < 5 + 10`: **no** | Protects against the loss of the link only |
| R6 | `30 < 10 + 20`: **no** | `30 < 20`: no | `30 < 20 + 10`: no | Not an LFA |

R6 fails by equality. R6 has a physical link to R4, but its routing table sends the packet back to R1. A cable isn't enough: the metric decides.

If R1 used R5 and the router R2 had failed, R5 would send the packets toward the dead router until the IGP converges.

The total metric of a backup is the metric of the link to N plus D(N,D): 10 + 15 = 25 through R3, and 15 + 15 = 30 through R5.

<!-- section: per-link-per-prefix | objectives: 1.7.6 -->
## Per-link or per-prefix, and the choice between candidates

| | Per-link LFA | Per-prefix LFA |
| --- | --- | --- |
| Calculation | One backup for all the destinations reached through the link | One backup for each prefix |
| Coverage | Smaller: one neighbor must suit every destination | Larger: each prefix can use a different neighbor |

Per-prefix is the usual choice. On IOS XR, OSPF accepts one of the two modes on each interface, and different interfaces can use different modes.

When several neighbors qualify, **tiebreakers** choose one for each prefix. The commands are `fast-reroute per-prefix tiebreaker` on IOS XR and `fast-reroute per-prefix tie-break` on IOS XE.

| Tiebreaker | IOS XR keyword (IS-IS) | It prefers |
| --- | --- | --- |
| Node-protecting | `node-protecting` | A backup that avoids the next router |
| Downstream | `downstream` | A neighbor closer to the destination |
| SRLG | `srlg-disjoint` | A backup outside the shared risk group of the primary link (two fibers in one duct) |
| Line card disjoint | `lc-disjoint` | Another line card |
| Lowest repair path metric | `lowest-backup-metric` | The lowest total metric |

A rule that would eliminate all the candidates is skipped. So a preference for node protection never leaves a prefix without a backup when a link-protecting one exists.

<!-- section: configuration | objectives: 1.7.6 -->
## Configure and verify

Configure LFA explicitly: the IOS XR command references say that it is off by default, but the current guide says that it is on. On IOS XR, enable it under the interface **to protect**, not under the interface that will carry the backup:

```text
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# interface GigabitEthernet0/0/0/1
RP/0/RP0/CPU0:R1(config-isis-if)# point-to-point
RP/0/RP0/CPU0:R1(config-isis-if)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-isis-if-af)# fast-reroute per-prefix
RP/0/RP0/CPU0:R1(config-isis-if-af)# commit
```

| Protocol | IOS XR | IOS XE |
| --- | --- | --- |
| IS-IS | `fast-reroute per-prefix`, address family of the interface | `fast-reroute per-prefix level-2 all` under `router isis` |
| OSPF | `fast-reroute per-prefix` under the process, area or interface | `fast-reroute per-prefix enable prefix-priority low` under `router ospf` |
| Keep an interface out of the backups (OSPF) | `fast-reroute per-prefix exclude interface` | `ip ospf fast-reroute per-prefix candidate disable` on the interface |

On IOS XE, the OSPF keyword `prefix-priority low` makes all the prefixes eligible. With `high`, only the prefixes selected as important by a route map are protected. A question about loopbacks protected while customer prefixes aren't may rest on this word.

Suppose that R4 announces 10.4.0.0/24 with a metric of 0. Extract on R1, where Gi0/0/0/1 goes to R2 and Gi0/0/0/2 to R3:

```text
RP/0/RP0/CPU0:R1# show isis fast-reroute 10.4.0.0/24 detail
L2 10.4.0.0/24 [20/115] low priority
     via 10.0.12.2, GigabitEthernet0/0/0/1, R2
       FRR backup via 10.0.13.3, GigabitEthernet0/0/0/2, R3
       P: No, TM: 25, LC: No, NP: Yes, D: Yes
```

| Field | Meaning | Here |
| --- | --- | --- |
| `[20/115]` | Metric, administrative distance | 20 through R2 |
| `P` | The backup is itself a primary path (equal cost) | No |
| `TM` | Total metric through the backup | 25 |
| `LC` | Line card disjoint | No: both interfaces are on the same card |
| `NP` | Node-protecting | Yes |
| `D` | Downstream | Yes |

`show isis fast-reroute summary` counts the protected and unprotected prefixes. Run it first: LFA gives no error when a prefix has no backup.

<!-- section: limits | objectives: 1.7.6 -->
## Where LFA fails, and what comes next

**The ring.** S, A, B and C form a ring, every link has a metric of 10, and S sends to A. The only other neighbor is C. The distance from C to A is 20 on both sides, through B or through S. The test is `20 < 10 + 10`: no. S has no LFA for A, although the ring offers another path.

| Solution | Idea | Limit |
| --- | --- | --- |
| Change a metric | With 9 on A–B, the distance from C to A is 19: the test passes | It moves normal traffic, and can break another protection |
| Remote LFA (RFC 7490) | Send the packet in a tunnel to a router farther away (here B), which reaches A without the failed link | A tunnel is needed: LDP on IOS XR. Some topologies still have no solution |
| TI-LFA (RFC 9855) | Impose the repair path with segments | Segment routing is required: chapter 45 |

Other limits come from the Cisco guides:

| Limit | Consequence |
| --- | --- |
| Same level or area | No LFA is calculated through another level or area |
| Point-to-point interfaces (IS-IS) | A LAN with one neighbor must be declared `point-to-point` |
| Physical interfaces and port channels | With IS-IS, subinterfaces and tunnels aren't protected |
| BGP PIC on the same interface | Accepted, if both features don't protect the same prefix |

**Micro-loops.** After the repair, the routers don't all install their new routes at the same moment. Two routers can send a packet to each other for a short time. LFA doesn't prevent this. Equal SPF timers on all the routers reduce it (chapter 112).

| Symptom | Evidence | Cause |
| --- | --- | --- |
| Some prefixes lose traffic for a second, others don't | `show isis fast-reroute` shows a backup only for the second group | No neighbor passes the inequality for the first group |
| No prefix is protected on one interface | The interface is a LAN, or lacks the command | Add `point-to-point` or `fast-reroute per-prefix` |
| Good repair for a cut fiber, not for a router reload | `NP: No` | The backup crosses the same next router |
| Backup present, slow repair | No BFD on a link that crosses a switch | The failure is detected late |

> **Exam tip.** Do the calculation in this order: the neighbor's own shortest path to D, its distance to S, the primary distance, then the strict comparison. Most wrong answers use the direct link of the neighbor in place of its shortest path.

<!-- section: key-points -->
## Key points

- LFA = a precomputed next hop, used by the router next to the failure until the IGP converges. No signaling, no tunnel.
- Loop-free: `D(N,D) < D(N,S) + D(S,D)`, strictly. Node protection: `D(N,D) < D(N,E) + D(E,D)`.
- A neighbor with a cable to the destination isn't always an LFA; its shortest path decides.
- Per-prefix covers more than per-link. Equal-cost paths already protect each other.
- `fast-reroute per-prefix` goes under the protected interface on IOS XR; verify with `show isis fast-reroute` and read `NP` and `TM`.
- Rings are badly covered: remote LFA adds a tunnel, TI-LFA uses segments.
