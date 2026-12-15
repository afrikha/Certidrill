With adjacencies FULL, the remaining OSPF faults come from how the topology is described: an interface network type that disagrees with its neighbor, an area type that hides routes or blocks redistribution, a nonbackbone area cut off from area 0, or a path chosen by type before cost. This chapter covers network, area and router types and virtual links (1.10.3), then path preference (1.10.4). Topology: R1 and R2 in area 0; R2 is the ABR to area 1, which R3 shares with R2; R3 also connects area 2, which has no link to area 0; R4 in area 2 redistributes routes from another protocol.

<!-- section: network-types | objectives: 1.10.3 -->
## Network types

`ip ospf network {broadcast | non-broadcast | {point-to-multipoint [non-broadcast] | point-to-point}}` overrides the default for the medium (`ospfv3 network` for OSPFv3).

| Network type | DR and BDR | Neighbor discovery | Timers seen in Cisco outputs | Typical use |
| --- | --- | --- | --- | --- |
| `broadcast` | Elected | Multicast hellos | Hello 10, Dead 40 | Default on Ethernet |
| `non-broadcast` | Elected | `neighbor` command required | Hello 30, Dead 120 | NBMA with full mesh |
| `point-to-point` | None | Multicast hellos | Hello 10, Dead 40 | Default on serial HDLC or PPP; also Ethernet links with only two routers |
| `point-to-multipoint` | None | Multicast hellos; `neighbor` optional (then give it a cost) | Hello 30, Dead 120 | Partial-mesh NBMA, one subnet; advertises host routes |
| `point-to-multipoint non-broadcast` | None | `neighbor` command required; cost optional | As above | Media without multicast |

- The `neighbor` command applies only to non-broadcast and point-to-multipoint non-broadcast networks. One end is enough, but Cisco recommends configuring both; in hub-and-spoke NBMA, set `ip ospf priority 0` on the spokes so only the hub, which reaches everyone, becomes DR.
- **Priority** ranges 0 to 255, default 1; 0 means never DR or BDR. A router whose interface comes up on a segment that already has a DR accepts that DR whatever its own priority (RFC 2328), so raising a priority does not take over a working DR.

Mismatch behavior is the exam point. With **broadcast on one end and point-to-point on the other**, both routers can reach FULL, because both default to 10 and 40, yet the routes are missing: one router describes the link as a transit network, the other as a point-to-point link, and Cisco explains that this discrepancy in the link-state database means no routes are installed. `show ip ospf database router` shows `Adv Router is not-reachable` above the neighbor's LSA. Cisco's fix: configure the same network type on both ends. A mismatch that also changes the timers, such as broadcast against non-broadcast or point-to-multipoint, prevents the adjacency instead.

> **Exam trap.** An adjacency that is FULL with no OSPF routes from that neighbor points to a network type mismatch (or a mismatched numbered and unnumbered pair). Compare `Network Type` in `show ip ospf interface` on both routers.

<!-- section: area-types | objectives: 1.10.3 -->
## Area types and LSAs

| Area type | Configuration | Type 3 (inter-area) | Type 5 (external) | Type 7 | Default route |
| --- | --- | --- | --- | --- | --- |
| Backbone (area 0) | Any interface in area 0 | Yes | Yes | No | Only if originated |
| Normal | Default | Yes | Yes | No | Only if originated |
| Stub | `area 1 stub` on every router in the area | Yes | No (no type 4 either) | No | Type 3 default from the ABR |
| Totally stubby | `area 1 stub no-summary` on the ABR; `area 1 stub` on the others | Default only | No | No | Type 3 default from the ABR |
| NSSA | `area 1 nssa` on every router in the area | Yes | No | Yes, from the NSSA ASBR | **None** unless `default-information-originate` (type 7 default) |
| Totally NSSA | `area 1 nssa no-summary` on the ABR | Default only | No | Yes | Type 3 default from the ABR |

- The stub flag is in every hello, so **all routers in a stub area or NSSA must agree**, or there is no adjacency (`Options` in `show ip ospf neighbor detail` reveals it).
- A **transit area** is a nonbackbone area that carries a virtual link; it cannot be a stub area, and RFC 3101 says an NSSA may not be used as a transit area either.
- `area 1 default-cost` sets the cost of the default the ABR sends into a stub area or NSSA.
- **NSSA translation**: the NSSA ABR translates type 7 LSAs with the P-bit set into type 5 LSAs for the rest of the domain. With several NSSA ABRs, the one with the highest router ID translates, unless `area 1 nssa translate type7 always` forces one. `area 1 nssa no-redistribution` on an ABR that is also an ASBR keeps its redistributed routes out of the NSSA. `summary-address ... not-advertise` on the NSSA ASBR or ABR stops chosen prefixes from being translated.
- Cisco implements RFC 3101 NSSA by default; `compatible rfc1587` returns to the older behavior.

> **Exam trap.** A plain NSSA has **no automatic default route**, unlike a stub area. If NSSA routers lose Internet access after a stub area becomes an NSSA, add `area 1 nssa default-information-originate` on the ABR, or `no-summary` to make it totally NSSA.

<!-- section: router-types | objectives: 1.10.3 -->
## Router types

| Router type | Definition | Check |
| --- | --- | --- |
| Internal | All OSPF interfaces in one area | `show ip ospf` lists one area |
| Backbone | At least one interface in area 0 | Includes every ABR |
| ABR | Interfaces in area 0 and at least one other area; originates type 3 LSAs between them | `show ip ospf border-routers` on other routers shows `ABR` |
| ASBR | Redistributes routes into OSPF; any `redistribute` makes a router an ASBR | `show ip ospf` shows `It is an autonomous system boundary router` |

An ASBR cannot sit in a stub or totally stubby area, since type 5 LSAs are not allowed there; inside an NSSA it originates type 7 LSAs. An ASBR does not originate a default route on its own: `default-information originate` is needed (or `always`, when it has no default itself).

```text
R1# show ip ospf border-routers
OSPF Process 1 internal Routing Table
Codes:  i - Intra-area route, I - Inter-area route
i 10.255.0.2      [1] via 10.0.12.2,     GigabitEthernet0/0/0, ABR,  Area 0.0.0.0, SPF 7
I 10.255.0.4      [3] via 10.0.12.2,     GigabitEthernet0/0/0, ASBR, Area 0.0.0.0, SPF 7
```

R1 reaches ABR R2 intra-area and ASBR R4 inter-area. If R4 is missing from this table, its external routes cannot be installed, even though their LSAs are in the database.

> **Exam tip.** External LSAs in the database but no `O E1` or `O E2` route usually means the ASBR or the forwarding address is not reachable inside OSPF. Check `show ip ospf border-routers` for the ASBR; Cisco also notes that OSPF does not install the route when the forwarding address is itself known only through an external route.

<!-- section: virtual-links | objectives: 1.10.3 -->
## Virtual links

Every area must connect to area 0, and area 0 must be contiguous. A **virtual link** joins a router to the backbone through a nonbackbone **transit area**. It belongs to area 0 and behaves like an unnumbered point-to-point link whose cost is the intra-area cost through the transit area.

```text
R2(config)# router ospf 1
R2(config-router)# area 1 virtual-link 10.255.0.3

R3(config)# router ospf 1
R3(config-router)# area 1 virtual-link 10.255.0.2
```

- Both ends configure it, each naming the **transit area** and the **router ID** of the other end, never an interface address. A wrong router ID or area ID on either side keeps it down.
- Not through stub areas (Cisco and RFC 2328) nor through an NSSA (RFC 3101), so the transit area must be a normal area.
- Options mirror the interface: `hello-interval`, `retransmit-interval`, `transmit-delay`, `dead-interval` (defaults 10, 5, 1, 40), plus `authentication` keywords.
- Because it is in area 0, area 0 authentication applies to it (previous chapter).
- Cisco runs virtual links as demand circuits: once up, hellos are suppressed and LSAs do not age, so a change of authentication on the link takes effect only after `clear ip ospf process`.
- OSPFv3: `area 1 virtual-link 10.255.0.3` under the address family, also by router ID.

```text
R3# show ip ospf virtual-links
Virtual Link to router 10.255.0.2 is up
Transit area 0.0.0.1, via interface GigabitEthernet0/0/0, Cost of using 1
Transmit Delay is 1 sec, State POINT_TO_POINT
Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
Hello due in 0:00:08
Adjacency State FULL
```

> **Exam tip.** A virtual link is a repair, not a design. Prefer reconnecting the area to area 0 when the question allows it, and use the virtual link when it says the physical topology cannot change.

<!-- section: path-preference | objectives: 1.10.4 -->
## Path preference

OSPF chooses a path type first and compares cost only within the same type. All OSPF routes use administrative distance 110, so the type, not the distance, decides.

| Order | Route type | Code | Comparison |
| --- | --- | --- | --- |
| 1 | Intra-area | `O` | Lowest cost |
| 2 | Inter-area | `O IA` | Lowest cost |
| 3 | External type 1 (type 5 or type 7) | `O E1`, `O N1` | Lowest external metric plus internal cost to the ASBR or forwarding address |
| 4 | External type 2 | `O E2`, `O N2` | Lowest external metric only; on a tie, lowest cost to the ASBR or forwarding address |

```text
O        10.2.1.0/24 [110/30] via 10.0.12.2, 00:12:44, GigabitEthernet0/0/0
O IA     10.3.1.0/24 [110/3] via 10.0.12.2, 00:12:44, GigabitEthernet0/0/0
O E2     10.200.1.0/24 [110/20] via 10.0.12.2, 03:30:47, GigabitEthernet0/0/0
```

A cost-3 inter-area path never beats a cost-30 intra-area path to the same prefix. For an E2 route, the displayed metric (20) is the external metric only; the cost to the ASBR is not included.

Cost comes from the interface: reference bandwidth divided by interface bandwidth. The reference defaults to 100 Mbps, so FastEthernet, Gigabit and 10 Gigabit all get cost 1. `auto-cost reference-bandwidth` (in Mbps, 1 to 4294967) must be the same on **every** router, or costs become inconsistent; `ip ospf cost` sets a value directly.

Finer rules for exam scenarios:

- **An ABR uses only backbone summary LSAs** for inter-area routes (RFC 2328). It ignores type 3 LSAs received in a nonbackbone area, even if that path is shorter.
- **RFC 1583 compatibility**: Cisco enables `compatible rfc1583` by default. With `no compatible rfc1583` (RFC 2328 rules), when several paths lead to an ASBR, intra-area paths through nonbackbone areas are preferred over backbone and inter-area paths. Configure it the same way on all routers to avoid loops.
- **NSSA tie-break (RFC 3101)**: when a type 5 and a type 7 LSA describe the same destination with the same cost and forwarding address, a type 7 with the P-bit wins, then the type 5, then the higher router ID.
- Equal-cost paths of the same type and cost are installed together, up to `maximum-paths`.

> **Exam trap.** To make R1 prefer an external route through one ASBR, raising the E2 metric on the other ASBR works; raising interface costs toward it does not, unless both E2 metrics are equal. With E1 routes, interface costs do count.

<!-- section: key-points -->
## Key points

- Broadcast and non-broadcast elect a DR; point-to-point and point-to-multipoint do not. Non-broadcast types need `neighbor`.
- Broadcast against point-to-point: FULL but no routes, `Adv Router is not-reachable`. Match the type on both ends.
- Stub: no type 5, default from the ABR, on all routers. `no-summary` on the ABR removes type 3 except a default.
- NSSA: type 7 from its ASBR, translated to type 5 by the ABR; no automatic default unless `default-information-originate` or `no-summary`.
- ASBR = any router that redistributes; not allowed in a stub area.
- Virtual link: `area transit-area virtual-link peer-router-id` on both ends, not through a stub area or NSSA, part of area 0.
- Preference: intra-area, inter-area, E1/N1, E2/N2, then cost. AD 110 for all.
- Same `auto-cost reference-bandwidth` on all routers; default 100 Mbps.
