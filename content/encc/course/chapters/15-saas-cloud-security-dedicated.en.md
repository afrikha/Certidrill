Chapter 14 compared the exit at the site with the exit at a central gateway. Two more models complete the picture. In the first, a security provider in the cloud stands between your users and the SaaS application. In the second, a dedicated connection avoids the internet and reaches the SaaS provider's edge, or a private address that stands for the service. The exam asks what each one really delivers, because both are often recommended for the wrong reason.

<!-- section: cloud-security-provider | objectives: 1.3.2 -->
## The indirect model: a cloud security provider in the path

The site or the user sends internet traffic to the nearest location of a cloud security provider. The provider inspects it, applies the policy, translates the source address and forwards it to the SaaS application. The usual names are **secure internet gateway** (SIG) and **security service edge** (SSE). Cisco's product is **Cisco Secure Access**, which replaces Umbrella SIG (end of sale on 31 January 2027).

It combines the strong points of the two models of chapter 14: one policy for all sites, as with a central gateway, without the detour through your data center.

The [Secure Access data sheet](https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html) shows which functions act on SaaS traffic:

| Function | What it does for SaaS access |
|---|---|
| DNS-layer security | Blocks requests to malicious or unwanted destinations before a connection exists |
| Secure web gateway (SWG) | Logs and inspects web traffic: content filtering, malware scanning, full or selective TLS decryption |
| Cloud access security broker (CASB) | Detects, reports and blocks the cloud applications in use |
| Tenant restrictions | Allow the company's own instance of a SaaS application, not a personal one |
| Data loss prevention (DLP) | Controls sensitive data that leaves the organization, inline or through the SaaS provider's API |
| Firewall as a service, IPS | Cover all ports and protocols, not only web traffic |

> **Exam trap.** "Allow the corporate tenant of the application and block personal accounts on the same application" can't be solved with an address or domain filter: both tenants use the same names. It needs a function that sees inside the session, such as tenant restrictions, therefore a proxy that decrypts. In Secure Access, [decryption must be enabled](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/internet-saas-resource-intro/manage-tenant-controls.html) in the security profile of the rule.

<!-- section: reach-the-provider | objectives: 1.3.2 -->
## Getting the traffic to the provider

| Source | Method | Chapter |
|---|---|---|
| Site with an IOS XE router | IPsec tunnels with IKEv2 to the provider | 35 |
| Site in the Catalyst SD-WAN overlay | Tunnels automated by SD-WAN Manager, or an SSE exit in Cloud OnRamp for SaaS | 42, 43 |
| Roaming user | Client on the device | – |

The site keeps its internet circuit: the tunnel runs over it. This model is still **DIA at the transport level**, with the security moved to the cloud.

Design facts for Secure Access, from its pages on [network tunnel groups](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/manage-network-infrastructure-intro/manage-network-tunnel-groups.html) and [routing options](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/manage-network-infrastructure-intro/routing-options-and-guidelines.html):

- A network tunnel group has a **primary** and a **secondary hub**. Traffic normally uses the primary, and fails over to the secondary.
- For high availability, the site must connect to **both** hubs, reconnect automatically and detect failures, for example with dead peer detection, IP SLA or the BGP timers.
- One tunnel carries up to **1 Gbps**. Several tunnels, with equal-cost multipath, raise the total.
- Static routing suits small and simple sites; BGP suits large networks with several connections.

A 2.5 Gbps site therefore needs three tunnels to the primary hub, and as many to the secondary if the failover must keep the capacity.

<!-- section: source-address-and-inspection | objectives: 1.3.2 -->
## Two consequences: the source address and the inspection

**The SaaS provider sees the security provider's address**, not yours. If the SaaS tenant accepts only registered addresses, the login fails the day the tunnels come up. Secure Access offers two answers in its [NAT as a service](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/manage-network-infrastructure-intro/secure_access_nat_as_a_service.html):

| Egress address | Shared with other customers | Use in a SaaS allow list |
|---|---|---|
| Shared pool | Yes | Weak: the list must contain all three documented IPv4 ranges, which also carry other organizations' traffic |
| Reserved IP | No, single tenant | Identifies your organization, for web traffic from the secure web gateway (IPv4, or IPv6 on request) |

Read the scope of the second line: non-web traffic, IPv6 traffic (unless you also requested a reserved IPv6 address), sites loaded over QUIC and Remote Browser Isolation don't use the reserved address. An address list is also only one check; identity and multifactor authentication remain necessary.

**Inspection can harm the application.** Microsoft asks that its Microsoft 365 traffic avoid decryption and inspection, and warns that a third-party security cloud can itself be a hairpin. If you send this traffic through such a cloud anyway, it asks you to evaluate the provider's locations and the quality of its peering with Microsoft and with your internet provider.

The exemption must cover **every** inspection engine on the path. In Secure Access, the web gateway and the intrusion prevention system (IPS) decrypt separately. A [custom do-not-decrypt list](https://www.cisco.com/c/en/us/support/docs/security/secure-access/226535-configure-sse-do-not-decrypt-for-ips.html), selected in a security profile, applies to the web gateway only. The **system-provided** list applies to all IPS profiles. The [Microsoft 365 compatibility option](https://www.cisco.com/c/en/us/support/docs/security/secure-access/222659-create-effective-do-not-decrypt-list-for.html) also acts at the proxy only (note of October 2024), so Cisco adds the Microsoft 365 domains to the system-provided list.

A common design splits the traffic:

| Traffic | Path | Reason |
|---|---|---|
| Trusted collaboration application | Local exit, no tunnel | Shortest path, the vendor's advice |
| Other SaaS and web browsing | Tunnel to the security provider | Inspection, tenant control, DLP |
| Internal applications | WAN or overlay | Private destinations |

> **Exam trap.** The indirect model doesn't remove the internet from the path, and it gives no bandwidth or delay guarantee between the site and the provider. If the stem asks for a contractual path to one SaaS provider, look at the dedicated model.

<!-- section: dedicated-connectivity | objectives: 1.3.4 -->
## Dedicated connectivity to a SaaS provider

"Dedicated" covers three different constructions. The first question is **where the SaaS front end lives**.

| Form | How it works | Examples |
|---|---|---|
| Private peering with the SaaS provider | A circuit in a cloud exchange joins your router to the provider's backbone, with BGP | Webex Edge Connect through Equinix or Megaport |
| Public side of a cloud provider's private circuit | The circuit carries the **public** prefixes of the provider's services | ExpressRoute Microsoft peering; public virtual interface of AWS Direct Connect |
| Private endpoint | The service appears as a private address inside **your** virtual network | AWS PrivateLink, Azure Private Link, Private Service Connect of Google Cloud |

**Private peering: Webex Edge Connect.** The [Webex article](https://help.webex.com/en-us/article/13d11e/Webex-Edge-Connect) gives the prerequisites that such a service typically brings:

| Item | Value for Webex Edge Connect |
|---|---|
| Physical and data-link layers | A port and a virtual circuit at Equinix or Megaport |
| Routing | BGP with AS 13445, over an 802.1Q-tagged connection |
| Addresses of the peering link | Public, supplied by the customer, /30 or /31 |
| Prefixes that you announce | Public and provider independent, /29 at the longest; RFC 1918 prefixes are refused; 100 routes at most |
| Prefixes that you receive | Allow 500 routes |
| Path preference | AS-path prepending, except with a private ASN: use the link priority communities instead |
| Failure detection | BFD available |
| Redundancy | Second link to another Webex data center: optional for Meetings and Calling, mandatory for Dedicated Instance |

The order of the work: buy a port at Equinix or Megaport, order Edge Connect and fill in the request portal, wait until Webex has configured its routers and sent a **service key**, enter this key at the exchange provider, then configure your router.

Users with private addresses must be translated to your own public prefix before the circuit. Don't build prefix-list filters from today's Webex addresses: Cisco advises against it, because the announcements change, and offers BGP communities to filter by region or by service.

**Public side of a private circuit.** On a cloud provider's circuit, private and public services use different attachments (chapter 12). Private peering or a private virtual interface reaches your virtual networks, **not** the provider's SaaS. ExpressRoute needs **Microsoft peering**, with public addresses. Google is a special case: [Cloud Interconnect](https://docs.cloud.google.com/network-connectivity/docs/how-to/choose-product) gives **no** access to Google Workspace; the documented options are Direct Peering, Carrier Peering or a Verified Peering Provider.

**Private endpoint.** With [AWS PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-saas.html), the SaaS provider publishes an endpoint service and you create an interface endpoint in your VPC. No internet gateway, NAT device or public address is needed in the VPC. It works only for the SaaS products that their publishers offer this way. [Azure](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview) documents that on-premises clients can also use a private endpoint through a VPN or ExpressRoute, and that connections start from the client side only. Names must then resolve to the private address, for on-premises clients too.

<!-- section: microsoft-365-exception | objectives: 1.3.4 -->
## The Microsoft 365 exception

ExpressRoute *can* carry Microsoft 365 traffic on Microsoft peering, so the option looks natural. [Microsoft's position](https://learn.microsoft.com/en-us/microsoft-365/networking/azure-expressroute) is the opposite:

- it **doesn't recommend** ExpressRoute for Microsoft 365, because it isn't the best connectivity model in most circumstances;
- its **authorization is required**; an unauthorized subscription gets an error when it creates the route filter. Microsoft [grants it](https://learn.microsoft.com/en-us/microsoft-365/networking/assessing-network-connectivity) when a regulation demands direct connectivity. The circuit then needs the Premium add-on;
- the internet stays necessary: the included applications have internet requirements that ExpressRoute doesn't support, and users outside the connected site use the internet anyway.

A circuit in one building also centralizes the exit. It brings back the detour of chapter 14 for all the other sites.

> **Exam trap.** "The company already has ExpressRoute for its virtual machines, so send Microsoft 365 over it" is wrong twice: private peering doesn't reach Microsoft 365, and Microsoft peering for it needs an authorization. The default recommendation is local internet exit.

<!-- section: dedicated-limits | objectives: 1.3.4 -->
## What a dedicated connection doesn't give you

- **Inspection.** Traffic on the circuit bypasses the security provider and perhaps your internet firewall. Microsoft recommends connecting Microsoft peering to your DMZ.
- **Encryption by the circuit.** The application's TLS protects the data; a private circuit alone doesn't encrypt (chapter 12).
- **Access for everybody.** Remote users don't use it, and branches must first reach the site where the circuit ends.
- **High availability.** One circuit is one failure domain. Order a second one at another location, or keep the internet as the backup path.
- **A single return path by itself.** You announce public prefixes on the circuit. If the same prefix is also announced on the internet, replies may take the other path and meet a stateful device that doesn't know the session. For ExpressRoute, Microsoft asks for NAT addresses that aren't announced on the internet, or at least a more specific prefix on the circuit.

<!-- section: choose-indirect-or-dedicated | objectives: 1.3.2, 1.3.4 -->
## Choosing among the four SaaS models

| Requirement in the stem | Model | Deciding detail |
|---|---|---|
| Same web policy for 200 branches and roaming users, no local appliances | Cloud security provider | One policy, near each user |
| Block uploads of sensitive files to unapproved SaaS | Cloud security provider with DLP and CASB | Needs content inspection |
| SaaS tenant accepts only the company's addresses, branches use a security cloud | Cloud security provider with reserved addresses | A shared pool identifies nobody |
| Contact center on Webex, guaranteed bandwidth, main site already in an Equinix facility | Dedicated peering | One heavy application, one place |
| Virtual machines in a VPC without internet access must call a partner's SaaS | Private endpoint | The client is in the cloud, not at a branch |
| Best Microsoft 365 performance, no regulatory constraint | DIA with local DNS (chapter 14) | The vendor advises against the circuit |
| A regulation demands direct connectivity to Microsoft 365 | ExpressRoute Microsoft peering, after authorization | The regulation is what justifies it |
| Everything must cross the on-premises inspection platform | Centralized gateway (chapter 14) | A rule fixes the inspection point |

Three questions separate the models quickly:

1. **Who needs access?** Everyone, everywhere: internet models. One site or one virtual network: a dedicated model becomes possible.
2. **What is guaranteed?** Bandwidth and delay under contract to one provider: dedicated. Security policy: cloud security provider.
3. **Does the SaaS provider offer it?** Dedicated access exists only where the provider sells or authorizes it.

> **Exam tip.** The models combine. A contact center can use a dedicated peering for voice while the same users browse through the security provider. An option that forces *all* traffic into one model is suspect when the stem lists two kinds of applications.

<!-- section: key-points -->
## Key points

- A cloud security provider gives one policy for all sites and users; the traffic still crosses the internet to reach it.
- Secure Access: primary and secondary hub, up to 1 Gbps per tunnel, tunnels to both hubs for high availability.
- The SaaS provider sees the security provider's address: a reserved address is needed for a meaningful allow list, and it covers IPv4 web traffic only.
- Exempt an application from inspection in every engine, not only in the proxy.
- Dedicated access has three forms: peering with the SaaS provider, the public side of a cloud circuit, a private endpoint.
- Private peering, private virtual interfaces and Cloud Interconnect don't open the provider's own SaaS suite.
- ExpressRoute isn't recommended for Microsoft 365 and needs Microsoft's authorization.
