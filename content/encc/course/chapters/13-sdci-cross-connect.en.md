A software-defined cloud interconnect (SDCI) provider operates a private network between many data centers, with cloud providers connected to it. You use it on demand, from a portal or through SD-WAN Manager, without installing hardware. Topic 1.2.c calls it the "SDCI regional cross-connect". In this chapter, those words mean the following design: the sites of a region connect to a nearby point of presence, and virtual cross-connects carry their traffic from there to the clouds. The two providers that SD-WAN Manager automates are Megaport and Equinix.

<!-- section: sdci-model | objectives: 1.2.3 -->
## The middle mile as a service

Divide the path between a branch and a workload into three parts:

| Part | Runs over | Who provides it |
| --- | --- | --- |
| First mile | Internet, MPLS or cellular, from the site to the nearest point of presence (PoP) | Your internet or MPLS provider |
| **Middle mile** | The private backbone of the SDCI provider, between PoPs and up to the cloud edge | Megaport or Equinix |
| Last mile | Direct Connect, ExpressRoute or Cloud Interconnect, then the cloud network | The cloud provider |

The words vary: [Cisco's page on SDCI](https://www.cisco.com/site/us/en/learn/topics/networking/what-is-sdci.html) calls the access of the site the "last mile".

In a native internet design (chapter 11), the public internet covers the first and the middle mile. SDCI keeps the internet for the short first mile only. The long part of the path moves to a private backbone, with bandwidth that you order.

Compared with the private models of chapter 12, the difference is the way you consume it. There is no carrier circuit to each cloud, and no router to install. A **virtual router** runs in the provider's PoP. You create, resize and delete connections in software, and one PoP reaches several clouds.

> **Exam trap.** SDCI isn't the same thing as Cloud OnRamp for Colocation. That older Cisco solution put a cluster of your own servers and switches in a building. With SDCI, the router is virtual and the infrastructure belongs to the provider.

<!-- section: building-blocks | objectives: 1.2.3 -->
## Building blocks at Megaport and Equinix

The two providers offer the same functions under different names:

| Function | Megaport | Equinix |
| --- | --- | --- |
| Physical entry for your equipment | Port | Fabric port |
| Layer 2 connection across the fabric | Virtual Cross Connect (VXC) | Virtual connection |
| Virtual router from a vendor, such as a Catalyst 8000V | Megaport Virtual Edge (MVE) | Network Edge virtual device |
| Routing service managed by the provider | Megaport Cloud Router (MCR) | Fabric Cloud Router |
| Separation for redundancy | Two diversity zones, red and blue, in a location | Primary and secondary groups |

A **cross-connect** is the cable between your cage and the provider's port. A **virtual cross-connect** is a point-to-point Ethernet connection in software, from one end to the other of the fabric. It is a Layer 2 service: BGP runs above it, between your router and the cloud edge.

You need a physical port only if you bring your own circuit or equipment to the building. A site that arrives over the internet reaches the virtual router directly. For a site on MPLS, the MPLS provider extends a circuit to the building, a physical cross-connect joins that circuit to a port, and a VXC joins the port to the virtual router. The PoP then links the MPLS sites and the internet sites, a role that a data center often plays alone, as a single point of failure.

The choice between the last two kinds of routers is a frequent decision:

| Need | Choice |
| --- | --- |
| Join two clouds at Layer 3, with BGP and nothing to license or upgrade | Provider's cloud router (MCR or Fabric Cloud Router) |
| SD-WAN fabric, IPsec, firewall or the IOS XE command line in the PoP | Catalyst 8000V as a virtual edge |

At Megaport, a Cisco virtual edge runs either in **SD-WAN mode** or in **autonomous mode**, as an ordinary IOS XE router. The mode is chosen at creation and can't be changed afterward: you create another one.

<!-- section: interconnect-gateway | objectives: 1.2.3 -->
## The interconnect gateway in Catalyst SD-WAN

In Cisco's terms, the Catalyst 8000V that SD-WAN Manager deploys in the provider's PoP is an **interconnect gateway**. It is an edge router of the fabric. The SD-WAN fabric is the **overlay**, and the provider's network is the **underlay**.

Don't confuse it with the cloud gateway of chapter 11:

| | Cloud gateway | Interconnect gateway |
| --- | --- | --- |
| Location | Inside AWS, Azure or Google Cloud, in a region | In a Megaport or Equinix PoP |
| Serves | Virtual networks of that provider | Several clouds, and other interconnect gateways |
| Reached by branches | Over their transports, up to the cloud region | Over a short first mile, to the nearest PoP |

What SD-WAN Manager needs before it starts: an account at Megaport or Equinix, a Catalyst 8000V identity (UUID) that is available for each gateway, internet access to call the provider's interface, and the license of the gateway. For public peering connections, you also need a public BGP ASN or public peering addresses, as in chapter 12.

Three rules help you place and size the gateway:

- Cisco recommends the Megaport or Equinix location **closest to the branch**, not the one closest to the workload. The aim is to leave the internet early. For the connection to a Google Cloud Router at Megaport, the guide asks for the location closest to the Google Cloud region.
- The sum of the bandwidths of its virtual cross-connects must not exceed the capacity of the gateway, which depends on the instance size.
- One gateway is a single point of failure. Use two, in separate zones, when the requirement is availability.

<!-- section: cloud-connections | objectives: 1.2.3 -->
## Connections from the interconnect gateway to each cloud

The virtual cross-connect ends on the private service of the cloud provider. The rules of chapter 12 still apply, with a few that belong to SDCI:

| Cloud | Connection | What to remember |
| --- | --- | --- |
| AWS | Direct Connect, as a **hosted VIF** or a **hosted connection** | Megaport offers both. Equinix supports hosted connections only |
| Azure | ExpressRoute, private or Microsoft peering | Redundant only: a pair of interconnect gateways, for the primary and the secondary connection. A circuit accepts only one pair |
| Google Cloud | Partner Interconnect attachment to a Cloud Router | A redundant connection uses two attachments, each with its own Cloud Router |

The two AWS options differ in what you share:

| | Hosted VIF (Megaport) | Hosted connection |
| --- | --- | --- |
| What you receive | One virtual interface on a connection of the partner | A whole connection, with one virtual interface on it |
| Bandwidth | Shared with other virtual interfaces of the partner's connection | Reserved for you |
| Transit virtual interface | No | Yes |

So a design that ends on an AWS **transit gateway** through Direct Connect needs a hosted connection, or a dedicated connection. A Megaport hosted VIF can only be private or public.

From Manager 20.16.1, the work in Cloud OnRamp for Multicloud follows the parts of the path. A **middle-mile** network is the virtual cross-connect from the gateway. A **multicloud** network is the cloud-side attachment: Direct Connect gateway, ExpressRoute circuit or Cloud Router. A **virtual network** connection uses tags to choose the VPCs or VNets. Some cloud objects come first: the ExpressRoute circuit, or the Google Cloud Router and its attachment, must exist before the middle-mile connection that uses them.

> **Exam trap.** The service key of an ExpressRoute circuit and the pairing key of a Google Cloud attachment come from the cloud provider, not from Megaport or Equinix. The cloud object comes first, and its key is used to order the connection. At Megaport, the same ExpressRoute service key is entered for the primary and for the secondary virtual cross-connect. If your own router can't handle two VLAN tags (Q-in-Q), each peering also needs its own pair of cross-connects.

<!-- section: site-to-site-encryption | objectives: 1.2.3 -->
## Between sites, and encryption

An interconnect gateway also connects to another interconnect gateway. Branches in Europe and in Asia each reach a PoP nearby, and the virtual cross-connect between the two PoPs replaces the long internet path. No cloud is involved. For the traffic of a service VPN to use it, configure the VRF and a centralized policy on the interconnect gateways. At Equinix, **device links** join several gateways in a full mesh, where all the links share the same bandwidth value.

A virtual cross-connect is private, but it isn't encrypted by its nature. Two situations must be told apart:

- **Gateway to the provider's native service** (Direct Connect, ExpressRoute, Partner Interconnect). The SD-WAN tunnel of the branch ends on the interconnect gateway. Beyond it, the traffic follows the rule of chapter 12: private, not encrypted by default.
- **Gateway to a cloud gateway.** Cisco calls this an **encrypted multicloud interconnect**. The fabric continues across the virtual cross-connect up to the Catalyst 8000V in the cloud, so encryption goes from the branch to the cloud gateway. Several service VPNs share one virtual cross-connect. A branch that also reaches the cloud gateway over the internet uses the internet [by default](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/sdwan-cloud-interconnect-equinix.html): apply control and data policies that prefer the interconnect.

> **Exam tip.** "Private path **and** encryption from the branch to the cloud region **and** several segments" points to an interconnect gateway connected to a cloud gateway. If only the private path is required, a direct connection to the cloud's private service needs no router in the cloud.

<!-- section: worked-design | objectives: 1.2.3 -->
## Worked example

A retailer has 60 stores in France and 40 in Singapore, all with internet access only. The workloads run in AWS and Azure in both regions. Requirements: no dependence on the internet between continents, no hardware to install, encryption from the store to the cloud, and one team that manages everything from SD-WAN Manager.

| Requirement | Decision |
| --- | --- |
| Internet for the first mile only | Interconnect gateways in a PoP near Paris and a PoP in Singapore |
| No hardware | Virtual routers in the provider's PoPs. No port is needed, because no circuit arrives in the building |
| Availability | Two gateways per region, in separate zones. The pair is mandatory for ExpressRoute anyway |
| Encryption to the cloud | Cloud gateways in each AWS and Azure region, connected to the interconnect gateways, and policies that prefer this path |
| Traffic between France and Singapore | A virtual cross-connect between the gateways of the two PoPs |

What would change the answer? With stores on an MPLS VPN whose carrier reaches both clouds, the MPLS model could be enough. With one data center in the same building as the provider, a physical port and a dedicated connection would be simpler. Without the requirement about the internet, cloud gateways alone would do.

<!-- section: choose | objectives: 1.2.3 -->
## SDCI against the other models

| Requirement in the question | Answer |
| --- | --- |
| Private connectivity to several clouds, on demand, no equipment in a building | SDCI |
| Bandwidth that changes with projects or seasons | SDCI |
| Regional sites with only internet access, and a private path over long distances | SDCI, with a gateway near each region |
| 100 Gbps from one data center to one cloud, for years | Own port in a colocation building (chapter 12) |
| Existing any-to-any MPLS VPN, routing managed by the carrier | MPLS provider (chapter 12) |
| Lowest cost, variable latency accepted | IPsec or SD-WAN over the internet (chapter 11) |

<!-- section: key-points -->
## Key points

- SDCI sells the middle mile: a private backbone between PoPs and cloud edges, ordered in software.
- Port: physical entry. Virtual cross-connect: Layer 2 connection. Virtual edge: your router. Cloud router: the provider's routing service.
- An interconnect gateway is a Catalyst 8000V in a Megaport or Equinix PoP, close to the branches. A cloud gateway is inside the cloud.
- AWS: Megaport hosted VIFs are private or public only, so a transit virtual interface needs a hosted connection; Equinix supports hosted connections only. Azure: always a redundant pair.
- The key of the circuit or attachment comes from the cloud provider.
- Private isn't encrypted: for encryption up to the cloud, extend the fabric to a cloud gateway, and prefer the interconnect by policy.
