A provider router can hold hundreds of thousands of BGP routes behind two or three next hops. If it must rewrite each route after a failure, the outage grows with the size of the table. BGP PIC (Prefix Independent Convergence) removes this link: the switch takes the same time for ten prefixes or for a million (1.7.e). It needs a second path that is already known. BGP hides second paths by default, so the additional and backup path features come with it (1.7.g).

Situation used below, in AS 64500. AS 64497 announces 203.0.113.0/24 to two border routers.

| Router | Role | Loopback |
| --- | --- | --- |
| R1 (IOS XR) | Ingress | 10.0.255.1 |
| R2 | Border router, link to AS 64497 | 10.0.255.2 |
| R3 | Border router, link to AS 64497 | 10.0.255.3 |
| R5 (IOS XR) | Route reflector, outside the traffic path | 10.0.255.5 |

R2 and R3 set themselves as the next hop. All the routes have the same local preference.

<!-- section: hierarchical-fib | objectives: 1.7.5 -->
## The idea: many prefixes share one object

In a **flat** forwarding table, each BGP prefix points directly to an outgoing interface. One link fails, and every prefix behind it must be rewritten.

In a **hierarchical** table, a BGP prefix points to a list of BGP next hops. Each next hop points to an IGP route, and the IGP route to an interface:

```text
203.0.113.0/24 --+
198.51.100.0/24 -+--> BGP path list --> 10.0.255.2/32 --> IGP path list --> interface
(all others) ----+    (primary: R2,
                       backup: R3)  --> 10.0.255.3/32 --> IGP path list --> interface
```

All the prefixes with the same next hops share **one** path list. The router changes this object once, and every prefix follows. PIC still has no RFC: the architecture is described in an IETF draft, and Cisco documents its own implementation.

<!-- section: core-edge | objectives: 1.7.5 -->
## PIC core and PIC edge

The question to ask is always the same: **is the BGP next hop still the right one?**

| | PIC core | PIC edge |
| --- | --- | --- |
| What fails | A link or a router inside the core | A border router, or its external link |
| The BGP next hop | Still reachable, by another IGP path | Lost, or no longer able to deliver |
| Object that changes | The IGP path list | The BGP path list: the backup becomes active |
| Second BGP path needed? | **No** | **Yes**, with a different next hop |
| Who announces the failure | The IGP | The IGP (router lost), or BFD and the interface (local link) |
| Speed limited by | IGP convergence, or LFA | Detection, plus the IGP for a remote router |

Follow three failures:

1. **A core link between R1 and R2 is cut.** 10.0.255.2/32 gets a new IGP path. The BGP routes don't change. This is PIC core. An IP fast reroute (chapter 113) can make it even faster.
2. **R2 stops.** Its loopback disappears from the IGP. R1 activates the backup next hop, 10.0.255.3. This is PIC edge, on the **ingress** router.
3. **The link between R2 and AS 64497 is cut.** The loopback of R2 is still there, so R1 sees nothing until BGP withdraws the route. R2 must repair: it detects the failure, by the interface or BFD, and sends the packets to R3. This is PIC edge, on the **border** router, and R2 needs a backup path too.

> **Exam trap.** Next-hop-self moves the repair. With it, only R2 sees the loss of its external link. If R2 left the external address as the next hop, and the IGP carried that subnet, the failure would reach R1 through the IGP.

> **Exam trap.** If only the summary of the loopbacks reaches R1, the loss of 10.0.255.2/32 stays invisible, and PIC edge doesn't start. Announce the /32 of each border router to the ingress routers, and see below how to refuse a shorter route.

<!-- section: configure-pic | objectives: 1.7.5 -->
## Configure PIC edge

PIC needs two things: a path with **another next hop**, and the order to install it. On IOS XR, this order is a route policy attached to the address family:

```text
RP/0/RP0/CPU0:R1(config)# route-policy PIC-BACKUP
RP/0/RP0/CPU0:R1(config-rpl)# set path-selection backup 1 install
RP/0/RP0/CPU0:R1(config-rpl)# end-policy
RP/0/RP0/CPU0:R1(config)# router bgp 64500
RP/0/RP0/CPU0:R1(config-bgp)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-bgp-af)# additional-paths receive
RP/0/RP0/CPU0:R1(config-bgp-af)# additional-paths selection route-policy PIC-BACKUP
RP/0/RP0/CPU0:R1(config-bgp-af)# commit
```

| Line | Role |
| --- | --- |
| `set path-selection backup 1 install` | Choose one backup path and install it in the RIB and the forwarding table |
| `additional-paths selection route-policy` | Apply this choice to the address family: this is what enables PIC |
| `additional-paths receive` | Accept several paths for one prefix from a neighbor. Not needed if the paths already come from different neighbors |

The router chooses the backup in a precise way: it finds the best path, removes it and every path **with the same next hop**, then runs the best-path algorithm on the rest. Two paths through R2 therefore give no backup.

On IOS XE, one command calculates and installs the backup:

```text
R1(config)# router bgp 64500
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# bgp additional-paths receive
R1(config-router-af)# bgp additional-paths install
```

PIC core is on by default on IOS XE: `cef table output-chain build favor convergence-speed` restores it if someone preferred the memory (`favor memory-utilization`).

**A summary or a default route can keep a dead next hop alive.** On IOS XE, `bgp recursion host` lets only a host route resolve the next hop. With PIC, it is on by default for VPNv4 and VPNv6, not for IPv4 and IPv6: add it there. On IOS XR, a policy attached with `nexthop route-policy` can require a /32.

**Verify.** On R1 (IOS XR), three facts must be true:

| Command | What to find |
| --- | --- |
| `show bgp 203.0.113.0/24` | Two paths. One has `best`; the other has `backup, add-path` |
| `show route 203.0.113.0/24` | A second entry marked as the BGP backup path |
| `show cef 203.0.113.0/24` | A line such as `via 10.0.255.3/32, 2 dependencies, recursive, backup` |

On IOS XE, `show ip bgp` marks the path `backup/repair`, and `show ip route repair-paths` shows it with `[RPR]`.

**Limits to know**

- PIC protects against one failure at a time.
- On IOS XR, `neighbor shutdown` doesn't trigger the switch with PIC edge: the forwarding table is updated prefix by prefix. Before a maintenance, first move the traffic to the other path.
- If R2 and R3 are each other's backup and AS 64497 is lost behind both, packets can loop between them until their TTL expires.

<!-- section: hidden-paths | objectives: 1.7.7 -->
## Why the second path is missing

R1 can only install a path that it received. Two different mechanisms hide it.

| Where it is hidden | Cause | Solution |
| --- | --- | --- |
| On the **reflector** | R5 knows both paths, but BGP announces only the best one | Additional paths, or diverse path |
| On the **border router** | R2 has a higher local preference. R3 chooses the iBGP path through R2 as best, and no longer announces its own external path | Best external |

Know which one you face before you choose. If R3 announces nothing, R5 has a single path, and no option on R5 can help. On R5, `show bgp 203.0.113.0/24` gives the answer: two paths point to the first cause, one path to the second.

Another trap comes with a new announcement: without additional paths, a second announcement of the same prefix on a session **replaces** the first one.

<!-- section: add-path | objectives: 1.7.7 -->
## Additional paths

Add-path (RFC 7911) puts a **path identifier** in front of each prefix. Several paths for one prefix can then live on the same session, and be withdrawn separately. The identifier has only a local meaning: it isn't a preference, and the receiver still runs its own best-path selection.

The capability is negotiated in the OPEN message, for each address family, and it has a direction:

| R5 (reflector) | R1 (client) | Result from R5 to R1 |
| --- | --- | --- |
| Send | Receive | Several paths |
| Send | Send | Best path only |
| Receive | Receive | Best path only |
| Send and receive | Receive | Several paths |

On R5 (IOS XR):

```text
RP/0/RP0/CPU0:R5(config)# route-policy ADD-ALL
RP/0/RP0/CPU0:R5(config-rpl)# set path-selection all advertise
RP/0/RP0/CPU0:R5(config-rpl)# end-policy
RP/0/RP0/CPU0:R5(config)# router bgp 64500
RP/0/RP0/CPU0:R5(config-bgp)# address-family ipv4 unicast
RP/0/RP0/CPU0:R5(config-bgp-af)# additional-paths send
RP/0/RP0/CPU0:R5(config-bgp-af)# additional-paths selection route-policy ADD-ALL
RP/0/RP0/CPU0:R5(config-bgp-af)# commit
```

The two keywords of `set path-selection` do different jobs:

| Policy | Backup in the local forwarding table | Paths announced |
| --- | --- | --- |
| `backup 1 install` | Yes | Best only |
| `backup 1 advertise install` | Yes | Best and backup |
| `all advertise` | No | All |

> **Exam trap.** `advertise` helps the others, `install` helps the router itself. A reflector outside the traffic path needs `advertise`. The ingress router needs `install`. If R1 shows both paths in BGP but no backup in CEF, `install` is missing on R1, not on R5.

On IOS XE, the same work takes three steps, and forgetting one leaves only the best path:

| Step | Command |
| --- | --- |
| Negotiate | `bgp additional-paths send receive` |
| Select the candidates | `bgp additional-paths select all` (or `best 2`, `best 3`, `group-best`) |
| Announce to a neighbor | `neighbor 10.0.255.1 advertise additional-paths all` |

What is announced must be a part of what was selected. A `neighbor ... additional-paths` line replaces the capability of the address family for this neighbor: with `receive` alone, the router no longer sends it several paths. Because the capability belongs to the OPEN message, **the session must be reset** after the change on both systems. Each extra path also uses memory on every router that receives it: ask for two paths if two are enough.

<!-- section: diverse-path-best-external | objectives: 1.7.7 -->
## Diverse path and best external

**Diverse path** (RFC 6774) doesn't change the protocol. A second reflector, the shadow reflector, announces the **second** best path in place of the best one. The clients receive one path from each reflector, and need no new capability. On IOS XE, on the shadow reflector:

```text
RR2(config)# router bgp 64500
RR2(config-router)# address-family ipv4 unicast
RR2(config-router-af)# neighbor 10.0.255.1 route-reflector-client
RR2(config-router-af)# bgp additional-paths select backup
RR2(config-router-af)# bgp additional-paths install
RR2(config-router-af)# neighbor 10.0.255.1 advertise diverse-path backup
```

It works only on a reflector, and only toward its clients. If the two reflectors are in different places, their IGP distances differ, and they could rank the paths differently. `bgp bestpath igp-metric ignore` removes this comparison.

**Best external** solves the other case. R3 prefers the iBGP path through R2, but it also announces its best **external** path to its iBGP neighbors. The commands are `advertise best-external` (IOS XR) and `bgp advertise-best-external` (IOS XE).

> **Exam trap.** Best external is made for labeled routes. IOS XR doesn't support it for unlabeled ones, because of the risk of a loop: R3 would receive a plain IP packet, look it up, and send it back to R2, its own best path. A label, on the contrary, can stand for the external link itself. The IOS XE guide limits the command to the VPN and VRF address families.

On an IOS XE border router, `bgp advertise-best-external` also installs the backup. `bgp additional-paths install` isn't needed, and the router reports an error if you add it afterwards.

| Requirement | Answer |
| --- | --- |
| Faster switch when a core link fails, one exit only | PIC core |
| Ingress router must survive the loss of a border router | PIC edge, a backup path, /32 loopbacks in the IGP |
| Clients support add-path, one reflector | Additional paths |
| Clients can't be upgraded, second reflector possible | Diverse path |
| Backup border router announces nothing (labeled routes) | Best external |

<!-- section: key-points -->
## Key points

- PIC makes convergence independent of the number of prefixes, by sharing path lists in a hierarchical table.
- PIC core: same BGP next hop, new IGP path, no second BGP path. PIC edge: new BGP next hop, backup path required.
- IOS XR: `set path-selection backup 1 install` through `additional-paths selection route-policy`. IOS XE: `bgp additional-paths install`.
- The backup must have a different next hop.
- Add-path: send on one side, receive on the other, per address family, session reset. `advertise` isn't `install`.
- Diverse path: a shadow reflector gives the second path. Best external: a border router announces its external path although it prefers another.
