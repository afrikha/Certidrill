BGP announces nothing by itself. A provider can have hundreds of prefixes in its routing table and an established session, and its neighbor still receives nothing. Somebody must decide which prefixes enter BGP, in which form, and who may hear them. This chapter covers the three ways to create a BGP route, the aggregates that keep the Internet table small, and redistribution in both directions, with its risks.

The case: a provider, AS 64500, owns 203.0.113.0/24 and 2001:db8:100::/40. PE1 (IOS XR, 10.0.0.1) and PE2 (IOS XE, 10.0.0.2) connect the customers. ASBR1 (IOS XR, 10.0.0.9) connects to a transit provider, AS 64510, at 192.0.2.1. An **ASBR** is a border router between two autonomous systems.

| Customer | Prefix | Connected to |
| --- | --- | --- |
| A | 203.0.113.0/27 | PE1, static route |
| B | 203.0.113.32/27 | PE1, static route |
| C | 203.0.113.128/26 | PE2, static route |

<!-- section: three-sources | objectives: 2.4.2 -->
## Three ways to create a BGP route

| Method | Creates a BGP route when | Origin code | Use |
| --- | --- | --- | --- |
| `network` | This exact prefix, with this mask, is in the routing table | `i` | A few known prefixes |
| `redistribute` | A route of the chosen protocol exists and the policy accepts it | `?` | Many prefixes that change, such as customer routes |
| `aggregate-address` | At least one more specific route is in the BGP table | `i` | A summary of routes that BGP already has |

All three create a **local** route, with a weight of 32768. The origin code matters in the best path algorithm: `i` wins over `?` (chapter 27).

`network` in BGP doesn't mean what it means in OSPF. It doesn't activate an interface or start a session. It takes one route out of the routing table and puts it into BGP.

On ASBR1, IOS XR, for both address families:

```text
router static
 address-family ipv4 unicast
  203.0.113.0/24 Null0
 !
 address-family ipv6 unicast
  2001:db8:100::/40 Null0
 !
!
router bgp 64500
 address-family ipv4 unicast
  network 203.0.113.0/24
 !
 address-family ipv6 unicast
  network 2001:db8:100::/40
```

Nobody uses the whole /24 as one subnet, so the routing table doesn't contain it. The static route to **Null0** solves this: Null0 is an interface that discards everything. The router follows the more specific customer routes when they exist. A packet for an unused address meets Null0 and disappears, instead of going back to the transit provider in a loop.

On IOS XE, the lines are `network 203.0.113.0 mask 255.255.255.0` and `network 2001:db8:100::/40`, each in its address family.

With the keyword `backdoor`, `network` announces nothing. It gives the eBGP route to this prefix the distance of a local BGP route, 200 instead of 20, so an IGP route to the same prefix is preferred.

> **Exam trap.** The routing table has 203.0.113.0/25 and 203.0.113.128/25, and the configuration says `network 203.0.113.0/24`. Nothing is announced. The mask must be the same, and two halves don't make the whole.

<!-- section: who-hears | objectives: 2.4.2 -->
## Who receives the route

A router announces only its **best** path. Then the source of this path decides who can hear it:

| Best path learned from | Announced to eBGP neighbors | Announced to iBGP neighbors |
| --- | --- | --- |
| This router (local) | Yes | Yes |
| An eBGP neighbor | Yes | Yes |
| An iBGP neighbor | Yes | **No**, except by a route reflector (chapter 25) |

Other rules then remove some neighbors:

- the **policy**: an IOS XR router sends nothing to an eBGP neighbor without an outbound policy. An IOS XE router sends everything;
- the **communities** `no-export` and `no-advertise`;
- an **aggregate** that hides the more specific routes;
- the **next hop**: if this router can't reach it, the path isn't usable, so it is never the best and never announced.

To see what leaves the router, use `show bgp neighbors 192.0.2.1 advertised-routes` or `show bgp advertised neighbor 192.0.2.1 summary` on IOS XR, and `show ip bgp neighbors 192.0.2.1 advertised-routes` on IOS XE.

**The default route.** A customer with one link doesn't need the full Internet table. In the address family of the neighbor, `default-originate` (IOS XR) or `neighbor ... default-originate` (IOS XE) sends it 0.0.0.0/0 or ::/0. The router doesn't need this route in its own table. On IOS XR, a route policy can add a condition: the default route is sent only while a chosen route exists in BGP. Without a condition, the PE continues to attract the traffic even after it has lost its own exit.

> **Exam trap.** A provider with two transit providers must filter what it sends. Without a policy that selects its own prefixes, it announces the routes of one transit provider to the other, and carries their traffic for nothing.

<!-- section: aggregation | objectives: 2.4.2 -->
## Aggregates

The customers' /27 and /26 must stay visible inside AS 64500, because they lead to different PE routers. The Internet needs only the /24. ASBR1 learns the customer routes by iBGP and can build the summary itself. This replaces the static route and the `network` line:

```text
router bgp 64500
 address-family ipv4 unicast
  aggregate-address 203.0.113.0/24 summary-only
```

```text
RP/0/RP0/CPU0:ASBR1#show bgp ipv4 unicast
Status codes: s suppressed, d damped, h history, * valid, > best
              i - internal, S stale
Origin codes: i - IGP, e - EGP, ? - incomplete
   Network            Next Hop         Metric LocPrf Weight Path
*> 203.0.113.0/24     0.0.0.0                         32768 i
s>i203.0.113.0/27     10.0.0.1              0    100      0 ?
s>i203.0.113.32/27    10.0.0.1              0    100      0 ?
s>i203.0.113.128/26   10.0.0.2              0    100      0 ?
```

The letter `s` means suppressed: ASBR1 still uses the route to forward packets, but doesn't announce it. The `?` says that the PE routers redistributed these routes.

| Option | Effect |
| --- | --- |
| None | The aggregate **and** the more specific routes are announced |
| `summary-only` | Only the aggregate is announced, to **all** neighbors |
| `as-set` | The aggregate lists the AS numbers of its components. Its path changes when they change |
| `route-policy` (IOS XR) | Selects the routes that build the aggregate or are suppressed, and sets attributes |

By default, the aggregate starts a new AS path in your AS. The paths of its components are lost, and the attribute **atomic aggregate** says so. `as-set` keeps them, but RFC 9774 has deprecated these sets since 2025: don't choose this option in a new design.

| | `aggregate-address` | Static route to Null0 and `network` |
| --- | --- | --- |
| Announced when | One component is in BGP | The static route exists, so always |
| All customers disappear | The summary is withdrawn | The summary stays |
| Usual owner | A router that learns the components | Any router, for the provider's own block |

> **Exam trap.** `summary-only` isn't limited to external neighbors. On a route reflector, it would also hide the customer routes from the PE routers. Aggregate on the border router, or filter with the outbound policy of one neighbor.

On IOS XE, the syntax is `aggregate-address 203.0.113.0 255.255.255.0 summary-only`. IOS XE installs a route to Null0 for the aggregate, for the same reason as above.

<!-- section: into-bgp | objectives: 2.4.6 -->
## Redistribution into BGP

PE1 has one static route per customer, and the list changes every week. Redistribution follows the changes, and the policy protects the table. PE1, IOS XR:

```text
prefix-set CUSTOMERS
  203.0.113.0/24 le 32
end-set
!
route-policy STATIC-TO-BGP
  if destination in CUSTOMERS then
    set community (64500:100)
  endif
end-policy
!
router bgp 64500
 address-family ipv4 unicast
  redistribute static route-policy STATIC-TO-BGP
```

PE2, IOS XE:

```text
ip prefix-list CUSTOMERS seq 5 permit 203.0.113.0/24 le 32
!
route-map STATIC-TO-BGP permit 10
 match ip address prefix-list CUSTOMERS
 set community 64500:100
!
router bgp 64500
 address-family ipv4 unicast
  redistribute static route-map STATIC-TO-BGP
```

Without a policy, every static route enters BGP, management routes included. PE2 also needs `send-community` toward its iBGP neighbors, or the community stays on PE2.

**The metric.** The MED of the new route comes from the source:

| Source | MED by default |
| --- | --- |
| Connected or static | 0 |
| OSPF or IS-IS | The IGP metric of the route |

So two PE routers that redistribute the same IS-IS prefix announce different MEDs, each with its own distance. `metric` on the `redistribute` line or `set med` in the policy fixes the value.

**Which routes of the source?** The two systems differ:

| Command without a filter | IOS XR | IOS XE |
| --- | --- | --- |
| `redistribute ospf ...` | Internal, external and NSSA external routes | Internal routes only (intra-area and inter-area) |
| To change it | `match internal`, for example | `match internal external 1 external 2` |

On IOS XE, a new `match` option is added to those already configured. After `match internal`, the line `match external 2` gives both types: remove the first one with `no` if you don't want it.

A default route isn't taken by redistribution, unless `default-information originate` is added under BGP.

> **Exam trap.** On an IOS XE router, OSPF type 2 external routes are missing in BGP after `redistribute ospf 1`, although `show ip route` displays them. Nothing is broken: the external types weren't asked for.

<!-- section: into-igp | objectives: 2.4.6 -->
## From BGP into the IGP: almost never

The IGP of a provider holds loopbacks and core links. BGP holds the customers and the Internet. Redistributing BGP into the IGP breaks this separation:

- **Size.** The IGP floods every route to every router. A full Internet table can exhaust them all.
- **Loops.** A route that goes from BGP to the IGP, then back into BGP on another router, loses its AS path. The new copy looks as if it started in your AS, and the AS path no longer stops the loop.

Both systems have a safety: only routes learned by **eBGP** are redistributed into an IGP. Routes learned by iBGP are ignored. `bgp redistribute-internal` under `router bgp` removes this safety, and Cisco warns of routing loops. On IOS XR, the documentation also asks for `clear route *` to reinstall the BGP routes.

The need behind the question usually has a better answer:

| Need | Better answer |
| --- | --- |
| Core routers must forward to external prefixes | Labels in the core, or iBGP on these routers |
| Routers of a small site need an exit | A default route in the IGP |
| A customer's OSPF must learn remote sites | A VRF on the PE router (chapter 41) |

When you can't avoid it, follow three rules:

1. A policy with a short list of prefixes. Never the whole table.
2. A **tag**, set when the route enters the IGP. A tag is a number carried with the route.
3. On every router that redistributes the other way, a policy that refuses this tag.

An example in OSPF, on IOS XR:

```text
route-policy BGP-TO-OSPF
  if destination in (198.51.100.0/24) then
    set tag 64500
  endif
end-policy
!
route-policy OSPF-TO-BGP
  if tag eq 64500 then
    drop
  else
    pass
  endif
end-policy
!
router ospf SITE
 redistribute bgp 64500 route-policy BGP-TO-OSPF
!
router bgp 64500
 address-family ipv4 unicast
  redistribute ospf SITE route-policy OSPF-TO-BGP
```

> **Exam tip.** Two routers that redistribute in both directions are the classic loop. Look for the tag: set on one side, refused on the other, on **both** routers.

<!-- section: key-points -->
## Key points

- `network` needs the exact prefix and mask in the routing table; `aggregate-address` needs one more specific route in BGP; `redistribute` takes the routes that the policy accepts.
- Origin `i` for `network` and an aggregate, `?` for redistribution.
- Only the best path is announced, and an iBGP route isn't passed to another iBGP neighbor.
- `summary-only` hides the more specific routes from all neighbors; the router still uses them.
- A static route to Null0 keeps the block announced and stops loops for unused addresses.
- MED of a redistributed route: the IGP metric, or 0 for static and connected.
- `redistribute ospf` without `match`: internal routes only on IOS XE, all types on IOS XR.
- BGP to IGP: eBGP routes only by default, few prefixes, a tag against loops.
