A flat Catalyst SD-WAN overlay tries to mesh every site with every other, and one set of Controllers sees every route. Multi-Region Fabric (MRF, formerly Hierarchical SD-WAN) splits the overlay into access regions joined by a core region of border routers. Each region can use its own transports, topology and Controllers. This chapter explains regions and roles, how traffic and routes cross regions, how to configure and verify them, and which older MRF features Cisco is phasing out.

<!-- section: mrf-architecture | objectives: 1.1.5 -->
## Regions, the core region and border routers

MRF divides the overlay into two levels:

| Element | What it is |
| --- | --- |
| Core region (region 0) | The border routers, connected to each other. Cisco recommends a full mesh of tunnels in the core |
| Access region (1 to 63) | Edge routers that build tunnels to each other and to the border routers assigned to their region |
| Border router (BR) | An IOS XE router with TLOCs in both its access region and the core region. It serves one access region only |
| Edge router (ER) | The default role, available on all IOS XE Catalyst SD-WAN devices and on vEdge devices |

Traffic inside a region stays direct, from edge router to edge router. Traffic between regions crosses three tunnels: from the source edge router to a border router of its region, across the core to a border router of the destination region, then down to the destination edge router. A border router uses its VPN forwarding tables to route traffic between its access-region interfaces and its core-region interfaces.

The design brings these benefits:

- Each region can use different transports, for example local providers inside each region and a premium backbone for the core.
- Each region can use its own topology: full mesh in region 1 and hub-and-spoke in region 2.
- Each region can use its own encapsulation, for example IPsec in access regions and GRE in a core that needs no encryption, for better throughput.
- Sites on two providers that can't route to each other can still communicate, through the core.
- Inter-region traffic can stay encrypted end to end, with IPsec at every level.
- Policy design is simpler than the control policies a flat overlay needs for the same paths.

The core can also run over a cloud backbone. With MRF for cloud, the core region uses AWS, Azure or Google Cloud, or the SD-WAN Cloud Interconnect with Megaport, instead of a private WAN (chapter 14).

> **Exam trap.** Edge routers in different access regions never build direct tunnels to each other. A question that asks how many tunnels inter-region traffic crosses expects three, and a question that asks which device role can be a border router expects IOS XE only.

<!-- section: mrf-controllers-restrictions | objectives: 1.1.5 -->
## Controllers per region and restrictions

A small network can use one pair of Controllers for every region. For larger networks, Cisco recommends assigning Controllers to specific regions, so each Controller holds only its regions' routes. Two rules apply:

- A Controller assigned to the core region (region 0) serves no other region.
- Region parity: two Controllers that share one region must serve exactly the same set of regions. Controller A serving regions 1, 2 and 3 with Controller B serving only 1 and 2 is invalid.

The validated scale is 12 regions, and 7 regions per Controller.

Other restrictions to know:

- If some devices use MRF, all devices must: a router without a region can't connect to one with a region. Enabling MRF on a running network can therefore interrupt connectivity briefly.
- MRF doesn't support end-to-end SLA-aware routing, multitenancy, IP multicast in the overlay, per-region SLA policies, or fast-convergence backup paths on border routers. A border router applies its own region's SLA policy to inter-region traffic.
- OMP route aggregation on border routers needs Release 17.11.1a for devices and 20.11.1 for the control components.

Border routers and transport gateways delay the re-origination of routes that flap repeatedly. This re-origination dampening is on by default since 17.9.1a and protects the Controllers from churn.

<!-- section: mrf-configuration | objectives: 1.1.5 -->
## Enabling and configuring regions

From SD-WAN Manager 20.13.1, regions can be defined without MRF (for segmentation, for example), but a core region needs MRF enabled: choose Configuration > Network Hierarchy, then turn on the Multi-Region Fabric control. Releases 20.12.x and earlier enable it under Administration > Settings. The 20.7.x and 20.8.x releases called it Hierarchical SDWAN. Once MRF core routing is enabled, it can't be turned off.

On a router, the role and the region sit under `system`. All TLOCs inherit the device's region. On a border router, each TLOC meant for the core must be moved there explicitly with `region core` under its tunnel interface:

```text
BR1# config-transaction
BR1(config)# system
BR1(config-system)# role border-router
BR1(config-system)# region 1
BR1(config-system)# exit
BR1(config)# sdwan
BR1(config-sdwan)# interface GigabitEthernet1
BR1(config-interface-GigabitEthernet1)# tunnel-interface
BR1(config-tunnel-interface)# region core
```

`no role border-router` returns a device to the default edge router role. On a Controller, the `region` command under `system` takes a list, for example `region 1 2`. In configuration groups, the role and region are set in the Multi-Region Fabric feature of the System profile, and the region can be chosen when the group is deployed. In a transport interface's Tunnel settings, Connect to Core Region has two options: Share Interface with Access Region, or Keep Exclusive to Core Region. From 20.15.1, the Workflows Library also offers a workflow to create regions and assign Controllers to them.

Verification commands:

| Command | What to look for |
| --- | --- |
| `show sdwan omp summary` | `device-role` (Edge-Router or Border-Router). On a Controller, `region-id` lists the regions it serves |
| `show sdwan control local-properties` | The region ID of each TLOC, in the REG ID column |
| `show sdwan omp routes` | Region ID and region path of each route. The status `BR-R` marks a route re-originated by a border router, `TGW-R` one re-originated by a transport gateway |
| `show sdwan bfd sessions region-access` and `region-core` | BFD sessions in the access region or in the core |

> **Exam trap.** Configuring `role border-router` and a region isn't enough. Without `region core` on at least one tunnel interface, every TLOC stays in the access region, and the router can't build core tunnels.

<!-- section: mrf-routing-policy | objectives: 1.1.5 -->
## Routing between regions

A border router re-originates routes between the two levels: access-region routes go into the core with its own core TLOCs as next hop, and core routes go into its access region with its access TLOCs. The OMP best-path algorithm (chapter 33) adds MRF steps after the OMP preference. For example, the Controller drops advertisements from a border router to another border router of the same access region, a lower region path length wins, and a direct path is preferred over a transport gateway path.

Several tools shape inter-region and intra-region paths:

| Tool | What it does |
| --- | --- |
| Route aggregation | A border router advertises a summary, for example `advertise aggregate 10.0.0.0/8 aggregate-only region core` under the OMP address family of a VPN. Without a region keyword, both levels receive it |
| Router affinity | A router gets an `affinity-group` (1 to 63), and its peers list an `affinity-group preference` order. With several border routers, a router uses the most preferred one first and fails over to the next |
| Transport gateway | `transport-gateway enable` under `system`. The router re-originates its access-region routes with its own TLOCs as next hop, so sites that can't reach each other directly connect through it |
| Control policy matches | `match route region` (optionally with `role border-router` or `edge-router`) and `match route path-type` (`hierarchical-path`, `direct-path`, `transport-gateway-path`) |
| Data policy on border routers | `match traffic-to access`, `core` or `service` tells apart the directions a flow can take through a border router |

The Controller never advertises a route re-originated by one transport gateway to another transport gateway, which prevents loops. Several transport gateways in a region give ECMP. By default, OMP still prefers a direct path when one exists. Transport gateways can't run on routers with a secondary region. From 17.16.1a, in an MRF network only border routers can be transport gateways.

> **Exam tip.** A flat-overlay hub built with control policy can black-hole traffic, because the policy can't see that the hub is down. A transport gateway withdraws the routes it re-originated when the destination disappears. That is the reason Cisco gives for preferring it.

<!-- section: mrf-phased-out | objectives: 1.1.5 -->
## Subregions and other features being phased out

Older MRF material teaches three more region types, which Cisco has been phasing out since Releases 20.15.1 and 17.15.1a. They are no longer recommended, can still be configured through the API if necessary, and later releases drop them:

| Feature | What it did | What Cisco recommends instead |
| --- | --- | --- |
| Subregion | Split an access region into domains that mesh only internally (17.15.x and 20.15.x are the last releases that support it) | Tunnel groups (IDs 0 to 61, up to 62 per access region, set per TLOC) or affinity groups (set per device) |
| Secondary region | Let edge routers of different primary regions build direct tunnels, bypassing the core | A clean MRF design, or a flat overlay if no hierarchy is needed |
| Management region | Carried management traffic in its own region | A management VRF |

With tunnel groups, a TLOC builds tunnels only to TLOCs with the same tunnel group ID or with none. That reproduces what a subregion did, at the level of each TLOC instead of the whole device.

> **Exam trap.** Older study material, and some questions, still describe these features. If a stem describes subregions or secondary regions, answer with how they worked. If it asks what Cisco recommends today, answer tunnel groups or affinity groups for subregions, and a management VRF for management regions.

<!-- section: key-points -->
## Key points

- MRF (formerly Hierarchical SD-WAN): core region 0 of border routers, ideally a full mesh, and access regions 1 to 63 of edge routers.
- Inter-region traffic crosses three tunnels. Edge routers of different regions never build direct tunnels.
- Border routers are IOS XE only and serve one access region. A core TLOC needs `region core` under `tunnel-interface`.
- Each region can choose its own transports, topology and encapsulation, for example GRE in the core.
- A core-region Controller serves only region 0, and Controllers sharing a region must serve the same set of regions. The validated scale is 12 regions, 7 per Controller.
- Enable MRF in Configuration > Network Hierarchy (20.13.1 and later). Once enabled, MRF core routing can't be turned off.
- Use route aggregation, router affinity, transport gateways and region or path-type matches to shape paths. A transport gateway withdraws routes it can no longer reach.
- Subregions, secondary regions and management regions have been phased out since 20.15.1 and 17.15.1a. Replace them with tunnel groups or affinity groups, and with a management VRF.
