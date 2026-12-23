A routing protocol wants to share everything. An operator doesn't: a customer may announce its own prefixes only, a static route needs a mark before it enters OSPF, a backup link needs a lower preference. These decisions are written in **route policies** on IOS XR, with the routing policy language (RPL), and in **route maps** on IOS XE. This chapter teaches both, for BGP, OSPF and IS-IS, on the same requirements. What the BGP attributes do to the best path is in chapter 27.

The case: a provider, AS 64496, has two edge routers, PE1 (IOS XR) and PE2 (IOS XE). A customer, AS 64500, is connected to both.

<!-- section: one-idea | objectives: 2.5.1, 2.5.2 -->
## Three questions for every policy

| Question | Examples |
| --- | --- |
| Where is it applied? | BGP neighbor, inbound or outbound; redistribution into OSPF or IS-IS |
| Which routes does it recognize? | By prefix, AS path, community, tag |
| What does it do with them? | Accept, refuse, change an attribute |

A policy does nothing until it is applied. And the direction is seen from the router: `in` acts on the routes that it receives, `out` on the routes that it sends.

A **tag** is a number that OSPF or IS-IS can attach to a route, and a **community** is a similar mark in BGP. Both let one router leave a message for another.

<!-- section: rpl-first-policy | objectives: 2.5.1 -->
## A first route policy on IOS XR

The requirement for AS 64500:

1. accept only 203.0.113.0/24, with its subnets down to /26, and 198.51.100.0/25;
2. add community 64496:500 to all the accepted routes;
3. give local preference 200 to the routes that the customer marks with 64496:200, and 100 to the others.

```text
prefix-set CUST-64500
  203.0.113.0/24 le 26,
  198.51.100.0/25
end-set
!
route-policy CUST-64500-IN
  if not destination in CUST-64500 then
    drop
  endif
  set community (64496:500) additive
  if community matches-any (64496:200) then
    set local-preference 200
  else
    set local-preference 100
  endif
end-policy
!
router bgp 64496
 neighbor 192.0.2.2
  address-family ipv4 unicast
   route-policy CUST-64500-IN in
```

A **set** is a list of values with a name. It contains no `permit` and no `deny`: a route is in the set or it isn't, and the policy decides. Short lists can also be written inline, in parentheses, as for the community here.

In a prefix set, an entry without an option matches one length only. `le 26` accepts the lengths 24 to 26; `ge 28` would accept 28 to 32; `eq 28` accepts 28 only.

The word `additive` keeps the communities that the customer sent. Without it, the new community replaces them. IOS XR then keeps only the well-known ones, such as `no-export`.

<!-- section: rpl-rules | objectives: 2.5.1 -->
## The rules that decide the result

A route policy runs from the first line to the last. Four kinds of statements decide the fate of the route:

| Statement | The route is | The policy |
| --- | --- | --- |
| `pass` | Accepted, without a change | Continues |
| `set` and other changes | Accepted, with the change | Continues |
| `done` | Accepted | Stops |
| `drop` | Refused, whatever came before | Stops |
| None of these before the end | Refused: the **default is drop** | Is finished |

Two more rules:

- **Conditions read the original values.** The policy above adds 64496:500, but a later `if community matches-any (64496:500)` would test the communities as they arrived.
- **`not` comes before `and`, and `and` before `or`.** Parentheses change the order.

The policy above tests a prefix and a community. Other conditions exist for BGP routes:

| Condition | True if |
| --- | --- |
| `community matches-every (…)` | The route has **all** the communities of the list; `matches-any` needs one |
| `community is-empty` | The route has no community |
| `as-path is-local` | The AS path is empty: the route was created in this AS |
| `as-path neighbor-is '64500'` | 64500 is the AS that sent the route, at the beginning of the path |
| `as-path passes-through '64500'` | 64500 is anywhere in the path |
| `as-path originates-from '64500'` | 64500 created the route, at the end of the path |
| `as-path length ge 5` | The path has five numbers or more; `unique-length` counts a repeated number once |

Two useful actions: `delete community in (64496:*)` removes the communities of the list and keeps the others, and `set med igp-cost`, toward a neighbor, copies the IGP cost of the next hop into the MED.

Follow five routes through the first policy:

| Route from AS 64500 | Community received | Result |
| --- | --- | --- |
| 203.0.113.0/24 | 64496:200 | Accepted, local preference 200, both communities |
| 203.0.113.64/26 | None | Accepted, local preference 100, community 64496:500 |
| 203.0.113.0/27 | 64496:200 | Refused: 27 is longer than 26 |
| 198.51.100.0/26 | None | Refused: this entry accepts /25 only |
| 192.0.2.128/25 | 64496:200 | Refused: not in the set |

> **Exam trap.** A policy that contains only `if … then drop endif` refuses everything: the routes that aren't dropped reach the end, and nothing accepted them. Add `pass`. In the opposite direction, a `set` outside any `if` accepts every route that isn't dropped.

<!-- section: rpl-igp | objectives: 2.5.1 -->
## Route policies for OSPF and IS-IS

For an IGP, the usual place is `redistribute`: the policy chooses which routes enter, and with which metric and tag. PE1 has static routes toward its management networks, in 10.50.0.0/16:

```text
route-policy STATIC-TO-OSPF
  if destination in (10.50.0.0/16 le 24) then
    set ospf-metric 50
    set metric-type type-1
    set tag 500
  endif
end-policy
!
router ospf CORE
 redistribute static route-policy STATIC-TO-OSPF
```

The static routes outside 10.50.0.0/16 meet no `pass` and no `set`, so they aren't redistributed. The same requirement for IS-IS:

```text
route-policy STATIC-TO-ISIS
  if destination in (10.50.0.0/16 le 24) then
    set level level-2
    set isis-metric 50
  endif
end-policy
!
router isis CORE
 address-family ipv4 unicast
  redistribute static route-policy STATIC-TO-ISIS
```

| Place on IOS XR | What the policy does there |
| --- | --- |
| BGP neighbor, `in` or `out` | Accepts or sends, changes the BGP attributes |
| BGP `network`, `redistribute` | Chooses the routes that enter BGP |
| OSPF `redistribute` | `ospf-metric`, `metric-type`, `tag` |
| OSPF `default-information originate` | Announces the default route only if a test such as `rib-has-route in (198.51.100.0/24)` passes |
| OSPF area, `in` or `out` | Filters type 3 LSAs, on prefixes only |
| IS-IS `redistribute` | `level`, `isis-metric`, `metric-type` (internal or external, not type 1 or 2) |
| IS-IS `propagate`, between levels | Chooses the prefixes that are leaked: a test on the destination, no `set` |

IOS XR checks the policy when it is attached. A test or a change that has no meaning at this place is refused: an OSPF metric can't be set on a BGP neighbor. So is a policy or a set that doesn't exist.

> **Exam trap.** Between routers of one OSPF area, or of one IS-IS level, a policy can't hide a prefix: all the databases are the same. Filter where the route enters, or at the border.

<!-- section: rpl-reuse | objectives: 2.5.1 -->
## One policy for many customers

Two hundred customers need the same rules with other values. A policy can take **parameters**, whose names begin with `$`, and call another policy with **`apply`**:

```text
route-policy NO-DEFAULT
  if destination in (0.0.0.0/0) then
    drop
  endif
end-policy
!
route-policy CUSTOMER-IN($PREFIXES, $PREF)
  apply NO-DEFAULT
  if destination in $PREFIXES then
    set local-preference $PREF
  endif
end-policy
!
router bgp 64496
 neighbor 192.0.2.2
  address-family ipv4 unicast
   route-policy CUSTOMER-IN(CUST-64500, 200) in
```

`apply` works as if the text of the other policy were written at this point. A `drop` in NO-DEFAULT is therefore final. If it drops nothing, the evaluation goes on after `apply`.

<!-- section: route-maps | objectives: 2.5.2 -->
## Route maps on IOS XE

A route map is a list of numbered entries. Each one has an action, conditions (`match`) and changes (`set`). Here is the customer policy on PE2:

```text
ip prefix-list CUST-64500 seq 5 permit 203.0.113.0/24 le 26
ip prefix-list CUST-64500 seq 10 permit 198.51.100.0/25
ip community-list standard PREMIUM permit 64496:200
!
route-map CUST-64500-IN permit 10
 match ip address prefix-list CUST-64500
 match community PREMIUM
 set local-preference 200
 set community 64496:500 additive
route-map CUST-64500-IN permit 20
 match ip address prefix-list CUST-64500
 set local-preference 100
 set community 64496:500 additive
!
router bgp 64496
 address-family ipv4 unicast
  neighbor 192.0.2.6 route-map CUST-64500-IN in
```

| Rule | Consequence |
| --- | --- |
| The entries are read in the order of their numbers | Put the most specific case first |
| The first entry that matches decides, and the reading stops | Entry 20 never sees a premium route |
| Several `match` lines in one entry: all must be true | Entry 10 needs the prefix **and** the community |
| Several values in one `match` line: one is enough | `match tag 100 200` accepts either tag |
| No `match` line: every route matches | `permit 30` alone accepts all the rest |
| No entry matches: the route is refused | The **implicit deny** at the end |

A `deny` entry refuses the routes that it matches. A `deny` line in a prefix list called by a route map is different: it means only that the route doesn't match this entry, and the reading goes on with the next one.

> **Exam trap.** If entry 20 were numbered 5, every accepted route would match it first and receive local preference 100. The premium routes would lose their 200, although each entry is correct alone.

<!-- section: route-maps-igp | objectives: 2.5.2 -->
## Route maps for OSPF and IS-IS

On PE2, the first route map does the same work as STATIC-TO-OSPF on PE1, for PE2's own static routes. The second one takes from OSPF to IS-IS the external routes that PE1 marked with tag 500:

```text
ip prefix-list MGMT seq 5 permit 10.50.0.0/16 le 24
!
route-map STATIC-TO-OSPF permit 10
 match ip address prefix-list MGMT
 set metric 50
 set metric-type type-1
 set tag 500
!
route-map OSPF-TO-ISIS permit 10
 match route-type external type-1
 match tag 500
 set level level-2
 set metric 30
!
router ospf 1
 redistribute static subnets route-map STATIC-TO-OSPF
!
router isis CORE
 redistribute ospf 1 route-map OSPF-TO-ISIS
```

`set metric` has one name for all protocols: it is the MED in BGP, the metric of the external route in OSPF, the metric of the prefix in IS-IS. On IOS XR, each has its own word: `med`, `ospf-metric`, `isis-metric`.

If two routers redistribute in both directions, a route can return to the protocol that it came from. Each router writes a tag when it injects a route, and refuses this tag in the other direction. In a route map, this is a `deny` entry with `match tag`, followed by a `permit` entry. In a route policy, it is an `if tag eq 500 then` with a `drop`, followed by a line that accepts.

**Tags in IS-IS on IOS XE.** The tag needs `metric-style wide`. With `redistribute isis ip level-2 into level-1 route-map NAME`, a `match tag` then chooses the prefixes to leak. A summary loses the tags of its networks, unless `summary-address` has its own `tag`.

**Removing a filter on IOS XE.** `no redistribute connected route-map NAME` removes only the route map in BGP and OSPF, so everything is redistributed. In IS-IS, it removes the whole command.

<!-- section: compared | objectives: 2.5.1, 2.5.2 -->
## The two languages compared

| | Route policy (IOS XR) | Route map (IOS XE) |
| --- | --- | --- |
| Structure | `if`, `elseif`, `else`, nested if needed | Numbered entries |
| After a match | Continues until `done`, `drop` or the end | Stops, unless the entry has `continue` |
| Nothing matches | Dropped | Denied |
| Lists | Sets, without an action | Prefix, community and AS path lists, with `permit` and `deny` |
| Reuse | `apply` and parameters | – |
| Without a policy on an eBGP neighbor | Nothing passes | Everything passes |
| Change one rule | Write the policy again or use `edit route-policy`; applied at the commit | Add or change one entry; applied as you type |
| Display | `show rpl route-policy NAME` | `show route-map NAME` |

With `continue`, the route also goes through a later entry. The `set` lines run at the end: the last value wins, and `additive` communities accumulate.

After a change of policy for a BGP neighbor, IOS XR can evaluate the received routes again by itself, if route refresh was negotiated or soft reconfiguration is configured. On IOS XE, ask for it without closing the session: `clear ip bgp 192.0.2.6 soft in`.

> **Exam trap.** Two separate `if` blocks aren't two entries of a route map. After the first one, the policy goes on, and a `set local-preference 100` further down replaces the 200. Use `else`, `elseif` or `done`.

<!-- section: key-points -->
## Key points

- RPL: `pass` and `set` accept and continue, `done` accepts and stops, `drop` refuses and stops. The default is drop.
- Conditions test the original values, even after a `set`.
- A prefix entry without `le`, `ge` or `eq` matches one length only.
- The place of attachment limits what a policy can test and set; IOS XR checks this when you attach it.
- Route map: the first matching entry decides; several `match` lines mean "and"; the end is an implicit deny.
- Redistribution: choose the prefixes, set the metric and write a tag that the other direction refuses.
- `additive` keeps the communities already present.
