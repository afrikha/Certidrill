AWS offers two managed ends for a tunnel from an IOS XE router. **Site-to-Site VPN** gives two IPsec tunnels per connection, across the internet or over Direct Connect. **Transit Gateway Connect** gives a GRE tunnel with BGP, inside a VPC or over Direct Connect. The router configuration follows chapter 31. What changes is the list of values that AWS sets, the two tunnels to manage together, and the choice between a virtual private gateway and a transit gateway. BGP policy is in chapter 36, and the diagnosis of a tunnel that doesn't come up is in chapter 51.

<!-- section: choose-endpoint | objectives: 3.1.1 -->
## Which AWS end for which need

| | Virtual private gateway | Transit gateway | Transit Gateway Connect |
| --- | --- | --- | --- |
| Encapsulation | IPsec, two tunnels | IPsec, two tunnels | GRE, one tunnel per Connect peer |
| Reaches | One VPC | All the attached VPCs and networks | All the attached VPCs and networks |
| Transport | Internet or Direct Connect | Internet, or Direct Connect with private addresses | An existing VPC or Direct Connect attachment |
| Routing | Static or BGP | Static or BGP | BGP only |
| Use of several tunnels at once | No ECMP | ECMP with BGP | ECMP between Connect peers |
| Bandwidth | Up to 1.25 Gbps per tunnel | 1.25 Gbps, or 5 Gbps with a Large Bandwidth Tunnel | Up to 5 Gbps per Connect peer, 4 peers per attachment |

Site-to-Site VPN can also end on AWS Cloud WAN, which accepts Large Bandwidth Tunnels as well.

> **Exam trap.** GRE to AWS exists, but not across the internet to a public AWS endpoint. A Connect attachment needs a transport attachment: a VPC, where your virtual router runs, or Direct Connect. "GRE from the branch router through the internet to the transit gateway" is wrong.

The second GRE trap is the opposite one: running GRE *inside* a Site-to-Site VPN tunnel. The [requirements for the router](https://docs.aws.amazon.com/vpn/latest/s2svpn/CGRequirements.html) ask for a logical interface without additional encapsulation such as GRE or IP in IP. On IOS XE, that means `tunnel mode ipsec ipv4`.

<!-- section: s2s-parameters | objectives: 3.1.1 -->
## Site-to-Site VPN: what AWS accepts by default

You first declare a **customer gateway** (the router's public address and its ASN), then create the connection on the gateway of your choice. The [tunnel options](https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html) are set for each tunnel:

| Option | Default | What to do with it |
| --- | --- | --- |
| IKE version | IKEv1 and IKEv2 | Keep IKEv2 only |
| Encryption, phases 1 and 2 | AES-128 and AES-256, in CBC and GCM-16 | Keep AES-256 |
| Integrity, phases 1 and 2 | SHA-1, SHA2-256, SHA2-384, SHA2-512 | Remove SHA-1 |
| Diffie-Hellman | Phase 1: 2 and 14 to 24. Phase 2: 2, 5 and 14 to 24 | Remove 2 and 5; keep the group of your router |
| Lifetime | Phase 1: 28,800 s. Phase 2: 3,600 s | These are also the maximums; the minimum is 900 s. Phase 2 must stay shorter than phase 1. Use the same values on the router: a difference can interrupt the tunnel |
| Dead peer detection | 40 s timeout, action **Clear** | **Restart** to have AWS set the tunnel up again |
| Startup action | **Add**: your router starts the negotiation | **Start**: AWS initiates; IKEv2 and a customer gateway address are required |
| Inside addresses | A /30 in 169.254.0.0/16 | Choose it to avoid a conflict; some ranges are reserved |
| Pre-shared key | Generated | 8 to 64 characters: letters, digits, `.` and `_`; doesn't start with 0 |

Three behaviors to know:

- **AWS starts with the weakest value** of your list when it evaluates proposals. To guarantee a strong tunnel, remove the weak options: adding a strong one isn't enough.
- **The router initiates by default.** With no traffic, a tunnel can go down when idle. Keepalive traffic, or DPD, prevents it.
- **One pair of security associations per tunnel.** A policy-based device that creates one per subnet pair doesn't fit. The "any to any" selector of a VTI does.

Between the router and both AWS addresses, allow UDP 500 and IP protocol 50 (ESP). [If the router is behind NAT](https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html), declare the public address of the NAT device in the customer gateway and allow UDP 4500 too.

<!-- section: iosxe-config | objectives: 3.1.1 -->
## The IOS XE side, for both tunnels

| Value | Tunnel 1 | Tunnel 2 |
| --- | --- | --- |
| AWS outside address | 203.0.113.11 | 203.0.113.12 |
| Router outside address | 198.51.100.10 | 198.51.100.10 |
| Inside /30 | 169.254.10.0/30 | 169.254.11.0/30 |
| AWS inside address | 169.254.10.1 | 169.254.11.1 |
| Router inside address | 169.254.10.2 | 169.254.11.2 |
| ASN | AWS 64512, router 65010 | The same |

Both tunnels are limited on the AWS side to IKEv2, AES-256, SHA2-256 and group 19. Tunnel 1:

```text
R1(config)# crypto ikev2 proposal PROP-AWS
R1(config-ikev2-proposal)# encryption aes-cbc-256
R1(config-ikev2-proposal)# integrity sha256
R1(config-ikev2-proposal)# group 19
R1(config-ikev2-proposal)# crypto ikev2 policy POL-AWS
R1(config-ikev2-policy)# proposal PROP-AWS
R1(config-ikev2-policy)# crypto ikev2 keyring KR-AWS
R1(config-ikev2-keyring)# peer AWS-T1
R1(config-ikev2-keyring-peer)# address 203.0.113.11
R1(config-ikev2-keyring-peer)# pre-shared-key Example_Key_T1
R1(config-ikev2-keyring-peer)# crypto ikev2 profile PROF-AWS-T1
R1(config-ikev2-profile)# match identity remote address 203.0.113.11
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# keyring local KR-AWS
R1(config-ikev2-profile)# lifetime 28800
R1(config-ikev2-profile)# dpd 10 10 on-demand
R1(config-ikev2-profile)# crypto ipsec transform-set TS-AWS esp-aes 256 esp-sha256-hmac
R1(cfg-crypto-trans)# mode tunnel
R1(cfg-crypto-trans)# crypto ipsec profile IPSEC-AWS-T1
R1(ipsec-profile)# set transform-set TS-AWS
R1(ipsec-profile)# set pfs group19
R1(ipsec-profile)# set security-association lifetime seconds 3600
R1(ipsec-profile)# set ikev2-profile PROF-AWS-T1
R1(ipsec-profile)# interface Tunnel1
R1(config-if)# shutdown
R1(config-if)# ip address 169.254.10.2 255.255.255.252
R1(config-if)# ip mtu 1399
R1(config-if)# ip tcp adjust-mss 1359
R1(config-if)# tunnel source 198.51.100.10
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 203.0.113.11
R1(config-if)# tunnel protection ipsec profile IPSEC-AWS-T1
R1(config-if)# no shutdown
```

For tunnel 2, reuse the proposal, the policy and the transform set. Add a second peer with its own key, a second IKEv2 profile, a second IPsec profile, and interface Tunnel2 with the addresses of the table.

Then BGP, on the inside addresses:

```text
R1(config)# router bgp 65010
R1(config-router)# neighbor 169.254.10.1 remote-as 64512
R1(config-router)# neighbor 169.254.11.1 remote-as 64512
R1(config-router)# address-family ipv4
R1(config-router-af)# neighbor 169.254.10.1 activate
R1(config-router-af)# neighbor 169.254.11.1 activate
R1(config-router-af)# network 10.1.0.0 mask 255.255.0.0
R1(config-router-af)# maximum-paths 2
```

**MTU.** AWS doesn't support path MTU discovery on these tunnels, so you set the size yourself. Its requirements page gives a 1,399-byte MTU for the tunnel interface. Its [best practices](https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html) give higher maximums per algorithm: 1,446 for AES-GCM, 1,438 for AES-CBC with SHA2-256, or 1,438 and 1,422 with NAT traversal. AWS also recommends fragmenting before encryption and clearing the Don't Fragment bit.

> **Exam tip.** The sample configuration that you download from AWS works, but it uses AES-128, SHA-1 and group 2 as a minimum. Raise the values on the router and in the tunnel options at the same time; changing one side breaks the negotiation.

<!-- section: two-tunnels | objectives: 3.1.1 -->
## Making the two tunnels work together

The two tunnels end on two AWS endpoints. AWS replaces endpoints during maintenance, one at a time, so a router with one tunnel configured loses the connection during the update.

- **AWS chooses one tunnel for its traffic to you**, and can change its choice. Let the router receive traffic on either tunnel. A stateful firewall that requires both directions on one interface breaks this.
- **During an endpoint update**, AWS sends a lower MED on the other tunnel. Your router must compare the MED, so give both neighbors the [same weight and local preference](https://docs.aws.amazon.com/vpn/latest/s2svpn/routing-vpn-tunnel-updates.html).
- **To use both tunnels at once**, you need a transit gateway (or Cloud WAN), BGP and the VPN ECMP option of the transit gateway. Advertise the same prefixes with the same AS path on each tunnel.
- **Your own changes interrupt the traffic too.** Modifying the options of a tunnel makes [this tunnel unavailable](https://docs.aws.amazon.com/vpn/latest/s2svpn/endpoint-replacements.html). Changing the customer gateway of a connection makes both tunnels unavailable. If the router gets a new public address, create a second connection before you remove the first one.
- **The two tunnels don't protect you from your own router.** For that, add a second router and a second connection.

| Scenario | Answer |
| --- | --- |
| 1.25 Gbps isn't enough, virtual private gateway in place | Move to a transit gateway, then ECMP over several tunnels or Large Bandwidth Tunnels |
| ECMP doesn't work, connection uses static routes | Use a connection with dynamic routing (BGP): static routing doesn't support ECMP |
| Router can't run BGP | Static VPN; enter the on-premises prefixes on the AWS side |
| Router fails, both tunnels are lost | Second customer gateway and second connection |
| IPv6 traffic inside the tunnel | Transit gateway or Cloud WAN |

> **Exam trap.** Don't count a connection as 2 × 1.25 Gbps on a virtual private gateway. AWS sends through one tunnel, so the second one is a backup for this direction.

<!-- section: direct-connect-accelerated | objectives: 3.1.1 -->
## Two variants: private addresses and acceleration

| | [Private IP VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html) | [Accelerated VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html) |
| --- | --- | --- |
| Need | Encrypt over Direct Connect, without public addresses | Enter the AWS network at the nearest edge location |
| Path | Transit virtual interface, Direct Connect gateway, transit gateway | Internet, then the AWS global network |
| Gateway | Transit gateway | Transit gateway, not a virtual private gateway |
| Constraint | The outside addresses on the AWS side come from the transit gateway CIDR block. On the router, use a loopback or LAN address, not the point-to-point address of Direct Connect | Chosen at creation, NAT traversal required, negotiation started by the router |

You can't enable acceleration on an existing connection: create a new one and migrate.

<!-- section: tgw-connect | objectives: 3.1.1 -->
## Transit Gateway Connect: GRE and BGP

[Connect](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html) links a virtual router, such as a Catalyst 8000V in a VPC, to a transit gateway. Compared with IPsec, it offers more bandwidth per tunnel and no encryption.

Build it in this order:

1. Give the transit gateway a **CIDR block**. Its GRE address comes from it.
2. Create the **transport attachment**: the VPC of the router, or Direct Connect.
3. Create the **Connect attachment** on it, then a **Connect peer**: both GRE addresses, the inside /29 and the ASN of the router.
4. In the route table of the router's subnet, send the transit gateway CIDR block to the transit gateway.
5. Configure GRE and **two BGP sessions** on the router.

Example: transit gateway address 10.99.0.1, router 10.50.1.10, inside block 169.254.20.0/29. The router takes the first address, and AWS the next two.

```text
C8KV1(config)# interface Tunnel20
C8KV1(config-if)# ip address 169.254.20.1 255.255.255.248
C8KV1(config-if)# ip mtu 1476
C8KV1(config-if)# tunnel source 10.50.1.10
C8KV1(config-if)# tunnel mode gre ip
C8KV1(config-if)# tunnel destination 10.99.0.1
C8KV1(config-if)# router bgp 65050
C8KV1(config-router)# neighbor 169.254.20.2 remote-as 64512
C8KV1(config-router)# neighbor 169.254.20.2 ebgp-multihop 2
C8KV1(config-router)# neighbor 169.254.20.3 remote-as 64512
C8KV1(config-router)# neighbor 169.254.20.3 ebgp-multihop 2
```

- The tunnel source must be the peer GRE address declared in AWS. GRE packets with another outer address are treated as traffic of the transport attachment, not of the Connect attachment.
- External BGP needs `ebgp-multihop 2`. If you give no peer ASN, AWS uses its own, and the session becomes internal.
- The two sessions of a Connect peer give redundancy, not ECMP. ECMP works between Connect peers that advertise the same prefixes with the same AS path.
- BFD, BGP graceful restart and static routes aren't supported. IPv6 prefixes are exchanged over the IPv4 session.
- GRE adds 24 bytes: 1,500 − 24 = 1,476.

<!-- section: key-points -->
## Key points

- Site-to-Site VPN is IPsec only, with a VTI on IOS XE. GRE belongs to Transit Gateway Connect, over a VPC or Direct Connect attachment.
- Configure both tunnels: one proposal, but a key, an IKEv2 profile and an inside /30 for each.
- Restrict the AWS tunnel options to IKEv2 and strong algorithms; the defaults still accept SHA-1 and group 2.
- By default the router initiates, and AWS clears the tunnel after a DPD timeout.
- Use the same weight and local preference on both tunnels, and accept asymmetric return traffic.
- ECMP needs a transit gateway or Cloud WAN, and BGP. A virtual private gateway serves one VPC, without ECMP.
- Set the MTU and MSS on the router: AWS doesn't support path MTU discovery on the VPN.
- Connect uses an inside /29, two BGP sessions, multihop 2 for external BGP, and an MTU of 1,476. It isn't encrypted.
