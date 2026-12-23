OSPF and IS-IS solve the same problem in the same way: every router floods a description of its links, builds the same map, and runs the shortest path first calculation (SPF). This chapter gives an OSPF reader the vocabulary of IS-IS, then compares the two protocols on what the exam asks: areas, metrics, neighbors, IPv6 and extensions. The case is a carrier, AS 64496, that must choose the IGP of its new IOS XR core.

<!-- section: vocabulary | objectives: 1.1.1 -->
## The IS-IS vocabulary for OSPF readers

IS-IS comes from the ISO world, where a router is an *intermediate system*. RFC 1195 added IP to it. Most terms have an OSPF neighbor, but few are exact equivalents.

| OSPF | IS-IS | Difference to remember |
| --- | --- | --- |
| Router ID, 32 bits | System ID, 6 bytes, inside the NET | The NET also carries the area |
| LSA, several types | LSP, a link-state PDU that carries TLVs | A new function is a new TLV, not a new LSA type |
| Area 0 | Level 2 (L2) | L2 has no area number of its own |
| Nonbackbone area | Level 1 (L1) area | An L1 area gets no detail from outside by default |
| ABR | L1/L2 router | The whole router belongs to one area |
| DR and BDR | DIS (designated intermediate system) | There is no backup DIS |
| Network LSA | Pseudonode LSP | Written by the DIS, one per level |
| Database description, request, acknowledgment | CSNP and PSNP | A CSNP summarizes the database; a PSNP asks for an LSP or acknowledges one |

A **TLV** (type, length, value) is a field that announces its own type and size. OSPFv2 packets have a fixed form, so OSPFv2 needs special opaque LSAs for new information. IS-IS adds TLVs or sub-TLVs to the same LSP. Segment routing, for example, travels in this way (chapter 44).

The **NET** (network entity title) is the address of the router in IS-IS. Read it from the right:

| Part of `49.0001.0100.0000.0001.00` | Value | Rule |
| --- | --- | --- |
| Selector, last byte | `00` | Always 00 for a router |
| System ID, 6 bytes before it | `0100.0000.0001` | Unique in the domain |
| Area address, the rest | `49.0001` | Shared by the L1 routers of an area |

Many operators build the system ID from the loopback. Write 10.0.0.1 with three digits per byte, 010.000.000.001, then cut it in groups of four: 0100.0000.0001. This is a habit, not a rule.

An instance may have several NETs, with the same system ID and different areas: this helps to merge or split areas, or to change an area address (chapter 13).

> **Exam trap.** The area address isn't always four digits, and it doesn't come from the interface. Count from the right: one byte of selector, six bytes of system ID. What remains is the area.

<!-- section: areas-and-levels | objectives: 1.1.1 -->
## Areas and levels

In OSPF, each **interface** has an area, so the border runs through the ABR. In IS-IS, the **router** has an area, so the border falls on a link between two routers.

| Router type | Database | Neighbors it accepts |
| --- | --- | --- |
| L1 | Its own area | L1 or L1/L2 routers with a common area address |
| L2 only | The backbone | L2 or L1/L2 routers of any area |
| L1/L2 | Both, kept separate | Both of the above, one adjacency per level |

This is the classic model. Since release 26.4.1, an IOS XR instance can also hold additional L1 areas.

IOS XR and IOS XE both start as L1/L2. Cisco recommends setting the type yourself. A flat core often runs `level-2-only` everywhere: one database, and room to add L1 areas later.

The backbone of IS-IS is the set of connected L2 routers. They may carry any area numbers, but the chain must not be cut: two L2 routers can't meet through L1 routers only. OSPF has the same demand for area 0, and a virtual link can repair it. In IS-IS, add an L2 path, or make the routers in between L1/L2.

The information that enters an area also differs:

| Question | OSPF, normal area | IS-IS, L1 area |
| --- | --- | --- |
| Are prefixes of the area sent to the backbone? | Yes, as type 3 LSAs | Yes, automatically |
| Are prefixes of other areas sent into the area? | Yes, as type 3 LSAs | No, unless you leak them (chapter 13) |
| How does the area reach the rest? | With the exact prefixes | With a default route toward the closest L1/L2 router whose attached bit is set |

From inside, an L1 area therefore looks like an OSPF totally stubby area.

> **Exam trap.** "L2 is area 0" is false. A neighbor in area 49.0002 doesn't prevent an L2 adjacency with a router in 49.0001. The area address is checked for L1 only.

<!-- section: configuration-side-by-side | objectives: 1.1.1 -->
## The same link in both protocols

Here is one core link on IOS XR, first with OSPF, then with IS-IS:

```text
router ospf CORE
 router-id 10.0.0.1
 area 0
  interface Loopback0
   passive enable
  !
  interface GigabitEthernet0/0/0/0
   network point-to-point
   cost 20
  !
 !
!
router isis CORE
 is-type level-2-only
 net 49.0001.0100.0000.0001.00
 address-family ipv4 unicast
  metric-style wide
 !
 interface Loopback0
  passive
  address-family ipv4 unicast
  !
 !
 interface GigabitEthernet0/0/0/0
  point-to-point
  address-family ipv4 unicast
   metric 20
  !
 !
!
```

Three points differ:

- OSPF puts the interface under an area. IS-IS puts it under the instance, because the NET already gives the area.
- IS-IS names an address family, for the instance and for the interface.
- Loopback0 is passive in both: its prefix is advertised, and no adjacency forms.

On IOS XE, the process has the same `net`, `is-type` and `metric-style wide` lines, but the interface joins the process from its own mode:

```text
R9(config)# router isis CORE
R9(config-router)# net 49.0001.0100.0000.0009.00
R9(config-router)# metric-style wide
R9(config-router)# exit
R9(config)# interface GigabitEthernet0/0/0
R9(config-if)# ip router isis CORE
```

<!-- section: metrics-and-preference | objectives: 1.1.1 -->
## Metrics and route preference

| Point | OSPF | IS-IS |
| --- | --- | --- |
| Interface metric by default | Calculated from the bandwidth | 10 on every active interface, whatever its speed |
| Range of an interface metric | 1 to 65535 | Narrow: 1 to 63. Wide: 1 to 16777214 |
| First criterion between routes | Intra-area, inter-area, external type 1, external type 2 | L1, then L2, then routes leaked from L2 into L1 |
| Second criterion | Cost | Metric |
| Administrative distance on Cisco | 110 | 115 |

The default of 10 has a consequence: without your own metrics, IS-IS counts hops. A path of two 100 Gbps links (20) loses to one 1 Gbps link (10). Plan the metrics before you turn on IS-IS.

**Narrow** and **wide** are two forms of the same information. Narrow metrics use the first TLVs of RFC 1195. Wide metrics use TLV 22 for neighbors and TLV 135 for IPv4 prefixes. IOS XR generates the old form for IPv4 unless you configure `metric-style wide`. Traffic engineering needs the wide form. `metric-style transition` sends and accepts both, for the time of a migration.

If both protocols give the same prefix to a router, OSPF wins: 110 is lower than 115. This helps a migration: you can check IS-IS in its own database before you change the preference.

To keep transit traffic away from a router, IS-IS sets the **overload bit** (`set-overload-bit` on IOS XR): the others don't cross this router, even without another path. OSPF advertises the maximum metric, 65535 (RFC 6987): with the current SPF rules, the path remains a last resort.

> **Exam trap.** Both protocols look at the **type** of the route before its metric. An L1 path with a metric of 60 beats an L2 path with a metric of 20 toward the same prefix.

<!-- section: neighbors | objectives: 1.1.1 -->
## Neighbors and shared segments

| Condition | OSPF | IS-IS |
| --- | --- | --- |
| Transport | IP protocol 89 | Directly in the link-layer frame, not in IP |
| Hello and dead timers | Must match | Don't have to match |
| Area | Must match on the link | Must match for L1 only |
| MTU mismatch | Neighbors stuck in EXSTART or EXCHANGE | Usually no adjacency: hellos are padded to the MTU |
| Link type (broadcast or point-to-point) | Mismatch: the adjacency may form, but routes are missing | Mismatch: hellos are discarded |
| Authentication | In each packet | Hellos and LSPs are configured separately |

The MTU deserves a calculation when the two systems meet. On IOS XR, the interface `mtu` includes the 14 bytes of the Ethernet header; on IOS XE, it doesn't. An IOS XE interface with `mtu 9012` therefore needs `mtu 9026` on the IOS XR side.

On a shared segment, each protocol elects one router to describe the segment:

| Point | OSPF DR | IS-IS DIS |
| --- | --- | --- |
| Backup | BDR | None |
| Default priority, range | 1, from 0 to 255; 0 never wins | 64, from 0 to 127 |
| Tie | Highest router ID | Highest MAC address |
| A better router arrives | It waits for the next election | It takes the role at once |
| Number of elections | One per segment | One per level |

On a link with two routers only, declare the link point-to-point on **both** ends, in both protocols. The election disappears.

<!-- section: ipv6 | objectives: 1.1.1 -->
## IPv6: a second protocol or a second address family

OSPFv2 carries IPv4 only. A dual-stack core with OSPF usually runs two processes, `router ospf` and `router ospfv3`, each with its own neighbors and database. IS-IS keeps one instance and one adjacency, and adds IPv6 prefixes in other TLVs.

```text
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# interface GigabitEthernet0/0/0/0
RP/0/RP0/CPU0:R1(config-isis-if)# address-family ipv6 unicast
RP/0/RP0/CPU0:R1(config-isis-if-af)# metric 20
```

IS-IS then has two ways to calculate the IPv6 paths:

| Mode | SPF | Condition |
| --- | --- | --- |
| **Multitopology** (RFC 5120), the default for IPv6 on IOS XR | One for each topology, with its own metrics | IPv6 may be missing on some links |
| **Single topology**, with `single-topology` under the IPv6 address family | One for both | Every link and every router carries the same protocols |

All the routers of an area, or of the L2 domain, must use the same mode (chapter 13).

> **Exam tip.** "IPv6 is enabled on a part of the links only" points to multitopology. With a single topology, the shortest path may cross a link without IPv6, and the packets are lost there.

<!-- section: choosing | objectives: 1.1.1 -->
## Which one for which need

| Requirement in the question | Answer |
| --- | --- |
| One IGP, with one adjacency for IPv4 and IPv6 | IS-IS |
| The exact inter-area prefixes must reach every area without extra configuration | OSPF, normal areas |
| A border router with interfaces in several areas | OSPF |
| An area that knows only its own prefixes and a way out | IS-IS L1, or an OSPF totally stubby area |
| Core routing that doesn't depend on IP between neighbors | IS-IS |
| Enterprise equipment that knows no IS-IS | OSPF |
| Segment routing, TI-LFA or traffic engineering | Both can do it |
| SRv6 locators on IOS XR, as this course teaches them | IS-IS (chapter 48) |

The carrier of our case has a dual-stack core, a team that knows both protocols, and a plan for SRv6. It chooses IS-IS, `level-2-only`, with wide metrics, point-to-point links and a metric plan.

> **Exam trap.** Don't choose IS-IS "because it converges faster" or OSPF "because it scales less". Both are link-state protocols with the same SPF, and both can use BFD. A right answer names a documented difference.

<!-- section: key-points -->
## Key points

- The NET contains the area, the 6-byte system ID and the selector 00; read it from the right.
- OSPF draws the area border inside the ABR; IS-IS draws it on a link between two routers.
- L1 adjacencies need a common area address; L2 adjacencies don't.
- L1 prefixes go up to L2 automatically; L2 prefixes don't come down without leaking.
- The IS-IS metric is 10 by default at any speed; narrow metrics stop at 63 per interface; IOS XR needs `metric-style wide` for IPv4.
- Route type comes before metric: L1 beats L2, intra-area beats inter-area.
- IS-IS timers don't have to match; the MTU and the link type do. The DIS has no backup.
- IPv6 on IOS XR IS-IS uses multitopology unless you configure `single-topology`.
