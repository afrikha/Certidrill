Between areas, OSPF isn't a pure link-state protocol. An area border router (ABR) doesn't pass on the map of an area: it passes a list of prefixes and costs. Most multiarea faults come from that step. This chapter follows a missing prefix from its area to the remote routing table, for IPv4 and IPv6, then looks at the summaries that hide, attract or lose traffic. Adjacencies and network types are assumed.

The case: R4 is in area 10, behind two ABRs, R1 and R2. They reach R3 through area 0. R3 is the ABR of area 20, where R5 lives. All run IOS XR.

<!-- section: follow-the-prefix | objectives: 1.2.1 -->
## Follow the prefix, one stage at a time

R5 has no route to 10.10.16.0/24, a network of R4. Four things must happen, in this order.

| Stage | Where to look | IPv4 command on IOS XR | If it fails |
| --- | --- | --- | --- |
| 1. R4 advertises the prefix in its router LSA (type 1) | An ABR of area 10 | `show ospf database router` | Interface not in OSPF, wrong area, interface down |
| 2. An ABR has an intra-area route and originates a type 3 LSA into area 0 | R1, R2, then R3 | `show ospf database summary 10.10.16.0` | Router that isn't an ABR, range, filter |
| 3. R3 uses that LSA and originates its own type 3 LSA into area 20 | R3, then R5 | The same command | R3 can't reach the ABR, filter, area type |
| 4. R5 installs the best route | R5 | `show route 10.10.16.0` | A better source of the same prefix |

The type 3 LSA changes its author at each border. Here are extracts from R3 for area 0, then from R5 for area 20:

```text
RP/0/RP0/CPU0:R3# show ospf database summary 10.10.16.0
  LS Type: Summary Links (Network)
  Link State ID: 10.10.16.0 (Summary Network Number)
  Advertising Router: 10.0.0.1
  Network Mask: /24
        TOS: 0  Metric: 15

RP/0/RP0/CPU0:R5# show ospf database summary 10.10.16.0
  LS Type: Summary Links (Network)
  Link State ID: 10.10.16.0 (Summary Network Number)
  Advertising Router: 10.0.0.3
  Network Mask: /24
        TOS: 0  Metric: 25
```

R1 is at cost 15 from the prefix. R3 is at cost 10 from R1, so it advertises 10 + 15 = 25. R5 adds its own cost to R3, and never sees R1.

> **Exam trap.** An LSA in the database isn't a route. If the type 3 LSA is there without a route, check that the *advertising router* is reachable as an ABR, with `show ospf border-routers`.

<!-- section: abr-rules | objectives: 1.2.1 -->
## The rules of the ABR, and what breaks them

An ABR follows three rules.

**1. Only intra-area routes go up to the backbone.** A type 3 LSA for area 0 is made from a route of the ABR's own nonbackbone area. An inter-area route learned from the backbone goes down into the other areas, never back up.

**2. Only the type 3 LSAs of the backbone count.** An ABR ignores those that it receives in a nonbackbone area. A shorter path through another area therefore stays unused.

**3. On Cisco, an ABR needs area 0.** RFC 3509 describes the Cisco reading: a router is an ABR if it is actively attached to several areas, and one of them is the backbone. A router between two areas without area 0 has the routes of both, but it originates no summary LSA and passes nothing from one to the other.

| Symptom | Cause | Repair |
| --- | --- | --- |
| Area 30 is attached to area 10 only, through R6, and learns nothing from it | R6 has no interface in area 0 | A link to area 0, or a virtual link through area 10 |
| After a core failure, half of the network lost the other half | Area 0 is cut in two | Repair area 0, or add a virtual link: rules 1 and 2 forbid the way through area 10 |
| One prefix is missing in every other area; the others are fine | Range with `not-advertise`, or a route policy on the area | Correct the range or the policy |
| Everything is missing behind one ABR | No route to that ABR in area 0 | Its adjacency in area 0 |

On IOS XR, a policy that filters type 3 LSAs is attached under the area, `route-policy NAME in` or `out`. On IOS XE, the tool is `area 10 filter-list prefix NAME in` or `out`. Chapter 36 covers their content.

**External routes.** The type 5 LSA crosses the normal areas unchanged, and a type 4 LSA tells the other areas how to reach the ASBR. A type 5 LSA without a route therefore usually means that the ASBR, or the forwarding address in the LSA, isn't reachable inside OSPF.

<!-- section: area-types | objectives: 1.2.1 -->
## Routes hidden by the area type

Some routes are missing because the area was built that way:

| Area 20 on R3 and R5 (IOS XR) | Type 3 from other areas | External routes from other areas | Default route |
| --- | --- | --- | --- |
| No keyword | Yes | Type 5 | Only if somebody originates one |
| `stub` | Yes | None | Type 3, from the ABR |
| `stub no-summary` on the ABR | The default only | None | Type 3, from the ABR |
| `nssa` | Yes | None; its own externals are type 7 | None unless you ask |
| `nssa default-information-originate` on the ABR | Yes | None; its own externals are type 7 | Type 7 |
| `nssa no-summary` on the ABR | The default only | None; its own externals are type 7 | Type 3, from the ABR |

All the routers of the area must agree on `stub` or `nssa`; otherwise there is no adjacency. `no-summary` is needed on the ABR only.

Two rules of RFC 3101 look like faults. Unless an ABR is set to translate always, only the reachable ABR with the highest router ID translates type 7 LSAs into type 5. The type 3 default of `nssa no-summary` wins over any type 7 default.

On IOS XR:

- To remove an option such as `no-summary`, enter `stub` or `nssa` again without the option. Cisco's guide warns that the `no` form can bring the adjacencies down.
- The default route of a stub area has a cost of 1. With two ABRs, `default-cost` under the area makes one of them the preferred exit.

> **Exam trap.** "R5 lost the external routes, but its inter-area routes are fine" describes a stub area or an NSSA. "R5 has one default route and nothing else from outside" describes `no-summary`. Neither is a fault in itself.

<!-- section: ospfv3 | objectives: 1.2.1 -->
## The same path in OSPFv3

On an IOS XR core, IPv6 usually runs in a second process, `router ospfv3`. Its areas, neighbors, database and ranges are separate. IPv4 can be perfect while IPv6 is broken on the same links. The stages are the same; the LSAs differ:

| Content | OSPFv2 | OSPFv3 | IOS XR command |
| --- | --- | --- | --- |
| Links of a router | Type 1, with its prefixes | Router LSA, **without prefixes** | `show ospfv3 database router` |
| Prefixes inside the area | In types 1 and 2 | Intra-area-prefix LSA | `show ospfv3 database prefix` |
| Prefixes from other areas | Type 3 | Inter-area-prefix LSA | `show ospfv3 database inter-area prefix` |
| Way to an ASBR | Type 4 | Inter-area-router LSA | `show ospfv3 database inter-area router` |

In an inter-area-prefix LSA, the link state ID is only a number. The prefix is in the body, in the lines `Prefix Address` and `Prefix Length`.

The router ID is still 32 bits. If an IOS XR router finds none, because it has no IPv4 address and no `router-id`, the OSPFv3 process can't run. It logs `%OSPFv3-4-NORTRID` and acts as if all its interfaces were passive. Configure `router-id` under `router ospfv3`.

> **Exam trap.** An IPv6 prefix that is absent from the router LSA isn't missing. In OSPFv3, it is in the intra-area-prefix LSA.

<!-- section: summarize | objectives: 1.2.2 -->
## Summarizing in the right place

Area 10 contains 10.10.16.0/24 to 10.10.23.0/24, and 2001:db8:10:10::/64 to 2001:db8:10:17::/64. Eight consecutive networks, aligned on a multiple of eight, make one block that is three bits shorter: 10.10.16.0/21 and 2001:db8:10:10::/61. (Hexadecimal `10` to `17` is eight values.)

```text
router ospf CORE
 area 10
  range 10.10.16.0 255.255.248.0
 !
!
router ospfv3 CORE
 area 10
  range 2001:db8:10:10::/61
 !
!
```

| Routes to summarize | Router | IOS XR | IOS XE |
| --- | --- | --- | --- |
| Internal routes of area 10 | Every ABR of area 10 | `range` under `area 10` | `area 10 range` |
| Redistributed routes | The ASBR | `summary-prefix` under the process | `summary-address` (OSPFv2), `summary-prefix` (OSPFv3) |
| Networks to hide | Every ABR of the area | `range` with `not-advertise` | The same keyword |

- The area in the command is the one that **contains** the networks, not the one that receives the summary.
- The range is active only if at least one intra-area route falls inside it. Without a component, there is no summary.
- An ABR can't summarize what it learned from another area. On R3, a range under area 20 has no effect on the networks of area 10, because they are inter-area routes there.
- The metric of the summary is the **highest** cost among its components, by RFC 2328 and by the IOS XR reference. On IOS XE, the method depends on `compatible rfc1583`; `cost` in the `area range` command sets the value and removes the question.

<!-- section: summary-faults | objectives: 1.2.2 -->
## Summaries that go wrong

**A summary on one ABR only.** R1 has the range, R2 doesn't. R3 receives the /21 from R1 and the eight /24 networks from R2. The longest match wins: all the traffic goes through R2. Configure the range on both.

**A summary that changes the path.** R3 is at cost 10 from R1 and from R2. Before the summary, it uses the best ABR for each network:

| Network | R1's cost | R2's cost | R3 through R1 | R3 through R2 | Choice |
| --- | --- | --- | --- | --- | --- |
| 10.10.16.0/24 to 10.10.19.0/24 | 15 | 25 | 25 | 35 | R1 |
| 10.10.20.0/24 to 10.10.23.0/24 | 35 | 12 | 45 | 22 | R2 |
| 10.10.16.0/21, on both ABRs | 35 | 25 | 45 | 35 | R2 for everything |

The packets toward 10.10.16.0/24 now pay 35 instead of 25. This isn't a fault: it is the price of the lost detail. If each network must keep its best exit, make two ranges, 10.10.16.0/22 and 10.10.20.0/22.

**A summary that attracts lost traffic.** The network 10.10.22.0/24 goes down. The /21 stays, because seven components remain, so R3 still sends the packets to R1 or R2. If the ABR has a default route toward the core, it could send them back: a loop. To prevent it, RFC 2328 asks the ABR to install a *discard* entry for each active range. On IOS XE, it is a route to `Null0`, present by default, and `no discard-route` removes it. On IOS XR, look for it with `show route`.

**A summary that is too wide.** 10.10.16.0/20 also covers 10.10.24.0 to 10.10.31.0. If these networks are in another area, R3 follows their specific routes while they exist. When one disappears, its traffic goes to area 10 and dies there.

**An area cut in two.** A failure inside area 10 separates R1 from R2, and each reaches four networks only. Both still advertise the /21, so R3 may choose the wrong ABR for half of the networks. Two ABRs that share a summary need a link between them inside the area.

> **Exam trap.** `summary-prefix` on an ABR doesn't summarize the networks of an area, and `range` doesn't summarize redistributed routes. If the specific routes are still there after the command, check their type first: `O IA`, or `O E1` and `O E2`.

<!-- section: key-points -->
## Key points

- Follow the prefix: router LSA, type 3 from the first ABR, type 3 from the second ABR, routing table.
- An ABR uses only the type 3 LSAs of area 0; on Cisco, a router without area 0 isn't an ABR.
- OSPFv3 has its own process, areas and ranges; prefixes are in the intra-area-prefix LSA; no router ID, no OSPFv3.
- `range` on every ABR of the area that contains the networks; `summary-prefix` on the ASBR.
- The summary takes the highest component cost on IOS XR, and needs one component to exist.
- One forgotten ABR attracts all the traffic by the longest match.
- The discard entry prevents the loop toward a missing component.
