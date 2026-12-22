A **secure internet gateway** (SIG) inspects the internet traffic of a site in the cloud, before it reaches the internet. The router doesn't inspect anything: it steers the traffic into a tunnel. This chapter covers objective 3.1.4 with **Cisco Secure Access**, the current Cisco service, which replaces Cisco Umbrella SIG. It builds on chapter 31 (IKEv2, IPsec profile, VTI). Chapter 15 compares cloud security services, and chapter 42 builds the same connection from Catalyst SD-WAN.

Topology for the chapter: R1 is an IOS XE router with GigabitEthernet1 at 203.0.113.10 on the internet and GigabitEthernet2 on the LAN 10.10.1.0/24. Its ASN is 65010. Secure Access offers two data centers in the chosen region: 198.51.100.50 (primary) and 198.51.100.60 (secondary).

<!-- section: gre-or-ipsec | objectives: 3.1.4 -->
## GRE or IPsec

A SIG accepts the tunnel types that its provider documents, not the ones that your router can build. Check this point first.

| | IPsec (IKEv2) | GRE |
| --- | --- | --- |
| Encryption and authentication | Yes | **None** |
| Transport | UDP 500 and UDP 4500, or ESP | IP protocol 47 |
| Site behind NAT, or dynamic public address | Works when the service identifies the site by its IKE identity | The provider may require a known public source address |
| Overhead | Depends on the cipher | 24 bytes over IPv4 |
| Cisco Secure Access network tunnel groups | **The documented type** (IKEv2 only) | Not documented |
| Other SIG providers | If the provider supports it | If the provider supports it |

Choose GRE only when the provider supports it, the public address is fixed and nobody requires encryption between the site and the SIG. Web traffic inside the tunnel is often already encrypted by TLS, but the rest isn't.

> **Exam trap.** "The router supports GRE, so use GRE to Secure Access" is a wrong conclusion. Secure Access expects **IPsec with IKEv2**, and IKEv1 isn't accepted either.

<!-- section: network-tunnel-group | objectives: 3.1.4 -->
## The Secure Access side: a network tunnel group

A [network tunnel group](https://securitydocs.cisco.com/docs/csa/olh/120415.dita) represents the site. You create it in the dashboard (Connect, Network Connections, Network Tunnel Groups).

| Setting | What it decides |
| --- | --- |
| Region | Two data centers: a **primary hub** and a **secondary hub**. A backup region is optional |
| Device type | Which type of tunnel ID you can use (email address or IP address) |
| Tunnel ID | The IKE identity of the router. There is one for each hub |
| Passphrase | The pre-shared key: 16 to 64 characters, with upper case, lower case and a number, without special characters |
| Routing | NAT, static routing or dynamic routing with BGP |

At the end, the dashboard shows the tunnel IDs, the data center addresses and the passphrase. The passphrase is shown **once**: download the file.

Copy each tunnel ID exactly as the dashboard shows it. On IOS XE, it becomes `identity local email`. With this text identity, Secure Access doesn't need to know the router's public address. R1 can therefore be **behind NAT or have a dynamic address**.

| Routing option | When | Limits |
| --- | --- | --- |
| NAT | The site's addresses overlap with those of another site | Turns off static and dynamic routing for the group |
| Static | Small site, stable prefixes | Prefixes unique in the organization; no default route |
| Dynamic (BGP) | Several tunnels, changing prefixes, automatic failover | Private customer ASN, up to 10,000 routes for each peer |

> **Exam trap.** Never advertise or declare a **default route** from the site to Secure Access. The internet default points toward Secure Access, not the other way round. Declare all the prefixes that the site uses internally, and nothing else.

Public ranges used inside the site count too. By default, Secure Access sends back through the tunnel only the traffic for **RFC 1918** addresses. Another source range must be declared as a [client-reachable prefix](https://securitydocs.cisco.com/docs/csa/olh/120419.dita), in the static list or with BGP. Otherwise, its replies don't return through the tunnel.

<!-- section: parameters | objectives: 3.1.4 -->
## Parameters that Secure Access imposes

The values come from the [supported IPsec parameters](https://securitydocs.cisco.com/docs/csa/olh/120435.dita) and the [tunnel guide](https://securitydocs.cisco.com/docs/csa/olh/120419.dita).

| Parameter | Value | IOS XE |
| --- | --- | --- |
| IKE | IKEv2, pre-shared key | `authentication local pre-share`, `authentication remote pre-share` |
| Encryption | AES-256-GCM recommended | `encryption aes-gcm-256`, `esp-gcm 256` |
| PRF | SHA-256 | `prf sha256` |
| DH group | 20, 19, 15 or 14 | `group 19 20` |
| PFS | Allowed, but **not preferred**: with PFS, the tunnel can fail to rekey | No `set pfs` |
| Child SA | One only | VTI, any to any |
| Inner MTU | At most **1390** bytes | `ip mtu 1390` |
| TCP MSS | Clamped to **1350** by Secure Access | `ip tcp adjust-mss 1350`, or no clamping |
| Throughput | 1 Gbps for each tunnel | ECMP or policy-based routing over several tunnels |

Reduce the MTU on the **tunnel** interface, never on the physical interfaces. Secure Access relies on path MTU discovery for protocols other than TCP, so let the ICMP messages "Fragmentation Needed" through.

> **Exam trap.** The PFS advice is the opposite of the one for Google Cloud, where PFS is required (chapter 34). Don't copy an IPsec profile from one provider to another.

<!-- section: complete-configuration | objectives: 3.1.4 -->
## Complete configuration: two tunnels with BGP

Cisco requires both tunnels, one to each hub. With only a primary tunnel, the service stops during maintenance. The two hubs have different tunnel IDs, so R1 needs two IKEv2 profiles. This group uses dynamic routing, with customer ASN 65010.

```text
R1(config)# crypto ikev2 proposal SSE-PROP
R1(config-ikev2-proposal)# encryption aes-gcm-256
R1(config-ikev2-proposal)# prf sha256
R1(config-ikev2-proposal)# group 19 20
R1(config-ikev2-proposal)# crypto ikev2 policy SSE-POL
R1(config-ikev2-policy)# match address local 203.0.113.10
R1(config-ikev2-policy)# proposal SSE-PROP
R1(config-ikev2-policy)# crypto ikev2 keyring SSE-KEYS
R1(config-ikev2-keyring)# peer SSE-PRIMARY
R1(config-ikev2-keyring-peer)# address 198.51.100.50
R1(config-ikev2-keyring-peer)# pre-shared-key PassphraseOfTheGroup1
R1(config-ikev2-keyring-peer)# peer SSE-SECONDARY
R1(config-ikev2-keyring-peer)# address 198.51.100.60
R1(config-ikev2-keyring-peer)# pre-shared-key PassphraseOfTheGroup1
R1(config-ikev2-keyring-peer)# crypto ikev2 profile SSE-IKE-1
R1(config-ikev2-profile)# match identity remote address 198.51.100.50 255.255.255.255
R1(config-ikev2-profile)# identity local email PRIMARY-TUNNEL-ID
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# keyring local SSE-KEYS
R1(config-ikev2-profile)# dpd 10 3 periodic
R1(config-ikev2-profile)# crypto ikev2 profile SSE-IKE-2
R1(config-ikev2-profile)# match identity remote address 198.51.100.60 255.255.255.255
R1(config-ikev2-profile)# identity local email SECONDARY-TUNNEL-ID
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# keyring local SSE-KEYS
R1(config-ikev2-profile)# dpd 10 3 periodic
```

```text
R1(config)# crypto ipsec transform-set SSE-TS esp-gcm 256
R1(cfg-crypto-trans)# mode tunnel
R1(cfg-crypto-trans)# crypto ipsec profile SSE-IPSEC-1
R1(ipsec-profile)# set transform-set SSE-TS
R1(ipsec-profile)# set ikev2-profile SSE-IKE-1
R1(ipsec-profile)# crypto ipsec profile SSE-IPSEC-2
R1(ipsec-profile)# set transform-set SSE-TS
R1(ipsec-profile)# set ikev2-profile SSE-IKE-2
R1(ipsec-profile)# interface Tunnel1
R1(config-if)# shutdown
R1(config-if)# ip address 169.254.0.6 255.255.255.252
R1(config-if)# ip mtu 1390
R1(config-if)# ip tcp adjust-mss 1350
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.50
R1(config-if)# tunnel protection ipsec profile SSE-IPSEC-1
R1(config-if)# no shutdown
R1(config-if)# interface Tunnel2
R1(config-if)# shutdown
R1(config-if)# ip address 169.254.0.10 255.255.255.252
R1(config-if)# ip mtu 1390
R1(config-if)# ip tcp adjust-mss 1350
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.60
R1(config-if)# tunnel protection ipsec profile SSE-IPSEC-2
R1(config-if)# no shutdown
```

```text
R1(config)# router bgp 65010
R1(config-router)# bgp router-id 10.10.1.1
R1(config-router)# neighbor 169.254.0.5 remote-as 32644
R1(config-router)# neighbor 169.254.0.9 remote-as 32644
R1(config-router)# address-family ipv4
R1(config-router-af)# network 10.10.1.0 mask 255.255.255.0
R1(config-router-af)# neighbor 169.254.0.5 activate
R1(config-router-af)# neighbor 169.254.0.9 activate
```

Points to verify in this [BGP configuration](https://securitydocs.cisco.com/docs/csa/olh/122504.dita):

- **ASN.** Secure Access uses **32644** for new organizations and **64512** for those created before November 2025. The dashboard shows it in the field "Peer (Secure Access) BGP AS". If it's 64512, R1 can't use 64512.
- **Router ID.** It must be unique. Use an internal address, not one from 169.254.0.0/24, and never 169.254.0.1.
- **Preference.** Secure Access lengthens the AS path more on the secondary hub (2) than on the primary (1). R1 therefore prefers the primary hub without any policy.

<!-- section: steering | objectives: 3.1.4 -->
## Steering the traffic into the tunnel

A tunnel that is up carries nothing until the routing sends traffic to it. Separate two kinds of traffic.

**Private destinations.** Private resources, remote users and other branches are learned through BGP. Secure Access also uses **100.64.0.0/10** for its own services: route this range and the VPN address pools into the tunnel, and don't block them.

**Internet destinations.** The [Cisco guide](https://securitydocs.cisco.com/docs/csa/olh/121341.dita) for IOS XE uses policy-based routing. The default route keeps pointing to the internet provider, so the tunnel destinations remain reachable outside the tunnel:

```text
R1(config)# ip access-list extended LAN-TO-SSE
R1(config-ext-nacl)# deny ip 10.10.1.0 0.0.0.255 10.0.0.0 0.255.255.255
R1(config-ext-nacl)# permit ip 10.10.1.0 0.0.0.255 any
R1(config-ext-nacl)# route-map TO-SSE permit 10
R1(config-route-map)# match ip address LAN-TO-SSE
R1(config-route-map)# set interface Tunnel1 Tunnel2
R1(config-route-map)# interface GigabitEthernet2
R1(config-if)# ip policy route-map TO-SSE
```

The `deny` line leaves internal destinations to the routing table. If Tunnel1 is down, the route map [tries Tunnel2](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_pi/command/iri-cr-book/iri-cr-s1.html). If both are down, the packets follow the routing table and leave **directly to the internet, without inspection**.

When inspection is mandatory, remove the default route through the provider. Keep one host route to each data center through the provider, and point the default routes to Tunnel1 and Tunnel2. The tunnels can always come up again, and when both are down, no route to the internet remains. Don't rely on an outbound access list on GigabitEthernet1 that refuses the LAN sources: if R1 translates addresses there, [NAT comes before this list](https://www.cisco.com/c/en/us/support/docs/ip/network-address-translation-nat/6209-5.html), which sees only the translated address.

`ip policy` applies to the packets that the interface receives. The packets that R1 generates follow the routing table, so a ping from R1 doesn't test the policy.

Two mistakes break a working tunnel:

- **NAT on the tunnel.** The traffic sent to Secure Access must keep its private source address. Don't put `ip nat outside` on the tunnel interfaces.
- **Recursive routing.** If R1 learns a default route through the tunnel and has no better route to 198.51.100.50, the best path to the tunnel destination becomes the tunnel itself, and the tunnel flaps. Keep a static route to each data center through the provider, or select "Block default route advertisement" in the group.

> **Exam trap.** The tunnel shows UP-ACTIVE, but users still browse without inspection. The tunnel isn't at fault: the `ip policy route-map` is missing on the **LAN** interface, or it's applied to the wrong one.

<!-- section: scale-failover | objectives: 3.1.4 -->
## More bandwidth and failover

One tunnel carries 1 Gbps. To go further, add tunnels to the **same hub** in the same group and use ECMP with `maximum-paths`. A group without NAT accepts up to **10 tunnels for each hub**, 20 in total. Plan as many secondary tunnels as primary ones.

IOS XE [doesn't accept two VTIs](https://www.cisco.com/c/en/us/support/docs/security/secure-access/222485-configure-network-tunnel-between-cisco-s.html) with the same source **and** the same destination. Each additional tunnel to a hub needs:

- its own source, such as a loopback. If the loopback is private, NAT overload translates the IKE and IPsec packets on GigabitEthernet1, with a different UDP port for each tunnel;
- its own IKE identity: Cisco adds a suffix before the @ sign, such as `+tunnel1` and `+tunnel2`;
- its own BGP session.

Failover to the secondary hub depends on two timers: dead peer detection on the Secure Access side (up to 156 seconds) and the BGP hold time (90 seconds by default, negotiable). The shorter one applies.

<!-- section: gre-third-party | objectives: 3.1.4 -->
## GRE to another provider's SIG

When a provider documents GRE, the tunnel needs no key and no profile. The provider must know your public address, 203.0.113.10:

```text
R1(config)# interface Tunnel10
R1(config-if)# ip unnumbered GigabitEthernet2
R1(config-if)# ip mtu 1476
R1(config-if)# ip tcp adjust-mss 1436
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode gre ip
R1(config-if)# tunnel destination 192.0.2.50
R1(config-if)# keepalive 10 3
```

1476 is 1500 minus the 24 bytes of GRE and outer IPv4. The value that the provider publishes takes precedence. Without `keepalive`, the interface stays up even when the far end is dead, because the router only checks that it has a route to the destination. Use keepalives only if the provider answers them. Otherwise, send an IP SLA echo to an address inside the tunnel, and link the static route that uses the tunnel to a tracked object (chapter 37).

<!-- section: checks | objectives: 3.1.4 -->
## First checks

| Check | Expected | If not |
| --- | --- | --- |
| `show crypto ikev2 sa` | READY for both hubs | Tunnel ID, passphrase, UDP 500 and 4500 |
| `show crypto session detail` | UP-ACTIVE, port 4500, flow any to any | Transform set, second child SA |
| `show ip bgp summary` | Two neighbors with a prefix count | ASN 32644 or 64512, router ID |
| `show route-map TO-SSE` | The policy routing counter rises | ACL, interface of the policy |
| Dashboard | Group **Connected** | **Warning**: one hub is down. **Disconnected**: both are |

Chapter 53 covers the diagnosis.

<!-- section: key-points -->
## Key points

- Secure Access network tunnel groups use IPsec with IKEv2. GRE is for providers that document it, and it encrypts nothing.
- Build one tunnel to the primary hub and one to the secondary, each with its own tunnel ID as `identity local email`. NAT and dynamic addresses are supported.
- AES-256-GCM, PRF SHA-256, group 19 or 20, no PFS, one child SA. Tunnel MTU 1390, MSS 1350.
- Secure Access ASN: 32644, or 64512 for organizations created before November 2025. Never advertise a default route to it.
- Internet traffic is steered by policy-based routing on the LAN interface. Don't apply NAT to the tunnel, and keep the route to the data centers outside it.
- Declare every internal range, public ones included: by default, only the traffic for RFC 1918 addresses returns through the tunnel.
- 1 Gbps for each tunnel; up to 10 tunnels for each hub without NAT. Two tunnels to the same hub need different sources and identities.
