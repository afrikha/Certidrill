Cloud OnRamp for Multicloud extends the Catalyst SD-WAN fabric into AWS, Azure and Google Cloud over ordinary internet circuits. SD-WAN Manager deploys Catalyst 8000V routers in the cloud, connects them to the provider's network hub, and maps your service VPNs to the virtual networks. Chapter 11 explains when to choose this model, and this chapter configures it. The interconnect side of the same menu is in chapter 13, the diagnosis in chapter 55.

The single dashboard described here dates from IOS XE Catalyst SD-WAN 17.16.1a and SD-WAN Manager 20.16.1.

<!-- section: path-and-objects | objectives: 4.1.1 -->
## Path of a packet and vocabulary

A packet from a branch enters the service VPN on the branch router, crosses the internet in an SD-WAN tunnel, and leaves the tunnel on a cloud router. That router hands it to the provider's hub, which delivers it.

| Object | Meaning |
| --- | --- |
| Cloud gateway | The Catalyst 8000V routers, plus their attachment to the provider's hub, in one region |
| Host network | A VPC or VNet that holds workloads. No Catalyst 8000V is deployed in it |
| Tag | A name given to one or more host networks, which are then handled as one unit |
| Intent | The connectivity that you ask for: which VPN reaches which tag |
| Mapping | The realization of the intent in the cloud |

The cloud routers are ordinary members of the fabric, with a chassis number, a site, a system IP and a TLOC color. Policies (chapters 44 to 46) can then refer to the cloud site.

<!-- section: common-workflow | objectives: 4.1.1 -->
## The workflow common to the three clouds

Everything starts at **Configuration > Cloud OnRamp for Multicloud**. The guide recommends this order:

1. **Add accounts.** SD-WAN Manager needs credentials to call the provider's API. An account can be used for cloud gateways, or only to discover host networks.
2. **Add global settings**, once per provider: software image, instance size, IP subnet pool and BGP numbers. Every gateway inherits them.
3. **Add tags.** SD-WAN Manager lists the VPCs or VNets that it discovers in the accounts, and you group them.
4. **Add the cloud gateway.** Choose the account, the region, the site and the chassis numbers, then deploy.
5. **Create the cloud connections.** In a matrix of VPNs and tags, select the cells that must communicate.
6. **Audit**, to compare what SD-WAN Manager wants with what exists in the cloud.

Prerequisites:

- SD-WAN Manager reaches the internet and the provider's API.
- The cloud account is subscribed to the Catalyst 8000V image in the marketplace (AWS, Azure) and has the required rights.
- At least **two free Catalyst 8000V** entries exist in SD-WAN Manager. On AWS, they need the same license type and, if you use templates, a template attached to both.

A configuration group created by the multicloud workflow can't be edited outside it and, on AWS and Google Cloud, serves one cloud gateway only. When you connect cloud gateways to interconnect gateways (chapter 13), both kinds must use the same method, templates or configuration groups. From Manager 20.15.1, an AWS cloud gateway created in the interconnect (SDCI) workflow can't use configuration groups.

> **Exam tip.** The order of steps 4 and 5 is flexible. You can define an intent for a region without a gateway: SD-WAN Manager realizes it when the gateway exists.

<!-- section: three-clouds | objectives: 4.1.1 -->
## What differs between the three clouds

| | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Credentials | API key and secret, or an IAM role | Tenant ID, subscription ID, client ID and secret | Credential file (private key) of a service account |
| Where the routers sit | A transit VPC | Inside a Virtual WAN hub, as a network virtual appliance | Instances attached to three reserved VPCs: WAN, site-to-site and site-to-cloud |
| Number of routers | 2 | 2, or 3 to 5 with the largest SKU scales | 2 to 8 |
| Provider's hub | Transit gateway or Cloud WAN | Virtual hub | Network Connectivity Center hubs and Cloud Routers |
| Routers to hub | IPsec, or GRE with a Connect-based gateway | eBGP with the virtual hub | BGP with the Cloud Routers |
| Gateways per region | 1 | 1 per virtual hub, up to 8 hubs | 1 |
| IP subnet pool | /16 to /24 | /16 to /24, one /24 per hub | /16 to /21 |
| BGP numbers | Offset from 64520 to 65500, a multiple of 10 | One ASN for the gateways | Offset; 10 numbers reserved |
| Default route option | In the VPC route table, on by default | Toward the virtual hub, off by default | |

Plan before the first deployment: the subnet pool, the BGP numbers and the AWS default route option can't be changed once a gateway exists. On AWS, the offset plus 30 gives the ASN of the Catalyst 8000V routers: an offset of 64830 gives 64860. The first 30 numbers are reserved for the transit gateways.

None of the three supports IPv6 host networks through a cloud gateway.

> **Exam trap.** In Azure, the Catalyst 8000V routers run in the virtual hub, which Microsoft manages. A transit VNet belongs to Cloud OnRamp for IaaS, the feature that Multicloud replaces.

<!-- section: aws-gateways | objectives: 4.1.1 -->
## AWS: five types of gateway

The global setting **Cloud gateway solution** decides how traffic reaches the AWS hub:

| Solution | Routers in AWS | Attachment to the hub |
| --- | --- | --- |
| Transit Gateway, VPN-based | Two, in a transit VPC | Four IPsec tunnels, two per router, about 6 Gbps in total |
| Transit Gateway, Connect-based | Two, in a transit VPC | GRE; up to four tunnels per connection, up to 5 Gbps each |
| Transit Gateway, Branch Connect | None | IPsec with BGP from the branch router itself |
| Cloud WAN, VPN-based | Two, in a transit VPC | IPsec |
| Cloud WAN, Connect-based | Two, in a transit VPC | GRE |

Rules to remember:

- Types can't be combined. Delete the VPN-based gateways before you create Connect-based ones.
- From Releases 17.18.1a and 20.18.1, you can use an existing transit gateway. It needs an ASN different from that of the routers, auto accept of shared attachments, no default route table association or propagation, a registration in a global network and a transit gateway route table. You then connect the VPCs in the AWS portal. **Connect later** creates the routers without a transit gateway.
- Pay-as-you-go licenses are supported only with the VPN-based and Connect-based transit gateway solutions.
- A new tunnel count in the global settings doesn't change existing gateways: edit each gateway.
- **Intra-tag communication** allows or denies traffic between VPCs that share a tag. It can't be changed when gateways and tagged VPCs already exist.
- The default route is added only to the main route table of the VPC, and only if this table has none.
- AWS allows 1,000 routes on a VPN connection: summarize the branch prefixes.
- An IAM role works only when the control components run in AWS.

With **Branch Connect**, the branch router builds the tunnels to the transit gateway itself. After creating the gateway, you attach sites with a circuit color and 1 to 8 tunnels, about 2.5 Gbps each. Each service VPN is one VPN attachment. The branch must be configured by **feature templates**, and two of its WAN interfaces can't have the same color. Detach all the sites before you delete the gateway.

> **Exam trap.** With Branch Connect, no router of the fabric runs in AWS. A requirement such as "apply our application policies in the cloud router" excludes it.

<!-- section: azure-gateways | objectives: 4.1.1 -->
## Azure: routers inside the virtual hub

SD-WAN Manager creates or discovers the resource group, the Virtual WAN and the virtual hub, then deploys the routers in the hub. To reuse a hub made in the Azure portal, give the cloud gateway the exact name of that hub.

- **SKU scale** sets the size: values 2, 4, 10 and 20 use two routers, 40 uses three, 60 uses four and 80 uses five. Changing it interrupts traffic for a few minutes.
- **The tunnel color isn't set automatically.** Set it by hand on the WAN interface of the cloud gateway, to match the branch routers.
- **Inbound ports are closed**, except those of Catalyst SD-WAN. To open one for two hours, add a security rule for a source of /30 to /32.
- **No segmentation in the hub.** Two VPNs mapped to the same tags must not have overlapping addresses.
- **Advertise default route** is off by default. When you turn it on, the internet traffic of the VNets goes through the SD-WAN branches. In the other direction, a branch that sends its internet traffic to a secured hub must not have a static default route.
- VNets in different regions that share a tag communicate from hub to hub, if the hubs belong to the same Virtual WAN.

The solution type **vHub with VPN** creates a native VPN gateway in the hub instead of routers, for routers in autonomous mode (SD-Routing). A region can't have both types.

When a region has several hubs, a tag set to **Auto** lets SD-WAN Manager choose the gateway of each VNet; a tag can also name one gateway. **Rebalance VNets** moves only the Auto VNets, and can disrupt traffic.

<!-- section: google-gateways | objectives: 4.1.1 -->
## Google Cloud: site-to-cloud and site-to-site

The first gateway creates the three reserved VPCs. The site-to-cloud VPC carries the traffic between branches and workloads. The site-to-site VPC serves an option: branches in different regions cross Google's network instead of the internet.

- Site-to-site needs a **centralized control policy** that steers the traffic, and the color `private1` is reserved for it. If the tunnel over Google's network fails, the traffic is dropped.
- **Network service tier**: PREMIUM uses Google's global network; STANDARD costs less.
- The settings of an existing gateway **can't be edited**. Choose the tier, the number of routers and their common instance type at creation. The routers are spread over two or more zones.
- Only **one service VPN** can be mapped to a given set of tags. One VPN can be mapped to several tags.
- Tag-to-tag connectivity uses VPC peering, with a default limit of 25 peerings.
- Gateway names are in lowercase, and the APIs (Compute, Billing, Network Connectivity) must be enabled in the project.
- Routes that a workload VPC learns dynamically aren't advertised to the branches.

> **Exam trap.** On Google Cloud, "map VPN 10 and VPN 20 to the same tag" fails by design. On AWS and Azure, the obstacle is overlapping addresses between the VPNs.

<!-- section: intent-and-audit | objectives: 4.1.1 -->
## Mapping, status colors and audit

In the connectivity matrix, a VPN-to-tag cell gives branches access to workloads; a tag-to-tag cell connects groups of host networks.

| Color of a cell | Meaning |
| --- | --- |
| Blank | Can be edited |
| Grey | Defined by the system |
| Blue | Intent defined, not realized yet |
| Green | Intent realized |
| Orange | Partially realized |
| Red | Realized with errors |

Host networks with overlapping CIDR blocks can't be mapped to each other. On AWS, each VPC also needs at least one subnet, and a mapping can take 40 to 60 minutes.

A tag marked for interconnect connections can't be used in this matrix.

**Audit.** Run it on demand, or every two hours with the periodic audit. **Auto-correct** repairs what it can.

| Finding | Repair |
| --- | --- |
| Missing VPC attachment (AWS), missing peering or Cloud Router (Google Cloud) | The audit can recreate it |
| Transit gateway or Catalyst 8000V missing (AWS) | None: create the cloud gateway again |
| Expired credentials | Update the account |

On AWS, the repair deletes and recreates attachments, which disrupts traffic. It also removes the attachments made outside this workflow. With both new and existing transit gateways, the guide recommends turning audit and auto-correct off.

<!-- section: key-points -->
## Key points

- An intent can exist before the gateway: the cell stays blue.
- AWS: two routers in a transit VPC, attached by IPsec or GRE to a transit gateway or Cloud WAN; one gateway per region.
- Branch Connect: no router in AWS; feature templates only.
- Azure: two to five routers inside the virtual hub, eBGP with the hub, color set by hand, default route off by default.
- Google Cloud: two to eight routers, three reserved VPCs, one VPN per set of tags; an existing gateway can't be edited.
- Audit repairs attachments, not deleted gateways, and removes attachments made by hand.
