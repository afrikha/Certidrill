Azure VPN Gateway ends IPsec tunnels from an IOS XE router without any router of yours in the cloud. Chapter 31 teaches the IOS XE side: IKEv2, the IPsec profile, the VTI, MTU and MSS. This chapter covers objective 3.1.2 and gives only what Azure changes: the objects to create, the algorithms, the two gateway instances, the BGP addresses and the traffic selectors.

Topology for the chapter: R1 is the on-premises router, with GigabitEthernet1 at 203.0.113.10 on the internet, LAN 10.10.0.0/16 and AS 65010. The Azure virtual network (VNet) is 10.20.0.0/16. Its gateway has two instances, 198.51.100.4 and 198.51.100.5, and AS 65515.

<!-- section: azure-objects | objectives: 3.1.2 -->
## The Azure side: four objects

| Azure object | What it holds | What it must match on R1 |
| --- | --- | --- |
| `GatewaySubnet` | The subnet of the gateway instances. The name is mandatory; use /27 or larger | The BGP peer addresses, taken from this subnet by default |
| Virtual network gateway | SKU, one or two public IP addresses, ASN, active-active mode | Tunnel destinations and `remote-as` |
| Local network gateway | Your router as Azure sees it: public IP address, address space, ASN, BGP peer address | Public address of R1, `router bgp` number, source address of the BGP session |
| Connection | The link between the two gateways: pre-shared key, IKE version, BGP on or off, IPsec/IKE policy | Keyring, IKEv2 proposal, transform set |

Rules to know:

- Azure documents **IPsec with IKE** for this gateway, not a GRE endpoint. The tunnel on R1 uses `tunnel mode ipsec ipv4`.
- The gateway must be **route-based** to use IKEv2 with custom policies, BGP or active-active mode. Policy-based gateways run IKEv1 on the Basic SKU. You [can't convert](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq) such a gateway to route-based: delete its connections and the gateway, then create a new one, which gets another public address.
- Authentication uses a **pre-shared key** only.
- IKEv2 is the default. You can't change the IKE version of an existing connection.
- The **Basic** SKU supports no BGP, no custom IPsec/IKE policy and no active-active mode.
- All tunnels share the throughput of the SKU. More tunnels to the same gateway don't add bandwidth.
- If R1 is behind NAT, Azure supports NAT traversal (UDP 4500), but **R1 must start the tunnel**.

> **Exam trap.** The local network gateway doesn't describe an Azure device. It is the object that represents your on-premises router.

<!-- section: ipsec-policy | objectives: 3.1.2 -->
## Default algorithms and custom policy

Without a custom policy, a route-based gateway proposes and accepts a default set of algorithms. For IKE phase 1, this [default set](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-devices) uses only **Diffie-Hellman group 2**, which is weak. Don't weaken R1 to match it: create a [custom IPsec/IKE policy](https://learn.microsoft.com/en-us/azure/vpn-gateway/ipsec-ike-policy-howto) on the Azure connection.

A custom policy has strict rules:

- It applies to one connection, and it holds **one** combination of algorithms.
- You must fill in every field. A partial policy is refused.
- It **replaces** the default set, whether Azure starts the tunnel or answers.
- Adding or changing it restarts the negotiation, so expect a short interruption.

This table maps the policy used in this chapter to IOS XE:

| Azure policy field | Value | IOS XE on R1 |
| --- | --- | --- |
| IKEv2 encryption | GCMAES256 | `encryption aes-gcm-256` |
| IKEv2 integrity | SHA384 (used as the PRF with GCM) | `prf sha384` |
| DH group | ECP384 | `group 20` |
| IPsec encryption | GCMAES256 | `esp-gcm 256` |
| IPsec integrity | GCMAES256 (must be the same as the encryption) | Included in `esp-gcm 256` |
| PFS group | ECP384 | `set pfs group20` |
| IPsec SA lifetime | 27,000 seconds (default), 102,400,000 KB (default) | `set security-association lifetime seconds 27000` |

ECP256 is group 19, and DHGroup14 is group 14. The IKE SA lifetime is fixed at 28,800 seconds on the Azure side. Lifetimes are local values: they don't have to match for the tunnel to come up. Algorithms, DH group and PFS group do.

> **Exam trap.** A PFS mismatch doesn't always show at once: with IKEv2, the tunnel can come up and drop at the first rekey (chapter 31). If the Azure policy says `None` for PFS, remove `set pfs` from the IPsec profile.

<!-- section: active-active | objectives: 3.1.2 -->
## Active-standby, active-active and two routers

Every VPN gateway has [two instances](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable). The mode decides how many of them carry tunnels.

| Design | Tunnels | Azure objects | What it protects |
| --- | --- | --- | --- |
| Active-standby (default), one router | 1 | One local network gateway, one connection | An instance failure, with an interruption: 10 to 15 seconds for planned maintenance, 1 to 3 minutes at worst otherwise |
| Active-active, one router | 2, one to each instance | One local network gateway, **one** connection | An instance failure, without waiting for a failover |
| Active-standby, two routers | 2 | Two local network gateways, two connections | A router failure on your side |
| Active-active, two routers | 4 (full mesh) | Two local network gateways, two connections | Both sides |

With two on-premises routers, **BGP is required**. Each local network gateway needs its own public address and its own BGP peer address, and both routers advertise the same prefixes. With one router, BGP is optional, but it removes the routes of a failed tunnel.

In active-active mode, Azure sends traffic over both tunnels at the same time. It tries to keep one flow on one tunnel, but R1 may answer through the other. Return traffic can be **asymmetric**, so stateful inspection must see both tunnels.

> **Exam trap.** In active-active mode, both tunnels belong to a single connection, but R1 still needs **two** tunnel interfaces, one to each public address. With only one, traffic stops when Azure maintains that instance.

<!-- section: complete-configuration | objectives: 3.1.2 -->
## Complete configuration: active-active with BGP

On the Azure side, the local network gateway has IP address 203.0.113.10, ASN 65010 and BGP peer address 10.255.10.1, which is Loopback0 on R1. The connection has BGP enabled and the custom policy of this chapter. The gateway's BGP addresses are 10.20.255.4 (first instance) and 10.20.255.5 (second instance).

```text
R1(config)# crypto ikev2 proposal AZURE-PROP
R1(config-ikev2-proposal)# encryption aes-gcm-256
R1(config-ikev2-proposal)# prf sha384
R1(config-ikev2-proposal)# group 20
R1(config-ikev2-proposal)# crypto ikev2 policy AZURE-POL
R1(config-ikev2-policy)# match address local 203.0.113.10
R1(config-ikev2-policy)# proposal AZURE-PROP
R1(config-ikev2-policy)# crypto ikev2 keyring AZURE-KEYS
R1(config-ikev2-keyring)# peer AZ-INSTANCE-0
R1(config-ikev2-keyring-peer)# address 198.51.100.4
R1(config-ikev2-keyring-peer)# pre-shared-key KEY-OF-THE-CONNECTION
R1(config-ikev2-keyring-peer)# peer AZ-INSTANCE-1
R1(config-ikev2-keyring-peer)# address 198.51.100.5
R1(config-ikev2-keyring-peer)# pre-shared-key KEY-OF-THE-CONNECTION
R1(config-ikev2-keyring-peer)# crypto ikev2 profile AZURE-IKE
R1(config-ikev2-profile)# match identity remote address 198.51.100.4 255.255.255.255
R1(config-ikev2-profile)# match identity remote address 198.51.100.5 255.255.255.255
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# keyring local AZURE-KEYS
R1(config-ikev2-profile)# dpd 10 3 periodic
```

Both peers have the same key because there is one connection. The IPsec part and the tunnels follow:

```text
R1(config)# crypto ipsec transform-set AZURE-TS esp-gcm 256
R1(cfg-crypto-trans)# mode tunnel
R1(cfg-crypto-trans)# crypto ipsec profile AZURE-IPSEC
R1(ipsec-profile)# set transform-set AZURE-TS
R1(ipsec-profile)# set pfs group20
R1(ipsec-profile)# set security-association lifetime seconds 27000
R1(ipsec-profile)# set ikev2-profile AZURE-IKE
R1(ipsec-profile)# interface Loopback0
R1(config-if)# ip address 10.255.10.1 255.255.255.255
R1(config-if)# interface Tunnel1
R1(config-if)# shutdown
R1(config-if)# ip unnumbered Loopback0
R1(config-if)# ip mtu 1400
R1(config-if)# ip tcp adjust-mss 1350
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.4
R1(config-if)# tunnel protection ipsec profile AZURE-IPSEC
R1(config-if)# no shutdown
R1(config-if)# interface Tunnel2
R1(config-if)# shutdown
R1(config-if)# ip unnumbered Loopback0
R1(config-if)# ip mtu 1400
R1(config-if)# ip tcp adjust-mss 1350
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.5
R1(config-if)# tunnel protection ipsec profile AZURE-IPSEC
R1(config-if)# no shutdown
```

The null route puts the LAN summary in the routing table so that BGP can advertise it:

```text
R1(config)# ip route 10.20.255.4 255.255.255.255 Tunnel1
R1(config)# ip route 10.20.255.5 255.255.255.255 Tunnel2
R1(config)# ip route 10.10.0.0 255.255.0.0 Null0
R1(config)# router bgp 65010
R1(config-router)# neighbor 10.20.255.4 remote-as 65515
R1(config-router)# neighbor 10.20.255.4 update-source Loopback0
R1(config-router)# neighbor 10.20.255.4 ebgp-multihop 255
R1(config-router)# neighbor 10.20.255.5 remote-as 65515
R1(config-router)# neighbor 10.20.255.5 update-source Loopback0
R1(config-router)# neighbor 10.20.255.5 ebgp-multihop 255
R1(config-router)# address-family ipv4
R1(config-router-af)# network 10.10.0.0 mask 255.255.0.0
R1(config-router-af)# neighbor 10.20.255.4 activate
R1(config-router-af)# neighbor 10.20.255.5 activate
R1(config-router-af)# maximum-paths 2
```

The **host routes** send each BGP session into its own tunnel. `update-source Loopback0` gives the session the address that Azure expects. `ebgp-multihop` is needed because the peers aren't on a connected subnet.

<!-- section: bgp-addresses-apipa | objectives: 3.1.2 -->
## BGP peer addresses, APIPA and ASNs

Azure has two kinds of [BGP address](https://learn.microsoft.com/en-us/azure/vpn-gateway/configure-bgp).

| | GatewaySubnet address (default) | Custom APIPA address |
| --- | --- | --- |
| Range | Assigned from `GatewaySubnet` | 169.254.21.0 to 169.254.22.255 |
| When Azure uses it | The local network gateway has a regular private BGP peer address | The local network gateway has an APIPA (169.254.x.x) BGP peer address |
| Who starts BGP | Either side | **R1 must start it** |
| Typical configuration on R1 | Loopback, host route, multihop | A /30 on the tunnel interface |

With an active-standby gateway whose custom APIPA address is 169.254.21.1, the peer is directly connected. R1 needs neither the host route nor multihop:

```text
R1(config)# interface Tunnel1
R1(config-if)# ip address 169.254.21.2 255.255.255.252
R1(config-if)# router bgp 65010
R1(config-router)# neighbor 169.254.21.1 remote-as 65515
```

Don't configure `transport connection-mode passive` on this neighbor: Microsoft requires the on-premises device to open the session. Custom APIPA addresses must be unique across your devices and all connected Azure gateways. If the gateway has several of them, select the right one on each connection: otherwise, all connections use the first in the list.

Other rules:

- The BGP peer address of R1 can't be its public address, and it can't be inside the VNet address space.
- Azure adds the host route to R1's BGP address by itself. Don't enter this /32 in the address space of the local network gateway. With BGP only, this field can stay empty: any prefix entered there becomes a static route.
- With gateway transit, you can't advertise a prefix of the VNet or of a peered VNet, or a part of it: Azure filters it. A larger block is accepted.
- The two ASNs must differ. Azure uses 65515 by default (changeable). You can't use 65515, 65517 to 65520, 8074, 8075 or 12076 on R1, or IANA-reserved ASNs such as 64496 to 64511.
- Azure's timers are fixed at keepalive 60 seconds and hold time 180 seconds, the same as the IOS XE defaults. **BFD isn't supported** on site-to-site VPN connections.

> **Exam trap.** IPsec is up, but BGP with an APIPA peer stays down. Check that R1 starts the session and that the Azure address is in 169.254.21.0 to 169.254.22.255.

<!-- section: traffic-selectors | objectives: 3.1.2 -->
## Traffic selectors: VTI or crypto map

A VTI negotiates one pair of selectors: **any to any**. A route-based Azure gateway does the same by default. Routing decides which traffic enters the tunnel.

The connection has an option, `UsePolicyBasedTrafficSelectors`, disabled by default. It exists for policy-based devices, whose access lists define each pair of prefixes. When it's enabled, Azure proposes the combinations of your prefixes and the VNet prefixes when it initiates. When R1 initiates, Azure accepts the selectors that R1 proposes.

| On-premises device | Azure option | Result |
| --- | --- | --- |
| Router with a VTI | Disabled | Correct |
| Router with a VTI | Enabled | Not suitable: Azure proposes prefix pairs when it initiates, and the VTI expects any to any |
| Policy-based device | Enabled, with a custom IPsec/IKE policy and IKEv2 | Correct, but these sites can't transit to other sites through the gateway |

<!-- section: mtu-checks | objectives: 3.1.2 -->
## MTU, MSS and first checks

Microsoft [recommends](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-tcpip-performance-tuning) a tunnel MTU of **1,400** bytes and an MSS of **1,350** bytes. The gateway also clamps the MSS itself, in both directions, at 1,360 bytes for IPv4 over the internet. IP fragmentation [isn't supported](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq) for ESP packets or inside the tunnel, so the MTU of the tunnel interface matters for UDP too.

| Check on R1 | Expected | If not |
| --- | --- | --- |
| `show crypto ikev2 sa` | READY for both instances | Address, key, proposal or DH group |
| `show crypto ipsec sa` | Counters rise in both directions, selectors any to any | PFS, transform set or policy-based selectors |
| `show ip route 10.20.255.4` | Static /32 through Tunnel1 | Missing or crossed host route |
| `show ip bgp summary` | Two neighbors with a prefix count | ASN, source address, multihop, APIPA start |

Chapter 52 covers the diagnosis, chapter 36 the BGP policies.

> **Exam tip.** Check each layer in order: IKEv2, IPsec, route to the peer, BGP.

<!-- section: key-points -->
## Key points

- Azure objects: `GatewaySubnet`, virtual network gateway, local network gateway (your router) and connection. IPsec with a pre-shared key; no GRE endpoint is documented.
- The default set uses DH group 2. A custom IPsec/IKE policy holds one full combination and replaces the default set; algorithms and PFS must match, lifetimes don't have to.
- Active-active: two public addresses, two tunnel interfaces on R1, one connection. Two on-premises routers: BGP and one local network gateway each.
- BGP to GatewaySubnet addresses needs a host route through each tunnel and multihop. The default Azure ASN is 65515; timers are 60 and 180 seconds, without BFD.
- Custom APIPA range: 169.254.21.0 to 169.254.22.255, and the on-premises router starts the session.
- With a VTI, leave policy-based traffic selectors disabled.
- Tunnel MTU 1,400, MSS 1,350. Behind NAT, R1 starts the tunnel.
