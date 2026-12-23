Chapter 15 follows a BGP route through its gates and finds the one that is closed. In this chapter, the closed gate is a policy, or the policy is open and the traffic still takes the wrong link. The chapter treats filters first (exam objective 3.4.1), then steering (3.4.2). The rules of RPL are in chapter 32, expressions and communities in chapter 35, the customer's view in chapter 16.

The case: AS 64496 is a provider. R1 and R2 run IOS XR and have an iBGP session. R1 is connected to AS 64500, R2 to AS 64501. Both neighbors offer 203.0.113.0/24, which AS 64510 originates.

<!-- section: where-lost | objectives: 3.4.1 -->
## Prove that the policy did it

A prefix can be missing because it never came, or because the policy refused it. Compare the two sides of the policy.

| Question | Command on IOS XR |
| --- | --- |
| What did the neighbor send? | `show bgp neighbors 192.0.2.2 received routes`, if the router stores the routes before the policy |
| What did my policy accept? | `show bgp neighbors 192.0.2.2 routes` |
| What do I send, after the outbound policy? | `show bgp advertised neighbor 192.0.2.2 summary` |
| Which policy acts, and where? | `show rpl route-policy NAME attachpoints` |
| What does it contain, sets included? | `show rpl route-policy NAME detail` |

To store the received routes, configure `soft-reconfiguration inbound always` for the neighbor. The keyword `always` counts: without it, a router whose neighbor supports route refresh doesn't keep the copy. The price is memory. On IOS XE, a stored path marked `received-only` is one that the inbound policy refused.

After a change, the two systems behave differently:

| System | After the commit or the command |
| --- | --- |
| IOS XR | A soft reset starts by itself, unless `bgp auto-policy-soft-reset disable` is configured |
| IOS XE | Nothing until `clear ip bgp 192.0.2.2 soft in` or `soft out` |

There is one exception on IOS XR. If the neighbor doesn't support route refresh and the router stored nothing, the old routes can't be read again. A log message asks for a hard reset.

> **Exam trap.** "The policy is right, but the old routes are still there" points to the missing soft reset on IOS XE. On IOS XR, look first for a policy that isn't the attached one.

<!-- section: filter-content | objectives: 3.4.1 -->
## Filters that say something else

R1 should prefer one prefix of AS 64500 and accept the rest. After the commit, only one prefix is left.

```text
route-policy FROM-500
  if destination in (203.0.113.0/24) then
    set local-preference 200
  endif
end-policy
```

The policy never accepts the others. `else` with `pass`, or `pass` as the last line, repairs it. With a route map on IOS XE, the fault is the missing `permit` entry at the end.

The next policy should refuse private prefixes from a customer. A route for 10.8.0.0/16 enters all the same:

```text
route-policy FROM-CUST
  if community matches-any (64496:120) then
    set local-preference 120
    done
  endif
  if destination in (10.0.0.0/8 le 32) then
    drop
  endif
  pass
end-policy
```

The customer put 64496:120 on it. The first block accepts the route and `done` ends the policy before the filter. **Refusals come first, preferences afterwards.**

| Symptom | Line to look for | Repair |
| --- | --- | --- |
| All the routes of the neighbor are gone | An `if` without a final `pass` | Accept the rest explicitly |
| Everything passes, the filter included | A `set` or `pass` in front, then `done` | Move the `drop` to the top |
| The /24 passes, its /25 don't, or the reverse | Length in the prefix set: no `le`, `ge` or `eq` | Write the range (chapter 34) |
| Routes of the wrong origin pass | `passes-through` or `_64510_` instead of `originates-from` or `_64510$` | Test the origin |
| A customer that prepends disappears | `as-path length`, `exact`, or `^[0-9]+$` | `unique-length`, or no `exact` |
| Routes with one of two communities are refused | `matches-every` instead of `matches-any` | Change the operator |
| Correct on R1, wrong on R2 | A set with the same name but another content | Compare the two with `detail` |

> **Exam trap.** A named set that is missing doesn't let everything pass: IOS XR refuses the attachment. An **empty** prefix set is accepted, and `destination in` this set is false for every route.

<!-- section: outbound-filter | objectives: 3.4.1 -->
## Filters towards the neighbors

What a provider announces depends on where it learned the route. Customer routes go to everybody, and the routes of peers and transit providers go to customers only. A filter by prefix needs a change for each new customer. A mark set at the entrance doesn't:

```text
route-policy TO-PEER
  if community matches-any (64496:1000) then
    pass
  elseif as-path is-local then
    pass
  else
    drop
  endif
end-policy
```

The inbound policy of every customer adds 64496:1000. The peers receive the marked routes and the local ones.

| Symptom | Cause |
| --- | --- |
| Routes of AS 64500 are announced to AS 64501 | The peers' inbound policy also adds the mark, or doesn't delete it when a peer sends it |
| Customers of R2 are missing at the peers of R1 | R2's inbound policy doesn't add the mark, or an IOS XE router on the iBGP path doesn't send communities |
| Only the local prefixes reach the peers | The customers' policy sets another community later, without `additive` |
| Customers with an AS number are missing, local prefixes pass | `as-path is-local` (or `^$`) alone: it doesn't cover customers that have their own AS |
| A customer asks for a low local preference, and the peers lose its route | A path learned from a peer is now the best one, and it has no mark. Only the best path is announced |

`^$` is the right outbound filter for a company that announces its own prefixes. For a provider, it hides every BGP customer.

An announcement can also depend on another route. On IOS XE, `neighbor 198.51.100.2 advertise-map OURS exist-map TRACK` announces the prefixes of OURS while the prefix of TRACK is in the BGP table. A backup link needs the opposite, `non-exist-map`: announce while the tracked prefix is absent.

Chapter 17 covers the policies that use the result of RPKI origin validation.

<!-- section: outbound-traffic | objectives: 3.4.2 -->
## Steering the traffic that leaves

Traffic that leaves AS 64496 follows the best path of its own routers. R1 and R2 both have two paths to 203.0.113.0/24:

| Path | Local preference | AS path | MED | Learned |
| --- | --- | --- | --- | --- |
| Through AS 64500 | 100 | `64500 64510` | 50 | eBGP on R1, iBGP on R2 |
| Through AS 64501 | 100 | `64501 64510` | 10 | iBGP on R1, eBGP on R2 |

Follow the comparison: weight, local preference, AS path length and origin are equal. MED isn't compared, because the neighboring AS numbers differ. The next step prefers eBGP to iBGP. R1 therefore leaves through AS 64500 and R2 through AS 64501.

Requirement: all the traffic for this prefix leaves through AS 64501.

| Proposal | Result |
| --- | --- |
| Lower MED from AS 64501 | It is already lower, and it isn't compared |
| `set weight 500` in R2's inbound policy | R2 only: the weight stays on the router, and R1 still uses AS 64500 |
| `bgp bestpath med always` on R1 and R2 | Works here, but changes the choice for every prefix |
| **`set local-preference 200` in R2's inbound policy** | Works: iBGP carries the value to R1, and it is compared before the AS path |
| `set local-preference 200` in R2's outbound policy to AS 64501 | Useless: the attribute isn't sent to an eBGP neighbor |

```text
route-policy FROM-501
  if destination in (203.0.113.0/24) then
    set local-preference 200
  else
    pass
  endif
end-policy
!
router bgp 64496
 neighbor 192.0.2.6
  address-family ipv4 unicast
   route-policy FROM-501 in
```

After the change, R1 also prefers R2's path, although its own is an eBGP path. R1 stops announcing its path to R2, because BGP announces the best path only. A single path in R2's table is then normal, not a fault.

> **Exam trap.** Local preference works in the whole AS, weight on one router. When R1 and R2 disagree after a change, look for a weight, or for the path that never reached the other router.

<!-- section: inbound-traffic | objectives: 3.4.2 -->
## Steering the traffic that comes in

The other networks decide by which link they enter. AS 64496 announces 198.51.100.0/24 to both neighbors and wants the traffic to enter through AS 64501.

| Tool in the outbound policy to AS 64500 | Works if | Fails if |
| --- | --- | --- |
| `prepend as-path 64496 2` | The remote networks compare the AS path length | AS 64500 has a higher local preference for the direct path |
| `set med 100` | The two links go to the **same** AS | Here: two different neighbors |
| A community of AS 64500 for a low preference | AS 64500 offers this service | `send-community-ebgp` is missing on R1 |
| Announcing the prefix to AS 64501 only | Always | The link to AS 64501 fails: no backup |

Count the numbers. With `prepend as-path 64496 2`, AS 64500 receives `64496 64496 64496`: the two added numbers and the one that every eBGP announcement contains. Through AS 64501, it sees `64501 64496`, length 2. With equal local preferences, it now uses AS 64501.

> **Exam trap.** Prepending goes in the outbound policy of the link that must be **avoided**, with your own AS number. Another network's number could make that network refuse the route, since it would see itself in the path.

Policies in the two directions are independent. A local preference moves the traffic that leaves, a prepend moves the traffic that enters, and neither corrects the other. Different links for the two directions aren't a fault, unless a firewall or a requirement asks for symmetry.

<!-- section: steering-faults | objectives: 3.4.2 -->
## When the steering has no effect

`show bgp ipv4 unicast 203.0.113.0/24 bestpath-compare` on IOS XR says why each path lost, for example `Higher IGP metric than best path`. Read this reason before you change an attribute: a change to a step that comes **after** the deciding step does nothing.

| Order | Step | Tool in a policy |
| --- | --- | --- |
| 1 | Usable path, reachable next hop | None: repair the next hop (chapter 15) |
| 2 | Highest weight | `set weight`, inbound |
| 3 | Highest local preference | `set local-preference` |
| 4 | Local route | – |
| 5 | Shortest AS path | `prepend as-path` |
| 6 | Lowest origin: IGP, EGP, incomplete | `set origin` |
| 7 | Lowest MED, same neighboring AS | `set med` |
| 8 | eBGP before iBGP | – |
| 9 | Lowest IGP metric to the next hop | – |

If two external paths are still equal, IOS XR keeps the one that is already best. The router ID decides between them only with `bgp bestpath compare-routerid`.

| Symptom | Cause |
| --- | --- |
| The preferred path isn't chosen, although its local preference is 200 | Its next hop is unreachable, or the other path has a weight |
| The local preference is always 100 | The `if` is false: prefix length, community lost, or a value set earlier in the same policy and tested afterwards |
| The local preference is 200 on R2 and absent on R1 | R2's path isn't best on R2, so it isn't sent |
| BGP shows the new best path, the traffic doesn't move | A longer prefix exists on the other link: the routing table chooses the longest match first |
| Only one half of the routers changed | The policy uses the weight, or the MED with different neighbors |
| A prepend is visible, the entry is unchanged | The neighbor's local preference decides |

A good change names the prefixes, keeps the other path as a backup, and can be removed in one commit. Check the capacity of the new exit first.

<!-- section: key-points -->
## Key points

- Compare the routes before and after the policy; on IOS XR, `soft-reconfiguration inbound always` keeps the first list.
- IOS XR applies a changed policy by itself; IOS XE needs a soft reset.
- Refusals first, preferences next, final acceptance last. A `done` above a filter disables it.
- Mark customer routes at the entrance and filter on the mark at the exit; `^$` alone hides BGP customers.
- Leaving traffic: local preference for the AS, weight for one router. MED isn't compared between different neighbors by default.
- Entering traffic: prepend, MED (same AS), community. The neighbor's local preference comes first.
- An attribute has no effect if an earlier step decides, and no attribute beats a longer prefix.
