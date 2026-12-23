Before a policy changes or refuses a route, it must recognize it. The first three tests are about what the route is: its prefix and its length, the tag that another router left on it, and the type that its protocol gives it. This chapter covers exam objectives 3.2.5 to 3.2.8: tags, access lists, prefix lists and prefix sets, route types. IOS XR comes first, with the IOS XE form next to it. The tests on BGP attributes are in chapter 35, and the faults of complete OSPF and IS-IS policies in chapter 36.

<!-- section: prefix-sets | objectives: 3.2.7 -->
## Prefix sets: an address and a range of lengths

Each entry of a prefix set gives an address, a mask length and, if needed, a range of accepted lengths. A route matches when its first bits are those of the entry **and** its length is in the range.

| Entry (IOS XR) | Lengths accepted | Matches |
| --- | --- | --- |
| `10.0.2.0/24` | 24 only | 10.0.2.0/24 |
| `10.0.2.1` | 32 only | 10.0.2.1/32: without a mask, the length is 32 (128 for IPv6) |
| `10.0.4.0/24 le 28` | 24 to 28 | 10.0.4.0/24 and its subnets down to /28 |
| `10.0.3.0/24 ge 28` | 28 to 32 | The subnets /28 to /32, **not** the /24 |
| `10.0.5.0/24 ge 26 le 30` | 26 to 30 | The subnets /26 to /30 |
| `10.0.6.0/24 eq 28` | 28 only | The sixteen /28 of 10.0.6.0/24 |
| `0.0.0.0/0` | 0 only | The default route |
| `0.0.0.0/0 le 32` | 0 to 32 | All IPv4 routes |

Three rules explain the table:

- Without `ge`, the minimum is the length of the mask.
- Without `le`, the maximum is the length of the mask, but it becomes 32 (or 128) as soon as `ge` is present.
- `eq` gives one length.

Some entries are refused: `10.1.1.1 ge 16` (a range needs a mask), `10.1.3.0/24 le 23` (the maximum is shorter than the mask), `10.1.4.0/24 ge 33`, and `10.1.5.0/25 ge 29 le 28` (the minimum is above the maximum).

> **Exam trap.** `0.0.0.0` without a mask is a host route, 0.0.0.0/32. The default route is `0.0.0.0/0`, without `le`: with `le 32`, the entry takes everything.

<!-- section: prefix-lists | objectives: 3.2.7 -->
## Prefix sets and prefix lists compared

| Point | Prefix set (IOS XR) | Prefix list (IOS XE) |
| --- | --- | --- |
| Example | `10.20.0.0/16 le 24` in `prefix-set LAB` | `ip prefix-list LAB seq 5 permit 10.20.0.0/16 le 24` |
| Action in the list | None: member or not | `permit` or `deny` on each line |
| Order of the lines | Without importance | Sequence numbers: the first match decides |
| No match | The condition is false | Implicit deny |
| Exact length inside a prefix | `eq 28`, or `ge 28 le 28` | A range with `ge` and `le` |
| Minimum equal to the mask | Accepted: `10.0.0.0/8 ge 8 le 25` appears in Cisco's examples | The documented rule is mask `<` `ge` `<` `le`: write only `le 25` |
| Used by | `destination in`, `next-hop in`, `source in`, `rib-has-route in` | `match ip address prefix-list`, BGP neighbor `prefix-list` |

A prefix is evaluated in the same way in both. Work it out on this example. A customer announces five routes, and R1 tests `destination in (198.51.100.0/24 ge 26 le 28)`:

| Route | First 24 bits | Length | Match? |
| --- | --- | --- | --- |
| 198.51.100.0/24 | Right | 24: too short | No |
| 198.51.100.64/26 | Right | 26 | Yes |
| 198.51.100.16/28 | Right | 28 | Yes |
| 198.51.100.8/30 | Right | 30: too long | No |
| 198.51.101.0/26 | Wrong | 26 | No |

To accept the /24 as well, use `198.51.100.0/24 le 28`, which also accepts /25, or two entries: `198.51.100.0/24, 198.51.100.0/24 ge 26 le 28`.

> **Exam trap.** The route 198.51.0.0/16 doesn't match `198.51.100.0/24 le 28`, although it contains it. An entry finds the prefix and its subnets, never the shorter prefixes above.

<!-- section: acls | objectives: 3.2.6 -->
## Access lists that select routes

An access list was made for packets. On IOS XE, it can also select routes, in a route map (`match ip address 10`) or in a BGP `distribute-list`. Then it is compared with the prefix, not with traffic.

| List (IOS XE) | What it compares | Example |
| --- | --- | --- |
| Standard ACL | The network address only | `access-list 10 permit 10.20.0.0 0.0.255.255` accepts 10.20.0.0/16, 10.20.5.0/24 and also 10.20.0.0/15 |
| Extended ACL on a BGP neighbor | The "source" field is the network, the "destination" field is the mask | `access-list 101 permit ip 10.20.0.0 0.0.0.0 255.255.0.0 0.0.0.0` accepts only 10.20.0.0/16 |
| Prefix list | Address and length | `10.20.0.0/16` accepts only this route |

In the wildcard mask, a bit 0 must match and a bit 1 is ignored. `access-list 103 permit ip 0.0.0.0 255.255.255.255 255.255.255.0 0.0.0.255` therefore accepts every prefix from /24 to /32, and `0.0.0.0/0 ge 24` says the same in a prefix list. Cisco recommends prefix lists for this work. An ACL remains useful for patterns that a prefix list can't express, such as the odd third bytes.

On IOS XR, a route policy tests prefixes with prefix sets, not with an `ipv4 access-list`.

- A prefix set accepts entries of the ACL kind: an address and a wildcard mask, with the same meaning of bits 0 and 1. `10.1.1.1 0.255.0.255` finds the routes whose first byte is 10 and third byte is 1, so a non-contiguous pattern is possible in RPL.
- OSPF accepts an access list or a route policy in `distribute-list … in`, not both: configuring one removes the other. This filter limits the routes that the router installs; it doesn't change OSPF for the neighbors.

> **Exam trap.** A `deny` in an ACL or a prefix list called by a route map doesn't refuse the route by itself: this entry of the route map doesn't match, and the evaluation goes to the next entry.

<!-- section: tags | objectives: 3.2.5 -->
## Tags: a note left for another router

A tag is a 32-bit number attached to a route. The protocol doesn't use it to choose a path. A router writes it when it injects the route, and another one reads it to know where the route comes from.

| Protocol | Where the tag travels |
| --- | --- |
| OSPF | External route tag field of the external LSA; internal routes have none |
| IS-IS | Administrative tag, a sub-TLV of the extended reachability TLVs, so it needs wide metrics (RFC 5130). 0 means "no tag" |
| BGP | Doesn't carry it: use a community (chapter 35). `set tag` at `table-policy` marks the BGP routes in the local routing table only |

| Action | IOS XR | IOS XE |
| --- | --- | --- |
| Write | `set tag 100` | `set tag 100` |
| Read one value | `tag eq 100` or `tag is 100` | `match tag 100` |
| Read several | `tag ge 100 and tag le 199` | `match tag 100 200` (either one), or `match tag list NAME` |

IOS XE also accepts a tag in dotted decimal: `set tag 0.0.1.44` is `set tag 300`. A `route-tag list` gives a tag in dotted decimal and a wildcard mask, for example `route-tag list SITES permit 10.10.10.0 0.0.0.7`. One entry of a route map matches tags or tag lists, not both.

The main use is the double redistribution point. Two routers, R1 and R2, redistribute in both directions between IS-IS and OSPF. Without a mark, a route that R1 takes from IS-IS to OSPF can return to IS-IS through R2. R1 writes a tag when it injects the route; R2 drops this tag in the other direction. Prefix filters can do the same, but each new prefix must be added to them. A tag needs no change.

Remember where a tag can be tested: at `redistribute` and BGP `network`, and in the OSPF `distribute-list`, but not at a BGP neighbor (chapter 32).

<!-- section: route-types | objectives: 3.2.8 -->
## Route types: how the protocol learned it

`route-type is` tests the type of a route when it is redistributed into BGP, OSPF or IS-IS. The IOS XR command reference gives these values:

| Value (IOS XR) | Routes | IOS XE: `match route-type` |
| --- | --- | --- |
| `internal` | OSPF intra-area **and** inter-area | `internal` |
| `type-1`, `type-2` | OSPF external, type 1 or 2 | `external type-1`, `external type-2`, or `external` for both |
| `level-1`, `level-2` | IS-IS, one level | `level-1`, `level-2` |
| `interarea` | **IS-IS** inter-area routes | – |
| `local` | BGP routes generated locally | `local` |

One value is tested at a time: write `route-type is type-1 or route-type is type-2` for all OSPF external routes.

Under `router ospf` on IOS XR, the `redistribute ospf` command has its own filter: `match internal`, `match external` or `match nssa-external`. Without `match`, all types are taken. If the keyword stands next to a route policy, the policy runs first and the keywords apply after it. A route must therefore satisfy both.

> **Exam trap.** `interarea` looks like the OSPF inter-area routes of the type 3 LSAs. In the command reference, it is an IS-IS type. The OSPF inter-area routes are in `internal`.

<!-- section: case | objectives: 3.2.5, 3.2.7, 3.2.8 -->
## The three tests in one policy

R1 redistributes OSPF process 1 into OSPF process 2, without the `match` keyword. Requirement: only the internal routes and the external routes with tag 100, and never a prefix longer than /28. Everything accepted receives tag 200, so that process 1 can recognize it if it comes back.

```text
RP/0/RP0/CPU0:R1# show rpl route-policy OSPF1-TO-OSPF2
route-policy OSPF1-TO-OSPF2
  if destination in (0.0.0.0/0 ge 29) then
    drop
  endif
  if route-type is internal or tag eq 100 then
    set tag 200
  endif
end-policy
RP/0/RP0/CPU0:R1# configure
RP/0/RP0/CPU0:R1(config)# router ospf 2
RP/0/RP0/CPU0:R1(config-ospf)# redistribute ospf 1 route-policy OSPF1-TO-OSPF2
RP/0/RP0/CPU0:R1(config-ospf)# commit
```

No `pass` is needed: `set tag` accepts the route. The condition `tag eq 100` reads the tag that the route had on arrival.

| Route of OSPF 1 | Length | Second test | Result |
| --- | --- | --- | --- |
| 198.51.100.0/26, inter-area | 26 | Internal | Redistributed, tag 200 |
| 203.0.113.4/30, intra-area | 30 | Not reached | Dropped |
| 192.0.2.0/24, external type 2, tag 100 | 24 | Tag 100 | Redistributed, tag 200 |
| 10.50.0.0/16, external type 1, no tag | 16 | False | Default drop |

| Symptom | Cause to check |
| --- | --- |
| The subnets are missing, the aggregate is present | Entry without `le`: exact length |
| The aggregate is missing, the subnets are present | `ge` above the mask length |
| All routes match an entry written for the default route | `0.0.0.0/0 le 32` |
| Loopbacks lost by an "all routes" filter | `le 24` or `le 28` excludes the /32 |
| Tagged routes not recognized | Other value at the origin, or a protocol that didn't carry the tag |
| Longer prefixes pass an IOS XE standard ACL | The ACL doesn't see the length |

<!-- section: key-points -->
## Key points

- No `ge` or `le`: exact length. `le` alone starts at the mask length. `ge` alone goes to 32 or 128. `eq`: one length.
- No mask means /32 or /128. The default route is `0.0.0.0/0` alone.
- A prefix set has members, without order or `deny`; a prefix list has ordered `permit` and `deny` lines.
- A standard ACL ignores the length; an extended ACL on a BGP neighbor compares network and mask.
- RPL uses prefix sets, not access lists; OSPF `distribute-list in` accepts one or the other.
- A tag is a 32-bit note without effect on the path, useful at double redistribution points. BGP doesn't carry it.
- `route-type is internal` includes OSPF inter-area routes; `interarea` belongs to IS-IS.
