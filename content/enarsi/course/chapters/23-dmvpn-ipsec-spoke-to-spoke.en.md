A single-hub DMVPN becomes a production VPN once three more pieces are in place: **IPsec** protects every mGRE packet without a single crypto ACL, **routing protocol neighbors** form dynamically as spokes register, and **spoke-to-spoke tunnels** are built on demand so that branch-to-branch traffic bypasses the hub. ENARSI items show configurations and `show dmvpn`, NHRP, crypto or routing output, and ask which command is missing, why a spoke has no neighbor or why spoke-to-spoke traffic still crosses the hub. The mGRE and NHRP basics are in the previous chapter.

<!-- section: dmvpn-ipsec-profiles | objectives: 2.3.3 -->
## Protecting mGRE with IPsec profiles

DMVPN encryption uses an **IPsec profile** attached to the tunnel interface with `tunnel protection ipsec profile`. A profile holds only IPsec policy (transform set, optional IKEv2 profile, lifetime, PFS): no peer address and no crypto ACL. IPsec starts automatically when the GRE peer is known: the hub, or a remote spoke once NHRP has resolved its NBMA address. The hub configuration does not grow with the number of spokes.

Topology used in this chapter: hub R1 (NBMA `203.0.113.1` on Gi0/0/0, tunnel `10.0.0.1/24`, LAN `10.1.0.0/24`), spokes R2 (NBMA `198.51.100.2`, tunnel `10.0.0.2`, LAN `10.2.0.0/24`) and R3 (NBMA `192.0.2.3`, tunnel `10.0.0.3`, LAN `10.3.0.0/24`).

```text
R1(config)# crypto ikev2 keyring DMVPN-KR
R1(config-ikev2-keyring)# peer ANY
R1(config-ikev2-keyring-peer)# address 0.0.0.0 0.0.0.0
R1(config-ikev2-keyring-peer)# pre-shared-key Dmvpn-Sh4red-K3y
R1(config-ikev2-keyring-peer)# exit
R1(config-ikev2-keyring)# exit
R1(config)# crypto ikev2 profile DMVPN-IKEV2
R1(config-ikev2-profile)# match identity remote address 0.0.0.0
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# keyring local DMVPN-KR
R1(config-ikev2-profile)# exit
R1(config)# crypto ipsec transform-set DMVPN-TS esp-aes 256 esp-sha-hmac
R1(cfg-crypto-tran)# mode transport
R1(cfg-crypto-tran)# exit
R1(config)# crypto ipsec profile DMVPN-PROF
R1(ipsec-profile)# set transform-set DMVPN-TS
R1(ipsec-profile)# set ikev2-profile DMVPN-IKEV2
R1(ipsec-profile)# exit
R1(config)# interface Tunnel0
R1(config-if)# ip address 10.0.0.1 255.255.255.0
R1(config-if)# ip mtu 1400
R1(config-if)# ip tcp adjust-mss 1360
R1(config-if)# ip nhrp authentication DMVPNkey
R1(config-if)# ip nhrp network-id 100
R1(config-if)# ip nhrp redirect
R1(config-if)# tunnel source GigabitEthernet0/0/0
R1(config-if)# tunnel mode gre multipoint
R1(config-if)# tunnel key 100
R1(config-if)# tunnel protection ipsec profile DMVPN-PROF
```

Every spoke uses the same crypto lines and the same profile on its own Tunnel0. With IKEv1 instead of IKEv2, the profile references only the transform set, and IKE comes from `crypto isakmp policy` (for example `encryption aes 256`, `authentication pre-share`, `group 14`) plus a wildcard key such as `crypto isakmp key Dmvpn-Sh4red-K3y address 0.0.0.0 0.0.0.0`.

| Element | Rule |
| --- | --- |
| Peer authentication | Spokes meet dynamic peers: Cisco requires IKE certificates or wildcard pre-shared keys, and warns that a wildcard key opens the VPN if one spoke is compromised. A key defined only for the hub's address breaks spoke-to-spoke IKE |
| Transform set mode | Transport mode is the recommended DMVPN mode: the GRE packet between the two NBMA addresses is protected without a second IP header. NAT-Transparency Aware DMVPN (spokes behind NAT) works only with transport mode |
| Matching parameters | Transform sets, IKE proposals and keys must be compatible on hub and **all** spokes, because spokes also negotiate with each other |
| IKEv2 smart defaults | The IKEv2 guide's rule: the default transform set uses transport mode, every other transform set tunnel mode; its own sample output shows the default set negotiating `Tunnel`. Configure `mode transport` explicitly, as above |
| MTU | `ip mtu 1400` and `ip tcp adjust-mss 1360` are Cisco's recommended pair for GRE plus IPsec overhead |
| Keepalives | GRE `keepalive` is not supported on DMVPN tunnels; use IKE dead peer detection (`dpd` in the IKEv2 profile, disabled by default) |

> **Exam trap.** The tunnel key, the NHRP authentication string and the IPsec parameters must match on every router of the DMVPN, but the NHRP network ID is locally significant: Cisco recommends using the same value everywhere for clarity, yet different values do not break the DMVPN.

<!-- section: dmvpn-ipsec-verification | objectives: 2.3.3 -->
## Verifying and troubleshooting DMVPN encryption

Cisco's DMVPN workflow goes bottom-up: NBMA reachability (an extended ping **sourced from the physical interface**), IKE, IPsec, GRE and NHRP registration, routing adjacencies, then MTU.

| Command | What it proves |
| --- | --- |
| `show crypto isakmp sa` / `show crypto ikev2 sa` | An IKE SA exists with each peer; for IKEv1, `QM_IDLE` is healthy, `MM_NO_STATE` means main mode failed |
| `show crypto ipsec sa` (`peer` option) | Per-peer SAs and encaps/decaps counters; the proxy identities show protocol 47 (GRE) between the two NBMA addresses |
| `show crypto ipsec transform-set` | Compare algorithms and mode on both sides |
| `show dmvpn` / `show dmvpn detail` | Every NBMA peer, its tunnel address, state and attributes |
| `debug dmvpn error all`, `debug crypto isakmp`, `debug crypto ipsec` | Negotiation errors; conditional `debug dmvpn condition` limits output |

Selected lines on spoke R2 while users at R2 cannot reach R3's LAN:

```text
R2# show crypto ipsec sa peer 192.0.2.3
interface: Tunnel0
    Crypto map tag: Tunnel0-head-0, local addr 198.51.100.2
   protected vrf: (none)
   local  ident (addr/mask/prot/port): (198.51.100.2/255.255.255.255/47/0)
   remote ident (addr/mask/prot/port): (192.0.2.3/255.255.255.255/47/0)
   current_peer 192.0.2.3 port 500
     PERMIT, flags={origin_is_acl,}
    #pkts encaps: 6, #pkts encrypt: 6, #pkts digest: 6
    #pkts decaps: 0, #pkts decrypt: 0, #pkts verify: 0
```

R2 encrypts toward R3 but decrypts nothing from it: the spoke-to-spoke SA exists, and the return direction fails. Check R3's counters for the same peer (if R3 decrypts and encrypts, the drop is on the path back to R2: an ISP, a firewall or an ACL that does not permit ESP, IP protocol 50).

| Symptom | Likely cause |
| --- | --- |
| `MM_NO_STATE` toward the hub, debug shows the phase 1 proposal not accepted | IKEv1 policy mismatch (encryption, hash, DH group, authentication, lifetime) |
| IKEv1 negotiation stops in `MM_KEY_EXCH`, debug reports a sanity check failure | Pre-shared keys differ |
| IKE fine, debug shows "transform not supported" | Transform sets differ (algorithm or tunnel versus transport mode) |
| Spoke retransmits phase 1 every 10 seconds, no answer | UDP 500 filtered between spoke and hub |
| Spokes behind NAT: the first IKE exchange completes on UDP 500, then negotiation stops | UDP 4500 filtered: once NAT is detected, IKE itself and ESP move to UDP 4500 (RFC 7296) |
| Hub-to-spoke works, spoke-to-spoke encrypts one way only | ESP or UDP 4500 blocked on one spoke's path, or the key does not cover that peer |

> **Exam tip.** Removing `tunnel protection` on **both** ends is Cisco's isolation test: if GRE, NHRP and routing then work, the fault is IKE or IPsec. It exposes traffic in clear, so it belongs in a lab or an approved maintenance window, after the `show` commands.

<!-- section: dmvpn-dynamic-neighbors | objectives: 2.3.4 -->
## Dynamic routing neighbors over DMVPN

The hub learns spokes from NHRP registrations, and the routing protocol must follow. EIGRP and OSPF hellos are multicast, so the hub needs a dynamic multicast mapping and each spoke a static one:

| Router | Command | Effect |
| --- | --- | --- |
| Hub | `ip nhrp map multicast dynamic` | Registered spokes are added to the multicast replication list. The DMVPN guide says it is enabled by default since IOS XE Denali 16.3, the command reference says it is not: configure it |
| Spoke | `ip nhrp map multicast 203.0.113.1` (or `ip nhrp nhs 10.0.0.1 nbma 203.0.113.1 multicast`) | Multicast (hellos, updates) is sent to the hub's NBMA address |

Routing adjacencies exist only between hub and spokes, never between spokes, even when a spoke-to-spoke tunnel is up.

```text
R1#
%DUAL-5-NBRCHANGE: EIGRP-IPv4 100: Neighbor 10.0.0.2 (Tunnel0) is down: retry limit exceeded
```

This hub log is Cisco's example of a missing `ip nhrp map multicast dynamic`: spoke hellos reach the hub, the hub's multicast never reaches the spokes, and updates are retransmitted until the retry limit. Other causes: protocol not enabled on the tunnel, hellos filtered, IPsec SAs down.

| Protocol | DMVPN-specific points |
| --- | --- |
| EIGRP | On the hub, `no ip split-horizon eigrp 100` so that routes learned from one spoke are advertised to the others; the tunnel `bandwidth` default is low (9 kbps in the DMVPN guide, 100 kbps in a Cisco GRE tunnel output), and Cisco says a value of at least 1000 is critical with EIGRP (also `delay 1000`); spokes are usually EIGRP stubs |
| OSPF | All spokes in one area; phase 2 uses `ip ospf network broadcast` with `ip ospf priority 0` on spokes so that the hub is the DR; phase 3 uses `ip ospf network point-to-multipoint` (no DR) and Cisco requires filtering the /32 host routes it creates |
| BGP | The hub uses **dynamic neighbors**: a listen range bound to a peer group |

```text
R1(config)# router bgp 65000
R1(config-router)# neighbor SPOKES peer-group
R1(config-router)# neighbor SPOKES remote-as 65000
R1(config-router)# bgp listen range 10.0.0.0/24 peer-group SPOKES
R1(config-router)# bgp listen limit 50
R1(config-router)# address-family ipv4 unicast
R1(config-router-af)# neighbor SPOKES activate
R1(config-router-af)# neighbor SPOKES route-reflector-client
R1(config-router-af)# end
R1# show ip bgp summary
BGP router identifier 10.1.0.1, local AS number 65000
BGP table version is 7, main routing table version 7
Neighbor        V    AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
*10.0.0.2       4 65000      14      15        7    0    0 00:10:02        1
*10.0.0.3       4 65000      12      13        7    0    0 00:08:44        1
* Dynamically created based on a listen range command
Dynamically created neighbors: 2/(50 max), Subnet ranges: 1
BGP peergroup SPOKES listen range group members:
  10.0.0.0/24
```

| BGP dynamic neighbor rule | Detail |
| --- | --- |
| Who opens the session | The **spoke**: a neighbor, inheriting the peer group's settings, is created when a TCP session arrives from inside the range. The hub never initiates, so each spoke needs a normal `neighbor 10.0.0.1 remote-as 65000` |
| Limit | 100 dynamic neighbors by default when no `bgp listen limit` is set |
| iBGP between spokes | Spokes learn each other's prefixes through the hub only if it reflects them (`route-reflector-client`), or receive a summary or default from it |

> **Exam trap.** "The hub shows no BGP neighbors although `bgp listen range` is correct": check the spokes. They must point a `neighbor` statement at the hub's tunnel address; the listening hub waits for them.

<!-- section: dmvpn-phases | objectives: 2.3.5 -->
## Spoke-to-spoke tunnels: phases 1, 2 and 3

Spoke-to-spoke tunnels are built over the mGRE interface when data needs them and torn down after inactivity; if one cannot be built, traffic keeps flowing through the hub.

| Phase | Spoke tunnel | How the direct tunnel starts | Routing toward spokes |
| --- | --- | --- | --- |
| 1 | Point-to-point GRE (`tunnel destination` hub) | Never: hub-and-spoke only | Anything, summaries and default allowed |
| 2 | mGRE | The route's next hop is the remote spoke's tunnel address; the spoke sends an NHRP resolution request for it | Next hop must be preserved, no summary or default from the hub |
| 3 | mGRE | The hub forwards the first packets and sends an NHRP redirect; the source spoke resolves the destination and installs a shortcut | Summaries or default via the hub allowed |

**Phase 2** depends on the routing table: EIGRP on the hub needs `no ip next-hop-self eigrp 100` (with `no ip split-horizon eigrp 100`); OSPF uses the broadcast network type. A summary or default from the hub makes the hub the next hop and keeps it in the data path.

**Phase 3** separates routing from forwarding:

```text
R1(config)# interface Tunnel0
R1(config-if)# ip nhrp redirect
R2(config)# interface Tunnel0
R2(config-if)# ip nhrp shortcut
```

The command reference says `ip nhrp shortcut` is enabled by default since IOS XE 16.6.2, so on current spokes it is often already active; `ip nhrp redirect` must still be added on the hub.

1. R2 sends traffic for 10.3.0.0/24 to the hub, its routing next hop (a summary is enough).
2. R1 forwards the packet to R3 and sends R2 an NHRP redirect (traffic indication): a better path exists.
3. R2 sends an NHRP resolution request for the destination, forwarded by the hub to R3.
4. R3 answers with the prefix taken from its RIB (10.3.0.0/24) and builds the tunnel to R2; IPsec protects it like any other peer.
5. R2 installs the shortcut: an NHRP route (code `H`) or a next-hop override (code `%`) on the existing route.

```text
R2# show ip route nhrp
H        10.3.0.0 [250/1] via 10.0.0.3, 00:00:12, Tunnel0
```

NHRP acts as a route source, not as a routing protocol: it neither forms neighbors nor advertises routes. A shortcut exists only while a less specific IGP route, the **covering prefix**, stays in the RIB; if the summary disappears, the NHRP routes learned through it are removed.

> **Exam trap.** `ip nhrp redirect` belongs on the hub, `ip nhrp shortcut` on the spokes. Keeping `no ip next-hop-self eigrp` on a phase 3 hub still works, but the spokes then route straight to the remote spoke and the redirect and shortcut mechanism is used less or not at all: Cisco does not recommend it.

<!-- section: spoke-to-spoke-troubleshooting | objectives: 2.3.3, 2.3.5 -->
## Troubleshooting spoke-to-spoke traffic

```text
R2# show dmvpn
Legend: Attrb --> S - Static, D - Dynamic, I - Incomplete
        N - NATed, L - Local, X - No Socket
        # Ent --> Number of NHRP entries with same NBMA peer
Tunnel0, Type: Spoke, NBMA Peers: 2,
 # Ent  Peer NBMA Addr Peer Tunnel Add State  UpDn Tm Attrb
 ----- --------------- --------------- ----- -------- -----
     1     203.0.113.1        10.0.0.1    UP 01:12:40 S
     1       192.0.2.3        10.0.0.3   IKE 00:00:41 D
```

The hub entry is static and UP. R3's entry is dynamic (D), created by NHRP resolution, but not UP: the spoke-to-spoke crypto session has not completed, so traffic to R3's LAN still uses the hub. Check the IKE SA toward 192.0.2.3 and the path between the spokes.

| Symptom | Cause |
| --- | --- |
| Spoke-to-spoke traffic always crosses the hub, no dynamic entry ever appears (phase 2) | Hub rewrites the next hop (`no ip next-hop-self eigrp` missing) or sends summaries or a default |
| Same symptom in phase 3 | `ip nhrp redirect` missing on the hub, or `no ip nhrp shortcut` configured on the spoke (shortcut switching is enabled by default since IOS XE 16.6.2) |
| Dynamic entry appears, never UP | Spoke-to-spoke IKE or IPsec fails: key valid only for the hub, transform mismatch, UDP 500, 4500 or ESP filtered between spokes |
| Both spokes behind PAT devices | Not supported: a session initiated between them cannot be established; spokes behind NAT need one-to-one NAT and unique post-NAT addresses |
| Shortcut disappears when the hub's summary is withdrawn | Covering prefix removed from the RIB |
| Tunnels to other spokes vanish after idle time | Expected: unused NHRP entries expire and the IPsec and IKE SAs are deleted with them |

> **Exam tip.** `clear dmvpn session interface tunnel 0` clears only dynamic sessions; add `static` to clear the hub session too. `logging dmvpn` reports events such as `%DMVPN-3-NHRP_ERROR` (registration request failed).

<!-- section: key-points -->
## Key points

- `tunnel protection ipsec profile` on the mGRE interface: no crypto map, no crypto ACL; IPsec starts when NHRP knows the peer. Transport mode is recommended and required for NAT-Transparency Aware DMVPN.
- Spokes authenticate the hub and each other: certificates or wildcard pre-shared keys (risky if a spoke is compromised); IPsec parameters must match on every router.
- `ip mtu 1400` and `ip tcp adjust-mss 1360`; no GRE keepalives on DMVPN, use IKE DPD.
- Troubleshoot bottom-up: NBMA ping, IKE SA, IPsec counters (encaps versus decaps), NHRP, routing, MTU.
- Dynamic neighbors: `ip nhrp map multicast dynamic` on the hub (its default differs between Cisco pages: configure it), multicast mapping to the hub on spokes; EIGRP `no ip split-horizon eigrp` and `bandwidth` of at least 1000; OSPF broadcast with spoke priority 0 (phase 2) or point-to-multipoint (phase 3).
- BGP dynamic neighbors: `bgp listen range` plus a peer group; spokes initiate; default limit 100; route reflection or summaries for spoke prefixes.
- Phase 2: spoke next hop preserved (`no ip next-hop-self eigrp`), no summarization. Phase 3: `ip nhrp redirect` on the hub (disabled by default), `ip nhrp shortcut` on spokes (enabled by default since IOS XE 16.6.2), summaries allowed, shortcuts as `H` routes or `%` overrides.
