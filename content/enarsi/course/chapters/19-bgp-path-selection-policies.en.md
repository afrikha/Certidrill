BGP has no metric: it picks one best path per prefix by comparing attributes in a fixed order, and you steer it by changing those attributes or by filtering what is received and sent. ENARSI questions show a policy and an output, then ask which path wins, why a prefix is missing, or why a policy has no effect. This chapter covers path attributes, the best-path algorithm, path manipulation and inbound and outbound filtering on IOS XE.

Topology for the chapter: R1 (AS 65001) is the border router of the enterprise. It peers with R4 (AS 65002, 192.0.2.2, router ID 10.255.0.4) and R5 (AS 65003, 198.51.100.2, router ID 10.255.0.5). Both providers advertise 203.0.113.0/24, originated by AS 65010.

<!-- section: bgp-path-attributes | objectives: 1.11.3 -->
## Path attributes

| Category | Attributes | Behavior |
| --- | --- | --- |
| Well-known mandatory | ORIGIN, AS_PATH, NEXT_HOP | In every UPDATE, recognized by every implementation |
| Well-known discretionary | ATOMIC_AGGREGATE | Recognized by all, not always present |
| Well-known, iBGP only | LOCAL_PREF | Required in updates to iBGP peers, never sent to eBGP peers (RFC 4271) |
| Optional transitive | COMMUNITY, AGGREGATOR | Passed on even by a router that does not use them |
| Optional non-transitive | MED (MULTI_EXIT_DISC), ORIGINATOR_ID, CLUSTER_LIST | Not passed beyond the next AS (MED) or used inside the AS (RR attributes) |
| Cisco only, not sent | Weight | Local to the router where it is set |

| Value | Default | Wins | Scope |
| --- | --- | --- | --- |
| Weight | 32768 for locally originated routes, 0 for learned routes (range 0 to 65535) | Highest | The router only |
| LOCAL_PREF | 100 (`bgp default local-preference`) | Highest | The whole AS |
| AS_PATH length | Number of ASNs (an AS_SET counts as 1) | Shortest | Propagated |
| ORIGIN | `i` IGP (`network`), `e` EGP, `?` incomplete (redistribution) | IGP, then EGP, then incomplete | Propagated |
| MED | Missing MED treated as 0 | Lowest | Neighbor AS to your AS only |

<!-- section: bgp-best-path | objectives: 1.11.3 -->
## The best-path algorithm

Before comparing anything, the router ignores paths whose next hop is inaccessible, eBGP paths that contain its own AS, paths denied by policy, received-only paths stored by soft reconfiguration, and, if synchronization is enabled, unsynchronized iBGP paths. The remaining paths are compared in this order, and the first difference decides:

| Step | Prefer | Notes and modifiers |
| --- | --- | --- |
| 1 | Highest weight | `neighbor ... weight`, route map `set weight` |
| 2 | Highest LOCAL_PREF | Route map `set local-preference`, `bgp default local-preference` |
| 3 | Locally originated | `network` or `redistribute` preferred over `aggregate-address` |
| 4 | Shortest AS_PATH | Skipped with `bgp bestpath as-path ignore` |
| 5 | Lowest ORIGIN | IGP, then EGP, then incomplete |
| 6 | Lowest MED | Only between paths from the same neighboring AS, unless `bgp always-compare-med`; `bgp bestpath med missing-as-worst` treats a missing MED as the worst value |
| 7 | eBGP over iBGP | |
| 8 | Lowest IGP metric to the next hop | |
| 9 | Multipath decision | `maximum-paths` installs several equal paths; one is still marked best |
| 10 | Oldest eBGP path | Skipped with `bgp bestpath compare-routerid` |
| 11 | Lowest router ID of the sender | ORIGINATOR_ID replaces it for reflected routes |
| 12 | Shortest CLUSTER_LIST | Route reflection only |
| 13 | Lowest neighbor address | |

> **Exam trap.** MED is not compared between paths from different neighboring ASs by default. Two paths to 203.0.113.0/24 from AS 65002 (MED 50) and AS 65003 (MED 10) go to the next step; MED does not decide.

> **Exam tip.** Steps 1 and 2 are the tools for **outbound** traffic (which exit your routers use). AS_PATH prepending and MED, set on updates you send, are the tools for **inbound** traffic (which entry other ASs use).

<!-- section: bgp-reading-paths | objectives: 1.11.3 -->
## Reading the paths of a prefix

```text
R1# show ip bgp 203.0.113.0
BGP routing table entry for 203.0.113.0/24, version 9
Paths: (2 available, best #2)
  Advertised to update-groups:
     1
  65003 65010
    198.51.100.2 from 198.51.100.2 (10.255.0.5)
      Origin IGP, metric 0, localpref 100, valid, external
  65002 65010
    192.0.2.2 from 192.0.2.2 (10.255.0.4)
      Origin IGP, metric 0, localpref 200, valid, external, best
```

| Line | Reading |
| --- | --- |
| `65002 65010` | AS_PATH, nearest AS first; 65010 originated the prefix |
| `192.0.2.2 from 192.0.2.2 (10.255.0.4)` | Next hop, neighbor that sent the path, router ID of that neighbor |
| `metric 0` | MED |
| `localpref 200` | Set by an inbound policy on R1: this is why path 2 wins at step 2 |
| `external` / `internal` | eBGP or iBGP path (step 7) |

Both AS_PATHs have two ASNs and the same origin: without the policy, the tie would reach the oldest-path step.

<!-- section: bgp-path-manipulation | objectives: 1.11.5 -->
## Path manipulation

| Goal | Tool | Where and direction |
| --- | --- | --- |
| One router prefers an exit | Weight | Inbound, on that router |
| The whole AS prefers an exit | LOCAL_PREF | Inbound route map on the border router; iBGP carries it |
| Other ASs avoid an entry | AS_PATH prepend (`set as-path prepend 65001 65001`) | Outbound route map to that provider |
| One neighboring AS chooses between two of your links | MED (`set metric`) | Outbound, towards that AS on both links |
| Tag routes for a policy elsewhere | Communities (`set community`) | Outbound or inbound, plus `send-community` |

Prefer R4 for 203.0.113.0/24 only, for every router in AS 65001:

```text
R1(config)# ip prefix-list P-PREFER seq 5 permit 203.0.113.0/24
R1(config)# route-map FROM-R4 permit 10
R1(config-route-map)# match ip address prefix-list P-PREFER
R1(config-route-map)# set local-preference 200
R1(config-route-map)# route-map FROM-R4 permit 20
R1(config-route-map)# exit
R1(config)# router bgp 65001
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor 192.0.2.2 route-map FROM-R4 in
R1(config-router-af)# end
R1# clear ip bgp 192.0.2.2 soft in
```

Clause 20 has no `match`: it permits every other route unchanged. Without it, the implicit deny at the end of the route map drops every other prefix from R4.

Make the enterprise less attractive through R5:

```text
R1(config)# route-map TO-R5 permit 10
R1(config-route-map)# set as-path prepend 65001 65001
R1(config-route-map)# exit
R1(config)# router bgp 65001
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor 198.51.100.2 route-map TO-R5 out
```

**Communities** are 32-bit tags, displayed as AA:NN with `ip bgp-community new-format` (otherwise as one decimal number: 6553620 is 100:20). They are not sent by default: `neighbor ... send-community` is required on every router that must pass them on. `set community 65001:100` replaces existing communities; add `additive` to keep them. Match them with `ip community-list 1 permit 65001:100` and `match community 1`.

| Well-known community | Effect on the receiving router |
| --- | --- |
| `no-export` | Do not advertise to eBGP peers |
| `no-advertise` | Do not advertise to any peer |
| `local-as` | Do not advertise outside the local AS (confederation sub-AS) |
| `internet` | Advertise normally |

> **Exam trap.** LOCAL_PREF set in an **outbound** route map to an eBGP neighbor has no effect: LOCAL_PREF is never sent to eBGP peers. MED sent to a neighbor is not passed to a third AS.

<!-- section: bgp-route-filtering | objectives: 1.11.5 -->
## Inbound and outbound filtering

| Filter | Matches | Applied with |
| --- | --- | --- |
| Prefix list | Prefix and length | `neighbor ... prefix-list NAME {in \| out}` |
| Distribute list | ACL on the prefix | `neighbor ... distribute-list acl {in \| out}` |
| Filter list | AS_PATH regular expression | `ip as-path access-list n {permit \| deny} regex`, `neighbor ... filter-list n {in \| out}` |
| Route map | Any `match`, can also `set` | `neighbor ... route-map NAME {in \| out}` |

Prefix list syntax: `ip prefix-list NAME [seq n] {permit | deny} network/len [ge x] [le y]`. Sequence numbers default to increments of 5, the first matching entry wins, and an unmatched prefix is denied.

| Entry | Matches |
| --- | --- |
| `permit 10.20.0.0/16` | Exactly 10.20.0.0/16 |
| `permit 10.20.0.0/16 le 24` | 10.20.0.0/16 and its subnets up to /24 |
| `permit 10.20.0.0/16 ge 24` | Subnets of 10.20.0.0/16 from /24 to /32 (`ge` alone runs up to 32) |
| `permit 10.20.0.0/16 ge 24 le 28` | Subnets of 10.20.0.0/16 from /24 to /28, not the /16 itself |
| `permit 0.0.0.0/0` | The default route only |
| `permit 0.0.0.0/0 le 32` | Every prefix |

AS_PATH regular expressions:

| Expression | Matches |
| --- | --- |
| `^$` | Routes originated in the local AS (empty AS_PATH): the classic outbound filter that stops the enterprise from becoming a transit AS |
| `^65002_` | Routes received from AS 65002 |
| `_65010$` | Routes originated by AS 65010 |
| `_65010_` | Routes that passed through AS 65010 |
| `.*` | Any AS_PATH |

`_` matches a space, the start or end of the string, or a comma or brace. Test an expression before applying it with `show ip bgp regexp ^65002_`.

```text
R1(config)# ip as-path access-list 1 permit ^$
R1(config)# router bgp 65001
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor 192.0.2.2 filter-list 1 out
R1(config-router-af)# neighbor 198.51.100.2 filter-list 1 out
```

<!-- section: bgp-policy-troubleshooting | objectives: 1.11.3, 1.11.5 -->
## Troubleshooting policies

| Command | Shows |
| --- | --- |
| `show ip bgp neighbors 192.0.2.2 routes` | Paths accepted from the neighbor after inbound policy |
| `show ip bgp neighbors 192.0.2.2 received-routes` | Paths received before policy (needs `soft-reconfiguration inbound`) |
| `show ip bgp neighbors 192.0.2.2 advertised-routes` | Paths sent after outbound policy |
| `show ip bgp regexp` / `show ip bgp prefix-list` | Paths that a regex or prefix list would match |

| Symptom | Likely cause |
| --- | --- |
| Policy configured, nothing changed | No soft reset: `clear ip bgp ... soft in` or `soft out` |
| Every prefix from a neighbor disappeared | Route map without a final permit clause |
| Communities lost at the next router | `send-community` missing on the sender |
| MED ignored | Paths from different neighboring ASs |
| Weight works on one router only | Weight is local: use LOCAL_PREF |
| iBGP route not in the routing table | A route with a lower AD wins (eBGP 20, iBGP and local 200); `network ... backdoor` lowers an eBGP route's preference |

<!-- section: key-points -->
## Key points

- Mandatory: ORIGIN, AS_PATH, NEXT_HOP. LOCAL_PREF only inside the AS; MED optional non-transitive; communities optional transitive.
- Best path: weight, LOCAL_PREF, locally originated, AS_PATH, origin, MED, eBGP over iBGP, IGP metric, multipath, oldest eBGP, router ID, cluster list, neighbor address.
- Highest weight and LOCAL_PREF, shortest AS_PATH, lowest origin and MED.
- MED is compared only within one neighboring AS by default; a missing MED counts as 0.
- Outbound traffic: weight, LOCAL_PREF (inbound policy). Inbound traffic: prepend, MED (outbound policy).
- Communities need `send-community`; `additive` keeps existing ones; `no-export` stops at the AS boundary.
- Filters: prefix list, distribute list, filter list (regex), route map; every one ends with an implicit deny.
- `^$` outbound stops transit; `show ip bgp regexp` tests a regex.
- A new policy needs `clear ip bgp ... soft in|out`.
