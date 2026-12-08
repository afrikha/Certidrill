Objective 3.2.b moves OSPF beyond the single area of the CCNA: several normal areas joined by area border routers (ABRs), summarization and filtering at the boundaries, network types and passive interfaces, for OSPFv2 and OSPFv3. Area types (stub, NSSA) are compared in the previous chapter. Topology used throughout:

```text
Area 1                Area 0 (backbone)                Area 2
R1 ---------- R2 (ABR) ------------ R3 (ABR) ---------- 10.2.1.0/24, 10.2.2.0/24
10.1.1.0/24   10.0.12.0/30    |      10.0.23.0/30        10.2.99.0/24 (lab)
10.1.2.0/24                   |
                         R4 (ASBR, area 0): redistributes 172.20.0.0/16 from a partner
```

<!-- section: multiarea-lsas | objectives: 3.2.2 -->
## Multi-area design and LSA types

Areas keep the database and SPF runs small: routers in area 1 know every router and link of area 1 but see area 2 only as prefixes from an ABR. Every area attaches to area 0, which carries all inter-area traffic.

Roles: an **internal router** has all its interfaces in one area (R1); a **backbone router** has at least one in area 0 (R2, R3, R4); an **ABR** has interfaces in area 0 and another area and keeps one database per area (R2, R3); an **ASBR** redistributes routes from another source (R4).

| LSA (OSPFv2) | Originated by | Flooded | Content |
| --- | --- | --- | --- |
| Type 1, router | Every router | Its area | The router's links and their costs |
| Type 2, network | DR of a broadcast segment | Its area | The routers attached to the segment |
| Type 3, summary | ABR | Into other areas | Inter-area prefixes (`O IA`) |
| Type 4, ASBR summary | ABR | Into other areas | How to reach an ASBR located in another area |
| Type 5, AS external | ASBR | Whole domain, except stub and NSSA areas | External prefixes (`O E1`, `O E2`) |
| Type 7, NSSA external | ASBR inside an NSSA | The NSSA only; the NSSA ABR translates it into type 5 | External prefixes (`O N1`, `O N2`) |

An ABR describes one area's prefixes to the others with type 3 LSAs, in a distance vector fashion: routers in area 1 learn "10.2.1.0/24 at cost X from R2", not the topology of area 2. This is why summarization and filtering between areas happen on ABRs.

> **Exam trap.** An ABR needs an interface in area 0. An area attached only to another non-backbone area breaks the rule that every area connects to the backbone; a virtual link through a non-stub transit area is the repair, not the design.

<!-- section: multiarea-config | objectives: 3.2.2 -->
## Configuring multiple areas and passive interfaces

Configuration of R2, the ABR between area 1 and area 0:

```text
R2(config)# router ospf 1
R2(config-router)# router-id 2.2.2.2
R2(config-router)# passive-interface default
R2(config-router)# no passive-interface GigabitEthernet0/0/0
R2(config-router)# no passive-interface GigabitEthernet0/0/1
R2(config-router)# exit
R2(config)# interface GigabitEthernet0/0/0
R2(config-if)# description to R1 (area 1)
R2(config-if)# ip ospf network point-to-point
R2(config-if)# ip ospf 1 area 1
R2(config-if)# interface GigabitEthernet0/0/1
R2(config-if)# description to R3 (area 0)
R2(config-if)# ip ospf network point-to-point
R2(config-if)# ip ospf 1 area 0
R2(config-if)# interface Loopback0
R2(config-if)# ip ospf 1 area 0
```

- `ip ospf 1 area N` (interface) and `network ... area N` (process) both put an interface in an area; the examples use the interface form, and one method per interface keeps the configuration readable. The area is a property of the **interface**, so an ABR simply has interfaces in two areas.
- `passive-interface` suppresses hellos on an interface: no neighbor can form there, but its subnet is still advertised. `passive-interface default` with `no passive-interface` on the transit links is the safe pattern.
- OSPF cost uses a 100 Mbps reference by default; on Gigabit links every interface costs 1 unless `auto-cost reference-bandwidth` is raised on every router.

Extract of R1's routing table after R3 and R4 are configured:

```text
O IA  10.2.1.0/24 [110/3] via 10.0.12.2, 00:12:44, GigabitEthernet0/0/0
O IA  10.2.2.0/24 [110/3] via 10.0.12.2, 00:12:44, GigabitEthernet0/0/0
O IA  10.2.99.0/24 [110/3] via 10.0.12.2, 00:12:44, GigabitEthernet0/0/0
O E2  172.20.0.0/16 [110/20] via 10.0.12.2, 00:09:02, GigabitEthernet0/0/0
```

Area 2 prefixes arrive as type 3 LSAs (`O IA`). R4 redistributes the partner prefix as an external type 2 route with metric 20, so it arrives as a type 5 (`O E2`, cost 20 wherever R1 sits: a type 2 metric ignores the internal cost to the ASBR). The cost 3 is R1→R2 (1) + R2→R3 (1) + the cost R3 advertises (1).

Verify with `show ip ospf` (router ID, areas, ABR or ASBR role), `show ip ospf interface brief`, `show ip ospf neighbor` and `show ip ospf database summary` or `external`.

<!-- section: network-types-adjacency | objectives: 3.2.2 -->
## Network types and neighbor adjacency

| Network type | Default on | Hello / dead | DR/BDR | Neighbor state when stable |
| --- | --- | --- | --- | --- |
| Broadcast | Ethernet | 10 / 40 s | Elected (priority, default 1, then router ID; not preemptive) | Full with DR and BDR, 2-Way between DROTHERs |
| Point-to-point | HDLC and PPP serial; set by `ip ospf network point-to-point` | 10 / 40 s | None | Full, shown `FULL/  -` |

`ip ospf network {broadcast | non-broadcast | point-to-multipoint [non-broadcast] | point-to-point}` sets the type per interface. On an Ethernet link between exactly two routers, point-to-point removes the DR election and the type 2 LSA; configure it on **both** ends. On a loopback, point-to-point makes OSPF advertise the configured subnet of the loopback instead of a host route.

```text
R2# show ip ospf neighbor

Neighbor ID     Pri   State           Dead Time   Address         Interface
1.1.1.1           0   FULL/  -        00:00:37    10.0.12.1       GigabitEthernet0/0/0
3.3.3.3           0   FULL/  -        00:00:33    10.0.23.2       GigabitEthernet0/0/1
```

| Symptom | Cause |
| --- | --- |
| No neighbor at all | Area ID, subnet or hello/dead mismatch, passive interface, duplicate router ID, or authentication mismatch |
| No neighbor between R2 and R1 after area 1 became a stub on R1 only | Area type flags differ in the hellos: configure the stub or NSSA setting on every router of the area |
| Stuck in ExStart or Exchange | MTU mismatch: database description packets are dropped |
| Full, but routes over the link are missing | Network type mismatch (point-to-point on one end, broadcast on the other); the timers still match |
| 2WAY/DROTHER on a LAN | Normal between two non-DR routers |

> **Exam tip.** Point-to-point and broadcast use the same 10/40-second timers, so a network type mismatch does not stop the adjacency. Read the routing table, not only the neighbor state.

<!-- section: summarization | objectives: 3.2.2 -->
## Summarization at ABRs and ASBRs

OSPF summarizes only where LSAs are created for other areas: inter-area routes on an **ABR**, external routes on an **ASBR**. Inside an area, type 1 and 2 LSAs cannot be summarized.

```text
R3(config)# router ospf 1
R3(config-router)# area 2 range 10.2.0.0 255.255.0.0
R4(config)# router ospf 1
R4(config-router)# summary-address 172.20.0.0 255.255.0.0
```

| Command | Where | Summarizes | Notes |
| --- | --- | --- | --- |
| `area area-id range address mask [advertise \| not-advertise] [cost cost]` | ABR only | Intra-area routes of `area-id` into one type 3 LSA sent to the other areas | `area-id` is the area where the component prefixes **live** |
| `summary-address address mask [not-advertise] [tag tag]` | ASBR | Redistributed (external) routes into one type 5 (or type 7) LSA | No effect on internal OSPF routes |

After `area 2 range 10.2.0.0 255.255.0.0` on R3, R1 and R2 see one `O IA 10.2.0.0/16` instead of three /24s; a flapping /24 in area 2 no longer triggers changes in the other areas, as long as one component of the range remains.

> **Exam trap.** The range is configured with the **source** area of the prefixes. To summarize area 2's networks toward the backbone, the command is `area 2 range`, not `area 0 range`. And `area range` on R1, an internal router, does nothing: it acts only on an ABR. External routes are summarized with `summary-address` on the ASBR, never with `area range`.

<!-- section: filtering | objectives: 3.2.2 -->
## Filtering routes

Inside an area, the database must be identical on every router: OSPF cannot remove an LSA there. Filtering therefore happens either at a boundary, where LSAs are created, or locally, between the database and the routing table.

| Method | Where | What it filters | Scope of the effect |
| --- | --- | --- | --- |
| `area N range ... not-advertise` | ABR | The range and its components are not advertised as type 3 LSAs | All other areas |
| `area N filter-list prefix NAME {in \| out}` | ABR | Type 3 LSAs: `in` = entering area N from other areas, `out` = leaving area N | Chosen areas; prefixes not permitted by the list are dropped |
| `summary-address ... not-advertise` | ASBR | Matching external routes | Whole domain |
| `distribute-list prefix NAME in` | Any router | Routes installed in **this** router's routing table | Local only: the LSAs stay in the database and are still flooded |

Hide the lab network 10.2.99.0/24 from every other area, on R3:

```text
R3(config)# ip prefix-list NO-LAB seq 5 deny 10.2.99.0/24
R3(config)# ip prefix-list NO-LAB seq 10 permit 0.0.0.0/0 le 32
R3(config)# router ospf 1
R3(config-router)# area 2 filter-list prefix NO-LAB out
```

To hide it from area 0 only, the same list would be applied with `area 0 filter-list prefix NO-LAB in`. The `permit ... le 32` line matters: a prefix list ends with an implicit deny, so without it every inter-area prefix of area 2 disappears. If an `area range` exists and all its component prefixes are denied, the summary is not sent either.

A `distribute-list prefix NO-LAB in` on R1 would remove 10.2.99.0/24 from R1's routing table only; the LSA is still flooded, and routers that forward through R1 can be black-holed.

| Requirement | Answer |
| --- | --- |
| No router outside area 2 may learn 10.2.99.0/24 | `area 2 filter-list prefix ... out` or `area 2 range 10.2.99.0 255.255.255.0 not-advertise` on the ABR |
| Area 1 must not learn area 2's lab, area 0 must | `area 1 filter-list prefix ... in` on R2 |
| Block an external prefix everywhere | `summary-address ... not-advertise` on the ASBR |

> **Exam trap.** `distribute-list in` does not filter LSAs. Cisco's command reference is explicit: for OSPF it only filters routes from the routing table and does not prevent link-state packets from being propagated. And `area filter-list` acts on type 3 LSAs only; it does not touch type 5 external routes.

<!-- section: ospfv3 | objectives: 3.2.2 -->
## Multi-area OSPFv3

OSPFv3 keeps areas, roles, network types, DR election, summarization and filtering. It runs per link rather than per subnet, neighbors use link-local addresses, router and area IDs stay 32-bit, and addressing has left the router and network LSAs:

| OSPFv3 LSA | Replaces or adds |
| --- | --- |
| Router (0x2001), network (0x2002) | Topology only, no prefixes |
| Inter-area-prefix (0x2003), inter-area-router (0x2004) | Types 3 and 4 |
| AS-external (0x4005), NSSA (0x2007) | Types 5 and 7 |
| Link (0x0008) | Link-local address and prefixes of one link, flooded on that link only |
| Intra-area-prefix (0x2009) | The prefixes that type 1 and 2 LSAs carried in OSPFv2 |

Current IOS XE configuration uses `router ospfv3` with address families; interface commands start with `ospfv3`:

```text
R2(config)# ipv6 unicast-routing
R2(config)# router ospfv3 1
R2(config-router)# router-id 2.2.2.2
R2(config-router)# address-family ipv6 unicast
R2(config-router-af)# area 1 range 2001:db8:1::/48
R2(config-router-af)# exit
R2(config-router)# exit
R2(config)# interface GigabitEthernet0/0/0
R2(config-if)# ipv6 address 2001:db8:0:12::2/64
R2(config-if)# ospfv3 1 area 1 ipv6
```

- The interface command is `ospfv3 process-id area area-id {ipv4 | ipv6} [instance instance-id]`; Cisco recommends it over the older `ipv6 ospf process-id area area-id`.
- `area 1 range` sits under the IPv6 address family (`area area-id range ipv6-prefix/prefix-length`) and summarizes area 1's prefixes toward the other areas. Under `address-family ipv4 unicast`, `area area-id range address mask [advertise | not-advertise] [cost cost]` takes the OSPFv2 keywords.
- The IPv4 address family carries IPv4 routes inside OSPFv3, which still runs over IPv6: the interface needs an IPv4 address **and** IPv6 enabled. Third-party devices do not neighbor with the IPv4 address family.
- The router ID is set explicitly: with no IPv4 address on any interface, the OSPFv3 process does not start until `router-id` is configured.
- Verify with `show ospfv3` (process, address family, router ID), `show ospfv3 neighbor` and `show ospfv3 interface`.

> **Exam trap.** OSPFv3 neighbors do not need a common global prefix, because hellos are sourced from link-local addresses. Two routers whose global IPv6 addresses are in different /64s still become neighbors; in OSPFv2, different subnets prevent the adjacency.

<!-- section: key-points -->
## Key points

- Every area touches area 0; ABRs have interfaces in area 0 and another area; ASBRs redistribute.
- LSAs: 1 router, 2 network (DR), 3 summary (ABR), 4 ASBR summary, 5 external (ASBR), 7 NSSA external; OSPFv3 adds link (8) and intra-area-prefix (9).
- Route codes: `O`, `O IA`, `O E1`/`O E2`, `O N1`/`O N2`.
- `passive-interface default` + `no passive-interface` on transit links; passive subnets are still advertised.
- Point-to-point: no DR, `FULL/  -`, set on both ends; mismatch keeps Full but loses routes. MTU mismatch: ExStart/Exchange. Area type mismatch: no neighbor.
- Summarize with `area <source-area> range` on the ABR and `summary-address` on the ASBR.
- Filter with `area filter-list prefix` (type 3, in/out relative to the area), `range ... not-advertise`, `summary-address ... not-advertise`; `distribute-list in` = local routing table only.
- OSPFv3: `router ospfv3`, `address-family ipv6 unicast`, `ospfv3 1 area N ipv6` (or `ipv4`) on interfaces, link-local neighbors, 32-bit router ID.
