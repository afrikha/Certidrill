Cloud OnRamp is the family of Cisco Catalyst SD-WAN features that extends the overlay toward applications that no longer live in your data center. Objective 1.3 lists four of them: SaaS, IaaS, Colocation and Multicloud (Cloud and Interconnect). For each one, the exam asks the same questions: what problem it solves, where the WAN Edge routers sit, what SD-WAN Manager automates, and which prerequisites or restrictions break it. The current Cloud OnRamp guide (Release 26.x and later) documents SaaS and Multicloud. IaaS and Colocation no longer have a chapter in it, so this chapter describes IaaS from the Cisco IOS XE Release 17.x Cloud OnRamp guide, and Colocation from its own solution guide, Release 20.10.1, the most recent ones that cover them.

<!-- section: cor-family | objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4 -->
## Four Cloud OnRamp features at a glance

| Feature | Problem it solves | Where the SD-WAN routers sit | Current status |
| --- | --- | --- | --- |
| Cloud OnRamp for SaaS (formerly CloudExpress service) | Picks the best-performing path from a site to a SaaS application (Microsoft 365, Webex, Salesforce and others) | Existing branch and gateway routers; nothing is deployed in the cloud | In the 26.x guide |
| Cloud OnRamp for IaaS | Extends the overlay into public-cloud VPCs and VNets | A transit VPC or VNet with redundant pairs of virtual routers | Only in the 17.x guide; replaced by Multicloud |
| Cloud OnRamp for Colocation | Moves routing and security services to a colocation facility close to the branches | A cluster of Cloud Services Platform (CSP) 5000 devices and Catalyst switches | Described in the Colocation solution guide, Release 20.10.1; CSP 5000 is end-of-sale |
| Cloud OnRamp for Multicloud | Automates cloud gateways in AWS, Azure and Google Cloud (Cloud) and virtual routers in a provider fabric such as Megaport or Equinix (Interconnect) | Catalyst 8000V instances deployed by SD-WAN Manager | In the 26.x guide |

> **Exam tip.** SaaS optimizes the path to applications you do not host. IaaS and Multicloud extend the fabric into infrastructure you rent. Colocation moves your own service chains to a third-party facility. Classify the scenario first, then pick the feature.

<!-- section: saas-model | objectives: 1.3.1 -->
## Cloud OnRamp for SaaS: scenarios and path selection

Cloud OnRamp for SaaS measures the performance of every possible exit toward a SaaS application and steers the application's traffic to the best one. The guide describes three deployment scenarios:

| Scenario | How the site reaches the SaaS application |
| --- | --- |
| Direct internet access (DIA) at the branch | Through its own local internet circuits |
| Through a gateway site | The branch (client site) has no usable DIA; its SaaS traffic crosses the overlay to a gateway site that has internet access |
| Hybrid | The site uses its local DIA circuits and gateway sites, whichever path performs best |

How the best path is chosen:

- **Path probing** runs for every enabled application on every possible exit.
- For Microsoft 365, the router can also use **Application Response Time (ART)** metrics and **Microsoft telemetry**, if you enable them. Microsoft 365 traffic is split into the Microsoft categories Optimize, Allow and Default, and you choose which categories Cloud OnRamp acts on (Optimize only, Optimize and Allow, or all). This requires the SD-AVC Cloud Connector.
- A **vQoE score** is shown per path for monitoring. It is not a threshold that you configure for failover.
- A DIA exit is considered unavailable when probes fail, for example when more than 90 percent of the probe packets are lost. If no local DIA path is usable, and no gateway exit is configured for the application, the traffic follows the path set by the other routing features of the site.
- **Load balancing** can spread an application across up to three DIA interfaces whose loss and latency stay within the deltas you configure.

Probe-based failure detection takes 2 to 4 minutes. For faster failover, attach a DIA tracker to the interface. A tracker can be tied to a gateway site only over VPN 0. A **data prefix exclusion list** keeps chosen destinations out of Cloud OnRamp, for example an on-premises SharePoint server that shares a Microsoft 365 domain name.

> **Exam trap.** A gateway site is not a cloud router. It is an ordinary SD-WAN site with good internet access that other sites reach through the overlay. Nothing is deployed in the SaaS provider's network.

<!-- section: saas-config | objectives: 1.3.1 -->
## Cloud OnRamp for SaaS: prerequisites, configuration and monitoring

Prerequisites for IOS XE Catalyst SD-WAN devices:

- WAN Edge routers run IOS XE Catalyst SD-WAN Release 17.3.1a or later, in SD-WAN Manager mode (managed by SD-WAN Manager, not by CLI).
- All SD-WAN Controllers are in SD-WAN Manager mode.
- Cloud OnRamp for SaaS is enabled under Administration > Settings. It is enabled by default from SD-WAN Manager Release 20.13.1.

Configuration has two generations:

| Release of SD-WAN Manager | Configuration method |
| --- | --- |
| 20.3.1 to 20.14.x | Centralized policy: an application-aware routing policy whose match is `cloud-saas-app-list` and whose action is `cloud-saas`, in an active centralized policy |
| 20.15.1 and later | Workflow (Workflows > Workflow Library > Cloud OnRamp for SaaS) and policy groups (Configuration > Policy Groups > Application Priority & SLA), with the actions Cloud Monitoring and Cloud SLA; 14 default cloud application lists |

Since 17.18.1a / 20.18.1 you can also define your own applications with user-defined probe endpoints (up to 8 applications per list and 8 user-defined lists).

Restrictions that appear in scenario questions:

- Not supported on VLAN or cellular TLOC interfaces; loopback and dialer TLOCs are supported from 17.13.1a.
- A DNS server reached through the SD-WAN tunnel is not supported.
- From 17.8.1a, Cloud OnRamp for SaaS does not handle ICMP traffic.
- A `redirect-dns` data policy overrides the DNS redirection that Cloud OnRamp performs.
- With UTD on the path, DNS responses can be dropped over a SIG, SSE or service-VPN gateway; add a rule that lets DNS bypass UTD.
- Webex needs a default route in the service VPN, and SD-WAN Manager must reach `info.net-int.infra.webex.com`.

Verify on the router. This layout is from the Cloud OnRamp guide:

```text
Edge1# show sdwan cloudexpress local-exits
VPN  APPLICATION  INTERFACE      LATENCY  LOSS
----------------------------------------------------------------------
1    office365    Tunnel100015   10       0
```

```text
Edge1# show sdwan cloudexpress gateway-exits
                                              LOCAL   REMOTE
VPN  APPLICATION  GATEWAY IP     LATENCY  LOSS  COLOR   COLOR
-------------------------------------------------------------------------------------
1    salesforce   192.0.2.14     72       2     lte     lte
```

`show sdwan cloudexpress applications` lists, per application, the exit type in use (local or gateway), and `show sdwan cloudexpress load-balance applications` shows load balancing. In SD-WAN Manager, the same data is under Monitor > Devices > Real Time (CloudExpress Applications, Gateway Exits, Local Exits).

> **Exam trap.** The CLI keyword is still `cloudexpress`, the old name of the feature. A command such as `show sdwan cloud-onramp saas` does not exist.

<!-- section: iaas | objectives: 1.3.2 -->
## Cloud OnRamp for IaaS (17.x guide)

The Cisco Catalyst SD-WAN Cloud OnRamp Configuration Guide, Cisco IOS XE Release 17.x, describes Cloud OnRamp for IaaS as follows. SD-WAN Manager builds a **transit VPC** (AWS) or **transit VNet** (Azure) that holds redundant pairs of Cisco CSR 1000v virtual routers. The routers join the overlay like any WAN Edge. SD-WAN Manager then discovers the **host VPCs** that hold the workloads and maps them to the transit, or unmaps them.

| Item | IaaS (17.x guide) |
| --- | --- |
| Cloud routers | Pairs of CSR 1000v in a transit VPC or VNet (on AWS, two or four pairs) |
| Prerequisites | SD-WAN Manager with internet access, DNS and NTP; AWS API keys and a subscription to the router image |
| AWS resource needs (per the guide) | 1 VPC, 6 Elastic IP addresses per router pair, 1 virtual private gateway per host VPC, 4 VPN connections per host VPC |

The guide's Azure chapter contrasts the two Azure designs: IaaS uses a transit VNet with CSR 1000v routers, while Cloud OnRamp for Multicloud places Catalyst 8000V routers in an Azure Virtual WAN hub (vHub). Multicloud is the current design; treat IaaS as its predecessor. When a question asks how the fabric reaches IaaS workloads today, think of the cloud gateways that Cloud OnRamp for Multicloud creates in AWS, Azure and Google Cloud.

<!-- section: colocation | objectives: 1.3.3 -->
## Cloud OnRamp for Colocation (20.10.1 guide)

Cloud OnRamp for Colocation regionalizes routing and security. Virtual network functions (VNFs) such as routers and firewalls run in a colocation facility close to the branches and the cloud providers, instead of in a distant data center.

| Element | Description from the 20.10.1 solution guide |
| --- | --- |
| Cluster | 2 to 8 Cloud Services Platform (CSP) 5000 devices plus two Catalyst 9500 switches (9500-40X or 9500-48Y4C) |
| Cluster templates | Small (2 CSP), Medium (4), Large (6), X-Large (8) |
| Software | NFVIS runs on each CSP; Cisco Colo Manager runs on the cluster |
| Service group | One or more service chains of VNFs, with VLAN handoff to the branch and cloud sides; it is attached to a cluster after the cluster is active |
| High availability | Per VNF only, when the VNF has its own standby; none at the level of the service chain. When a CSP device fails, SD-WAN Manager sends an alert, and the operator creates the lost service chains again on another CSP device |

The CSP 5000 reached end-of-sale on December 15, 2023, and its last date of support is December 31, 2028. The end-of-life notice names no replacement product.

> **Exam trap.** Colocation does not host the control components. It hosts service chains of VNFs that branch traffic crosses. The SD-WAN Manager, Validators and Controllers stay where they were.

<!-- section: multicloud-cloud | objectives: 1.3.4 -->
## Cloud OnRamp for Multicloud: cloud gateways

Since 17.16.1a / 20.16.1, one dashboard at Configuration > Cloud OnRamp for Multicloud covers both Cloud and Interconnect. The workflow follows the same order for every provider:

1. Associate the cloud **accounts** (for AWS, keys or an IAM role; an IAM role only works when SD-WAN Manager itself runs in AWS).
2. Set the **global settings**, defined once and reused across regions (for example the router image and instance size).
3. **Discover and tag** the host VPCs or VNets.
4. Create the **cloud gateway**.
5. Map service VPNs to tags in the **connectivity** (intent) matrix.
6. Run an **audit** to compare the intent with what exists in the cloud.

| Provider | What the cloud gateway is |
| --- | --- |
| AWS | A transit VPC with two Catalyst 8000V routers attached to an AWS Transit Gateway; one cloud gateway per region; AWS Cloud WAN is also supported |
| Azure | Two Catalyst 8000V routers deployed as a network virtual appliance in an Azure Virtual WAN hub |
| Google Cloud | Catalyst 8000V cloud gateways created in Google Cloud from the same workflow (account, global settings, tags, gateway) |

AWS details that matter:

- Tags use the key `Cisco-SDWAN-key`. The Intra-Tag Communication setting controls traffic between VPCs that share a tag.
- With VPN-based Transit Gateway attachments, each gateway router builds two IPsec tunnels, so the gateway has four tunnels of about 1.5 Gbps each.
- Mapping can take 40 to 60 minutes. VPCs with overlapping CIDRs cannot be mapped.
- AWS limits a VPN connection to 1000 routes.

**Branch Connect** builds IPsec tunnels with BGP directly from branch routers to the AWS Transit Gateway. It only works with devices configured by feature templates.

> **Exam trap.** Only one cloud gateway can exist per AWS region. A design that needs a second gateway in the same region does not fit Cloud OnRamp for Multicloud on AWS.

<!-- section: multicloud-interconnect | objectives: 1.3.4 -->
## Cloud OnRamp for Multicloud: Interconnect

Catalyst SD-WAN Cloud Interconnect (SDCI) uses a provider fabric, Megaport or Equinix, as a private, high-availability backbone. SD-WAN Manager deploys a Catalyst 8000V as an **Interconnect Gateway** in a provider location (Megaport calls this virtual router an MVE). Layer 2 connections across the fabric are virtual cross-connects (VXCs). The SD-WAN fabric is the overlay and the provider fabric is the underlay.

| Connection type | Examples |
| --- | --- |
| To a cloud provider | AWS Direct Connect (hosted VIF, hosted connection, transit), Azure ExpressRoute (Microsoft or private peering), Google Cloud Partner Interconnect |
| Site-to-site | Between two Interconnect Gateways, for short-haul (same region) or long-haul (between regions) links |

Prerequisites: a provider account (for example a Megaport account), Catalyst 8000V UUIDs available in SD-WAN Manager, internet access from SD-WAN Manager, and a public BGP ASN and public IP addresses when you build public peering. SD-WAN Manager runs one operation per interconnect location at a time.

> **Exam tip.** "Private, predictable path between branches in two continents, or from a region to a cloud provider, without buying circuits" points to Cloud Interconnect. "Automate the cloud-side router and the Transit Gateway or vHub attachment" points to the Multicloud cloud gateway.

<!-- section: key-points -->
## Key points

- SaaS: three scenarios (DIA, gateway, hybrid); path probing for every application, plus ART and Microsoft telemetry for Microsoft 365; up to three DIA interfaces load-balanced; CLI keyword `cloudexpress`.
- SaaS configuration: centralized AAR policy up to 20.14.x, workflow and policy groups from 20.15.1; probe failover takes 2 to 4 minutes, a tracker is faster.
- IaaS (17.x guide): transit VPC or VNet with CSR 1000v pairs mapping host VPCs; superseded by Multicloud.
- Colocation (20.10.1 guide): cluster of 2 to 8 CSP 5000 plus two Catalyst 9500, NFVIS, service chains; CSP 5000 end-of-sale.
- Multicloud: accounts, settings, tags, gateway, intent mapping, audit; one AWS gateway per region; Azure gateway in the vHub; Interconnect Gateways in Megaport or Equinix.
