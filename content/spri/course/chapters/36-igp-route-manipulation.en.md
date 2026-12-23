The adjacencies are up, the databases are full, and yet a prefix is missing, arrives with the wrong metric or comes back through another router. The cause is often a policy. This chapter looks for it at the four places where a policy acts on an IGP: redistribution, leaking between IS-IS levels, filtering between OSPF areas, and the entry into the routing table. The rules of the protocols themselves are in chapters 12 and 13. How a policy runs is in chapter 32, prefix lengths, tags and route types in chapter 34.

The case, on IOS XR: IS-IS `CORE` and OSPF 1 meet on two routers, R4 and R5. R2 and R3 are the L1/L2 routers of an IS-IS area.

<!-- section: attach-points | objectives: 3.3.1, 3.3.2 -->
## What each attach point can test and set

| Attach point | Can test | Can set | A dropped route |
| --- | --- | --- | --- |
| IS-IS `redistribute` | Destination, next hop, tag, route type | `level`, `isis-metric`, `metric-type`, `tag` | Isn't put in the LSP |
| IS-IS `propagate level … into level …` | Destination | Nothing | Stays in its level |
| OSPF `redistribute` | Destination, next hop, tag, route type, RIB metric | `ospf-metric`, `metric-type`, `tag` | Gets no external LSA |
| OSPF area `route-policy … in` or `out` | Destination | Nothing | Gets no type 3 LSA in this direction |
| OSPF `distribute-list route-policy … in` | Destination, RIB metric, tag | Nothing | Stays in the database, but isn't installed on this router |

Three questions follow from this table:

1. Is the policy at the right place? A policy between areas can't stop an external route.
2. Can this place do what the policy asks? If it can't, IOS XR refuses the attachment.
3. Does the policy accept the route? A route that meets no `pass` and no change is dropped.

> **Exam trap.** An `if` that gives a metric to some routes also removes all the others. "I only wanted to change the metric" is the most frequent story behind a missing prefix.

<!-- section: isis-redistribution | objectives: 3.3.1 -->
## Redistribution into IS-IS

R4 redistributes OSPF into IS-IS. Requirement: routes with tag 100 at metric 50, all the others at metric 200, in level 2.

```text
route-policy OSPF-TO-ISIS
  set level level-2
  if tag eq 100 then
    set isis-metric 50
  endif
end-policy
!
router isis CORE
 address-family ipv4 unicast
  redistribute ospf 1 route-policy OSPF-TO-ISIS
```

All the OSPF routes appear in level 2, because `set level` accepts every route. Those without the tag don't have metric 200: no line asks for it. The repair is an `else` branch with `set isis-metric 200`.

| Symptom | Cause in the policy | Repair |
| --- | --- | --- |
| Only the tagged routes arrive | `set level` is inside the `if`, and nothing accepts the others | `else` with a `set` or `pass` |
| The routes are in L2, but the L1 routers don't have them | `set level level-2` | `set level level-1-2`, or leak them |
| A large metric isn't seen by the other routers | Narrow metrics: an old-style prefix can't exceed 63 | `metric-style wide` everywhere |
| The tag written by R4 can't be read by R5 | Tags need the wide style | The same |
| OSPF inter-area routes are missing | `route-type is interarea`, which is an IS-IS type | `route-type is internal` |
| OSPF NSSA routes don't match the test on the type | This attach point can't match the NSSA types | Test the prefix or the tag |

The default route is a special case: IOS XR doesn't redistribute it into IS-IS by default. `default-information originate` announces it, in level 2 only unless its policy sets another level.

On IOS XE, the same work is done by `redistribute ospf 1 route-map NAME` under `router isis`.

> **Exam trap.** `set tag` and `set isis-metric` can be correct in the policy and useless in the network. If one router still uses the narrow style, look at the metric style before you correct the policy.

<!-- section: isis-leaking | objectives: 3.3.1 -->
## Policies that leak between levels

L1 prefixes go into L2 by themselves. L2 prefixes don't go into L1: `propagate level 2 into level 1 route-policy NAME` leaks what the policy accepts. In both directions, the policy decides on the prefix.

R2 should leak the loopbacks 10.0.0.0/32 to 10.0.0.255/32 into L1. Nothing arrives.

```text
RP/0/RP0/CPU0:R2# show rpl route-policy L2-TO-L1
route-policy L2-TO-L1
  if destination in (10.0.0.0/24) then
    pass
  endif
end-policy
```

The set contains one prefix, the /24 itself, and no loopback has this length. `(10.0.0.0/24 ge 25)` repairs it: it accepts the lengths 25 to 32.

The other direction hides a different fault. Somebody wants to keep one test network out of L2 and writes this on R2:

```text
route-policy L1-TO-L2
  if destination in (10.1.99.0/24) then
    drop
  endif
end-policy
!
router isis CORE
 address-family ipv4 unicast
  propagate level 1 into level 2 route-policy L1-TO-L2
```

R2 no longer announces any L1 route of the area in L2. Without the command, all of them passed. With it, only accepted prefixes pass, and this policy accepts none. Add `pass` as the last line.

If R3 has no such policy, the area is still reachable, but only through R3. The users notice a longer path, not a failure.

| Symptom | Look at |
| --- | --- |
| Leaked prefix present on L1 routers, always through the same L1/L2 router | The policy of the other L1/L2 router |
| R3 has its own L2 route instead of the prefix leaked by R2 | Nothing: L2 routes are preferred to routes leaked from L2 into L1 |
| A prefix leaked into L1 isn't sent back into L2 | Nothing: the down bit forbids it |
| A prefix accepted by the policy isn't leaked | Is the prefix in L2 at all, with this exact length? A summary may have replaced it |

On IOS XE, the command is `redistribute isis ip level-2 into level-1`, and its route map can match a tag. A summary without the `tag` option loses the tag of its networks, so a leaking policy based on this tag stops working the day that somebody summarizes.

<!-- section: ospf-redistribution | objectives: 3.3.2 -->
## Redistribution into OSPF

If the policy sets nothing, IOS XR announces an external **type 2** route with metric 20, or 1 for the routes that come from BGP. Type 2 means that the internal cost isn't added. The type changes the exit.

R4 and R5 both redistribute 192.0.2.0/24. R4 is the main exit, but its policy sets `ospf-metric 30`, and R5's sets 20. R1 is at cost 10 from R4 and 50 from R5.

| Type set by both policies | Through R4 | Through R5 | R1 chooses |
| --- | --- | --- | --- |
| `type-2` | 30 | 20 | R5 |
| `type-1` | 10 + 30 = 40 | 50 + 20 = 70 | R4 |
| `type-1` on R4 only | Type 1, 40 | Type 2, 20 | R4: type 1 is always preferred to type 2 |

There are two correct repairs: give R4 the lower metric and keep type 2, or use type 1 on both routers. Which one is right depends on the requirement. "All routers must leave through R4" calls for type 2. "Each router must take the nearest exit" calls for type 1 with equal metrics.

```text
route-policy ISIS-TO-OSPF
  if tag eq 200 then
    drop
  endif
  set ospf-metric 20
  set metric-type type-1
  set tag 100
end-policy
!
router ospf 1
 redistribute isis CORE route-policy ISIS-TO-OSPF
```

With two routers that redistribute in both directions, a route can return to the protocol it came from. Here, OSPF has distance 110 and IS-IS 115 by default. R4 injects an IS-IS route into OSPF. R5 now has it from both protocols and prefers OSPF, although the route began in IS-IS. It then redistributes the route back into IS-IS.

The policy above breaks this circle. R4 and R5 write tag 100 towards OSPF, and drop tag 100 in the other direction. They write tag 200 towards IS-IS, and drop it here.

| Symptom | Cause |
| --- | --- |
| The loop is still possible, tags are written | The policy of the other direction doesn't drop them, or tests another number |
| Tag 100 is dropped on R4 only | R5 needs the same policy |
| No route redistributed after the tags were added | `drop` is present, but nothing accepts the rest |

> **Exam trap.** The tag stops the route from being **redistributed** again. R5 still installs the OSPF copy, because 110 is lower than 115. If the requirement is also the best path on R5, a filter at its routing table or a change of distance, such as `distance ospf external 200` on IOS XR, is needed.

<!-- section: ospf-filters | objectives: 3.3.2 -->
## Filters between areas, and filters on one router

An ABR filters type 3 LSAs with a policy under the area. The direction is seen from the area:

```text
prefix-set LAB
  10.10.99.0/24
end-set
!
route-policy NO-LAB
  if destination in LAB then
    drop
  endif
  pass
end-policy
!
router ospf 1
 area 10
  route-policy NO-LAB out
```

| Placement on the ABR | Effect |
| --- | --- |
| `route-policy … out` in area 10 | The prefix of area 10 isn't announced to the other areas |
| `route-policy … in` in area 20 | The prefix isn't announced into area 20; the other areas keep it |
| `area 10 filter-list prefix NAME out` on IOS XE | Same function with a prefix list; an implicit deny ends the list |

Three limits are often tested:

- The filter acts on type 3 LSAs only. An external route (type 5) crosses the ABR unchanged: filter it where it is redistributed.
- Inside an area, every router has the same database. No policy hides 10.10.99.0/24 from another router of area 10.
- Every ABR of the area needs the filter. If one forgets it, the prefix is still announced, through this ABR.

On IOS XE, an `out` filter also touches the summaries: an `area range` is announced only if at least one of its prefixes passes the prefix list.

**`distribute-list in` is different.** It leaves the LSAs alone and stops the installation of the route on the router where it is configured. Suppose that R6 is on the path between R7 and 10.10.40.0/24, and that R6 filters this prefix. R7 still has the LSA, calculates its path through R6, and sends the packets. R6 has no route for them: it drops them, or follows a less specific route that may lead back to R7.

IS-IS has a similar command, with the same danger: the other routers continue to calculate paths through the router that filters.

> **Exam trap.** "The prefix must disappear from the routers of area 20" calls for a type 3 filter on the ABRs. "This router alone mustn't use the prefix" calls for `distribute-list in`. A distribute list never hides a prefix from the neighbors.

<!-- section: method | objectives: 3.3.1, 3.3.2 -->
## Find the policy that is responsible

| Observation | Conclusion |
| --- | --- |
| No external LSA, or nothing in the LSP, on the router that redistributes | Policy of `redistribute`, or the source route isn't in its routing table |
| Prefix in the database of one area, absent from the next | Type 3 filter, range or area type on the ABR |
| Prefix in the L2 database, absent from L1 | Leaking policy |
| Prefix in the database, not in the routing table of one router | `distribute-list in`, or a protocol with a better distance |
| Prefix everywhere, wrong exit | Metric, metric type or level set by the policy |
| Correct in IPv4, missing in IPv6 | The policy or its set exists for one address family only |

The commands are `show ospf database`, `show isis database detail`, `show route` and `show rpl route-policy NAME attachpoints`. The last one shows whether the policy that you are reading is really the one in use.

<!-- section: key-points -->
## Key points

- The attach point limits the tests and the changes: leaking and area filters decide on the prefix.
- Any policy added to a place that passed everything needs a final `pass`.
- IS-IS: choose the level, use wide metrics for large metrics and tags.
- OSPF on IOS XR: type 2, metric 20 by default, 1 from BGP. Type 1 adds the internal cost and is preferred to type 2.
- Double redistribution: write a tag in one direction and drop it in the other, on both routers.
- Type 3 filters work on ABRs, between areas, and don't touch external routes.
- `distribute-list in` changes one routing table; the neighbors still send their traffic.
