MPLS, GRE, IPsec, DMVPN and SD-WAN often appear in the same list of answers, as if they competed. They answer different questions. One separates customers on a provider's network, one carries packets, one protects them, one connects many sites on demand, and one chooses paths and applies central policy. A good design often combines two of them. This chapter gives the questions to ask, what each choice leaves unprotected, and how it fails. Tunnels to public clouds are in chapter 18; user access is in chapter 14.

<!-- section: five-questions | objectives: 1.3.1, 1.3.2 -->
## Five questions before the technology

1. **Must the traffic be secret from the provider?** Then something must encrypt it. Separation isn't enough.
2. **What does the transport offer?** A private network with a service commitment, or the internet with changing addresses?
3. **What must cross the tunnel?** Simple unicast between known subnets, or also a routing protocol and multicast?
4. **Who talks to whom, and how many sites?** Everything to the data center, or any site to any site?
5. **Who manages the policy?** A few tunnels by hand, or hundreds of sites from one place, with a choice of path per application?

The number of sites changes the answer quickly. A full mesh of point-to-point tunnels between n sites needs n(n-1)/2 tunnels:

```text
Sites   Full mesh of static tunnels   Added by one more site
5       10                            5
20      190                           20
140     9,730                         140
```

Five sites can be managed by hand. At 140, every new site would touch all the others.

<!-- section: what-each-gives | objectives: 1.3.1, 1.3.2 -->
## What each technology gives

| Technology | Requirement it meets | What it doesn't give |
| --- | --- | --- |
| **MPLS VPN** (from a provider) | Private any-to-any routing, service commitments, separation from other customers | Encryption; quick deployment everywhere; direct internet access at each site |
| **GRE** | Carries multicast, routing protocols and other payloads through an IP network | Encryption, authentication |
| **IPsec** | Confidentiality, integrity and authentication of the peer; works between vendors | By itself, no choice of path per application, no central management |
| **GRE over IPsec** | Multicast or routing protocols, protected, between a few sites | Scale: each tunnel is still built individually |
| **DMVPN** | Many sites, dynamic addresses, direct tunnels between branches on demand | Encryption if IPsec isn't added; path choice by measured application quality |
| **SD-WAN** | Several transports, path chosen per application, central policy, segments | Control of the transport itself; independence from its control system |

Three families are hidden in this table. MPLS is a **transport** service. GRE and IPsec are **building blocks**. DMVPN and SD-WAN are **architectures** that use these blocks.

<!-- section: separation-not-encryption | objectives: 1.3.2 -->
## Separation is not encryption

**MPLS.** In a provider's MPLS VPN, one customer can't reach another customer's network, unless there is a configuration error. But [RFC 4364](https://www.rfc-editor.org/rfc/rfc4364.html) states that these methods don't encrypt the data, and don't show whether it was changed on the way. If this is needed, cryptography must be added between the customer's own routers.

So "private" on a contract means that others aren't routed to you. It doesn't mean that the provider, or someone who enters its network, can't read the traffic.

| Requirement in the stem | Is MPLS alone enough? |
| --- | --- |
| "Isolated from the provider's other customers" | Yes |
| "Bandwidth and delay guaranteed by contract for voice" | Yes, if the contract says so |
| "Patient data encrypted on every WAN link" | No: add encryption |
| "The provider must not be able to read the content" | No: add encryption, with keys that you hold |
| "New site open in one week, on any available connection" | Usually no: the provider must build the circuit |

**GRE.** The [GRE specification](https://www.rfc-editor.org/rfc/rfc2784.html) (RFC 2784) says that its security is similar to that of an ordinary IPv4 network. It contains no encryption. GRE has a second effect: a firewall on the path sees one GRE flow, not the packets inside. The RFC suggests ending the tunnel at the firewall when filtering is required.

> **Exam trap.** The word "tunnel" doesn't imply "encrypted". GRE hides the inner packet from simple filters, not from a person who captures the traffic.

<!-- section: ipsec-choice | objectives: 1.3.1 -->
## When site-to-site IPsec is the right answer

IPsec is a standard. It is therefore the natural answer for a **partner with another vendor's equipment**, for a small number of permanent links, or to encrypt between two data centers over any transport.

Its limits decide many questions:

- **Scale.** Each pair of sites needs its tunnel, its keys and its monitoring.
- **What crosses.** A tunnel defined by pairs of subnets protects unicast traffic between them. A routing protocol or multicast needs a tunnel interface or GRE.
- **The end of the tunnel.** IPsec protects between the two gateways. Behind them, the traffic is clear, and an infected partner server uses the tunnel like a healthy one. Filter what leaves the tunnel.
- **Authentication.** NIST's [IPsec guide](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf) (SP 800-77) warns that everyone who knows a shared group key can impersonate the other members. For many sites, use certificates.
- **Leaks.** SP 800-77 also describes a routing risk: if routing changes, packets can avoid the IPsec device and leave **unencrypted**. Block the clear path, so that a failure stops the traffic instead of exposing it.

That last point is a design decision. If the requirement says "never in clear", the tunnel must fail closed. If it says "the site must keep working", define which traffic may use another path.

<!-- section: many-sites | objectives: 1.3.1, 1.3.2 -->
## Many sites: DMVPN or SD-WAN

**DMVPN** combines multipoint GRE, IPsec and a resolution protocol (NHRP). Cisco's [DMVPN guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html) lists the properties that matter in a design:

- branches may have dynamic public addresses: they register with the hub;
- the hub's configuration doesn't grow with each new branch;
- two branches build a direct tunnel when they have traffic, and remove it later.

**SD-WAN** separates the control of the network from the forwarding of data. NIST SP 800-215 names its common features: any transport (MPLS, broadband, cellular), a path chosen according to the application and the state of the network, and central management that authenticates new equipment. In [Cisco Catalyst SD-WAN](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/security-overview.html), data travels in IPsec tunnels, and controllers distribute the keys instead of a negotiation between each pair of sites.

| Deciding requirement | DMVPN | SD-WAN |
| --- | --- | --- |
| Dynamic addresses, direct traffic between branches | Yes | Yes |
| Existing routers and a team used to routing protocols, one or two transports | Good fit | More change than needed |
| Voice leaves a link as soon as loss is too high, other traffic stays | Not by itself | Yes |
| Segments and policy changed centrally for hundreds of sites | Work on each router, or automation | Yes |
| No dependence on an external control system | Yes: the hubs are yours | Controllers are needed; check where they may be hosted |

**Direct internet access** is often the reason to move to SD-WAN: branches reach SaaS without a detour. It also changes the security design. Each branch becomes an internet edge. Without a firewall in the branch router or a cloud security service (chapter 14), the change improves performance and opens a hole.

> **Exam trap.** SD-WAN isn't a complete security solution. Encryption between sites doesn't inspect the traffic, and doesn't protect a branch that goes directly to the internet.

<!-- section: failure-modes | objectives: 1.3.1, 1.3.2 -->
## How each design fails

| Design | Failure | Effect | Design answer |
| --- | --- | --- | --- |
| MPLS only | Provider outage or slow delivery | Sites isolated or late | A second transport, with encryption |
| GRE | Far end lost while the route to it remains | Traffic sent into a dead tunnel | Routing protocol over the tunnel |
| IPsec | Expired certificate, different settings on the two sides | Tunnel down | Expiry alerts; documented common settings |
| DMVPN | Hub lost | No new registrations or lookups through it; hub traffic cut | Two hubs in different places |
| DMVPN | Both branches behind port address translation | No direct tunnel between them | Size the hub for this traffic |
| SD-WAN | Controllers unreachable | Forwarding continues with the last known information, for a limited time | Controllers in several places; know the timer |
| Any tunnel | Added headers | Large packets are fragmented or lost | Plan the packet size |
| Any tunnel | Stolen branch router | Entry into the network | One certificate per device, fast revocation |

For SD-WAN, Cisco calls this behavior [graceful restart](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-graceful-restart.html): routers use cached routes and keys until a timer ends.

<!-- section: decision-table | objectives: 1.3.1, 1.3.2 -->
## Decision table

| If the stem says | Choose | Because |
| --- | --- | --- |
| Partner, other vendor, two subnets | IPsec site to site | Standard on both sides |
| Multicast between two sites on a trusted private network, no confidentiality needed | GRE | Carries it; encryption isn't asked |
| The same, over the internet | GRE over IPsec, or an IPsec tunnel interface | Adds protection |
| 200 branches, dynamic addresses, branch-to-branch voice, one transport | DMVPN with IPsec | On-demand tunnels, stable hub |
| Several transports, path per application, central policy | SD-WAN | The others lack one of the three |
| Guaranteed delay, no encryption rule, few changes | MPLS VPN | Service commitment |
| MPLS must stay, and data must be encrypted | IPsec, DMVPN or SD-WAN **over** MPLS | The overlay protects, the transport guarantees |

The last line is the most common real design: the question isn't "MPLS or SD-WAN", but which overlay runs on which transports.

<!-- section: worked-example | objectives: 1.3.1, 1.3.2 -->
## Worked example: a pharmacy chain

**Situation.** 140 pharmacies, two data centers, MPLS everywhere, voice calls between sites. The MPLS contract continues for two years.

```text
R1  Patient data is encrypted on every transport, MPLS included
R2  Each pharmacy adds a broadband link with a dynamic address
R3  Voice between two pharmacies doesn't cross a data center
R4  Voice changes link when measured loss or delay is too high
R5  Payment terminals and guest Wi-Fi are separated end to end, from one policy
R6  A wholesaler with another vendor's firewall reaches one order server
```

| Option | Verdict |
| --- | --- |
| Keep MPLS, add GRE on broadband | Fails R1: neither one encrypts |
| Static IPsec tunnels between all sites | R3 needs 9,730 tunnels between pharmacies; dynamic addresses at both ends fail R2; fails R4 and R5 |
| DMVPN with IPsec on both links | Meets R1, R2 and R3; fails R4 without an added function, and R5 is configured site by site |
| **SD-WAN with IPsec on both links, and one IPsec tunnel to the wholesaler** | **Meets all six** |

**Choice.** MPLS stays as one of two transports, so the contract isn't lost. The wholesaler doesn't join the SD-WAN: a standard IPsec tunnel ends at a data center firewall, which permits only the order server.

**What remains open.** The overlay doesn't inspect traffic. Guest Wi-Fi goes directly to the internet through a cloud web filter, and payment traffic crosses a firewall in the data center. If the controllers are lost, the pharmacies continue for a limited time: controllers are placed in two regions.

**If one requirement changes.** Without R4 and R5, DMVPN with IPsec is enough, with less change. With only five sites and fixed addresses, static IPsec tunnels would be reasonable.

<!-- section: key-points -->
## Key points

- MPLS separates customers; it doesn't encrypt. GRE carries; it doesn't protect.
- IPsec protects between gateways and works between vendors; it scales poorly as a full mesh.
- DMVPN: many sites, dynamic addresses, direct tunnels on demand; add IPsec for secrecy.
- SD-WAN: several transports, path per application, central policy; know what happens without controllers.
- Overlays run **over** transports: MPLS and SD-WAN can live together.
- Direct internet access at a branch needs its own protection.
- Decide whether a failed tunnel stops the traffic or lets it leave in clear.
- Filter partners at the end of the tunnel; use one certificate per device.
