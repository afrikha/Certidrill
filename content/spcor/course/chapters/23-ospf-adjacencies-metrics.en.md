A provider core needs one internal routing protocol that finds every loopback, because BGP sessions and labels depend on them. OSPF is one of the two usual choices. This chapter builds its adjacencies on IOS XR and IOS XE, then sets the metrics that decide the path. Areas are in chapter 24, faults in chapter 210.

The case: R1 and R2 run IOS XR, R3 runs IOS XE. All links are in area 0.

| Link | Speed | IPv4 subnet |
| --- | --- | --- |
| R1 to R2 | 100 Gbps | 10.0.12.0/30 |
| R2 to R3 | 10 Gbps | 10.0.23.0/30 |
| R1 to R3 | 1 Gbps | 10.0.13.0/30 |

<!-- section: from-hello-to-full | objectives: 2.2.1 -->
## From the first hello to FULL

OSPF runs directly over IP, as protocol 89. A router sends hellos on each active interface, and a neighbor is a router whose hellos are acceptable. An **adjacency** goes further: the two routers also synchronize their link-state databases.

| State | What is happening |
| --- | --- |
| DOWN | No hello received |
| INIT | A hello arrived, but it doesn't list my router ID: the neighbor doesn't hear me yet |
| 2-WAY | Each router sees itself in the other's hello |
| EXSTART | They choose who leads the exchange |
| EXCHANGE | They describe their databases with database description (DBD) packets |
| LOADING | They request the entries that they lack |
| FULL | The databases are the same |

Two states are stable. FULL is the goal. 2-WAY is normal between two routers of a shared segment when neither is the designated router (DR) or its backup (BDR).

<!-- section: must-match | objectives: 2.2.1 -->
## What must agree on a link

| Parameter | Rule | If it differs |
| --- | --- | --- |
| Area ID | Same on both ends | No neighbor |
| Hello and dead intervals | Same on both ends | No neighbor |
| Area type (stub, NSSA, normal) | Same on both ends | No neighbor |
| Authentication | Same type and key | No neighbor |
| Subnet mask (OSPFv2) | Same, except on a point-to-point link, where the mask is ignored | No neighbor |
| Router ID | **Different** on every router | No reliable adjacency |
| MTU | Same IP MTU | Blocked in EXSTART or EXCHANGE |
| Network type | Same on both ends | The adjacency can form, but routes are missing |

The process name isn't in the list, because it is local: `router ospf CORE` on R1 works with `router ospf 1` on R3.

**Timers.** On both systems, the hello interval is 10 seconds on a broadcast or point-to-point Ethernet link and 30 seconds on a nonbroadcast network. The dead interval is four times the hello interval. If you set the hello interval to 5 on R1 only, its dead interval becomes 20: two values now differ from those of R2.

**MTU.** The receiver refuses a DBD packet that announces an MTU larger than its own. Hellos are small and still pass, so the fault appears after 2-WAY. Mixed networks have a trap: the interface command `mtu` counts the 14 bytes of the Ethernet header on IOS XR, not on IOS XE. An interface with `mtu 9000` on R3 needs `mtu 9014` on R2.

**Router ID.** It is a 32-bit number, for IPv6 too. Configure it with `router-id`, usually with the address of the loopback.

> **Exam trap.** `mtu-ignore` (IOS XR) and `ip ospf mtu-ignore` (IOS XE) skip the check, but large packets can still be lost on the link. Repair the MTU instead.

<!-- section: configuration | objectives: 2.2.1 -->
## The configuration on both systems

R1, on IOS XR. The interfaces are inside the area, and the area is inside the process:

```text
router ospf CORE
 router-id 10.0.0.1
 area 0
  interface Loopback0
   passive enable
  !
  interface HundredGigE0/0/0/0
   network point-to-point
  !
  interface GigabitEthernet0/0/0/2
   network point-to-point
  !
 !
!
```

R3, on IOS XE. The interface joins the process from its own configuration mode:

```text
interface Loopback0
 ip ospf 1 area 0
!
interface TenGigabitEthernet0/0/0
 ip ospf network point-to-point
 ip ospf 1 area 0
!
interface GigabitEthernet0/0/1
 ip ospf network point-to-point
 ip ospf 1 area 0
!
router ospf 1
 router-id 10.0.0.3
 passive-interface Loopback0
```

A **passive** interface is advertised in OSPF but sends no hello, so no neighbor can form there. Use it for loopbacks and customer links.

**Inheritance on IOS XR.** Most interface parameters can be written at three levels. The most precise one wins: interface, area, process, then the default value. One line under `area 0` therefore changes every interface of the area that has no value of its own.

> **Exam trap.** On IOS XR, an OSPF interface option isn't typed in the global `interface` configuration. It belongs under `router ospf`, in the area.

<!-- section: network-types | objectives: 2.2.1 -->
## Broadcast or point-to-point

An Ethernet interface is of type **broadcast** by default. The routers of the segment then elect a DR and a BDR. The others form a full adjacency with these two only.

| | Broadcast | Point-to-point |
| --- | --- | --- |
| DR and BDR | Elected | None |
| Full adjacencies | With the DR and the BDR | With the only neighbor |
| Type 2 LSA (network) | Created by the DR | None |

The election looks at the priority first: 1 by default, and 0 for a router that must never be elected. The highest router ID breaks a tie. A better router that arrives later doesn't take the role. When the DR disappears, the BDR takes its place, and only the role of BDR is elected again.

A core link has two ends, so an election is useless. Set `network point-to-point` on **both** sides.

> **Exam trap.** If one side is broadcast and the other point-to-point, both routers can show FULL, but they describe the link differently and the calculation can't use it. "The neighbor is FULL and there are no routes" points to the network type.

<!-- section: verify | objectives: 2.2.1 -->
## Verify the neighbor

```text
RP/0/RP0/CPU0:R1#show ospf neighbor
Neighbors for OSPF CORE
Neighbor ID     Pri   State           Dead Time   Address         Interface
10.0.0.2        1     FULL/  -        00:00:36    10.0.12.2       HundredGigE0/0/0/0
10.0.0.3        1     FULL/  -        00:00:33    10.0.13.2       GigabitEthernet0/0/0/2
Total neighbor count: 2
```

The dash after FULL means that the link has no DR. On a broadcast segment, you read `FULL/DR`, `FULL/BDR` or `2WAY/DROTHER`: the word after the slash is the role of the **neighbor**, not yours.

When a neighbor is missing, compare the interface on the two routers:

```text
RP/0/RP0/CPU0:R1#show ospf interface HundredGigE0/0/0/0
HundredGigE0/0/0/0 is up, line protocol is up
  Internet Address 10.0.12.1/30, Area 0
  Process ID CORE, Router ID 10.0.0.1, Network Type POINT_TO_POINT, Cost: 1
  Transmit Delay is 1 sec, State POINT_TO_POINT, MTU 1500, MaxPktSz 1500
  Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
  Neighbor Count is 1, Adjacent neighbor count is 1
    Adjacent with neighbor 10.0.0.2
```

This output shows five parameters of the table. On IOS XE, the commands are `show ip ospf neighbor` and `show ip ospf interface`.

<!-- section: authentication | objectives: 2.2.1 -->
## Authenticate the neighbors

A **keychain** holds one or more keys, each with an identifier, a secret, an algorithm and lifetimes. With overlapping lifetimes, a key is replaced without a break.

On IOS XR, with the keychain attached to the whole area:

```text
key chain OSPF-KEYS
 key 1
  accept-lifetime 00:00:00 january 01 2026 infinite
  key-string <secret>
  send-lifetime 00:00:00 january 01 2026 infinite
  cryptographic-algorithm HMAC-SHA-256
 !
!
router ospf CORE
 area 0
  authentication message-digest keychain OSPF-KEYS
```

On IOS XE:

```text
key chain OSPF-KEYS
 key 1
  key-string <secret>
  cryptographic-algorithm hmac-sha-256
!
interface TenGigabitEthernet0/0/0
 ip ospf authentication key-chain OSPF-KEYS
```

Repeat the last line on R3's other interface: R1 expects authentication in the whole area. The name of the keychain is local. The key identifier, the secret and the algorithm must be the same on both routers. Synchronize the clocks, because the lifetimes depend on them.

> **Exam trap.** On IOS XR, `authentication` without a keyword selects **plain text**, and `authentication null` under an interface cancels what the area asks for.

<!-- section: ospfv3 | objectives: 2.2.1, 2.2.4 -->
## OSPFv3 for IPv6

OSPFv3 has its own process, neighbors, database and metrics. The OSPFv2 adjacency proves nothing about IPv6.

| | OSPFv2 | OSPFv3 |
| --- | --- | --- |
| Carries | IPv4 | IPv6 (an address family can also carry IPv4 on IOS XE) |
| Neighbors talk with | Interface IPv4 addresses | Link-local addresses |
| Same subnet needed | Yes, on a broadcast link | No: the protocol runs per link |
| Extra field to match | – | Instance ID, 0 by default |
| Authentication | Keychain | IPsec, with the same security parameter index and key on both sides |

On IOS XR, the structure is the same:

```text
router ospfv3 CORE
 router-id 10.0.0.1
 area 0
  interface Loopback0
   passive
  !
  interface HundredGigE0/0/0/0
   network point-to-point
  !
 !
!
```

On IOS XE, create the process with its address family, then activate it on the interface:

```text
router ospfv3 1
 router-id 10.0.0.3
 address-family ipv6 unicast
!
interface TenGigabitEthernet0/0/0
 ospfv3 1 area 0 ipv6
 ospfv3 network point-to-point
```

> **Exam tip.** Two OSPFv3 neighbors with different global prefixes on the link can still be adjacent. Two neighbors with different instance IDs can't. An IPv6-only router needs a configured `router-id`.

<!-- section: cost | objectives: 2.2.4 -->
## The cost of an interface

The metric of OSPF is a **cost**, from 1 to 65535 on an interface. By default, it comes from the bandwidth:

`cost = reference bandwidth / interface bandwidth`, with a reference of 100 Mbps and a minimum of 1.

From 100 Mbps up, every interface costs 1, so a modern core sees no difference. The solution is a higher reference, in Mbps, on **all** routers:

| Interface | Reference 100 | Reference 400000 |
| --- | --- | --- |
| 1 Gbps | 1 | 400 |
| 10 Gbps | 1 | 40 |
| 100 Gbps | 1 | 4 |

| Task | IOS XR | IOS XE |
| --- | --- | --- |
| Change the reference | `auto-cost reference-bandwidth 400000` under the process | The same command under the process |
| Fix one interface | `cost 65` under the interface, in the area | `ip ospf cost 65` or `ospfv3 cost 65` on the interface |

A configured cost wins over the calculated one. On IOS XR, interfaces also inherit a `cost` of the area or process. OSPFv3 has its own reference: if you change only `router ospf`, IPv4 and IPv6 can follow different paths.

<!-- section: path-choice | objectives: 2.2.4 -->
## From costs to a path

A router adds the cost of each **outgoing** interface along the path and keeps the smallest sum. With equal sums, it can use several paths. Look at R1 toward R3:

| Path | Reference 100 | Reference 400000 everywhere |
| --- | --- | --- |
| Direct, 1 Gbps | **1** | 400 |
| Through R2, 100 then 10 Gbps | 1 + 1 = 2 | 4 + 40 = **44** |

The default reference sends all the traffic to the slowest link.

Now suppose that somebody forgets R3. Its own interfaces keep the cost 1. From R3 to R1, the direct path costs 1, and the path through R2 costs 1 + 4 = 5. R1 sends its traffic through R2, and R3 answers on the 1 Gbps link: the routing is **asymmetric**. The adjacencies stay up, because neighbors don't compare their costs.

**Take a router out of the path.** Before maintenance on R2, `max-metric router-lsa` under its OSPF process makes it announce its transit links with the highest metric. The others use another path if they have one, and R2 stays reachable. With `on-startup`, the effect is temporary after a reload.

> **Exam trap.** The cost works in one direction. To move the traffic of both directions, change the cost on both ends. And the cost compares only routes of the same type (chapter 24).

<!-- section: key-points -->
## Key points

- FULL is the goal; 2-WAY is normal between two routers that are neither DR nor BDR.
- Area, area type, timers, authentication and network type must match; router IDs must differ.
- An MTU difference blocks EXSTART or EXCHANGE; IOS XR counts 14 bytes more.
- On IOS XR, the interface wins over the area, and the area over the process.
- OSPFv3 has its own neighbors, metrics and instance ID, and still needs a 32-bit router ID.
- Cost = reference / bandwidth, never below 1. Raise the reference on every router, in OSPFv2 and OSPFv3.
- Add the outgoing costs in the direction of the traffic. `max-metric router-lsa` drains a router.
