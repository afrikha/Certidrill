Cloud OnRamp for Multicloud extends the Catalyst SD-WAN fabric into AWS, Azure and Google Cloud over ordinary internet circuits. SD-WAN Manager deploys Catalyst 8000V routers in the cloud, connects them to the provider's network hub, and maps your service VPNs to the virtual networks. Chapter 11 explains when to choose this model. This chapter configures it: the workflow common to the three clouds, a table of what differs, then the details of each cloud. The interconnect side of the same menu is in chapter 13, the diagnosis in chapter 55.

The chapter follows the guide for Releases 26.x and later. The single dashboard described here dates from IOS XE Catalyst SD-WAN 17.16.1a and SD-WAN Manager 20.16.1.

<!-- section: path-and-objects | objectives: 4.1.1 -->
## Path of a packet and vocabulary

A branch host sends a packet to a workload. The packet enters the service VPN on the branch router, crosses the internet in an SD-WAN tunnel, and leaves the tunnel on a cloud router. That router hands it to the provider's hub, which delivers it.

| Object | Meaning |
| --- | --- |
| Cloud gateway | The Catalyst 8000V routers, plus their attachment to the provider's hub, in one region |
| Host network | A VPC or VNet that holds workloads. No Catalyst 8000V is deployed in it |
| Tag | A name given to one or more host networks, which are then handled as one unit |
| Intent | The connectivity that you ask for: which VPN reaches which tag |
| Mapping | The realization of the intent in the cloud |

The cloud routers are ordinary members of the fabric. They need an identity (a chassis number from the list in SD-WAN Manager), a site, a system IP and a TLOC color, like any branch router. The policies of chapters 44 to 46 can then use the cloud site as a source or destination.

<!-- section: common-workflow | objectives: 4.1.1 -->
## The workflow common to the three clouds

Everything starts at **Configuration > Cloud OnRamp for Multicloud**. The guide recommends this order:

1. **Add accounts.** SD-WAN Manager needs credentials to call the provider's API. An account can be used for cloud gateways, or only to discover host networks.
2. **Add global settings**, once per provider: software image, instance size, IP subnet pool and BGP numbers. Every gateway inherits them.
3. **Add tags.** SD-WAN Manager lists the VPCs or VNets that it discovers in the accounts, and you group them.
4. **Add the cloud gateway.** Choose the account, the region, the site and the chassis numbers, then deploy.
5. **Create the cloud connections.** In a matrix of VPNs and tags, select the cells that must communicate.
6. **Audit**, to compare what SD-WAN Manager wants with what exists in the cloud.

Before you start, check these prerequisites:

- SD-WAN Manager reaches the internet and the provider's API.
- The cloud account is subscribed to the Catalyst 8000V image in the marketplace (AWS, Azure) and has the required rights.
- At least **two free Catalyst 8000V** entries exist in SD-WAN Manager.

A cloud gateway and an interconnect gateway must use the same configuration method, either templates or configuration groups. A configuration group created by the multicloud workflow can't be edited outside it.

> **Exam tip.** The order of steps 4 and 5 is flexible. You can define an intent for a region that has no gateway yet: SD-WAN Manager keeps it and realizes it when the gateway exists. Blue isn't an error.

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

Plan the numbers before the first deployment: the subnet pool and the BGP numbers can't be changed once gateways use them. On AWS, the offset plus 30 gives the ASN of the Catalyst 8000V routers: an offset of 64830 gives 64860. The numbers below it belong to the transit gateways.

None of the three supports IPv6 host networks through a cloud gateway.

> **Exam trap.** In Azure there is no transit VNet and no router in your own virtual networks. The Catalyst 8000V routers run in the virtual hub, which Microsoft manages. A transit VNet belongs to Cloud OnRamp for IaaS, the feature that Multicloud replaces.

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
- In a region, SD-WAN Manager creates the transit gateway, or uses an existing one from Releases 17.18.1a and 20.18.1. An existing transit gateway needs an ASN different from that of the routers.
- **Intra-tag communication** allows or denies traffic between VPCs that share a tag. It can't be changed when gateways and tagged VPCs already exist.
- The default route is added only to the main route table of the VPC, and only if this table has none.
- AWS allows 1,000 routes on a VPN connection. Summarize the branch prefixes if you approach this number.
- An IAM role works only when the control components run in AWS. Elsewhere, use an API key.

With **Branch Connect**, the branch router builds the tunnels to the transit gateway itself. After creating the gateway, you attach sites: you choose a circuit color, the sites and the number of tunnels, 1 to 8, about 2.5 Gbps each. Accelerated VPN is an option. Two conditions often decide a question: the branch must be configured by **feature templates**, and two WAN interfaces of a branch can't have the same color.

> **Exam trap.** With Branch Connect, IPsec goes from the branch to the AWS transit gateway and no router of the fabric runs in AWS. A requirement such as "apply our application policies in the cloud router" excludes it.

<!-- section: azure-gateways | objectives: 4.1.1 -->
## Azure: routers inside the virtual hub

SD-WAN Manager creates or discovers the resource group, the Virtual WAN and the virtual hub, then deploys the routers in the hub. To reuse a hub made in the Azure portal, give the cloud gateway the exact name of that hub. The deployment can take 40 minutes.

- **SKU scale** sets the size: values 2, 4, 10 and 20 use two routers, 40 uses three, 60 uses four and 80 uses five. Changing it interrupts traffic for a few minutes.
- **The tunnel color isn't set automatically.** Set the color of the WAN interface of the cloud gateway by hand, to match the branch routers.
- **Inbound ports are closed** by default, except those of Catalyst SD-WAN. To open another port, add a security rule for a source of /30 to /32. It lasts two hours.
- **No segmentation in the hub.** Two VPNs mapped to the same tags must not have overlapping addresses.
- **Advertise default route** is off by default. When you turn it on, the internet traffic of the VNets goes through the SD-WAN branches.
- VNets in different regions that share a tag communicate from hub to hub, if the hubs belong to the same Virtual WAN.

The solution type **vHub with VPN** creates a native VPN gateway in the hub instead of routers. It serves routers in autonomous mode that SD-WAN Manager manages (SD-Routing). A region can't have both types.

When a region has several hubs, each VNet is attached automatically to one of them. **Rebalance VNets** redistributes them, and can disrupt traffic.

<!-- section: google-gateways | objectives: 4.1.1 -->
## Google Cloud: site-to-cloud and site-to-site

The first gateway creates the three reserved VPCs. The site-to-cloud VPC carries the traffic between branches and workloads. The site-to-site VPC serves an option, site-to-site communication: branches in different regions cross Google's network instead of the internet.

- Site-to-site needs a **centralized control policy** that steers the traffic, and the color `private1` is reserved for it.
- **Network service tier**: PREMIUM uses Google's global network; STANDARD costs less. A change applies only to new gateways.
- Only **one service VPN** can be mapped to a given set of tags. One VPN can be mapped to several tags.
- Tag-to-tag connectivity uses VPC peering, with a default limit of 25 peerings.
- Gateway names are in lowercase, and the APIs (Compute, Billing, Network Connectivity) must be enabled in the project.
- Routes that a workload VPC learns dynamically aren't advertised to the Catalyst 8000V routers, so the branches don't see them.

> **Exam trap.** On Google Cloud, "map VPN 10 and VPN 20 to the same tag" fails by design. On AWS and Azure, the documented obstacle is different: overlapping addresses between the VPNs.

<!-- section: intent-and-audit | objectives: 4.1.1 -->
## Mapping, status colors and audit

The connectivity matrix has VPNs and tags as sources and destinations. A VPN-to-tag cell gives branches access to workloads; a tag-to-tag cell connects groups of host networks.

| Color of a cell | Meaning |
| --- | --- |
| Blank | Can be edited |
| Grey | Defined by the system |
| Blue | Intent defined, not realized yet |
| Green | Intent realized |
| Orange | Partially realized |
| Red | Realized with errors |

A red cell often comes from the address plan: host networks with overlapping CIDR blocks can't be mapped to each other. On AWS, each VPC also needs at least one subnet. Operations are slow: allow 40 to 60 minutes on AWS before you suspect a fault.

A tag marked for interconnect connections can't be used in this matrix.

**Audit.** You can run it on demand, or every two hours with the periodic audit. **Auto-correct** repairs what can be repaired.

| Finding | Repair |
| --- | --- |
| Missing VPC attachment (AWS), missing peering or Cloud Router (Google Cloud) | The audit can recreate it |
| Transit gateway or Catalyst 8000V missing (AWS) | Not repairable: create the gateway again |
| Expired credentials | Update the account |

On AWS, the repair deletes and recreates attachments, which can disrupt traffic. It also removes the attachments that someone made outside this workflow. When new and existing transit gateways are used together, the guide recommends turning audit and auto-correct off.

<!-- section: key-points -->
## Key points

- Same workflow everywhere: accounts, global settings, tags, cloud gateway, connections, audit.
- An intent can exist before the gateway. Blue means waiting, green realized, red errors.
- AWS: two routers in a transit VPC, attached by IPsec or GRE to a transit gateway or Cloud WAN; one gateway per region.
- Branch Connect: no router in AWS; feature templates only.
- Azure: two to five routers inside the virtual hub, eBGP with the hub, color set by hand, default route off by default.
- Google Cloud: two to eight routers, three reserved VPCs, one VPN per set of tags, optional site-to-site over Google's network.
- Plan the subnet pool and BGP numbers before the first gateway.
- Audit repairs attachments, not deleted gateways, and can remove attachments made by hand.
