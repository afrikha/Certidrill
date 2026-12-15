Route maps are the policy language of IOS XE routing: the same `route-map` decides what is redistributed, which routes OSPF installs, which BGP attributes are set and, in chapter 13, how packets are policy-routed. Loop prevention and summarization use them too, alongside protocol mechanisms such as split horizon, route poisoning and discard routes. ENARSI objectives 1.2, 1.3 and 1.5 are all "Troubleshoot": stems show a route map, a summary command or a routing table and ask why a prefix is missing, why it loops, or which change fixes it.

<!-- section: route-map-logic | objectives: 1.2.1 -->
## How a route map is evaluated

A route map is a list of entries (clauses), each with an action (`permit` or `deny`), a sequence number, `match` clauses and `set` clauses.

| Rule | Consequence |
| --- | --- |
| Entries are evaluated by sequence number, lowest first; the first matching entry decides | A broad `permit 10` placed before a specific `deny 20` makes the deny unreachable |
| `route-map NAME` without a number creates sequence 10, and without an action the entry is `permit` | Give explicit numbers, in steps of 10 as Cisco recommends, to leave room for later entries |
| Several `match` commands in one entry: **all** must match (AND) | `match tag 100` plus `match ip address prefix-list A` matches only tagged routes that are in A |
| Several values in one `match` command: **any** may match (OR) | `match tag 100 200` matches either tag |
| An entry without `match` matches everything | An empty `permit` entry at the end passes the remaining routes unchanged; an empty `deny` blocks them |
| An entry without `set` changes nothing | A `permit` entry with only `match` filters without modifying |
| A route that matches no entry is denied (implicit deny) | For redistribution it is not redistributed |
| A route **denied by the ACL or prefix list** of a `match` clause does not match that entry, even in a `permit` or `deny` entry | Evaluation continues with the next entry; it is not dropped by that entry |

Prefix lists are the usual match tool for routes, because they check the prefix length as well as the address:

| Entry | Matches |
| --- | --- |
| `ip prefix-list A seq 5 permit 10.20.0.0/16` | Exactly 10.20.0.0/16, nothing longer |
| `ip prefix-list A seq 5 permit 10.20.0.0/16 le 24` | 10.20.0.0/16 and every prefix inside it from /16 to /24 |
| `ip prefix-list A seq 5 permit 10.20.0.0/16 ge 24` | Every prefix inside 10.20.0.0/16 from /24 to /32: with `ge` alone, the range runs to 32 bits |
| `ip prefix-list A seq 5 permit 0.0.0.0/0 le 32` | Every prefix (the usual "permit any") |

Cisco's command reference writes the rule as `length < ge < le <= 32`. A prefix list also ends with an implicit deny, and sequence numbers advance by 5 when omitted.

> **Exam trap.** In a `deny` entry, `match ip address prefix-list A` where A *denies* a prefix does not block that prefix: the entry simply does not match, and the next entry may well permit it. To block a prefix, **permit** it in the prefix list and use it in a `deny` entry.

<!-- section: route-map-uses | objectives: 1.2.1 -->
## Where route maps act: attributes, tags and filters

| Use | Attached with | Typical `match` | Typical `set` |
| --- | --- | --- | --- |
| Redistribution into any protocol | `redistribute ospf 1 route-map NAME` | `ip address prefix-list`, `tag`, `route-type`, `metric`, `interface` | `metric` (five values for EIGRP), `metric-type type-1`, `tag` |
| OSPF inbound filter | `distribute-list route-map NAME in` under `router ospf` | `tag`, `route-type`, `ip address`, `ip next-hop`, `ip route-source`, `interface`, `metric` | None needed: only matching routes are installed |
| BGP neighbor policy (chapter 19) | `neighbor 192.0.2.1 route-map NAME in` or `out` | `ip address prefix-list`, `as-path`, `community` | `local-preference`, `as-path prepend`, `community`, `metric` (MED) |
| Conditional default route in OSPF | `default-information originate route-map NAME` | A prefix that must exist | None |
| Policy-based routing (chapter 13) | `ip policy route-map NAME` on an interface | `ip address` (ACL), `length` | `ip next-hop`, `ip default next-hop` |

Details that decide answers:

- `set metric` takes one value for OSPF, BGP and RIP, but five values (bandwidth, delay, reliability, load, MTU) for EIGRP.
- `set metric-type` (`internal`, `external`, `type-1`, `type-2`) is not supported when redistributing into BGP.
- OSPF `distribute-list ... in` filters what goes into the **routing table**; OSPF still floods the LSAs, so downstream routers keep the routes. It is not an LSA filter.
- A tag set by `set tag` is carried by EIGRP external routes and OSPF external LSAs, and read by `match tag` on another router: this is how a boundary router recognizes routes that came from the other domain (chapter 11).

<!-- section: route-map-troubleshooting | objectives: 1.2.1 -->
## Troubleshooting a route map

R1 redistributes EIGRP into OSPF. The requirement: send the server subnets 10.20.1.0/24 to 10.20.9.0/24 as E1 routes and every other EIGRP route as usual. After the change, OSPF routers see **no** EIGRP route at all.

```text
R1(config)# ip prefix-list SERVERS seq 5 permit 10.20.0.0/16
R1(config)# route-map EIGRP-TO-OSPF permit 10
R1(config-route-map)# match ip address prefix-list SERVERS
R1(config-route-map)# set metric-type type-1
R1(config-route-map)# exit
R1(config)# router ospf 1
R1(config-router)# redistribute eigrp 100 subnets route-map EIGRP-TO-OSPF
```

Two faults: the prefix list matches only the /16 itself (no `le 24`), so no /24 server subnet matches; and the route map has no entry for the other routes, so the implicit deny removes them. Fix:

```text
R1(config)# ip prefix-list SERVERS seq 5 permit 10.20.0.0/16 le 24
R1(config)# route-map EIGRP-TO-OSPF permit 20
```

| Symptom | Cause |
| --- | --- |
| No route redistributed, or only the ones in the first entry | Missing final `permit` entry (implicit deny) |
| A `deny` entry never takes effect | A lower-numbered `permit` already matched the routes |
| Routes matched by one condition are ignored | Two `match` commands in one entry are ANDed; use two entries for OR |
| Set action applied to the wrong routes | Entry without `match` (matches all) placed before the intended entry |
| OSPF neighbors still have a route filtered with `distribute-list in` on R1 | It only filters R1's routing table |
| Tagged routes are not recognized | `set tag` on one boundary, `match tag` on another value at the other |

`show route-map NAME` lists each entry with its match and set clauses; `show ip prefix-list` lists the prefix-list entries.

<!-- section: loop-prevention | objectives: 1.3.1 -->
## Loop prevention mechanisms

| Mechanism | Protocols | How it prevents loops |
| --- | --- | --- |
| Split horizon | EIGRP, RIP | Never advertise a route out of the interface through which it was learned. Enabled by default on all interfaces |
| Poison reverse and route poisoning | EIGRP, RIP | Advertise a lost or returned route as unreachable (EIGRP: maximum metric; RIP: metric 16) instead of silently dropping it, so neighbors stop using it at once |
| Feasibility condition | EIGRP | A backup path is used only if the neighbor's reported distance is lower than the feasible distance (chapter 15) |
| Area hierarchy | OSPF | Inside an area every router computes SPF on the same database; inter-area routes all go through area 0 (virtual links, chapter 17) |
| AS_PATH check | eBGP | A router drops an update that already contains its own AS number, also inside the AS_SET of an aggregate |
| iBGP split horizon | iBGP | A route learned from an iBGP peer is not advertised to other iBGP peers (full mesh or route reflector, chapter 18) |
| Tags | Redistribution | Mark routes at one boundary, deny them at the other (chapter 11) |
| Filtering | Any | Prefix lists, distribute lists and route maps that block prefixes from re-entering their source domain |
| Discard routes (Null0) | EIGRP, OSPF summaries | The summarizing router drops packets to unused parts of its summary instead of following a default route back to the sender |

Split horizon must sometimes be **disabled**: on a hub whose single multipoint interface (DMVPN, chapters 22 and 23) connects several spokes, routes learned from one spoke must be advertised to the others through the same interface.

```text
R1(config)# interface Tunnel0
R1(config-if)# no ip split-horizon eigrp 100
```

In EIGRP named mode, the command is `no split-horizon` under `af-interface Tunnel0`. Keep the change to the interfaces that need it, such as the hub's multipoint tunnel.

> **Exam trap.** OSPF is link state: it has no split horizon, and `distribute-list ... in` does not stop LSA flooding. A stem that offers "disable split horizon" for an OSPF problem, or expects a distribute list on R1 to hide a prefix from R1's OSPF neighbors, offers a wrong answer.

<!-- section: summarization | objectives: 1.5.1, 1.3.1 -->
## Manual and automatic summarization

| Protocol | Automatic | Manual (IOS XE) | Discard route |
| --- | --- | --- | --- |
| EIGRP | `auto-summary` summarizes at classful boundaries. Disabled by default on current releases: the command reference records the change to disabled in 15.0(1)M, and the Catalyst 9300 IOS XE 17.15 guide lists it as disabled. Some IOS XE 17 routing guide pages still say enabled, so check `show ip protocols` | Per interface: `ip summary-address eigrp 100 172.16.0.0 255.255.0.0` (classic), `summary-address 172.16.0.0 255.255.0.0` under `af-interface` (named) | Null0 route, AD 5 |
| OSPF | None | ABR: `area 1 range 10.1.0.0 255.255.0.0` (type 3; `not-advertise` hides the range; `cost` sets its metric). ASBR: `summary-address 172.20.0.0 255.255.0.0` (external type 5 or 7; `not-advertise`) | Internal (from `area range`) AD 110, external (from `summary-address`) AD 254; both on by default, `no discard-route internal` or `external` removes them |
| BGP | `auto-summary`, disabled by default | `aggregate-address 198.51.100.0 255.255.255.0` with `summary-only`, `as-set` or `suppress-map` | The aggregate is installed as a local BGP route (AD 200) |

**EIGRP** advertises the summary only out of the interface where it is configured, suppresses the components there, and gives the summary the lowest metric among its components (named mode `summary-metric` fixes the value instead). `leak-map` on the summary command lets chosen components through. The summarizing router installs the summary to Null0:

```text
R2# show ip route | include Null0
D        172.16.0.0/16 is a summary, 00:05:12, Null0
```

A summary of 0.0.0.0/0 creates a Null0 default route with AD 5, which replaces a default route the router learned from elsewhere. Cisco's floating summary avoids this by giving the summary's discard route a higher AD. The IOS XE 17 EIGRP guide shows it in both modes: `ip summary-address eigrp 100 0.0.0.0 0.0.0.0 250` in classic mode, and a distance after the mask under `af-interface` in named mode (its example: `summary-address 192.168.0.0 255.255.0.0 95`). The EIGRP command reference, however, says the distance argument of `ip summary-address eigrp` was removed in IOS XE Release 3.2S and points to `summary-metric` instead. Expect questions on the principle (a summary AD above that of the learned route), not on one release's syntax.

**OSPF** summarizes only at area or domain borders: `area range` acts on an ABR for routes of that area, `summary-address` on an ASBR for redistributed routes. An `area range` on a router that is not an ABR, or for the wrong area number, changes nothing.

**BGP** creates the aggregate only if at least one more-specific route of the range is in the BGP table. Without `summary-only`, the aggregate and the specifics are advertised; `summary-only` suppresses all specifics, `suppress-map` only the ones it matches. Without `as-set`, the aggregate carries the ATOMIC_AGGREGATE attribute and loses the AS numbers of its components; `as-set` keeps them as an AS_SET, so an AS that contributed a component rejects the aggregate (loop prevention).

<!-- section: summarization-troubleshooting | objectives: 1.5.1, 1.3.1 -->
## Troubleshooting summarization

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Two sites of 172.16.0.0/16 separated by another network reach each other only partly | Discontiguous network with automatic summarization on | `no auto-summary` (EIGRP or BGP) |
| Specific routes still advertised next to the summary | EIGRP summary on another interface; BGP without `summary-only`; OSPF `summary-address` used for internal routes | Configure it on the right interface, router or command |
| The summary is not advertised | No component route; `area range` not on an ABR or in the wrong area; BGP aggregate without a component in the BGP table | Check the components first |
| A failed subnet inside the summary still attracts traffic, dropped at the summarizing router | Expected: the summary stays while any component exists, and the discard route drops the traffic | Accept, or advertise the subnet with `leak-map` |
| Learned default route replaced by Null0 | EIGRP summary of 0.0.0.0/0 with AD 5 | Floating summary (AD 250) |
| Packets to an unused part of a summary loop between two routers | Discard route removed (`no discard-route`) while a default route points back | Restore the discard route, or add a static route to Null0 for the summary range |

<!-- section: key-points -->
## Key points

- Route maps: lowest sequence first, first match wins, default sequence 10 and action `permit`; match commands ANDed, values inside one match ORed; no match = everything; implicit deny at the end; an ACL or prefix-list deny inside a clause only means "this entry does not match".
- Prefix lists check length: no `ge`/`le` = exact length; `le 24` includes longer prefixes up to /24; `ge 24` alone runs from /24 to /32.
- OSPF `distribute-list in` filters the local routing table, not LSAs. `set metric` takes five values for EIGRP; `set metric-type` is not for BGP.
- Loop prevention: split horizon (on by default, off on a DMVPN hub), poison reverse, feasibility condition, OSPF areas, BGP AS_PATH and iBGP rules, tags, filters, Null0 discard routes.
- Summaries: EIGRP per interface (Null0, AD 5, lowest component metric); OSPF `area range` on ABRs (discard AD 110) and `summary-address` on ASBRs (discard AD 254); BGP `aggregate-address` needs a component, `summary-only` hides specifics, `as-set` keeps AS numbers.
