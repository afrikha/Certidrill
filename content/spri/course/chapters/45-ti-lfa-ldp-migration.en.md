Two promises often justify segment routing in a network that already runs LDP: a repair path for every destination, and one protocol less. The first is **TI-LFA**. The second needs a migration without an interruption: LDP and segment routing live together, a router prefers one or the other, and a **mapping server** speaks for the routers that don't know segment routing. The SRGB is 16000 to 23999 everywhere in this chapter.

<!-- section: why-ti-lfa | objectives: 4.2.3 -->
## What TI-LFA adds to the loop-free alternates

Chapter 113 sets the condition for a loop-free alternate (LFA): a neighbor that doesn't send the packet back. Some topologies have no such neighbor. TI-LFA (Topology-Independent LFA, RFC 9855) removes the limit, because the router can **impose** a path with segments.

| | LFA | Remote LFA | TI-LFA |
| --- | --- | --- | --- |
| Repair through | A direct neighbor | A distant node, by a tunnel | A list of segments |
| Coverage | Depends on the topology | Wider, about 90 to 95 % of destinations according to Cisco | Any topology with an alternate path |
| Extra session | None | Targeted LDP to the distant node | None: the SIDs are already in the IGP database |
| Path during the repair | Any loop-free one | Any loop-free one | The **post-convergence** path |

The last line matters. The repair takes the path that the IGP will choose after it has converged. So traffic moves once, not twice, and capacity planning has one case to study.

TI-LFA is **local** and calculated **in advance**. The router next to the failure (the point of local repair) installs a backup for each destination. When its link fails, it uses the backup at once, without a message to anyone, until its IGP has converged. A failure elsewhere isn't its business.

It protects against one failure: a link, a neighbor node, or a group of links with a shared risk (SRLG).

<!-- section: repair-list | objectives: 4.2.3 -->
## Build a repair list by hand

Two sets of routers are enough, for a protected link:

- **P-space**: the routers that the protecting router reaches without using the link, not even on an equal-cost path. The *extended* P-space also counts what its other neighbors can reach without it.
- **Q-space**: the routers that can reach the **destination** without using the link.

```text
R1 ----10---- R2 ----10---- R5      Protected link: R1-R2
|             |                     Destination: R5, 10.0.0.5, index 5
10            10                    R3 has index 3, R4 has index 4
|             |
R3 ----M----- R4
```

**Case A, M = 10.** R3 costs 30 to R5 by both sides, so it can send the packet back: 30 is not less than 10 + 20, and there is no LFA. R3 reaches R4 directly (10): R4 is in the extended P-space. R4 reaches R5 through R2: it is in the Q-space. R4 is in both, a **PQ node**. One segment is enough.

**Case B, M = 40.** R3 now reaches R4 through R1 and R2 (30), so R4 leaves the P-space. R3 reaches R5 through R1, so it isn't in the Q-space. No router is in both sets: remote LFA has no solution. TI-LFA goes to the P node, R3, then forces the link to R4 with the **adjacency SID** of R3, here 24034.

| Case | Repair | Labels sent by R1 to R3 | What happens |
| --- | --- | --- | --- |
| A | Node SID of R4 | 16004, 16005 | R3 pops 16004 and sends to R4. R4 sends to R2 with 16005. R2 pops it and sends to R5 |
| B | Adjacency SID R3–R4 | 24034, 16005 | R3 pops 24034 and must use the link to R4. Then, as in case A |

In case B, the node SID of R3 isn't needed on the wire, because R3 is the direct neighbor.

| Position of the nodes on the post-convergence path | Repair list |
| --- | --- |
| A direct neighbor is in P and Q | Empty: like an LFA |
| A distant node is in P and Q | One node SID |
| P and Q are different and adjacent | Node SID of P, adjacency SID from P to Q |
| P and Q are farther apart | More segments |

> **Exam trap.** The adjacency SID appears because the metrics refuse the wanted path. A node SID always follows the shortest path of the router that reads it. Only an adjacency SID forces a link.

<!-- section: ti-lfa-configuration | objectives: 4.2.3 -->
## Configure and verify

Segment routing must work first: enabled in the IGP, with prefix SIDs on the routers used for the repair (chapter 44). On IOS XR, in IS-IS and in OSPF, there are **two** lines:

```text
router isis 1
 interface GigabitEthernet0/0/0/1
  address-family ipv4 unicast
   fast-reroute per-prefix
   fast-reroute per-prefix ti-lfa
```

```text
router ospf 1
 area 0
  interface GigabitEthernet0/0/0/1
   fast-reroute per-prefix
   fast-reroute per-prefix ti-lfa
```

The first line alone gives ordinary LFA. In OSPF, both can also be set for the process or for the area.

On IOS XE, IS-IS takes the two lines in the process, with the level. OSPF is similar:

```text
router isis
 fast-reroute per-prefix level-2 all
 fast-reroute ti-lfa level-2
!
router ospf 1
 fast-reroute per-prefix enable prefix-priority low
 fast-reroute per-prefix ti-lfa
```

On IOS XE, the interface setting wins over the process in IS-IS, and the area setting over the process in OSPF. One interface can be excluded.

**Link protection** is what you get by default. To prefer a repair that also avoids the neighbor, or the links with the same risk, add a tiebreaker: `fast-reroute per-prefix tiebreaker node-protecting index 100`, or `srlg-disjoint`. It is a preference: the router uses such a path when one exists. For SRLG, the groups must be configured on the links (chapter 47).

| To see | Command |
| --- | --- |
| The backup in the routing table, IOS XR | `show route ipv4 10.0.0.5/32 detail`: `Backup (TI-LFA)` and the repair node |
| The backup labels, IOS XR | `show mpls forwarding labels 16005`: a second line for the backup |
| The repair tunnels, IOS XE | `show isis fast-reroute ti-lfa tunnel`, `show ip ospf fast-reroute ti-lfa tunnels` |
| The backup of one prefix, IOS XE | `show ip route 10.0.0.5`: `Repair Path`, with an `MPLS-SR-Tunnel` |

| Symptom | Cause to check |
| --- | --- |
| Some prefixes have a backup, others none | Only `fast-reroute per-prefix` is present, without `ti-lfa` |
| No backup through a router that has a good path | Segment routing or the prefix SID is missing on this router |
| No backup for a long repair path | Too many labels for the hardware |
| Backup present, but short losses when the network converges | Microloops: TI-LFA doesn't treat them |

On IOS XR, the IGP programs a backup of up to three labels itself, the label of the destination included. For more, up to ten, it creates an SR policy automatically.

**Microloops** appear when routers converge at different speeds. They concern other routers, or the moment after the repair. Microloop avoidance is a separate function, which completes TI-LFA. On IOS XR, it is `microloop avoidance segment-routing`, under the IS-IS address family or the OSPF process.

On IOS XE, TI-LFA in OSPF protects both LDP and IP traffic. So its benefit can come **before** the services leave LDP.

<!-- section: sr-prefer | objectives: 4.2.4 -->
## LDP and segment routing together: which label?

Both can run on the same routers without a conflict: each installs its own incoming labels. The choice exists in one place, where a router **pushes** a label on an IP packet and has two candidates for the same prefix. By default, **LDP wins** (RFC 8661 recommends it). To change that:

| System | Command |
| --- | --- |
| IOS XR, IS-IS | `segment-routing mpls sr-prefer`, under `address-family ipv4 unicast` |
| IOS XR, OSPF | `segment-routing sr-prefer` |
| IOS XE | `sr-label-preferred`, under `segment-routing mpls`, `set-attributes`, `address-family ipv4` |

The command is **local**. On PE1, it changes the traffic that enters at PE1. The return traffic follows the choice of the other PE. Nothing is announced, and the routers in the middle switch both kinds of label.

> **Exam trap.** Segment routing is enabled everywhere, the SIDs are correct, and the traffic still uses LDP labels. Nothing is broken: `sr-prefer` is missing on the ingress router.

<!-- section: mapping-server | objectives: 4.2.4 -->
## The mapping server speaks for LDP routers

`sr-prefer` can't choose a label that doesn't exist. A router that knows only LDP announces no SID, so nobody can reach it with segment routing. A **mapping server** (SRMS) announces the prefix SID in its place, in the IGP.

Here PE1, P2 and P3 run segment routing only, P5, P6 and PE7 run LDP only, and P4 runs both. The loopbacks are 10.0.0.1 to 10.0.0.7, and P2 is the server:

```text
segment-routing
 mapping-server
  prefix-sid-map
   address-family ipv4
    10.0.0.5/32 5 range 3
!
router isis 1
 address-family ipv4 unicast
  segment-routing prefix-sid-map advertise-local
```

The range counts prefixes and SIDs together: 10.0.0.5 has index 5, 10.0.0.6 index 6, 10.0.0.7 index 7. The label of PE7 is 16007.

- Two steps are necessary: **write** the map, and **announce** it with `advertise-local`. In OSPF, the second line is under the process.
- The other routers are clients by default. `segment-routing prefix-sid-map receive disable` stops this.
- The server works in the control plane only. It can be anywhere in the IGP area or level, outside the path of the traffic.
- Between IS-IS levels, add `domain-wide`. Each IS-IS instance needs its own server.
- Use two servers with the **same** map for redundancy.
- If a prefix has a SID in its **own** advertisement and another from a server, the first one wins.

<!-- section: interworking | objectives: 4.2.4 -->
## At the border: P4 joins two label worlds

| Direction | PE side | At P4 | Then |
| --- | --- | --- | --- |
| PE1 to PE7 (segment routing to LDP) | PE1 pushes 16007; P2 and P3 keep it | Swaps 16007 for the LDP label of P5 | P5 swaps, P6 pops, PE7 |
| PE7 to PE1 (LDP to segment routing) | PE7 pushes the LDP label of P6; P6 and P5 swap | Swaps its own LDP label for 16001 | P3 keeps 16001, P2 pops, PE1 |

**Segment routing to LDP needs the mapping server. LDP to segment routing doesn't.** In the second direction, P4 already knows the SID of PE1 and gives an LDP label for it to P5. So a missing map breaks one direction only.

| Symptom | Cause |
| --- | --- |
| PE1 has a segment routing label for P4, none for PE7 | No map, or a map without `advertise-local` |
| Only one client ignores the map | `receive disable` on this router |
| Clients of another IS-IS level have no entry | `domain-wide` is missing |
| PE7 becomes capable and announces index 70, the label changes to 16070 | Normal: its own SID wins over the map |
| `show segment-routing mapping-server prefix-sid-map ipv4` is correct on the server, and the IGP database shows nothing | The announcement, not the map |

<!-- section: migration-steps | objectives: 4.2.4 -->
## The migration in order

1. Choose one SRGB and one index for each loopback, LDP-only routers included.
2. Enable segment routing in the IGP. LDP stays, and still carries the services.
3. If some routers will stay on LDP, announce their SIDs with the mapping servers.
4. Check that each ingress PE has a segment routing label for each other PE.
5. Set `sr-prefer` on **one** PE, test, then on the others. To go back, remove it: LDP is still there.
6. Remove LDP last, when all traffic uses segment routing and no path crosses a router that needs LDP.

The two classic mistakes are step 6 before step 4, and `sr-prefer` presented as the solution for a router without segment routing.

<!-- section: key-points -->
## Key points

- TI-LFA: a local, calculated repair with segments, on the post-convergence path, for a link, a node or an SRLG.
- PQ node: one node SID. Separate P and Q: node SID, then adjacency SID.
- IOS XR needs `fast-reroute per-prefix` **and** `fast-reroute per-prefix ti-lfa`. Microloops are another subject.
- By default LDP is preferred. `sr-prefer` (IOS XR) or `sr-label-preferred` (IOS XE) changes the local router only.
- The mapping server announces SIDs for LDP routers: segment routing to LDP needs it, the reverse doesn't.
- The prefix's own SID wins over the map. Clients are active by default, `advertise-local` isn't.
- Remove LDP at the end.
