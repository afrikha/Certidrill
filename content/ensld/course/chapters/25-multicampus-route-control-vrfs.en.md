Chapter 24 built the topology between campuses; this chapter decides **what each campus is told about the others**. Four tools control it: summarization hides detail, filtering hides prefixes, redistribution joins two routing domains and VRFs keep whole routing tables apart. Each one improves stability or security and each one creates its own failure mode. The exam gives you requirements ("a link failure in one building must not be seen elsewhere", "cameras never reach office PCs") and asks which control meets them all, or what is wrong with a proposed design.

<!-- section: summarization-boundaries | objectives: 2.3.3 -->
## Where to summarize, and what it buys

Summarize where a building block meets the rest of the network: distribution block toward the core, and campus toward the other campuses.

| Requirement | What the summary does |
| --- | --- |
| A failed access link must not trigger recalculation in other buildings or campuses | The summary stays while at least one component subnet exists, so the change stays inside the block |
| EIGRP must converge quickly after an access link failure | The core knows only the summary, so it answers a query for the lost subnet at once instead of passing the query on |
| Smaller routing tables on core and WAN devices | One route per block instead of one per subnet |

| Protocol | Where it can summarize | Design consequence |
| --- | --- | --- |
| EIGRP | Any router, on any interface | Freedom to add levels (block, campus, region) without redesign |
| OSPF | ABR (between areas) or ASBR (external routes) only | Area borders must sit where you want the summaries: one area per distribution block or per campus. A range condenses only the intra-area routes of an area, so there is **one** level of summary between areas: block summaries, then a campus summary, needs another boundary such as BGP |
| IS-IS | Level borders, or where routes are redistributed | Same logic with levels |
| BGP | Any BGP router that has a component in its table | Natural choice between campuses that are separate administrative domains |

**Prerequisites and costs.** The addressing plan must give each block a contiguous range (chapter 11). The price of a summary is lost detail: remote routers no longer see which entry point is closest to a given subnet, so a campus with two entry points can receive traffic at the wrong one. When the best entry matters for one subnet, advertise that specific route next to the summary.

For OSPF, Cisco's routed access guide recommends a **static cost on the summary**, so that both ABRs of a block keep advertising equal-cost paths whatever happens to individual components:

```text
router ospf 100
 area 120 range 10.120.0.0 255.255.0.0 cost 10
```

<!-- section: summary-black-holes | objectives: 2.3.3 -->
## The summarization black hole

A summary promises reachability for every subnet in it. When the summarizing router loses one of them, the promise is false.

```text
          CORE  (knows only 10.1.0.0/16, equal cost via D1 and D2)
         /    \
       D1 ---- D2        both advertise 10.1.0.0/16
        x\    /
          A1  10.1.1.0/24          link D1-A1 has failed
```

1. D1 still has other subnets of 10.1.0.0/16, so it keeps advertising the summary.
2. The core keeps sending D1 its share of the traffic for 10.1.1.0/24.
3. **Without a D1–D2 link**, D1 has no path to 10.1.1.0/24 and drops the packets on its Null0 discard route.
4. **With a Layer 3 D1–D2 link**, D1 learns 10.1.1.0/24 from D2 and forwards across.

Design rules that follow:

- Whenever a pair of routers advertises the same summary, **connect the pair with a Layer 3 link**. Cisco's campus guide states that without it routing black holes occur.
- The link must carry the **specific** routes. With EIGRP, do not summarize on it; with OSPF, place it in the block's area, not only in area 0.
- The same rule applies one level up: two campus border routers that advertise the campus summary need a path between them inside the campus.
- Keep the discard route. It drops traffic for unused parts of the summary, which would otherwise follow a default route back and loop.

> **Exam trap.** "Dual uplinks to the core" does not remove this black hole: the core uplinks are healthy, and that is why traffic keeps arriving. The missing element is the link **between** the two summarizing routers.

<!-- section: route-filtering | objectives: 2.3.4 -->
## Filtering: which prefixes cross which boundary

Filter to keep a prefix private, stop a site from becoming a transit path, prevent feedback between redistribution points, or protect a domain from a neighbor's mistakes.

| Protocol | Where a filter really hides the route | Limit |
| --- | --- | --- |
| EIGRP | On any router, in or out, per interface | Every router on the boundary needs the same filter |
| OSPF, between areas | On the ABR: type 3 LSA filtering (`area ... filter-list`), or an `area range` with `not-advertise` | Impossible inside an area, where every router must hold the same database |
| OSPF, redistributed routes | On the ASBR, in the redistribution route map | Once flooded, the external route reaches every regular area |
| BGP | Per neighbor, in and out: prefix, AS path or community | The best tool where policy matters more than speed of convergence |

An inbound OSPF distribute list is different: it only decides what **this** router installs in its routing table. It has no effect on LSA flooding, so the neighbors still learn the prefix.

Choosing the form of the filter:

- **Allow list** ("permit the summary of campus B, deny the rest") between campuses or companies: an unexpected route is refused by default. Its cost is a change for each new prefix.
- **Deny list**: only a few prefixes must stay out.
- **Tags or communities**: the reason is the origin of the route, so the filter does not change when subnets are added.

> **Exam trap.** A route filter is not a security control. A host in campus A can still be reached if a default route or a summary covers it. "Must not be reachable" calls for a VRF, an ACL or a firewall; "must not be learned" calls for a route filter.

<!-- section: redistribution-design | objectives: 2.3.7 -->
## Redistribution between campuses

Redistribution is needed after a merger, during a protocol migration, or between BGP and an IGP at the edge. Metrics do not translate, so you choose a seed metric: OSPF gives redistributed routes 20 by default (1 for routes from BGP), while EIGRP needs a metric for routes that come from OSPF.

| Option | Meets | Fails |
| --- | --- | --- |
| Single point, mutual redistribution | Simplicity: no feedback possible | The router is a single point of failure |
| One direction only; default route the other way | An edge campus with no other exit; nothing can feed back | Two exits, or a need for specific routes on both sides |
| Two points, mutual redistribution, **tags** | Redundancy between two IGPs | Without tags or filters: loops, flapping, suboptimal paths |
| eBGP between the campuses, each IGP redistributed into BGP at its border | Clear policy boundary, AS path loop prevention, separate administrations. The AS path is lost when a route enters an IGP: each border advertises only the prefixes of its own campus | More protocols to run; default convergence is slower than an IGP |

**Why two points are dangerous.** Router R1 redistributes an EIGRP route into OSPF. R2, the second boundary router, hears it from OSPF and redistributes it back into EIGRP. The route now lives without its origin. The standard cure is to mark each direction and refuse the mark on the way back, on **both** routers:

```text
route-map OSPF-TO-EIGRP deny 10
 match tag 88
route-map OSPF-TO-EIGRP permit 20
 set tag 77
route-map EIGRP-TO-OSPF deny 10
 match tag 77
route-map EIGRP-TO-OSPF permit 20
 set tag 88
```

**Administrative distance decides who is fooled.** Internal EIGRP is 90, OSPF 110, external EIGRP **170**. For an internal EIGRP route, R2 prefers its own EIGRP copy (90) and forwards correctly. For a route that is already *external* in EIGRP, R2 prefers the OSPF copy (110) and sends traffic through the wrong domain. Tags stop the feedback, but not that choice: add an inbound filter on R2 that refuses to install OSPF routes carrying EIGRP's tag. The cost is that R2 no longer has the path through R1 as a backup. To restore it, run EIGRP on the R1–R2 link too, so that R2 learns the same prefixes from R1 inside their own domain.

To make one boundary router primary, give its redistributed routes a better metric than the other's. Redistribute **summaries** where possible: fewer routes to tag, and a flap on one side stays there.

<!-- section: vrf-path-isolation | objectives: 2.3.5 -->
## VRFs: isolating groups across campuses

A VRF is a separate routing and forwarding table on the same device. Each Layer 3 interface belongs to one VRF, addresses may overlap between VRFs, and traffic between two VRFs needs a deliberate connection. The design question is how to carry the VRFs **between** devices.

| Technique | How the VRF travels | Choose it when | Limits |
| --- | --- | --- | --- |
| VRF-lite, hop by hop | One 802.1Q subinterface or SVI, and one routing instance, per VRF on every routed link | A few VRFs, a few hops, a team that knows only IGPs | Every device on the path is touched for every new VRF |
| VRF-lite over GRE | One tunnel per VRF across a network that knows nothing of VRFs | Hub-and-spoke traffic (guests to a DMZ), or a core you cannot change | Tunnel overhead and MTU; any-to-any traffic hairpins at the hub |
| MPLS Layer 3 VPN | Labels, with MP-BGP between edge devices | Many VRFs, any-to-any traffic | MPLS on all devices in the path; BGP and label skills |
| VXLAN fabric (SD-Access, or BGP EVPN) | A VNI per VRF between fabric nodes | Many VRFs plus subnets or policy that must follow the user | A fabric to design and operate; larger MTU in the underlay |

**Count before you choose.** With 5 VRFs and 10 routed links, VRF-lite needs 50 logical links: 100 interfaces to address and 50 routing adjacencies, instead of 10. A sixth VRF adds 10 links on every campus device in the path. In an MPLS VPN, a new VRF is configured only on the edge devices where it has members, because core devices hold no VPN routes. Cisco's campus virtualization guide, now old, considers VRF-lite complex to operate beyond about **8 VRFs** and presents MPLS for large numbers of VRFs. Treat the number as a guideline, not a platform limit.

Other design points:

- All VRFs of a switch share the same Layer 3 hardware table. A route limit per VRF (`maximum routes`) keeps one VRF from starving the others.
- Keep the number of VRFs small. A VRF is for groups that must be isolated, not for every department.
- Between campuses, the WAN must carry the VRFs too: one provider VPN per VRF, one tunnel per VRF, or a fabric.

> **Exam trap.** A multi-VRF campus switch that runs OSPF **in a VRF** with a provider edge router performs the PE loop checks by default and ignores type 3 LSAs that have the DN bit set, so remote routes are missing. A device that is not a PE needs `capability vrf-lite` in that OSPF process.

<!-- section: inter-vrf-services | objectives: 2.3.5, 2.3.4 -->
## Shared services and traffic between VRFs

Most isolated groups still need DHCP, DNS or the internet. The connection point decides the security of the whole design.

| Requirement | Design |
| --- | --- |
| Inspect and log all traffic between groups | A firewall with one interface or subinterface per VRF, as the only path between them |
| Shared services for all VRFs, no inspection required | Route leaking: a services VRF exchanges routes with each user VRF by route target, or prefix lists and route maps select global routes |
| Two merged companies use the same addresses | Separate VRFs, plus NAT at the point where they must talk |

Leak only the **service prefixes** into user VRFs and only the user prefixes into the services VRF. User VRFs then have no route to one another, because routes imported from one VRF are not passed on to a third. A **default route** can still join them: if every VRF sends it to one exit router that knows all the user prefixes in one table, this router forwards between the groups. Put a firewall or a packet filter there. The leaking or firewall point is critical: deploy it as a pair.

<!-- section: worked-example | objectives: 2.3.3, 2.3.4, 2.3.5, 2.3.7 -->
## Worked example: joining an acquired campus

A hospital group runs OSPF in its North campus (10.16.0.0/14, one /16 and one OSPF area per building). It acquires the South campus, which runs EIGRP in 10.40.0.0/16. Two fiber links join the campuses.

Requirements: (1) an access link failure in one building causes no recalculation in the other campus; (2) the loss of one border router must not separate the campuses; (3) South keeps EIGRP this year; (4) biomedical devices in both campuses reach office networks only through a firewall; (5) the team operates IGPs only and introduces no BGP or MPLS.

| Design | Result |
| --- | --- |
| A. Two border routers, mutual redistribution of all routes, ACLs on distribution switches for biomedical devices | Fails 1 (every subnet crosses) and 4 (ACLs, not a firewall); no protection against feedback |
| B. One border router with summaries, a biomedical VRF | Fails 2 |
| C. Two border routers, summaries in both directions, tags on both, a biomedical VRF carried by VRF-lite on every hop, a firewall pair between that VRF and the global table | **Meets all five** |
| D. As C, but with an MPLS Layer 3 VPN core | Meets 1 to 4, fails 5; its scale is useless for one VRF |

Finish design C with what the failure modes demand: a Layer 3 link between the two border routers (black hole), and the same summary and tag policy repeated for the biomedical VRF, because each VRF has its own routing instances and its own redistribution.

<!-- section: key-points -->
## Key points

- Summarize at block and campus borders: EIGRP on any interface, OSPF only on ABRs and ASBRs. A summary hides failures and bounds EIGRP queries, but hides the best entry point too.
- Two routers with the same summary need a Layer 3 link between them that carries the specific routes.
- An OSPF distribute list filters one routing table, not LSAs; type 3 filtering works on ABRs only. A filter is not access control.
- Two-point mutual redistribution needs tags on both routers. AD: EIGRP internal 90, OSPF 110, EIGRP external 170, so external EIGRP routes are the ones that take the wrong path.
- VRF-lite for a few VRFs, tunnels for hub-and-spoke, MPLS VPN or a VXLAN fabric for many VRFs and any-to-any traffic.
- Between VRFs: a firewall when inspection is required, selective route leaking for shared services. `capability vrf-lite` on a non-PE device that runs OSPF in a VRF.
