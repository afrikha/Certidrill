Moving an application to the cloud moves the far end of your WAN. The designer must decide how each site reaches it, what is guaranteed on the way, who encrypts, and who repairs. The service model (IaaS, PaaS or SaaS) decides how much network you still design. SD-WAN is covered in chapters 34 and 35, failover in chapter 33.

<!-- section: requirements-first | objectives: 5.5.1 -->
## Questions that select the connection

1. **Where are the users?** In branches, in one data center, or at home.
2. **What must be guaranteed?** Bandwidth, delay and loss under contract, or best effort.
3. **How much data leaves the cloud?** Providers charge outbound volume, and the rate differs between the Internet and private connections. [ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction), for example, has a metered plan, with free inbound data, and an unlimited one: the outbound volume decides.
4. **How soon, and for how long?** A VPN takes hours; a physical port with its fiber takes weeks or months.
5. **Must it be encrypted, and by whom?** Private does not mean encrypted.
6. **One cloud or several?**

Private options exchange routes with the cloud over BGP, run by you or by your carrier, so the design also includes prefixes, filters and a preferred path in both directions. The cloud chooses the return path by the [longest prefix](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html) first; for the same prefix, Azure prefers [ExpressRoute to a VPN](https://learn.microsoft.com/en-us/azure/expressroute/use-s2s-vpn-as-backup-for-expressroute-privatepeering). A summary on the private connection and longer prefixes on the backup VPN therefore bring the return traffic over the VPN.

<!-- section: connectivity-options | objectives: 5.5.1 -->
## Connectivity options compared

| Option | How it works | Strengths | Limits and failure modes |
|---|---|---|---|
| **Internet VPN** | IPsec from your routers to a cloud gateway | Quick, cheap, everywhere, encrypted | No guarantee of delay or loss; throughput bounded per tunnel |
| **Direct connect, dedicated** | Your router connects to a physical port of the provider in a colocation site | High capacity, stable delay, private | You need a circuit to that site; long lead time; one port is one failure domain |
| **Direct connect, through a partner** | A partner with ports in place sells a share, from 50 Mbit/s | No own port, smaller sizes, faster | Depends on the partner; excess traffic may be dropped |
| **MPLS direct connect** | Your MPLS VPN provider attaches the cloud to your VPN: it appears as another site | All branches reach it with no new equipment; same contract and QoS | Contract terms, slow changes, not encrypted, only the clouds the provider reaches |
| **Colocation hub** | Your own routers and firewalls in an exchange facility, cross-connected to several clouds | Full control, many clouds, short paths | Space, equipment and staff on site |
| **Software-defined interconnect** | Virtual router in the fabric of an interconnection provider, with virtual circuits to the clouds | Several clouds, bandwidth on demand, no hardware | Another provider and subscription; presence in your regions |

The names differ by provider: AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect. Microsoft's [ExpressRoute connectivity models](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-connectivity-models) show the generic choice: exchange colocation, point-to-point Ethernet, any-to-any IP VPN, or a direct port.

**Dedicated or partner?** On AWS a dedicated port comes in 1, 10, 100 or 400 Gbit/s, and its speed can't be changed later: you order a new one. The order of work is port request, authorization letter (LOA-CFA) for the cross-connect, virtual interface, BGP, test. A [hosted connection](https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html) starts at 50 Mbit/s, carries one virtual interface instead of up to 51, and is **policed** by AWS. Shape on your router to the purchased rate, or bursts are dropped.

> **Exam trap.** "MPLS direct connect" and "direct connect" answer different questions. The first adds the cloud to an existing any-to-any VPN: right for many branches. The second connects **one place** to the cloud: branches then cross that place first.

<!-- section: private-connection-traps | objectives: 5.5.1 -->
## What a private connection doesn't give you

**Encryption.** AWS, Microsoft and Google all document that traffic on their private connections is not encrypted by default.

| Method | Protects | Condition |
|---|---|---|
| MACsec | One physical link, from your router to the provider's port | Ports of your own: not AWS hosted connections, nor Azure circuits bought through a provider |
| IPsec over the private connection | The whole path between your router and the cloud gateway | Gateway throughput, smaller MTU |
| Application encryption (TLS) | The session itself | Every application must do it |

If a rule says "encrypted between every site and the cloud", MACsec at the exchange fails: the part between the branch and the exchange stays in clear text.

**High availability.** One connection, even with two links to the same location, stops when the location does. Critical workloads need two locations, ideally with separate paths (chapter 33).

**Unlimited routes.** Providers limit the number of prefixes they accept, and exceeding the limit **closes the BGP session**. The default is 100 per address family on an AWS private or transit interface, and 4,000 IPv4 prefixes on Azure private peering. Both can be raised (to 1,000 and 10,000). A summarization error on your side can therefore cut the cloud. Summarize and filter outbound, and monitor the count.

**Access to everything.** Virtual networks with private addresses and public cloud services use different attachments: private or transit interfaces versus public ones on AWS, private versus Microsoft peering on Azure. A design with only the first gives no access to a storage service on its public address. Microsoft recommends connecting its public peering to your DMZ, not to the core.

<!-- section: wan-integration | objectives: 5.5.1 -->
## Integrating the cloud with the WAN

| Pattern | Path of a branch user | Fits | Weakness |
|---|---|---|---|
| Backhaul through the data center | Branch, WAN, data center, cloud | Central inspection, few cloud flows | Extra delay, double use of the WAN link, the data center becomes a failure domain for the cloud |
| Regional hub | Branch, nearest colocation or interconnect hub, cloud | Several regions and clouds | Cost of the hubs |
| Cloud as a WAN site | Branch, WAN, cloud directly | IaaS used by all branches | Security inspection must exist in the cloud |
| Direct Internet access | Branch, Internet, SaaS | SaaS | Security at every branch or in a cloud service |

**Cloud OnRamp** is the family of Cisco Catalyst SD-WAN functions that automates the last three:

- **Cloud OnRamp for Multicloud** creates a *cloud gateway*, a redundant pair of virtual routers in the provider's region, and maps your segments to the cloud networks. The overlay, with its encryption and policy, reaches into the cloud over any transport, including the private connection.
- **The Interconnect function** places the virtual router in the fabric of a provider such as Megaport or Equinix, with private circuits to several clouds.
- **Cloud OnRamp for SaaS** deploys nothing in the cloud. It probes the exits of a site, local Internet or a gateway site, and sends each SaaS application through the best one.

The costs are virtual router instances, licenses and the platform itself. Cisco's [Azure guide](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html) notes that the Azure Virtual WAN hub does not support segmentation: end-to-end separation of two VPNs must be checked, not assumed.

In Cisco's [cloud-first case study](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/Cisco-Cloud-First-Case-Study-4Dachs-Consulting.html), the company needed guaranteed performance between clouds and freedom to change providers. The Internet failed the first need, long carrier contracts the second, and a colocation cage was judged too expensive. It chose a software-defined interconnect.

> **Exam tip.** Match the word in the stem: "SLA" excludes the Internet, "no long-term commitment" excludes carrier circuits, "no own equipment" excludes the colocation hub, "all branches, existing MPLS" points to MPLS direct connect.

<!-- section: service-models | objectives: 5.6.1 -->
## IaaS, PaaS and SaaS: who runs what

The reference definitions come from [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final).

| Layer | IaaS | PaaS | SaaS |
|---|---|---|---|
| Data, identities, access rights | You | You | You |
| Application | You | You (code), on the provider's platform | Provider; you configure it |
| Runtime, operating system | You | Provider | Provider |
| Virtual network, filters | You | Shared: you set the exposure | Provider |
| Servers, storage, physical network | Provider | Provider | Provider |

**You always keep data, identities and access policy.**

For the network designer, each model leaves a different job:

| | IaaS | PaaS | SaaS |
|---|---|---|---|
| What you design | Addressing, routing, segmentation, filtering, gateways: the cloud is a site of yours | Access to a service: public or private address, name resolution, allowed sources | Internet exit, path quality, identity |
| Natural connection | Private connection or VPN | Private attachment, or Internet with TLS | Internet, local exit |
| Typical fault | Address overlap with a branch; forgotten patching of the operating system | Assuming that private connectivity to IaaS also covers PaaS: it takes a [private endpoint](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview) in the virtual network, and names that resolve to its address, from the sites too | Backhauling traffic, or buying a private circuit for it |
| What you give up | Least | Operating system choice, some portability | Almost all control; you depend on the provider's roadmap |

Microsoft itself writes that Microsoft 365 was created to be reached over the Internet, and recommends ExpressRoute for it only in specific scenarios. Suspect a "private circuit for SaaS" option unless the stem gives a reason.

> **Exam trap.** The operating system decides many questions. "The team wants to install its own software on the operating system" means IaaS. "The team deploys code and refuses to patch servers" means PaaS. "The team only wants to use the application" means SaaS.

<!-- section: deployment-models | objectives: 5.6.1 -->
## Private, public and hybrid deployments

The deployment model says **for whom** the infrastructure runs; the service model says **what** is delivered. They combine freely.

| | Private | Public | Hybrid |
|---|---|---|---|
| Used by | One organization | Anyone, shared infrastructure | Two or more distinct clouds, bound together so that data and applications can move |
| Location | On your premises **or** at a third party | At the provider | Both |
| Meets | Strict control, special hardware, steady load | Variable load, speed, many regions | Regulated data kept in, elastic parts outside |
| Cost profile | Investment, capacity bought for the peak; cheaper above a break-even rate of use | Pay per use, outbound traffic | Both, plus the connection and the skills |
| Network consequence | Your own data center design | Entry point, security, outbound volume | The connection becomes **critical infrastructure** |

Often misread:

- *Private* is about exclusive use, not about location or ownership. A hosted cloud for one customer is private.
- A few servers and a SaaS subscription are not a hybrid cloud in the NIST sense.

In a hybrid design, look at the **split application**. If the front end is in the cloud and the database stays on premises, each user action may cross the connection many times. Forty sequential queries at 20 ms of round-trip time add 0.8 seconds. More bandwidth doesn't correct that; moving the tiers together does.

<!-- section: worked-example | objectives: 5.5.1, 5.6.1 -->
## Worked example: an insurance company

**Requirements.** 120 branches on one MPLS Layer 3 VPN, one data center.

1. The claims application needs its own operating system modules, moves to a public cloud, and is used by all branches with contractual bandwidth and delay.
2. Traffic is encrypted between each branch and the cloud, with company keys.
3. The loss of one cloud entry location must not stop claims.
4. The company places no equipment outside its own sites, and claims must not depend on the data center.
5. Mail moves to a hosted application that the company only configures.

**Service models.** Claims is IaaS, because of the operating system modules. Mail is SaaS.

| Option for claims | Verdict |
|---|---|
| IPsec over the Internet from each branch | Fails 1: no contractual delay |
| Two dedicated ports from the data center, with MACsec | Fails 4, and 2: branch to data center is not covered |
| Colocation hubs with company routers | Fails 4 |
| MPLS provider attaches the cloud at one location | Fails 2 and 3 |
| **MPLS provider attaches the cloud at two locations; SD-WAN overlay from the branches to a pair of virtual routers in the cloud** | Meets all |

**Mail** leaves through local Internet access at the branches, with a cloud security service, and Cloud OnRamp for SaaS chooses the exit.

**Costs and risks.** Two attachments, virtual routers and licenses, MTU reduced by IPsec, outbound volume. The branch prefixes must be summarized to stay below the provider's limit, and a failover between the two locations must be tested in both directions.

<!-- section: key-points -->
## Key points

- Internet VPN: quick to deploy and encrypted, no guarantee. Direct connect: private and stable, for one place. MPLS direct connect: the cloud as a site for all branches. Interconnect or colocation: several clouds.
- Private connections are not encrypted by default; MACsec covers one link, IPsec the path.
- Exceeding a provider's prefix limit closes the BGP session; policed connections need shaping.
- Cloud OnRamp for Multicloud extends the overlay into the cloud; for SaaS, it selects the exit.
- You always own data, identities and access. The operating system is yours in IaaS only.
- Private means exclusive use, not on premises; hybrid makes the connection critical.
