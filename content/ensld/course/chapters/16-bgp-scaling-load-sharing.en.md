Two BGP defaults limit large designs. A router doesn't pass an iBGP route to another iBGP peer, so every router needs a session with every other. And BGP uses one best path per prefix, so a second link may stay empty. This chapter covers the two ways to scale iBGP, route reflectors and confederations (1.5.4), then the ways to use several links at once (1.5.5). The two subjects are related: the design that scales iBGP often hides the paths that load sharing needs.

<!-- section: full-mesh-limits | objectives: 1.5.4 -->
## Full mesh, route reflectors or confederation

The iBGP rule prevents loops, because the AS path doesn't change inside an AS. A full mesh needs n(n-1)/2 sessions, and each new router means a change on all the others.

For 40 routers:

| Design | Sessions | Adding a router |
| --- | --- | --- |
| Full mesh | 40 × 39 / 2 = 780 | Change 40 routers |
| Two route reflectors, 38 clients | 38 × 2 + 1 = 77 | Change the new router and two reflectors |
| Confederation of four member ASs of 10 routers | 4 × 45 = 180, plus the links between member ASs | Change the routers of one member AS |

| Criterion | Full mesh | Route reflectors | Confederation |
| --- | --- | --- | --- |
| Path visibility | Every router sees every border router's best path | Reduced: a reflector passes only its best path | Reduced between member ASs |
| Who must support it | Nobody | Only the reflectors | **Every** router in the AS |
| Migration | None | Gradual, cluster by cluster | Disruptive: each router moves to a member AS number |
| Policy between regions | None | Limited | AS-path style policy between member ASs, and one IGP per member AS is possible |
| Fits | Up to about ten routers, stable | Nearly every enterprise and provider | Mergers, very large ASs, regions with their own administration |

The limit of "about ten" is an order of magnitude, not a protocol limit. Judge by sessions per router and by how often routers are added.

> **Exam tip.** "Reduce iBGP sessions with the least change, some routers can't be upgraded" points to route reflectors. "Several regions with their own IGP and policy must appear as one AS" points to a confederation.

<!-- section: route-reflector-design | objectives: 1.5.4 -->
## Designing with route reflectors

A reflector passes a client's route to everyone, and a non-client's route to its clients only. Reflectors that aren't clients of each other must be fully meshed. In a very large network, reflectors can themselves be clients of a higher level.

**Placement.** RFC 4456 asks that the reflection topology follow the physical topology. The usual pattern: reflectors in each region serve that region, all reflectors are meshed, and IGP metrics inside a region are lower than between regions. When a client's session goes to a reflector that isn't on its forwarding path, routers may disagree on the best exit, and traffic can loop. The risk disappears when traffic is tunneled between border routers (MPLS, VXLAN), because the routers in the middle don't look up the destination. This is why dedicated, off-path reflectors are common there. Such a reflector works in the control plane only: size it for memory and CPU, not for bandwidth.

**Redundancy.** One reflector is a single point of failure for its cluster. Give each client sessions to **two**, on separate devices, sites and power.

**Cluster ID.** By default it is the reflector's router ID. A reflector ignores a route whose CLUSTER_LIST already contains its own cluster ID.

| Two reflectors with | Effect | Risk |
| --- | --- | --- |
| The same cluster ID | Each discards the client routes reflected by the other. Less memory; the design that Cisco guides describe for one cluster | Client C1 lost its session to RR2 and C2 lost its session to RR1: RR1 sends C1's route to RR2, which discards it. **C2 never learns the route** |
| Different cluster IDs | Each keeps the other's copy: two clusters that share clients | More paths in memory; the case above still works |

Neither is wrong. The same ID suits clients with reliable sessions to both reflectors, on loopbacks with several IGP paths. Different IDs suit a requirement such as "any combination of single session failures must not remove a route", at the price of memory. Cisco's command reference says the same: one shared ID by default, and overlay clusters with different IDs if stable sessions can't be maintained. An older Cisco note is stricter and forbids client sessions outside the cluster.

> **Exam trap.** A client must peer with **all** the reflectors that share a cluster ID. A design that spreads clients over two reflectors with the same ID, one session each, loses routes even without a failure.

> **Exam trap.** A reflector doesn't change NEXT_HOP, AS_PATH, LOCAL_PREF or MED. Clients need an IGP route to the border router's address, or `next-hop-self` on the border router.

<!-- section: path-hiding | objectives: 1.5.4, 1.5.5 -->
## Path hiding and its cures

A prefix enters through border routers in Paris and Madrid. The reflector in Paris selects the Paris path and reflects only that one. Consequences:

- **Suboptimal exit**: clients in Madrid send traffic to Paris, because the reflector chose with *its* IGP metric.
- **No load sharing**: a client with one path has nothing to share.
- **Slow failover**: when Paris fails, clients wait for the withdrawal and a new announcement.
- **Route oscillation**: with MEDs from several ASs, a permanent oscillation is possible (RFC 3345): the MED of one path eliminates another, which changes the comparison with a third, and the reflectors never settle. The preferred cure is IGP metrics that are higher between clusters than inside them. Others are not accepting MED, setting LOCAL_PREF at the border, or sending more paths.

| Cure | How | Cost |
| --- | --- | --- |
| A reflector in each region | The reflector has the same view as its clients | More reflectors |
| Additional paths (RFC 7911) | Several paths per prefix, each with an identifier | Both ends must negotiate the capability; more memory on clients |
| Diverse path | A second (shadow) reflector advertises the second-best path | Extra reflector; clients need no new feature |
| Full mesh inside the region | Clients see each other's paths directly | Sessions |

BGP PIC uses the second path to cut failover: the router installs a backup next hop in advance, and forwarding switches without waiting for BGP. The backup path must have a different next hop, and failure detection must be fast.

> **Exam trap.** Multipath configured on the clients changes nothing if the reflector sends one path. First make the second path visible, then enable multipath.

<!-- section: confederation-design | objectives: 1.5.4 -->
## Designing with a confederation

The AS is divided into member ASs, usually with private numbers. Outside, only the confederation identifier is visible.

```text
router bgp 65101
 bgp confederation identifier 64500
 bgp confederation peers 65102 65103
```

- Sessions between member ASs look like eBGP, but NEXT_HOP, MED and LOCAL_PREF are **preserved**. LOCAL_PREF therefore still works across the whole confederation.
- Member AS numbers prevent loops, but they aren't counted in the AS path length. Best-path selection can't prefer the path that crosses fewer member ASs. It also treats a path from another member AS as internal, so an equal path from an external peer wins.
- Next hops stay unchanged: with one IGP they resolve everywhere; with one IGP per member AS, set the next hop at the boundary, toward the other member AS and toward the iBGP peers.
- Inside a member AS, the full mesh rule applies again. Large member ASs use route reflectors inside: the two techniques combine.
- Connect the member ASs in a hub-and-spoke or a simple ring, with two routers at each boundary. Too many links between member ASs duplicate updates.

> **Exam trap.** Removing member AS numbers toward the Internet needs no `remove-private-as`: the border router replaces them with the identifier by itself. External peers configure the identifier, never the member AS.

<!-- section: load-sharing | objectives: 1.5.5 -->
## Load sharing options

BGP shares traffic in two ways: several equal paths for one prefix (**multipath**), or different prefixes over different links (**policy**).

| Topology | Design | Limit |
| --- | --- | --- |
| Two parallel links, same two routers | One eBGP session between loopbacks, two static or IGP paths below; or two sessions with `maximum-paths` | None for equal links |
| One router, two links to two routers of the **same** provider | `maximum-paths` | Attributes must be equal |
| Two border routers, same provider | `maximum-paths ibgp` on internal routers | Equal IGP metric to both next hops; both paths must be visible |
| The same, with links of different speeds | Link bandwidth community, `bgp dmzlink-bw` with multipath | Directly connected eBGP links only |
| Two **different** providers | Policy: split prefixes by LOCAL_PREF or partial routes | Not an equal split; adjust from traffic measurements |

IOS XE installs one path by default. A path joins the best one only with the same weight, LOCAL_PREF, AS-path length, origin, MED, IGP metric to the next hop, and neighboring AS or AS path. The number of parallel paths depends on the platform. Multipath changes forwarding only: the router still advertises one best path. A router behind it needs no multipath if its next hop is the multipath router.

This is why two providers don't share the load automatically: their AS paths differ. IOS XR and NX-OS document a `multipath-relax` option for paths of equal length. Even then, two provider paths of equal length can have very different delay, so many designs prefer an explicit policy.

`maximum-paths eibgp` mixes eBGP and iBGP paths. Cisco warns that traffic may loop if it is configured on more than one edge router of a site: R1 sends half to R2, and R2 sends half back.

> **Exam trap.** Prepending, MED or LOCAL_PREF **break** equality. If the goal is multipath, the policy must be identical on both links.

<!-- section: inbound-load-sharing | objectives: 1.5.5 -->
## Sharing inbound traffic

`maximum-paths` acts on what your routers send. For traffic that arrives:

1. Divide your address space, for example a /23 into two /24. Announce the /23 through both links, for redundancy.
2. Add one more specific prefix per link: the first /24 through A, the second through B. If a link fails, its specific prefix disappears and the aggregate attracts the traffic through the other.
3. With one provider, tag the specific prefixes `no-export`; the rest of the Internet sees only the aggregate.
4. Without a block larger than a /24 (a /48 in IPv6), specifics aren't usable. Prepend or use communities, and expect a rough split.

Place services with that division in mind: if all busy servers are in one half, the split fails whatever BGP does. Check capacity too. Two links at 70 % can't survive the loss of one, so load sharing doesn't replace a failover capacity plan.

<!-- section: scaling-worked-example | objectives: 1.5.4, 1.5.5 -->
## Worked example: a carrier-neutral retailer

**Requirements.** A retailer runs 30 BGP routers in two regions, fully meshed (435 sessions). (1) A new router must not need changes on existing sites. (2) Six old routers support no new BGP capability. (3) Each region has a border router to the **same** provider and must leave through its own, with failover to the other. (4) The loss of any single device must not isolate a region.

| Option | Verdict |
| --- | --- |
| A. Two reflectors in the north serve all routers | Fails 3: southern routers receive the northern exit |
| B. Option A with additional paths | Fails 2: the old routers can't receive several paths |
| C. Confederation with one member AS per region | Fails 1 in part (full mesh inside each member AS), and every router is renumbered |
| D. Two reflectors per region for that region's routers, the four reflectors meshed, IGP metrics lower inside a region | **Meets all** |

In D, each regional reflector prefers its own border router (lower IGP metric) and reflects it. If that router fails, it selects the path from the other region. Sessions: 26 clients × 2 + 6 = 58. LOCAL_PREF must be equal on both exits: a higher value on one would send both regions there.

<!-- section: key-points -->
## Key points

- Full mesh: n(n-1)/2 sessions. Route reflectors are configured on the reflectors only; a confederation needs every router.
- Reflectors follow the topology; two per cluster; clients peer with both.
- Same cluster ID: less memory, routes can be lost with crossed session failures. Different IDs: more memory, more robust.
- A reflector hides paths: regional reflectors, additional paths or diverse path restore them.
- A confederation preserves LOCAL_PREF, MED and NEXT_HOP, and member ASs don't lengthen the AS path.
- Multipath needs equal attributes and visible paths; the link bandwidth community gives an unequal split; two providers need policy.
- Inbound sharing: an aggregate on both links, one specific prefix on each.
