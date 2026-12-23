A customer with two links wants two things that BGP doesn't give by itself: to choose the link for each direction, and to keep working when one link fails. The customer controls its outbound traffic alone. For inbound traffic, it can only influence the choice of others, and **communities** are the clearest way to ask. This chapter covers the multihoming designs and their faults, then the communities that a provider offers as a service, and the ways to lose them. How a policy tests and changes a community is in chapter 35.

Topology: the customer is AS 64500, with 203.0.113.0/24. It has two routers: CE1 is connected to PE1 and CE2 to PE2. PE1 and PE2 are in AS 64496 and run IOS XR. Later, CE2 moves to another provider, AS 64510.

<!-- section: designs | objectives: 1.5.4 -->
## Two links, one provider or two

| | Two links to one provider | Links to two providers |
| --- | --- | --- |
| Protects against | A link or a router failure | The failure of a whole provider too |
| MED sent by the customer | Compared: same neighboring AS | Useless: each provider sees its own link only |
| Communities of the provider | One set of values | Each provider has its own values |
| Main risk | Traffic on the wrong link | The customer becomes a transit network |
| Load sharing with `maximum-paths` | Possible when the paths are equal | Not by default: the neighboring AS differs |

Every tool works in one direction only:

| Goal | Tool | Where it is set |
| --- | --- | --- |
| Choose the exit for the whole customer AS | Local preference, highest wins | Inbound policy on CE1 and CE2 |
| Choose the exit of one router | Weight, highest wins | Inbound policy on that router |
| Make an entry less attractive | AS path prepending | Outbound policy of the customer |
| Choose between two entries of one provider | MED, lowest wins | Outbound policy of the customer |
| Ask the provider for a local preference | Community | Outbound policy of the customer |
| Force an entry | A more specific prefix on one link | Outbound policy of the customer |

The last tool wins over all the others, because the longest prefix is chosen before any attribute counts.

<!-- section: inbound-faults | objectives: 1.5.4 -->
## Traffic comes in on the wrong link

**Case 1: prepending changes nothing.** The customer uses two providers. It wants CE2 as a backup, and adds its AS number three times towards AS 64510. The customers of AS 64510 still enter by CE2.

| Path to 203.0.113.0/24 in AS 64510 | Local preference | AS path | Result |
| --- | --- | --- | --- |
| Direct, from CE2 | 200 | 64500 64500 64500 64500 | Best |
| From AS 64496, a peer of AS 64510 | 100 | 64496 64500 | Not used |

AS 64510 gives a higher local preference to the routes of its customers, as many providers do. Local preference is compared before the length of the AS path, so 4 against 2 is never looked at. The fix is a community of AS 64510 that asks for a value below 100.

**Case 2: one prefix is longer.** CE1 announces 203.0.113.0/24, and CE2 announces 203.0.113.0/25 and 203.0.113.128/25, left from a test. Every network that has the /25 routes enters by CE2, whatever the attributes say. Many networks refuse IPv4 prefixes longer than /24, and those still enter by either link: the result is hard to predict. Announce the same /24 on both links, then use an attribute.

**Case 3: the MED is ignored.** The customer sends MED 10 on one link and MED 50 on the other, to two different providers. By default, MED is compared only between paths from the same neighboring AS. The command that compares it always (`bgp bestpath med always` on IOS XR, `bgp always-compare-med` on IOS XE) belongs to the provider, not to the customer.

> **Exam trap.** Local preference set by the customer in an **outbound** policy does nothing: the attribute isn't sent to an eBGP neighbor. To change a local preference inside the provider, the customer sends a community, and the provider's inbound policy translates it.

<!-- section: transit-backup | objectives: 1.5.4 -->
## The customer that becomes a transit network, and the backup that fails

**Accidental transit.** CE1 learns the Internet from AS 64496 and passes it by iBGP to CE2. Without an outbound filter, CE2 announces these routes to AS 64510. If AS 64510 prefers its customer's routes, traffic between the two providers crosses the customer. Two filters stop this, one on each side:

- on the customer, announce only the local prefixes. On IOS XE, the AS path filter `^$` does it;
- on the provider, accept only the prefixes registered for this customer. On IOS XR:

```text
prefix-set CUST-64500
  203.0.113.0/24
end-set
!
route-policy FROM-CUST-64500
  if destination in CUST-64500 then
    pass
  else
    drop
  endif
end-policy
```

BGP roles add a protection that doesn't depend on a list (chapter 17).

**The backup doesn't take over.** Check these points in order:

| Symptom after the failure of CE1's link | Cause | Fix |
| --- | --- | --- |
| Hosts still send to CE1, which has no exit | CE1 announces a default route inside, whatever its own state | Announce it only while a route from the provider is present: with OSPF on IOS XE, `default-information originate` without `always` |
| CE2 has no route to the Internet | CE2 received nothing from its provider, or its policy drops it | Correct the inbound policy on CE2 |
| Traffic leaves by CE2 but doesn't return | The prefix isn't announced on CE2, or the provider rejects it | Announce it permanently, with a weaker attribute |
| Works, but only after three minutes | The failure isn't seen before the hold time ends | BFD (chapter 112) |

A backup announced with a weak attribute is ready before the failure. A backup that somebody must announce by hand isn't a backup.

IOS XE can also announce the prefix only when it is needed: with `neighbor ... advertise-map A non-exist-map B`, the prefix of A is announced while the route of B is absent from the BGP table. If the backup provider sends the tracked route too, it never disappears: match its AS path as well as its prefix.

**Unequal use of two equal links.** One router with two eBGP sessions to the same AS still installs one path. Load sharing needs `maximum-paths ebgp 2` in the address family on IOS XR, or `maximum-paths 2` on IOS XE. The paths must have the same weight, local preference, AS path length, origin, MED and IGP metric to the next hop. With two providers, the AS paths differ too: on IOS XR, `bgp bestpath as-path multipath-relax` accepts them if their lengths are equal. BGP goes on advertising a single best path.

<!-- section: community-service | objectives: 1.5.9 -->
## Communities as a service

A standard community is a 32-bit value, written `AS:value`. The provider publishes what each value means. For AS 64496:

| Community sent by the customer | Action of AS 64496 |
| --- | --- |
| `64496:80` | Local preference 80: use this link as the last resort |
| `64496:120` | Local preference 120: prefer this link |
| None of them | Local preference 100 |

The customer wants CE1 as the main link. CE1 sends `64496:120` and CE2 sends `64496:80`. PE1 and PE2 use the **same** inbound policy:

```text
route-policy CUST-SERVICE
  if community matches-any (64496:120) then
    set local-preference 120
  elseif community matches-any (64496:80) then
    set local-preference 80
  else
    set local-preference 100
  endif
end-policy
```

A real policy also checks the prefix. Every router of AS 64496 now compares 120 with 80 and leaves by PE1. PE2 does it too, although it has a direct eBGP path: local preference comes before the rule "eBGP over iBGP". When CE1's link fails, the path with 120 disappears and the one with 80 is used.

The names with a fixed meaning need no agreement on a value:

| Community | Effect on the router that receives it |
| --- | --- |
| `no-export` | Not sent outside the AS, or outside the confederation |
| `no-advertise` | Not sent to any BGP peer, iBGP included |
| `local-as` | Not sent to external peers, nor to the other members of a confederation |
| `graceful-shutdown` | Asks the neighbor for a low local preference before a maintenance (RFC 8326) |
| `65535:666` (BLACKHOLE, RFC 7999) | Asks the neighbor to drop the traffic toward a prefix under attack. The neighbor honors it only if it agreed to do so on this session, and if the sender may announce a prefix that covers this one |

Large communities (RFC 8092) have three 32-bit fields. They serve operators whose AS number doesn't fit in the 16 bits of a standard community.

> **Exam trap.** Choose the narrowest name. To split the load, a customer sends two /25 to one provider with `no-export`: the provider uses them, and the rest of the Internet sees the /24 only. With `no-advertise`, even the other routers of the provider wouldn't see them.

<!-- section: lost-communities | objectives: 1.5.9 -->
## The community that disappears

The customer sent the value, but the local preference is still 100. First find the last router that has the community, in the detail of the prefix.

| Neighbor | IOS XR | IOS XE |
| --- | --- | --- |
| iBGP | Sent by default | Needs `neighbor ... send-community` |
| eBGP, standard | Needs `send-community-ebgp`, which covers large communities too | Needs `neighbor ... send-community` |
| eBGP, extended | Needs `send-extended-community-ebgp` | Needs `neighbor ... send-community extended` |

| Symptom | Cause | Fix |
| --- | --- | --- |
| PE1 receives no community from CE1, an IOS XE router | `send-community` is missing on CE1, although its route map sets the value | Add it, then a soft reset outbound |
| The community is on PE1, but not behind an IOS XE route reflector | The reflector doesn't send it to its iBGP peers | `send-community` for these neighbors |
| The customer, an IOS XE router, never sees the informational values of an IOS XR provider | The eBGP default of IOS XR | `send-community-ebgp` on the PE |
| A policy adds `64496:1000`, and the customer's value is gone | `set community` replaces the list | `set community (64496:1000) additive` |
| The value arrives, but the action is wrong | The policy tests another value, or an earlier test matches | Read the policy in order (chapter 37) |

On IOS XR, `set community` without `additive` removes the ordinary values and keeps the well-known ones, such as `no-export`. RFC 8642 documents this difference between vendors.

> **Exam trap.** The sender must send, and the receiver must act. `send-community` on PE1 doesn't bring back a community that CE1 never sent.

<!-- section: too-much | objectives: 1.5.9 -->
## The route that goes no further

Some communities work too well. A customer copies a template that adds `no-export` to its /24. The provider has the route and uses it. Its own customers and peers never receive it, because each of them is an eBGP neighbor. The customer is reachable from inside AS 64496 only, and every session is up.

A provider can protect itself and its customers with an inbound policy at the edge:

- accept from a customer only the values that the service defines;
- delete the values that begin with its own AS number and have an internal meaning, so that nobody outside can imitate them;
- add its own informational values with `additive`.

<!-- section: key-points -->
## Key points

- Outbound traffic: local preference or weight, in an inbound policy. Inbound traffic: community, prepending, MED or a more specific prefix, in an outbound policy.
- The longest prefix wins before any attribute; local preference wins before the AS path, so prepending can fail.
- MED works towards one provider, not between two.
- Two providers: filter what the customer announces, on both sides, or it becomes a transit network.
- A community is only a label: the sender must send it, and a policy must act on it.
- IOS XR sends communities to iBGP peers by default, not to eBGP peers. IOS XE needs `send-community` for both.
- `set community` replaces, `additive` adds.
- `no-export` stays in the AS, `no-advertise` on the router, `local-as` in the member AS.
