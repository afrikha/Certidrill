A provider connects an important customer to two PE routers. When one fails, the other should take over at once. In practice, the traffic can stop for a long time, for two reasons: the ingress router doesn't **know** the second path, and it has too many prefixes to **update**. BGP additional paths solve the first problem. Prefix independent convergence (PIC) solves the second. This chapter explains both and how they work together.

The case, in AS 64500. The customer, AS 64505, announces 198.51.100.0/24 to two routers. PE2 and PE3 use `next-hop-self`, and all routers have iBGP sessions with a route reflector only.

| Router | System | Loopback | Role |
| --- | --- | --- | --- |
| PE1 | IOS XR | 10.0.0.1 | Ingress: the traffic enters here |
| PE2 | IOS XR | 10.0.0.2 | First exit to the customer |
| PE3 | IOS XE | 10.0.0.3 | Second exit to the customer |
| RR1 | IOS XR | 10.0.0.9 | Route reflector |

<!-- section: hidden-path | objectives: 2.4.7 -->
## The path that nobody sees

PE2 and PE3 both announce 198.51.100.0/24 to RR1. RR1 has two paths, chooses one, and reflects only this one. PE1 receives a single path, through PE2.

This is the basic rule of BGP: one prefix, one path per session. If RR1 sent the path of PE3 afterwards, PE1 would treat it as a **replacement** of the first one.

The consequences for PE1:

- it can't share the traffic between PE2 and PE3;
- when PE2 fails, it must wait: RR1 detects the failure, chooses again and sends the new path.

The two exits exist, the customer pays for them, and PE1 knows only one.

An exit can hide its path too. If a higher local preference makes PE3 prefer the iBGP path of PE2, PE3 no longer announces its own path: only the best path is announced, and an iBGP path isn't passed to an iBGP neighbor (chapter 28).

<!-- section: add-path | objectives: 2.4.7 -->
## How additional paths work

The feature is defined in RFC 7911 and often called **add-path**. It adds a number, the **path identifier**, in front of each prefix in the UPDATE message. Two announcements of the same prefix with different identifiers are two paths, and the second no longer replaces the first. The identifier means something only between the two neighbors of a session.

Both neighbors must agree when the session opens. For each address family, a router says whether it can **send** or **receive** several paths, or both:

| RR1 announces | PE1 announces | Result, from RR1 to PE1 |
| --- | --- | --- |
| Send | Receive | Several paths |
| Send | Nothing | One path |
| Receive | Receive | One path |
| Send | Send | One path |

The capability only opens the door. RR1 also needs a **selection**: which paths to announce besides the best one. More paths mean more memory on every client, so choose the smallest set that meets the need.

> **Exam trap.** The capability is negotiated at the start of the session. After the configuration change, a session that was already established must be reset before the additional paths appear.

<!-- section: add-path-xr | objectives: 2.4.7 -->
## Configuration on IOS XR

The commands are in the address family. RR1 sends, and a route policy selects:

```text
route-policy ADD-ALL
  set path-selection all advertise
end-policy
!
router bgp 64500
 address-family ipv4 unicast
  additional-paths send
  additional-paths selection route-policy ADD-ALL
```

PE1 receives. Its own policy says what to do with the second path:

```text
route-policy KEEP-BACKUP
  set path-selection backup 1 install
end-policy
!
router bgp 64500
 address-family ipv4 unicast
  additional-paths receive
  additional-paths selection route-policy KEEP-BACKUP
```

The same lines go under `address-family ipv6 unicast` for IPv6. One family with add-path changes nothing for the other.

The words of the policy have precise meanings:

| Line in the policy | Announced to neighbors | Installed as a backup |
| --- | --- | --- |
| No selection policy | Best path | No |
| `set path-selection backup 1 advertise` | Best path and one backup | No |
| `set path-selection backup 1 install` | Best path | Yes |
| `set path-selection backup 1 advertise install` | Best path and one backup | Yes |
| `set path-selection all advertise` | All paths | No |

A route reflector outside the traffic path needs `advertise`. An ingress router needs `install`. To exclude one neighbor, use `capability additional-paths send disable` or `capability additional-paths receive disable` under this neighbor.

> **Exam trap.** `install` and `advertise` are different jobs. A reflector with only `install` keeps the second path for itself, and its clients still receive one path.

<!-- section: add-path-xe | objectives: 2.4.7 -->
## Configuration on IOS XE

IOS XE has three steps: the capability, the selection, and the announcement to each neighbor. A route reflector on IOS XE would have:

```text
router bgp 64500
 address-family ipv4 unicast
  bgp additional-paths send receive
  bgp additional-paths select best 2
  neighbor 10.0.0.1 activate
  neighbor 10.0.0.1 advertise additional-paths best 2
```

| Selection | Paths |
| --- | --- |
| `best 2` or `best 3` | The best path, then the second best, then the third |
| `group-best` | The best path of each neighboring AS |
| `all` | All the paths that have different next hops |

The set that a neighbor receives must be part of the selected set. With `select best 2` and `advertise additional-paths all`, the two lines don't match, and the neighbor receives only the best path.

> **Exam tip.** In our case, `group-best` doesn't help. Both paths come from AS 64505, so there is one group and one winner.

<!-- section: pic-idea | objectives: 2.4.8 -->
## PIC: one change instead of thousands

Now PE1 knows two paths. The second problem is the size of the table. Suppose that PE1 has 100,000 prefixes behind PE2. In a flat forwarding table, each prefix has its own copy of the outgoing interface. When PE2 fails, the router rewrites 100,000 entries, one after the other. The last prefix waits much longer than the first.

PIC uses a **hierarchical** table. The prefixes point to a shared object, the path list, which points to the BGP next hop, which points to the outgoing interface:

| Level | Example | Number of objects |
| --- | --- | --- |
| Prefix | 198.51.100.0/24 | 100,000 |
| BGP path list | Next hop 10.0.0.2, backup 10.0.0.3 | 1 for all these prefixes |
| IGP path | 10.0.0.2 through interface A | 1 per next hop |

The router repairs the shared object, and all the prefixes follow. The time no longer depends on the number of prefixes: this is the meaning of the name.

PIC doesn't replace BGP convergence. BGP still computes a new best path and sends its updates, but the traffic no longer waits for the end of this work.

<!-- section: core-and-edge | objectives: 2.4.8 -->
## PIC core and PIC edge

| | PIC core | PIC edge |
| --- | --- | --- |
| What fails | A link or router **inside** the core | The exit: the PE router, or its link to the customer |
| BGP next hop | Still valid, reached another way | Lost, or no longer useful |
| What is repaired | The IGP path to the same next hop | The switch to the next hop of the backup path |
| Second BGP path | Not needed | **Needed**, calculated and installed before the failure |

Three failures in our case:

1. **A core link between PE1 and PE2 fails.** The IGP finds another way to 10.0.0.2. PE1 changes the IGP path once. PIC core.
2. **PE2 fails.** The IGP removes 10.0.0.2. PE1 activates the backup, 10.0.0.3, for all the prefixes at once. PIC edge, on PE1.
3. **The link between PE2 and the customer fails.** With `next-hop-self`, 10.0.0.2 is still reachable, so PE1 sees nothing. PE2 must repair: it sends the traffic to PE3, if it has installed the path of PE3 as a backup. PIC edge, on PE2.

The third case explains why PE2 also needs `additional-paths receive` and an `install` policy, not only PE1.

The detection remains a separate question. PIC starts when the router learns of the failure: through the IGP for a remote router, through the interface or BFD for a local link (chapter 213).

> **Exam trap.** PIC edge without a second path does nothing. If a reflector hides the path of PE3, PE1 has no backup to install. Add-path, or a second path by another method, is the prerequisite.

<!-- section: pic-configuration | objectives: 2.4.8 -->
## Configure and verify PIC edge

On IOS XR, the policy `KEEP-BACKUP` shown earlier is the whole configuration: the selection calculates the backup and enables PIC edge. On IOS XE:

```text
router bgp 64500
 address-family ipv4 unicast
  bgp additional-paths receive
  bgp additional-paths install
```

Conditions to remember on both systems:

- the backup must have a **different next hop** from the best path;
- the backup must be usable, with a reachable next hop;
- it protects against one failure. If both exits are lost, there is nothing left to install. If PE2 and PE3 protect each other and the customer's router itself fails, they can even send the packets back and forth until the TTL expires.

Verify in the BGP table, then in the forwarding table. On PE1, cut to the useful lines:

```text
RP/0/RP0/CPU0:PE1#show bgp ipv4 unicast 198.51.100.0/24
Paths: (2 available, best #1)
  Path #1: Received by speaker 0
  64505
    10.0.0.2 (metric 20) from 10.0.0.9 (10.0.0.2)
      Origin IGP, metric 0, localpref 100, valid, internal, best, group-best
  Path #2: Received by speaker 0
  64505
    10.0.0.3 (metric 30) from 10.0.0.9 (10.0.0.3)
      Origin IGP, metric 0, localpref 100, valid, internal, backup, add-path
```

Both paths come from the same neighbor, 10.0.0.9: this proves that add-path works. The word `backup` says that PE1 has chosen its protection. In `show cef 198.51.100.0/24`, the second next hop then appears with `recursive, backup`.

| Evidence on PE1 | What is missing |
| --- | --- |
| One path only | Capability, selection on RR1, or session not reset |
| Two paths, no `backup` | The `install` policy on PE1, or the same next hop twice |
| `backup` in BGP, slow switch | Look at the detection of the failure |

On IOS XE, the backup is marked `backup/repair` in `show ip bgp 198.51.100.0`, `[RPR]` in `show ip route repair-paths`, and `repair` in the detail of `show ip cef`.

> **Exam trap.** A backup isn't load sharing. It carries no traffic until the failure. To use both exits at the same time, configure BGP multipath with `maximum-paths`. The paths must then be equal down to the IGP metric (chapter 27).

<!-- section: key-points -->
## Key points

- BGP sends one path per prefix. A route reflector therefore hides the other exits from its clients.
- Add-path puts a path identifier in front of the prefix. One side must send and the other receive, for each address family.
- The capability isn't enough: the sender also needs a selection of the paths to announce.
- IOS XR: `advertise` for the neighbors, `install` for the local forwarding table. IOS XE: `select`, `advertise` per neighbor, `install`.
- PIC repairs an object shared by many prefixes, so the time doesn't depend on their number.
- PIC core: same next hop, new IGP path, no second BGP path. PIC edge: new next hop, backup path installed in advance.
- With `next-hop-self`, only the PE router can repair the loss of its own customer link.
