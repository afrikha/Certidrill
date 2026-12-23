The neighbors are up, and a prefix is still missing. Or the opposite: a prefix is there, and nobody wanted it. This chapter starts where chapter 210 ends: it finds the router where a route is lost, and the line that lets a wrong route in, for BGP, OSPF and IS-IS.

The case: a provider, AS 64496, runs IS-IS in its core. PE3 (loopback 10.0.0.3) connects the customer AS 64505, which announces 198.51.100.0/24. PE4 (10.0.0.4) connects an upstream provider, AS 64511. A region that was bought last year still runs OSPF. The routers run IOS XR unless the text says otherwise.

<!-- section: four-questions | objectives: 2.6.2 -->
## Four questions, always in the same order

Take the prefix, start at the router that owns it, and move toward the router that lacks it.

| Question | BGP | OSPF | IS-IS |
| --- | --- | --- | --- |
| 1. Is it originated? | `show bgp ipv4 unicast 198.51.100.0/24` on the first router | `show ospf database router` or `external` on the first router | `show isis database detail` for the LSP of the first router |
| 2. Is it carried? | The same command on the next BGP router | The LSA in the area of the router that complains | The same LSP, on the router that complains |
| 3. Is it usable? | A best path exists, its next hop is reachable | The router that advertised it is reachable | The metric style is understood, the originator is reachable |
| 4. Is it installed? | `show route` | `show route` | `show route` |

Two differences explain where to look:

- **OSPF and IS-IS flood.** Inside one area or one level, every router has the same database. So a fault inside the area is at the origin, or in the calculation of one router.
- **BGP decides at each router.** Each one chooses a best path, applies its policies, and announces the result. A prefix can disappear at any of them.

> **Exam tip.** An exhibit usually closes some of these questions. If the prefix is in the LSP on the distant router, only questions 3 and 4 remain.

<!-- section: bgp-missing | objectives: 2.6.2 -->
## BGP: the route that doesn't arrive

The upstream provider doesn't receive 198.51.100.0/24. All the BGP sessions are established. On PE4 (extract):

```text
RP/0/RP0/CPU0:PE4#show bgp ipv4 unicast 198.51.100.0/24
BGP routing table entry for 198.51.100.0/24
Paths: (1 available, no best path)
  Not advertised to any peer
  Path #1: Received by speaker 0
  Not advertised to any peer
  64505
    192.0.2.2 (inaccessible) from 10.0.0.3 (10.0.0.3)
      Origin IGP, metric 0, localpref 100, valid, internal
```

The route is originated and carried: it came from PE3. It isn't usable: the next hop 192.0.2.2 is the customer's address on the link with PE3, and the IGP doesn't carry this link. Without a usable path, there is no best path, and PE4 announces nothing. The repair is on **PE3**, with `next-hop-self` toward the iBGP neighbors.

`Not advertised to any peer` is a consequence, never a diagnosis. Other causes give the same silence:

| Evidence | Cause | Repair |
| --- | --- | --- |
| `(inaccessible)`, `no best path` | The IGP doesn't know the next hop | `next-hop-self` on the router that brings the route into the AS |
| A best path marked `internal`; the router without the route is an iBGP neighbor | iBGP doesn't pass an iBGP route to another iBGP neighbor | Full mesh, or a route reflector |
| No entry on the first router, `network 198.51.100.0/24` is configured | The routing table holds another mask, for example two /25 | A route with exactly this prefix |
| A best path exists, and one eBGP neighbor alone gets nothing | No outbound policy on IOS XR, or a policy that drops the route | Attach or correct the policy |
| The community `no-export` on the best path | The route must stay in the AS | Remove the community at its origin, if it is a mistake |
| The receiver sees its own AS number in the AS path | Loop protection of BGP | Expected, unless one AS number serves two sites |
| IPv4 routes pass, IPv6 routes don't | The address family isn't active, or has no policy of its own | Configure the family on both sides |

> **Exam trap.** On IOS XR, an eBGP neighbor without a route policy is `Established` and exchanges nothing. The output says "eBGP neighbor with no inbound or outbound policy; defaults to 'drop'". On IOS XE, the same neighbor exchanges everything. The same missing line is an outage on one and a leak on the other.

<!-- section: policy-faults | objectives: 2.6.2 -->
## The policy that forgets

Chapter 26 explains the language. Here is a frequent fault. The region's static routes, for example 10.20.4.0/24, must enter OSPF, and none appears there:

```text
prefix-set REGION-NETS
  10.20.0.0/16
end-set
!
route-policy STATIC-TO-OSPF
  if destination in REGION-NETS then
    pass
  endif
end-policy
!
router ospf REGION
 redistribute static route-policy STATIC-TO-OSPF
```

An entry without a length option matches this prefix **with this mask only**. 10.20.4.0/24 isn't 10.20.0.0/16, so it reaches the end of the policy, where the default action is to drop. The repair is one word and one number: `10.20.0.0/16 le 24`.

| What you compare | What it tells you |
| --- | --- |
| The static route is in `show route`, no external LSA on the same router | The policy or the `redistribute` line |

On IOS XE, a route map does the same job. It too refuses what no entry permits.

IOS XR applies a changed BGP policy by itself, if the neighbor supports route refresh or if soft reconfiguration is configured. IOS XE needs a soft clear, `clear ip bgp 192.0.2.2 soft in` or `soft out`, which keeps the session up.

<!-- section: isis-missing | objectives: 2.6.2 -->
## IS-IS: in the LSP or not

In its LSP, a router lists its neighbors and its prefixes. This gives two families of faults.

**The prefix isn't in the LSP of its owner.** Each interface must be declared under `router isis`, with the address family. People often forget the loopback.

| Interface under `router isis` (IOS XR) | Adjacency | Its prefix in the LSP |
| --- | --- | --- |
| Not declared | No | No |
| Declared, nothing more | Yes | Yes |
| `passive` | No | Yes: right for a loopback |
| `suppressed` | Yes | **No** |

**The prefix is in an LSP, and the route is missing.**

| Evidence | Cause | Repair |
| --- | --- | --- |
| Neighbor up, its LSP present, none of its routes | One side uses narrow metrics, the other wide | `metric-style wide` everywhere, or `transition` during the change |
| Level 1 router; prefixes of other areas missing, a default route present | Normal: a Level 1 area gets a default route toward the closest Level 1-2 router that sets the attached bit | Leak the prefix from Level 2, if a service needs it |
| Redistributed route present on Level 2 routers, absent from Level 1 | On IOS XR, a redistributed route goes to **Level 2** unless you name a level | `level-1` or `level-1-2` in the `redistribute` line |

The **overload bit** gives a different symptom. With `set-overload-bit`, the other routers no longer cross this router, but the prefixes connected to it stay reachable. If you can reach a router and nothing behind it, look at the last figure of `ATT/P/OL` in its LSP: 1 means overload.

<!-- section: ospf-missing | objectives: 2.6.2 -->
## OSPF: which LSA is missing

| Missing prefix | LSA that should carry it | Router to check | Usual cause |
| --- | --- | --- | --- |
| Network of the same area | Type 1, or type 2 for a shared network | The owner | Interface not in OSPF, or in another area |
| Network of another area | Type 3 | The area border router (ABR) | Range with `not-advertise`, area filter, ABR without a link to area 0 |
| Redistributed network, normal area | Type 5 | The router that redistributes (ASBR) | `redistribute` missing, policy |
| Redistributed network, stub area | None: type 5 doesn't enter | Nobody | Expected: use the default route |
| Redistributed network, inside an NSSA | Type 7 | The ASBR of the NSSA | `redistribute` missing, policy |

What if the type 5 LSA is there and the route isn't? The router must be able to reach the author of the LSA. If the LSA carries a **forwarding address** other than 0.0.0.0, the packets go to this address, so it must be reachable by an OSPF route of the area or of another area. An external route to it isn't enough (RFC 2328, section 16.4). Make its subnet known inside OSPF: for example, check that no `not-advertise` range hides it.

| LSA present, but | Cause |
| --- | --- |
| The neighbors are FULL, and the LSA of the other router says `Adv Router is not-reachable` | Different network types on the two ends of a link |
| One router alone lacks the route | An inbound distribute list on this router. It hides the route and leaves the LSA |
| The external route comes and goes, and an ABR writes `DUP_RTRID2` | Two ASBRs in different areas have the same router ID |

> **Exam trap.** The IGP adjacency is `Full` or `Up` in all these cases. Restarting the process or changing the hello timer is then a wrong answer: the problem is in the content of the database or in a filter.

<!-- section: not-installed | objectives: 2.6.2 -->
## Known, but not installed

Several protocols can propose the same prefix. The lowest administrative distance wins: static 1, eBGP 20, OSPF 110, IS-IS 115, iBGP 200 by default on both systems.

PE4 has a best BGP path from PE3 for a second customer prefix, 203.0.113.0/24. The traffic doesn't follow it:

```text
RP/0/RP0/CPU0:PE4#show route 203.0.113.0/24
Routing entry for 203.0.113.0/24
  Known via "isis CORE", distance 115, metric 30, type level-2
```

Somebody redistributed the customer's route into IS-IS, and 115 beats 200. Remove the redistribution: customer routes belong in BGP. Changing the distances would hide the error on one router only.

The comparison is for **the same prefix and mask**. A /25 from any source attracts the packets, whatever its distance, because the longest match decides at forwarding time.

<!-- section: unexpected-routes | objectives: 2.6.2 -->
## The route that shouldn't be there

Look at the origin of the route and at the first router that accepted it.

| Unexpected route | Mechanism | Where to stop it |
| --- | --- | --- |
| The customer AS 64505 announces to us the whole Internet table of its other provider | Route leak: an IOS XE customer router without an outbound filter sends all its best routes | Inbound policy on PE3: only the customer's own prefixes |
| Our core loopbacks appear in AS 64511 | The IGP is redistributed into BGP, and the outbound policy passes everything | Remove the redistribution; outbound policy on PE4 |
| The specific prefixes appear beside our aggregate | The aggregate has no `summary-only`, or another router announces them | The router that announces them |
| An IS-IS route seen as an OSPF external route on a router that also runs IS-IS | Two-way redistribution at two places | Tags, on both border routers |

In the last line, R1 and R2 both redistribute between IS-IS and OSPF in the two directions. 10.30.0.0/16 is born in IS-IS.

1. R1 redistributes it into OSPF.
2. R2 now knows it twice: by IS-IS, distance 115, and by OSPF, distance 110. It installs the OSPF route.
3. R2 redistributes this OSPF route into IS-IS. The prefix returns to its first protocol, with a new metric.

If this metric is better than the original, the traffic goes to R2 and can loop. The repair: each border router marks what it redistributes with a tag, and refuses, in the other direction, the routes that carry the tag.

> **Exam trap.** A pass-all policy repairs "no route" on an IOS XR eBGP neighbor, and it opens the door to a leak. The safe repair is a policy that names the prefixes.

<!-- section: key-points -->
## Key points

- Originated, carried, usable, installed: stop at the first "no".
- OSPF and IS-IS flood one database; BGP chooses and filters at each router.
- `(inaccessible)` on PE4 is repaired with `next-hop-self` on PE3.
- IOS XR without an eBGP policy: no route. IOS XE without a filter: every route.
- A prefix set entry without `le` or `ge` matches one mask only.
- IS-IS: `suppressed` hides the prefix, `passive` keeps it; a different metric style loses the routes and keeps the neighbor.
- OSPF: the type of the missing LSA names the router to check; the forwarding address must be reachable.
- Two-way redistribution at two places needs tags on both routers.
