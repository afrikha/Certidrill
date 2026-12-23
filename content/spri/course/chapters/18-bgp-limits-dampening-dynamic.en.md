A provider's edge router accepts routes and sessions from networks that it doesn't control. This chapter covers three protections: a limit on the number of prefixes (1.5.f), a penalty for routes that flap (1.5.g), and a controlled way to accept peers that aren't configured one by one (1.5.h). Each protection can also cause an outage, and the exam verb is "Troubleshoot".

Situation used below: provider AS 64500, customer AS 64497. R1 runs IOS XR, R2 runs IOS XE.

<!-- section: three-protections | objectives: 1.5.6, 1.5.7, 1.5.8 -->
## Three risks, three tools

| Risk | Tool | Acts on | Doesn't |
| --- | --- | --- | --- |
| A customer leaks the full Internet table | Maximum prefix | The number of prefixes received from one neighbor, per address family | Choose the legitimate prefixes: a filter does (chapter 37) |
| One prefix appears and disappears all day | Route dampening | One unstable route | Close the session, or repair the link that flaps |
| Hundreds of similar peers to configure | Dynamic neighbors | Sessions opened from an address range | Filter the routes that these peers send |

Read the scope first. **All** the routes of one neighbor lost together point to the session, so to the maximum prefix. **One** route missing while the session is up points to a filter or to dampening. **No** neighbor at all for a new site points to the dynamic neighbor range or its limits.

<!-- section: maximum-prefix | objectives: 1.5.6 -->
## Maximum prefix: what happens at the limit

The router counts the prefixes received from a neighbor in one address family. A warning is logged at a threshold, 75 % of the limit unless you set another one. Above the limit, the default action is to end the session: the router sends a Cease NOTIFICATION, whose subcode 1 means "Maximum Number of Prefixes Reached" (RFC 4486).

| Option | IOS XR | IOS XE | Result above the limit |
| --- | --- | --- | --- |
| None | `maximum-prefix 1000` | `neighbor 192.0.2.6 maximum-prefix 1000` | Session closed until an operator clears it |
| Restart | `maximum-prefix 1000 80 restart 30` | `... maximum-prefix 1000 80 restart 30` | Session closed, then tried again after 30 **minutes** |
| Warning | `maximum-prefix 1000 80 warning-only` | `... maximum-prefix 1000 80 warning-only` | A log message only; every prefix is accepted |
| Discard | `maximum-prefix 1000 discard-extra-paths` | `... maximum-prefix 1000 discard-extra` | Session kept; the excess prefixes are dropped |

On IOS XR, the command belongs to the address family of the neighbor:

```text
RP/0/RP0/CPU0:R1(config)# router bgp 64500
RP/0/RP0/CPU0:R1(config-bgp)# neighbor 192.0.2.6
RP/0/RP0/CPU0:R1(config-bgp-nbr)# remote-as 64497
RP/0/RP0/CPU0:R1(config-bgp-nbr)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# route-policy CUST-IN in
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# route-policy CUST-OUT out
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# maximum-prefix 1000 80 restart 30
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# commit
```

The warning comes when the count passes 800 prefixes. Without the two policies, an eBGP neighbor on IOS XR exchanges nothing (chapter 15).

IOS XR applies no default limit since release 7.3.1: configure one.

> **Exam trap.** `warning-only` protects nothing: it reports. If the requirement says "the router must not store more than 1,000 routes, and the session must stay up", the answer is the discard option.

**The price of discarding.** You don't choose which prefixes are dropped, and Cisco warns that routing loops are possible. If you lower the limit on IOS XR, the router deletes prefixes, again without letting you choose. On both systems, the option can't be combined with inbound soft reconfiguration.

<!-- section: maximum-prefix-faults | objectives: 1.5.6 -->
## Troubleshoot a session closed by the limit

R2 (IOS XE) lost a customer (limit 10, threshold 80 %). Its log shows:

```text
%BGP-4-MAXPFX: Number of prefixes received from 192.0.2.6 (afi 0) reaches 9, max 10
%BGP-3-MAXPFXEXCEED: Number of prefixes received from 192.0.2.6 (afi 0): 11 exceeds limit 10
%BGP-3-NOTIFICATION: sent to neighbor 192.0.2.6 6/1 (Maximum Number of Prefixes Reached)
%BGP-5-ADJCHANGE: neighbor 192.0.2.6 Down Peer over prefix limit
```

`show ip bgp summary` then displays `Idle (PfxCt)` for this neighbor. This state decides: plain `Idle` or `Active` has other causes, such as the address, the AS number or authentication (chapter 17).

Work in this order:

1. **Are the prefixes legitimate?** The customer leaked routes, or simply grew.
2. **Correct the cause**: the customer fixes its filter, or you raise the limit.
3. **Then clear** the session: `clear bgp` on IOS XR, `clear ip bgp 192.0.2.6` on IOS XE.

| Symptom | Cause | Fix |
| --- | --- | --- |
| The session returns after `clear`, then falls again | The neighbor still sends too many prefixes | Filter at the source or raise the limit before clearing |
| The session goes down every 30 minutes | `restart 30`, and the leak continues | Same |
| The session stays down after the customer's fix | No `restart` option | Clear the session |
| Session up, some customer prefixes missing, "discard" in the neighbor output | More prefixes than the limit | Raise the limit, or reduce the number sent |
| On IOS XE, prefixes still missing after the neighbor withdrew the excess | Discarded prefixes aren't recovered by themselves | Soft clear of the neighbor |

On IOS XR, `show bgp neighbor` tells which option is active, here with `maximum-prefix 1000 discard-extra-paths`:

```text
RP/0/RP0/CPU0:R1# show bgp neighbor 192.0.2.6
BGP neighbor is 192.0.2.6
Maximum prefixes allowed 1000 (discard-extra-paths)
Threshold for warning message 75%
```

<!-- section: dampening | objectives: 1.5.7 -->
## Route dampening: penalty, suppression, reuse

A flap is a route that goes away and comes back. Dampening gives the route a **penalty** at each flap and stops using and advertising it while the penalty is too high. It is disabled unless you configure it.

| Term | Meaning | Value documented for both systems when `bgp dampening` has no argument |
| --- | --- | --- |
| Penalty | Added at each flap, and cumulative | 1000 per flap |
| Suppress limit | Above it, the route is suppressed | 2000 |
| Half-life | Time in which the penalty is divided by two | 15 minutes |
| Reuse limit | Below it, the route is used and advertised again | 750 |
| Maximum suppress time | Longest suppression | Four times the half-life: 60 minutes |

After a first flap, the route is in **history state**: it has a penalty but isn't suppressed. At half of the reuse limit, the router forgets the penalty.

**Calculation.** A route flaps three times in a few seconds, then becomes stable. The penalty is 3000, above 2000: the route is suppressed.

| Minutes since the last flap | Penalty | State |
| --- | --- | --- |
| 0 | 3000 | Suppressed |
| 15 | 1500 | Suppressed: below 2000, but not yet below 750 |
| 30 | 750 | At the reuse limit: released just after |

> **Exam trap.** A suppressed route doesn't return when its penalty falls below the **suppress** limit, but below the **reuse** limit.

The arguments are positional: half-life, reuse, suppress, maximum suppress time. If you give the reuse value, give all of them. IOS XR (enter it in the address family of the BGP process, not under a neighbor):

```text
RP/0/RP0/CPU0:R1(config)# router bgp 64500
RP/0/RP0/CPU0:R1(config-bgp)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-bgp-af)# bgp dampening 30 1500 10000 120
RP/0/RP0/CPU0:R1(config-bgp-af)# commit
```

Instead of numbers, `bgp dampening route-policy NAME` (IOS XR) or `bgp dampening route-map NAME` (IOS XE) applies different values to different prefixes. In the IOS XR policy, the last `set dampening` that the route meets takes effect. `pass` or `done` without any `set dampening` applies the default values; only `drop` exempts the route.

<!-- section: dampening-faults | objectives: 1.5.7 -->
## Troubleshoot dampening

Symptom: a customer repaired its network 10 minutes ago, the session is Established, and 203.0.113.0/24 is still not used by R1. The customer's other prefixes work.

| Question | IOS XR | IOS XE |
| --- | --- | --- |
| Which routes are suppressed, and for how long? | `show bgp dampened-paths` | `show ip bgp dampening dampened-paths` |
| Which routes flap? | `show bgp flap-statistics` | `show ip bgp dampening flap-statistics` |
| Release a route now | `clear bgp ipv4 unicast dampening` | `clear ip bgp dampening`, then the prefix and its mask |

If the prefix is in the first list, dampening explains the outage. Clear it **after** the link is stable. Empty flap statistics: check that dampening is enabled, because the router keeps none without it.

What dampening doesn't punish:

- **A session reset.** When the BGP session itself goes down, its routes are withdrawn, but no penalty is applied.
- **Routes learned by iBGP.** The IOS XE guide says that external routes learned by iBGP aren't dampened, and RFC 2439 forbids it: inconsistent iBGP routes create loops. Dampen where the route enters by eBGP.

**Is it still a good idea?** One event in a well-connected network can produce several updates for one prefix, so a limit of 2000 also punishes normal convergence. RFC 7196 calls it too aggressive and recommends at least 6,000, or 12,000 for a conservative choice.

A higher limit must stay reachable. The penalty has a ceiling: reuse × 2^(maximum suppress time ÷ half-life). With the default values, it is 750 × 2⁴ = 12,000, and IOS XE displays it as `Max suppress penalty` in `show ip bgp dampening parameters`. A suppress limit of 12,000 with these values would never be exceeded: change the other parameters too.

<!-- section: dynamic-neighbors | objectives: 1.5.8 -->
## Dynamic neighbors: listen to a range

The router accepts sessions from any address of a prefix, with one configuration. It only **listens**: the remote peer opens the TCP session, and needs an ordinary `neighbor` statement toward the listening router.

IOS XR gives a prefix to the `neighbor` command:

```text
RP/0/RP0/CPU0:R1(config)# router bgp 64500
RP/0/RP0/CPU0:R1(config-bgp)# as-list SITES
RP/0/RP0/CPU0:R1(config-bgp-as-list)# 64501
RP/0/RP0/CPU0:R1(config-bgp-as-list)# 64502
RP/0/RP0/CPU0:R1(config-bgp-as-list)# exit
RP/0/RP0/CPU0:R1(config-bgp)# neighbor 10.20.0.0/24
RP/0/RP0/CPU0:R1(config-bgp-nbr)# remote-as-list SITES
RP/0/RP0/CPU0:R1(config-bgp-nbr)# maximum-peers 50
RP/0/RP0/CPU0:R1(config-bgp-nbr)# idle-watch-time 120
RP/0/RP0/CPU0:R1(config-bgp-nbr)# address-family ipv4 unicast
```

IOS XE uses a peer group and a listen range:

```text
R2(config)# router bgp 64500
R2(config-router)# bgp listen limit 50
R2(config-router)# bgp listen range 10.20.0.0/24 peer-group SITES
R2(config-router)# neighbor SITES peer-group
R2(config-router)# neighbor SITES remote-as 64501 alternate-as 64502
R2(config-router)# address-family ipv4 unicast
R2(config-router-af)# neighbor SITES activate
```

| Control | IOS XR | IOS XE |
| --- | --- | --- |
| Accepted AS numbers | `remote-as`, or `remote-as-list` with an `as-list` | `remote-as` plus up to five `alternate-as` numbers |
| Number of peers | `maximum-peers`, for the range | `bgp listen limit`, for the router: 100 if not configured |
| Idle sessions | `idle-watch-time`, in seconds: the idle TCP session is removed | A peer that goes down disappears, unless the range is `persistent` |
| Exclude one address | Narrow or split the range | `bgp listen block 10.20.0.99` |

Any host of the range can try to connect. Keep it narrow, limit the AS numbers and the count, and add authentication (chapter 17). On IOS XR, eBGP peers of a range also need their route policies.

<!-- section: dynamic-neighbor-faults | objectives: 1.5.8 -->
## Troubleshoot dynamic neighbors

R2 has `bgp listen limit 2`. A third site stays in Active, although it uses the right address and AS. On R2, `show ip bgp summary` ends with:

```text
* Dynamically created based on a listen range command
Dynamically created neighbors: 2/(2 max), Subnet ranges: 1
```

The counter decides: 2 out of 2. Raise the limit.

| Symptom | Cause |
| --- | --- |
| No dynamic neighbor at all, and both routers only have a range | Nobody opens the session: one side needs a `neighbor` with an address |
| One site fails, source address outside the range | Fix the update source of the remote router |
| One site fails, address in the range, count below the limit | AS number not in `alternate-as` or in the `as-list` |
| Session up, no route (IOS XE) | Peer group not activated in the address family |
| Maximum prefix ignored on dynamic peers (IOS XE) | The feature needs **persistent** dynamic neighbors, with a persistence timer longer than the `restart` timer |

> **Exam trap.** A listening router has no dynamic neighbor before the first connection. An empty list isn't its fault by itself: check the remote router first.

<!-- section: key-points -->
## Key points

- Maximum prefix: default action = Cease and session down until cleared; `restart` is in minutes; `warning-only` keeps everything; discard keeps the session but not the excess.
- `Idle (PfxCt)` on IOS XE = limit exceeded. Correct the cause **before** you clear.
- IOS XR has no default limit since release 7.3.1: configure one.
- Dampening: suppressed above the suppress limit, released below the **reuse** limit; the penalty is halved at each half-life.
- RFC 7196: suppress limit of at least 6,000, and check that the maximum penalty can reach it.
- Dynamic neighbors: the router listens, the remote peer connects. IOS XR: `neighbor` with a prefix; IOS XE: `bgp listen range` with a peer group.
