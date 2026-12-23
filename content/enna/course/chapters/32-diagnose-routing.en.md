Packets can take a longer road, turn in circles or stop halfway, while every link works perfectly. This chapter diagnoses these routing problems with two kinds of data: the path trace and BGP (objective 3.1.2). Loss and congestion on a stable path are in chapter 31. BGP hijacking, route leaks and RPKI are in chapter 38, alert rules on BGP in chapter 42.

<!-- section: two-sources | objectives: 3.1.2 -->
## Two sources that answer different questions

| | Path trace | BGP monitoring |
| --- | --- | --- |
| Source | An agent that sends packets | Monitors that receive route announcements |
| Shows | The routers that answered, hop by hop | Prefixes, AS paths, announcements, withdrawals |
| Proves | Where these packets went | What these monitors were told |
| Doesn't show | Why the path was chosen | [Packet delivery, or that the application works](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests) |

Neither is enough alone. A prefix can be announced everywhere while a firewall drops the packets. A path can be broken inside a network without any change in the AS path.

Remember three limits:

- **A BGP monitor isn't your agent.** A public monitor shows the AS path seen from its own network. For your own point of view, use a [private BGP monitor](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/private-bgp-monitoring), which receives the updates of your routers. They peer either with a collector hosted by ThousandEyes, from a public address, or with the BGP Route Collector module of an Enterprise Agent, which also accepts private addresses, prefixes and AS numbers.
- **A path trace shows the forward path.** The answers may come back another way. An agent-to-agent test traces both directions.
- **BGP describes the path between networks**, not the routers inside an AS.

Network tests collect BGP data for the target's prefix by default. Put the two views on the same time range to match cause and effect.

<!-- section: path-change | objectives: 3.1.2 -->
## The path has changed

Typical ticket: "since this morning, the application is slower, but nothing is down". An agent in Lyon tests `203.0.113.80` every five minutes:

| Round | Loss | Latency | Jitter | Networks on the path |
| --- | --- | --- | --- | --- |
| 09:55 | 0% | 24 ms | 1 ms | AS 64510, AS 64500, AS 64496 |
| 10:00 | 18% | 27 ms | 6 ms | AS 64510, AS 64500, AS 64496 |
| 10:05 | 0% | 61 ms | 1 ms | AS 64510, AS 64501, AS 64496 |
| 11:00 | 0% | 62 ms | 1 ms | AS 64510, AS 64501, AS 64496 |

Latency jumped to a **new stable level**, jitter stayed low, and the middle network changed at the same time. It's a reroute, not congestion: a congested link would give a latency that varies with the load. The short loss at 10:00 fits the transition.

Next question: who decided? The BGP updates for the prefix give the answer:

| Time (UTC) | Prefix | Update type | AS path |
| --- | --- | --- | --- |
| 09:40 | 203.0.113.0/24 | Announcement | 64510 64500 64496 |
| 10:01 | 203.0.113.0/24 | Announcement | 64510 64501 64496 64496 64496 |

Read an AS path from right to left. The **origin** is the rightmost number, AS 64496: it hasn't changed. The upstream just before it went from AS 64500 to AS 64501. The origin repeats its own number on the second path. This is [prepending](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/viewing-and-analyzing-bgp-data/using-the-bgp-route-visualization-view), which makes a path look longer so that others prefer another one. In other words, AS 64501 is the backup, and the monitor now uses it because the route through AS 64500 is no longer its best. Ask the owner of the prefix and AS 64500 what happened at 10:00.

Don't confuse a reroute with [ECMP](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization/path-trace):

| Observation | Reading |
| --- | --- |
| Several paths in **every** round, same hops from one round to the next | Load balancing over equal-cost paths |
| The displayed path alternates between known hops, BGP stable, metrics normal | Sampling of ECMP paths |
| One path replaced by another, latency with a new level | Reroute |
| Path alternates, and the BGP path changes in many rounds | Route flapping |

> **Exam trap.** A different path isn't a fault by itself. With ECMP, the view can show other hops while routing is stable. Look for an effect on the metrics and for a change in BGP before you speak of a routing problem.

<!-- section: loops-black-holes | objectives: 3.1.2 -->
## Loops and black holes

**Routing loop.** Two or more routers send the packets to each other until the TTL expires:

```text
Hop  Address
1    10.10.0.1
2    10.10.0.2
3    10.10.0.1
4    10.10.0.2
5    10.10.0.1
```

The target never answers: 100% loss, and addresses that repeat. The path visualization marks a loop on the node, and [the routing tables must be corrected](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization). One caution: a loop symbol can also be a **false positive**, caused by a shared NAT interface such as a firewall or a load balancer. If the target answers with 0% loss, suspect NAT, not a loop.

To find the cause, ask each router of the loop which route it uses:

```text
R1# show ip route 198.51.100.10
Routing entry for 198.51.100.0/25
  Known via "static", distance 1, metric 0
  Routing Descriptor Blocks:
  * 10.10.0.2
      Route metric is 0, traffic share count is 1
```

R1 has the address 10.10.0.1. It also learns `198.51.100.0/24` with BGP, from the correct exit. But a forgotten static route for the first half of that block points to R2, and R2 only has a default route towards R1. The remedy is to remove the static route.

Two other classic loops:

- **Aggregate without a discard route.** A router receives the traffic for a whole block, but only some subnets exist. Its default route sends the packets for the unused addresses back. A [static route to Null0](https://www.cisco.com/c/en/us/support/docs/ip/ip-routed-protocols/14956-route-to-null-interface.html) for the block, on this router, discards them instead.
- **Backup static route.** With a higher distance, it is installed only when the main route disappears. If the neighbor sends the prefix back, the loop exists only during the failure.

Two different comparisons are at work, and the exam likes to mix them:

| Step | Rule |
| --- | --- |
| Which route to **install** for one and the same prefix | [Lowest administrative distance](https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8651-21.html), then lowest metric |
| Which installed route to **follow** for a packet | **Longest prefix**, whatever the protocol or the distance |

The /25 wins here because it's longer, not because it's static. Only half of the /24 is affected: `198.51.100.200` still works. When some addresses of a network answer and others don't, look for a more specific route.

**Black hole.** The packets arrive at a router and don't come out. The trace stops, always at the same place, with 100% loss and no loop:

| Trace | BGP | Probable cause |
| --- | --- | --- |
| Stops in your own network | Unchanged | Missing internal route, or a filter |
| Stops in a provider's network | Unchanged | Problem inside that provider |
| Stops early, for all the agents | Prefix withdrawn everywhere | The prefix is no longer announced |
| Reaches the target's network, then stops | Unchanged | Filter or missing route at the target |

A filter and a missing route look alike in a trace. Test a second protocol or port: if TCP 443 passes and ICMP stops at the same hop, the route exists and a filter is the cause.

<!-- section: bgp-metrics | objectives: 3.1.2 -->
## Read the BGP metrics

| [Metric](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean) | Meaning | A healthy timeline |
| --- | --- | --- |
| **Reachability** | For one monitor: share of the 15-minute round during which it had a route to the prefix | Flat at 100% |
| **Path Changes** | Number of AS path changes in the round | Flat |
| **Updates** | Number of BGP updates in the round | Flat, never below path changes |

In the description of alert rules, reachability is the share of **monitors** that have a route. Check which definition a table uses. A withdrawal followed by a new announcement counts as **two** path changes, so "2" can be one short interruption.

Now interpret combinations:

| Observation | Reading |
| --- | --- |
| Reachability falls to 0% for all monitors | No monitor has a route: the origin, or its only upstream, has stopped announcing |
| Reachability falls for the monitors of one region or provider | Part of the Internet has lost the route; users elsewhere aren't affected |
| Reachability 100%, one burst of path changes, then calm | Convergence after an event: compare latency before and after |
| Reachability 100%, path changes in round after round | Flapping: unstable session or link near the common AS |
| Many updates, no path change | Attributes such as communities change, the AS path doesn't |
| Everything flat, agents fail | BGP between networks is stable: look inside a network, or at the target |

To locate a flap, look for the link that all the affected monitors share, as you do for loss. In the route visualization, a **solid red** link is newly used and a **dotted red** link has been abandoned. Seen together, they mean that the preferred route has changed.

**Look at every prefix that covers the target.** Suppose that `203.0.113.0/24` and a wider `203.0.112.0/22` are both announced. If the /24 is withdrawn, its reachability falls to 0%. Packets can still follow the /22, perhaps by a slower path.

The opposite case is a black hole: the link that carries the /24 loses everything, but its BGP session stays up. The /24 remains announced, with 100% reachability, and packets keep following it because it's the [longest match](https://www.rfc-editor.org/rfc/rfc4632.html). If the /22 is announced over another, healthy link, withdraw the /24: the traffic moves there.

> **Exam trap.** Reachability 0% for one prefix doesn't prove that the target is unreachable, and reachability 100% doesn't prove that it's reachable. Check the covering prefixes and the agents' loss.

<!-- section: hidden-return | objectives: 3.1.2 -->
## What the path doesn't show

**The return path.** Your users reach a provider through ISP A, and the answers come back through ISP B. The forward trace is perfect and latency has doubled. Two tools help:

- an agent-to-agent test, which traces each direction;
- a BGP test on **your own** prefix: it shows how the other networks reach you, so the way the answers return.

An asymmetric path is common and isn't a fault. It becomes one when one direction is slow, or when a stateful firewall sees only half of the connection.

**Tunnels.** Some hops are hidden or misleading:

| Tunnel | In the path |
| --- | --- |
| [MPLS](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization/mpls-tunnel-inference-using-deep-path-analysis), explicit | All hops, with labels |
| MPLS, implicit | Hops shown as "Hop X in an MPLS tunnel", without labels |
| MPLS, opaque | One hop, shown as a tunnel of X hops |
| MPLS, invisible | Nothing: two distant routers look like neighbors |
| VPN or SD-WAN overlay | A test through the tunnel sees the tunnel as one link; test the transport network separately |

A large delay on a single link doesn't prove a slow cable. If the two routers are in different regions, hidden hops are probable.

**Your own exit choice.** With SD-WAN, a policy can move an application to another transport because of loss, latency or jitter. The path changes and BGP on the Internet doesn't. Check the policy before you call the provider.

<!-- section: method | objectives: 3.1.2 -->
## A method in five questions

1. **Did the path change at the moment of the problem?** If not, go to chapter 31.
2. **Did BGP change too?** If yes, the event is between networks. If not, it's inside one network, or it's your own policy.
3. **Which AS or link is common** to all the affected agents or monitors?
4. **Is the origin the same?** An unexpected origin or a new, more specific prefix is a security question (chapter 38).
5. **Is the reverse direction healthy?**

| Data | Conclusion | Contact |
| --- | --- | --- |
| New upstream, same origin, latency +37 ms | Failover to a backup path | Owner of the prefix, former upstream |
| Same AS path, new hops inside AS 64500, latency up | Internal reroute of the provider | AS 64500 |
| Same path, delay rises on one link in office hours | Congestion, not routing | Owner of the link |
| Repeated addresses inside 10.0.0.0/8, 100% loss | Internal loop | Your own network team |

<!-- section: key-points -->
## Key points

- A path trace shows where packets went; BGP shows which routes were announced. Confirm one with the other.
- A new stable latency level with low jitter and new hops is a reroute. ECMP shows several paths with stable routing.
- In an AS path, the origin is on the right; repeated numbers are prepending.
- Repeated addresses and 100% loss are a loop; a loop symbol with a target that answers may be NAT. An aggregate needs a discard route.
- Longest prefix decides forwarding; administrative distance only chooses between sources of the same prefix.
- A withdrawal and a new announcement count as two path changes.
- A withdrawn /24 may be covered by a shorter prefix: check the loss.
- Test the return path: a forward trace never shows it.
