With segment routing, the ingress router (the **head-end**) writes the path into the packet as a list of segments; the core keeps no state per tunnel. An **SR policy** holds that list, and a **color** on a BGP route says which policy the traffic takes. This chapter builds policies on IOS XR, steers routes into them, and reads the outputs when traffic stays on the IGP path. Prefix SIDs and the SRGB are in chapter 44; path computation by a controller is in chapter 47.

Case used throughout: AS 64500, four routers, loopbacks 10.0.0.1 to 10.0.0.4 for R1 to R4, default SRGB, prefix SID index = router number (R3 is 16003). R1 is the head-end, R4 the egress. Customers behind R4 use 203.0.113.0/24.

| Link | IGP metric (each way) | Delay | Affinity |
| --- | --- | --- | --- |
| R1–R2 | 10 | 9,000 µs | none |
| R2–R4 | 10 | 9,000 µs | RED |
| R1–R3 | 20 | 3,000 µs | none |
| R3–R4 | 20 | 3,000 µs | none |

<!-- section: policy-model | objectives: 4.3.2 -->
## What identifies a policy, and what it contains

RFC 9256 identifies an SR policy by three values: **head-end, color, endpoint**. On one router, color and endpoint are enough: color 200 to 10.0.0.4 is one policy, color 100 to 10.0.0.4 is another. The configured name is only a label. The color is a number from 1 to 4294967295 that stands for an intent ("low delay", "avoid RED links").

| Element | Role |
| --- | --- |
| Candidate path | One way to reach the endpoint, with a **preference**. It comes from the configuration, from BGP or from PCEP |
| Segment list | The SIDs pushed on the packet. A candidate path has one or several, with weights |
| Binding SID (BSID) | A local label that stands for the policy: traffic that arrives with this label enters the policy |

**Selection.** The active path is the **valid** candidate path with the **highest** preference. The default preference in RFC 9256 is 100. When the active path becomes invalid, the next highest valid preference takes over. Give each path its own preference.

Only the active path carries the traffic. If it has several segment lists, flows are shared by weight: weights 3 and 1 give 75% and 25%. Two candidate paths don't share traffic.

> **Exam trap.** A higher preference wins here. PCE precedence (chapter 47) works the other way: the lowest value is the best.

**Binding SID.** IOS XR allocates it dynamically unless you set `binding-sid mpls <label>`. If two policies ask for the same one, the first installed keeps it. `binding-sid explicit fallback-dynamic` takes a dynamic label when the requested one isn't available; `binding-sid explicit enforce-srlb` keeps the policy down if the label is outside the SRLB.

<!-- section: explicit-dynamic-paths | objectives: 4.3.2 -->
## Explicit and dynamic paths, metrics and constraints

An **explicit** path names the segments. A **dynamic** path states an objective, and the router computes the list from the link-state database.

First requirement: the IGP must hand its topology to SR-TE. Add `distribute link-state` under `router isis` or `router ospf`. The Cisco guide also states that broadcast links aren't supported: make the core interfaces point-to-point.

Requirement: R1 reaches R4 without any RED link, with a manual list as a second choice.

```text
segment-routing
 traffic-eng
  interface GigabitEthernet0/0/0/1
   affinity
    name RED
   !
  !
  affinity-map
   name RED bit-position 23
  !
  segment-list VIA-R3
   index 10 mpls label 16003
   index 20 mpls label 16004
  !
  policy AVOID-RED
   color 200 end-point ipv4 10.0.0.4
   candidate-paths
    preference 200
     dynamic
      metric
       type igp
      !
     !
     constraints
      affinity
       exclude-any
        name RED
       !
      !
     !
    !
    preference 100
     explicit segment-list VIA-R3
```

The interface part belongs on R2 and R4, at the ends of the RED link, and the policy on R1. Give the name the same bit position on every router: the IGP carries the bit, not the name.

| `metric type` | Minimizes | Result from R1 to R4 |
| --- | --- | --- |
| `igp` | Sum of IGP metrics | R1–R2–R4: 20 (against 40) |
| `te` | Sum of TE metrics, set per interface under `traffic-eng` | Depends on the values configured |
| `latency` | Sum of link delays | R1–R3–R4: 6,000 µs (against 18,000 µs) |

Constraints remove links first; the metric then chooses among what is left.

| Constraint | Meaning |
| --- | --- |
| `affinity exclude-any` | No link that has one of these names |
| `affinity include-any` | Only links that have at least one of these names |
| `affinity include-all` | Only links that have all these names |
| `segments protection` | Protected or unprotected adjacency SIDs. The default, `protected-preferred`, is a wish; `protected-only` and `unprotected-only` must be met, or the policy doesn't come up |
| `segments sid-algorithm` | Use the SIDs of one algorithm from 128 to 255 (chapter 49) |
| `bounds cumulative` | A ceiling for the whole path: IGP, TE, latency or hop count |
| `disjoint-path` | Keep away from another policy (chapter 47) |

With `exclude-any` RED, the link R2–R4 disappears. The IGP metric then gives R1–R3–R4, cost 40.

Explicit lists are checked too. If the segments cross a link that breaks the affinity constraint of the candidate path, the list becomes **inactive** and the output gives the reason. Once an entry of a segment list is an `mpls label`, the later entries must be labels too: put `mpls adjacency` entries first.

`metric margin` (absolute or relative) accepts a slightly worse path; `maximum-sid-depth` limits the number of SIDs pushed.

> **Exam trap.** `latency` uses the link delay that the IGP advertises, measured with performance measurement. It doesn't use the IGP or TE metric.

<!-- section: color-steering | objectives: 4.3.1 -->
## Coloring routes and automated steering

A policy that is up attracts no traffic by itself. **Automated steering** is the usual way to fill it: BGP installs a route on a policy when two values match.

1. The **color extended community** of the route equals the color of the policy.
2. The **BGP next hop** of the route equals the endpoint of the policy.

If both match, the route recurses on the binding SID. If one doesn't, the traffic follows the IGP path, without any error.

The egress router usually sets the color, since it knows what each customer bought. On R4 (IOS XR):

```text
extcommunity-set opaque AVOID-RED
  200
end-set
!
route-policy SET-COLOR
  if destination in (203.0.113.0/24) then
    set extcommunity color AVOID-RED
  endif
  pass
end-policy
!
router bgp 64500
 neighbor 10.0.0.1
  remote-as 64500
  address-family ipv4 unicast
   next-hop-self
   route-policy SET-COLOR out
```

`next-hop-self` matters: it gives the route the next hop 10.0.0.4, which is the endpoint of the policy on R1. Toward an eBGP neighbor, IOS XR needs `send-extended-community-ebgp`.

**Several colors on one route.** RFC 9256 prefers the policy with the **numerically highest** color. If that policy isn't up, the next highest color is considered.

**Color-only steering.** The color community carries two flags, the CO bits:

| CO flag | What the head-end looks for |
| --- | --- |
| `00` | Policy with this color **and** endpoint = next hop, otherwise the IGP path |
| `01` | The same, then a policy with this color and a **null endpoint** (0.0.0.0 or ::), then the IGP path |

On IOS XR, write `200 co-flag 01` in the extended community set. A policy with a null endpoint must have an explicit path: a dynamic one has no destination to compute.

<!-- section: on-demand-next-hop | objectives: 4.3.1 -->
## On-demand next hop: a template instead of many policies

One manual policy per egress router and per intent doesn't scale. With **on-demand next hop** (ODN), the head-end holds one template per color:

```text
segment-routing
 traffic-eng
  on-demand color 100
   dynamic
    metric
     type latency
```

When R1 receives a BGP route with color 100 and next hop 10.0.0.4, it creates the policy `srte_c_100_ep_10.0.0.4`. When the last such route is withdrawn, the policy is deleted.

| Template | Who computes |
| --- | --- |
| `on-demand color 100 dynamic` | R1 first; the SR-PCE if the local computation fails |
| `on-demand color 100 dynamic pcep` | The SR-PCE only |

The guide's output shows two candidate paths: preference 200 for the head-end, 100 for the SR-PCE.

> **Exam tip.** ODN creates the policy; automated steering puts the route on it, and works with manual policies too.

<!-- section: other-steering-fallback | objectives: 4.3.1 -->
## Other ways to steer, and what happens when a policy fails

| Method (IOS XR) | Use |
| --- | --- |
| `autoroute include all` in the policy | IGP prefixes behind the endpoint use the policy; no BGP color. `autoroute include ipv4 <prefix>` selects prefixes, with IS-IS only |
| Static route: `10.1.100.0/24 sr-policy <name>` | One prefix, chosen by hand |
| Binding SID | Another node or policy pushes the BSID label |
| Per-flow policy | One color, up to eight **forward classes** (0 to 7), each mapped to another color. The class is set on the ingress interface, from DSCP for example |

In a per-flow policy, forward class 0 is the default class unless another is configured. If the policy behind the default class goes down, the per-flow policy goes down.

**When every candidate path is invalid**, the policy goes down and the traffic falls back to the native SR path of the IGP. Traffic that must avoid RED links would then use them. To prefer loss, add this under the policy or the on-demand color:

```text
  steering
   path-invalidation drop
```

The policy then stays up in the control plane and drops its traffic while no path is valid. A second candidate path without the constraint is still valid: it takes the traffic, over RED links if they are shorter.

<!-- section: verify-troubleshoot | objectives: 4.3.1, 4.3.2 -->
## Verifying and finding the fault

Excerpt for the policy of our case:

```text
RP/0/RP0/CPU0:R1# show segment-routing traffic-eng policy color 200

SR-TE policy database
---------------------

Color: 200, End-point: 10.0.0.4
  Name: srte_c_200_ep_10.0.0.4
  Status:
    Admin: up  Operational: up for 00:03:52
  Candidate-paths:
    Preference: 200 (configuration) (active)
      Name: AVOID-RED
      Dynamic (valid)
        Metric Type: IGP, Path Accumulated Metric: 40
          16003 [Prefix-SID, 10.0.0.3]
          16004 [Prefix-SID, 10.0.0.4]
  Attributes:
    Binding SID: 24036
    Steering BGP disabled: no
    Invalidation drop enabled: no
```

A metric of 40 and not 20 shows that the constraint works. Then look at the route: for a steered route, `show bgp` displays the color next to the next hop, the BSID, and a line such as `SR policy color 200, up, registered, bsid 24036`. In `show cef`, the route points to the BSID label.

| Evidence | Cause | Fix |
| --- | --- | --- |
| Policy up, route without `Color` in `show bgp` | Color not set, or removed on the way | Set it at the egress; send extended communities on eBGP |
| Route colored, no policy with that color | No policy and no template for this color | Add the policy or `on-demand color` |
| Route colored, policy up, endpoint 10.0.0.4, next hop 198.51.100.2 | Next hop differs from the endpoint | `next-hop-self` on the egress |
| `Inactive Reason: ... failed to satisfy affinity exclude-any` | The explicit list crosses a forbidden link | Change the list or the constraint |
| No dynamic path valid, IGP adjacencies fine | Topology not given to SR-TE | `distribute link-state` |

<!-- section: ios-xe-steering | objectives: 4.3.1, 4.3.2 -->
## The same functions on IOS XE

The IOS XE guide shows two generations. The older one uses MPLS-TE tunnels: a route map matches a community and applies `set attribute-set`, which points to `mpls traffic-eng lsp attributes`; an automatic tunnel is created. The newer one looks like IOS XR:

```text
route-map SET-COLOR permit 10
 match ip address prefix-list CUSTOMERS
 set extcommunity color 100
!
segment-routing traffic-eng
 on-demand color 100
  authorized
  candidate-paths
   preference 2
```

This is the frame only: the path goes under the preference. Three differences:

- The neighbor needs `send-community extended` (or `both`): without it, the color isn't sent.
- `set extcommunity color` replaces an existing color unless you add `additive`.
- With several colors, IOS XE uses the highest; if its policy isn't available, the route uses the normal path. It doesn't try the next color as RFC 9256 describes.

<!-- section: key-points -->
## Key points

- A policy is head-end, color, endpoint. The valid candidate path with the highest preference is active; weights share traffic between the segment lists of that path only.
- Dynamic paths need `distribute link-state`. Constraints remove links, then the metric (`igp`, `te`, `latency`) chooses.
- Automated steering needs the color **and** next hop = endpoint. Otherwise the route stays on the IGP path, silently.
- ODN creates a policy from a template; `dynamic pcep` leaves the computation to the SR-PCE only.
- An invalid policy falls back to the IGP path unless `path-invalidation drop` is configured.
