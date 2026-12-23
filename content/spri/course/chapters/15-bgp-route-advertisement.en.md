A BGP session that is up proves only that two routers talk. A prefix must still pass a series of gates before traffic uses it: it is originated, chosen as best, allowed out by a policy, allowed in by another policy, given a reachable next hop, and installed in the routing table. Each gate leaves its own evidence. This chapter follows a route through them, on IOS XR first, and gives the command that shows which gate is closed. Reflection and confederations are in chapter 14, communities in chapter 16, the content of the policies in chapter 37.

Topology: PE1 and PE2 run IOS XR in AS 64496, with loopbacks 10.0.0.11 and 10.0.0.12. PE1 has a customer, CE1 (AS 64500), on 192.0.2.0/30: PE1 is .1, CE1 is .2. CE1 originates 203.0.113.0/24. PE2 has a transit provider, AS 64510, on 198.51.100.0/30.

<!-- section: gates | objectives: 1.5.1 -->
## The gates, and the command for each one

| Gate | Question | IOS XR command | What a failure looks like |
| --- | --- | --- | --- |
| 1. Origin | Is the prefix in the BGP table of the first router? | `show bgp ipv4 unicast 203.0.113.0/24` | No entry |
| 2. Choice | Is there a best path? | Same command | `no best path`, or another path is best |
| 3. Output | Does the router send it to this neighbor? | `show bgp advertised neighbor 10.0.0.12 summary` | The prefix isn't in the list |
| 4. Input | Does the neighbor accept it? | `show bgp neighbors 10.0.0.11 routes` on the receiver | The prefix isn't in the list |
| 5. Next hop | Can the receiver reach the next hop? | `show bgp nexthops` | `[UR]`: unreachable |
| 6. Routing table | Did BGP win against the other protocols? | `show route 203.0.113.0/24` | A route from another protocol |

Work from the origin towards the router that complains, and stop at the first closed gate. A change made further along can't help.

> **Exam tip.** The question usually gives you the output of one gate. `show bgp advertised` with the prefix in it clears gates 1 to 3 of the sender, so a missing `network` statement can't be the cause.

<!-- section: ebgp-policy | objectives: 1.5.1 -->
## IOS XR: no policy, no route

An IOS XR router accepts nothing from an eBGP neighbor without an inbound policy, and advertises nothing to it without an outbound policy. IOS XR behaves as RFC 8212 asks. iBGP neighbors aren't concerned: without a policy, all routes pass.

The session is established, which misleads people. The state column of `show bgp summary` gives the fault away with an exclamation mark:

```text
RP/0/RP0/CPU0:PE1# show bgp ipv4 unicast summary
Neighbor        Spk    AS MsgRcvd MsgSent   TblVer  InQ OutQ  Up/Down  St/PfxRcd
10.0.0.12         0 64496     120     118       41    0    0 01:52:10         12
192.0.2.2         0 64500     115     116       41    0    0 01:50:33          0!
```

The mark means that the external neighbor lacks an inbound or an outbound policy in at least one address family. The repair takes a policy and two lines:

```text
route-policy PASS
  pass
end-policy
!
router bgp 64496
 neighbor 192.0.2.2
  remote-as 64500
  address-family ipv4 unicast
   route-policy PASS in
   route-policy PASS out
  !
 !
!
```

In production, the inbound policy names the customer's prefixes. `PASS` is good for a test only. Four details decide questions:

- **Each direction is separate.** With `in` alone, PE1 learns the customer's routes, and the customer still receives nothing.
- **Each address family is separate.** A policy for IPv4 unicast does nothing for IPv6 unicast.
- **A policy that accepts nothing drops everything.** An `if` without a match, followed by no `pass`, ends with the default action: drop (chapter 32).
- **`bgp unsafe-ebgp-policy`** makes all eBGP neighbors pass routes without a policy. It removes the protection everywhere, so it isn't the narrowest fix.

IOS XE behaves differently: without a filter, it sends and accepts all routes. An IOS XE configuration moved to IOS XR therefore loses its routes, and nothing is wrong with the lines that were copied.

> **Exam trap.** The IOS XR neighbor that shows `0!` isn't a session problem. `clear bgp`, a longer hold time or a new password change nothing.

<!-- section: origin | objectives: 1.5.1 -->
## The route never enters BGP

`network` doesn't create a route. It takes one from the routing table, and the prefix and the mask must both be the same.

| Configuration on the first router | Routing table | Result |
| --- | --- | --- |
| `network 203.0.113.0/24` | 203.0.113.0/24, static or IGP | Originated |
| `network 203.0.113.0/24` | 203.0.113.0/25 and 203.0.113.128/25 only | **Not** originated |
| `network 203.0.113.0/24` | Static route to `Null0` for 203.0.113.0/24 | Originated, even if a part of the block is down |
| `redistribute` with a policy | Routes that the policy drops | Not originated |
| `aggregate-address` | No more specific route in the BGP table | No aggregate |

The third line is the usual way for a provider to announce its own block: the static route is always there, and the more specific routes carry the traffic.

The opposite path, from BGP to the IGP, has a trap too. By default, neither IOS XR nor IOS XE redistributes iBGP routes into an IGP. The command `bgp redistribute-internal` permits it, at the risk of a loop. On IOS XR, it takes effect after `clear route *`, which reinstalls the BGP routes in the routing table. A provider avoids the need: the core reaches the next hops with the IGP and carries the traffic with labels (chapter 42).

<!-- section: not-sent | objectives: 1.5.1 -->
## The route is in the table, but not sent

BGP sends its **best** path only, unless additional paths are configured. Then other rules remove neighbors from the list:

| Evidence on the sender | Rule | Fix |
| --- | --- | --- |
| The path is `internal`, and the missing router is an iBGP peer | A route from iBGP isn't passed to iBGP | Full mesh or reflector (chapter 14) |
| `no best path` | No path is usable, so nothing is sent | Repair the next hop |
| Another path is best | Only that one is sent | Look at the attributes |
| `Community: no-advertise` on the best path | No peer receives it | Chapter 16 |
| `Community: no-export` on the best path; an eBGP peer misses it | It stays in the AS | Chapter 16 |
| The prefix is suppressed by an aggregate | The aggregate has `summary-only` | Remove it, or let this prefix through |
| No reason in the output | The outbound policy drops the route | Read the policy (chapter 37) |

`Not advertised to any peer` is only a symptom, with several possible causes: look for the evidence of the table. On IOS XE, `show ip bgp neighbors 10.0.0.12 advertised-routes` is the equivalent of the IOS XR command `show bgp advertised neighbor 10.0.0.12 summary`.

<!-- section: not-accepted | objectives: 1.5.1 -->
## The route is sent, but not accepted

The receiver checks the update before its own policy counts:

| Check on the receiver | Typical case | Fix |
| --- | --- | --- |
| Its own AS number is in the AS path of an eBGP route | A customer uses one AS number at two sites, and the provider sends the routes of one site to the other | On the customer's router, `allowas-in` with a small count |
| The first AS in the path isn't the AS of the neighbor | A session with a route server, which doesn't add its AS number | On IOS XR, `bgp enforce-first-as disable` |
| The inbound policy drops the route | A prefix set without the new prefix | Correct the set |
| The address family isn't negotiated | It is configured on one side only | Configure it on both sides |

`allowas-in` weakens the loop protection. Use it only where the topology proves that the route is no loop.

To know whether a route arrived and was dropped by your own policy, compare the table before and after it. Both systems can store the routes as they were received, with `soft-reconfiguration inbound` for this neighbor. On IOS XR, the keyword `always` stores them even when the neighbor supports route refresh. This costs memory, so use it for a diagnosis.

After a change of policy, the two systems differ. IOS XR runs a soft reset by itself when a neighbor's policy changes. On IOS XE, ask for it: `clear ip bgp 192.0.2.2 soft in`, or `soft out`. Neither one closes the session.

> **Exam trap.** A hard reset repairs some of these cases by accident, and it drops every route of the neighbor. If an answer offers a soft reset, or a change of one line, prefer it to `clear bgp 192.0.2.2`.

<!-- section: next-hop | objectives: 1.5.1 -->
## The route is accepted, but not used: the next hop

This is the most frequent iBGP fault. PE1 learns 203.0.113.0/24 with next hop 192.0.2.2. It passes the route to PE2 without a change, because iBGP keeps the next hop. If the IGP doesn't know 192.0.2.0/30, PE2 can't use the route.

```text
RP/0/RP0/CPU0:PE2# show bgp nexthops
Status codes: R/UR Reachable/Unreachable
              C/NC Connected/Not-connected
              L/NL Local/Non-local
Next Hop        Status          Metric
10.0.0.11       [R][NC][NL]         20
192.0.2.2       [UR]        4294967295
```

An IOS XE router says the same with `(inaccessible)` after the next hop, and `no best path` in the line above. PE2 doesn't advertise the prefix to its transit provider either: gate 2 is closed, so gate 3 never opens. The customer is invisible from the Internet, although every session is up.

| Fix | Where | Effect |
| --- | --- | --- |
| `next-hop-self` for the iBGP neighbors | PE1, the router with the eBGP session | The next hop becomes PE1's loopback, already in the IGP |
| Put 192.0.2.0/30 in the IGP as a passive interface | PE1 | Works, but every customer link enters the IGP |

Providers prefer the first one: the IGP then holds infrastructure prefixes only.

```text
router bgp 64496
 neighbor 10.0.0.12
  remote-as 64496
  update-source Loopback0
  address-family ipv4 unicast
   next-hop-self
  !
 !
!
```

BGP doesn't wait for a periodic scan to see a next hop change. The routing table tells it at once when a next hop appears or disappears, and groups the simple changes of metric every few seconds.

> **Exam trap.** `next-hop-self` on **PE2** doesn't repair PE2. The command changes the routes that a router **sends**. It goes on the router that brings the route into the AS.

<!-- section: routing-table | objectives: 1.5.1 -->
## The best path isn't in the routing table

BGP can have a best path and still lose the last gate. The routing table compares the administrative distance: on both systems, 20 for eBGP and 200 for iBGP by default. OSPF has 110, IS-IS 115 and a static route 1.

Suppose that PE2 learns 203.0.113.0/24 from PE1 by iBGP and that somebody also redistributes it into OSPF. OSPF wins with 110 against 200. The BGP path stays best in the BGP table, and `show route 203.0.113.0/24` shows an OSPF route. On IOS XE, `show ip bgp rib-failure` lists such prefixes. IOS XE still advertises them to its BGP peers. With `bgp suppress-inactive`, it stops for those whose next hop in BGP isn't the one in the routing table. The right fix is to stop the redistribution, not to change the distances.

<!-- section: key-points -->
## Key points

- Follow the gates: origin, best path, outbound policy, inbound checks, next hop, routing table. Stop at the first closed one.
- An IOS XR eBGP neighbor needs a policy in each direction and each address family; `!` in the summary marks the missing one. iBGP doesn't need one.
- `network` needs the same prefix with the same mask in the routing table.
- No best path means no advertisement, so one unreachable next hop hides a customer from everybody.
- `next-hop-self` belongs on the edge router that sends the route into iBGP.
- An AS number seen twice stops an eBGP route: `allowas-in` is for one AS at several sites.
- IOS XR applies a changed policy by itself; IOS XE needs a soft reset.
- eBGP 20, iBGP 200: an IGP route beats an iBGP route.
