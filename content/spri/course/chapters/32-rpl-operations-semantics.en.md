A route policy on IOS XR is read by the router from the first line to the last, and the route leaves it accepted or refused, changed or unchanged. Most mistakes come from four rules: what ends the policy, what accepts a route, which value a condition reads, and what the place of attachment allows. This chapter explains these rules (exam objectives 3.2.1 and 3.2.2) and gives a method to follow a route through a policy. Chapter 31 compares policies with route maps. Sets and child policies are in chapter 33, prefix lengths, tags and route types in chapter 34, communities and regular expressions in chapter 35.

<!-- section: dispositions | objectives: 3.2.1 -->
## Four operations decide the fate of a route

| Statement | Accepts the route? | What happens next |
| --- | --- | --- |
| `pass` | Yes, unless a later `drop` refuses it | The policy continues |
| `set`, `prepend`, `delete` and other changes | Yes, unless a later `drop` refuses it | The policy continues |
| `done` | Yes, with the changes already made | The policy stops |
| `drop` | No, even after `pass` or `set` | The policy stops |
| None of them before the end | No: default drop | The policy has ended |

It helps to imagine a ticket. `pass` and every change give the route a ticket. At the last line, a route with a ticket is accepted and a route without one is dropped. `drop` takes the ticket away and ends the policy. `done` accepts and ends at once.

`pass` therefore doesn't mean "accept and leave". In this policy, no route is accepted:

```text
RP/0/RP0/CPU0:R1# show rpl route-policy WRONG
route-policy WRONG
  pass
  drop
  pass
end-policy
```

The first `pass` runs, `drop` overrides it, and the third line never runs.

> **Exam trap.** A policy that only tests, without `pass` and without a change, refuses everything that reaches its end. The reverse error is also frequent: a `set` at the top of the policy, outside any `if`, accepts every route that no later `drop` refuses.

<!-- section: original-value | objectives: 3.2.1, 3.2.2 -->
## Conditions read the original value

The router keeps the attributes as they were when the route entered the policy. Every condition reads these values. The changes are applied when all the tests are finished.

```text
RP/0/RP0/CPU0:R1# show rpl route-policy MED-TEST
route-policy MED-TEST
  if med eq 50 then
    set med 80
  endif
  if med eq 80 then
    drop
  endif
  pass
end-policy
```

| MED on arrival | First `if` | Second `if` | Result |
| --- | --- | --- | --- |
| 50 | True, MED will be 80 | False: the original MED is 50 | Accepted with MED 80 |
| 80 | False | True | Dropped |
| 10 | False | False | Accepted with MED 10, thanks to `pass` |

When the policy changes the same attribute several times, the kind of attribute decides:

| Attribute | Several changes | Example |
| --- | --- | --- |
| One value: MED, local preference, origin, metric, tag | The last one that ran wins | `set med 9`, then `set med 12`: MED 12 |
| Community with `additive` | They add up | `set community (64500:1)`, then `set community (64500:2) additive`: both |
| Community without `additive` | The new list replaces the old one | The communities received from the neighbor are lost, except the well-known ones |
| AS path | Each `prepend` adds in front | `prepend as-path 64500 2`, then `prepend as-path 64501 1`: 64501 64500 64500 in front |

> **Exam trap.** "Last one wins" is about the changes, "original value" is about the tests. A question often mixes both: the second `set med` replaces the first, but no `if med` in the policy ever sees either of them.

<!-- section: conditions | objectives: 3.2.2 -->
## Conditions and their operators

An `if` contains one condition or several, and `then` can contain any statements, another `if` included. In an `if … elseif … else` chain, only the first true branch runs. Two separate `if` blocks are both tested.

| Form | Meaning | Examples |
| --- | --- | --- |
| `eq`, `is` | Equal | `med eq 80`, `origin is igp` |
| `ge`, `le` | Greater or equal, less or equal | `tag ge 100`, `as-path length le 3` |
| `in` | Member of a set, named or inline | `destination in LAB`, `next-hop in (192.0.2.1)` |
| `matches-any`, `matches-every` | One, or all, of the values of the set | `community matches-any GOLD` |
| No value | The condition is the test | `as-path is-local`, `community is-empty` |

Three words combine conditions. **`not` is evaluated first, then `and`, then `or`.** Parentheses change this order.

```text
if med eq 10 or not destination in LAB and community matches-any GOLD then
```

The router reads it as: MED 10, **or** (outside LAB **and** in GOLD). Suppose that LAB is `10.20.0.0/16 le 24` and that GOLD contains 64500:100.

| Route | MED | Community | Without parentheses | With `(med eq 10 or not destination in LAB) and community matches-any GOLD` |
| --- | --- | --- | --- | --- |
| 10.20.4.0/24 | 10 | None | True: the MED is enough | False: no community |
| 203.0.113.0/24 | 0 | 64500:100 | True | True |
| 203.0.113.0/24 | 0 | None | False | False |
| 10.20.4.0/24 | 0 | 64500:100 | False | False |

The first line shows the usual fault: the author wanted the community in all cases, and the `or` lets a lab route through. `destination in` an empty prefix set is false for every route.

<!-- section: trace | objectives: 3.2.1, 3.2.2 -->
## Follow a route through a policy

R1, in AS 64500, applies this policy to the routes received from a customer.

```text
RP/0/RP0/CPU0:R1# show rpl route-policy EDGE-IN
route-policy EDGE-IN
  if destination in (10.20.0.0/16 le 24) then
    drop
  endif
  if med eq 50 then
    set med 80
  endif
  if med eq 80 then
    set local-preference 200
    done
  endif
  if community matches-any (64500:100) then
    set local-preference 150
  endif
end-policy
```

| Route | MED | Community | What runs | Result |
| --- | --- | --- | --- | --- |
| 10.20.4.0/24 | 80 | 64500:100 | First `drop` | Refused |
| 198.51.100.0/24 | 50 | 64500:100 | `set med 80`; the test on 80 is false; last block | Accepted, MED 80, local preference 150 |
| 203.0.113.0/24 | 80 | 64500:100 | `set local-preference 200`, `done` | Accepted, local preference 200; the last block isn't read |
| 192.0.2.0/24 | 10 | None | Nothing | Refused: default drop |

The method for any exhibit:

1. Write the original attributes of the route. Don't change them during the tests.
2. Go down line by line. Note the changes and whether the route has a ticket.
3. Stop at `done` or `drop`.
4. At the end, no ticket means dropped.

If the fourth route must be accepted unchanged, add `pass` as the last line. This doesn't affect the others: the first one never reaches it.

<!-- section: attach-points | objectives: 3.2.2 -->
## The place of attachment gives the policy its meaning

A policy does nothing until it is attached. The place where it is attached, the attach point, defines which routes it receives, what "dropped" means, and which attributes exist.

| Attach point | Routes tested | Effect of a drop |
| --- | --- | --- |
| BGP neighbor, `in` or `out` | Received from, or sent to, the neighbor | Not accepted, or not advertised |
| BGP `network`, `redistribute` | Routes of the routing table that enter BGP | Not injected |
| BGP `table-policy` | BGP routes on their way to the routing table | Not installed, which can create a black hole |
| BGP `default-originate`, IGP `default-information originate` | Routes present in the routing table | The default route isn't generated |
| BGP dampening | Routes that dampening could follow | The route isn't dampened: it is not refused. A route accepted without `set dampening` is dampened with the default parameters |
| OSPF or IS-IS `redistribute` | Routes of the source protocol | Not redistributed |
| OSPF area, `in` or `out` | Type 3 LSAs | Not announced into, or out of, the area |
| IS-IS `propagate` between levels | Prefixes to leak | Not leaked |
| `show bgp route-policy NAME` | Routes of the BGP table | Not displayed; the network is unchanged |

The guide lists for each attach point what can be tested and what can be set.

| Attribute | Tested at | Set at |
| --- | --- | --- |
| `destination` | Most attach points | Never: a policy doesn't change a prefix |
| `community`, `as-path`, `med`, `local-preference` | BGP neighbor `in` and `out` | BGP neighbor; also `network` and `redistribute` |
| `tag`, `route-type` | BGP `network` and `redistribute`, OSPF and IS-IS `redistribute`; **not** at a BGP neighbor | `tag`: OSPF and IS-IS `redistribute`; for BGP, only at `table-policy` |
| `path-type` (iBGP or eBGP) | BGP neighbor `out` | Never |
| `ospf-metric`, `isis-metric` | Never | Redistribution into this protocol |
| `rib-has-route` | Origination of a default route | Never |

The router doesn't skip what it can't do: it refuses the attachment. A policy that sets a MED, an IS-IS level and an OSPF metric can be written and committed. When you attach it to a BGP neighbor, the router returns an error and refuses it. The same happens when a policy that is already attached receives an unsuitable line.

> **Exam trap.** "The policy was committed without an error" proves the syntax only. The attributes, the parameters and the existence of the sets and child policies are checked at the attachment.

<!-- section: change-check | objectives: 3.2.1, 3.2.2 -->
## Changing a policy that is in use

- **Redefine it.** Enter the policy again, or use `edit route-policy NAME`, then commit. The new version replaces the old one everywhere, and no attach point is left without a policy in between.
- **Leave the mode with care.** By default, `exit` in route policy mode keeps what you typed, so an unfinished text can replace a good policy. Type `abort` to give up. With `rpl set-exit-as-abort`, `exit` does the same.
- **Remove in two commits.** An attached policy, or a set that it uses, can't be deleted. Remove the reference and commit, then delete the object and commit.

| Symptom | Probable cause | Fix |
| --- | --- | --- |
| Every route refused, conditions correct | No `pass` and no change | Add `pass` where the route must be accepted |
| Unwanted routes accepted | A `set` outside the `if`, or a missing `drop` | Move the `set`, or add `else` with `drop` |
| Local preference is always the last value | Separate `if` blocks, no `done` | Use `elseif`, or `done` after the first match |
| A test on a value that the policy has just set never works | Original value | Put the action in the first branch |
| Policy accepted alone, refused when it is attached | Attribute unknown at this point, or a missing set | Move the test, for example the tag to the redistribution |

`show rpl route-policy NAME` shows the text, and `show rpl route-policy NAME attachpoints` where it is used.

<!-- section: key-points -->
## Key points

- `pass` and any change accept and continue; `done` accepts and stops; `drop` refuses and stops; nothing at all means dropped.
- `drop` wins over an earlier `pass` or `set`.
- Tests read the original attributes. Single values: the last `set` wins. `additive` and `prepend` accumulate.
- `not`, then `and`, then `or`; use parentheses.
- `if … elseif` runs one branch; separate `if` blocks are all tested.
- The attach point defines the meaning of a drop and the allowed attributes. Tags and route types aren't tested at a BGP neighbor.
- An unsuitable attribute or a missing set is refused at the attachment, not when the policy is written.
- A policy in use is replaced as a whole; an object in use is deleted in two commits.
