In one OSPF area, every router stores every link, and each change makes all of them calculate again. A provider with hundreds of aggregation routers cuts the network into areas: the detail stays inside, and only prefixes cross the border. This chapter configures these areas, chooses their type, then follows each kind of route. Adjacencies and costs are in chapter 23, route policies in chapter 26, missing routes in chapter 211.

The case: R1 (IOS XR) joins area 0 to area 10, an aggregation area with the networks 10.10.32.0/24 to 10.10.47.0/24. R5 (IOS XE) joins area 0 to area 20. R2 and R3 (IOS XR) are in area 0 and connect other networks.

<!-- section: areas | objectives: 2.2.3 -->
## Areas and router roles

**Area 0** is the backbone. Every other area connects to it, and the traffic between two areas crosses it. An interface belongs to one area, so the border passes **through** a router, not along a link.

| Role | Definition | In the case |
| --- | --- | --- |
| Internal router | All its interfaces are in one area | Routers inside area 10 |
| Area border router (ABR) | Interfaces in area 0 and in another area; one database for each area | R1, R5 |
| Autonomous system boundary router (ASBR) | Brings routes from outside OSPF | R2, R3 |

An area number has 32 bits. You can write it as a number or like an address: area 10 and area 0.0.0.10 are the same area for the neighbors. On IOS XR, keep the same form in the whole configuration.

One exception to "one area": on IOS XR, `multi-area-interface` adds an existing point-to-point link between two ABRs to a second area. Without it, traffic inside area 10 never uses a faster link of area 0, because an intra-area path always wins.

**Addressing.** Give each area a block of consecutive networks. Area 10 has sixteen /24 networks that begin at a multiple of 16, so one prefix covers them: 10.10.32.0/20. In IPv6, 2001:db8:a:20::/64 to 2001:db8:a:2f::/64 make 2001:db8:a:20::/60.

An ABR has two areas in one process. On R1:

```text
router ospf CORE
 router-id 10.0.0.1
 area 0
  interface HundredGigE0/0/0/0
   network point-to-point
  !
 !
 area 10
  interface TenGigE0/0/0/5
   network point-to-point
  !
 !
!
```

On IOS XE, each interface names its area: `ip ospf 1 area 0` on one, `ip ospf 1 area 20` on the other. For IPv6, repeat the areas under `router ospfv3` on IOS XR, or with `ospfv3 1 area 20 ipv6` on the IOS XE interface.

If an area can't reach area 0 directly, a **virtual link** crosses another area to extend the backbone. It is configured on the two ABRs, in the area that is crossed, with the router ID of the other end. On IOS XR, it is `virtual-link 10.0.0.4` under `area 10`; on IOS XE, `area 10 virtual-link 10.0.0.1`. It is a repair, not a design, and it can't cross a stub area.

<!-- section: lsa-types | objectives: 2.2.2 -->
## What each LSA carries

A link-state advertisement (LSA) is one entry of the database. Its type says who wrote it and how far it goes.

| OSPFv2 type | Written by | Content | Travels in |
| --- | --- | --- | --- |
| 1, router | Every router | Its links and their costs | Its area |
| 2, network | The DR of a segment | The routers of the segment | Its area |
| 3, summary | An ABR | A prefix of another area, with a cost | One area |
| 4, ASBR summary | An ABR | The way to an ASBR of another area | One area |
| 5, external | An ASBR | A prefix from outside OSPF | All normal areas |
| 7, NSSA external | An ASBR in an NSSA | A prefix from outside OSPF | Its NSSA only |

Types 1 and 2 are the map; type 3 is only a list of prefixes. A router of area 20 knows that 10.10.32.0/24 is behind R5 at a certain cost, and nothing about the links of area 10. When a link of area 10 fails, the other areas receive at most a new type 3 LSA.

The name "summary" is misleading. By default, an ABR writes **one type 3 LSA for each prefix**. It aggregates nothing until you configure a range.

OSPFv3 keeps the roles and changes two points. Types 3 and 4 are named **inter-area-prefix** and **inter-area-router**. And the router LSA no longer contains prefixes: they travel in an **intra-area-prefix** LSA.

> **Exam trap.** A type 5 LSA crosses the ABRs unchanged; a type 3 LSA is written again by each ABR. A range on an ABR therefore acts on internal prefixes, never on type 5.

<!-- section: area-types | objectives: 2.2.3 -->
## Area types: what enters the area

An area with one way out doesn't need every external route.

| Area type | Type 3 from other areas | Type 5 | An ASBR inside? | Default route from the ABR |
| --- | --- | --- | --- | --- |
| Normal | Yes | Yes | Yes | No |
| Stub | Yes | No | No | Yes, type 3 |
| Totally stubby | Only the default | No | No | Yes, type 3 |
| NSSA (not-so-stubby area) | Yes | No | Yes, with type 7 | Only if you ask for it, type 7 |
| Totally NSSA | Only the default | No | Yes, with type 7 | Yes, type 3 |

| Area type | IOS XR, under `area 20` | IOS XE, under the process |
| --- | --- | --- |
| Stub | `stub` | `area 20 stub` |
| Totally stubby | `stub no-summary` | `area 20 stub no-summary` |
| NSSA | `nssa` | `area 20 nssa` |
| NSSA with a default route | `nssa default-information-originate` | `area 20 nssa default-information-originate` |
| Totally NSSA | `nssa no-summary` | `area 20 nssa no-summary` |

- `stub` or `nssa` goes on **every** router of the area. A router without it loses its neighbors.
- `no-summary` goes on the **ABR** only: this router writes, or doesn't write, the type 3 LSAs.
- Area 0 can't be a stub area or an NSSA.
- The default route has a cost of 1. `default-cost` on the ABR changes it: with two ABRs, the lower cost becomes the main exit.

In an NSSA, an ASBR writes type 7 LSAs, which other areas don't understand. An ABR **translates** them to type 5 for the backbone. If there are several ABRs, one is elected: the one with the highest router ID. If the ABR also redistributes routes itself, `nssa no-redistribution` keeps them out of the NSSA, and the other areas still receive them.

| Requirement | Area type |
| --- | --- |
| Small routers, one exit, no external connection | Totally stubby |
| Same, but each inter-area prefix must use the closest of two ABRs | Stub |
| No external routes of the core, but a customer's static routes enter here | NSSA |
| Same, with the smallest routing table | Totally NSSA |

> **Exam trap.** A static route redistributed in a stub area goes nowhere: type 5 is forbidden there. The answer is an NSSA, not "remove `no-summary`".

<!-- section: inter-area | objectives: 2.2.2 -->
## Inter-area routes and summaries

An ABR summarizes the networks of its own area with a **range**, written under the area that **contains** them. On R1:

```text
router ospf CORE
 area 10
  range 10.10.32.0 255.255.240.0
 !
!
router ospfv3 CORE
 area 10
  range 2001:db8:a:20::/60
 !
!
```

On IOS XE, the line is `area 10 range 10.10.32.0 255.255.240.0`. The keyword `not-advertise` hides the networks instead of announcing the block.

The summary exists as long as one network of the block does. On IOS XR, its cost is the **highest** cost among these networks. Suppose that R1 reaches the first eight networks at cost 41 and the other eight at cost 81. It announces the /20 with 81. R2, on IOS XR at cost 4 from R1, calculates 4 + 81 = 85:

```text
RP/0/RP0/CPU0:R2#show route ospf
O IA 10.10.32.0/20 [110/85] via 10.0.12.1, 00:10:12, HundredGigE0/0/0/0
```

`O IA` means inter-area. The first number is the administrative distance, the second one the cost.

What you gain is stability. One /24 network can fail and come back without a new LSA in the other areas, if the cost of the block doesn't change. What you lose is detail: with two ABRs, traffic can enter through the one that is farther from the destination.

> **Exam trap.** Configure the same range on **every** ABR of the area. If one forgets it, it still announces the sixteen /24 networks. They are more specific than the /20, so it attracts all the traffic.

<!-- section: external | objectives: 2.2.2 -->
## External routes: type 1 or type 2

`redistribute` brings routes **into** OSPF from another source. An example on R2, with a route policy that chooses the prefixes (chapter 26):

```text
router ospf CORE
 redistribute static metric 20 metric-type 1 route-policy STATIC-TO-OSPF
!
```

On IOS XE, the equivalent is `redistribute static metric 20 metric-type 1 subnets route-map STATIC-TO-OSPF`. Without options, both systems use **type 2** and metric 20, or 1 for routes from BGP.

| | External type 1 (E1) | External type 2 (E2) |
| --- | --- | --- |
| Cost seen by a router | Metric + its cost to the ASBR | The metric only |
| Changes from router to router | Yes | No |
| Same metric from two ASBRs | The smallest total wins | The nearest ASBR wins |
| Good for | "Leave by the nearest exit" | "Always leave by the main exit" |

R2 and R3 both announce 198.51.100.0/24. R1 is at cost 4 from R2 and at cost 40 from R3:

| | Metric set by the ASBR | R1's result with type 2 | R1's result with type 1 |
| --- | --- | --- | --- |
| Through R2 | 25 | 25 | 25 + 4 = **29** |
| Through R3 | 20 | **20** | 20 + 40 = 60 |

With type 2, R1 goes to R3, which is ten times farther. This is right if R2 is a backup, and wrong if the goal was the nearest exit.

Two other commands belong to the ASBR:

| Need | IOS XR | IOS XE |
| --- | --- | --- |
| Summarize redistributed routes | `summary-prefix 198.51.100.0 255.255.255.0` | `summary-address 198.51.100.0 255.255.255.0` |
| Announce a default route | `default-information originate` | `default-information originate` |

`default-information originate` announces 0.0.0.0/0 only if the router has a default route itself. With `always`, it announces it in every case.

> **Exam trap.** `range` is for the networks of an area, on an ABR. `summary-prefix` and `summary-address` are for redistributed routes, on an ASBR. The wrong one doesn't summarize them.

<!-- section: preference-verify | objectives: 2.2.2, 2.2.3 -->
## Which route wins, and how to check

OSPF compares the **type** of the route before its cost:

1. intra-area (`O`);
2. inter-area (`O IA`);
3. external type 1 (`O E1`);
4. external type 2 (`O E2`).

An intra-area path of cost 200 beats an inter-area path of cost 10 toward the same prefix. Between a /20 and a /24, the longest match decides first.

| Question | IOS XR | IOS XE |
| --- | --- | --- |
| Which prefixes come from other areas? | `show ospf database summary` | `show ip ospf database summary` |
| Which external prefixes, from which ASBR? | `show ospf database external` | `show ip ospf database external` |
| Which ABRs and ASBRs can I reach? | `show ospf border-routers` | `show ip ospf border-routers` |
| Is it installed? | `show route ospf` | `show ip route ospf` |
| The same for IPv6 | `show ospfv3 database` | `show ospfv3 database` |

If the LSA is in the database and the route isn't in the table, look for a better source of the prefix, or for an ABR or ASBR that can't be reached.

<!-- section: key-points -->
## Key points

- Type 3 is a prefix written by an ABR; type 5 crosses the normal areas unchanged; type 7 stays in its NSSA until an ABR translates it.
- Stub and NSSA refuse type 5; `no-summary` on the ABR also removes the type 3 LSAs, except the default.
- An ASBR in a special area needs an NSSA. An NSSA has no default route unless you ask for it.
- `range` on every ABR of the area that contains the networks; `summary-prefix` or `summary-address` on the ASBR.
- Type 2 ignores the internal cost; type 1 adds it. Defaults: type 2, metric 20, and 1 from BGP.
- Intra-area, inter-area, E1, E2: the type comes before the cost, and the longest match before both.
