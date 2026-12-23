Inside one provider, all routers agree on the RP and use the same IGP. Between two providers, neither is true. This chapter shows what is missing at the border and what replaces it: multiprotocol BGP gives the path back to the source, and MSDP tells one RP about the sources of another. The case: in AS 64496, R2 is the RP (198.51.100.2) and the border router (192.0.2.1). Its neighbor in AS 64497, 192.0.2.2, is the RP of that domain (203.0.113.1), with a source at 203.0.113.10. Each RP address is in BGP: the other domain needs a route to it.

<!-- section: inside-or-between | objectives: 2.1.3 -->
## Inside a domain and between domains

A **PIM-SM domain** is a set of routers that use the same RP for the same groups. Usually it is one autonomous system. Three things that are free inside must be built between two domains:

| Need | Inside one domain | Between domains |
| --- | --- | --- |
| Know the source (ASM) | The RP receives the registers | The RPs inform each other: MSDP (IPv4) |
| Know the way back to the source (RPF) | IGP | BGP, unicast or multicast address family |
| Build the tree | PIM joins | PIM joins too: PIM must run on the border link |
| Learn the RP | Static, Auto-RP, BSR | Never shared: each domain keeps its own RP |
| Limit the groups | Optional | Necessary: filters at the border |

Now compare the three ways to offer a stream to another provider:

| | ASM with MSDP | IPv6 embedded RP | SSM |
| --- | --- | --- | --- |
| IP version | IPv4 only | IPv6 only | Both |
| How the source is found | Source-active messages between RPs | Group address contains the RP address | The receiver names it |
| State in the network | Every RP hears about every source, even without receivers | One RP for the group | Only the (S,G) that someone asked for |
| Recommendation (RFC 8815) | Deprecated between domains | Deprecated between domains | **Recommended** |

With SSM, only the last two needs of the list remain: a route to the source and PIM on the border link. MSDP was never extended to IPv6, and it is still an Experimental protocol. You must understand it for the exam and for networks that already use it, but don't choose it for a new interdomain service.

> **Exam trap.** "New service, two providers, IGMPv3 receivers" → SSM. "Existing ASM service, IPv4, each provider keeps its RP" → MSDP. BIDIR-PIM has no standard solution between domains.

At the border, block what belongs to one domain: the private groups 239.0.0.0/8 and the RP announcements. On IOS XR:

```text
ipv4 access-list MCAST-BORDER
 10 deny ipv4 any host 224.0.1.39
 20 deny ipv4 any host 224.0.1.40
 30 deny ipv4 any 239.0.0.0 0.255.255.255
 40 permit ipv4 any 224.0.0.0 15.255.255.255
!
multicast-routing
 address-family ipv4
  interface GigabitEthernet0/0/0/9
   enable
   boundary MCAST-BORDER
```

<!-- section: mp-bgp-rpf | objectives: 2.2.2 -->
## Multiprotocol BGP: a second table for the RPF check

BGP can carry routes for several uses, separated by address family. For multicast, two of them matter: IPv4 or IPv6 **unicast** (SAFI 1) and IPv4 or IPv6 **multicast** (SAFI 2).

The name misleads many candidates. The multicast address family contains **unicast prefixes**, the networks of the **sources**. It contains no group and builds no tree. PIM reads it to answer one question: through which neighbor do I join this source?

The benefit is **incongruent** topologies. Suppose that two providers have two links, and that only the second one runs PIM. Unicast traffic follows the first. With one table, the RPF check also chooses the first link, and the joins go nowhere. If the sources are announced in the multicast family over the second link, unicast doesn't move and RPF points to the right link.

Which table does PIM read?

| System | Rule |
| --- | --- |
| IOS XR | Without multicast SAFI in BGP and without multicast-intact, PIM reads the unicast table. With one of them, a separate table is built for multicast, from the BGP multicast routes, multicast-intact and the IGP routes |
| IOS XE, IPv4 | Compares static mroutes, multicast BGP and unicast routes. The lowest administrative distance wins; if equal, static mroute, then multicast BGP, then unicast |
| IOS XE, IPv6 | Routes learned by BGP unicast aren't used for multicast |

So a source known only through BGP **unicast** can fail the RPF check, although a ping works: the IPv6 rule excludes these routes, and the IOS XR guide doesn't name them among the sources of the separate table. Announce the source prefixes in the multicast family, and check with `show pim rpf`.

> **Exam trap.** The multicast address family doesn't replace PIM or MSDP. BGP gives the path back to the source, MSDP announces that a source is active, PIM builds the tree.

<!-- section: mp-bgp-configuration | objectives: 2.2.2 -->
## Exchanging multicast routes with another provider

Both families can use the same session. On IOS XR, activate the family globally, then on the neighbor:

```text
router bgp 64496
 address-family ipv4 unicast
 address-family ipv4 multicast
 neighbor 192.0.2.2
  remote-as 64497
  address-family ipv4 unicast
   route-policy PEER-IN in
   route-policy PEER-OUT out
  address-family ipv4 multicast
   route-policy MCAST-IN in
   route-policy MCAST-OUT out
```

An eBGP neighbor on IOS XR exchanges nothing in a family that has no policy (chapter 15). This applies to **each** family. `show bgp all all summary` lists the families one after the other, and gives this warning under the incomplete one:

```text
Some configured eBGP neighbors do not have both inbound and outbound policies configured for IPv4 Multicast address family.
```

On IOS XE, the neighbor must be activated in the family (`address-family ipv6 multicast`, then `neighbor` … `activate`). If a customer can't send the multicast family, `translate-update` creates multicast routes from the unicast updates of this peer.

Check the result with the router that does the RPF check: `show pim rpf` on IOS XR, whose first line names the table, or `show ip rpf 203.0.113.10` on IOS XE, where `RPF type` names the origin of the route.

<!-- section: msdp-operation | objectives: 2.2.4 -->
## MSDP: how one RP learns the sources of another

MSDP (Multicast Source Discovery Protocol, RFC 3618) runs between RPs, over TCP port 639. Peers are always configured by hand. Follow one source from AS 64497 to AS 64496:

1. The source 203.0.113.10 sends to 233.252.0.1. Its router registers it on the local RP, 203.0.113.1.
2. This RP sends a **source-active (SA)** message to its peers: source, group, and **address of the originating RP**. It repeats it every 60 seconds while the source sends.
3. R2 receives the SA, checks that it came from the right peer, keeps it in its **SA cache** and passes it to its other peers.
4. R2 looks for receivers. If it has a (\*,G) entry with interested interfaces, it sends an (S,G) **join toward the source**, across the border.
5. The stream arrives on the source tree. R2 sends it down its shared tree, and the last-hop routers can then join the source directly.

Notice what MSDP does not do. It carries no receiver information, builds no tree and gives no route. Only an RP that knows the source from its **own** domain originates the SA. An SA can also carry the first data packet, so that a short burst isn't lost.

| Timer (IOS XE defaults, values recommended by the RFC for the first two) | Value |
| --- | --- |
| Keepalive | 60 s |
| Hold time | 75 s |
| New SA for an active source | 60 s |
| New connection attempt | 30 s |

> **Exam trap.** The SA cache doesn't prove that the stream arrives. It proves that the RP knows the source. Without a receiver, nobody joins.

<!-- section: peer-rpf | objectives: 2.2.4 -->
## The peer-RPF check: one accepted copy of each message

SA messages are flooded from peer to peer, so they could loop. Each router therefore accepts an SA only from the peer that is on the path toward the **originating RP**. It is an RPF check on the RP address in the message, not on the source.

| The peer that sent the SA is | Accepted if (IOS XE) |
| --- | --- |
| An iBGP peer | Its address is that of the BGP neighbor that sent the best path to the RP |
| An eBGP peer | Its AS is the first AS in the best path to the RP |
| Not a BGP peer | The first AS of the best path to the RP is also the first AS of the best path to the peer |

The check isn't done when the peer is the only one, is the **default peer**, is the originating RP itself, or belongs to the same **mesh group**.

Example: R2 has the eBGP and MSDP peers 192.0.2.2 (AS 64497) and 192.0.2.6 (AS 64498). An SA from the RP 203.0.113.1 arrives twice. The best path to 203.0.113.1 is `64497`: R2 keeps the copy of 192.0.2.2 and refuses the other. If the best path becomes `64498 64497`, the choice is reversed.

Two consequences for the design:

- **Use the same address** for the BGP session and the MSDP session of a peer. IOS XE looks for a BGP neighbor with the address of the MSDP peer; without a match, it applies the last row of the table.
- **Inside a domain**, use a mesh group: SAs from a member are accepted without a check, and never sent to the other members. All members must therefore peer with all others.

> **Exam trap.** A mesh group with a missing session loses messages: nobody relays an SA between two members.

<!-- section: msdp-configuration | objectives: 2.3.4 -->
## Configuring MSDP on IOS XR and IOS XE

R2 on IOS XR, with the external peer and an internal RP, R3, in a mesh group:

```text
router msdp
 peer 192.0.2.2
  remote-as 64497
  connect-source GigabitEthernet0/0/0/9
  sa-filter in list SA-IN
  sa-filter out list SA-OUT
  maximum external-sa 500
 !
 peer 10.0.0.3
  connect-source Loopback0
  mesh-group CORE
```

A setting under `router msdp` applies to all peers, and a setting under the peer wins over it. The same on IOS XE:

```text
R2(config)# ip msdp peer 192.0.2.2 connect-source GigabitEthernet0/0/9 remote-as 64497
R2(config)# ip msdp sa-filter in 192.0.2.2 list 124
R2(config)# ip msdp sa-limit 192.0.2.2 500
R2(config)# ip msdp peer 10.0.0.3 connect-source Loopback0
R2(config)# ip msdp mesh-group CORE 10.0.0.3
```

| Need | Command (IOS XR; IOS XE) |
| --- | --- |
| Choose the local address of the session | `connect-source` on both |
| No BGP with a single provider | `default-peer`; `ip msdp default-peer` |
| Another RP address in the SA (anycast RP, chapter 23) | `originator-id`; `ip msdp originator-id` |
| Filter by source and group, or by RP | `sa-filter` with `list` or `rp-list` on both |
| Protect memory against too many SAs | `maximum external-sa`; `ip msdp sa-limit` |

In an SA filter, the access list reads the source first and the group second. Deny private sources, 239.0.0.0/8, 232.0.0.0/8 and the Auto-RP groups.

Verify the session, then the cache (IOS XR):

```text
RP/0/RP0/CPU0:R2# show msdp sa-cache 203.0.113.10 233.252.0.1
(203.0.113.10, 233.252.0.1), RP 203.0.113.1, AS 64497, 15:44:03/00:01:17
  Learned from peer 192.0.2.2, RPF peer 192.0.2.2
  SAs recvd 944, Encapsulated data received: 0
    grp flags: PI, src flags: E, EA, PI
```

`EA` means that the source is active in another domain, `PI` that PIM is interested in the group: R2 has receivers. `show msdp peer` gives the state of the session, and `show msdp rpf 203.0.113.1` the peer from which R2 accepts this RP.

> **Exam tip.** On IOS XR, SA messages in the SSM range are neither accepted, nor created, nor forwarded. An empty cache for 232.1.1.1 is normal.

<!-- section: key-points -->
## Key points

- Between domains: a route to the source (BGP), PIM on the border link, and for ASM only, MSDP. Each domain keeps its RP.
- ASM between domains is deprecated (RFC 8815); SSM is the choice for a new service.
- The BGP multicast family carries prefixes of sources for the RPF check, not groups. It allows unicast and multicast to use different links.
- On IOS XR, each eBGP family needs its own policies.
- MSDP: TCP 639, SA every 60 seconds with source, group and originating RP; the RP with receivers then sends an (S,G) join.
- Peer-RPF checks the originating RP. Mesh group, default peer and single peer are exempt.
- Same address for BGP and MSDP; SA filters and an SA limit on external peers.
