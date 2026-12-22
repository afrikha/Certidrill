With SaaS there is no gateway to build in the cloud and no route table to configure at the far end. The provider publishes names and public addresses; you choose where your users' traffic enters the internet. This chapter compares the two basic answers, an exit at every site and an exit at a central site. Chapter 15 adds the cloud security provider and dedicated connections, and chapter 43 configures the exit selection in Catalyst SD-WAN.

<!-- section: saas-access-problem | objectives: 1.3.1, 1.3.3 -->
## What changes when the application is SaaS

The exam topic speaks of "SaaS cloud providers (AWS, Azure, and Google Cloud)". Read it broadly: a SaaS application, such as Microsoft 365, Webex or Salesforce, may run in its publisher's own cloud or on one of the three platforms. What counts for the network is the access model.

| | IaaS (chapters 11 to 13) | SaaS |
|---|---|---|
| Far end | A gateway or router that you configure | The provider's public front end |
| Addresses | Private, routed with BGP or static routes | Public, found through DNS |
| Encryption | Yours: IPsec, or none on a private circuit | Usually the application's own TLS |
| Your design choice | Tunnel, circuit, routing at both ends | The exit point, the DNS resolver, the inspection on the way |

Large SaaS providers bring the entry point close to the user. Microsoft describes this for its own service in its [network connectivity principles](https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-network-connectivity-principles): distributed front doors accept the user's connection near the user, then the traffic follows Microsoft's backbone to the data. So the goal is a short path from the user to the **nearest entry point**, not to the data center that stores the tenant's data.

Four access models cover topic 1.3:

| Model | Path | Chapter |
|---|---|---|
| Direct internet access (DIA) | Site, local internet circuit, SaaS | 14 |
| Centralized internet gateway | Site, WAN, central site, internet, SaaS | 14 |
| Indirect, through a cloud security provider | Site, tunnel, security cloud, internet, SaaS | 15 |
| Dedicated connection | Site or hub, private circuit, SaaS provider's edge | 15 |

<!-- section: direct-internet-access | objectives: 1.3.1 -->
## Direct internet access models

DIA means that SaaS traffic leaves on an internet circuit of the site where the user sits. It has several variants:

| Variant | What leaves locally | Fits |
|---|---|---|
| Full local exit | All internet traffic | Sites with a complete security stack, or a cloud one |
| Selective exit (local breakout) | A list of trusted SaaS applications; the rest follows the default route to the central site | A company that keeps central inspection for general browsing |
| Regional exit | Traffic of a group of sites, at a nearby hub | Sites with poor local internet service |
| Remote user, split tunneling | SaaS traffic goes directly from the user's network; the VPN carries only internal traffic | Remote work |

Microsoft calls local egress the optimum model for Microsoft 365, says that regional egress can work well, and recommends split tunneling for VPN users.

**What a site needs before it can use DIA**

- **An internet circuit with enough capacity**, and preferably a second exit. Without another path, SaaS stops with the circuit.
- **NAT** to a public address, because the site uses private addresses.
- **Local name resolution** (next section).
- **Security at the site or in the cloud.** Every DIA site is an internet edge: a firewall on the router, or a cloud security service.
- **A way to recognize the SaaS traffic**, if the exit is selective.
- **A check beyond the first hop.** The interface can stay up while the internet behind it is unreachable, so the exit must be probed.

**Recognizing the traffic.** Matching on ports is useless: SaaS and general browsing both use TCP 443. Match on the application, on domain names or on published prefixes. Microsoft publishes its endpoints as a web service, and recommends domain names as the primary source, because many of its endpoints have changing addresses and are published as domains only. VPN split tunneling is the exception: there, Microsoft [recommends the IP ranges](https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-vpn-split-tunnel) of its *Optimize* category. An address list typed once into an ACL becomes wrong silently: some users keep working while others fall back to the central exit.

> **Exam trap.** DIA is a routing choice, not a security feature. "Users reach the application directly" says nothing about inspection. If the stem requires URL filtering or data loss prevention for general web traffic, plain DIA fails, even if it gives the lowest delay.

<!-- section: dns-and-hairpins | objectives: 1.3.1, 1.3.3 -->
## DNS and hairpins: why local exit is not enough

A **hairpin** happens when traffic first goes to an intermediate place, such as a security stack or a distant proxy, before it continues to its destination. Microsoft also counts a remote DNS lookup as a cause.

The reason is the order of events. The client resolves a name, receives the address of an entry point, then connects. If the resolver sits in another region, the answer can name an entry point close to the **resolver**, not close to the user. The packets then leave locally, but travel to the wrong region.

Take a branch in Lisbon and a central site in Frankfurt, with these round-trip times: 40 ms on the WAN between them, 5 ms from Lisbon to the nearest entry point, 4 ms from Frankfurt to its own, and 42 ms from Lisbon to the Frankfurt entry point over the internet.

| Design | DNS resolver | Exit | Entry point used | Round-trip time |
|---|---|---|---|---|
| Centralized | Frankfurt | Frankfurt | Frankfurt | 40 + 4 = 44 ms |
| Local exit only | Frankfurt | Lisbon | Frankfurt | 42 ms |
| Local exit and local DNS | Lisbon | Lisbon | Lisbon | 5 ms |

The second line is the trap: local circuits paid for, 2 ms gained. Microsoft therefore asks for local DNS **and** local internet egress together. The rule is a resolver near the **exit**: if the traffic leaves at a distant gateway, a resolver in the branch makes the path longer.

Inspection is the other source of delay. For the endpoints that Microsoft 365 requires, Microsoft recommends no TLS decryption, no packet inspection, and no proxy or VPN in the path; it warns that these techniques cause connectivity problems. Apply this to the trusted application only; general web traffic is still inspected.

> **Exam tip.** Symptom: "the traffic leaves through the local circuit, but the application is as slow as before". Look at the DNS resolver, then at a proxy setting that still sends the browser to the central site.

<!-- section: centralized-gateway | objectives: 1.3.3 -->
## SaaS through a centralized internet gateway

In the centralized model, the central site advertises a default route into the WAN. Branches have no internet exit of their own: SaaS traffic crosses the WAN, passes the central firewall and proxy, and leaves there. This is **backhaul**.

| What it gives | What it costs |
|---|---|
| One place for policy, logs and inspection | Extra delay for every site far from the gateway |
| One small set of public source addresses, easy to register with a SaaS provider | WAN bandwidth used for internet traffic |
| No internet edge to secure at the branches | A shared failure domain: gateway down, SaaS down everywhere |
| Simple branches | NAT, firewall and proxy sized for all sites together |

Size it for the sum. With 60 sites at 40 Mbps of SaaS traffic each at the busy hour, the central internet circuit, firewall and proxy need 2.4 Gbps. The same traffic also crosses the central site's WAN link, so SaaS is paid for twice there: once on the WAN, once on the internet.

**When it is the right answer**

- A rule requires that all internet traffic pass a given on-premises inspection or logging system.
- The branches have no usable internet circuit and get none.
- The sites are close to the gateway, so the detour is small.
- The SaaS provider accepts connections only from registered source addresses, and few sites exist. (A cloud security provider with a reserved address also answers this need: chapter 15.)

**How to improve it without abandoning it**

1. **Add regional gateways**, so that no site is far from an exit.
2. **Make the gateway redundant** at two sites, with a second default route at a lower preference, and check that each one can carry the full load.
3. **Exempt trusted SaaS from the proxy and from decryption** at the gateway. The detour stays, the inspection delay goes. Resolve the names near the gateway.
4. **Move one application at a time** to selective local exit, starting with voice and video.

Watch the return path. The central firewall and NAT keep state, so replies must return through the same gateway. The NAT address does this for you: the SaaS provider answers the address that it saw. With two active gateways, each must translate to its own addresses.

> **Exam trap.** More bandwidth on the WAN doesn't repair a centralized design whose problem is **delay**. If voice in a SaaS meeting suffers from a 90 ms detour on an uncongested link, move the exit.

<!-- section: sdwan-exit-choice | objectives: 1.3.1, 1.3.3 -->
## Mixing both models with Catalyst SD-WAN

The two models are not exclusive. **Cloud OnRamp for SaaS** in Cisco Catalyst SD-WAN monitors the exits that a site can use for each application and steers the application to the best one. In the [current guide](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-saas.html), SD-WAN Manager shows the exit in use:

| Status | Meaning |
|---|---|
| `local` | The application uses a local DIA link |
| `gateway` | The application goes through a gateway site for internet access |
| `none` | There is no best path for the application |

Three points matter for the design:

- A **gateway site** is one of your own sites with internet access, reached over the overlay. It is the centralized model of this chapter, chosen per application and per measurement.
- Nothing is deployed at the SaaS provider.
- From IOS XE Catalyst SD-WAN Release 26.1.1, the exits also include tunnels to a security service edge (SSE), the model of chapter 15.

Chapter 43 covers exits, probes and configuration; chapter 44, the security policy of a DIA site.

<!-- section: choose-direct-or-central | objectives: 1.3.1, 1.3.3 -->
## Choosing between direct and centralized access

| Requirement in the stem | Model | Why the other fails |
|---|---|---|
| Best voice and meeting quality for sites on several continents | DIA with local DNS | The detour adds the delay of the WAN |
| All internet traffic must cross the on-premises inspection platform | Centralized gateway | DIA bypasses the platform |
| Offload an MPLS network filled by SaaS traffic | Selective DIA | Backhaul is the cause of the load |
| Central control of general browsing, fast collaboration application | Selective DIA for the application, central exit for the rest | Each pure model misses one half |
| Branches without an internet circuit | Centralized or regional gateway | DIA has no exit |
| SaaS must survive the loss of the data center | DIA | The central gateway is a shared failure domain |
| Remote users on VPN complain about meetings | Split tunneling for the application | Full tunnel is a hairpin |
| Cloud-delivered inspection for every branch, no local appliance | Cloud security provider (chapter 15) | DIA alone has no inspection, backhaul adds the detour |

Read the stem in this order. First, is there a **rule** that fixes the inspection point? It beats every performance argument. Then, is the complaint about **delay** or about **bandwidth**? Then, what exists at the site: an internet circuit, a local resolver, a firewall?

Two frequent wrong recommendations:

- **A site-to-site VPN to the cloud provider that hosts the application.** The VPN ends in a virtual network of *yours*. It gives no path to someone else's SaaS front end.
- **A private circuit "for performance".** For Microsoft 365 in particular, Microsoft doesn't recommend it in most circumstances (chapter 15).

> **Exam tip.** "Selective" is often the best answer when the stem contains two requirements that pull in opposite directions, provided that the traffic to exempt can be identified by application or domain.

<!-- section: key-points -->
## Key points

- With SaaS you control the exit, the DNS resolver and the inspection; the provider controls everything after its entry point.
- Aim for the entry point nearest to the user, not for the location of the data.
- DIA needs a circuit, NAT, local DNS, security, identification of the application and a probe of the exit.
- Local exit with a remote resolver can still send users to a distant entry point.
- A centralized gateway gives one policy point and stable source addresses; it costs delay, WAN bandwidth and a shared failure domain.
- A mandatory inspection point decides first; otherwise delay favors direct access.
- Cloud OnRamp for SaaS combines the models: local exit or gateway site, per application.
