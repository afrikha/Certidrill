Many providers use IS-IS as the IGP of their core. It does the work of OSPF with other words: a router address named NET, two levels instead of an area 0, and LSPs instead of LSAs. This chapter teaches these words, builds a small network with two areas, then follows the routes: which prefixes a router advertises, what crosses the border between the levels, and what must be asked for. Metrics and IPv6 topologies are in chapter 22, faults in chapters 210 and 211.

```text
      area 49.0010                         area 49.0001
 A1 (L1) ------- B1 (L1/L2) ------------- C1 (L2)
   \                                       /
    `----------- B2 (L1/L2) --------------'
```

A1, B1, B2 and C1 run IOS XR. The loopback of A1 is 10.0.0.21/32, and that of C1 is 10.0.0.1/32.

<!-- section: is-is-basics | objectives: 2.1.2 -->
## IS-IS in a few words

IS-IS is a **link-state** protocol, like OSPF. Every router describes its links, floods this description, and calculates the shortest paths from the same database.

| Term | Meaning |
| --- | --- |
| Intermediate system (IS) | A router |
| Hello (IIH) | Finds the neighbors and keeps the adjacency |
| **LSP** (link-state PDU) | The description that a router writes: neighbors, prefixes, metrics |
| **TLV** (type, length, value) | One field of an LSP. A new function adds a TLV, so the protocol grows easily |
| CSNP, PSNP | List of the known LSPs; request or acknowledgment of an LSP |
| **DIS** | On a shared segment, the router that represents the segment. It has no backup |

> **Exam trap.** LSP has two meanings in this exam: link-state PDU in IS-IS, label switched path in MPLS. The context decides.

IS-IS travels directly in the link-layer frame, not in IP. A distant host therefore can't send an IS-IS packet through routers. The hellos still list the IPv4 address of the sender, and IOS XE checks by default that it is in the same subnet. One instance carries IPv4 and IPv6.

<!-- section: net-address | objectives: 2.1.2 -->
## The NET: area and identity in one address

Each router needs a **NET** (network entity title), even if it only routes IP. Its length is 8 to 20 bytes. Read it **from the right**:

| Part of `49.0010.0100.0000.0021.00` | Value | Rule |
| --- | --- | --- |
| Last byte: selector | `00` | Always 00 on a router |
| The 6 bytes before it: **system ID** | `0100.0000.0021` | Different on every router |
| The rest: **area address**, 1 to 13 bytes | `49.0010` | The same on all the L1 routers of an area |

The value 49 at the beginning announces a private address, a little like RFC 1918 in IP.

A common habit builds the system ID from the loopback. Take 10.0.0.21, write each number with three digits, 010.000.000.021, then cut in groups of four: 0100.0000.0021. IS-IS doesn't check this relation.

| Error | Effect |
| --- | --- |
| Two routers with the same system ID | Both write their LSPs under the same identity, so the others can't tell them apart |
| Another area address on an L1 router | No L1 adjacency |
| No NET | IS-IS doesn't start |

A router can have **several NETs**: same system ID, different areas. During a merge of two areas, a router with both addresses is a neighbor of the two sides. Then you remove the old address, without an interruption.

> **Exam trap.** The area isn't "the first two groups". In `49.0001.0002.0100.0000.0021.00`, the area is `49.0001.0002`. Always remove the selector and the 6 bytes of the system ID first.

<!-- section: levels | objectives: 2.1.2 -->
## Two levels

An OSPF router can have one interface in each area. In the usual IS-IS design, the **whole router** belongs to one area, and its *level* says with whom it speaks.

| Type | Database | Knows |
| --- | --- | --- |
| **Level 1** (L1) | That of its area | The prefixes of its area |
| **Level 2** (L2) | That of the backbone | The backbone, and the prefixes that the areas send to it |
| **L1/L2**, the default | Two databases, two calculations | Both |

The **backbone** is the chain of all the L2 and L1/L2 routers. It has no number of its own: C1 is in 49.0001 and B1 in 49.0010, and both belong to it. The chain must be continuous. If it breaks, L1 routers can't repair it.

The adjacency depends on the levels of the two routers and, **for L1 only**, on the area:

| Neighbors | Same area | Different areas |
| --- | --- | --- |
| L1 and L1 | L1 | None |
| L1 and L1/L2 | L1 | None |
| L1/L2 and L1/L2 | L1 **and** L2 | L2 |
| L2 and L1/L2 | L2 | L2 |
| L1 and L2 | None | None |

Two L1/L2 neighbors in the same area thus keep two adjacencies on the same link. If one level is enough, limit the router with `is-type`, or the interface with `circuit-type`.

> **Exam trap.** An L1 router and an L2-only router never become neighbors, even in the same area with the same authentication.

<!-- section: configuration | objectives: 2.1.2, 2.1.1 -->
## Building the network

B1, on IOS XR:

```text
router isis CORE
 is-type level-1-2
 net 49.0010.0100.0000.0011.00
 address-family ipv4 unicast
  metric-style wide
 !
 interface Loopback0
  passive
  address-family ipv4 unicast
  !
 !
 interface GigabitEthernet0/0/0/1
  circuit-type level-1
  point-to-point
  address-family ipv4 unicast
  !
 !
 interface GigabitEthernet0/0/0/2
  circuit-type level-2-only
  point-to-point
  address-family ipv4 unicast
  !
 !
!
```

Two lines are often forgotten: the address family under **each interface**, without which the interface carries no IPv4 prefix, and `point-to-point`, on both ends of a link with two routers. It avoids the election of a DIS.

A9, an L1 access router on IOS XE, joins from the interface:

```text
A9(config)# router isis CORE
A9(config-router)# net 49.0010.0100.0000.0029.00
A9(config-router)# is-type level-1
A9(config-router)# metric-style wide
A9(config-router)# exit
A9(config)# interface GigabitEthernet0/0/1
A9(config-if)# ip address 10.10.34.1 255.255.255.252
A9(config-if)# ip router isis CORE
```

IPv6 uses the same NET and the same instance. On IOS XR, add `address-family ipv6 unicast` in the same two places. On IOS XE, turn on `ipv6 unicast-routing` and write `ipv6 router isis CORE` on the interface. The policies, leaks and summaries of the next sections are configured separately for each family.

Then check the neighbors and the level of each one:

```text
RP/0/RP0/CPU0:B1# show isis neighbors
IS-IS CORE neighbors:
System Id      Interface        SNPA           State Holdtime Type IETF-NSF
A1             Gi0/0/0/1        *PtoP*         Up    26       L1   Capable
C1             Gi0/0/0/2        *PtoP*         Up    23       L2   Capable
```

<!-- section: advertised-prefixes | objectives: 2.1.1 -->
## What a router advertises

An IS-IS interface does two separate things: it forms adjacencies and it advertises its connected prefix. On IOS XR, two keywords separate them:

| Interface | Adjacency | Its prefix is advertised | Use |
| --- | --- | --- | --- |
| Active (default) | Yes | Yes | Links |
| `passive` | No | **Yes** | Loopbacks, links toward equipment without IS-IS |
| `suppressed` | **Yes** | No | Links whose addresses the others don't need |

A provider needs the loopbacks: BGP sessions and labels point to them. The link prefixes are seldom useful to the others, so `suppressed` makes the table smaller.

Routes from another source enter by **redistribution**:

```text
router isis CORE
 address-family ipv4 unicast
  redistribute static level-2 route-policy STATIC-TO-ISIS
```

Without a level, IOS XR redistributes into **level 2**. A default route isn't taken by redistribution: `default-information originate` creates it.

> **Exam trap.** Don't redistribute the BGP table into IS-IS. The IGP carries infrastructure prefixes; customer and Internet routes stay in BGP.

<!-- section: between-levels | objectives: 2.1.1 -->
## Between the levels: up by default, down on request

| Direction | Behavior |
| --- | --- |
| L1 to L2 | **Automatic.** B1 and B2 advertise the prefixes of their area in the backbone |
| L2 to L1 | **Nothing**, except a signal: the attached bit |

An L1/L2 router that reaches other areas sets the **attached bit** in its L1 LSP. A1 sees the bit of B1 and of B2, and installs a default route toward the **closest** of them. It is simple, but A1 ignores what lies behind.

| From A1 | Cost to the border router | Cost from there to C1 | Total |
| --- | --- | --- | --- |
| Through B1 | 10 | 70 | 80 |
| Through B2 | 30 | 20 | 50 |

With the default route, A1 chooses B1 (10 is less than 30), and its packets for C1 cost 80. To choose well, A1 needs the exact prefix. This is **route leaking**, on B1 and on B2:

```text
route-policy LEAK
  if destination in (10.0.0.0/24 ge 25) then
    pass
  endif
end-policy
!
router isis CORE
 address-family ipv4 unicast
  propagate level 2 into level 1 route-policy LEAK
```

On IOS XE, the equivalent is `redistribute isis ip level-2 into level-1`, with a route map or a distribute list, and it needs `metric-style wide`. The policy passes the lengths 25 to 32, which include the loopbacks. A1 now has 10.0.0.1/32 through B2, at 50.

Leaking has another use. An MPLS router needs a route to the exact /32 of a distant PE for its label path. A default route isn't enough.

Could B2 learn the leaked prefix in L1 and send it back into L2? The **up/down bit** prevents this loop. The router that leaks sets the bit, and a prefix that carries it never goes up again.

If the same prefix arrives by several ways, its type decides before its metric (RFC 5302, section 3.2): L1, then L2, then a prefix leaked from L2 into L1.

> **Exam trap.** L1 routers without a default route: look for the attached bit of the L1/L2 routers. L1 routers with a default route but a bad exit: this isn't a fault. It is the normal choice of the closest router.

<!-- section: summary-overload | objectives: 2.1.1 -->
## Summaries and the overload bit

The access links of area 49.0010 use 10.10.32.0/24 to 10.10.39.0/24. Eight aligned networks save three bits: 10.10.32.0/21. On B1 **and** B2:

```text
router isis CORE
 address-family ipv4 unicast
  summary-prefix 10.10.32.0/21 level 2
```

On IOS XE, the command is `summary-address 10.10.32.0 255.255.248.0 level-2`. The backbone receives one prefix, with the **smallest** metric of the networks inside. If only B1 has the command, B2 continues to send the eight networks, and the longest match attracts their traffic to B2. Leave the /32 loopbacks out of summaries: LDP uses a label only if the routing table contains exactly the same prefix.

The **overload bit** is a message from a router: "don't use me for transit". The others calculate their paths around it, but still reach its own prefixes. Operators set it before maintenance, or after a restart until BGP has converged:

```text
router isis CORE
 set-overload-bit on-startup wait-for-bgp
```

Without it, a restarted router attracts traffic as soon as IS-IS is ready. If it doesn't have its BGP routes yet, it drops the packets.

<!-- section: key-points -->
## Key points

- The NET, from the right: selector 00, 6 bytes of system ID, the rest is the area.
- L1 needs a common area; L2 doesn't look at it. The default is L1/L2.
- The backbone is a continuous chain of L2 routers, without a number.
- On IOS XR, declare the address family for the instance and for each interface.
- `passive` advertises without neighbors; `suppressed` has neighbors without advertising.
- L1 to L2 is automatic. L2 to L1 gives the attached bit only, unless you leak.
- The up/down bit stops a leaked prefix from going up again.
- Summaries belong on every L1/L2 router of the area.
- The overload bit removes a router from transit, not from the network.
