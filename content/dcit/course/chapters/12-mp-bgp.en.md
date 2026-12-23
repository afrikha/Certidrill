BGP problems fall into three families: the session doesn't come up, the session is up but an address family is silent, or the route arrives and isn't used. Each family has its own evidence, so the first job is to decide which one you have. This chapter applies the method of chapter 11 to multiprotocol BGP (MP-BGP). EVPN route faults are in chapter 16. Topology:

```text
WAN1 (AS 64600) 203.0.113.1/30 --- 203.0.113.2/30 BL-1 (border leaf, lo0 10.0.0.21)
AS 65001: LEAF-1 (lo0 10.0.0.11), BL-1, and SPINE-1 (lo0 10.0.0.1), the route reflector
iBGP between loopbacks; OSPF carries the loopbacks and the fabric links
```

<!-- section: bgp-session-states | objectives: 1.1.2 -->
## Where a session stops

In the normal state, the last column of the summary contains a number: the session is established, and the number counts the prefixes received. A word in this column is the state of a session that isn't established.

```text
LEAF-1# show bgp ipv4 unicast summary
BGP summary information for VRF default, address family IPv4 Unicast
BGP router identifier 10.0.0.11, local AS number 65001
Neighbor        V    AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
10.0.0.1        4 65001     412     409       37    0    0 06:41:10 3
```

| State | What BGP is waiting for | Usual causes |
| --- | --- | --- |
| Idle | A start event; no connection is in progress | Neighbor shut down, session just reset |
| Connect, Active | A TCP connection on port 179 | Peer address unreachable, wrong source address, ACL, different MD5 passwords, eBGP peer not directly connected |
| OpenSent, OpenConfirm | The OPEN message, then the first keepalive | Wrong AS number, bad router ID, unsupported parameter |
| Established | Nothing: routes are exchanged | Go to the address families and the routes |

A failing session moves between these states, so one reading is weak evidence. `show bgp ipv4 unicast neighbors 10.0.0.1` also gives the previous state, the timers and the reason for the last reset.

Three causes are typical of a data center:

- **Loopback peering without `update-source`.** By default, the TCP connection uses the address of the outgoing interface. The peer has no neighbor configured with this address, so it refuses the connection.
- **eBGP between loopbacks.** Direct eBGP peers must be on a connected subnet. Use `ebgp-multihop`, or `disable-connected-check` for directly connected switches. On NX-OS, you must reset the session yourself after you configure either one.
- **IPv6-only VRF.** The router ID is an IPv4 address. A VRF without an IPv4 interface can't bring up an IPv6 neighbor until you configure `router-id` in this VRF.

> **Exam trap.** On NX-OS, `neighbor 10.0.0.1` with a correct `remote-as` and no `address-family` stays down. A perfect ping between the loopbacks doesn't change that: look at the configuration, not at the underlay.

<!-- section: bgp-session-evidence | objectives: 1.1.2 -->
## The evidence of a refused or lost session

BGP says why it closes a session. The NOTIFICATION message has a major code and a minor code (RFC 4271), and NX-OS prints them in the neighbor details:

| Major, minor | Meaning | Look for |
| --- | --- | --- |
| 2, 2 | Bad peer AS | `remote-as` on each end, and the log `BGP-3-BADPEERAS` |
| 2, 3 | Bad BGP identifier | An invalid or duplicate router ID |
| 4, 0 | Hold timer expired | Keepalives and updates lost for the whole hold time (180 s by default) |
| 6, 1 | Maximum number of prefixes reached | The log `BGP-4-PFXEXCEED` and the `maximum-prefix` limit. Without an option, the session stays down until a reset. `restart` tries again after a time in minutes, `warning-only` keeps the session |
| 6, 2 | Administrative shutdown | Someone entered `shutdown` under the neighbor |

Example of a log on BL-1:

```text
BGP-3-BADPEERAS: VRF default, Peer 203.0.113.1 - bad remote-as, expecting 64600 received 64601.
```

BL-1 expects 64600, and the other router says that it is in AS 64601. TCP works, since the OPEN message arrived. An ACL, a missing route or a wrong MD5 password is therefore impossible. The fix is to correct `remote-as` on BL-1, or the AS number on the peer, depending on which one follows the design.

**Worked case: a session that flaps every few minutes.** A session comes up, drops and comes up again. The neighbor details contain these lines:

```text
  BGP state = Established, up for 00:01:29
  Last reset by us 00:01:52, due to holdtimer expired error
  Reset error sent major: 4 minor: 0
  Last read 00:01:27, hold time = 180, keepalive interval is 60 seconds
```

| Hypothesis | What the evidence says |
| --- | --- |
| Wrong AS, wrong password | Excluded: the session reaches Established |
| Different timers | Excluded as a cause: BGP peers use the lower hold time |
| Packets lost on the way | Possible: nothing has been read for 87 seconds, although a keepalive is due every 60 |

The next question is which packets are lost. If the session drops when the peers exchange many prefixes, and `OutQ` stays above 0, suspect the **MTU**. The small OPEN message passes, but the full-size updates don't, and TCP holds back the keepalives sent after them. Ping from one peer to the other with `df-bit` and a large `packet-size`. If the small ping passes and the large one fails, correct the MTU of the interface or of the Layer 2 path between them.

> **Exam trap.** Longer BGP timers hide this problem for a while and don't solve it. Shorter timers make it worse.

<!-- section: bgp-address-families | objectives: 1.1.2 -->
## One session, several address families

One session carries several address families, each with its own table. The peers announce their families as capabilities and use only those that both ends support. So a session can be healthy for IPv4 and carry nothing for EVPN. Always read the summary **of the family that fails**: `show bgp l2vpn evpn summary`, `show bgp ipv6 unicast summary`, or `show bgp vrf <name> ipv4 unicast summary` for a tenant.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| IPv4 routes arrive from both peers, EVPN routes from one only | EVPN summary: `config peers 2, capable peers 1` | One peer didn't announce the family | `address-family l2vpn evpn` under the neighbor on that peer |
| One switch has no EVPN routes, its other families work | `nv overlay evpn` missing from its running configuration | EVPN control plane not enabled | `nv overlay evpn` |
| Family up, prefixes arrive, policies based on communities don't match | No community in the received route | `send-community` missing on the sender | `send-community` (standard) or `send-community extended` under its neighbor address family |
| Tenant peer missing from the summary | The neighbor is visible only with `vrf <name>` | Command run in the default VRF | Read the right VRF |

> **Exam trap.** "The BGP session is up" in a stem says nothing about the family that fails. Count the capable peers of that family before you suspect route targets or policies.

<!-- section: bgp-missing-routes | objectives: 1.1.2 -->
## The session is up, but the route isn't used

Follow the prefix from its origin to the routing table. At each stop, one command answers yes or no.

| Stop | Command | If the answer is no |
| --- | --- | --- |
| Does the sender advertise it? | `show bgp ipv4 unicast neighbors <peer> advertised-routes` on the sender | Outbound policy, missing redistribution, route reflection rule, AS check |
| Does it arrive before the policy? | `... received-routes` on the receiver (needs `soft-reconfiguration inbound`) | Sender side |
| Does it pass the inbound policy? | `... routes` on the receiver | Prefix list or route map |
| Is it the best path? | `show bgp ipv4 unicast <prefix>` | Next hop unreachable, or another path wins: read `not best reason` |
| Is it in the routing table? | `show ip route <prefix>` | A source with a lower administrative distance wins |

Two default rules explain many missing routes:

- **iBGP doesn't pass iBGP routes on.** A route learned from one iBGP peer isn't sent to another, except by a route reflector. If several leaves miss the routes of each other, check `route-reflector-client` under their neighbor entries on the spine: only the routes between two non-clients are lost.
- **iBGP has an administrative distance of 200.** If OSPF (110) knows the same prefix, the BGP path can be the best BGP path and still stay out of the routing table.

After a change of inbound policy, no session reset is needed: route refresh is enabled by default, and `clear bgp ipv4 unicast * soft in` asks for the routes again.

**Worked case: a next hop that nobody knows.** WAN1 advertises 10.50.0.0/16 to BL-1. Hosts behind BL-1 reach it. Hosts behind LEAF-1 don't.

| Switch | Check | Result |
| --- | --- | --- |
| LEAF-1 | `show bgp ipv4 unicast summary` | SPINE-1 established, 3 prefixes received |
| LEAF-1 | `show bgp ipv4 unicast 10.50.0.0/16` | Prefix absent |
| SPINE-1 | `show bgp ipv4 unicast 10.50.0.0/16` | One internal path, next hop 203.0.113.1, not selected as best |
| SPINE-1 | `show ip route 203.0.113.1` | No route, and no default route |
| SPINE-1 | `show ip route 10.0.0.21` | OSPF route to the loopback of BL-1 |

LEAF-1 misses the prefix, so go one stop back. The path arrived on SPINE-1, so the session with BL-1 and its policies are correct. It is the only path, so it didn't lose against another. BGP excludes a path whose next hop can't be resolved, and here it can't: iBGP keeps the next hop of the external peer, and the subnet 203.0.113.0/30 isn't in OSPF. A router advertises only its best path, so SPINE-1 reflects nothing. OSPF itself works, as the route to 10.0.0.21 shows.

The fix is on the router that brings the route into the AS:

```text
BL-1(config)# router bgp 65001
BL-1(config-router)# neighbor 10.0.0.1
BL-1(config-router-neighbor)# address-family ipv4 unicast
BL-1(config-router-neighbor-af)# next-hop-self
```

SPINE-1 then selects the path and reflects it, and LEAF-1 sees the next hop 10.0.0.21. Advertising 203.0.113.0/30 in OSPF would also work.

> **Exam trap.** `next-hop-self` on the route reflector is not the answer. Without the keyword `all`, NX-OS leaves the next hop of reflected routes unchanged. With `all`, the traffic goes through the spine's own address, and an EVPN fabric would lose the address of the real VTEP.

<!-- section: bgp-as-path | objectives: 1.1.2 -->
## Same AS number on several leaves

In an eBGP fabric, all leaves can share one AS while the spines use another. A route of LEAF-1 (AS 65101) then crosses the spine (AS 65000) toward LEAF-2 (AS 65101), and two protections block it, one after the other:

| Where | What happens by default | Evidence | Command |
| --- | --- | --- | --- |
| Spine, when sending | NX-OS doesn't advertise a route to an eBGP peer whose AS is the last one in the AS path | The route is in the table of the spine, but not in the `advertised-routes` of LEAF-2 | `disable-peer-as-check` under the neighbor address family |
| Leaf, when receiving | BGP rejects a route that contains its own AS | The spine advertises the route, but LEAF-2 doesn't have it | `allowas-in` under the neighbor address family |

The order matters in a question. If the spine doesn't advertise the route, `allowas-in` on the leaf changes nothing yet. If the spine advertises it and the leaf rejects it, the missing command is on the leaf. A Cisco IOS router behaves differently in the first step: it sends the route and lets the receiver reject it.

If the **spines** have different AS numbers, a leaf uses one next hop only: by default, load sharing needs identical AS paths. `bestpath as-path multipath-relax` accepts different paths of equal length.

> **Exam tip.** For EVPN with eBGP, the spine also needs `retain route-target all` and an unchanged next hop. Chapter 16 gives their symptoms.

<!-- section: key-points -->
## Key points

- Decide first: session, address family or route.
- Number in the last column: established. Active or Connect: TCP. OpenSent or OpenConfirm: AS number or parameters.
- NX-OS needs an address family under each neighbor, and a router ID in each VRF.
- Major 4: hold timer expired. If large pings with DF fail, repair the MTU, not the timers.
- Read the summary of the family that fails, and compare configured and capable peers.
- A path with an unreachable next hop is never the best path, and a route reflector doesn't pass it on. Use `next-hop-self` on the border leaf.
- The last filter is the administrative distance: eBGP 20, OSPF 110, iBGP 200.
- Same AS on several leaves: `disable-peer-as-check` on the spine, then `allowas-in` on the leaf.
