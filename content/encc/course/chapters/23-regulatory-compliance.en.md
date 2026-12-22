A compliance requirement changes a cloud connection in concrete ways: which circuit you may use, where encryption starts and ends, which algorithms you accept, which region and which services you connect to. Objective 2.3 asks you to recommend a connectivity model under such a requirement. You need to know what each standard demands, who has to prove it, and which design element answers it. This chapter covers the three names in the objective (NIST, FedRAMP and ISO), the shared responsibility model behind them, and the decisions they lead to.

<!-- section: three-frameworks | objectives: 2.3.1 -->
## NIST, FedRAMP and ISO are three different things

| | NIST SP 800-53 | FedRAMP | ISO/IEC 27001 |
| --- | --- | --- | --- |
| What it is | A [catalog of security and privacy controls](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) | A [US government-wide program](https://aws.amazon.com/compliance/fedramp/) that standardizes the assessment and continuous monitoring of cloud services used by federal agencies | A standard for an [information security management system](https://aws.amazon.com/compliance/iso-27001-faqs/) (ISMS): how an organization manages its risks |
| Who it applies to | Any system whose owner selects the controls | The cloud service, on the provider's side; the agency that uses it still authorizes its own system | The organization and the scope named in the certificate |
| What it produces | Controls to implement, with parameters you set | A FedRAMP status for one service offering, at one level | A certificate issued by an independent certification body |
| What it says about the network | Specific controls: boundary, encryption in transit, information exchange | The controls of SP 800-53, in a baseline for each level | A risk-based choice of controls; no imposed circuit type |

Three relationships matter in a scenario:

- **FedRAMP uses NIST.** Its baselines come from SP 800-53. The levels Low, Moderate and High rank the impact of a loss of confidentiality, integrity or availability.
- **ISO/IEC 27002 is guidance** for choosing and implementing controls. The certificate is issued against 27001, not against 27002.
- **One doesn't replace another.** NIST publishes a mapping between SP 800-53 and ISO/IEC 27001, and warns not to assume that mapped controls are equivalent. An ISO certificate therefore doesn't answer a FedRAMP requirement.

> **Exam trap.** NIST doesn't certify your VPN or your cloud. "Choose a NIST-certified connection" isn't a design. The right answer applies a control, such as "encrypt in transit with validated cryptography".

<!-- section: shared-responsibility | objectives: 2.3.1 -->
## Shared responsibility: what the provider's certificate doesn't cover

The provider secures the cloud itself. You secure what you put in it and how you connect to it. AWS sorts controls into [three groups](https://aws.amazon.com/compliance/shared-responsibility-model/), which are useful on any cloud:

| Group | Example | Consequence for the connection |
| --- | --- | --- |
| Inherited from the provider | Physical and environmental security of the data centers | You rely on the provider's audit report |
| Shared | Patching, configuration, training | The provider patches its VPN gateway; you patch the Catalyst 8000V you run in a VPC |
| Specific to the customer | Routing or zoning data within specific security environments | Route tables, firewall rules, encryption of the path and choice of region are yours |

The share moves with the service model. A router on a virtual machine leaves you the operating system, the patches and the configuration. A managed VPN gateway leaves you its settings.

The same logic applies to certificates. AWS states that a customer is [not automatically certified by association](https://aws.amazon.com/compliance/iso-27001-faqs/) with its ISO/IEC 27001 certificate. For FedRAMP, Microsoft says that customers must [obtain their own authorizations](https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-fedramp) for the components outside the authorized services.

> **Exam trap.** "The provider is certified, so our workload is compliant" is always wrong. The provider's status covers its services. Your router, your tunnel, your rules and your on-premises side stay in your own assessment.

<!-- section: controls-to-design | objectives: 2.3.1 -->
## The NIST controls that shape a connection

These controls of [SP 800-53 Rev. 5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) are the ones a connectivity design answers directly:

| Control | What it asks for | Design element |
| --- | --- | --- |
| SC-7 Boundary protection | Monitor and control communications at the external managed interfaces and at key internal ones; connect to outside networks only through managed interfaces | A small number of controlled entry points: gateways, routers, firewalls, encrypted tunnels |
| SC-7(3) | Limit the number of external network connections | Centralized or regional internet exit instead of one per branch |
| SC-7(5) | Deny network traffic by default, allow by exception | Firewall and security group rules that open only listed flows |
| SC-8 and SC-8(1) | Protect the confidentiality or integrity of transmitted information, with cryptography; TLS and IPsec are cited | IPsec on the path, including over a private circuit when required |
| SC-13 | Use the cryptography that the policy specifies, for example FIPS-validated | Approved algorithms and validated modules at both ends |
| AC-4 Information flow enforcement | Control where information may flow, within a system and between systems | Segmentation, route tables, inspection between zones |
| CA-3 Information exchange | Approve and document each exchange with another system, in an agreement | Written interface characteristics, security requirements and responsibilities for the VPN or the circuit |

A stem that says "the security plan requires SC-8(1) on all external links" is giving you the answer: encryption, whatever the circuit is.

CA-3 has nothing to do with packets: an encrypted tunnel to a partner's VPC can still fail an audit because nobody approved and documented the exchange. The control covers leased lines and VPNs as well as connections with cloud services.

<!-- section: crypto-baseline | objectives: 2.3.1 -->
## Choosing cryptography that passes an audit

[SP 800-77 Rev. 1](https://csrc.nist.gov/pubs/sp/800/77/r1/final), the NIST guide to IPsec VPNs, turns SC-8 and SC-13 into VPN parameters:

| Parameter | Recommended | Not for new designs |
| --- | --- | --- |
| Key exchange | IKEv2 | IKEv1 |
| Encryption | AES, in GCM mode or in CBC mode with HMAC-SHA-2 | 3DES |
| Integrity | HMAC-SHA-256, 384 or 512 | MD5, SHA-1 |
| Diffie-Hellman | Group 14 or higher, or the elliptic-curve groups 19, 20 and 21 | Groups 2 and 5 |

Two points decide questions:

- **Cloud gateways accept old algorithms for compatibility.** With default options, an AWS VPN tunnel accepts SHA-1 and phase 1 Diffie-Hellman group 2. A compliant design restricts the options on the cloud side *and* the proposals on the router. Chapters 31 to 34 show how.
- **An approved algorithm isn't a validated module.** FIPS 140 validates the cryptographic module that runs the algorithm. "AES-256" in a proposal doesn't prove it. Check the version too: after September 21, 2026, FIPS 140-2 validations are on the [historical list](https://csrc.nist.gov/projects/cryptographic-module-validation-program), for existing systems only. When the stem says "FIPS-validated", check the status of the software release on your router and of the provider's endpoint.

<!-- section: private-vs-encrypted | objectives: 2.3.1 -->
## A private circuit doesn't meet an encryption requirement

Privacy of the path and encryption are two different requirements.

| Service | Encrypted by default? | Link encryption (MACsec) | Encryption across the whole path |
| --- | --- | --- | --- |
| AWS Direct Connect | [No](https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html) | On dedicated connections that support it, between your router and the Direct Connect location | [Private IP VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html) over a transit virtual interface, ending on a transit gateway |
| Azure ExpressRoute | [No](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption) | On ExpressRoute Direct only, disabled by default, with your own key stored in Key Vault | IPsec to a VPN gateway over private peering, or through Virtual WAN |
| Google Cloud Interconnect | No | Dedicated Interconnect: between your router and Google's edge router. Partner Interconnect: only [between the provider's edge router and Google's](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview), not from you to the provider | [HA VPN over Cloud Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/ha-vpn-interconnect). IPsec encryption is selected when the VLAN attachment is created, and can't be added later |

MACsec is a hop: it protects one Ethernet link. IPsec is a path: it runs from your router to the cloud gateway. If the requirement says "from our router to the virtual network", MACsec alone isn't enough.

After you add IPsec, routing still decides whether packets enter the tunnel:

- **Azure**: if the same prefixes are advertised over both ExpressRoute and the VPN, Azure uses the ExpressRoute path directly, without the VPN protection. Advertise different or more specific prefixes on the VPN session, and make the on-premises side prefer the VPN path too. Only the address of the VPN gateway stays reachable through the circuit, outside the tunnel.
- **AWS**: the VPN attachment and the Direct Connect attachment can use different transit gateway route tables, so encrypted and unencrypted traffic can coexist. For the same prefix, the transit gateway [prefers the route](https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html) propagated by the Direct Connect gateway to the one propagated by the VPN over it, so propagation alone leaves the traffic in clear. In the route table associated with the VPCs, add a **static route** to the VPN attachment for each regulated prefix: it comes before every propagated route.

> **Exam trap.** "Move from internet VPN to ExpressRoute to satisfy encryption in transit" makes compliance worse. You swap an encrypted path for a private one that isn't encrypted.

<!-- section: fedramp-scope | objectives: 2.3.1 -->
## FedRAMP: region, service and level

A FedRAMP status applies to a service offering, at a level, for listed services and regions. Check four things before you draw the connection:

1. **The level** the agency needs for its data: Low, Moderate or High.
2. **The environment** that holds this level.
3. **Every service on the path**: VPN gateway, transit gateway, firewall, private circuit. A service that isn't on the provider's in-scope list isn't covered, even in the right region.
4. **Your own components**, such as a virtual router, which join the agency's authorization.

| Provider | Where the regulated workload goes |
| --- | --- |
| AWS | US East and US West regions for Moderate; AWS GovCloud (US) for High |
| Microsoft Azure | Azure public regions in the United States and Azure Government both hold the High level; Azure Government adds controls that limit potential access to systems |
| Google Cloud | No separate government cloud. [Assured Workloads](https://cloud.google.com/security/compliance/fedramp) is required, and restricts data location to the United States, support staff and the products allowed |

**The vocabulary is changing.** The FedRAMP rules published in 2026 speak of a *certified* service where older pages say *authorized*, and replace the level names with classes. AWS now describes its US East/West regions as Class C (formerly Moderate) and GovCloud as Class D (formerly High). Other provider pages still use "P-ATO". The principle hasn't moved: the provider earns a status for its service, and the agency still issues its own authorization to operate for the system it builds on it.

> **Exam tip.** Eliminate first the options that leave the covered boundary: a region below the required level, or a service out of scope.

<!-- section: choosing-model | objectives: 2.3.1 -->
## From the requirement to the model

| Requirement in the stem | Model to recommend |
| --- | --- |
| "Traffic must be encrypted in transit"; internet allowed | IPsec with IKEv2 to the cloud gateway, AES and SHA-2, group 14 or higher |
| "Traffic must not cross the public internet"; nothing about encryption | Direct Connect, ExpressRoute private peering or Cloud Interconnect |
| Both of the above | Private circuit, with IPsec inside it |
| "Encrypt the link in the colocation facility at line rate" | MACsec, on a connection type that supports it |
| "All internet-bound traffic is inspected at a limited number of points" | Backhaul to a central or regional firewall, or a secure internet gateway (chapters 24 and 35) |
| "US federal data, High level" | A region and services that hold this level, with your router inside the agency's authorization |
| "Personal data must stay in one country" | Region choice, plus the location of every inspection point and gateway on the path |

A method for a long stem:

1. **Classify the requirement**: path, encryption, location, scope of a certificate, or documentation.
2. **Find where it starts and ends.** "Between the sites and the VPC" isn't "between the router and the colocation facility".
3. **Check the routing**: the regulated prefix must use the protected path, also after a failover. A backup internet path needs the same encryption as the primary one.

<!-- section: key-points -->
## Key points

- NIST SP 800-53 is a catalog of controls. FedRAMP is a US federal program for cloud services built on it. ISO/IEC 27001 certifies a management system within a scope.
- None of the three replaces another, and a provider's certificate never covers your router, your rules or your side of the tunnel.
- SC-7 leads to few, controlled entry points; SC-8(1) to encryption; SC-13 to approved cryptography; CA-3 to a documented agreement.
- Use IKEv2, AES and SHA-2, with group 14 or higher, and restrict the weak options on the cloud side too. A FIPS-validated module is a separate requirement.
- Direct Connect, ExpressRoute and Cloud Interconnect aren't encrypted by default. MACsec protects a link; IPsec protects the path to the gateway.
- With IPsec over a private circuit, check that routing sends the regulated prefixes into the tunnel, on both sides: more specific prefixes on Azure, a static route to the VPN attachment on AWS.
- For FedRAMP, check the level, the region and each service on the path. The agency issues its own authorization.
- The backup path must meet the same requirement as the primary one.
