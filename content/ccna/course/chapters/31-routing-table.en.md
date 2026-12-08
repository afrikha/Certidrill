A router forwards each packet by looking up its destination address in the routing table. Three different numbers take part in that decision, at different moments: the **prefix length** chooses the route for a packet, the **administrative distance** chooses which source's route enters the table, and the **metric** chooses between routes of the same protocol. CCNA items show `show ip route` output and ask for the next hop or exit interface of a given destination, which route a router installs, or why traffic takes the default route. The arithmetic must be exact.

<!-- section: reading-entries | objectives: 3.1.1 -->
## Reading a routing table entry

```text
R1# show ip route
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0/0 [1/0] via 203.0.113.1
      10.0.0.0/8 is variably subnetted, 8 subnets, 6 masks
C        10.0.12.0/30 is directly connected, GigabitEthernet0/0/1
L        10.0.12.1/32 is directly connected, GigabitEthernet0/0/1
C        10.0.13.0/30 is directly connected, GigabitEthernet0/0/2
L        10.0.13.1/32 is directly connected, GigabitEthernet0/0/2
O        10.10.0.0/16 [110/3] via 10.0.12.2, 01:02:11, GigabitEthernet0/0/1
O        10.10.32.0/20 [110/4] via 10.0.13.3, 01:02:11, GigabitEthernet0/0/2
S        10.10.40.0/24 [1/0] via 10.0.12.2
O        10.10.40.128/25 [110/5] via 10.0.13.3, 00:15:40, GigabitEthernet0/0/2
```

The codes legend printed at the top of the real output is omitted here, as are the connected routes of Gi0/0/0 (`203.0.113.0/29`).

Anatomy of `O 10.10.32.0/20 [110/4] via 10.0.13.3, 01:02:11, GigabitEthernet0/0/2`:

| Field | Value | Meaning |
| --- | --- | --- |
| Code | `O` | Source of the route: OSPF (intra-area) |
| Prefix / mask | `10.10.32.0/20` | Destinations 10.10.32.0 to 10.10.47.255 |
| `[AD/metric]` | `[110/4]` | Administrative distance 110, OSPF cost 4 |
| Next hop | `via 10.0.13.3` | Neighbor router to send the packet to |
| Age | `01:02:11` | Time since the route was learned or last changed |
| Exit interface | `GigabitEthernet0/0/2` | Interface used to reach the next hop |

| Code | Source | Note |
| --- | --- | --- |
| `C` | Connected network | Subnet of an up/up interface |
| `L` | Local | The router's own address on that interface, always /32 (/128 in IPv6) |
| `S` | Static | `ip route` command |
| `O` | OSPF intra-area | `O IA` inter-area, `O E1` / `O E2` external |
| `D` / `D EX` | EIGRP internal / external | |
| `B` | BGP | |
| `R` | RIP | |
| `*` | Candidate default | Appended to the code of a default route: `S*`, `O*E2` |

The line `10.0.0.0/8 is variably subnetted, 8 subnets, 6 masks` is a header that groups the subnets of the same classful network; it is not a route.

> **Exam trap.** `L` routes are not paths to other devices: `10.0.12.1/32` is R1 itself. A packet to 10.0.12.1 is delivered to R1, while a packet to 10.0.12.2 matches the connected route `C 10.0.12.0/30` and is sent directly out Gi0/0/1.

<!-- section: longest-prefix-match | objectives: 3.1.1 -->
## Longest prefix match

For each packet, the router considers every route whose prefix contains the destination address and uses the one with the **longest prefix** (most specific mask), whatever its administrative distance or metric.

Working the exhibit above, by converting the deciding octet to its range:

| Destination | Matching routes | Longest match | Next hop |
| --- | --- | --- | --- |
| 10.10.40.200 | /16, /20 (32–47), /24 (40.0–40.255), /25 (40.128–40.255) | `10.10.40.128/25` | 10.0.13.3 via Gi0/0/2 |
| 10.10.40.20 | /16, /20, /24 (not the /25: 20 is below 128) | `10.10.40.0/24` | 10.0.12.2 via Gi0/0/1 |
| 10.10.47.255 | /16, /20 (47 is within 32–47) | `10.10.32.0/20` | 10.0.13.3 via Gi0/0/2 |
| 10.10.50.1 | /16 only (50 is outside 32–47) | `10.10.0.0/16` | 10.0.12.2 via Gi0/0/1 |
| 10.20.0.1 | Default route only | `0.0.0.0/0` | 203.0.113.1 |
| 10.0.12.2 | `10.0.12.0/30` | Connected | Directly, out Gi0/0/1 |

How to compute a range quickly: the block size is 256 minus the mask value in the interesting octet. A /20 has mask 255.255.240.0, block size 16 in the third octet: 10.10.32.0/20 covers third-octet values 32 to 47. A /25 has mask 255.255.255.128, block size 128 in the fourth octet: 10.10.40.128/25 covers .128 to .255.

> **Exam trap.** A route with a worse administrative distance can still win if its prefix is longer. If R1 learned `10.10.40.128/25` from OSPF (AD 110) and had a static `10.10.40.0/24` (AD 1), a packet to 10.10.40.200 still follows the OSPF /25: AD is never compared between different prefixes.

`show ip route` followed by an address performs the lookup for you and shows the details of the matching route:

```text
R1# show ip route 10.10.40.200
Routing entry for 10.10.40.128/25
  Known via "ospf 1", distance 110, metric 5, type intra area
  Last update from 10.0.13.3 on GigabitEthernet0/0/2, 00:15:40 ago
  Routing Descriptor Blocks:
  * 10.0.13.3, from 10.10.10.3, 00:15:40 ago, via GigabitEthernet0/0/2
      Route metric is 5, traffic share count is 1
```

<!-- section: administrative-distance | objectives: 3.1.1 -->
## Administrative distance: which source is installed

When two sources offer the **same prefix** (same network and same mask), the router installs the route from the source with the lowest administrative distance (AD). The other route stays in its protocol's database and takes over if the installed one disappears.

| Route source | Default AD |
| --- | --- |
| Connected | 0 |
| Static | 1 |
| EIGRP summary route | 5 |
| External BGP | 20 |
| Internal EIGRP | 90 |
| OSPF | 110 |
| IS-IS | 115 |
| RIP | 120 |
| External EIGRP | 170 |
| Internal BGP | 200 |
| Unknown (never installed) | 255 |

Examples:

- R1 learns `172.16.5.0/24` from OSPF and from EIGRP: the EIGRP route (90) is installed, shown `D ... [90/...]`.
- R1 has `ip route 172.16.5.0 255.255.255.0 10.0.13.3 120` and learns the same prefix through OSPF: OSPF (110) is installed; the static route is a **floating static route** that appears only if OSPF loses the prefix.
- A static route with only an exit interface (`ip route 172.16.6.0 255.255.255.0 GigabitEthernet0/0/1`) is displayed as "is directly connected" but still has AD 1.

A static route is installed only if its next hop is reachable (the router has a route to it). Otherwise it does not appear in the table at all.

> **Exam trap.** AD compares only routes for exactly the same prefix and mask. `172.16.0.0/16` from a static route and `172.16.5.0/24` from OSPF are both installed, and the /24 is used for 172.16.5.x.

<!-- section: metrics-ecmp | objectives: 3.1.1 -->
## Metric and equal-cost paths

The **metric** is the second number in brackets. Each routing protocol uses its own metric (OSPF: cost, the sum of the interface costs to the destination; EIGRP: a composite of bandwidth and delay; RIP: hop count), so metrics are compared only between routes from the **same** protocol for the same prefix. The lowest metric wins.

When a protocol finds several paths with the same lowest metric, it installs them all (equal-cost multipath, ECMP) and the router shares the traffic:

```text
O        10.30.0.0/24 [110/3] via 10.0.13.3, 00:05:12, GigabitEthernet0/0/2
                      [110/3] via 10.0.12.2, 00:05:12, GigabitEthernet0/0/1
```

Connected and static routes have metric 0, which is why they show `[0/0]` (not displayed for connected routes) and `[1/0]`.

| Comparison | Decided by |
| --- | --- |
| 10.10.40.0/24 static vs 10.10.0.0/16 OSPF, destination 10.10.40.5 | Prefix length: /24 wins |
| 10.10.40.0/24 static vs 10.10.40.0/24 OSPF | AD: static (1) is installed |
| Two OSPF paths to 10.30.0.0/24, cost 3 and cost 5 | Metric: cost 3 is installed |
| Two OSPF paths to 10.30.0.0/24, both cost 3 | Both installed (ECMP) |

> **Exam tip.** Apply the three tests in this order for an exhibit: longest prefix match for the packet, then (for the same prefix) AD, then metric. A higher metric or a higher AD never beats a longer prefix.

<!-- section: default-route | objectives: 3.1.1 -->
## The default route and the gateway of last resort

The default route `0.0.0.0/0` (`::/0` in IPv6) matches every destination with a prefix length of zero, so it is used only when no more specific route matches. The router flags it with `*` and shows it in the `Gateway of last resort` line.

| Default route in the table | Origin |
| --- | --- |
| `S* 0.0.0.0/0 [1/0] via 203.0.113.1` | `ip route 0.0.0.0 0.0.0.0 203.0.113.1` |
| `O*E2 0.0.0.0/0 [110/1] via 10.0.12.2` | Learned through OSPF from a router that advertises a default route (`default-information originate`) |
| `Gateway of last resort is not set` | No default route: packets that match no route are dropped and the sender receives ICMP unreachable |

```text
R2# show ip route | include Gateway|0.0.0.0/0
Gateway of last resort is 10.0.12.1 to network 0.0.0.0
O*E2  0.0.0.0/0 [110/1] via 10.0.12.1, 00:41:07, GigabitEthernet0/0/0
```

The same logic applies to IPv6 (`show ipv6 route`): codes `C`, `L` (/128), `S`, `O` (OSPFv3), `[AD/metric]` and longest prefix match on the 128-bit address; the next hop is often a link-local address followed by the exit interface.

> **Exam trap.** A packet to a destination inside a summarized range follows the more specific route if one exists, and the default route only when nothing else matches. "The router has a default route, so the packet goes to the ISP" is wrong whenever a longer prefix covers the destination: the router follows that route even if the destination host does not exist.

<!-- section: key-points -->
## Key points

- Entry format: code, prefix/length, `[AD/metric]`, `via` next hop, age, exit interface. `L` = the router's own address (/32).
- Forwarding: **longest prefix match** first, always.
- Same prefix from different sources: lowest **AD** is installed (connected 0, static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120, iBGP 200).
- Same prefix, same protocol: lowest **metric**; equal metrics → ECMP, several `via` lines.
- Default route `0.0.0.0/0` is used last; `Gateway of last resort is not set` = unmatched packets are dropped.
- Range check: block size = 256 − mask octet; /20 → steps of 16 in the third octet, /25 → steps of 128 in the fourth.
