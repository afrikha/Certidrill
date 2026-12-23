IOS XE filters and changes routes with route maps, prefix lists and access lists. IOS XR does the same work with one tool, the routing policy language (RPL), and with sets that hold the values to compare. Exam objective 3.1 asks you to compare the two languages. This chapter puts them side by side, translates a route map line by line, and shows the four places where a literal translation changes the result. Route maps on IOS XE are assumed known. Chapter 32 details how a route policy runs, chapter 33 how policies are reused, and chapters 34 and 35 what they match.

<!-- section: two-languages | objectives: 3.1.1 -->
## Two ways to write the same decision

A route map is a numbered list of entries. Each entry has an action (`permit` or `deny`), conditions (`match`) and changes (`set`). A route policy is a small program: statements run from top to bottom, and `if`, `elseif`, `else` and `endif` choose which ones run.

| Point | Route map (IOS XE) | Route policy (IOS XR) |
| --- | --- | --- |
| Structure | Entries sorted by sequence number | Statements in the order in which they are written, between `route-policy NAME` and `end-policy` |
| Decision | `permit` or `deny` on the entry | `pass`, `done`, `drop`, or a change such as `set` |
| Several conditions | Two `match` commands: both must be true. Two values in one command: one is enough | `and`, `or`, `not` and parentheses |
| After a match | Evaluation stops, unless the entry has `continue` | Evaluation goes on, unless `done` or `drop` ends it |
| Nothing matches | Implicit deny | Default drop |
| Values to compare | Access lists, prefix lists, community lists, AS path access lists, which contain `permit` and `deny` | Sets (prefix, community, AS path…), which contain values only |
| Reuse | Entries are linear; a route map isn't nested in another | A policy can `apply` another one and take parameters |

Two behaviors are the same in both languages, and both appear in questions.

- **A route that nobody accepts is refused.** The implicit deny ends the route map; the default drop ends the route policy.
- **Conditions look at the route as it arrived.** RPL compares the original attributes, even after a `set`. A route map with `continue` records its `set` commands and applies them when the evaluation is finished.

> **Exam trap.** The default isn't "drop everything that isn't passed". On IOS XR, a route that the policy *modified* is accepted too, without any `pass`. A policy that contains only `set local-preference 200` accepts every route.

<!-- section: vocabulary | objectives: 3.1.1 -->
## The dictionary: match and set commands

Each `match` command has a condition in RPL, and each `set` command an action.

| Route map (IOS XE) | Route policy (IOS XR) |
| --- | --- |
| `match ip address prefix-list NAME` | `destination in NAME` |
| `match ip next-hop` | `next-hop in` |
| `match ip route-source` | `source in` |
| `match as-path` with `_64511$` in the list | `as-path originates-from '64511'` |
| `match as-path` with `^64501_` in the list | `as-path neighbor-is '64501'` |
| `match community` | `community matches-any` or `community matches-every` |
| `match tag 100` | `tag eq 100` |
| `match route-type internal` | `route-type is internal` |
| `set metric` for BGP | `set med` |
| `set metric` for OSPF | `set ospf-metric` |
| `set metric-type type-1` | `set metric-type type-1` |
| `set community 64500:999 additive` | `set community (64500:999) additive` |
| `set as-path prepend 64500 64500` | `prepend as-path 64500 2` |
| `deny` entry | `drop` inside an `if` |
| `permit` entry with no `set` | `pass` inside an `if` |

RPL splits what the route map calls "metric": the name of the attribute says which protocol uses it. The router can therefore refuse a policy that sets an OSPF metric on a BGP neighbor (chapter 32).

<!-- section: translation | objectives: 3.1.1 -->
## A translation, step by step

A provider, AS 64500, replaces an IOS XE edge router, R2, by an IOS XR router, R1. The inbound policy for one customer must stay the same:

1. refuse the lab prefixes 10.20.0.0/16 to /24;
2. give local preference 200 and community 64500:999 to routes that AS 64511 originates **and** that carry community 64500:100;
3. give local preference 100 to everything else.

On IOS XE:

```text
R2(config)# ip prefix-list LAB seq 5 permit 10.20.0.0/16 le 24
R2(config)# ip as-path access-list 10 permit _64511$
R2(config)# ip community-list standard GOLD permit 64500:100
R2(config)# route-map FROM-CUST deny 10
R2(config-route-map)# match ip address prefix-list LAB
R2(config-route-map)# route-map FROM-CUST permit 20
R2(config-route-map)# match as-path 10
R2(config-route-map)# match community GOLD
R2(config-route-map)# set local-preference 200
R2(config-route-map)# set community 64500:999 additive
R2(config-route-map)# route-map FROM-CUST permit 30
R2(config-route-map)# set local-preference 100
```

On IOS XR, the same policy with its sets:

```text
RP/0/RP0/CPU0:R1# show rpl route-policy FROM-CUST detail
prefix-set LAB
  10.20.0.0/16 le 24
end-set
!
community-set GOLD
  64500:100
end-set
!
route-policy FROM-CUST
  if destination in LAB then
    drop
  elseif as-path originates-from '64511' and community matches-any GOLD then
    set local-preference 200
    set community (64500:999) additive
  else
    set local-preference 100
  endif
end-policy
```

The method has four steps:

1. One route map becomes one route policy.
2. Each entry becomes one branch of a single `if … elseif … else … endif`. The branches keep the order of the sequence numbers.
3. The `match` commands of one entry are joined with `and`; the values inside one command become an `or` or the members of a set.
4. An entry without `match` becomes the `else` branch. If the route map has none, there is no `else`: the default drop replaces the implicit deny.

Then the policy can be improved: conditions that repeat go into a nested `if`, short sets can be written inline, and repeated actions become a child policy with parameters (chapter 33).

<!-- section: translation-traps | objectives: 3.1.1 -->
## Four translations that change the result

**1. Separate `if` blocks instead of `elseif`.** A route map stops at the first match. A route policy doesn't. Suppose that the last two branches are written as two independent parts:

```text
  if as-path originates-from '64511' and community matches-any GOLD then
    set local-preference 200
  endif
  set local-preference 100
```

Every route leaves with local preference 100. The premium route receives 200, then the last line runs for it too, and the last assignment wins. Correct with `elseif` or `else`, or add `done` after the first `set`.

**2. A prefix list that mixes `permit` and `deny`.** A set has no `deny`: a prefix is a member or it isn't. Take this list, used in the only entry (`permit 10`) of a route map:

```text
R2(config)# ip prefix-list CORE seq 5 deny 10.1.0.0/16 le 32
R2(config)# ip prefix-list CORE seq 10 permit 10.0.0.0/8 le 24
```

| Route | Prefix list | One set with only `10.0.0.0/8 le 24` | Two sets |
| --- | --- | --- | --- |
| 10.2.5.0/24 | Accepted | Accepted | Accepted |
| 10.1.5.0/24 | Refused by sequence 5 | **Accepted** | Refused |
| 10.2.5.0/28 | Refused (no match) | Refused | Refused |

Keep the exceptions in their own set, and test them first or exclude them:

```text
RP/0/RP0/CPU0:R1# show rpl route-policy CORE-ONLY
route-policy CORE-ONLY
  if destination in CORE and not destination in CORE-EXCEPT then
    pass
  endif
end-policy
```

When a list alternates several times between `permit` and `deny`, make one set for each group of lines and test the groups in the original order. The same method applies to community lists and AS path access lists.

**3. An entry that only permits.** `route-map X permit 40` with nothing inside accepts the remaining routes unchanged. In RPL, an `else` branch needs a statement that accepts: `pass`. If it is forgotten, these routes disappear.

**4. `continue`.** An entry with `continue` goes on to the next entry, or to the one whose number it gives. RPL always goes on, so the translation is a series of separate `if` blocks. But `continue 30` in entry 10 jumps over a `deny 20`: in the policy, this `deny` must become an `elseif` branch, or it refuses the routes that jumped over it. Attributes that accumulate, such as `additive` communities and prepended AS numbers, add up in both languages. Attributes with one value keep the last one set.

> **Exam tip.** To compare two policies, take one route for each branch and follow it in both. Add a route that matches nothing and a route that matches two branches: these two find most translation errors.

<!-- section: attachment | objectives: 3.1.1 -->
## Attaching, editing and checking

On IOS XE, one BGP neighbor can have several filters in the same direction: a route map, a prefix list or distribute list, and a filter list. The result depends on all of them. On IOS XR, the policy named by `route-policy NAME in` or `out` does all this work: the whole logic is in it and in its child policies.

```text
R2(config)# router bgp 64500
R2(config-router)# neighbor 192.0.2.1 route-map FROM-CUST in
```

```text
RP/0/RP0/CPU0:R1(config)# router bgp 64500
RP/0/RP0/CPU0:R1(config-bgp)# neighbor 192.0.2.1
RP/0/RP0/CPU0:R1(config-bgp-nbr)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# route-policy FROM-CUST in
RP/0/RP0/CPU0:R1(config-bgp-nbr-af)# commit
```

| Task | Route map (IOS XE) | Route policy (IOS XR) |
| --- | --- | --- |
| Insert a rule | Add an entry with a free sequence number | Write the whole policy again, or open it with `edit route-policy NAME` |
| Moment of the change | Each command, as it is typed | At `commit`, the whole new version at once |
| Display | `show route-map NAME` | `show rpl route-policy NAME`, with `detail` for its sets and child policies |

IOS XR also checks a policy when it is attached. A set or child policy that doesn't exist, or an attribute that has no meaning at this place, makes the attachment fail (chapter 32). `show rpl route-policy NAME attachpoints` lists the places where a policy is used.

An IOS XR eBGP neighbor without a policy accepts and advertises nothing. That is why a migrated router with a perfect list of neighbors can have an empty BGP table: chapter 15 treats this fault.

> **Exam trap.** Typing `route-policy FROM-CUST` again and entering only the new line doesn't add this line. It replaces the policy by a policy of one line. On IOS XE, entering `route-map FROM-CUST permit 25` adds an entry and keeps the others.

<!-- section: which-one | objectives: 3.1.1 -->
## What the comparison means in practice

| Requirement | What answers it |
| --- | --- |
| Ten customers with the same rules and different values | RPL: one policy with parameters. Route maps: ten route maps |
| Bogon filter shared by all policies | RPL: a child policy called with `apply`. Route maps: the same `deny` entry repeated in each |
| Three alternatives, each with two sub-cases | RPL: nested `if`. Route maps: one entry for each combination |
| Change one rule quickly on an IOS XE router | Route map entry with a sequence number between two others |
| Refuse a policy that uses an attribute at the wrong place | RPL: checked when the policy is attached |

RPL isn't "route maps with another syntax": the structure, the flow and the check at the attachment differ. But the functions are the same: both languages can filter on an AS path, a community, a tag or a prefix length.

<!-- section: key-points -->
## Key points

- Route map: numbered entries, first match ends the evaluation, `continue` goes on. Route policy: statements in order, evaluation goes on, `done` and `drop` end it.
- Both refuse a route that nothing accepts. In RPL, a change such as `set` accepts the route, as `pass` does.
- Conditions use the original attributes in both languages.
- Translate the entries into one `if … elseif … else`; separate `if` blocks let a later `set` replace an earlier one.
- Sets have no `deny`. Split a mixed prefix list into several sets and keep the order.
- An empty `permit` entry becomes `else` with `pass`.
- A route map is edited entry by entry; a route policy is replaced as a whole and takes effect at the commit.
- RPL adds nesting, child policies and parameters; it also checks attributes and references when the policy is attached.
