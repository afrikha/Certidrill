IS-IS is a link-state protocol with two levels, a flexible backbone and very few area types. Enterprises meet it mostly in fabric underlays and large routed cores. This chapter covers topic 1.2: when IS-IS fits, one level or two, what Level 1 routers know, how to scale metrics, how to take a router out of the path cleanly, and how to secure the domain.

<!-- section: when-is-is-fits | objectives: 1.2.1 -->
## When IS-IS fits

| Requirement | Does IS-IS meet it? |
| --- | --- |
| Open standard, several vendors | Yes |
| One protocol instance for IPv4 and IPv6 | Yes, in one or two topologies (see below) |
| Large flat domain with little area design | Yes. It is the default SD-Access underlay protocol of LAN Automation, with no area design for a single fabric site |
| Extend the backbone gradually | Yes: the backbone is the connected set of Level 2 routers, not a fixed area 0 |
| Links that carry only IP packets | No: IS-IS runs directly over the data link layer, not over IP |
| Summarize at any router | No: internal routes are summarized at a level boundary only (EIGRP can do it on any interface) |

Running below IP has a security side effect: a remote host can't send an IS-IS packet through routers. It doesn't replace authentication on links that users or third parties can reach.

<!-- section: levels-areas | objectives: 1.2.1 -->
## Levels and areas

| Role | Knows | Forms adjacencies with |
| --- | --- | --- |
| Level 1 (L1) | Its own area only | L1 and L1/L2 routers of the **same area** |
| Level 2 (L2) | The backbone and the prefixes of all areas | L2 and L1/L2 routers of **any area** |
| Level 1-2 (L1/L2), the default | Both, in two separate databases | Both |

Three differences from OSPF decide questions:

- The whole **router** belongs to an area, so area boundaries fall on links. In OSPF they fall inside the ABR.
- There is no area 0. The **Level 2 routers must form one contiguous set**, whatever areas they are in. RFC 1195 provides no way to repair a split Level 2 backbone through Level 1 links.
- An L1 area behaves like an OSPF totally stubby area by default.

| Design | Choose it when | Limits and failure mode |
| --- | --- | --- |
| **One area, all routers L2-only** | Small and medium networks, fabric underlays, need for host routes and optimal paths everywhere | Every topology change is flooded to every router. No internal summarization |
| **L2 core with L1 areas** | Many routers per region, small remote routers, need to contain failures | Suboptimal exits, border routers to size and protect |

Leaving every router at the L1/L2 default is not a design: each one keeps two databases for nothing. Starting L2-only is the flexible choice: areas can be added behind the backbone when the network grows. A router can hold up to three NETs, so two areas can be merged or one split without a cutover.

**Border routers.** Use two L1/L2 routers per area, on separate physical paths. Connect them with a link that carries **both** levels (circuit type `level-1-2`, the default). At Level 1, the link lets one border router reach the area through the other. At Level 2, it keeps the backbone contiguous.

<!-- section: route-leaking | objectives: 1.2.1 -->
## What Level 1 routers know: attached bit, leaking and summaries

L1/L2 routers advertise area prefixes up into Level 2 automatically. Nothing comes down. Instead, an L1/L2 router that sees other areas sets the **attached bit** in its Level 1 LSP, and L1 routers install a default route toward the **closest** attached router.

| Problem | Design answer | Price |
| --- | --- | --- |
| Traffic leaves by the nearest border router, although the other is closer to the destination | **Leak** selected L2 prefixes into L1 | More routes in the area; a policy to maintain |
| Tunnel or label endpoints in an L1 area need an exact host route (SD-Access RLOCs, classic LDP) | Leak the /32 loopbacks, or use a flat L2 design | Loopbacks can't be hidden by a summary |
| Every area flap is visible in the backbone | **Summarize** on each L1/L2 router toward Level 2 | Metric detail is lost: the summary takes the smallest component metric, so a border router close to one component attracts the traffic for all of them. Two smaller summaries on both routers correct it |
| A border router loses the backbone but still sees another area, so it stays attached | Condition the bit on a real backbone route (`set-attached-bit` with a route map) | More configuration to test |

```text
router isis
 net 49.0012.0100.0000.0001.00
 metric-style wide
 summary-address 10.12.0.0 255.255.0.0 level-2
 redistribute isis ip level-2 into level-1 route-map DC-ONLY
```

This border router of area 49.0012 advertises one summary upward and leaks only the prefixes permitted by the route map downward. Both border routers need the same policy: a prefix leaked by only one is more specific than the default route, so that router attracts the traffic of the whole area.

- **Leaking is safe by design.** Leaked routes carry the up/down bit, and an L1/L2 router never advertises them back into Level 2 (RFC 5302). That is why leaking needs no route tags, unlike mutual redistribution.
- **A summary can hide a split.** If one border router loses its path to part of the area, it still advertises the summary and drops that traffic. The L1 link between the border routers prevents this. `partition avoidance` helps only when a border router has lost **all** its L1 adjacencies to the area.
- **L1 paths win over L2 paths.** An L1/L2 router prefers an intra-area route, even when the Level 2 path is faster. A leaked route ranks below both (RFC 5302). An area whose two halves are joined by a slow internal link therefore ignores the fast core.

> **Exam trap.** Leaking **all** L2 routes into L1 fixes the exit problem and removes the reason for having areas. If the stem also says "small routers" or "minimize the routing table", leak only the prefixes that need an optimal path.

<!-- section: metrics-topologies | objectives: 1.2.1 -->
## Metrics and IPv6 topologies

The default interface metric is 10 on every link, whatever its speed. Without a **metric plan**, the path with the fewest hops wins, even over slow links.

| | Narrow metrics | Wide metrics |
| --- | --- | --- |
| Link metric | 6 bits, up to 63 | 24 bits |
| Prefix metric | 6 bits, so many leaked routes end up at the maximum of 63 | 32 bits |
| Needed for | Old equipment | Route leaking on IOS XE, traffic engineering, multitopology IPv6 |

IOS XE generates the old style unless you configure `metric-style wide`. A router that accepts only one style ignores links advertised only in the other. Changing routers one by one directly from narrow to wide therefore splits the network. RFC 3787 gives the safe order:

1. Make every router advertise **both** styles (transition mode), with the same values.
2. When all advertise wide metrics, use them in the SPF calculation.
3. Stop advertising narrow metrics.
4. Only then rescale link metrics to use the larger range.

**IPv6** offers two choices:

| | Single topology | Multitopology |
| --- | --- | --- |
| SPF | One for both protocols | One per topology |
| Requirement | IPv4 **and** IPv6 on every interface and every router of the area or domain | Wide metrics; all routers in the same mode |
| Choose it when | Dual stack is already complete | IPv6 is deployed gradually, or must follow other links |
| Failure mode | IPv6 traffic is sent over an IPv4-only link or an adjacency is refused | More state and processing |

During migration, `multi-topology transition` sends both kinds of information, but single-topology restrictions still apply. Put every router in transition mode, then remove the keyword on every router, and only then use links that carry IPv4 only.

<!-- section: overload-bit | objectives: 1.2.1 -->
## The overload bit: leaving the path without going down

A router that sets the overload bit asks the others not to use it for **transit**. Its own connected prefixes stay reachable, so you can still manage it.

| Use | Setting | Result |
| --- | --- | --- |
| Planned maintenance | Set it manually and wait for traffic to move. It acts at once; with `on-startup`, it acts only after a restart | No interruption if an alternate path exists |
| Restart of a router that also runs BGP | `set-overload-bit on-startup wait-for-bgp` | No black hole while BGP is still learning routes. If BGP never reports convergence, the bit is cleared after 10 minutes |
| Restart without BGP | `on-startup` with 5 to 86,400 seconds | Time to rebuild forwarding tables |

The black hole appears because IS-IS converges before BGP: neighbors already send traffic to the restarted router, which has no BGP route yet and drops it.

> **Exam trap.** Other routers treat **every** prefix in an overloaded router's LSP as directly connected. An L1/L2 or redistributing router therefore keeps attracting traffic for the routes it leaks or redistributes, unless you add `suppress interlevel external`. The bit also isolates anything whose only path crosses that router.

<!-- section: security-scaling | objectives: 1.2.1 -->
## Authentication, stability and scale

| Scope | Protects | Without it |
| --- | --- | --- |
| Interface (hellos) | Who becomes a neighbor | An unknown router on the segment joins the domain |
| Area (Level 1 LSPs) | The L1 database | False routes injected into the area |
| Domain (Level 2 LSPs) | The L2 database | False routes injected everywhere |

Clear-text passwords are visible in packets. Choose HMAC-MD5, or HMAC-SHA where all routers support it. Authentication doesn't encrypt: routes remain readable. Roll it out in two passes: every router first sends authenticated packets without checking them (`send-only`), then all start checking. For a key change, load the old and the new key in one key chain and accept both during the overlap.

For stability and scale:

- Configure Ethernet links between two routers as **point-to-point**. This removes the designated router election and the pseudonode, so there is less to flood and compute (RFC 5309).
- Detect failures with BFD rather than very short hellos.
- Keep the default SPF and LSP throttling (maximum wait 5 seconds): one failure is processed quickly, and a flapping link is slowed down.

<!-- section: worked-example | objectives: 1.2.1 -->
## Worked example: a rail operator

**Requirements.** A rail operator has a 14-router core and six regions of 60 small station routers, each region with two border routers. (a) A link failure in one region must not trigger topology calculations in another. (b) Traffic to the data center, 10.200.0.0/16, must leave each region by the border router closest to the data center. (c) Station routers must hold as few routes as possible. (d) Equipment comes from two vendors.

| Option | a | b | c | d | Verdict |
| --- | --- | --- | --- | --- | --- |
| One flat L2 domain | No | Yes | No | Yes | Every router computes the whole network |
| L1 regions, default route only | Yes | No | Yes | Yes | Stations use the nearest border router |
| L1 regions, all L2 routes leaked | Yes | Yes | No | Yes | Tables grow back |
| EIGRP with summaries and stub stations | Yes | Yes | Yes | No | Fails the two-vendor constraint: RFC 7868 is an informational description of Cisco's protocol |
| **L1 regions, region summaries into L2, only 10.200.0.0/16 leaked, wide metrics** | Yes | Yes | Yes | Yes | Chosen |

**Costs accepted.** The same leaking policy must be maintained on 12 border routers, each of which holds two databases. **Failure test.** When a border router restarts, startup overload with `suppress interlevel` stops it from attracting data center traffic too early. If it loses its links to the stations, the link between the pair carries the region's traffic.

<!-- section: key-points -->
## Key points

- Areas are per router; adjacencies are L1 (same area) or L2 (any area). Level 2 must be contiguous; there is no area 0.
- L2-only in one area suits small networks and underlays. Add L1 areas to contain failures or to protect small routers.
- L1 routers follow the attached bit to the nearest L1/L2 router. Leak selected prefixes to correct the exit; the up/down bit prevents loops.
- Summarize from L1 into L2 on both border routers, and connect them at Level 1 to avoid black holes.
- Default metric 10 on all links: plan metrics, use wide metrics, and migrate through transition mode.
- Single topology needs IPv4 and IPv6 on the same links; multitopology doesn't, but needs wide metrics.
- Overload bit: no transit, connected prefixes still reachable. `wait-for-bgp` avoids the restart black hole; `suppress` stops leaked and external prefixes.
- Authenticate hellos, L1 LSPs and L2 LSPs with HMAC, and use `send-only` during rollout.
