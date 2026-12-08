GRE builds a virtual point-to-point link between two routers across any IP network, and carries almost anything inside it, including routing protocol multicast; it encrypts nothing. IPsec encrypts and authenticates, but a plain crypto map protects only the unicast traffic its ACL selects. ENCOR objective 2.2.b asks you to configure and verify both, and their combination: GRE over IPsec, protected with `tunnel protection`, and its cousin the IPsec static virtual tunnel interface (sVTI). Exam items show tunnel configurations and `show` outputs and ask why the tunnel is down, why it flaps, which mode or command is missing, and what the counters mean.

<!-- section: gre-basics | objectives: 2.2.2 -->
## GRE: how the tunnel works

GRE (Generic Routing Encapsulation, RFC 2784) wraps a packet of any network layer protocol in a new IP header. Over IPv4 the outer header carries **IP protocol 47**.

```text
[Outer IPv4: 203.0.113.1 -> 198.51.100.2, protocol 47][GRE header][Original packet: 10.1.0.10 -> 10.2.0.20]
```

| Property | Value or behavior |
| --- | --- |
| GRE header | 4 bytes (flags and version, protocol type); 4 more when the optional checksum is present |
| Overhead with the outer IPv4 header | 24 bytes: the default tunnel IP MTU is 24 bytes below the physical interface MTU (1476 on a 1500-byte link) |
| Payloads | Any: IPv4 and IPv6 unicast, multicast (OSPF hellos, EIGRP, PIM), even non-IP |
| Security | None: no encryption, no authentication of the payload |
| Topology | Point-to-point (`tunnel mode gre ip`); multipoint GRE (`gre multipoint`) is the DMVPN building block |

**Line protocol of a tunnel interface.** A GRE tunnel interface stays up as long as its tunnel source is a valid address or an up interface and its tunnel destination is routable. Nothing checks the far end: if only one side is configured, the tunnel can stay up while packets sent into it are dropped. **Keepalives** fix that: `keepalive 10 3` sends a keepalive every 10 seconds and brings the line protocol down after 3 unanswered ones (the defaults are 10 seconds and 3 retries; keepalives are not sent unless configured). The sender pre-builds the reply inside the request, so the far end just de-encapsulates it and sends it back, even if keepalives are not configured there.

**Recursive routing.** If the best route to the tunnel destination points through the tunnel itself (for example, the remote public address is learned over OSPF running inside the tunnel), the router would encapsulate the tunnel's own packets. IOS XE detects it, logs that the tunnel is "temporarily disabled due to recursive routing", and the tunnel flaps. The route to the tunnel destination must always use the underlay.

> **Exam trap.** "Tunnel0 is up, line protocol is up" does not prove that the far end receives anything. Without keepalives, a GRE tunnel with a wrong destination stays up/up. And GRE alone is not a VPN in the security sense: it encrypts nothing.

<!-- section: gre-configuration | objectives: 2.2.2 -->
## Configuring and verifying a GRE tunnel

R1 (public `203.0.113.1` on Gi0/0/0, LAN `10.1.0.0/24`) and R2 (public `198.51.100.2`, LAN `10.2.0.0/24`) build Tunnel0 with the transit subnet `172.16.12.0/30` and run OSPF inside it. R2 has the mirror configuration.

```text
R1(config)# interface Tunnel0
R1(config-if)# ip address 172.16.12.1 255.255.255.252
R1(config-if)# ip mtu 1400
R1(config-if)# ip tcp adjust-mss 1360
R1(config-if)# keepalive 10 3
R1(config-if)# tunnel source GigabitEthernet0/0/0
R1(config-if)# tunnel destination 198.51.100.2
R1(config-if)# tunnel mode gre ip
R1(config-if)# exit
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2
R1(config)# router ospf 1
R1(config-router)# network 172.16.12.0 0.0.0.3 area 0
R1(config-router)# network 10.1.0.0 0.0.0.255 area 0
```

| Line | Why |
| --- | --- |
| `tunnel source` | Interface or address used as outer source; must match the peer's `tunnel destination` |
| `tunnel destination` | The peer's public address; reached through the default route to the ISP, never through the tunnel |
| `ip mtu 1400` | Room for GRE and, later, IPsec: Cisco recommends 1400 bytes for GRE over IPsec |
| `ip tcp adjust-mss 1360` | Rewrites the MSS in TCP SYNs so hosts send segments that fit: 1400 minus 20 (IP) minus 20 (TCP) |
| OSPF `network` statements | Cover the tunnel subnet and the LAN only; the public `203.0.113.0` subnet is not advertised into the tunnel, which avoids recursive routing |

By default, a router does not perform path MTU discovery on the GRE packets it generates (`tunnel path-mtu-discovery` enables it); setting the tunnel IP MTU and the MSS is the usual answer to "large transfers hang while pings work".

Verification: `show interfaces Tunnel0`, `show ip route` (the remote LAN via Tunnel0, the tunnel destination via the physical interface), `show ip ospf neighbor` (neighbor over Tunnel0), and `ping` and `traceroute` to the remote LAN. Selected lines of `show interfaces Tunnel0` on R1:

```text
R1# show interfaces Tunnel0
Tunnel0 is up, line protocol is up
  Tunnel source 203.0.113.1 (GigabitEthernet0/0/0), destination 198.51.100.2, fastswitch TTL 255
  Tunnel protocol/transport GRE/IP, key disabled, sequencing disabled
  Tunnel TTL 255
```

| Symptom | Likely cause |
| --- | --- |
| Tunnel up/up, no OSPF neighbor, pings across the tunnel fail | Peer's tunnel source and destination do not mirror R1's, or an ACL on the path drops IP protocol 47 |
| Tunnel flaps, log mentions recursive routing | The tunnel destination is learned through the tunnel |
| Tunnel up/down with keepalives | Keepalive replies not returning: peer unreachable or GRE filtered |
| Small packets work, large ones fail | MTU: lower `ip mtu`, set `ip tcp adjust-mss` |

<!-- section: ipsec-essentials | objectives: 2.2.2 -->
## IPsec essentials for ENCOR

IPsec (RFC 4301) protects IP packets between two peers. IKE negotiates algorithms and keys and authenticates the peers; ESP (IP protocol 50) encrypts and authenticates the data; AH (IP protocol 51) authenticates only and does not survive NAT, so real deployments use ESP.

| Item | IKEv1 | IKEv2 |
| --- | --- | --- |
| Exchanges | Phase 1 (main mode, 6 messages, or aggressive mode), then phase 2 (quick mode) | `IKE_SA_INIT` and `IKE_AUTH`, 4 messages, the first child SA included |
| IOS XE policy | `crypto isakmp policy` (encryption, hash, authentication, DH group, lifetime) and `crypto isakmp key` | Proposal, keyring and profile (`crypto ikev2 keyring`, `crypto ikev2 profile`), with smart defaults |
| Dead peer detection | Optional extension | Built in (`dpd` in the IKEv2 profile) |
| Ports | UDP 500; UDP 4500 with NAT traversal | UDP 500; once a NAT is detected, IKE moves to UDP 4500 and ESP is UDP-encapsulated (RFC 7296) |

The **transform set** names the ESP algorithms (`esp-aes 256 esp-sha-hmac`) and the **mode**: in **tunnel mode** ESP adds a new IP header; in **transport mode** it keeps the original header and protects the payload. On IOS XE the transform set's mode applies only to traffic whose source and destination are the IPsec peers themselves, which is exactly the GRE packet between the two tunnel endpoints: transport mode then saves 20 bytes. Cisco no longer recommends DES, 3DES, MD5 or Diffie-Hellman groups 1, 2 and 5; use AES, SHA-256 and DH group 14 or higher.

> **Exam trap.** A filtering ACL on the outside interface of an IPsec peer must permit UDP 500, UDP 4500 (when NAT traversal is used) and ESP (protocol 50). Behind a NAT, ESP no longer travels as protocol 50 but inside UDP 4500. With GRE over IPsec, GRE never appears on the wire in clear: it is inside ESP.

<!-- section: gre-over-ipsec | objectives: 2.2.2 -->
## GRE over IPsec with tunnel protection

The packet is first encapsulated in GRE, then the GRE packet is encrypted by IPsec. Two ways exist on IOS XE:

| Method | How traffic is selected | Notes |
| --- | --- | --- |
| Crypto map on the physical interface (legacy) | A crypto ACL matches GRE between the two public addresses (`permit gre host 203.0.113.1 host 198.51.100.2`) | Two configurations to keep consistent (tunnel and crypto ACL); policy-based |
| `tunnel protection ipsec profile` on the tunnel interface (recommended) | Everything the tunnel sends is protected; no crypto ACL | One IPsec profile references the transform set and the IKE profile |

R1, adding IKEv2 and tunnel protection to the GRE tunnel above:

```text
R1(config)# crypto ikev2 keyring KR-R2
R1(config-ikev2-keyring)# peer R2
R1(config-ikev2-keyring-peer)# address 198.51.100.2
R1(config-ikev2-keyring-peer)# pre-shared-key Example-Key-12
R1(config-ikev2-keyring-peer)# exit
R1(config-ikev2-keyring)# exit
R1(config)# crypto ikev2 profile PROF-R2
R1(config-ikev2-profile)# match identity remote address 198.51.100.2 255.255.255.255
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# keyring local KR-R2
R1(config-ikev2-profile)# dpd 10 2 periodic
R1(config-ikev2-profile)# exit
R1(config)# crypto ipsec transform-set TS-GRE esp-aes 256 esp-sha-hmac
R1(cfg-crypto-tran)# mode transport
R1(cfg-crypto-tran)# exit
R1(config)# crypto ipsec profile IPSEC-GRE
R1(ipsec-profile)# set transform-set TS-GRE
R1(ipsec-profile)# set ikev2-profile PROF-R2
R1(ipsec-profile)# exit
R1(config)# interface Tunnel0
R1(config-if)# no keepalive
R1(config-if)# tunnel protection ipsec profile IPSEC-GRE
```

With IKEv1 instead, the IPsec profile references only the transform set, and IKE is set globally:

```text
R1(config)# crypto isakmp policy 10
R1(config-isakmp)# encryption aes 256
R1(config-isakmp)# hash sha256
R1(config-isakmp)# authentication pre-share
R1(config-isakmp)# group 14
R1(config-isakmp)# exit
R1(config)# crypto isakmp key Example-Key-12 address 198.51.100.2
```

Order of operations that matters: both peers need matching IKE parameters, the same pre-shared key, mirrored identities, and compatible transform sets. **GRE keepalives are not supported with IPsec tunnel protection**, so they are removed (`no keepalive`) and IKE dead peer detection (`dpd`) takes over the job of detecting a dead peer.

> **Exam trap.** Applying `tunnel protection` on one router only breaks the tunnel: R1 sends ESP, R2 still expects clear GRE. The routing adjacency drops until both sides are protected.

<!-- section: svti-verification | objectives: 2.2.2 -->
## sVTI versus GRE over IPsec, and verification

An IPsec **static VTI** (`tunnel mode ipsec ipv4` with `tunnel protection`) is a routed tunnel interface without a GRE header: anything routed into it is encrypted in IPsec tunnel mode. Its single IPsec SA always uses the traffic selector "IP any any".

> **Exam trap.** Transport mode is the GRE over IPsec optimisation, not a VTI option: Cisco's VTI guide says that the IPsec transform set of a VTI must be configured in tunnel mode only. A transform set with `mode transport` belongs under `tunnel mode gre ip`, never under `tunnel mode ipsec ipv4`.

| | Crypto map | GRE over IPsec | sVTI |
| --- | --- | --- | --- |
| Tunnel interface | No | Yes (`tunnel mode gre ip`) | Yes (`tunnel mode ipsec ipv4`) |
| Routing protocols over it | No (unicast selected by ACL) | Yes | Yes |
| Payload | IP unicast matched by the ACL | Any protocol, multicast, non-IP | IPv4 |
| Overhead | ESP | GRE (24 bytes) plus ESP | ESP only |
| Peer liveness | IKE DPD | IKE DPD (no GRE keepalive with protection) | IKE DPD |

Verification commands: `show crypto ikev2 sa` (IKEv2 SA state), `show crypto isakmp sa` (IKEv1), `show crypto ipsec sa` (per-SA counters), `show crypto session detail` (session status per peer), `show interfaces Tunnel0`.

IKEv1 SA states seen in the `state` column of `show crypto isakmp sa`: **QM_IDLE** is the healthy state; **MM_NO_STATE** means main mode failed (often non-matching phase 1 policies); **MM_KEY_EXCH** points to a wrong pre-shared key or a different peer address.

Selected lines of `show crypto ipsec sa` on R1 while users report that the tunnel carries nothing back:

```text
R1# show crypto ipsec sa
    #pkts encaps: 1520, #pkts encrypt: 1520, #pkts digest 1520
    #pkts decaps: 0, #pkts decrypt: 0, #pkts verify 0
```

R1 encrypts and sends, but receives nothing it can decrypt: the problem is on the return path (R2 not protecting its tunnel, R2 routing the return traffic elsewhere, or ESP dropped on the way to R1). If both counters stay at 0, traffic never enters the tunnel: check the routing toward Tunnel0.

> **Exam tip.** Read the IPsec counters as directions: encaps and encrypt are R1's outbound traffic, decaps and decrypt are what R1 received from the peer.

<!-- section: key-points -->
## Key points

- GRE: IP protocol 47, 24 bytes of overhead, carries multicast and any protocol, no security; tunnel up/up needs only a valid source and a routable destination unless keepalives are configured (`keepalive 10 3`).
- Recursive routing: never learn the tunnel destination through the tunnel; advertise only the tunnel subnet and LANs inside it.
- GRE over IPsec: GRE first, then ESP; `tunnel protection ipsec profile` (with a transform set in transport mode) replaces the legacy crypto map plus GRE crypto ACL; Cisco recommends `ip mtu 1400` and adjusting the TCP MSS.
- GRE keepalives do not work with tunnel protection: use IKE DPD.
- sVTI (`tunnel mode ipsec ipv4`): no GRE header, IPv4 payload, routing protocols supported.
- Verify with `show interfaces Tunnel0`, `show crypto ikev2 sa` or `show crypto isakmp sa` (QM_IDLE healthy), `show crypto ipsec sa` (encaps versus decaps), `show crypto session detail`.
