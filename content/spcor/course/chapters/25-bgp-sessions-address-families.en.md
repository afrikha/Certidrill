OSPF and IS-IS find their neighbors alone. BGP doesn't: an operator names each neighbor, and says which kinds of routes to exchange with it. These are two separate decisions, the **session** and the **address family**, and most first configurations fail because the second one is forgotten. This chapter builds both on IOS XR and IOS XE, for IPv4 and IPv6. Session security is in chapter 16, attributes and path selection in chapter 27, advertised prefixes in chapter 28, faults in chapter 210.

The case: a provider, AS 64496, has three routers in one IGP.

| Router | System | Loopback | Role |
| --- | --- | --- | --- |
| PE1 | IOS XR | 10.0.0.1 | Edge; customer CE1, AS 64500, on 192.0.2.0/30 and 2001:db8:12::/64 |
| PE2 | IOS XE | 10.0.0.2 | Edge |
| RR1 | IOS XR | 10.0.0.9 | Route reflector |

<!-- section: sessions | objectives: 2.4.1 -->
## The session: internal or external

A BGP session is a TCP connection to port 179. The AS number in `remote-as` decides its kind.

| | iBGP (same AS) | eBGP (another AS) |
| --- | --- | --- |
| Usual addresses | Loopbacks | The two ends of the link |
| Distance | Several hops, through the IGP | Directly connected by default |
| Next hop of the routes sent | Unchanged | The sender's own address |
| Local preference | Sent | Not sent |
| Routes learned from the peer go to | eBGP peers, but not other iBGP peers | All peers |
| Policy needed on IOS XR | No | **Yes**, in each direction |

**Why loopbacks for iBGP?** A loopback stays up while one path to it exists, so the session survives a link failure. Then two conditions appear: the IGP must carry both loopbacks, and each router must send its packets from its own loopback, with `update-source`. Otherwise the TCP connection comes from the address of the outgoing interface, which the peer doesn't know as a neighbor.

**eBGP between addresses that aren't directly connected** needs `ebgp-multihop`, with a maximum number of hops, on both routers. With two routers between the peers, the value is at least 3. If the peers are adjacent and only use their loopbacks, for example over two parallel links, IOS XR also has `ignore-connected-check`: it removes the check of the connected address, and a TTL of 1 is enough.

| State | Meaning |
| --- | --- |
| Idle | BGP isn't trying: no route, neighbor shut down, or an error just happened |
| Connect, Active | BGP is trying to open the TCP connection |
| OpenSent, OpenConfirm | TCP is up; the routers exchange and check their OPEN messages |
| Established | The session is up; routes can flow |

The OPEN message contains the AS number, the router ID, the hold time and the **capabilities**, among them the address families. If the hold times differ, the lower one is used. The defaults are 60 seconds for the keepalive and 180 for the hold time. On IOS XR, `timers bgp` changes them for all the neighbors, and `timers` under a neighbor wins for that session.

> **Exam trap.** "Active" sounds good and isn't. It means that the TCP connection doesn't succeed. Only Established, or a number of prefixes in the summary, is a working session.

<!-- section: router-id | objectives: 2.4.1 -->
## The router ID

BGP needs a 32-bit router ID, even if all its neighbors use IPv6. On IOS XR, it comes from `bgp router-id`, or else from a loopback with an IPv4 address. If the router finds none, no session can be established, and the summary shows router ID 0.0.0.0. Configure `bgp router-id` on every router, on both systems.

<!-- section: xr-configuration | objectives: 2.4.1, 2.4.3 -->
## The configuration on IOS XR

IOS XR has **no default address family**. A family must appear in two places: first under `router bgp`, then under each neighbor that uses it. Here is PE1, with its reflector and its customer:

```text
route-policy PASS-ALL
  pass
end-policy
!
router bgp 64496
 bgp router-id 10.0.0.1
 address-family ipv4 unicast
 !
 neighbor 10.0.0.9
  remote-as 64496
  update-source Loopback0
  address-family ipv4 unicast
   next-hop-self
  !
 !
 neighbor 192.0.2.2
  remote-as 64500
  address-family ipv4 unicast
   route-policy PASS-ALL in
   route-policy PASS-ALL out
  !
 !
!
```

Read it in three levels:

| Level | Contains | Examples |
| --- | --- | --- |
| Process | What concerns the whole router | `bgp router-id`, activation of a family, `network` |
| Neighbor | The session | `remote-as`, `update-source`, `ebgp-multihop`, `timers`, `keychain` |
| Neighbor, address family | The routes of this family | `route-policy`, `next-hop-self`, `route-reflector-client` |

`neighbor 10.0.0.9` alone creates nothing: without `remote-as`, there is no session.

The route policy `PASS-ALL` accepts everything. An IOS XR eBGP neighbor needs a policy in each direction and in each family; without it, no route is accepted or sent. For a real customer, replace it by a policy that names the customer's prefixes (chapter 26).

`next-hop-self` toward the reflector replaces the customer's address by PE1's loopback. The other routers know this loopback from the IGP, and don't need to know every customer link.

> **Exam trap.** `address-family vpnv4 unicast` can't be configured under a neighbor if the family doesn't exist under `router bgp`. And a family that exists only under `router bgp` carries nothing: no neighbor uses it.

<!-- section: xe-configuration | objectives: 2.4.1, 2.4.3 -->
## The configuration on IOS XE

On IOS XE, the neighbor is defined once, then **activated** in each family. Here is PE2:

```text
router bgp 64496
 bgp router-id 10.0.0.2
 no bgp default ipv4-unicast
 neighbor 10.0.0.9 remote-as 64496
 neighbor 10.0.0.9 update-source Loopback0
 !
 address-family ipv4 unicast
  neighbor 10.0.0.9 activate
  neighbor 10.0.0.9 next-hop-self
 exit-address-family
```

| | IOS XR | IOS XE |
| --- | --- | --- |
| Default family | None | IPv4 unicast, for every new neighbor |
| Activate a family for a neighbor | `address-family` under the neighbor | `neighbor … activate` in the family |
| Stop the default | Nothing to stop | `no bgp default ipv4-unicast`, before the neighbors are entered |
| eBGP without a policy | No route in or out | All routes in and out |

With only `neighbor 10.0.0.9 remote-as 64496`, an IOS XE router already exchanges IPv4 unicast routes. For any other family, the missing word is `activate`.

<!-- section: address-families | objectives: 2.4.3 -->
## What an address family is

At first, BGP carried IPv4 prefixes only. The multiprotocol extensions (RFC 4760) let one session carry several kinds of routes, each identified by two numbers: the AFI (address family) and the SAFI (subsequent address family).

| Family on IOS XR | Carries | Chapter |
| --- | --- | --- |
| `ipv4 unicast`, `ipv6 unicast` | Internet routes | 28 |
| `ipv4 labeled-unicast` | IPv4 prefixes with an MPLS label | 32 |
| `vpnv4 unicast`, `vpnv6 unicast` | Customer VPN routes, with their label | 41 |
| `l2vpn evpn` | MAC addresses and other EVPN routes | 45 |
| `ipv4 flowspec` | Traffic filtering rules | 17 |

Three consequences:

- **Both routers must announce the family** in their OPEN messages. If only one does, the session can be up for the other families, and this one carries nothing.
- **Each family has its own table, policy and options.** A route reflector client for IPv4 unicast isn't one for VPNv4 until you say so.
- **The session and its content are independent.** An IPv4 session can carry VPNv6 routes.

A core router without BGP, a P router, needs none of these: it forwards labels.

<!-- section: ipv6 | objectives: 2.4.1, 2.4.3 -->
## IPv6 neighbors

For IPv6 prefixes, the simplest design is a second session, between IPv6 addresses. On PE1:

```text
router bgp 64496
 address-family ipv6 unicast
 !
 neighbor 2001:db8:12::2
  remote-as 64500
  address-family ipv6 unicast
   route-policy PASS-ALL in
   route-policy PASS-ALL out
  !
 !
!
```

On IOS XE, the same neighbor needs two lines:

```text
router bgp 64496
 neighbor 2001:db8:12::2 remote-as 64500
 address-family ipv6 unicast
  neighbor 2001:db8:12::2 activate
```

The next hops then belong to the same protocol as the prefixes. If one session carries both, look at the next hop: on IOS XE, IPv4 prefixes over an IPv6 session need a route map with `set ip next-hop`, to give an IPv4 address that the receiver can reach.

Two more rules for IOS XE. A route map entered directly under `router bgp` acts on IPv4 unicast only, so write it in the IPv6 family. And a session between link-local addresses needs the interface, with `update-source`, and a route map that sets a global IPv6 next hop.

> **Exam trap.** The policy of `ipv4 unicast` does nothing for `ipv6 unicast`. "IPv4 routes arrive, IPv6 routes don't, both sessions are established" on IOS XR: look for the missing policy in the IPv6 family.

<!-- section: reflector | objectives: 2.4.1 -->
## Fewer iBGP sessions: the route reflector

An iBGP router doesn't pass a route from one iBGP peer to another. Every router would therefore need a session with every other one: 30 routers make 30 x 29 / 2 = 435 sessions. A **route reflector** is allowed to pass these routes. Its peers are **clients** or nonclients:

| Best path received from | Reflected to |
| --- | --- |
| A client | The other clients and the nonclients |
| A nonclient | The clients only |
| An eBGP peer | Everybody |

With one reflector, 30 routers need 29 sessions; two reflectors avoid a single point of failure. The configuration is on the reflector only, in the address family. On RR1:

```text
router bgp 64496
 bgp router-id 10.0.0.9
 address-family ipv4 unicast
 !
 neighbor-group CLIENTS
  remote-as 64496
  update-source Loopback0
  address-family ipv4 unicast
   route-reflector-client
  !
 !
 neighbor 10.0.0.1
  use neighbor-group CLIENTS
 !
 neighbor 10.0.0.2
  use neighbor-group CLIENTS
 !
!
```

On IOS XE, the line is `neighbor 10.0.0.1 route-reflector-client`. The reflector adds an originator ID and a cluster list, which stop loops: a reflector ignores a route whose list already contains its own cluster ID. By default, this ID is its router ID. Two reflectors with the same cluster ID therefore refuse each other's reflected routes. A reflector normally leaves the next hop unchanged: `next-hop-self` stays on the PE.

<!-- section: groups | objectives: 2.4.1 -->
## Groups on IOS XR

RR1 has many identical neighbors, so its settings are in a group. IOS XR has three kinds:

| Group | Contains |
| --- | --- |
| `session-group` | Settings of the session: AS number, timers, source |
| `af-group` | Settings of one address family: policies, `next-hop-self` |
| `neighbor-group` | Both; it can also use the two other kinds |

If a setting exists in several places, the order is: the neighbor itself, then its session group or address family group, then its neighbor group. The keyword `configuration` shows the result and its source. Here is an extract for a customer neighbor:

```text
RP/0/RP0/CPU0:PE1#show bgp neighbors 192.0.2.10 configuration
timers 30 90              [n:CUSTOMER s:FAST]
route-policy PASS-ALL in  [n:CUSTOMER]
weight 200                []
```

The timers come from the neighbor group CUSTOMER, which takes them from the session group FAST. The weight has empty brackets: it is configured on the neighbor.

On IOS XE, `peer-group` has the same purpose.

<!-- section: verify | objectives: 2.4.1, 2.4.3 -->
## Verify, one family at a time

```text
RP/0/RP0/CPU0:PE1#show bgp ipv4 unicast summary
Neighbor        Spk    AS MsgRcvd MsgSent   TblVer  InQ OutQ  Up/Down  St/PfxRcd
10.0.0.9          0 64496     312     305       52    0    0 05:01:12        140
192.0.2.2         0 64500     298     301       52    0    0 04:55:40          3
192.0.2.6         0 64501     290     296       52    0    0 04:51:03         0!
```

In the last column, a number means Established, with this number of prefixes received. A word is the state of a session that isn't up. The `!` marks an eBGP neighbor without an inbound or outbound policy.

The summary shows one family. On IOS XR, `show bgp summary` means IPv4 unicast, unless this default was changed. For IPv6, use `show bgp ipv6 unicast summary`; on IOS XE, `show bgp ipv4 unicast summary` and `show bgp ipv6 unicast summary`. A neighbor that is absent from the summary of a family isn't configured, or activated, in this family.

<!-- section: key-points -->
## Key points

- iBGP: loopbacks, `update-source`, an IGP route to the peer. eBGP: connected addresses, or `ebgp-multihop`.
- IOS XR has no default family: configure it under `router bgp`, then under the neighbor. IOS XE activates IPv4 unicast alone; the others need `activate`.
- An IOS XR eBGP neighbor needs a policy in both directions, in each family.
- Both routers must announce a family; each family has its own policies and reflector clients.
- The router ID has 32 bits, also with IPv6 neighbors only.
- A reflector passes clients' routes to everybody, and nonclients' routes to clients.
- Neighbor, then session or address family group, then neighbor group.
