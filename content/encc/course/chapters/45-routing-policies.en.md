By default, every Catalyst SD-WAN site learns every route and builds a tunnel to every other site, including the cloud gateway. Few companies want exactly that. Branches should prefer the cloud gateway over the data center for cloud workloads, partners should reach one application and nothing else, and branches often have no reason to talk to each other. The **centralized control policy** expresses these choices. This chapter applies it to a cloud site, shows where its power stops, and links it to the cloud side of the routing.

<!-- section: control-policy-recall | objectives: 4.3.2 -->
## Control policy, in brief

A control policy filters or changes the OMP routes and TLOC routes on the **SD-WAN Controllers** (formerly vSmart). The routers never receive the policy, only its result.

| Point | Rule |
|---|---|
| Sequence | Lowest number first; the first match decides; one match type per sequence, `route` or `tloc` |
| Default action | **Reject**: add `default-action accept` when the policy changes only some routes |
| Direction `out` | Changes the copy sent to the routers of the site list; other sites see no change |
| Direction `in` | Changes what the Controller learns from the site list, so it affects **every** site |
| Application | One policy per direction for a site; site lists used for the same policy type must not overlap |

In SD-WAN Manager, [the policy is written](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/topology-support/create-topology.html) on **Configuration > Topology** (Hub and Spoke, Mesh or Custom) or in the classic centralized policy wizard. Activating a topology deactivates the one that was active, so the cloud rules and the branch rules belong in the **same** topology.

The network is the one of chapter 44: branches in sites 100-199, Hub1 in site 10, and the cloud gateway in site 301 with Cloud1 (10.255.3.1) and Cloud2 (10.255.3.2). Both the cloud gateway and Hub1 advertise the production workloads 10.100.0.0/16 in VPN 10. The gateway is connected to them in the cloud; Hub1 reaches them through a private circuit of the data center.

<!-- section: where-the-policy-stops | objectives: 4.3.2 -->
## Three routing domains, three tools

A packet from a branch to a cloud workload crosses three routing domains. A policy acts in one of them only.

| Domain | Routes carried by | Policy tool |
|---|---|---|
| Overlay, between WAN Edge routers | OMP | Centralized control policy |
| Cloud router to the provider's transit gateway, virtual hub or router | BGP in the service VPN | Route policy on the cloud router (localized control policy) |
| Inside the cloud | VPC or VNet route tables, transit route tables | Provider settings, or the tag matrix of Cloud OnRamp for Multicloud |

The cloud router joins the first two domains: it advertises BGP routes into OMP (`advertise bgp`) and OMP routes into BGP (`redistribute omp`). With Cloud OnRamp for Multicloud, SD-WAN Manager builds this part (chapter 41). `advertise network` announces one prefix into OMP, if the VRF has a non-OMP route for it. An AS path cannot be set in the route map of the redistribution into BGP: use an outbound route map on the BGP neighbor.

Limits that decide a question:

- **Provider route limits.** On AWS, Cisco gives [a limit of 1,000 routes](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html) per VPN connection and advises an aggregate address in BGP when a VPN has more. An overlay with 1,500 branch prefixes must be summarized on the cloud router; a control policy that prefers a path does not reduce the count.
- **Regions.** VPN-to-tag connectivity stays in the region of the cloud gateway: the VPN traffic does not cross the peering between transit gateways. A branch that needs VPCs in two regions needs a gateway in each region.
- **Return path.** A control policy applied to branches changes how **branches** send. The path of the reply is chosen by the cloud route tables, then by the cloud router's own OMP routes.

> **Exam trap.** The control policy sets a preference of 200 for the route through Cloud1, yet replies come back through Cloud2. Nothing is broken: the preference applies in the overlay, toward the branches. The BGP attributes between the cloud routers and the provider's router decide the other direction.

<!-- section: prefer-cloud-gateway | objectives: 4.3.2 -->
## Preferring the cloud gateway, with a fallback

Requirements for the branches:

1. Reach 10.100.0.0/16 through the cloud gateway, Cloud1 first, then Cloud2.
2. If the whole gateway is lost, go through the data center.
3. No direct traffic between branches.
4. All other routes unchanged.

```text
policy
 lists
  site-list BRANCHES
   site-id 100-199
  !
  site-list CLOUD-GW
   site-id 301
  !
  tloc-list CLOUD1-TLOCS
   tloc 10.255.3.1 color mpls encap ipsec
   tloc 10.255.3.1 color biz-internet encap ipsec
  !
  prefix-list CLOUD-PROD
   ip-prefix 10.100.0.0/16
  !
 !
 control-policy BRANCH-TO-CLOUD
  sequence 10
   match route
    prefix-list CLOUD-PROD
    tloc-list CLOUD1-TLOCS
   !
   action accept
    set
     preference 200
    !
   !
  !
  sequence 20
   match route
    prefix-list CLOUD-PROD
    site-list CLOUD-GW
   !
   action accept
    set
     preference 100
    !
   !
  !
  sequence 30
   match route
    site-list BRANCHES
   !
   action reject
   !
  !
  sequence 40
   match tloc
    site-list BRANCHES
   !
   action reject
   !
  !
  default-action accept
 !
!
apply-policy
 site-list BRANCHES
  control-policy BRANCH-TO-CLOUD out
 !
!
```

How to read it:

- **Sequences 10 and 20** match the same prefix. The routes from Cloud1 match sequence 10 first and get 200; the remaining routes from site 301, those of Cloud2, get 100. A higher OMP preference wins.
- **Hub1's route** matches neither sequence and keeps no preference. It is used when both cloud routers stop advertising the prefix. The order is Cloud1, Cloud2, Hub1.
- **Sequences 30 and 40** remove the routes and the TLOCs of the other branches. Without the TLOCs, no tunnel is built between branches.
- **`default-action accept`** keeps everything else: the data center routes, the TLOCs of the hub and of the cloud gateway.
- **Direction `out`** to the branches: Hub1 and the cloud gateway still receive every branch route, which they need to answer.

The preference has no unit; only the comparison counts. Both colors of Cloud1 receive the same preference, so the choice **between** `mpls` and `biz-internet` stays open for the application policy of chapter 46.

> **Exam trap.** Applied `in` on site list CLOUD-GW, the same preference would be stored in the Controller's table and advertised to all sites, the data center included. If only branches must change their path, the direction is `out`, toward the branches.

**Count the paths.** By default, a Controller advertises four paths (route and TLOC) per prefix. Here three routers with two colors each can produce six. Raise `send-path-limit` under `omp` on the Controllers, or a branch may never learn the path that the policy wants to prefer. A router also installs at most four OMP paths by default. To share the load over more equal paths, raise its `ecmp-limit` too (1 to 16).

> **Exam trap.** The prefix list contains 10.100.0.0/16 exactly. If the cloud router advertises 10.100.20.0/24 and 10.100.30.0/24 instead of the /16, sequence 10 does not match. Check what is really advertised with `show sdwan omp routes vpn 10` before you write the list. In the other direction, rejecting a /24 does not block it while the /16 is still advertised.

<!-- section: topology-choices | objectives: 4.3.2 -->
## Which topology for a cloud site?

| Goal | Policy | Note |
|---|---|---|
| Direct access from every branch to the cloud gateway | None (full mesh), or a custom topology that keeps the gateway's TLOCs | Shortest path, more tunnels on each branch |
| All cloud traffic inspected in the data center | `match route` the cloud prefix, `set tloc-list` the hub TLOCs, applied `out` to the branches | Adds the detour through the hub |
| Same, but direct access if the hub is lost | Same, plus `set tloc-action primary`, with the service TE configured on the hub | Without a TLOC action, the behavior is `strict`: if the intermediate hop is down, traffic does not reach the destination |
| Branches communicate through the cloud gateway | Hub and Spoke with site 301 as hub | The cloud routers carry branch-to-branch traffic: size them for it |
| Site-to-site traffic between regions over the provider's backbone | Global setting **Full Mesh of Transit VPCs** of Cloud OnRamp (AWS) | The transit VPCs of the gateways are meshed across regions |
| A firewall in the path between VPNs | `set service` toward the router that advertises the service | Chapter 44: the zone seen after service chaining |

A TLOC action has a condition: the hub must reach the source and the final destination through the same TLOC. If the hub changes transport between the two (a **disjoint underlay**), the policy fails.

Two rules avoid most errors. First, rejecting TLOCs and rejecting routes go together: a route whose next-hop TLOC was filtered cannot be used. Second, a hub-and-spoke needs routes of the other spokes that point to the hub; rejecting them, as sequence 30 does, isolates the branches completely, which is what requirement 3 asked for.

<!-- section: segments-and-sharing | objectives: 4.3.2 -->
## Segments: partners reach one cloud application

Partners are in VPN 30 and the portal 10.100.20.0/24 is in VPN 10. The `export-to` action copies matching routes into another VPN, on the Controller. Sharing needs **both** directions, because the reply is routed too:

| Route exported | From | To | Purpose |
|---|---|---|---|
| Portal prefix 10.100.20.0/24, from site 301 | VPN 10 | VPN 30 | Partners find the portal |
| Partner prefixes, from the branches | VPN 30 | VPN 10 | The cloud router finds its way back |

The definition for the first row looks like this (lists and application left out); `export-to` is accepted only with a `match route` condition:

```text
 control-policy SHARE-PORTAL
  sequence 10
   match route
    prefix-list PORTAL
    vpn 10
   !
   action accept
    export-to vpn 30
   !
  !
  default-action accept
 !
```

In Cisco's [tech note](https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/217758-cisco-sd-wan-zone-based-firewall-zbfw.html), each of these policies is applied **`in`** on the site that announces the routes: here, SHARE-PORTAL on site 301 and the second one on the branches. On Edge1, the firewall then needs the zone pair from VPN 30 to VPN 10, the VPN of origin of the shared route (chapter 44).

Export only the portal prefix. Exporting the /16 would give partners a route to every production workload, and leave the firewall of chapter 44 as the only barrier. The cloud side must also know the partner range: the return route in the VPC and transit route tables, and the security group of the portal.

If VPN 30 must not exist in the cloud at all, use a **VPN membership** policy for site 301. It decides which VPNs a site may take part in, and it needs no direction.

> **Exam tip.** "Who may join this VPN?" is VPN membership. "Which of its routes, with which preference or next hop?" is a control policy. "Copy this route into another VPN" is `export-to`.

<!-- section: verify-control-policy | objectives: 4.3.2 -->
## Deploying and checking the effect

**Preview CLI** on the Topology page shows the configuration that the Controllers will receive. Every Controller must have the same policy.

On a branch, look at the result, since the policy itself is not visible there:

| Command on Edge1 | Expected after the policy |
|---|---|
| `show sdwan omp routes vpn 10` | 10.100.0.0/16 from TLOC 10.255.3.1 with preference 200, chosen and installed (`C,I,R`); no route of another branch |
| `show sdwan omp tlocs` | TLOCs of the hub and of the cloud gateway, none of the other branches |
| `show sdwan bfd sessions` | Sessions to sites 10 and 301 only |
| `show ip route vrf 10` | 10.100.0.0/16 learned from OMP |

`show sdwan policy from-vsmart` shows data and application-aware routing policies only. Not finding a control policy there is normal. Chapter 56 starts from the symptoms.

<!-- section: key-points -->
## Key points

- Control policy runs on the Controllers and changes OMP routes and TLOCs; the routers receive only the result. Its default action is reject.
- `out` to the branches changes only the branches' view; `in` from a site changes what every site learns.
- Prefer the cloud gateway with `set preference` (higher wins) and leave the data center route as the fallback; match the prefixes that are really advertised.
- The overlay policy does not set the return path in the cloud: BGP on the cloud router and the provider's route tables do.
- Without a TLOC action, sending traffic through a hub is `strict`: no hub, no traffic. `primary` adds the direct path as fallback.
- Filtering TLOCs and routes of the other branches isolates branches; hub-and-spoke instead points those routes to a hub.
- `export-to` shares a route between VPNs; plan both directions and export the smallest prefix.
- On AWS, summarize toward the transit gateway before the limit of 1,000 routes per VPN connection.
