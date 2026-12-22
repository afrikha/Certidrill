A centralized control policy decides which routes and TLOCs each WAN Edge router learns, and with which attributes. It runs only on the SD-WAN Controllers (formerly vSmart), acts on OMP updates, and is how you build hub-and-spoke designs, force traffic through a hub or a service, filter prefixes and prefer one path over another without touching the routers. Objective 4.1 asks you to **configure** it: build the lists, write the match–action sequences, choose the default action and apply the policy in the right direction to the right site list.

<!-- section: control-policy-role | objectives: 4.1.1 -->
## What a centralized control policy does and where it runs

The Controller receives OMP routes, TLOC routes and service routes from every WAN Edge router, then advertises them to the others. Without any policy, the behavior is simple: all OMP routes, TLOC routes and service routes are accepted and redistributed to all devices in the same VPN, so every site can build a tunnel to every other site (a full mesh).

A centralized control policy changes that distribution. Where each policy type lives:

| Policy type | Configured on | Executed on | Reaches the routers? |
| --- | --- | --- | --- |
| Centralized control policy | SD-WAN Controller | SD-WAN Controller | Only its result: the routes the Controller sends |
| VPN membership policy | SD-WAN Controller | SD-WAN Controller | Only its result |
| Centralized data policy, app-route policy, cflowd | SD-WAN Controller | WAN Edge routers | Yes, pushed in OMP updates, read-only on the router |
| Localized control policy (route policy) | Router, through SD-WAN Manager | Router | Configured on the router |

Consequences you must know:

- The control policy never appears in the router configuration and cannot be seen with `show sdwan policy from-vsmart`, which lists only the policies pushed to the router (data, app-route, cflowd). To check a control policy, look at its effect in the router's OMP tables.
- Every Controller must hold the **same** policy configuration. If two Controllers apply different control policies, routers receive inconsistent routes depending on which Controller they listen to.
- Routers do not apply any policy to the routes they receive from the Controller: what the Controller sends is what the router uses.

> **Exam trap.** "The engineer configured a control policy but `show running-config` on the WAN Edge shows nothing" is normal. Control policy is enforced on the Controller. Data policy is the type that is pushed to the router.

<!-- section: building-blocks | objectives: 4.1.1 -->
## Building blocks: lists, policy definition and apply-policy

Every centralized policy has three parts, in this order:

| Part | CLI hierarchy on the Controller | Role |
| --- | --- | --- |
| Lists | `policy lists` | Name the objects you match or set: `site-list`, `prefix-list`, `tloc-list`, `vpn-list`, `color-list`, `community-list`, `expanded-community-list` |
| Policy definition | `policy control-policy NAME` | Numbered `sequence` entries, each with `match route` or `match tloc` and an `action`, plus `default-action` |
| Application | `apply-policy site-list NAME control-policy POLICY (in or out)` | Binds the policy to the sites in a site list, in one direction |

A site list can use ranges (`site-id 100-199`). A TLOC list entry names the system IP, color and encapsulation, with an optional preference: `tloc 192.0.2.1 color mpls encap ipsec preference 400`. When a TLOC list is used in an action and several of its TLOCs are available, the preferences rank them, and TLOCs with equal preferences share traffic by ECMP. The 26.x Policies guide says that the highest preference is used, but the command reference says the lowest for `set tloc-list` in a data policy: check the result with `show sdwan omp routes`.

In SD-WAN Manager, the classic wizard is under Configuration > Policies > Centralized Policy > Add Policy: Create Groups of Interest (the lists), then Configure Topology and VPN Membership. There, Hub-and-Spoke and Mesh are templates that generate control policies; **Custom Control (Route & TLOC)** lets you write your own sequences, choosing the sequence type Route or TLOC. Then you apply the policy to site lists with a direction and **activate** it, which pushes it to all reachable Controllers. With policy groups, the same work is done on the Topology page (Configuration > Topology, type Custom).

The resulting Controller configuration, here a policy that drops one prefix learned from sites 20 and 30:

```text
apply-policy
 site-list branches-20-30
  control-policy drop-lab in
 !
!
policy
 lists
  site-list branches-20-30
   site-id 20
   site-id 30
  !
  prefix-list lab-prefixes
   ip-prefix 10.200.1.0/24
  !
 !
 control-policy drop-lab
  sequence 10
   match route
    prefix-list lab-prefixes
   !
   action reject
   !
  !
  default-action accept
 !
!
```

<!-- section: sequences-match | objectives: 4.1.1 -->
## Sequences, match conditions and the default action

Processing rules:

- Sequences are evaluated from the lowest number to the highest. The first sequence whose match conditions are met applies its action, and processing stops for that route or TLOC.
- A route or TLOC that matches no sequence gets the **default action, which is reject**. Add `default-action accept` when the policy should only change some routes and let the rest pass.
- Each sequence contains **one** match type, route or TLOC, and one action. Several conditions inside the same match are combined (all must be true).
- A policy supports up to 1024 sequences, including the default sequence.
- In the wizard, the action of a new sequence rule is Reject by default; you must click Accept before you can set attributes.

Main match conditions:

| `match route` (OMP routes) | `match tloc` (TLOC routes) |
| --- | --- |
| `prefix-list`, `vpn` or `vpn-list` | `tloc` or `tloc-list` |
| `site-id` or `site-list` (where the route comes from) | `site-id` or `site-list` |
| `tloc` or `tloc-list` (the route's next hop) | `color` or `color-list` |
| `color-list`, `omp-tag`, `preference`, `originator` | `carrier` (default, carrier1 to carrier8), `domain-id` |
| `community-list` or `expanded-community-list` (regular expressions) | `omp-tag`, `preference`, `originator` |
| Multi-Region Fabric: `region` (1 to 63), `role` (border or edge router), `path-type` (hierarchical, direct, transport gateway) | |

> **Exam trap.** A policy written only with reject sequences and no `default-action accept` rejects **everything**: the routes you meant to filter and all the others. If a site loses every remote route after a new control policy is applied, check the default action first.

<!-- section: control-actions | objectives: 4.1.1 -->
## Actions: reject, accept and set

The action is `reject` or `accept`. An accepted route or TLOC can then be modified:

| Action | Effect | Typical use |
| --- | --- | --- |
| `set preference` | Changes the OMP preference; a higher value is preferred | Prefer the data center over the backup data center |
| `set tloc` (IP, color, encapsulation) or `set tloc-list` | Replaces the next-hop TLOC of the route | Send spoke-to-spoke traffic through a hub |
| `set tloc-action` | With an intermediate TLOC, tracks the path end to end | Hub with fallback to a direct path |
| `set service` (FW, IDS, IDP or netsvc1 to netsvc4) with a TLOC or TLOC list | Inserts a service on the path before the destination | Traffic between two VPNs through a firewall at a hub |
| `set omp-tag` | Tags the route for later matching | Mark routes from a region |
| `set community` (optionally `additive`) | Sets BGP communities on the route | Influence BGP outside the overlay |
| `export-to` (VPN or VPN list) | Copies the route into other VPNs (route matches only) | Extranet: shared services visible to several VPNs |

For `set service`, the router next to the service device must advertise that service to the Controller; it does so only when the service address is reachable locally at its site, and withdraws it if the service goes down.

The `tloc-action` values decide what happens when traffic is sent first to an intermediate router, for example a hub, before the final destination:

| Value | Behavior |
| --- | --- |
| `strict` (behavior when no TLOC action is set) | Traffic goes only to the intermediate hop; if it is down, nothing reaches the destination |
| `primary` | Intermediate hop first; if it is unreachable, directly to the final destination |
| `backup` | Final destination first; if it is unreachable, through the intermediate hop |
| `ecmp` | Traffic is shared between the intermediate hop and the direct path |

End-to-end tracking works only when the intermediate hop reaches the destination in a single tunnel, the intermediate router uses the same TLOC towards the source and towards the destination, and the intermediate router is configured with the TE (traffic engineering) service.

> **Exam tip.** "Prefer" usually means `set preference` or a TLOC list with preferences; "force through" means `set tloc` or `set tloc-list`; "insert a firewall" means `set service`; "leak a route into another VPN through the Controller" means `export-to`.

<!-- section: direction-application | objectives: 4.1.1 -->
## Direction and application to site lists

The direction is always seen from the Controller:

| Direction | What the policy acts on | Scope of the effect |
| --- | --- | --- |
| `in` | Routes the Controller **receives** from the routers of the site list, before they enter its route table | The modified or rejected route is what every router in the overlay receives |
| `out` | Routes the Controller **sends** to the routers of the site list | The Controller modifies a copy; only the routers of that site list see the change |

The same policy therefore has different effects depending on direction. Rejecting a prefix inbound from site 20 removes it for everyone; rejecting it outbound towards site 20 hides it from site 20 only; the other sites still receive it.

Application rules:

- Per site list, one control policy per direction: one `in` and one `out`. Control policy is unidirectional; for both directions, write two policies.
- For the same policy type, site IDs must not overlap across the site lists you apply. Applying two control policies to site lists 1-100 and 70-130 must be avoided: Cisco's guide calls the resulting behavior unpredictable. A site list can still carry a control policy and a data policy at the same time.
- Activation sends the policy to all reachable Controllers; SD-WAN Manager shows the progress of the push.

> **Exam trap.** VPN membership policy has no direction: it is always applied outbound. Control policy always needs `in` or `out` in `apply-policy`.

<!-- section: worked-examples | objectives: 4.1.1 -->
## Worked examples and verification

Three classic configurations, with the reasoning a question expects:

| Goal | Sequence | Application |
| --- | --- | --- |
| Stop site 20 from advertising a lab prefix to anyone | `match route prefix-list` the lab prefix, `action reject`, `default-action accept` | Site list containing site 20, `in` |
| Make branches send traffic for a prefix through a hub | `match route prefix-list` (and optionally the originating site), `action accept`, `set tloc` with the hub TLOC | Branch site list, `out` |
| Make the west branches prefer the west hub | `match tloc tloc-list` the west hub TLOC, `action accept`, `set preference` to a high value | West site list, `out` |

The policy below builds a hub-and-spoke for spokes in sites 100 to 199: spokes do not receive the TLOCs of other spokes, so they do not build tunnels between themselves, and the routes of other spokes point to the hub TLOCs.

```text
policy
 lists
  site-list spokes
   site-id 100-199
  !
  tloc-list hub-tlocs
   tloc 10.255.0.1 color mpls encap ipsec preference 200
   tloc 10.255.0.2 color mpls encap ipsec preference 100
  !
 !
 control-policy spoke-via-hub
  sequence 10
   match tloc
    site-list spokes
   !
   action reject
   !
  !
  sequence 20
   match route
    site-list spokes
   !
   action accept
    set
     tloc-list hub-tlocs
    !
   !
  !
  default-action accept
 !
!
```

It is applied with `apply-policy`, `site-list spokes`, `control-policy spoke-via-hub out`. The hubs receive every TLOC and route because the policy is not applied to them. The preferences in the list rank the two hubs; if the preferred one disappears, the other takes over. The topology options that generate this kind of policy for you are covered in chapter 43.

Verify on a spoke:

```text
Edge1# show sdwan omp routes vpn 1
Edge1# show sdwan omp tlocs
Edge1# show sdwan bfd sessions
```

Routes from other spokes must now carry a hub TLOC IP and color, the TLOC table no longer contains other spokes, and BFD sessions exist only towards the hubs. On the Controller, check the policy in its running configuration and in SD-WAN Manager (Configuration > Policies, or the Topology page) that it is active.

<!-- section: key-points -->
## Key points

- Centralized control policy is configured and executed on the SD-WAN Controllers; routers only receive its result in OMP. Without policy, all routes and TLOCs go to all devices of the same VPN (full mesh).
- Structure: `policy lists`, `policy control-policy` with numbered sequences (`match route` or `match tloc` plus one action), then `apply-policy site-list NAME control-policy NAME in|out`.
- Lowest sequence first, first match wins, default action reject; add `default-action accept` to change only some routes. Up to 1024 sequences.
- Actions: reject, or accept with `set preference` (higher wins), `set tloc`/`tloc-list`, `set tloc-action` (strict by default, primary, backup, ecmp), `set service`, `set omp-tag`, `set community`, `export-to`.
- Inbound changes the Controller's route table and affects everyone; outbound changes a copy for the routers of the site list only.
- One control policy per direction per site list; no overlapping site IDs between site lists for the same policy type; identical policy on every Controller.
- Verify the effect on the routers with `show sdwan omp routes`, `show sdwan omp tlocs` and `show sdwan bfd sessions`.
