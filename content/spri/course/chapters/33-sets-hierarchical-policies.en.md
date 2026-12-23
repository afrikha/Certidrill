A provider with two hundred customers doesn't write two hundred policies. It writes the common rules once and gives the differences as values. IOS XR offers three tools for this: sets, which name a list of values; child policies, which name a group of rules; and parameters, which carry the values that change. This chapter covers exam objectives 3.2.4 and 3.2.10. The results of `pass`, `done` and `drop`, explained in chapter 32, become more delicate when one policy calls another: this is where most questions are. IOS XE has no equivalent for these structures: its route maps aren't nested.

<!-- section: sets | objectives: 3.2.4 -->
## Sets: a list of values with a name

A set contains values of one type. It has no `permit` and no `deny`: a value is in the set or it isn't. The policy decides what to do with the answer.

| Set | Contains | Tested with | Details |
| --- | --- | --- | --- |
| `prefix-set` | IPv4 or IPv6 prefixes with a range of lengths | `destination in`, `next-hop in`, `source in`, `rib-has-route in` | Chapter 34 |
| `community-set` | Standard communities, `64500:100` | `community matches-any`, `matches-every` | Chapter 35 |
| `extcommunity-set rt`, `soo`, `cost`… | Extended communities of one kind | `extcommunity rt matches-any`… | Chapter 35 |
| `as-path-set` | Conditions on the AS path, for example `ios-regex '_64511$'` | `as-path in` | Chapter 35 |
| `rd-set` | Route distinguishers | `rd in` | VPN routes |
| `ospf-area-set` | OSPF areas | `ospf-area in` | Listed for completeness |

The form is always the same: the type and the name, entries separated by commas, `end-set`.

```text
RP/0/RP0/CPU0:R1(config)# prefix-set CUST-A
RP/0/RP0/CPU0:R1(config-pfx)# 198.51.100.0/24 le 28,
RP/0/RP0/CPU0:R1(config-pfx)# 203.0.113.0/26
RP/0/RP0/CPU0:R1(config-pfx)# end-set
RP/0/RP0/CPU0:R1(config)# commit
```

**Named or inline.** An inline set is written in parentheses in the condition: `destination in (198.51.100.0/24 le 28, 203.0.113.0/26)`. The result is the same.

| Choose | When |
| --- | --- |
| Inline set | Few values, used once: the reader sees them in the policy |
| Named set | Many values, or values shared by several policies: one change updates all of them |

A prefix set can be empty: `destination in` this set is false for every route, so a policy can be ready before its values are known. An extended community set needs at least one value.

> **Exam trap.** Look at the last entry of a set: it has no comma. Look also at parentheses: `destination in CUST-A` names a set, `destination in (10.0.0.0/8)` contains a value.

<!-- section: apply | objectives: 3.2.10 -->
## Child policies: apply

`apply NAME` runs another policy at this point, as if its text were pasted there. A policy that calls others is a parent, and the structure can have several levels. R1 uses this structure for its customers:

```text
RP/0/RP0/CPU0:R1# show rpl route-policy CUST-A-IN detail
prefix-set BOGONS
  10.0.0.0/8 le 32,
  172.16.0.0/12 le 32,
  192.168.0.0/16 le 32
end-set
!
prefix-set CUST-A
  198.51.100.0/24 le 28,
  203.0.113.0/26
end-set
!
route-policy COMMON-IN
  if destination in BOGONS then
    drop
  endif
  set community (64500:1000) additive
end-policy
!
route-policy CUST-A-IN
  apply COMMON-IN
  if destination in CUST-A then
    set local-preference 200
  else
    drop
  endif
end-policy
```

| Route from customer A | In COMMON-IN | In CUST-A-IN | Result |
| --- | --- | --- | --- |
| 10.5.0.0/16 | `drop` | Not reached | Refused |
| 198.51.100.0/26 | Community added | Local preference 200 | Accepted with both |
| 192.0.2.0/24 | Community added | `drop` in the `else` branch | Refused |

Because the text is "pasted", the statements of the child act on the whole:

| In the child | Effect on the parent |
| --- | --- |
| `drop` | The route is refused. Nothing more runs, in the child or the parent |
| `done` | The route is accepted. Nothing more runs, in the child **or the parent** |
| `pass`, or a change | The route has its ticket; the parent continues after `apply` |
| Nothing | The parent continues. The route still needs an acceptance |

> **Exam trap.** Suppose that COMMON-IN ends with `done` instead of just ending. Then 192.0.2.0/24 is accepted, because CUST-A-IN never reads its own `if`. A `done` in a shared child policy silently disables the checks of every parent. Use `pass` in children, and keep `done` for the top level.

<!-- section: parameters | objectives: 3.2.10 -->
## Parameters: one policy, many values

A parameter is a name that starts with `$`, declared in parentheses after the name of the policy. The value is given by the caller: an `apply` statement, or the line that attaches the policy.

```text
RP/0/RP0/CPU0:R1# show rpl route-policy CUST-IN
route-policy CUST-IN($PFX, $LP)
  apply COMMON-IN
  if destination in $PFX then
    set local-preference $LP
  else
    drop
  endif
end-policy
```

```text
RP/0/RP0/CPU0:R1(config)# router bgp 64500
RP/0/RP0/CPU0:R1(config-bgp)# neighbor 192.0.2.1
RP/0/RP0/CPU0:R1(config-bgp-nbr)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# route-policy CUST-IN(CUST-A, 200) in
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# exit
RP/0/RP0/CPU0:R1(config-bgp-nbr)# exit
RP/0/RP0/CPU0:R1(config-bgp)# neighbor 192.0.2.5
RP/0/RP0/CPU0:R1(config-bgp-nbr)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# route-policy CUST-IN(CUST-B, 120) in
```

Two customers, one policy. The values follow the **order** of the declaration, and their number must be right: the router checks it when the policy is attached. A parameter can carry a number, a set name or a part of a value, as in `set community (64500:$TAG) additive`.

A **global parameter** has the same value for all policies. It is defined once in a `policy-global` block, closed by `end-global`, and used with `$` too. A local parameter with the same name hides the global one. A global parameter that a policy still uses can't be deleted.

> **Exam trap.** `route-policy CUST-IN(200, CUST-A) in` puts 200 in `$PFX` and CUST-A in `$LP`. Before you look for a fault in the conditions, compare the order of the call with the order of the declaration.

<!-- section: apply-condition | objectives: 3.2.10 -->
## A policy used as a condition

`apply` can also stand in an `if`. The child then answers a question, true or false, and still makes its changes.

```text
RP/0/RP0/CPU0:R1# show rpl route-policy PARENT detail
route-policy IS-LOCAL-PFX
  if destination in (198.51.100.0/24 le 28) then
    set local-preference 150
  endif
end-policy
!
route-policy IS-GOLD
  if community matches-any (64500:100) then
    set community (64500:222) additive
  endif
end-policy
!
route-policy PARENT
  if apply IS-LOCAL-PFX and apply IS-GOLD then
    set community (64500:333) additive
  else
    set community (64500:444) additive
  endif
end-policy
```

| What the child runs | Answer | Then |
| --- | --- | --- |
| `pass` or a change, up to its end | True | The `then` branch of the parent |
| `pass` or a change, then `done` | True | The child stops; the parent goes on with its `then` branch |
| No `pass` and no change, with or without `done` | False | The `else` branch |
| `drop` | None | The route is refused at once |

Four routes through PARENT:

| Prefix matches | Gold community | Changes |
| --- | --- | --- |
| Yes | Yes | Local preference 150, 64500:222, 64500:333 |
| Yes | No | Local preference 150, 64500:444 |
| No | Yes | 64500:222, 64500:444 |
| No | No | 64500:444 |

The second and third lines are the point to remember: the whole condition is false, but the changes of the child that answered "true" stay.

> **Exam trap.** `done` has two effects. In a child called by a simple `apply` statement, it ends the parent as well. In a child used as a condition, it ends the child only and gives the answer. And `drop` isn't "false": it refuses the route in both cases.

<!-- section: families | objectives: 3.2.10, 3.2.4 -->
## Families of policies, dependencies and states

**Wildcard.** `apply CUST-SERVICE-*` runs all the policies whose name begins with CUST-SERVICE-. A new customer needs a new policy with the right name, and the parent doesn't change. The asterisk is at the end of the name, and this form doesn't accept parameters.

**Dependencies.** A policy that isn't attached can name sets and policies that don't exist yet. At the attachment, everything must exist, the parameters must be right, and no policy may call itself, even through another one.

```text
RP/0/RP0/CPU0:R1# show rpl route-policy CUST-IN uses all

Policies directly and indirectly applied by this policy:
----------------------------------------------------------
    COMMON-IN

Sets referenced directly and indirectly
 ----------------------------------------
(via applied policies) in this policy:

type prefix-set:
    BOGONS
```

BOGONS is in the list because COMMON-IN uses it. Before you change a shared object, look in the other direction:

| Command | Answers |
| --- | --- |
| `show rpl prefix-set BOGONS references` | Which policies use this set, directly or through `apply`? |
| `show rpl prefix-set BOGONS attachpoints` | At which neighbors does it act? |
| `show rpl route-policy CUST-IN inline` | What does the policy look like with all its sets and children written in place? |
| `show rpl route-policy states` | Which policies are active, inactive, unused? |

- **Active**: used by at least one policy that is attached.
- **Inactive**: used only by policies that aren't attached.
- **Unused**: neither attached nor used by another policy.

A set or a policy in use can't be deleted. Remove the reference, commit, delete the object, commit again.

<!-- section: choose | objectives: 3.2.4, 3.2.10 -->
## Which structure for which requirement

| Requirement | Structure |
| --- | --- |
| The same list of prefixes in five policies | Named set |
| The same rules in five policies | Child policy with `apply` |
| The same rules with a different preference for each customer | Parameter |
| The same AS number or community value in all policies | Global parameter |
| Act only if two existing policies both accept the route | `if apply A and apply B` |
| Add a service without touching the parent | `apply` with a wildcard |

A good order inside a parent is: first the children that refuse (bogons, too long prefixes), then the children that mark, then the rules of the customer, and last the explicit refusal of the rest. Because a mark is a change, and a change accepts the route, this last refusal is necessary.

<!-- section: faults | objectives: 3.2.10, 3.2.4 -->
## Reading a fault in a hierarchy

| Symptom | Cause to look for |
| --- | --- |
| The rules of the parent never run | `done` in a child called before them |
| All routes of one customer refused, the same policy works for another | Values given in the wrong order, or an empty or wrong set |
| Routes accepted that no branch of the parent accepts | A child made a change: the route has its ticket |
| Unexpected community on routes that took the `else` branch | A child used as a condition made its change |
| Attachment refused | Missing set or child, wrong number of parameters, attribute not allowed at this point |
| Deletion of a set refused | It is still referenced |

<!-- section: key-points -->
## Key points

- A set holds values, without `permit` or `deny`; named and inline sets give the same result.
- `apply` acts as if the child were pasted into the parent: `drop` and `done` in the child end both.
- A change in a child is enough to accept the route.
- Parameters start with `$` and follow the order of the declaration; a local one hides a global one.
- As a condition, a child is true if it passed or changed the route; `done` ends only the child; `drop` refuses the route.
- The changes of a child stay, even when the whole condition is false.
- `apply NAME*` calls a family of policies, without parameters.
- Active, inactive and unused describe whether an object is really in service.
