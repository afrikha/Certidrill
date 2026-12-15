A router often learns the same prefix from several sources: a connected interface, a static route, EIGRP, OSPF, BGP. Administrative distance (AD) decides which source the routing table trusts, and redistribution copies routes from one source into another. ENARSI asks you to **troubleshoot** both from `show ip route` output: a longer path, a missing floating static route, redistributed routes absent on the far side, a loop between two boundary routers. This chapter covers objectives 1.1 (administrative distance, all routing protocols) and 1.4 (redistribution between any routing protocols or routing sources); route maps themselves are detailed in chapter 12.

<!-- section: ad-selection | objectives: 1.1.1 -->
## How a router chooses between routing sources

Route selection happens in three steps, and the exam expects you to keep them apart:

1. **Inside each protocol**, the protocol's own metric picks its best path (EIGRP composite metric, OSPF cost, BGP best-path algorithm).
2. **Between sources**, when two sources offer the **same prefix with the same length**, the router installs the one with the **lowest AD**. The metric of one protocol is never compared with the metric of another.
3. **When forwarding**, the longest match wins. AD and metric play no role at that stage: a `/24` learned by OSPF beats a `/16` static route for a destination inside the `/24`.

AD is local to the router: it is never advertised, and changing it on one router changes nothing on its neighbors.

| Route source | Default AD |
| --- | --- |
| Connected interface | 0 |
| Static route | 1 |
| EIGRP summary route (local, to Null0) | 5 |
| External BGP (eBGP) | 20 |
| Internal EIGRP | 90 |
| OSPF (intra-area, inter-area and external alike) | 110 |
| IS-IS | 115 |
| RIP | 120 |
| External EIGRP (redistributed into EIGRP) | 170 |
| Internal BGP (iBGP) | 200 |
| Local BGP (aggregates created by `aggregate-address`, backdoor routes) | 200 |
| Unknown | 255: never installed |

The two values in brackets of a routing table line are **[AD/metric]**. In this line, the route is an EIGRP external route (`D EX`) with AD 170 and metric 258816:

```text
D EX     10.20.1.0/24 [170/258816] via 10.10.1.4, 00:15:52, GigabitEthernet0/0
```

`show ip route <prefix>` gives the same facts in words: `Known via "ospf 1", distance 110, metric 20`, then the route type and tag.

> **Exam trap.** EIGRP has two distances. A prefix redistributed into EIGRP elsewhere arrives as external (170) and loses against OSPF (110), while an internal EIGRP route (90) wins against OSPF. Read the route code (`D` or `D EX`) before you decide which source wins.

<!-- section: ad-tuning | objectives: 1.1.1 -->
## Changing administrative distance

| Tool | Command (IOS XE) | Effect |
| --- | --- | --- |
| Floating static route | `ip route 0.0.0.0 0.0.0.0 203.0.113.1 250` | The trailing number is the route's AD. The route stays out of the table while a source with a lower AD offers the same prefix, and is installed when that route disappears, provided its next hop is reachable |
| EIGRP | `distance eigrp 90 170` | Internal and external AD of this EIGRP process (each 1 to 255) |
| OSPF | `distance ospf external 171` (also `intra-area`, `inter-area`) | AD per OSPF route type; all three default to 110 |
| BGP | `distance bgp 20 200 200` | External, internal and local AD |
| Per source | `distance 200 192.168.7.0 0.0.0.255` under the process, optionally followed by an ACL | AD for routes learned from the matching sources (only for the prefixes the ACL permits, if one is given) |
| BGP backdoor | `network 192.0.2.0 mask 255.255.255.0 backdoor` under `router bgp` | The eBGP route to that prefix gets the local distance (200), so the IGP route wins; best-path selection is unchanged |

A floating static route must have an AD **higher** than the dynamic route it backs up: to back up OSPF (110), a value such as 250 works, while 100 would make the static route the primary path. A route with AD 255 is never installed; `distance 255` under a process therefore ignores every route from the sources it matches.

Inconsistent AD changes between routers can cause asymmetric routing, loops or black holes.

> **Exam tip.** When a stem says "the backup link is used even though the primary link is up", compare the static route's AD with the dynamic protocol's AD. When it says "the backup route never appears after the primary link fails", check the static route's next hop: a floating static route whose next hop is unreachable is not installed.

<!-- section: redistribution-rules | objectives: 1.4.1 -->
## Redistribution rules and seed metrics

`redistribute` under a routing process copies routes **from the routing table** into that process. Rules that decide most troubleshooting items:

- **Only routes installed by the source are taken.** `redistribute ospf 1` takes the routes that the routing table holds as OSPF process 1 routes. A prefix that OSPF also knows but that is installed from EIGRP (lower AD) is not redistributed from OSPF.
- **Connected networks of the source's interfaces come along in IPv4.** Redistributing an IPv4 protocol also redistributes the subnets of the interfaces on which that protocol runs. In IPv6 this is not the default: add the `include-connected` keyword (for example `redistribute rip EXT metric-type 1 include-connected` under an OSPFv3 process).
- **Redistribution is not transitive.** R1 redistributing RIP into OSPF and OSPF into EIGRP does not put RIP routes into EIGRP: they are OSPF routes in the OSPF domain, but in R1's own table they are still RIP routes. Redistribute each source explicitly.
- **Each destination needs a seed metric**, because metrics do not translate between protocols.

| Into | Default seed metric | What to know |
| --- | --- | --- |
| OSPF | 20 (1 for routes from BGP) | External type 2 (E2) unless `metric-type 1`; type 5 LSAs (type 7 in an NSSA); connected routes become external. `subnets`: Cisco's IOS XE command reference says the subnets functionality is enabled whether or not the keyword is configured, while the classic redistribution tech note says that without it OSPF redistributes only major networks that are not subnetted. Type `subnets` and the question never depends on the release |
| EIGRP | None for other protocols: set `default-metric` or `metric` (bandwidth, delay, reliability, load, MTU) | Exceptions: connected routes take the interface metric, static routes with an exit interface the exit interface metric, another EIGRP process its own metric. Redistributed routes are external (AD 170) |
| BGP | `default-metric` if set | `redistribute ospf 1` takes OSPF internal routes only by default; add `match internal external 1 external 2` for externals |
| RIP | Set one explicitly (Cisco suggests a low value such as 1) | 16 is unreachable, so a high seed metric limits how far the routes travel |

The metric on the `redistribute` command overrides `default-metric`. Two more defaults catch candidates:

- `ip route 0.0.0.0 0.0.0.0 ...` is **not** propagated into OSPF by `redistribute static`; OSPF advertises a default route only with `default-information originate` (the router needs a default route of its own unless `always` is added).
- `redistribute ... route-map NAME` redistributes only what the route map permits; `route-map` with no map name redistributes nothing. Without `route-map`, everything from the source is taken.

> **Exam trap.** Routes redistributed into EIGRP from OSPF, BGP or a static route with a next-hop address, without a metric, never reach the neighbors. `show ip route` on the boundary router looks normal: the missing piece is `default-metric` or `metric` on the `redistribute` line.

<!-- section: redistribution-config | objectives: 1.4.1 -->
## Configuring redistribution on IOS XE

R1 is the boundary between EIGRP named mode `CAMPUS` (AS 100) and OSPF process 1. In named mode, `redistribute` goes under `topology base`:

```text
R1(config)# router eigrp CAMPUS
R1(config-router)# address-family ipv4 unicast autonomous-system 100
R1(config-router-af)# topology base
R1(config-router-af-topology)# redistribute ospf 1 metric 100000 10 255 1 1500
R1(config-router-af-topology)# exit
R1(config-router-af)# exit
R1(config-router)# exit
R1(config)# router ospf 1
R1(config-router)# redistribute eigrp 100 subnets
R1(config-router)# redistribute static subnets
```

The five EIGRP values are bandwidth in kbps (100000), delay in tens of microseconds (10), reliability out of 255, load out of 255 and MTU. In classic mode the same `redistribute` line goes directly under `router eigrp 100`. The OSPF side needs no metric: the routes arrive as E2 with cost 20.

Verification:

| Command | What it proves |
| --- | --- |
| `show ip protocols` | Which sources each process redistributes, with distances |
| `show ip route <prefix>` | `Known via`, distance, metric, route type (`type external`, `type extern 2`) and tag |
| `show ip eigrp topology <prefix>` | The external data of an EIGRP route: originating router and protocol |
| `show ip ospf database external` | Type 5 LSAs, their metric type and tag |

<!-- section: mutual-redistribution | objectives: 1.1.1, 1.4.1 -->
## Two-point redistribution: loops and suboptimal paths

Two boundary routers give redundancy, but a route can come back into the domain it came from: suboptimal routing, routing loops and slow convergence follow.

Topology: R1 and R2 both run EIGRP 100 and OSPF 1 and redistribute in both directions. R3, inside the EIGRP domain, redistributes a static route to 192.168.50.0/24, so the prefix is an EIGRP external route everywhere in EIGRP. R1 redistributes EIGRP into OSPF and sets tag 100 on these routes, but no route map denies anything yet. R2 should reach it through R3, but users report that R2 sends that traffic to R1 through the OSPF domain.

```text
R2# show ip route 192.168.50.0
Routing entry for 192.168.50.0/24
  Known via "ospf 1", distance 110, metric 20
  Tag 100, type extern 2, forward metric 1
  Last update from 10.0.12.1 on GigabitEthernet0/0/1, 00:00:41 ago
  Routing Descriptor Blocks:
  * 10.0.12.1, from 10.255.0.1, 00:00:41 ago, via GigabitEthernet0/0/1
      Route metric is 20, traffic share count is 1
      Route tag 100
```

Diagnosis: R2 learns the prefix twice, as EIGRP external (AD 170) from R3 and as OSPF E2 (AD 110) from R1. AD 110 wins, so R2 installs the OSPF route. Worse, R2 now holds the prefix as an OSPF route and redistributes it back into EIGRP: if R3's static route disappears, the domains can keep advertising the prefix to each other.

Three fixes, often combined:

| Fix | How | Trade-off |
| --- | --- | --- |
| Tags and route maps | Tag routes when they enter a domain, and deny that tag when redistributing back (below) | Stops feedback; does not change which route R2 installs |
| AD | `distance ospf external 171` on R1 and R2, so OSPF externals lose against EIGRP externals | Affects every OSPF external route on these routers |
| Filtering | `distribute-list route-map NAME in` under OSPF on R2 to keep routes tagged 100 out of the routing table | OSPF still floods the LSA; only installation is filtered |

Tag-based configuration, the same on R1 and R2:

```text
R1(config)# route-map EIGRP-TO-OSPF deny 10
R1(config-route-map)# match tag 200
R1(config-route-map)# exit
R1(config)# route-map EIGRP-TO-OSPF permit 20
R1(config-route-map)# set tag 100
R1(config-route-map)# exit
R1(config)# route-map OSPF-TO-EIGRP deny 10
R1(config-route-map)# match tag 100
R1(config-route-map)# exit
R1(config)# route-map OSPF-TO-EIGRP permit 20
R1(config-route-map)# set tag 200
R1(config-route-map)# exit
R1(config)# router ospf 1
R1(config-router)# redistribute eigrp 100 subnets route-map EIGRP-TO-OSPF
R1(config-router)# exit
R1(config)# router eigrp 100
R1(config-router)# redistribute ospf 1 metric 100000 10 255 1 1500 route-map OSPF-TO-EIGRP
```

Routes that left EIGRP carry tag 100 in OSPF and are never redistributed back into EIGRP; routes that left OSPF carry tag 200 in EIGRP and never return to OSPF. Tags travel in EIGRP external routes and in OSPF external LSAs.

> **Exam trap.** Tags prevent feedback, not suboptimal selection: with tags alone, R2 still prefers the OSPF E2 route (110) to the EIGRP external route (170). The stem's symptom tells you which fix it wants: "loop" or "route keeps coming back" points to tags or filters, "uses the longer path" points to AD or an inbound filter.

<!-- section: redistribution-troubleshooting | objectives: 1.1.1, 1.4.1 -->
## Troubleshooting administrative distance and redistribution

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Floating static route installed while the primary route is up | Its AD is lower than the dynamic protocol's | Use an AD above the protocol's (above 110 for OSPF, 170 for EIGRP externals) |
| Floating static route missing after the primary fails | Next hop unreachable, or another source still offers the prefix | Check the next hop and every source with `show ip route <prefix>` |
| EIGRP neighbors lack the redistributed routes | No seed metric | `default-metric` or `metric` on `redistribute` |
| OSPF neighbors lack the default route | `redistribute static` does not carry 0.0.0.0/0 | `default-information originate` |
| IPv6 interface prefixes missing after redistribution | IPv6 does not include connected prefixes | `include-connected` |
| BGP lacks OSPF external prefixes | `redistribute ospf` matches internal routes by default | `match internal external 1 external 2` |
| Boundary router forwards through the other domain | Lower AD of the returned route | AD change, or inbound filter on tags |
| Prefixes flap between protocols after a failure | Route feedback at two boundaries | Tags with deny clauses, or prefix filters |
| Only some prefixes redistributed | The route map has no permit clause for them (implicit deny) | Add a permit clause (chapter 12) |

<!-- section: key-points -->
## Key points

- Protocol metric picks the path inside a protocol; AD picks between sources for the same prefix and length; longest match wins when forwarding. AD is local, 255 means never installed.
- Defaults: connected 0, static 1, EIGRP summary 5, eBGP 20, EIGRP 90, OSPF 110, IS-IS 115, RIP 120, EIGRP external 170, iBGP and local BGP 200.
- Floating static: AD above the primary source; installed only if its next hop is reachable. Tune with `distance eigrp`, `distance ospf`, `distance bgp`, per-source `distance`, BGP `backdoor`.
- Seed metrics: OSPF 20 (1 from BGP), E2; EIGRP needs one except for connected, static with exit interface and other EIGRP processes. IPv6 needs `include-connected`; redistribution is not transitive; default route into OSPF needs `default-information originate`.
- Two-point redistribution: tags with deny clauses stop feedback, AD or inbound filters stop suboptimal paths.
