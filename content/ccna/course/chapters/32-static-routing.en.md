A static route is a route you type: a destination prefix and the way to reach it, a next-hop address, an exit interface or both. CCNA items show a topology, a few `ip route` or `ipv6 route` lines and a routing table, then ask why a host cannot be reached, which route a packet follows, or which command adds the missing default, network, host or backup route. This chapter covers the four kinds of static routes the exam names, in IPv4 and IPv6, and a troubleshooting method for each.

<!-- section: static-route-anatomy | objectives: 3.2.2 -->
## Anatomy of a static route

Every static route has the same parts, whatever its kind:

```text
ip route   prefix  mask             [exit-interface] [next-hop]  [distance]
ipv6 route prefix/prefix-length     [exit-interface] [next-hop]  [distance]
```

The forwarding information can be given three ways. Cisco's IPv6 guide names them, and the same logic applies to IPv4:

| Form | Example | How the router resolves it | When to use it |
| --- | --- | --- | --- |
| Recursive (next hop only) | `ip route 10.20.0.0 255.255.0.0 10.0.12.2` | Looks up the next hop in the routing table to find the exit interface | Most common; the next hop must be reachable |
| Directly attached (interface only) | `ip route 10.20.0.0 255.255.0.0 Serial0/1/0` | Treats the destination as connected to that interface | Point-to-point links only |
| Fully specified (interface + next hop) | `ip route 10.20.0.0 255.255.0.0 GigabitEthernet0/0/0 10.0.12.2` | No recursion; the next hop must be on that interface | Multi-access (Ethernet) links; required for an IPv6 link-local next hop |

Cisco does not recommend an interface-only static route on an Ethernet interface: the router considers every destination in the prefix as directly connected and sends an ARP request for each destination address, which fills the ARP cache. On a point-to-point serial link there is only one possible neighbor, so the interface alone is enough.

The default **administrative distance** (AD) of a static route is **1**; only connected routes (0) are preferred. A static route is installed in the routing table only if its forwarding information is usable:

- interface form: the exit interface is up/up;
- next-hop form: the next hop resolves through another route in the table;
- fully specified form: the interface is up and the next hop belongs to its subnet.

If the condition is lost, the route stays in the running configuration but disappears from `show ip route`.

<!-- section: network-routes | objectives: 3.2.2 -->
## Network routes in IPv4 and IPv6

A network route reaches a whole subnet or a summary of several subnets. Topology used in this chapter:

```text
             10.0.12.0/30                          10.20.0.0/16 (site 2)
[R1] G0/0/0 ------------------- G0/0/0 [R2] ---- LAN 10.20.1.0/24
 |   .1                         .2
 | G0/0/1 10.0.13.1/30 --- R3 10.0.13.2 --- server 10.20.5.10
 | G0/0/2 203.0.113.2/30 --- ISP 203.0.113.1
IPv6: R1-R2 link 2001:db8:12::/64 (R2 = 2001:db8:12::2, link-local fe80::2)
      R1-R3 link 2001:db8:13::/64 (R3 = 2001:db8:13::2), ISP = 2001:db8:f::1
      site 2 = 2001:db8:20::/48
```

A backup link to a second provider (ISP2, `198.51.100.1` and `2001:db8:ff::1`) is added in the floating static section.

```text
R1(config)# ip route 10.20.0.0 255.255.0.0 10.0.12.2
R1(config)# ipv6 unicast-routing
R1(config)# ipv6 route 2001:db8:20::/48 2001:db8:12::2
R1(config)# ipv6 route 2001:db8:20::/48 GigabitEthernet0/0/0 fe80::2
```

The two IPv6 lines are alternatives: a global next hop, or a link-local next hop with its exit interface. A link-local address such as `fe80::2` exists on every link, so the router cannot know which interface to use unless you name it.

| Requirement | Command detail |
| --- | --- |
| Route a /16 summary of site 2 | Mask `255.255.0.0`, not the /24 of one LAN |
| Router must forward IPv6 at all | `ipv6 unicast-routing` (global); without it the router acts as a host |
| Next hop is the neighbor's link-local address | `ipv6 route prefix/len interface fe80::x` |
| Two routes to the same prefix with the same AD | Both are installed; traffic is shared (equal-cost paths) |

The remote router needs a route back. A ping from a site 1 host to `10.20.1.10` fails if R2 has no route to the site 1 LAN, even when R1's route is correct: troubleshoot both directions.

> **Exam trap.** The mask in `ip route` is the mask of the destination, not of the link to the next hop. `ip route 10.20.0.0 255.255.255.252 10.0.12.2` is accepted but covers only `10.20.0.0` to `10.20.0.3`.

<!-- section: default-routes | objectives: 3.2.1 -->
## Default routes

A default route matches every destination: prefix `0.0.0.0/0` in IPv4, `::/0` in IPv6. Because it is the shortest possible prefix, it is used only when no longer prefix matches (longest prefix match always comes first).

```text
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1
R1(config)# ipv6 route ::/0 2001:db8:f::1
```

The routing table flags the candidate default with an asterisk and reports a **gateway of last resort**:

```text
R1# show ip route | begin Gateway
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0/0 [1/0] via 203.0.113.1
      10.0.0.0/8 is variably subnetted, 6 subnets, 3 masks
C        10.0.12.0/30 is directly connected, GigabitEthernet0/0/0
L        10.0.12.1/32 is directly connected, GigabitEthernet0/0/0
C        10.0.13.0/30 is directly connected, GigabitEthernet0/0/1
L        10.0.13.1/32 is directly connected, GigabitEthernet0/0/1
S        10.20.0.0/16 [1/0] via 10.0.12.2
S        10.20.5.10/32 [1/0] via 10.0.13.2
      203.0.113.0/24 is variably subnetted, 2 subnets, 2 masks
C        203.0.113.0/30 is directly connected, GigabitEthernet0/0/2
L        203.0.113.2/32 is directly connected, GigabitEthernet0/0/2
```

Reading the exhibit: a packet to `10.20.1.10` goes to `10.0.12.2` (the /16 matches); to `10.20.5.10`, to `10.0.13.2` (the /32 is longer); to `8.8.8.8`, to `203.0.113.1` (only the default matches). `Gateway of last resort is not set` means no default route is installed: packets to unknown destinations are dropped.

Typical uses: a branch or stub router with a single exit, and the edge router toward the internet. In OSPF, the edge router advertises its static default to the other routers with `default-information originate` (see the OSPF chapter).

> **Exam trap.** A recursive IPv6 static route does not resolve its next hop through `::/0` by default on IOS XE. If the only route toward the next hop of `ipv6 route 2001:db8:30::/48 2001:db8:99::1` is the default route, the static route is not installed.

<!-- section: host-routes | objectives: 3.2.3 -->
## Host routes

A host route matches a single address: mask `255.255.255.255` (/32) in IPv4, /128 in IPv6.

```text
R1(config)# ip route 10.20.5.10 255.255.255.255 10.0.13.2
R1(config)# ipv6 route 2001:db8:20:5::10/128 2001:db8:13::2
```

Uses: send traffic for one server or one loopback through a different path than the rest of its subnet (here via R3 instead of R2), or reach a peer's loopback used as a management or tunnel endpoint.

The router also creates host routes on its own: every interface address appears as a **local** route (`L`, /32 in IPv4, /128 in IPv6). They are not static routes and do not count as a path to another device.

> **Exam tip.** When a static /32 and a static /16 both contain the destination, the /32 wins whatever the administrative distances: AD only compares routes to the **same** prefix and length. A host route with AD 200 still beats a /16 with AD 1.

<!-- section: floating-static | objectives: 3.2.4 -->
## Floating static routes

A floating static route is a backup route whose AD is set **higher** than the route it protects. It "floats" in the configuration and enters the routing table only when the preferred route disappears.

```text
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1
R1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 5
R1(config)# ip route 10.20.0.0 255.255.0.0 10.0.13.2 130
R1(config)# ipv6 route ::/0 2001:db8:ff::1 200
```

- Line 2 backs up a static default (AD 1) through a second provider: any AD from 2 to 254 works.
- Line 3 backs up `10.20.0.0/16` learned by OSPF (AD 110) over the R1-R2 link: the AD must be **greater than 110**.

| Primary route source | Default AD | Floating static AD must be |
| --- | --- | --- |
| Static | 1 | 2 or more |
| EIGRP internal / external | 90 / 170 | above the AD of every route source it must stay behind |
| OSPF | 110 | 111 or more |
| eBGP / iBGP | 20 / 200 | above the AD of every route source it must stay behind |

When several sources offer the prefix, compare the backup with all of them, not only with the installed route: with EIGRP installed (90) and OSPF also learning the prefix (110), a static route with AD 100 replaces the OSPF route as soon as EIGRP fails. Use an AD above 110.

An AD of 255 means "unknown": such a route is never installed. A floating route that is absent from `show ip route` while the primary works is **normal**; check it in `show running-config | include ip route`.

Conditions for the switchover:

- The primary route must actually leave the routing table. A static primary through an Ethernet next hop stays installed as long as the local interface is up, even if the remote router or the provider fails behind a switch, so the backup never activates. Tracking (`ip route ... track number` with an IP SLA probe) or a dynamic protocol removes the primary on a remote failure.
- The backup's own next hop must be reachable once the primary path has failed. And a recursive primary can outlive its link: Cisco's tech note shows a primary next hop that kept resolving through a less specific static route after the link failed, so the primary stayed installed and blocked the floating route. Prefer fully specified routes on Ethernet.

> **Exam trap.** `ip route 10.20.0.0 255.255.0.0 10.0.13.2 100` with OSPF as the primary is not floating: 100 is lower than 110, so the static route is installed and replaces the OSPF route permanently.

<!-- section: troubleshoot-static | objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4 -->
## Troubleshooting static routes

Work through the same checks in order:

```text
R1# show ip route static
R1# show ip route 10.20.1.10
R1# show running-config | include ip route
R1# show ip interface brief
R1# show ipv6 route static
R1# ping 10.20.1.10
R1# traceroute 10.20.1.10
```

| Symptom or output | Likely cause | Fix |
| --- | --- | --- |
| Route in the configuration, not in the table | Exit interface down, or next hop not reachable (typo, wrong subnet) | Fix the interface or the next-hop address |
| Route installed, traffic still fails | Wrong mask, or the remote router has no return route | Check the prefix length; add the route on the far side |
| Traffic follows an unexpected path | A longer prefix (host or network route) matches first | Compare prefix lengths before ADs |
| Floating route never takes over | Primary still installed (Ethernet next hop, recursion) | Track the primary or use a dynamic protocol |
| Floating route replaced the dynamic route | Its AD is lower than the protocol's AD | Raise the AD above 110 (OSPF) |
| `Gateway of last resort is not set` | No default route, or its next hop is unreachable | Add or fix `0.0.0.0/0` |
| IPv6 static route rejected or not installed | Link-local next hop without interface; `::/0` used to resolve the next hop; `ipv6 unicast-routing` missing | Use the fully specified form; enable IPv6 routing |

In the IPv6 table, a static entry shows the prefix and the AD/metric on one line and the next hop on the next one:

```text
S   ::/0 [1/0]
     via 2001:DB8:F::1
S   2001:DB8:20::/48 [1/0]
     via FE80::2, GigabitEthernet0/0/0
```

The brackets read `[AD/metric]`: `[1/0]` is a static route with its default AD; a floating static route that took over shows its own AD, for example `[130/0]`.

> **Exam tip.** When an exhibit shows a ping that fails from a LAN host but succeeds from the router, think return route: the router's ping uses the exit interface address as source, which the far router may know as a connected network, while the LAN subnet is unknown there.

<!-- section: key-points -->
## Key points

- `ip route prefix mask next-hop|interface [distance]`; `ipv6 route prefix/len next-hop|interface [distance]`; default AD 1.
- Next hop only = recursive; interface only = point-to-point links; interface + next hop = Ethernet and every IPv6 link-local next hop.
- A static route is installed only if its interface is up and its next hop resolves.
- Default route: `0.0.0.0 0.0.0.0` or `::/0`, shown as `S*` and gateway of last resort. Host route: /32 or /128.
- Longest prefix match first, then AD between routes to the same prefix.
- Floating static: AD above every route source it must stay behind (above 110 for OSPF); invisible in the table until the primary leaves it; 255 is never installed.
- Always check the return path.
