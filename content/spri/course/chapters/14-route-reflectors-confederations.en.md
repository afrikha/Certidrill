Inside an autonomous system, a router doesn't pass a route learned from one iBGP peer to another iBGP peer. Without help, every router needs a session with every other one: 40 routers need 40 x 39 / 2 = 780 sessions. Two mechanisms remove the full mesh. A **route reflector** relaxes the rule for chosen neighbors. A **confederation** cuts the system into small member systems. This chapter explains both, then their faults.

Topology: AS 64496 runs one IGP. RR1 (10.0.0.1) and RR2 (10.0.0.2) are the reflectors. PE1 (10.0.0.11) and PE2 (10.0.0.12) are clients. PE3 (10.0.0.13) and PE4 (10.0.0.14) are not. PE1 learns 203.0.113.0/24 from a customer, AS 64500, on 192.0.2.0/30.

<!-- section: reflection-rules | objectives: 1.4.2 -->
## What a reflector passes on

A reflector chooses its best path first. Then the type of the peer that sent this path decides who receives it.

| Best path received from | Sent to clients | Sent to nonclients |
| --- | --- | --- |
| An eBGP peer | Yes | Yes |
| A client | Yes, to the other clients | Yes |
| A nonclient | Yes | **No** |

Nonclients therefore keep a full mesh among themselves. A second reflector is usually a nonclient of the first. The clients run ordinary iBGP, with nothing special in their configuration.

The whole function is one line for each client. On IOS XR:

```text
router bgp 64496
 bgp cluster-id 10.0.0.100
 address-family ipv4 unicast
 !
 neighbor 10.0.0.11
  remote-as 64496
  update-source Loopback0
  address-family ipv4 unicast
   route-reflector-client
  !
 !
!
```

On IOS XE, the lines are `neighbor 10.0.0.11 route-reflector-client` and `bgp cluster-id 10.0.0.100`. The client setting belongs to an **address family**: a client for IPv4 unicast isn't one for IPv6 unicast until you say so.

Reflection between clients is on by default. It can be stopped when the clients are already fully meshed (`bgp client-to-client reflection disable` on IOS XR).

> **Exam trap.** A reflector doesn't send every path that it knows, only its best one. It chooses from its own place in the network, so a client can receive an exit that is far from it. Optimal route reflection (RFC 9107) chooses from the place of the client, and additional paths send more than one path (chapter 114).

<!-- section: loop-protection | objectives: 1.4.2 -->
## Originator ID and cluster list

The AS path doesn't change inside an AS, so it can't stop an iBGP loop. The reflector adds two optional, nontransitive attributes:

| Attribute | Content | Who rejects the route |
| --- | --- | --- |
| Originator ID | The router ID of the router that brought the route into the AS; an existing value is never replaced | The router that finds its **own router ID** |
| Cluster list | The cluster IDs that the route has crossed; each reflector adds its own | The reflector that finds its **own cluster ID** |

Without configuration, the cluster ID is the router ID of the reflector. Here is a reflected route on PE2, which runs IOS XR. The two reflectors use their default cluster IDs:

```text
RP/0/RP0/CPU0:PE2# show bgp ipv4 unicast 203.0.113.0/24
BGP routing table entry for 203.0.113.0/24
Paths: (2 available, best #1)
  Path #1: Received by speaker 0
  64500
    10.0.0.11 (metric 20) from 10.0.0.1 (10.0.0.11)
      Origin IGP, metric 0, localpref 100, valid, internal, best, group-best
      Originator: 10.0.0.11, Cluster list: 10.0.0.1
  Path #2: Received by speaker 0
  64500
    10.0.0.11 (metric 20) from 10.0.0.2 (10.0.0.11)
      Origin IGP, metric 0, localpref 100, valid, internal
      Originator: 10.0.0.11, Cluster list: 10.0.0.2
```

The next hop is still PE1: reflection doesn't change it. `from` names the reflector. Both paths have the same originator, so the router ID step is a tie. Both cluster lists have one entry, another tie. The lowest neighbor address decides: 10.0.0.1.

> **Exam tip.** In the best-path algorithm, the originator ID replaces the router ID of the neighbor. The shorter cluster list wins only after that, near the end of the algorithm.

<!-- section: cluster-design | objectives: 1.4.2, 1.5.2 -->
## One cluster ID or two

RR1 and RR2 serve the same clients. Cisco's rule for several reflectors in **one** cluster is to give them the same cluster ID. The other design gives each reflector its own ID, so each one forms its own cluster.

| | Same cluster ID | Different cluster IDs |
| --- | --- | --- |
| RR2 receives from RR1 a route reflected from a client | Rejected: its own ID is in the list | Kept as another path |
| A client has lost its session with one reflector | That reflector no longer has the client's routes | It still learns them from the other reflector |

The last line gives a classic fault. RR1 and RR2 share the ID 10.0.0.100. PE1 has lost its session with RR1, and PE2 has one with RR1 only. PE1 sends its route to RR2, and RR2 reflects it to RR1 with 10.0.0.100 in the cluster list. RR1 finds its own ID and ignores the route, so PE2 never sees it.

The fix is to restore the missing sessions: with one cluster ID, **every client needs a session with every reflector** of the cluster. Different IDs also repair this case.

> **Exam trap.** Two reflectors in different regions, configured by copy and paste, share a cluster ID by accident. Each one then rejects the routes that the other reflects. The sessions are up, nothing is filtered, and whole regions are missing.

<!-- section: reflector-faults | objectives: 1.5.2 -->
## When a reflected route is missing

Start on the reflector.

| Evidence | Cause | Fix |
| --- | --- | --- |
| The route is best on RR1; the sender and the missing router are both nonclients | iBGP rule between nonclients | Make one of them a client, or add the session between them |
| Works for IPv4, not for IPv6 | No client setting for IPv6 | Add it there |
| RR1 has no usable path: the next hop is unreachable | No best path, so nothing to reflect | Repair the next hop first |
| The client has the route, but not as a usable path | The client can't reach the next hop | `next-hop-self` on **PE1**, or the link in the IGP |
| RR1 never shows the route that RR2 reflects | Its cluster ID is in the cluster list | Correct the cluster ID, or the missing session |
| Two routers have the same router ID | Each one rejects the routes of the other, as if it were the originator | Give each router a unique router ID |

On an IOS XR reflector, a path learned from a client carries the words `(Received from a RR-client)`:

```text
RP/0/RP0/CPU0:RR1# show bgp ipv4 unicast 203.0.113.0/24
Paths: (1 available, best #1)
  Path #1: Received by speaker 0
  64500, (Received from a RR-client)
    10.0.0.11 (metric 10) from 10.0.0.11 (10.0.0.11)
      Origin IGP, metric 0, localpref 100, valid, internal, best, group-best
```

Without these words, the PE is a nonclient. Its route reaches the clients, but not PE3 or PE4 through this reflector.

**The next hop belongs to the edge.** PE1 receives the route with next hop 192.0.2.2, the customer's address. It passes this address to iBGP unchanged. Set `next-hop-self` on PE1, towards the reflectors, not on the reflector:

- a reflector shouldn't change the next hop, the AS path, the local preference or the MED of a reflected route (RFC 4456): a change can create a loop;
- on IOS XE, `neighbor ... next-hop-self` on a reflector acts only on routes that aren't reflected;
- on IOS XR, an outbound policy changes the attributes of routes sent between iBGP peers only with `ibgp policy out enforce-modifications`.

Unified MPLS puts the reflector in the path on purpose (chapter 42).

<!-- section: confederations | objectives: 1.4.1 -->
## Confederations

A confederation splits AS 64496 into **member systems**, for example 64497, 64498 and 64499. Each one has its own full mesh, or its own reflectors. The sessions between members are eBGP sessions that keep the attributes as iBGP does.

| Question | Between two members | Towards the outside |
| --- | --- | --- |
| AS number that the router presents | Its member AS | The confederation identifier, 64496 |
| AS path | The member AS goes into a **confederation sequence** | These segments are removed, 64496 is added |
| Next hop, MED | Unchanged | Ordinary eBGP rules |
| Local preference | Kept | Not sent |
| Loop check | A router rejects its own member AS in a confederation segment | A neighbor sees 64496 only |

Three rules matter when paths are compared (RFC 5065):

- the confederation segments **don't count** in the length of the AS path;
- a path learned from another member is **internal**, so a real eBGP path wins over it. Cisco's algorithm makes no difference between `confed-external` and `confed-internal`: the IGP metric is the next step;
- the neighboring AS, for the MED, is the first AS outside the confederation segments.

On IOS XR, router R4 in member 64498:

```text
router bgp 64498
 bgp confederation peers
  64497
  64499
 !
 bgp confederation identifier 64496
 address-family ipv4 unicast
 !
 neighbor 10.1.45.5
  remote-as 64499
  address-family ipv4 unicast
   route-policy PASS in
   route-policy PASS out
  !
 !
!
```

On IOS XE, the members are on one line: `bgp confederation peers 64497 64499`. RFC 8212 asks for an explicit policy at confederation boundaries too, so attach one on IOS XR, as here.

<!-- section: confederation-faults | objectives: 1.5.3 -->
## When a confederation fails

Members 64497 and 64498 share an IGP that knows 192.0.2.0/30. Member 64499 has its own IGP. The customer route enters by 64497, and R4 sends it to R5, an IOS XE router in 64499:

```text
R5# show ip bgp 203.0.113.0
BGP routing table entry for 203.0.113.0/24, version 0
Paths: (1 available, no best path)
  Not advertised to any peer
  (64498 64497) 64500
    192.0.2.2 (inaccessible) from 10.1.45.4 (10.0.0.4)
      Origin IGP, metric 0, localpref 100, valid, confed-external
```

The parentheses hold the confederation segments, so the length of this AS path is 1, not 3. A `confed-external` path counts as internal. The fault is the word `inaccessible`: the next hop crossed two member borders without a change, and the IGP of R5 doesn't know it.

"eBGP session, so the next hop changes" is wrong here. Between two IGPs, set the next hop at the member border: `next-hop-self` on R4, towards R5. With one IGP for all the members, `next-hop-self` on the edge router is enough, because everybody knows its loopback.

| Symptom | Cause | Fix |
| --- | --- | --- |
| The session between members fails on a wrong AS number | One side forgot the other member in `bgp confederation peers`, so it presents 64496 | List every member system on every router |
| The session with an external neighbor fails on a wrong AS number | The neighbor was given the member AS | The neighbor uses `remote-as 64496` |
| MED seems ignored between paths from two members | The MED of paths with only confederation segments isn't compared by default | `bgp bestpath med confed`, on both systems |

For example, two paths have only confederation segments, and are equal before the MED. Path A, from member 64497, has MED 20 and IGP metric 30. Path B, from member 64498, has MED 50 and IGP metric 10. By default, the MED is skipped and B wins with the lower IGP metric. With `bgp bestpath med confed`, A wins.

<!-- section: choosing | objectives: 1.4.1, 1.4.2 -->
## Choosing between the two

| Need or constraint | Route reflectors | Confederation |
| --- | --- | --- |
| Change as few routers as possible | Yes: only the reflectors | No: every router gets a member AS and the identifier |
| Routers that don't know the feature | Accepted as clients or nonclients | Not accepted: every member router must support it |

<!-- section: key-points -->
## Key points

- From a client or an eBGP peer: to everybody. From a nonclient: to clients only.
- The reflector sends its best path only, and leaves next hop, AS path, local preference and MED alone.
- Originator ID stops the router that started the route; cluster list stops a reflector of the same cluster.
- One cluster ID for two reflectors: every client needs both sessions. Two clusters with the same ID by accident: routes disappear.
- `next-hop-self` goes on the edge router, not on the reflector.
- A confederation shows one AS outside. Between members, next hop, MED and local preference are kept, and the segments don't lengthen the AS path.
- Paths from another member are internal; their MED needs `bgp bestpath med confed`.
