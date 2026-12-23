A provider router often learns the same prefix several times: from a transit provider, from a peer, and from its own colleagues over iBGP. BGP keeps all these paths, but it uses and announces only one. It compares the **attributes** of each path in a fixed order, and the first difference decides. This chapter explains the list, then shows how to change the result on purpose.

The case, in AS 64500. R1 and R3 run IOS XR, R2 runs IOS XE. The three routers are iBGP neighbors and set themselves as the next hop.

| Router | Loopback | External neighbor |
| --- | --- | --- |
| R1 | 10.0.0.1 | 192.0.2.1, in AS 64510 |
| R2 | 10.0.0.2 | 192.0.2.5, in AS 64510 |
| R3 | 10.0.0.3 | 198.51.100.1, in AS 64511 |

<!-- section: attributes | objectives: 2.4.5 -->
## What travels with a prefix

An UPDATE message carries prefixes and the attributes that describe their path. Four categories say how other routers must treat them:

| Category | Meaning | Examples |
| --- | --- | --- |
| Well-known mandatory | Everybody understands it, always present | Origin, AS path, next hop |
| Well-known discretionary | Everybody understands it, not always present | Local preference, atomic aggregate |
| Optional transitive | May be unknown, passed on anyway | Community, aggregator |
| Optional nontransitive | May be unknown, then not passed on | MED, originator ID, cluster list |

These attributes decide most choices:

| Attribute | Wins | Default | How far it goes |
| --- | --- | --- | --- |
| Weight (Cisco only) | Highest | 0 for a learned path, 32768 for a local one | Nowhere: this router only |
| Local preference | Highest | 100 | Every iBGP neighbor, never an eBGP one |
| AS path | Shortest | Each AS adds its number | Everywhere |
| Origin | `i`, then `e`, then `?` | Depends on the source (chapter 28) | Everywhere |
| MED | Lowest | Absent, treated as 0 | The neighboring AS, not further |

The **next hop** is the address toward which the traffic goes. An eBGP neighbor normally changes it to its own address. On a subnet that several routers share, it can keep the address of a third router, to avoid a detour (RFC 4271, section 5.1.3). iBGP keeps it unchanged, unless the router has `next-hop-self`. The **AS path** has a second role: a router refuses an eBGP route that already contains its own AS number, which prevents loops.

Each address family makes its own choice, with the same attributes.

<!-- section: communities | objectives: 2.4.5 -->
## Communities: labels for your policies

A **community** is a 32-bit value attached to a route, written `64500:120`. It isn't a step of the algorithm: a policy reads it later.

Some values have a fixed meaning:

| Community | The router that receives it |
| --- | --- |
| `no-export` | Doesn't announce the route outside the AS (a whole confederation counts as one AS) |
| `local-AS` | Doesn't announce the route to any external neighbor, not even to another member AS of the confederation |
| `no-advertise` | Doesn't announce the route to any BGP neighbor |

Whether a community leaves the router depends on the system:

| Neighbor | IOS XR | IOS XE |
| --- | --- | --- |
| iBGP | Sent | Sent only with `neighbor ... send-community` |
| eBGP | Sent only with `send-community-ebgp` | Sent only with `neighbor ... send-community` |

> **Exam trap.** A policy that sets a community and a neighbor that never sees it isn't a policy fault. Look for the command that sends communities to this neighbor.

<!-- section: algorithm | objectives: 2.3.1 -->
## The order of the comparisons

First, the router removes the paths that it can't use. The usual reason is a next hop that isn't reachable. Then it compares, and stops at the first difference. This is the list on IOS XR:

| Step | Preferred path |
| --- | --- |
| 1 | Highest weight |
| 2 | Highest local preference |
| 3 | Created on this router: `network` or `redistribute`, then an aggregate |
| 4 | Shortest AS path |
| 5 | Best origin: `i`, `e`, `?` |
| 6 | Lowest MED, if the MEDs can be compared |
| 7 | External (eBGP) before internal (iBGP) |
| 8 | Lowest IGP metric to the next hop |
| 9 | Lowest router ID, or originator ID if the path was reflected |
| 10 | Shortest cluster list |
| 11 | Lowest neighbor address |

IOS XE follows the same order. In step 4, an AS set counts as one AS, and the segments of a confederation don't count. `bgp bestpath as-path ignore` skips this step. An optional extended community, the cost community, can add a comparison before the weight or after the IGP metric.

Read the list as three questions:

- **Steps 1 to 3: what do we want?** Our own policy comes before everything else.
- **Steps 4 to 6: what do the others tell us?** Length, origin and MED describe the outside.
- **Steps 7 and 8: what is the cheapest way out?** This is called **hot-potato routing**: give the packet to the next network as soon as possible.

> **Exam trap.** An IGP metric of 5 against 500 means nothing if the AS paths have different lengths. Step 4 comes before step 8.

<!-- section: med-rule | objectives: 2.3.1 -->
## Two special rules: MED and the stable choice

**MED.** A neighboring AS with two links to you uses the MED to say which one it prefers. The values of two different networks have no common scale. So by default, the MED is compared only between paths received **from the same neighboring AS**, the first number of the AS path.

IOS XR therefore works in two rounds. It groups the paths by neighboring AS and finds the best one in each group. Then it compares the winners of the groups, without their MED.

| Need | IOS XR | IOS XE |
| --- | --- | --- |
| Compare the MED between all neighboring AS | `bgp bestpath med always` | `bgp always-compare-med` |
| Treat a missing MED as the worst value, not as 0 | `bgp bestpath med missing-as-worst` | The same command |
| Always compare inside each AS, whatever the order of arrival | Done by the groups | `bgp deterministic-med` |

Each router applies its own options. Compare the MED between all neighboring AS on every router of your AS or on none: Cisco warns of routing loops otherwise.

**Stability.** Suppose that two eBGP paths are equal down to the IGP metric. Choosing the lowest router ID each time would move the traffic whenever a session returns. So both systems keep the path that is already in use. `bgp bestpath compare-routerid` removes this protection and makes the choice predictable.

> **Exam tip.** "The older eBGP path stays best although the new one has a lower router ID" is the normal behavior, not a fault.

<!-- section: worked-example | objectives: 2.3.1, 2.4.4 -->
## A worked example

R1 knows three paths to 203.0.113.0/24. The output is cut to the useful lines:

```text
RP/0/RP0/CPU0:R1#show bgp ipv4 unicast 203.0.113.0/24
Paths: (3 available, best #2)
  Path #1: Received by speaker 0
  64510 64505
    192.0.2.1 from 192.0.2.1 (192.0.2.1)
      Origin IGP, metric 80, localpref 100, valid, external
  Path #2: Received by speaker 0
  64510 64505
    10.0.0.2 (metric 10) from 10.0.0.2 (10.0.0.2)
      Origin IGP, metric 20, localpref 100, valid, internal, best
  Path #3: Received by speaker 0
  64511 64505
    10.0.0.3 (metric 30) from 10.0.0.3 (10.0.0.3)
      Origin IGP, metric 5, localpref 100, valid, internal
```

For each path, the first line is the AS path. The second gives the next hop, the IGP metric to it in parentheses, the neighbor that sent the path, and the router ID of this neighbor. On the third line, `metric` is the **MED**.

Why does path 2 win?

1. No weight, the same local preference, no local path, two AS numbers each, the same origin: steps 1 to 5 decide nothing.
2. Group AS 64510: path 1 has MED 80, path 2 has MED 20. Path 2 wins at step 6. Path 1 is external, but it is already out.
3. Group AS 64511: path 3 is alone.
4. Path 2 against path 3: different neighboring AS, so no MED. Both are internal. IGP metric 10 against 30: **path 2** wins at step 8.

What would change the result?

| Change | New best path | Step |
| --- | --- | --- |
| `bgp bestpath med always` on R1 | Path 3: MED 5 against 20 and 80 | 6 |
| AS 64510 sends the same MED on both links | Path 1: the only external one | 7 |
| R2 fails | Path 1: external, against path 3 | 7 |
| Path 1 receives a weight of 100 | Path 1 | 1 |

On IOS XR, `show bgp ipv4 unicast 203.0.113.0/24 bestpath-compare` adds the reason why each path lost, for example `Higher IGP metric than best path`.

<!-- section: outbound-traffic | objectives: 2.4.4 -->
## Choose where traffic leaves

You decide alone where your traffic **leaves**: you set an attribute on the routes that you **receive**. The AS wants to reach 203.0.113.0/24 through AS 64511. All routers must agree, so the tool is the local preference, set where the route enters. On R3, IOS XR:

```text
route-policy FROM-64511
  if destination in (203.0.113.0/24) then
    set local-preference 200
  endif
  pass
end-policy
!
router bgp 64500
 neighbor 198.51.100.1
  remote-as 64511
  address-family ipv4 unicast
   route-policy FROM-64511 in
```

The final `pass` keeps the other prefixes.

R3 sends path 3 to R1 and R2 with the value 200. They compare 200 with 100 at step 2, and nothing after it counts: R2 leaves its own external path. (`bgp default local-preference` changes the default of 100, for the routes to which no policy gives a value.) R2 then stops announcing it to R1, because BGP announces only the best path. R1 now sees two paths instead of three: this is normal.

The same intention on an IOS XE router whose external neighbor is 198.51.100.1:

```text
ip prefix-list DEST seq 5 permit 203.0.113.0/24
!
route-map FROM-64511 permit 10
 match ip address prefix-list DEST
 set local-preference 200
route-map FROM-64511 permit 20
!
router bgp 64500
 neighbor 198.51.100.1 remote-as 64511
 address-family ipv4 unicast
  neighbor 198.51.100.1 activate
  neighbor 198.51.100.1 route-map FROM-64511 in
```

If only **one** router must choose differently, use the weight. On IOS XR, `weight 500` in the address family of the neighbor, or `set weight 500` in the inbound policy.

> **Exam trap.** The weight never leaves the router. If R1 prefers an exit because of a weight, R2 and R3 don't know it.

<!-- section: inbound-traffic | objectives: 2.4.4 -->
## Influence where traffic enters

For traffic that **enters** your AS, the others decide. You can only make one of your announcements less attractive, with an **outbound** policy:

| Situation | Tool | Why |
| --- | --- | --- |
| Two links to the **same** AS | MED, lower on the link that you want | It is compared inside one AS |
| Links to **different** AS | AS path prepending: repeat your own AS number | The length is compared by everybody |
| The neighbor offers it | A community that asks for a local preference | It acts at step 2, inside the neighbor |

R1 and R2 both connect to AS 64510. To receive the traffic for 198.51.100.128/25 through R2, R1 announces a higher MED than R2:

```text
route-policy TO-64510
  if destination in (198.51.100.128/25) then
    set med 200
  endif
end-policy
```

This policy has no final `pass`. A route that receives a new attribute is accepted, and the others are dropped by default: R1 announces its own prefix only.

For another AS, `prepend as-path 64500 2` in the policy makes the path longer by two. On IOS XE, the lines are `set metric 200` and `set as-path prepend 64500 64500`. `default-metric 50` under `router bgp` gives a MED only to the routes that have none.

> **Exam trap.** Prepending isn't an order. If the neighbor gives your route a higher local preference, step 2 decides before the length. And a local preference set in an outbound eBGP policy does nothing, because the attribute isn't sent.

A more specific prefix is stronger than all these tools: the longest match comes first, and the algorithm compares only paths to the **same** prefix.

<!-- section: key-points -->
## Key points

- BGP compares attributes in a fixed order, and the first difference decides. An unreachable next hop removes the path before the comparison.
- Order: weight, local preference, local origin, AS path, origin, MED, eBGP over iBGP, IGP metric, then router ID, cluster list and address.
- Weight: one router. Local preference: the whole AS. AS path: everybody. MED: the neighboring AS.
- The MED is compared only inside one neighboring AS, unless you ask for more.
- In a `show bgp` output, `metric` alone is the MED; `(metric 10)` after the next hop is the IGP metric.
- Traffic that leaves: change the routes received. Traffic that enters: change the routes sent.
- Between two equal eBGP paths, the current one stays.
