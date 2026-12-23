In Google Cloud, two products share the work: **Cloud VPN** ends the IPsec tunnel, and **Cloud Router** speaks BGP. The Cloud VPN gateway to use with a branch router is [HA VPN](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview). This chapter covers objective 3.1.3. It builds on chapter 31 (IKEv2, IPsec profile, VTI, MTU and MSS) and gives only what the Google side changes.

Topology for the chapter: R1 is the on-premises router, with GigabitEthernet1 at 203.0.113.10, LAN 10.10.0.0/16 and AS 65010. The HA VPN gateway has interface 0 at 198.51.100.20 and interface 1 at 198.51.100.21. Cloud Router is in AS 64520, and the VPC network has the subnet 10.30.0.0/20. The public addresses here are documentation addresses: Cloud VPN refuses them, so a real tunnel needs your real static address.

<!-- section: ha-vpn-objects | objectives: 3.1.3 -->
## HA VPN and the objects around it

| | HA VPN | Classic VPN |
| --- | --- | --- |
| Gateway interfaces | Two, each with its own external address | One |
| Routing to a router on your site | **BGP only**, through Cloud Router | Static routes |
| SLA | 99.99 % with a tunnel on each interface | 99.9 % |

| Google Cloud object | What it holds | What it must match on R1 |
| --- | --- | --- |
| HA VPN gateway | Two interfaces with automatic external addresses | The two tunnel destinations |
| External (peer) VPN gateway | Your router: one, two or four interfaces with their public addresses | Tunnel source address |
| Cloud Router | The Google ASN | `remote-as` |
| VPN tunnel (one for each interface) | IKE version, pre-shared key, ciphers | Keyring, proposal, transform set |
| BGP session (one for each tunnel) | Link-local addresses, peer ASN, route priority | Tunnel address, `router bgp`, `neighbor` |

Limits that a question can test:

- Cloud VPN supports **IPsec only**, in ESP tunnel mode, with a pre-shared key. It isn't a GRE endpoint. GRE packets can cross the tunnel only as ordinary traffic between your network and a virtual machine.
- Your router needs a **static** external address and must support BGP.
- One tunnel handles up to 250,000 packets per second, ingress and egress added together. That is about 1 to 3 Gbps, depending on the packet size. More bandwidth means more tunnels.
- Behind NAT, only **one-to-one** NAT works, with NAT traversal. Forward UDP 500 and UDP 4500. Port address translation shared by several routers isn't supported.

> **Exam trap.** "HA VPN with static routes" is never a correct answer. If the scenario forbids BGP, HA VPN to an on-premises router is excluded.

<!-- section: topologies-sla | objectives: 3.1.3 -->
## Which topology earns 99.99 %

The [SLA](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies) depends on the Google side: there must be at least one tunnel on **interface 0 and** one on **interface 1**. The number of routers on your side doesn't change it.

| On-premises side | Redundancy type of the peer gateway | Tunnels | SLA |
| --- | --- | --- | --- |
| One router, one public address | `SINGLE_IP_INTERNALLY_REDUNDANT` | Interfaces 0 and 1, both to the same address | 99.99 % |
| One router, two public addresses | `TWO_IPS_REDUNDANCY` | 0 to the first, 1 to the second | 99.99 % |
| Two routers, one address each | `TWO_IPS_REDUNDANCY` | 0 to the first router, 1 to the second | 99.99 % |
| [AWS](https://docs.cloud.google.com/network-connectivity/docs/vpn/tutorials/create-ha-vpn-connections-google-cloud-aws): two VPN connections, four addresses | `FOUR_IPS_REDUNDANCY` | Four: two from each interface | 99.99 % |
| Any | Any | One tunnel, on one interface | None |

A full mesh isn't required with two routers. The SLA covers Google's gateway: a single router, or a single internet access, remains a single point of failure on your side.

> **Exam trap.** Two tunnels that both end on interface 0 don't earn the SLA. Two tunnels, two **interfaces**.

<!-- section: ike-ipsec-parameters | objectives: 3.1.3 -->
## IKE and IPsec parameters

Google supports [strong and weak algorithms](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers). Choose one strong combination:

| Parameter | Google Cloud | R1 in this chapter |
| --- | --- | --- |
| IKE version | IKEv2 (required for IPv6 and for choosing ciphers) | IKEv2 |
| Encryption, phases 1 and 2 | AES-GCM with a 16-byte tag, 256, 192 or 128 bits | AES-GCM 256 |
| PRF | HMAC-SHA2-256, 384 or 512 | SHA384 |
| DH and PFS groups | 14, 15, 16, 18, 19, 20, 21 and others | 20 |
| PFS | **Required** | `set pfs group20` |
| Phase 1 lifetime | **36,000 seconds** | `lifetime 36000` |
| Phase 2 lifetime | **10,800 seconds** | `set security-association lifetime seconds 10800` |
| Traffic selectors for IPv4 | 0.0.0.0/0 on both sides | VTI default: any to any |

Three recommendations come from Google:

- **Propose only one algorithm for each role.** With several, the selection can change at a rekey. A different cipher has a different overhead, so the usable MTU changes in the middle of the day.
- Give both tunnels of the pair the same cipher and the same phase 2 lifetime.
- Use the same lifetimes at both ends: a difference causes drops when the keys are renewed. Set 36,000 and 10,800 seconds if you configure by hand (the IOS XE default for the IPsec SA is 3,600 seconds). A [configuration template](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/best-practices) downloaded from the console can contain shorter values: keep those.

The ciphers of a tunnel can't be edited after its creation: you delete the tunnel and create it again. Google's [interoperability guide](https://docs.cloud.google.com/network-connectivity/docs/vpn/how-to/interop-guides) asks for IOS XE **16.6.3 or later**, because earlier releases have problems with the phase 2 rekey.

<!-- section: complete-configuration | objectives: 3.1.3 -->
## Complete configuration: one router, two tunnels

On the Google side, the peer gateway has one interface, 203.0.113.10. Each tunnel uses IKEv2, its own key, AES-GCM 256, PRF SHA2-384 and group 20. The BGP sessions use one /30 for each tunnel.

| | Tunnel1 | Tunnel2 |
| --- | --- | --- |
| HA VPN interface | 0: 198.51.100.20 | 1: 198.51.100.21 |
| Cloud Router BGP address | 169.254.10.1/30 | 169.254.11.1/30 |
| R1 BGP address | 169.254.10.2/30 | 169.254.11.2/30 |

```text
R1(config)# crypto ikev2 proposal GCP-PROP
R1(config-ikev2-proposal)# encryption aes-gcm-256
R1(config-ikev2-proposal)# prf sha384
R1(config-ikev2-proposal)# group 20
R1(config-ikev2-proposal)# crypto ikev2 policy GCP-POL
R1(config-ikev2-policy)# match address local 203.0.113.10
R1(config-ikev2-policy)# proposal GCP-PROP
R1(config-ikev2-policy)# crypto ikev2 keyring GCP-KEYS
R1(config-ikev2-keyring)# peer HAVPN-IF0
R1(config-ikev2-keyring-peer)# address 198.51.100.20
R1(config-ikev2-keyring-peer)# pre-shared-key KEY-OF-TUNNEL-0
R1(config-ikev2-keyring-peer)# peer HAVPN-IF1
R1(config-ikev2-keyring-peer)# address 198.51.100.21
R1(config-ikev2-keyring-peer)# pre-shared-key KEY-OF-TUNNEL-1
R1(config-ikev2-keyring-peer)# crypto ikev2 profile GCP-IKE
R1(config-ikev2-profile)# match identity remote address 198.51.100.20 255.255.255.255
R1(config-ikev2-profile)# match identity remote address 198.51.100.21 255.255.255.255
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# keyring local GCP-KEYS
R1(config-ikev2-profile)# lifetime 36000
R1(config-ikev2-profile)# dpd 10 3 periodic
R1(config-ikev2-profile)# crypto ipsec transform-set GCP-TS esp-gcm 256
R1(cfg-crypto-trans)# mode tunnel
R1(cfg-crypto-trans)# crypto ipsec profile GCP-IPSEC
R1(ipsec-profile)# set transform-set GCP-TS
R1(ipsec-profile)# set pfs group20
R1(ipsec-profile)# set security-association lifetime seconds 10800
R1(ipsec-profile)# set ikev2-profile GCP-IKE
```

```text
R1(config)# interface Tunnel1
R1(config-if)# shutdown
R1(config-if)# ip address 169.254.10.2 255.255.255.252
R1(config-if)# ip mtu 1406
R1(config-if)# ip tcp adjust-mss 1366
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.20
R1(config-if)# tunnel protection ipsec profile GCP-IPSEC
R1(config-if)# no shutdown
R1(config-if)# interface Tunnel2
R1(config-if)# shutdown
R1(config-if)# ip address 169.254.11.2 255.255.255.252
R1(config-if)# ip mtu 1406
R1(config-if)# ip tcp adjust-mss 1366
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.21
R1(config-if)# tunnel protection ipsec profile GCP-IPSEC
R1(config-if)# no shutdown
R1(config-if)# ip route 10.10.0.0 255.255.0.0 Null0
R1(config)# router bgp 65010
R1(config-router)# neighbor 169.254.10.1 remote-as 64520
R1(config-router)# neighbor 169.254.10.1 timers 20 60
R1(config-router)# neighbor 169.254.11.1 remote-as 64520
R1(config-router)# neighbor 169.254.11.1 timers 20 60
R1(config-router)# address-family ipv4
R1(config-router-af)# network 10.10.0.0 mask 255.255.0.0
R1(config-router-af)# neighbor 169.254.10.1 activate
R1(config-router-af)# neighbor 169.254.11.1 activate
R1(config-router-af)# maximum-paths 2
```

Compared with Azure (chapter 33), each peer is on the connected subnet of its tunnel. The configuration needs no host route, no loopback and no multihop.

<!-- section: cloud-router-bgp | objectives: 3.1.3 -->
## What Cloud Router expects

| Parameter | Value |
| --- | --- |
| Google ASN | A private ASN: 64512 to 65534, or 4200000000 to 4294967294. The same for both tunnels |
| Peer ASN | Private or public, different from the Google ASN: iBGP isn't supported |
| BGP addresses | One **/30 from 169.254.0.0/16** for each tunnel, unique among all the Cloud Routers of the VPC network |
| Timers | Keepalive 20 seconds, hold time 60 seconds by default |
| Authentication | MD5 is optional (`neighbor ... password`) |
| BFD | **Not supported** on HA VPN tunnels |

Cloud Router advertises the subnets of the VPC network. Which ones depends on the **dynamic routing mode** of that network:

- **Regional**: only the subnets of the region of the Cloud Router. Routes learned from R1 also apply to this region only.
- **Global**: the subnets of all regions. Routes learned from R1 apply to all regions. For a subnet of another region, Cloud Router adds an [inter-regional cost](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/advertised-routes) to the priority that it sends as the MED.

A **custom advertisement** replaces this behavior. It can announce chosen ranges, including 0.0.0.0/0.

> **Exam trap.** Both tunnels are up and BGP is established, but R1 doesn't receive a subnet from another region. This isn't a tunnel fault: the VPC network is in regional dynamic routing mode.

> **Exam trap.** Cloud Router [supports BFD](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/bfd) only on Interconnect attachments (private circuits, chapter 12). For HA VPN, failure detection relies on dead peer detection and the BGP hold time.

<!-- section: active-active-passive | objectives: 3.1.3 -->
## Active-active or active-passive

Both tunnels stay up in both modes. Only the route priorities change.

| | Active-active | Active-passive |
| --- | --- | --- |
| R1 advertises | The same MED on both sessions | A lower MED on the preferred session |
| Cloud Router advertises | The same priority on both sessions | A lower priority value on the preferred session |
| Traffic | ECMP over both tunnels | One tunnel, the other in reserve |
| When a tunnel fails | The throughput is halved | The throughput stays the same |

Google's base priority is 100, sent to R1 as the MED. A **lower** value is preferred. With a single HA VPN gateway, Google recommends **active-passive**: the bandwidth that you observe in normal operation is the one that remains after a failure. With several gateways, it recommends active-active: with an active and a passive tunnel on each gateway, the passive tunnels are used only after **all** the active tunnels have failed. Chapter 36 shows the route maps.

Two [behaviors](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies) explain what you see in the console:

- If only the BGP session goes down, Cloud Router removes its routes, although the tunnel stays healthy. The status of the tunnel says nothing about its routes.
- In a full mesh, if one HA VPN interface receives the same prefix with different MED values, only the best route is imported and visible. The next one is imported when the best one disappears.

> **Exam trap.** In active-active mode, two tunnels each filled to 70 % don't survive the loss of one. Redundancy exists only if one tunnel can carry the whole load.

<!-- section: mtu-checks | objectives: 3.1.3 -->
## MTU and first checks

The Cloud VPN gateway has an MTU of **1460** bytes, not 1500. The [payload that fits inside](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/mtu-considerations) depends on the cipher:

| Cipher, IPv4 gateway addresses | Payload MTU | With NAT traversal |
| --- | --- | --- |
| AES-GCM | 1406 | 1398 |
| AES-CBC with SHA2-256 | 1390 | 1382 |
| AES-CBC with SHA2-512 | 1374 | 1366 |

The MSS is the payload MTU minus 40 bytes of IPv4 and TCP headers: 1366 for AES-GCM, or 1358 with NAT traversal. Your router must fragment packets **before** it encapsulates them (prefragmentation).

| Check on R1 | Expected | If not |
| --- | --- | --- |
| `show crypto ikev2 sa` | READY for both interfaces | Address, key, proposal, NAT |
| `show crypto ipsec sa` | Counters rise in both directions | PFS missing or different, transform set |
| `show ip bgp summary` | Two neighbors in AS 64520 with a prefix count | ASN, crossed /30 subnets |
| `show ip route bgp` | 10.30.0.0/20, with two next hops in active-active mode | MED, `maximum-paths`, routing mode |

Chapter 52 covers the diagnosis.

<!-- section: key-points -->
## Key points

- HA VPN has two interfaces, two addresses and BGP only, with Cloud Router as the BGP speaker. It ends IPsec, never GRE.
- 99.99 % needs a tunnel on interface 0 and one on interface 1. One router with one address is enough for the SLA.
- PFS is required. Lifetimes are 36,000 and 10,800 seconds. Propose one algorithm for each role, on IOS XE 16.6.3 or later.
- Each tunnel has its own /30 from 169.254.0.0/16. The ASNs must differ, and iBGP isn't supported.
- Default timers are 20 and 60 seconds. BFD isn't available on HA VPN.
- Regional or global dynamic routing mode decides which subnets R1 receives.
- Active-passive uses different MED values and is recommended with one gateway. The lower MED wins.
- Gateway MTU 1460; payload MTU 1406 with AES-GCM, so MSS 1366.
