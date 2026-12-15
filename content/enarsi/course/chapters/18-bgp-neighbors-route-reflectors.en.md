ENARSI treats BGP as a troubleshooting topic: a session stuck in Active, a prefix received but never installed, an IPv6 neighbor up with an empty table, an iBGP router that never sees a route because nobody reflects it. This chapter covers neighbor relationships and route reflectors; path selection and policies are in the next chapter.

Topology for the chapter: AS 65001 contains R1, R2 and R3, with loopbacks 10.255.0.1 to 10.255.0.3 advertised by OSPF. R2 is the route reflector. R1 is the border router: it peers with R4 (AS 65002) on 192.0.2.0/30 (R1 .1, R4 .2) and on 2001:db8:12::/64.

<!-- section: bgp-address-families | objectives: 1.11.1 -->
## Address families: IPv4 and IPv6

BGP separates the **session** (TCP, neighbor, timers, authentication) from the **address family** (which prefixes are exchanged and with which policy). A neighbor is defined once in router configuration mode, then **activated** in each address family that it must carry. The capability is negotiated in the OPEN message (AFI/SAFI: SAFI 1 unicast, SAFI 128 MPLS-labeled VPN).

| Rule (IOS XE) | Consequence |
| --- | --- |
| IPv4 unicast is activated automatically for every `neighbor ... remote-as` | Unless `no bgp default ipv4-unicast` is configured |
| Any other address family (IPv6, VPNv4) | Requires `neighbor ... activate` inside that address family |
| Commands typed in router configuration mode | Apply only to IPv4 unicast |
| A neighbor defined by an IPv6 address | Not activated under IPv4 unicast |

```text
R1(config)# router bgp 65001
R1(config-router)# bgp router-id 10.255.0.1
R1(config-router)# no bgp default ipv4-unicast
R1(config-router)# neighbor 192.0.2.2 remote-as 65002
R1(config-router)# neighbor 2001:db8:12::2 remote-as 65002
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor 192.0.2.2 activate
R1(config-router-af)# network 10.10.0.0 mask 255.255.255.0
R1(config-router-af)# exit-address-family
R1(config-router)# address-family ipv6 unicast
R1(config-router-af)# neighbor 2001:db8:12::2 activate
R1(config-router-af)# network 2001:db8:10::/48
```

The router ID is a 32-bit value even in an IPv6-only design: `bgp router-id`, otherwise the highest loopback IPv4 address, otherwise the highest IPv4 address of an active physical interface. Verify each family separately: `show ip bgp summary` for IPv4, `show bgp ipv6 unicast summary` for IPv6.

> **Exam trap.** After `no bgp default ipv4-unicast`, a neighbor that you forget to activate in a family exchanges no prefix in that family, even if its session is up for another family. Look for the missing `activate` before suspecting a filter. Enter the command before the `neighbor ... remote-as` statements: Cisco notes that existing neighbor configurations are not affected.

<!-- section: bgp-sessions-states-timers | objectives: 1.11.2 -->
## Session operation, states and timers

BGP uses TCP port 179; it never discovers neighbors. The states are Idle, Connect, Active, OpenSent, OpenConfirm and Established; a NOTIFICATION returns the session to Idle. Keepalive 60 s and holdtime 180 s by default (`neighbor ... timers keepalive holdtime`); the holdtime used is the lower value of the two OPEN messages (RFC 4271).

```text
R1# show ip bgp neighbors 10.255.0.2
BGP neighbor is 10.255.0.2,  remote AS 65001, internal link
  BGP version 4, remote router ID 10.255.0.2
  BGP state = Established, up for 00:59:21
  Last read 00:00:21, hold time is 180, keepalive interval is 60 seconds
  Neighbor capabilities:
    Route refresh: advertised and received(new)
    Four-octets ASN Capability: advertised and received
    Address family IPv4 Unicast: advertised and received
```

`internal link` means iBGP (same AS), `external link` means eBGP. An address family only `advertised`, not `received`, was not negotiated.

| Symptom | Likely cause |
| --- | --- |
| Active, or cycling Idle/Connect/Active | TCP never completes: no route to the neighbor address, wrong address, TCP 179 filtered, wrong source address |
| Idle, NOTIFICATION "peer in wrong AS" | `remote-as` does not match the AS in the neighbor's OPEN |
| `%TCP-6-BADAUTH` messages | MD5 password missing on one side or different |
| Session flaps every 180 s | Keepalives lost: holdtime expires |
| Established, family not exchanged | Not activated, or capability not negotiated |

<!-- section: bgp-next-hop-multihop | objectives: 1.11.2 -->
## Next hop, update source and multihop

| Situation | Default behavior | Fix |
| --- | --- | --- |
| eBGP route passed into iBGP | Next hop kept unchanged (R4's 192.0.2.2) | `neighbor ... next-hop-self` on the border router, or advertise the link in the IGP |
| iBGP between loopbacks | Source of TCP is the outgoing interface address | `neighbor ... update-source Loopback0` on both sides |
| eBGP between loopbacks of non-adjacent routers | Only directly connected eBGP neighbors are allowed | `neighbor ... ebgp-multihop [ttl]` (ttl 1 to 255) |
| eBGP between loopbacks of directly connected routers | Connected check fails | `neighbor ... disable-connected-check` (plus `update-source`) |

```text
R1(config-router)# neighbor 10.255.0.2 remote-as 65001
R1(config-router)# neighbor 10.255.0.2 update-source Loopback0
R1(config-router)# neighbor 10.255.0.2 next-hop-self
```

A path whose next hop is not reachable stays in the BGP table but is ignored by the best-path algorithm: it is not installed and not advertised.

> **Exam trap.** An eBGP multihop session is not established when the only route to the neighbor's address is the default route 0.0.0.0. Add a specific static route (or IGP route) to the peer's loopback.

<!-- section: bgp-authentication | objectives: 1.11.2 -->
## Authentication and TTL security

`neighbor ... password string` enables TCP MD5 authentication (RFC 2385): every TCP segment of the session carries a digest. The password is disabled by default and must be identical on both peers; otherwise the TCP session never completes and the router logs `%TCP-6-BADAUTH` messages (no MD5 digest, or invalid MD5 digest).

`neighbor ... ttl-security hops count` (1 to 254) protects eBGP sessions by checking the TTL of incoming packets: packets from farther away than the configured number of hops are discarded.

> **Exam trap.** `ttl-security` and `ebgp-multihop` are mutually exclusive for the same neighbor: the router rejects the second command. Remove one before configuring the other.

<!-- section: bgp-as-numbers | objectives: 1.11.2 -->
## 4-byte and private AS numbers

| Range | Use |
| --- | --- |
| 1 to 65535 | 2-byte AS numbers |
| 65536 to 4294967295 | 4-byte AS numbers (RFC 6793) |
| 64512 to 65534 | 2-byte private ASNs (RFC 6996) |
| 4200000000 to 4294967294 | 4-byte private ASNs (RFC 6996) |
| 64496 to 64511, 65536 to 65551 | Reserved for documentation |
| 23456 | AS_TRANS: cannot be configured |

IOS XE displays 4-byte ASNs in **asplain** by default (234567). `bgp asnotation dot` switches to **asdot**, written high.low with the low part from 0 to 65535 (234567 = 3 × 65536 + 37959, so 3.37959); clear the sessions afterwards (`clear ip bgp *`). In asdot, regular expressions must escape the dot (`3\.37959`). Towards a 2-byte-only speaker, a 4-byte speaker writes AS_TRANS 23456 in place of each 4-byte ASN and carries the real path in AS4_PATH.

Private ASNs must not leak to the Internet, and IOS XE does not remove them by default:

```text
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor 192.0.2.2 remove-private-as all replace-as
```

| Form | Effect on outbound updates to this eBGP neighbor |
| --- | --- |
| `remove-private-as` | Drops private ASNs (since IOS XE 3.1S, also when the path mixes public and private ASNs) |
| `remove-private-as all` | Removes every private ASN from the AS_PATH |
| `remove-private-as all replace-as` | Replaces each private ASN with the local AS: path length unchanged |

> **Exam trap.** `remove-private-as` applies only to **eBGP** neighbors and only **outbound**. Configured on an iBGP neighbor, or expected to clean received updates, it does nothing.

<!-- section: bgp-refresh-synchronization | objectives: 1.11.2 -->
## Route refresh, soft reconfiguration and synchronization

A new policy applies only to later updates. A hard reset (`clear ip bgp 10.255.0.2`) tears down the session; a soft reset keeps it.

| Method | How it works | Cost |
| --- | --- | --- |
| Route refresh (RFC 2918) | `clear ip bgp ... soft in` asks the peer to resend its updates; capability negotiated in the OPEN, both peers must support it | None |
| Soft reconfiguration inbound | `neighbor ... soft-reconfiguration inbound` stores every received update unmodified | Memory: a received-only copy of each path |
| Outbound soft reset | `clear ip bgp ... soft out` resends updates through the new outbound policy | None |

`soft-reconfiguration inbound` is only needed when the peer does not support route refresh; the stored paths show as `(received-only)` in `show ip bgp prefix`.

**Synchronization** is the old rule that an iBGP-learned route is not used or advertised until the IGP also knows it. It has been disabled by default since IOS 12.2(8)T; with a full iBGP mesh or route reflectors it is not needed.

<!-- section: bgp-peer-groups | objectives: 1.11.2 -->
## Peer groups

A peer group gives several neighbors the same outbound settings and lets the router build the update once for all members.

```text
R2(config)# router bgp 65001
R2(config-router)# neighbor CLIENTS peer-group
R2(config-router)# neighbor CLIENTS remote-as 65001
R2(config-router)# neighbor CLIENTS update-source Loopback0
R2(config-router)# neighbor 10.255.0.1 peer-group CLIENTS
R2(config-router)# neighbor 10.255.0.3 peer-group CLIENTS
```

Members inherit the group's settings (remote AS when configured on the group, `update-source`, outbound route map, filter list and distribute list, `next-hop-self`, advertisement interval). A member can override **inbound** options only, because the outbound update is shared. Peer templates (session and policy templates) are the more flexible alternative; a neighbor cannot use a peer group and peer templates at the same time.

<!-- section: bgp-vrf-lite | objectives: 1.11.1 -->
## BGP with VRF-lite

VRF-lite keeps separate routing tables without MPLS. BGP runs one process with one IPv4 address family per VRF; the VRF needs a route distinguisher first.

```text
R1(config)# vrf definition CUST-A
R1(config-vrf)# rd 65001:10
R1(config-vrf)# address-family ipv4
R1(config-vrf-af)# exit-address-family
R1(config-vrf)# exit
R1(config)# interface GigabitEthernet0/0/2
R1(config-if)# vrf forwarding CUST-A
R1(config-if)# ip address 172.16.10.1 255.255.255.252
R1(config-if)# exit
R1(config)# router bgp 65001
R1(config-router)# address-family ipv4 vrf CUST-A
R1(config-router-af)# neighbor 172.16.10.2 remote-as 65010
R1(config-router-af)# neighbor 172.16.10.2 activate
```

The neighbor exists only in that VRF: verify with `show bgp vpnv4 unicast vrf CUST-A` and `show ip route vrf CUST-A`, not with the global `show ip bgp`; `ping` also needs the `vrf CUST-A` keyword.

<!-- section: bgp-route-reflectors | objectives: 1.11.4 -->
## Route reflectors

iBGP split horizon: a route learned from an iBGP peer is not advertised to another iBGP peer. Without help, every iBGP router needs a session with every other one: n(n-1)/2 sessions. A route reflector (RFC 4456) relaxes the rule for its **clients**; the RR and its clients form a cluster. Peers of the RR that are not clients are **non-clients** and must stay fully meshed with each other.

| Best route received from | Reflected to |
| --- | --- |
| An eBGP peer | All clients and non-clients |
| A client | Other clients and all non-clients |
| A non-client | Clients only |

```text
R2(config-router)# address-family ipv4 unicast
R2(config-router-af)# neighbor CLIENTS route-reflector-client
```

Only the RR is configured: clients run ordinary iBGP with the RR only. Client-to-client reflection is enabled by default; `bgp cluster-id` matters only with several RRs (out of scope).

Loop prevention uses two optional non-transitive attributes added by the RR:

| Attribute | Content | Loop rule |
| --- | --- | --- |
| ORIGINATOR_ID | Router ID of the router that injected the route into the AS | A router ignores a route that carries its own router ID |
| CLUSTER_LIST | Cluster IDs crossed, the RR prepends its own | An RR ignores a route that already contains its cluster ID |

The RR reflects only its **best** path, and does not change NEXT_HOP, AS_PATH, LOCAL_PREF or MED. In the chapter topology, R3 receives R4's routes with next hop 192.0.2.2: unless R1 uses `next-hop-self` (or the link is in OSPF), R3 keeps them in its BGP table but never selects them. `next-hop-self` configured on an RR changes only eBGP-learned routes; `next-hop-self all` also changes reflected iBGP routes.

> **Exam trap.** A route learned by R3 from R2 is reflected to R1 only if R1 is a client or the route came from a client. A route that arrives from a non-client is never reflected to another non-client: that is the classic "missing prefix" with a half-configured RR.

> **Exam tip.** In best-path tie-breaks, a reflected route is compared with its ORIGINATOR_ID in place of the router ID, then by the shorter CLUSTER_LIST.

<!-- section: key-points -->
## Key points

- IPv4 unicast is active by default; `no bgp default ipv4-unicast` means every family needs `neighbor ... activate`. Router-mode commands apply to IPv4 unicast only.
- TCP 179, keepalive 60 s, holdtime 180 s (lower value negotiated); Active = TCP problem; `%TCP-6-BADAUTH` = MD5 mismatch.
- eBGP next hop is kept in iBGP: `next-hop-self` on the border router. Loopback peering: `update-source`, plus `ebgp-multihop` or `disable-connected-check` for eBGP; no multihop over a default route; `ttl-security` excludes `ebgp-multihop`.
- Private ASNs 64512 to 65534 and 4200000000 to 4294967294; `remove-private-as [all [replace-as]]` is eBGP and outbound only. 4-byte ASNs: asplain by default, AS_TRANS 23456 towards old speakers.
- Route refresh needs no memory; `soft-reconfiguration inbound` stores received-only copies. Synchronization is off by default.
- Peer group members override inbound options only.
- VRF-lite in BGP: `address-family ipv4 vrf`, an RD on the VRF, VRF-aware show commands.
- RR: from client to everyone, from non-client to clients only, from eBGP to everyone; ORIGINATOR_ID and CLUSTER_LIST stop loops; next hop unchanged.
