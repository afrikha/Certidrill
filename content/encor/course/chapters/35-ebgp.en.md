BGP is the routing protocol between autonomous systems (AS): an enterprise uses it to reach one or two service providers, and to advertise its own public prefixes. ENCOR limits the topic to **eBGP between directly connected neighbors**: you configure a session, verify it with `show ip bgp summary` and `show ip bgp`, explain why a neighbor is stuck in a state, and predict which path the best path algorithm selects. Most questions show a short configuration and an output, then ask why a session or a prefix is missing, or which path is installed.

<!-- section: bgp-basics | objectives: 3.2.3 -->
## How BGP differs from an IGP

| Item | BGP (IOS XE) |
| --- | --- |
| Transport | TCP port 179; neighbors are configured one by one, never discovered |
| eBGP / iBGP | eBGP: the neighbor is in another AS; iBGP: the neighbor is in the same AS |
| Administrative distance | eBGP 20, iBGP 200 |
| Timers | Keepalive 60 s, holdtime 180 s (RFC 4271: holdtime is 0 or at least 3 s) |
| Messages | OPEN (1), UPDATE (2), NOTIFICATION (3), KEEPALIVE (4) |
| Metric | None: a path is chosen by comparing attributes (best path algorithm) |
| Loop prevention | A router rejects an update whose AS_PATH already contains its own AS |
| Router ID | `bgp router-id`, otherwise the highest IPv4 address of a loopback interface, otherwise the highest IPv4 address of an active physical interface |

An eBGP neighbor is normally on a shared subnet: the next hop of every route it sends is its own address on that link (RFC 4271). A NOTIFICATION message closes the session, and BGP goes back to Idle.

> **Exam trap.** BGP has no hello discovery. A neighbor that is configured on one side only never comes up, whatever the IP connectivity: both routers need a `neighbor ... remote-as` statement that points at the other.

<!-- section: ebgp-configuration | objectives: 3.2.3 -->
## Configuring eBGP between directly connected routers

Topology for the whole chapter: R1 (AS 65001) has a LAN 10.10.0.0/24 and connects to R2 (AS 65002, a provider) on 192.0.2.0/30. R1 is .1, R2 is .2.

```text
R1(config)# router bgp 65001
R1(config-router)# bgp router-id 10.255.0.1
R1(config-router)# bgp log-neighbor-changes
R1(config-router)# neighbor 192.0.2.2 remote-as 65002
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor 192.0.2.2 activate
R1(config-router-af)# network 10.10.0.0 mask 255.255.255.0
R1(config-router-af)# end
```

```text
R2(config)# router bgp 65002
R2(config-router)# neighbor 192.0.2.1 remote-as 65001
R2(config-router)# address-family ipv4 unicast
R2(config-router-af)# neighbor 192.0.2.1 activate
R2(config-router-af)# network 203.0.113.0 mask 255.255.255.0
R2(config-router-af)# end
```

What each line decides:

| Command | Effect |
| --- | --- |
| `router bgp 65001` | Starts the BGP process with the **local** AS; one BGP process per router |
| `neighbor 192.0.2.2 remote-as 65002` | Remote AS different from the local AS: eBGP; same AS: iBGP |
| `address-family ipv4 unicast` + `neighbor ... activate` | Enables IPv4 unicast prefixes with that neighbor. IPv4 unicast is activated by default for each session unless `no bgp default ipv4-unicast` is configured; then `activate` is mandatory |
| `network 10.10.0.0 mask 255.255.255.0` | Originates the prefix, **only if an exact route** (same prefix and mask) is in the routing table |
| `bgp log-neighbor-changes` | Logs session up/down events as syslog messages |

The `network` command does not enable BGP on interfaces, unlike OSPF or EIGRP: it selects prefixes to advertise. With a mask, the prefix must exist in the routing table with exactly that mask: a connected /24, a static route or an IGP route. A static route to Null0 is the usual way to originate a summary that has no exact route.

> **Exam trap.** `network 10.10.0.0 mask 255.255.0.0` advertises nothing when the routing table only holds 10.10.0.0/24 and 10.10.1.0/24. `show ip bgp 10.10.0.0/16` then returns `% Network not in table`. Fix: `ip route 10.10.0.0 255.255.0.0 Null0`, or a `network` statement per /24.

**Peering between loopbacks.** By default, IOS XE expects an eBGP neighbor to be on a directly connected network. When two directly connected routers peer between loopbacks (to survive the failure of one of two parallel links), each side needs a route to the other loopback, `update-source`, and either `disable-connected-check` or `ebgp-multihop`:

```text
R1(config)# ip route 10.255.0.2 255.255.255.255 192.0.2.2
R1(config)# router bgp 65001
R1(config-router)# neighbor 10.255.0.2 remote-as 65002
R1(config-router)# neighbor 10.255.0.2 update-source Loopback0
R1(config-router)# neighbor 10.255.0.2 disable-connected-check
```

Without `update-source`, R1 sources the TCP session from its outgoing interface address, which R2 does not know as a neighbor, so the session does not form.

<!-- section: neighbor-states | objectives: 3.2.3 -->
## Neighbor states and session troubleshooting

| State | What is happening |
| --- | --- |
| Idle | Waiting for a start event; also entered after an error or a NOTIFICATION. `Idle (Admin)` means `neighbor ... shutdown` |
| Connect | Waiting for the TCP three-way handshake to complete |
| Active | The TCP attempt failed; BGP keeps trying to open the TCP connection |
| OpenSent | TCP is up; OPEN sent, waiting for the neighbor's OPEN |
| OpenConfirm | OPEN received and accepted; waiting for a KEEPALIVE |
| Established | Session up: UPDATE messages carry the prefixes |

> **Exam trap.** **Active is not a good state.** A neighbor that stays in Active (or cycles Idle, Connect, Active) never completed TCP: no route to the neighbor address, a wrong neighbor address, TCP 179 blocked by an ACL, or a source address the other side does not expect.

```text
R1# show ip bgp summary
BGP router identifier 10.255.0.1, local AS number 65001
BGP table version is 4, main routing table version 4
Neighbor        V           AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
192.0.2.2       4        65002      14      12        4    0    0 00:08:12        1
198.51.100.6    4        65003       0       0        1    0    0 never    Idle
```

| Field | Reading |
| --- | --- |
| `AS` | The remote AS configured for the neighbor (eBGP here: different from 65001) |
| `Up/Down` | Time in the current state; `never` = the session has never been Established |
| `State/PfxRcd` | A **number** = Established, with the count of prefixes received; a **word** (Idle, Active...) = not Established |
| `InQ` / `OutQ` | Messages waiting to be processed or sent; normally 0 |

When TCP completes but the OPEN is rejected, the router sends a NOTIFICATION and logs it. Two common cases:

```text
%BGP-3-NOTIFICATION: sent to neighbor 198.51.100.6 passive 2/2 (peer in wrong AS) 2 bytes FE06
%BGP-3-NOTIFICATION: sent to neighbor 198.51.100.6 passive 2/3 (BGP identifier wrong) 4 bytes 0AFF0001
```

The first line means the AS carried in the neighbor's OPEN (0xFE06 = 65030) is not the `remote-as` configured locally (65003); the second, a router ID conflict (0x0AFF0001 = 10.255.0.1, the local router ID). Other causes of a session that does not come up: MD5 password mismatch (`%TCP-6-BADAUTH` messages), `neighbor ... password` on one side only, and loopback peering without `update-source` or the connected check settings above.

| Symptom | Likely cause |
| --- | --- |
| `Idle` with `never`, no log | Neighbor shut down, or no route to the neighbor address |
| `Active` | TCP 179 not completing: routing, ACL, wrong address, wrong source |
| Session drops 180 s after keepalives stop arriving | Holdtime expired: NOTIFICATION `hold time expired` |
| Established, 0 prefixes received | The neighbor's `network` has no exact route, or a filter |
| Prefix in `show ip bgp` but not in the routing table | Next hop inaccessible, or a route with a lower AD wins (RIB failure) |

<!-- section: bgp-table | objectives: 3.2.3 -->
## Reading the BGP table

`show ip bgp` lists every path received and originated; `show ip route bgp` shows only the best paths installed in the routing table. Output of R1 (legend lines omitted):

```text
R1# show ip bgp
BGP table version is 4, local router ID is 10.255.0.1
     Network          Next Hop            Metric LocPrf Weight Path
 *>  10.10.0.0/24     0.0.0.0                  0         32768 i
 *>  203.0.113.0/24   192.0.2.2                0             0 65002 i
```

| Column | Meaning |
| --- | --- |
| `*` / `>` | Valid path / best path (only best paths are installed and advertised) |
| `Next Hop` | `0.0.0.0` = originated by this router; otherwise the eBGP neighbor's address |
| `Metric` | MED (multi-exit discriminator) |
| `LocPrf` | Local preference (default 100, carried only inside the AS) |
| `Weight` | Cisco-specific, local to the router: 32768 for locally sourced routes, 0 for learned routes |
| `Path` | AS_PATH, nearest AS first, then the origin code: `i` IGP (`network`), `e` EGP, `?` incomplete (redistribution) |

<!-- section: best-path | objectives: 3.2.3 -->
## The best path selection algorithm

When several valid paths exist for a prefix, IOS XE compares them in this order and stops at the first difference. A path whose next hop is unreachable is not a candidate.

| Step | Prefer | Default and scope |
| --- | --- | --- |
| 1 | Highest **weight** | 0 learned, 32768 local; Cisco-specific, never advertised |
| 2 | Highest **local preference** | 100; shared with iBGP peers only |
| 3 | Locally originated (`network`, aggregate, redistribution) | `network` and redistributed paths beat a local aggregate |
| 4 | Shortest **AS_PATH** | Prepending the own AS lengthens it |
| 5 | Lowest **origin** type | IGP before EGP before incomplete |
| 6 | Lowest **MED** | Missing MED = 0; compared only between paths from the same neighboring AS unless `bgp always-compare-med` |
| 7 | **eBGP** over iBGP | |
| 8 | Lowest IGP metric to the next hop | |
| 9 | Multipath check | Several paths installed if `maximum-paths` allows |
| 10 | Oldest eBGP path | Skipped with `bgp bestpath compare-routerid`, or when the paths come from the same router ID |
| 11 | Lowest neighbor **router ID** | |
| 12 | Shortest cluster list | Route reflection (iBGP) |
| 13 | Lowest neighbor address | |

Direction of influence, the most frequent exam angle:

| Goal | Attribute | Where it is set |
| --- | --- | --- |
| Choose the exit on one router only | Weight (`neighbor 192.0.2.2 weight 200`) | Inbound, local to that router |
| Choose the exit for every router of the AS | Local preference (`bgp default local-preference`, or a route map) | Inbound, carried in iBGP |
| Influence how other ASes enter yours | AS_PATH prepending (longer path is less preferred), MED toward one neighboring AS | Outbound advertisements |

Worked example, once R3 is up: R1 receives 172.20.0.0/16 from R2 (AS 65002, path `65002 64999`) and from R3 (AS 65003, path `65003`). Weights 0, local preference 100 on both: step 4 selects R3 (one AS against two). With `neighbor 192.0.2.2 weight 200` on R1, step 1 selects R2 before AS_PATH is looked at.

> **Exam trap.** Weight beats every other attribute, but only on the router where it is configured. Local preference is the tool for the whole AS. MED is the **lowest** wins attribute; weight and local preference are **highest** wins.

> **Exam tip.** Recite the first steps as "weight, local preference, locally originated, AS_PATH, origin, MED, eBGP over iBGP, IGP metric". Most ENCOR best path questions are settled in the first five steps; tie-breakers (oldest path, router ID, neighbor address) only matter when every attribute is equal.

<!-- section: key-points -->
## Key points

- eBGP: neighbor in another AS, AD 20; iBGP AD 200; TCP 179; keepalive 60 s, holdtime 180 s.
- Configure: `router bgp <local-as>`, `neighbor <ip> remote-as <remote-as>`, `address-family ipv4 unicast`, `neighbor <ip> activate`, `network <prefix> mask <mask>`.
- `network` with a mask needs an exact route in the routing table; Null0 static route for summaries.
- Loopback peering on directly connected routers: route to the loopback, `update-source`, plus `disable-connected-check` or `ebgp-multihop`.
- States: Idle, Connect, Active, OpenSent, OpenConfirm, Established; stuck in Active = TCP problem.
- `show ip bgp summary`: a number in State/PfxRcd = Established.
- Best path: weight, local preference, locally originated, AS_PATH, origin, MED, eBGP over iBGP, IGP metric, then tie-breakers.
- Weight is local and Cisco-specific; local preference is AS-wide; MED lowest wins, compared only within the same neighboring AS by default.
