A private connection reaches the cloud provider without crossing the public internet. The three providers sell it under different names: AWS Direct Connect, Azure ExpressRoute and Google Cloud Interconnect. Topic 1.2 looks at it from your side: who carries your traffic to the provider's edge? This chapter covers the first two answers, an MPLS provider and a colocation provider. Chapter 13 covers software-defined interconnect.

<!-- section: private-model | objectives: 1.2.1, 1.2.2 -->
## What the three services have in common

Every private service follows the same model. The provider has edge routers in partner buildings. Something carries your traffic to one of them: a carrier network, or a cable inside the building. On top of that physical connection, you create logical interfaces (802.1Q VLANs), and each one has its own BGP session.

| Idea | AWS Direct Connect | Azure ExpressRoute | Google Cloud Interconnect |
| --- | --- | --- | --- |
| Meeting place | Direct Connect location | Peering location | Colocation facility |
| Your own port | Dedicated connection: 1, 10, 100 or 400 Gbps | ExpressRoute Direct: a pair of 10, 100 or 400 Gbps ports | Dedicated Interconnect: 10, 100 or 400 Gbps circuits |
| Through a partner | Hosted connection: 50 Mbps to 25 Gbps | Provider circuit: 50 Mbps to 10 Gbps | Partner Interconnect: 50 Mbps to 50 Gbps per attachment |
| Logical interface | Virtual interface (VIF) | Peering | VLAN attachment |
| BGP peer on the cloud side | AWS router | A pair of Microsoft Enterprise edge routers (MSEE), ASN 12076 | Cloud Router |

Routing is dynamic in all three: BGP, not OSPF. The speeds are those of December 2026; a question gives them when they matter.

> **Exam trap.** One private connection isn't automatically redundant. An ExpressRoute circuit includes two connections to two Microsoft routers, but in one peering location. One Direct Connect connection is a single link. Chapter 21 designs the redundancy.

<!-- section: mpls-provider | objectives: 1.2.1 -->
## Through an MPLS provider

You already have an MPLS VPN between your sites, and your carrier is a partner of the cloud provider. The carrier connects its network to the cloud edge, and the cloud becomes one more site of your VPN. Microsoft calls this model **any-to-any (IPVPN)** and describes the result as the Microsoft cloud appearing like any other branch office.

The model is usually a managed **Layer 3** service:

1. The carrier's router, in the building where the cloud provider is present, runs BGP with the cloud edge.
2. The carrier carries the cloud prefixes in your VPN.
3. Your router keeps its usual session with the carrier's edge router. It has no BGP session with the cloud.

All branches of the VPN then reach the cloud directly, without a detour through your data center, and you install nothing new. In return, you depend on the carrier for the changes, the prefixes and part of the diagnosis.

A partner can also sell a **Layer 2** service, such as Metro Ethernet or a wavelength, between your site and the cloud edge. The routing is then yours:

| | Layer 3 service (typical of MPLS) | Layer 2 service |
| --- | --- | --- |
| Who runs BGP with the cloud | The provider | You |
| Your router's neighbor | The provider's edge router | The cloud edge router |
| Sites connected | Any site of the VPN | The two ends of the circuit |
| Control of prefixes and attributes toward the cloud | Through the provider. On Partner Interconnect, your MED doesn't reach Cloud Router, nor its MED your router | Direct |
| Google Cloud example | The provider sets up BGP with Cloud Router, and the attachment can be pre-activated | You configure BGP with Cloud Router for each attachment |

> **Exam trap.** On a managed Layer 3 service, a cloud prefix that is missing in a branch isn't fixed with a BGP neighbor toward the cloud on the branch router. The session with the cloud belongs to the provider. Check what the provider receives from the cloud and what it sends to your router.

<!-- section: colocation-provider | objectives: 1.2.2 -->
## Through a colocation provider

A colocation provider rents space, power and cabling in a building where the cloud providers also have equipment. You install your router there and connect it in one of two ways:

- **Physical cross-connect.** A fiber in the building joins your router to the port that the cloud provider assigned to you. Examples: dedicated connection, ExpressRoute Direct, Dedicated Interconnect.
- **Virtual cross-connection.** You take one port on the exchange of the colocation provider, and it delivers a Layer 2 or a managed Layer 3 connection to each cloud. Capacity starts much lower, and one port can serve several clouds.

The requirements of a physical port are strict. Your equipment needs single-mode fiber with the matching optics, 802.1Q VLANs and BGP. Google also requires LACP, even for a single circuit, whereas ExpressRoute Direct supports neither LACP nor multi-chassis link aggregation. Google's optics reach 10 km, so a router farther away needs a wavelength or another managed circuit. If you have no equipment in the building, a partner can extend the connection to your site.

Compared with MPLS, colocation gives you your own router at the edge of the cloud, where you control BGP, encryption and inspection. In return, you buy, host and maintain it, and you still need a WAN from your sites to the building.

<!-- section: ordering | objectives: 1.2.1, 1.2.2 -->
## Ordering: the document or key that links the two sides

Each order has two halves, one at the cloud provider and one at your carrier or building. An identifier joins them.

| Order | Identifier | Who receives it from you |
| --- | --- | --- |
| Direct Connect dedicated connection, Dedicated Interconnect, ExpressRoute Direct | Letter of authorization (LOA-CFA at AWS and Google Cloud) | The facility or the provider that installs the cross-connect |
| ExpressRoute provider circuit | Service key | The connectivity provider |
| Partner Interconnect | Pairing key | The service provider |
| Direct Connect hosted connection | None: you ask the partner, then **accept** the connection in the AWS console | |

For a dedicated connection, the order is: request the port, download the letter, have the cross-connect installed, check the link, create the logical interfaces, then bring up BGP. At AWS, the letter expires if the cross-connect isn't completed within 90 days.

For an ExpressRoute provider circuit, the order is: create the circuit, send its service key to the provider, wait for the provider state `Provisioned`, configure the peering, then link the virtual network. The key identifies the circuit but isn't a secret. `Enabled` alone means only that Microsoft has created the circuit.

You can't change the speed of a dedicated Direct Connect port or the link type of a Dedicated Interconnect connection: you order a new one.

<!-- section: logical-interfaces | objectives: 1.2.1, 1.2.2 -->
## What you reach: virtual interfaces, peerings and attachments

**AWS: three virtual interfaces**

| Virtual interface | Reaches | Ends on |
| --- | --- | --- |
| Private | VPCs, by private address | A virtual private gateway, or a Direct Connect gateway |
| Public | AWS public services in all Regions, by public address | The AWS public network |
| Transit | VPCs behind transit gateways | A Direct Connect gateway associated with the transit gateways |

A **Direct Connect gateway** is a global object: one connection reaches virtual private gateways, or transit gateways, in several Regions. It doesn't carry traffic between those VPCs, except when your site advertises, on the same virtual interface, a supernet that covers them. A dedicated connection supports many virtual interfaces, whereas a hosted connection supports only **one**, of any type. A second type of access therefore needs a second hosted connection.

**Azure: two peerings**

| | Private peering | Microsoft peering |
| --- | --- | --- |
| Reaches | Virtual networks, by private address | Microsoft 365 and Azure public services |
| Your addresses | Private or public | Public only, with proof of ownership |
| Default route from you | Accepted; it draws the internet traffic of the virtual networks to your site | Must be filtered |
| Advertise too many prefixes | The BGP session drops | The BGP session drops |

A circuit can carry both. For Microsoft peering, translate your private addresses to one common pool before the traffic is split between the two connections: a pool tied to one connection becomes unreachable with it. A circuit reaches the regions of its geopolitical area. The Premium add-on extends it to other areas and raises the prefix limit.

**Google Cloud: VLAN attachments.** Each attachment belongs to one Cloud Router, therefore to one VPC network and one region. The dynamic routing mode of the VPC network decides which other regions are reachable.

> **Exam trap.** A public virtual interface or Microsoft peering doesn't use the internet, but it doesn't reach your private addresses either. To reach a virtual machine by private address, choose a private or transit virtual interface, private peering, or a VLAN attachment.

<!-- section: bgp-example | objectives: 1.2.2 -->
## Example: private peering on IOS XE

A company has routers `R1` and `R2` in a colocation building. An exchange provider delivers a Layer 2 ExpressRoute circuit, so the company runs BGP itself.

| Item | Primary link (R1) | Secondary link (R2) |
| --- | --- | --- |
| VLAN of the private peering | 100 | 100 |
| Subnet | 172.16.50.0/30 | 172.16.50.4/30 |
| Company address (first usable) | 172.16.50.1 | 172.16.50.5 |
| Microsoft address (second usable) | 172.16.50.2 | 172.16.50.6 |
| ASN, company and Microsoft | 65010 and 12076 | 65010 and 12076 |

```text
R1(config)# interface GigabitEthernet0/0/1.100
R1(config-subif)# encapsulation dot1Q 100
R1(config-subif)# ip address 172.16.50.1 255.255.255.252
R1(config-subif)# exit
R1(config)# router bgp 65010
R1(config-router)# neighbor 172.16.50.2 remote-as 12076
R1(config-router)# address-family ipv4
R1(config-router-af)# network 10.10.0.0 mask 255.255.0.0
R1(config-router-af)# neighbor 172.16.50.2 activate
```

`R2` has the same configuration with its own addresses. The two BGP sessions are the redundancy: Microsoft doesn't support HSRP or VRRP, and the SLA applies only if both sessions are configured. Some exchanges deliver both peerings with two tags. The subinterface then uses `encapsulation dot1Q 200 second-dot1Q 100`, with the outer tag of the exchange first and the tag of the peering second.

<!-- section: encryption | objectives: 1.2.1, 1.2.2 -->
## Private doesn't mean encrypted

None of the three services encrypts your traffic by default. If a regulation or a policy requires encryption in transit, add it:

| | MACsec | IPsec over the private connection |
| --- | --- | --- |
| Layer and scope | Layer 2, one Ethernet link | Layer 3, from your router to the cloud gateway |
| AWS | On connections that support it, up to the Direct Connect location | Private IP VPN: Site-to-Site VPN to a transit gateway, over a transit virtual interface |
| Azure | ExpressRoute Direct only, disabled by default | VPN gateway over private peering |
| Google Cloud | On supported circuits. With Partner Interconnect, only between Google and the provider | HA VPN over Cloud Interconnect |
| Through an MPLS provider | Doesn't protect the path inside the provider's network | Protects the whole path |

On Direct Connect, new MACsec connections use the `should_encrypt` mode, which falls back to unencrypted traffic if the negotiation fails. With `must_encrypt`, the connection carries nothing without MACsec.

> **Exam tip.** "Line-rate encryption on our 100 Gbps port in the building" points to MACsec. "Encrypted from our router to the virtual network, through a carrier" points to IPsec over the private connection.

<!-- section: choose | objectives: 1.2.1, 1.2.2 -->
## MPLS provider or colocation provider

| Requirement in the question | Answer |
| --- | --- |
| All branches already on one MPLS VPN, no new equipment, routing managed by the carrier | MPLS provider, Layer 3 |
| 10 Gbps or more, own router at the cloud edge | Colocation, physical cross-connect |
| Several clouds from one place, a few hundred Mbps each | Colocation, virtual cross-connections |
| Control of BGP attributes toward the cloud | Colocation, or a Layer 2 service |
| No presence in a colocation building and none wanted | A partner: hosted connection, provider circuit or Partner Interconnect |
| Physical isolation required by a regulator | Your own port: dedicated connection, ExpressRoute Direct or Dedicated Interconnect |
| Connection needed next week for a pilot | Not a new circuit: IPsec over the internet (chapter 11), then migrate |

<!-- section: key-points -->
## Key points

- Same model everywhere: a physical connection, VLANs on top, and one BGP session per logical interface.
- MPLS provider: the cloud appears as another site, and the provider usually runs BGP with the cloud. Layer 2 service: you run it.
- Colocation: your own router next to the cloud edge, with a physical or a virtual cross-connect.
- Letter of authorization for your own port, service key for ExpressRoute, pairing key for Partner Interconnect, acceptance for a hosted connection.
- AWS: private, public and transit virtual interfaces; one per hosted connection. Azure: private and Microsoft peering. Google Cloud: VLAN attachment and Cloud Router.
- Microsoft expects two BGP sessions, not HSRP, and drops a session that exceeds its prefix limit.
- No encryption by default. MACsec protects a link, IPsec protects the path.
