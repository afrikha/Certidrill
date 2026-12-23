A BGP route carries its history (the AS path), marks left by other networks (the communities) and the values that rank it (local preference, MED, origin). A policy can read all three. This chapter shows how IOS XR route policies test and change them, with the IOS XE equivalent. The order in which a policy runs is in chapter 32, named and inline sets are in chapter 33, prefixes and tags in chapter 34. What a provider offers with communities is in chapter 16, and the wrong results of these tests in a live network are in chapter 37.

The case: R1 runs IOS XR in AS 64496, a provider. It decides by AS path and by community what to do with the routes of its neighbors.

<!-- section: as-path-regex | objectives: 3.2.3 -->
## Regular expressions on an AS path

A regular expression reads the AS path as a line of text. The nearest AS is on the left. The AS that originated the route is on the right.

| Character | Meaning |
| --- | --- |
| `^` and `$` | Beginning and end of the string |
| `_` | A delimiter: space, comma, brace, beginning or end of the string |
| `.` | Any single character |
| `[0-9]` | One character of the range |
| `*`, `+`, `?` | Zero or more, one or more, zero or one of what comes just before |
| `( )` | A group, so that `*` or `+` applies to all of it |

R1 has five paths:

| Path | AS path |
| --- | --- |
| A | `64500 64510 64505` |
| B | `64500 64500 64500 64505` |
| C | `64505` |
| D | `64511 64500 64505` |
| E | Empty |

| Expression | Reading | Matches |
| --- | --- | --- |
| `^64500_` | Received from neighbor AS 64500 | A, B |
| `_64505$` | Originated by AS 64505 | A, B, C, D |
| `_64500_` | AS 64500 anywhere in the path | A, B, D |
| `^[0-9]+$` | One AS number only | C |
| `^64505(_64505)*$` | AS 64505 alone, prepended or not | C |
| `^$` | Empty path: a route of the local AS | E |

Two details decide most questions:

- **The underscore protects the number.** `^6450` also matches paths that begin with 64501 or 64509. `^64500_` matches AS 64500 only.
- **Prepending changes the string.** A customer that adds its own AS number once sends `64505 64505`. The expression `^[0-9]+$` doesn't match it any more, because the string now contains a space. `^64505(_64505)*$` still does.

On IOS XR, the expression goes into an AS path set, after the keyword `ios-regex`. On IOS XE, it goes into an access list:

```text
RP/0/RP0/CPU0:R1(config)# as-path-set FROM-505
RP/0/RP0/CPU0:R1(config-as)# ios-regex '^64505(_64505)*$'
RP/0/RP0/CPU0:R1(config-as)# end-set
```

```text
R2(config)# ip as-path access-list 10 permit ^64505(_64505)*$
R2(config)# route-map FROM-505 permit 10
R2(config-route-map)# match as-path 10
```

The IOS XR condition is `as-path in FROM-505`. It is true if **at least one** expression of the set matches, and false for an empty set.

> **Exam trap.** `_64505_` doesn't mean "originated by AS 64505". It also matches the routes that AS 64505 only passes on. For the origin, the `$` is necessary.

<!-- section: as-path-operators | objectives: 3.2.3, 3.2.9 -->
## Native AS path conditions

RPL can test the AS path without a regular expression. Cisco recommends these conditions for performance, and they are easier to read.

| Condition | Same idea as | True for |
| --- | --- | --- |
| `as-path neighbor-is '64500'` | `^64500_` | A, B |
| `as-path originates-from '64505'` | `_64505$` | A, B, C, D |
| `as-path passes-through '64500'` | `_64500_` | A, B, D |
| `as-path is-local` | `^$` | E |
| `as-path length ge 4` | – | B |
| `as-path unique-length ge 3` | – | A, D |

`length` counts every AS number, repetitions included. `unique-length` counts a repeated number once. Path B has a length of 4 and a unique length of 2. An empty path has a length of 0.

The first three conditions accept a sequence of numbers and the keyword **`exact`**. Without it, repeated numbers in the path are ignored.

| Condition | Path B, `64500 64500 64500 64505` | Path D, `64511 64500 64505` |
| --- | --- | --- |
| `as-path originates-from '64500 64505'` | True | True |
| `as-path originates-from '64500 64505' exact` | False: 64500 is repeated | True |
| `as-path neighbor-is '64500 64505'` | True | False: 64511 is first |

These conditions can also stand in an `as-path-set`, beside `ios-regex` entries.

> **Exam tip.** To refuse paths that are too long, choose the counter first. `length` also refuses a customer that prepends for a good reason. `unique-length` counts only the networks crossed.

<!-- section: community-tests | objectives: 3.2.9 -->
## Testing communities

A route can carry many communities, in no useful order. A condition compares this list with a set.

| Condition on IOS XR | True when |
| --- | --- |
| `community matches-any SET` | At least one community of the route matches an entry of the set |
| `community matches-every SET` | Every entry of the set is matched by at least one community of the route |
| `community matches-within SET` | Every community of the route matches an entry of the set, or the route has none |
| `community is-empty` | The route has no community |

An entry can be an exact value, a wildcard or a range. `64496:*` covers all values of AS 64496, and `64496:[100..199]` a hundred of them. The names `internet`, `no-export`, `no-advertise` and `local-as` replace the well-known values.

| Communities of the route | `matches-any (64496:80, 64496:120)` | `matches-every (64496:80, 64496:120)` | `matches-every (64496:[100..199])` |
| --- | --- | --- | --- |
| 64496:80 | True | False | False |
| 64496:80, 64496:120 | True | True | True |
| 64496:80, 64496:120, 64500:7 | True | True | True |
| 64500:7 | False | False | False |
| None | False | False | False |

The third line matters. `matches-every` asks that nothing is missing. It doesn't refuse the extra community 64500:7; `matches-within` does.

IOS XE expresses the same choices with community lists:

| Need | IOS XE |
| --- | --- |
| Both communities (AND) | Two values in **one** `ip community-list` statement |
| One or the other (OR) | Two statements with the same list number or name |
| These communities and no other | `match community` with its exact option in the route map |
| A pattern | An **expanded** list (100 to 500, or a name), which takes a regular expression |
| Exact values | A **standard** list (1 to 99, or a name) |

A community list ends with an implicit deny, as an access list does.

> **Exam trap.** "Every" is about the entries of the **set**, not about the communities of the route. A route with ten communities can satisfy `matches-every` with a set of one entry.

<!-- section: community-changes | objectives: 3.2.9 -->
## Adding, replacing and deleting communities

A route arrives with three communities: 64496:80, 64500:10 and `no-export`.

| Action on IOS XR | Communities after it |
| --- | --- |
| `set community (64496:1000)` | 64496:1000, `no-export` |
| `set community (64496:1000) additive` | 64496:80, 64500:10, `no-export`, 64496:1000 |
| `delete community in (64496:*)` | 64500:10, `no-export` |
| `delete community not in (64500:*)` | 64500:10, `no-export` |
| `delete community in (no-export)` | 64496:80, 64500:10 |
| `delete community all` | `no-export` |

Without `additive`, the new list replaces the ordinary communities. IOS XR keeps the **well-known** ones: they leave only when the policy names them. RFC 8642 shows that vendors don't agree on this point. A policy copied from another system can therefore give a different result.

A common need is to accept a route, remove the values that only AS 64496 may set, and add an internal mark:

```text
route-policy FROM-PEER
  if as-path neighbor-is '64500' then
    delete community in (64496:*)
    set community (64496:1000) additive
    set local-preference 90
  else
    drop
  endif
end-policy
```

A route from AS 64500 with 64496:120 and 64500:10 leaves the policy with 64500:10, 64496:1000 and local preference 90. A neighbor that isn't AS 64500 gets nothing through this policy.

A community that is set correctly can still be lost on the next session, because IOS XR doesn't send communities to eBGP neighbors by default (chapter 16).

> **Exam trap.** To cancel `no-export`, neither `set community` without `additive` nor `delete community all` is enough on IOS XR. Only `delete community in (no-export)` removes it.

<!-- section: other-communities | objectives: 3.2.9 -->
## Extended and large communities

Extended communities have a type, so RPL has one kind of set for each:

| Type | Use | In a policy at a BGP neighbor |
| --- | --- | --- |
| `rt` (route target) | Which VRFs may import a VPN route | Tested, added, deleted |
| `soo` (site of origin) | Recognizes the site that a route came from, to avoid a loop | Tested |
| `cost` | Influences the best path inside the local AS or confederation | Set, not tested |
| `opaque` | Holds the **color** that maps a route to an SR policy (chapter 46) | Color marking |

The condition names the type: `extcommunity rt matches-any (64496:100)`. A set for `rt` can't be used where the policy expects `soo`. An extended community set can't be empty.

A **large community** has three 32-bit fields, for example `64496:1:200`. The first field holds a complete four-byte AS number, which doesn't fit in the first half of a standard community. RPL tests it with its own condition: `large-community matches-any (64496:1:*)`. A standard condition never sees a large community, and the reverse is also true: `64496:200` and `64496:0:200` are two different marks.

<!-- section: attributes | objectives: 3.2.9 -->
## The other BGP attributes

The guide lists what a policy may test and change at a BGP neighbor:

| Attribute | Test | Change | Remember |
| --- | --- | --- | --- |
| AS path | `length`, `neighbor-is`… | `prepend as-path`, `replace as-path` | `prepend as-path 64496 2` adds the number twice |
| Local preference | `is`, `eq`, `ge`, `le` | `set local-preference` | 100 if nothing sets it |
| MED | `is`, `eq`, `ge`, `le` | `set med`, with a value, `+` or `-` | `set med igp-cost`: outbound only |
| Origin | `origin is igp` | `set origin` | `igp`, `egp` or `incomplete` |
| Next hop | `next-hop in` a prefix set | `set next-hop` | `set next-hop self`: outbound |
| Weight | None | `set weight` | Inbound: the value is local to the router |
| Path type | `path-type is ebgp` | None | Outbound only |

The direction is part of the answer. A weight can't be set in an outbound policy, and `path-type` can't be tested in an inbound one: the router refuses the attachment.

This policy joins the subjects of the chapter. R1 prefers the routes that AS 64500 originates itself, unless the customer asks for a backup role:

```text
route-policy CUST-500-IN
  if community matches-any (64496:80) then
    set local-preference 80
  elseif as-path neighbor-is '64500' and as-path unique-length eq 1 then
    set local-preference 150
  else
    pass
  endif
end-policy
```

| AS path | Communities | Result |
| --- | --- | --- |
| `64500 64500` | None | 150: the unique length is 1 |
| `64500` | 64496:80 | 80: the first branch wins |
| `64500 64505` | None | Accepted; local preference 100 by default |

With `length eq 1`, the first route would lose its preference of 150, because its length is 2.

<!-- section: key-points -->
## Key points

- `^` is the neighbor's side, `$` the origin's side, `_` the limit of a number, `^$` the local AS.
- Prepending breaks expressions that count characters or allow one number only.
- `neighbor-is`, `originates-from` and `passes-through` ignore repetitions, unless `exact` is present.
- `length` counts all the numbers, `unique-length` counts each network once.
- `matches-any`: one is enough. `matches-every`: no entry of the set may be missing, extra communities are allowed. `matches-within`: no extra community.
- IOS XE: values in one statement are ANDed, separate statements are ORed; patterns need an expanded list.
- `set community` replaces, `additive` adds; IOS XR keeps the well-known communities until a policy names them.
- Weight is set inbound; `path-type` is tested outbound, and `set med igp-cost` is outbound.
