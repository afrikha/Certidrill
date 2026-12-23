An IS-IS network with two levels fails in its own way. An adjacency can be up at one level and absent at the other. Prefixes go up to level 2 (L2) by themselves, but they don't come down. A level 1 (L1) router leaves its area by a default route that carries no metric from outside. This chapter takes the faults in that order, for IPv4 and IPv6, then does the same for summaries. The vocabulary is in chapter 11.

The case, on IOS XR: R1 is an L1 router of area 49.0001, with two L1/L2 routers, R2 and R3. Behind the L2 backbone, R5 lives in area 49.0002.

<!-- section: adjacencies | objectives: 1.3.1 -->
## Adjacencies: one result per level

| This router | Neighbor | Same area address | Different area address |
| --- | --- | --- | --- |
| L1 | L1 or L1/L2 | L1 | None |
| L1/L2 | L1/L2 | L1 and L2 | L2 only |
| L2 only | L2 or L1/L2 | L2 | L2 |
| L1 | L2 only | None | None |

The commands that decide are `net` (area), `is-type` (router) and `circuit-type` (interface). An interface with `circuit-type level-2-only` sends no L1 hello, even on an L1/L2 router.

R2 should have R1 as an L1 neighbor. It shows this:

```text
RP/0/RP0/CPU0:R2# show isis neighbors
System Id      Interface        SNPA           State Holdtime Type IETF-NSF
R3             Gi0/0/0/2        *PtoP*         Up    24       L2   Capable
R4             Gi0/0/0/3        *PtoP*         Up    27       L2   Capable
```

R1 is absent, and R3 is L2 only, although both should share area 49.0001 with R2. One cause explains the two lines: R2 has the wrong area address in its NET. If only R1 were absent, you would look at the link to R1 first.

| Symptom | Cause to check |
| --- | --- |
| No adjacency at any level | MTU, link type (point-to-point on one side only), hello authentication |
| L2 up, L1 absent | Area address, `is-type` or `circuit-type` |
| Adjacency up, but no LSP from the neighbor is accepted | LSP authentication, configured separately from hello authentication |
| Adjacency up, LSPs present, routes missing | Metric style, or address family missing on the interface |

IS-IS pads its hellos to the interface MTU, so a mismatch stops the adjacency. Turning the padding off hides the fault: the adjacency comes up, then large LSPs are lost. Correct the MTU instead. On IOS XR, the interface MTU includes the Ethernet header, 14 bytes more than on IOS XE.

One common area address is enough for an L1 adjacency. To change the address of an area without losing the adjacencies, add a NET with the new area on every router, then remove the old NET from one router after the other (RFC 1195).

> **Exam trap.** Different hello timers don't explain a missing IS-IS adjacency. That is an OSPF reflex.

<!-- section: metric-styles | objectives: 1.3.1 -->
## Metric styles that don't understand each other

The adjacency doesn't compare the metric styles, so this fault is silent. R1 has `metric-style wide`. R2 has nothing, so it sends the old, narrow form for IPv4. R1 accepts only the new form. Both show the neighbor `Up`, and neither has the routes of the other.

| Style on IOS XR | Generates | Accepts |
| --- | --- | --- |
| `metric-style narrow` (the default) | Narrow | Narrow |
| `metric-style wide` | Wide | Wide |
| `metric-style transition` | Both | Both |

To migrate, put every router in `transition`, then move them to `wide` one by one. The keyword can be limited to one level: a router that is wide at L2 only is still narrow at L1.

> **Exam tip.** "The neighbor is up, its LSP is in the database, but it isn't in `show isis topology` with a next hop" is the signature of the metric style.

<!-- section: attached-bit | objectives: 1.3.1 -->
## The attached bit and the default route

An L1/L2 router that sees other areas through L2 sets the **attached bit** (ATT) in its L1 LSP. An L1 router then installs a default route toward the **closest** router that sets the bit.

```text
RP/0/RP0/CPU0:R1# show isis database level 1
LSPID                 LSP Seq Num  LSP Checksum  LSP Holdtime/Rcvd  ATT/P/OL
R1.00-00            * 0x00000014   0x4c1e        1011 /*            0/0/0
R2.00-00              0x0000001b   0x90d2        987  /1200         1/0/0
R3.00-00              0x00000017   0x2f7a        1003 /1200         0/0/0
```

Only R2 offers an exit. If R3 should offer one too, the fault is on R3, not on R1.

| Symptom | Cause | Repair |
| --- | --- | --- |
| No router sets the bit; R1 has no default route | R2 and R3 see no other area through L2: adjacency lost, or wrong area address in a NET | Restore L2, correct the NETs |
| The bit is set, but R1 has no default route | R1 has `attached-bit receive ignore` | Remove it |
| R1 sends traffic to R2, which drops it | R2 has `attached-bit send always-set` and has lost L2 | Remove `always-set` |
| R1 uses R2 although R3 is better for R5 | Normal: the closest exit, not the best one | Leak the prefixes |

The two `attached-bit` commands are in the address family of the instance. Some IOS XR pages still show `set-attached-bit`, the older form of `attached-bit send always-set`.

The attached bit isn't a prefix in an LSP. `default-information originate` is another function: it advertises 0.0.0.0/0, at L2 only unless a route policy says otherwise. It serves the exit of the whole domain, not the exit of an area.

<!-- section: leaking | objectives: 1.3.1 -->
## Route leaking and the down bit

R1 is at cost 10 from R2 and 20 from R3. R2 is at cost 60 from R5's loopback, and R3 at cost 20.

| Path from R1 to 10.0.0.5/32 | With the default route | With leaking |
| --- | --- | --- |
| Through R2 | Chosen: R2 is closest; real cost 10 + 60 = 70 | 10 + 60 = 70 |
| Through R3 | Not used | Chosen: 20 + 20 = 40 |

Leaking gives R1 the exact prefix. It also helps BGP, which compares the IGP cost of its next hops, and label switching, which needs a route to the exact loopback of the remote provider edge router. Configure it on **both** L1/L2 routers:

```text
prefix-set LOOPBACKS
  10.0.0.0/24 ge 25
end-set
!
route-policy LEAK-LOOPBACKS
  if destination in LOOPBACKS then
    pass
  endif
end-policy
!
router isis CORE
 address-family ipv4 unicast
  propagate level 2 into level 1 route-policy LEAK-LOOPBACKS
 !
!
```

In this network, 10.0.0.0/24 contains loopbacks only. `ge 25` accepts the lengths 25 to 32 inside the block, so every /32. Without it, the set would contain a single prefix, 10.0.0.0/24, and no loopback would pass.

On IOS XE, the command is `redistribute isis ip level-2 into level-1`, with a route map or a distribute list. It works only with `metric-style wide`.

What if R3 sent the leaked prefix back into L2? A loop could follow. The **down bit** prevents it: the router that leaks sets the bit, and no L1/L2 router advertises such a prefix from L1 into L2. The order of preference helps too: L1 routes first, then L2, then routes leaked from L2 into L1. R3 therefore keeps its own L2 route. In `show route`, a leaked route has the code `i ia`.

| Symptom | Cause |
| --- | --- |
| The leaked prefix is on R1, but only through R2 | R3 doesn't leak |
| Nothing is leaked | The policy passes nothing, or it names a mask that the prefix doesn't have |
| L1 prefixes missing in L2 | A `propagate level 1 into level 2` policy that forgets them, or a route that R2 itself doesn't use |
| A loop between two IS-IS **instances** | `redistribute` starts a new life for the prefix, with the bit at zero: filter with a tag |

> **Exam trap.** `propagate level` works between the levels of one instance; `redistribute isis` on IOS XR works between two instances. L1 into L2 needs no command at all: there, `propagate` only filters.

<!-- section: ipv6-topologies | objectives: 1.3.1 -->
## IPv4 works, IPv6 doesn't

The IPv4 and IPv6 address families have separate metric styles, leaking policies and summaries. First check that both have their commands. Then compare the topology mode:

| Side A | Side B | Result |
| --- | --- | --- |
| IOS XR, default (multitopology) | IOS XE without `multi-topology` (single topology) | No IPv6 between them; IPv4 works |
| Single topology on both | Single topology, but IPv6 on one end of the link only | IOS XE rejects the hellos: the adjacency fails, and IPv4 with it |
| Multitopology on both | Multitopology, IPv6 on some links | IPv6 uses only the links that carry it |

Choose one mode for the whole area or L2 domain: `single-topology` under the IPv6 address family on IOS XR, or `multi-topology` with wide metrics on IOS XE. During a migration, `multi-topology transition` on IOS XE sends both forms.

<!-- section: summarization | objectives: 1.3.2 -->
## Summarizing between levels

Area 49.0001 contains 10.1.16.0/24 to 10.1.31.0/24 and 2001:db8:1:10::/64 to 2001:db8:1:1f::/64. Sixteen aligned networks save four bits: 10.1.16.0/20 and 2001:db8:1:10::/60. R2 and R3 both need this:

```text
router isis CORE
 address-family ipv4 unicast
  summary-prefix 10.1.16.0/20 level 2
 !
 address-family ipv6 unicast
  summary-prefix 2001:db8:1:10::/60 level 2
 !
!
```

- `level` names the level that **receives** the summary. Without it, IOS XR applies the summary to both levels.
- The metric is the **smallest** metric of the networks inside. OSPF takes the largest on IOS XR.
- The router installs a discard entry for the summary. `show isis route` calls it `su`, summary null.
- Routes redistributed from another protocol can be summarized with the same command.

On IOS XE, the command is `summary-address 10.1.16.0 255.255.240.0 level-2` under `router isis`.

<!-- section: summary-faults | objectives: 1.3.2 -->
## Summaries that go wrong

| Symptom | Cause | Repair |
| --- | --- | --- |
| The /24 networks are still in L2, beside the /20 | R3 has no summary; the longest match sends everything through R3 | The same summary on both |
| No summary in L2 | `level 1` instead of `level 2`, or no network inside the block | Correct the level; check the L1 routes |
| IPv4 is summarized, IPv6 isn't | No line under `address-family ipv6 unicast` | One summary per family |
| A policy on a tag no longer matches (IOS XE) | The summary loses the tag of its networks | `tag` in the summary command; IOS XR has this keyword too |
| Remote label-switched paths fail after a summary | It hides the /32 loopbacks | Exclude the loopbacks from the block |

The smallest metric can mislead. Suppose that R4 is at cost 10 from R2 and from R3. For 10.1.28.0/24, R2's cost is 40 and R3's is 20: R4 chooses R3, at 30. R2's nearest network in the block is at cost 10, and R3's is at 20. With the summary on both, R4 sees 10 + 10 = 20 through R2 and 10 + 20 = 30 through R3. It chooses R2, and the real path costs 10 + 40 = 50.

> **Exam trap.** A summary doesn't limit what enters an L1 area: L2 prefixes don't enter it unless you leak them. To protect L2 from the details of an area, summarize on its L1/L2 routers, toward L2.

<!-- section: key-points -->
## Key points

- L1 needs a common area address; two L1/L2 routers with different areas still meet at L2.
- An adjacency that is up proves neither the metric style nor the LSP authentication.
- `metric-style wide` against the default: neighbors up, routes missing.
- The attached bit gives a default toward the closest L1/L2 router; the best exit needs leaking.
- `propagate level 2 into level 1` with a route policy on IOS XR; the down bit stops the return into L2.
- L1 into L2 is automatic; a policy there only filters.
- Multitopology against single topology: IPv6 fails, IPv4 works.
- `summary-prefix` with `level 2` on every L1/L2 router; smallest metric, discard entry.
