An internet-based connection reaches the cloud over ordinary internet access and adds the protection itself, with IPsec. Topic 1.1 names two ways to do it. With native IPsec, your router builds tunnels to the VPN gateway that AWS, Azure or Google Cloud provides. With Cisco Catalyst SD-WAN, you extend your own fabric to routers that run inside the cloud. This chapter describes both models, then shows how to choose. The configuration is in chapters 31 to 34 (IOS XE) and 41 (SD-WAN).

<!-- section: two-models | objectives: 1.1.1, 1.1.2 -->
## Two ways to cross the internet

| Question | Native IPsec | Catalyst SD-WAN |
| --- | --- | --- |
| Which device ends the tunnel in the cloud? | A VPN gateway managed by the provider | A pair (or more) of Catalyst 8000V routers that you own |
| Which device ends it on your side? | Any router or firewall that supports the required IPsec parameters, such as an IOS XE router | An SD-WAN edge router that belongs to the fabric |
| Who negotiates the keys? | IKE, between your router and the gateway | The SD-WAN control plane, by default without IKE between edge routers |
| How are routes exchanged? | Static routes or BGP with the provider's gateway | OMP inside the fabric, then BGP between the cloud routers and the cloud hub |
| What can you apply in the cloud? | What the provider's gateway offers | The same segmentation, security and application policies as on your sites |
| Who builds it? | You configure both ends | SD-WAN Manager builds the cloud side through the provider's API |

Both models share the strengths and the limits of the internet. They use circuits you already have, from any site. In return, latency, loss and throughput aren't guaranteed between your site and the provider. The provider's SLA covers its gateway, not the internet in between.

> **Exam trap.** "Encrypted" and "private" aren't synonyms. An IPsec tunnel over the internet is encrypted but shares a public path. A private circuit (chapter 12) avoids the internet but isn't encrypted by default. Read which of the two the requirement asks for.

<!-- section: native-components | objectives: 1.1.1 -->
## Native IPsec: the objects on each side

Each provider uses three kinds of objects: a gateway on its side, an object that describes your router, and the connection that joins them.

| Role | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Gateway on the cloud side | Target gateway: virtual private gateway, transit gateway or Cloud WAN | VPN gateway, a type of virtual network gateway | HA VPN gateway |
| Object that represents your router | Customer gateway | Local network gateway | External (peer) VPN gateway |
| What joins them | Site-to-Site VPN connection | Site-to-site connection | VPN tunnels |
| Where BGP runs on the cloud side | The target gateway | The VPN gateway | Cloud Router, a separate resource |

In AWS, the **customer gateway** is a resource that holds information about your router, such as its ASN and its public address. The **customer gateway device** is the router.

What the three gateways have in common:

- They use standard IPsec with IKEv2, and a pre-shared key can authenticate the peers.
- They need reachability on **UDP 500** (IKE), **UDP 4500** (NAT traversal) and **ESP**, IP protocol 50. Any firewall in front of your router must allow them.
- They are designed for **route-based** VPNs: your router ends the tunnel on a tunnel interface, and the routing table decides what enters it. A policy-based device, whose access list defines the traffic to encrypt, can work, but with restrictions. AWS accepts only one pair of security associations per tunnel, whereas some devices create one for each access list entry.
- They reduce the usable packet size. AWS doesn't support path MTU discovery on a VPN connection, so you set the tunnel MTU and clamp the TCP MSS on your side (chapter 31).

By default, AWS waits for your router to start IKE, but you can configure the connection so that AWS starts it. When your router is behind NAT, Azure asks that it start the tunnel, and the AWS customer gateway takes the public address of the NAT device. If the router's address changes, a private certificate from AWS Private CA lets you create the customer gateway without an address.

> **Exam trap.** No GRE goes inside an AWS Site-to-Site VPN tunnel. The AWS requirements ask for a logical interface that adds no other encapsulation, such as GRE or IP in IP. GRE belongs to Transit Gateway Connect, which is carried by a VPC or Direct Connect attachment.

<!-- section: native-availability | objectives: 1.1.1 -->
## Native IPsec: tunnels, availability and routing

Each provider builds redundancy differently.

| | AWS Site-to-Site VPN | Azure VPN Gateway | Google Cloud HA VPN |
| --- | --- | --- | --- |
| Redundancy on the cloud side | Two tunnels per connection, each with its own public address, in different Availability Zones | Two gateway instances, active-standby by default | Two interfaces, each with its own external address |
| Tunnels to configure | Both tunnels | One in active-standby mode; one to each instance in active-active mode | At least one on each interface, for the 99.99 % SLA |
| Routing | Static or BGP | Static or BGP (no BGP on the Basic SKU) | BGP only, through Cloud Router |
| How bandwidth is sized | Per tunnel | By the SKU of the gateway, shared by all its tunnels | Per tunnel, in packets per second |
| How to get more | ECMP over several tunnels, on a transit gateway with BGP; or larger tunnels | A larger SKU | More tunnels |

**AWS.** A standard tunnel carries up to 1.25 Gbps. A Large Bandwidth Tunnel carries up to 5 Gbps, on a transit gateway or Cloud WAN only. With one tunnel configured, the connection works until AWS maintains or loses that endpoint. Traffic from AWS prefers one of the tunnels and moves to the other after a failure, so your router must accept return traffic on either.

**Azure.** When the active instance of an active-standby gateway fails, the standby takes over by itself. The interruption is 10 to 15 seconds for a planned maintenance, and 1 to 3 minutes in the worst case for an unplanned failure. In active-active mode, each instance has its own public address, and your router must build a tunnel to both. This protects the Azure side only. With several VPN devices on your side, BGP is required, and each device has its own local network gateway.

**Google Cloud.** HA VPN is the current gateway. A single tunnel on one interface passes traffic but earns no 99.99 % SLA. Each tunnel supports 250,000 packets per second, sent and received together, which gives 1 to 3 Gbps depending on the packet size. Classic VPN has one interface and supports only static routing.

> **Exam trap.** HA VPN has no static routing option. A device that can't run BGP can't connect to it.

<!-- section: native-scaling | objectives: 1.1.1 -->
## Native IPsec: one network or a hub

When the number of virtual networks grows, the gateway changes.

| Provider | For one virtual network | For many |
| --- | --- | --- |
| AWS | Virtual private gateway, attached to a single VPC | Transit gateway: VPCs and VPN connections are attachments of one hub. Cloud WAN for a managed global network |
| Azure | VPN gateway in the virtual network | Virtual WAN hub, with its own VPN gateway; it is also the answer above 100 site-to-site tunnels |
| Google Cloud | HA VPN gateway and Cloud Router, tied to one VPC network and one region | Network Connectivity Center, with VPC networks and HA VPN tunnels as spokes |

The choice of the hub decides features too. On AWS, ECMP, Large Bandwidth Tunnels, IPv6 and **accelerated VPN** need more than a virtual private gateway. Accelerated VPN takes your traffic into the AWS global network at the nearest edge location. It needs a transit gateway, and you can't turn it on for an existing connection: you create a new one, move the traffic, and delete the old one.

Counting tunnels shows the limit of the native model. Take 40 branches that each need two tunnels to AWS, two to an active-active Azure gateway and two to HA VPN. That makes 40 × 6 = 240 tunnels, each with a key, an address pair and a BGP neighbor to configure and monitor.

<!-- section: sdwan-model | objectives: 1.1.2 -->
## Catalyst SD-WAN: the fabric extends into the cloud

With **Cloud OnRamp for Multicloud**, SD-WAN Manager deploys a **cloud gateway** in a region: Catalyst 8000V routers that join the fabric like any other site. A branch reaches them through SD-WAN tunnels. The cloud gateway then connects to the provider's hub, and the hub to the virtual networks.

| Provider | Cloud gateway | Connection to the workloads |
| --- | --- | --- |
| AWS | Two Catalyst 8000V in a transit VPC, plus a transit gateway or Cloud WAN | IPsec VPN (VPN-based) or GRE (Connect-based) between the routers and the AWS hub, with BGP |
| Azure | A redundant pair of Catalyst 8000V as a network virtual appliance inside a Virtual WAN hub; no transit virtual network | eBGP with the virtual hub, to which the virtual networks are connected |
| Google Cloud | Two to eight Catalyst 8000V, with interfaces in three reserved VPCs | Cloud Routers and Network Connectivity Center, with BGP |

The path of a packet is: branch host, **service VPN** on the edge router, SD-WAN tunnel, service VPN on the cloud gateway, cloud hub, workload. SD-WAN Manager discovers the virtual networks, you group them with **tags**, and you map service VPNs to tags. This keeps the segmentation of the branches up to the cloud, with limits that depend on the provider:

- **AWS**: VPNs mapped to the same host VPC must not have overlapping addresses, and tags whose VPCs overlap can't be mapped to each other. A VPN reaches the VPCs of a tag only in the Region of the cloud gateway: this traffic doesn't cross the peering between transit gateways.
- **Azure**: Virtual WAN hubs don't support segmentation, so the VPNs that you map to tags must not have overlapping addresses. The two Cisco documents differ on their number: the configuration guide lets you map several VPNs, whereas the [white paper](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/whitepapers/cisco-catalyst-sdwan-cor-multicloud.html) connects a single service VPN to the hub, through the one service-side interface of the routers, and suggests route leaking on the SD-WAN side for the others.

The gateways can also carry **site-to-site** traffic. Two branches in different regions each enter the nearest cloud gateway, and the traffic between them crosses the provider's backbone instead of the public internet.

AWS has one more type, **Branch Connect**. The branch router builds standard IPsec tunnels straight to the transit gateway, and no Catalyst 8000V runs in AWS. The tunnel is a native one, over the internet and without an SLA. Cisco positions it for small, single-point needs.

> **Exam trap.** The encapsulation between the cloud gateway and the AWS hub isn't the one between the branch and the cloud gateway. A Connect-based gateway uses unencrypted GRE inside AWS for more throughput. The SD-WAN tunnel across the internet is still IPsec.

<!-- section: choose | objectives: 1.1.1, 1.1.2 -->
## Choosing between the two

| Requirement in the question | Answer |
| --- | --- |
| One data center, one VPC, existing IOS XE router, no router to run in the cloud | Native IPsec |
| A temporary connection, or a backup of a private circuit, at low cost | Native IPsec |
| Many branches to several clouds, configured from one place | Catalyst SD-WAN with cloud gateways |
| The same segmentation from the branch to the virtual network | Catalyst SD-WAN: service VPNs mapped to tags (an Azure hub doesn't segment) |
| Path choice by loss, latency and jitter over several branch circuits | Catalyst SD-WAN: application-aware routing on the fabric tunnels |
| A few SD-WAN branches, no router in AWS | Branch Connect |
| Several active tunnels to AWS for more bandwidth | Transit gateway, BGP and ECMP |
| Consistent latency, off the public internet | Neither: a private connection (chapter 12) or an interconnect provider (chapter 13) |

SD-WAN has a cost: you run, license and upgrade routers in each cloud. Native IPsec has none to run, but you configure and monitor it connection by connection, with different tools for each provider.

In both cases, plan addresses that don't overlap between sites and virtual networks. The tunnel decides only how packets arrive: the cloud's own filters still apply (chapter 24).

<!-- section: key-points -->
## Key points

- Native IPsec ends on a gateway managed by the provider; SD-WAN ends on Catalyst 8000V routers that you own, deployed by SD-WAN Manager.
- Neither model guarantees latency or loss on the internet path.
- AWS: a connection has two tunnels, and you configure both. ECMP needs a transit gateway and BGP. The virtual private gateway serves one VPC.
- Azure: two instances, active-standby by default. Active-active needs a tunnel to each public address. Bandwidth belongs to the gateway SKU.
- Google Cloud: HA VPN is BGP only, and needs a tunnel on each of its two interfaces for the 99.99 % SLA.
- Allow UDP 500, UDP 4500 and ESP, and prefer route-based tunnels.
- SD-WAN path: service VPN, SD-WAN tunnel, cloud gateway, cloud hub, virtual network. Tags map the virtual networks to the VPNs.
- Branch Connect: IPsec from the SD-WAN branch straight to the AWS transit gateway, with no router in AWS.
