Cisco Catalyst SD-WAN separates what a traditional WAN router does alone into four planes, each run by its own component. For a designer, the value of this split is practical: you can tell which component needs a public address, which one holds state that must be backed up, and what keeps working when one of them is lost. This chapter covers the roles; the design choices come in the next one.

<!-- section: four-planes | objectives: 3.4.1 -->
## Four planes, four components

| Plane | Component | Role | Design consequence |
|---|---|---|---|
| Orchestration | SD-WAN Validator (formerly vBond) | First point of contact; authenticates every device, tells it where the Controllers and the Manager are, helps with NAT traversal | Must be reachable by all, normally at a public address behind a DNS name |
| Management | SD-WAN Manager (formerly vManage) | Configuration, templates, policy authoring, software, monitoring, APIs | The only component with a large state: needs backup and a recovery plan |
| Control | SD-WAN Controller (formerly vSmart) | Distributes routes, transport locators, keys and policies through OMP | Deploy at least two, active at the same time |
| Data | WAN Edge router (Cisco 8000 Series Secure Routers, Catalyst 8000) | Encrypts and forwards user traffic between sites | Traffic never crosses the control components |

The last line is the one that exam questions test. User packets go **directly from WAN Edge to WAN Edge** in IPsec tunnels. A Controller behaves like a BGP route reflector: it reflects information, it does not forward traffic. Its bandwidth is therefore no concern for user throughput, and its loss doesn't stop existing flows.

The requirement that this architecture meets is central policy over many sites and mixed transports. It is a poor fit for three stable sites on one MPLS service, where the platform costs more than the problem.

<!-- section: control-connections | objectives: 3.4.1 -->
## Who connects to whom

All control connections are DTLS or TLS and are always started by the WAN Edge, which suits sites behind NAT and stateful firewalls.

1. **WAN Edge to Validator**: on each transport, always DTLS, and temporary. Once the router knows the other components, the connection closes.
2. **WAN Edge to Manager**: one permanent connection over **one** transport only. You can influence which one, for example to keep management traffic off a metered cellular link (preference 0 on its interface).
3. **WAN Edge to Controllers**: permanent connections on each transport, to two Controllers by default. One OMP session per Controller runs on top.

DTLS over UDP is the default. TLS over TCP is available towards the Manager and the Controllers, and can be easier through strict firewalls.

The consequence for a firewall design: branches need **outbound** access only, while the components need inbound UDP ports open from the Internet, 12346 being the base port. The [Cisco Catalyst SD-WAN Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html) lists the exact ports per component and per core.

> **Exam trap.** A design where one transport cannot reach the control components still builds data tunnels on it if its locator is advertised through another transport. It has no control redundancy: if that other transport fails, the site loses control on both.

<!-- section: omp-and-tlocs | objectives: 3.4.1 -->
## OMP and TLOCs: the vocabulary of the overlay

The **Overlay Management Protocol (OMP)** runs between each WAN Edge and the Controllers, and between Controllers. It carries three kinds of routes:

- **OMP routes**: the prefixes of a site, for one service VPN;
- **TLOC routes**: the transport attachment points of a site, with their private and public addresses, preference, weight and site ID;
- **service routes**: network services, such as a firewall, that a site offers to others.

A **TLOC** (transport locator) identifies one WAN attachment with three values: the **system IP** of the router, a **color** and an **encapsulation** (IPsec or GRE). An OMP route points to a TLOC as its next hop, as a BGP route points to a next hop address, and it is usable only if a tunnel to that TLOC is up. Moving, preferring or hiding a site is done by acting on its TLOCs.

The **color** names the transport. It is more than a label:

- *private* colors (such as `mpls`, `metro-ethernet`, `private1` to `private6`) tell routers to use the private address, before NAT, to reach each other;
- *public* colors (such as `biz-internet`, `public-internet`, `lte`) tell them to use the address after NAT when one side is public.

Choosing `mpls` for a transport that applies NAT between sites is therefore a design fault: the routers try addresses that they cannot reach, and tunnels stay down.

The **site ID** groups routers of one location. Routers with the same site ID don't build tunnels between them: two data centers that share an ID by mistake have no direct tunnel. Policies refer to sites by this number, so a structured numbering plan (region, site type, number) pays off later.

By default OMP advertises connected, static and internal OSPF routes. The others are advertised only if you ask, [external OSPF routes](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html) included: a prefix that the core redistributes into OSPF stays local. OMP routes are not redistributed into the LAN protocol automatically. Plan both directions explicitly.

<!-- section: data-plane | objectives: 3.4.1 -->
## Data plane: tunnels, keys and segments

Without any restriction, each WAN Edge builds an IPsec tunnel to **every** TLOC of every other site, whatever the colors. That is a full mesh on day one.

**Keys without IKE.** In the default model, each router generates its own key for each TLOC and sends it to the Controllers in OMP, over the encrypted control connection. The others receive it from there. No peer-to-peer negotiation takes place, which is why the mesh scales. The default lifetime is 24 hours. The *pairwise keys* option gives a different key to each pair of routers, so a compromised router exposes less, at a cost in memory and processing.

**Path measurement.** BFD runs in every tunnel and cannot be turned off. By default it sends one probe per second and declares the tunnel down after seven losses. The same probes measure loss, latency and jitter for application-aware routing. The policy comes from the Controllers through OMP, but each router measures and chooses the path itself. By default, averages cover 10-minute intervals and the last six count, so leaving a degraded path ("brown-out") can take up to an hour, while a dead path is left after seconds.

**Segmentation.** A VPN here is a routing table, isolated end to end by a label in the packet.

| VPN | Use |
|---|---|
| 0 | Transport side: underlay interfaces and tunnels |
| 512 | Out-of-band management; ignored by OMP, never carried by the overlay |
| Others (1 to 511 commonly) | Service side: users, voice, guests, building systems |

Segments need no action from the provider and no extra tunnels, an advantage over one MPLS VPN per segment.

<!-- section: onboarding | objectives: 3.4.1 -->
## Onboarding and provisioning

Before any router joins, the Manager must hold the signed list of authorized devices, usually synchronized from the customer's Smart Account, and a configuration for the device. Then the sequence is always the same: **Validator, Manager, Controllers, data tunnels**.

| Method | How the router finds the Validator | Needs at the site | Fits |
|---|---|---|---|
| Plug and Play | Cisco's cloud redirect service | An automatic address (normally DHCP), DNS and Internet access | Many branches, no engineer on site |
| Bootstrap file | File on USB or flash, generated by the Manager from the serial number and configuration of the router | Someone to insert the medium | Static addresses, or MPLS without Internet access |
| One-time password | Token generated by the Manager | A virtual router image | Virtual and cloud routers |
| Manual | Typed in the CLI | An engineer | Laboratory, exceptions |

The choice depends on the transport present on day one. A site with only an MPLS circuit, without a path to the Internet, cannot use Plug and Play; the classic wrong answer is to promise it "zero-touch".

Three provisioning habits save trouble at scale:

- keep new routers in the **staging** state: they get control connections, configuration and software, but no overlay traffic, until the site is ready;
- attach configurations to groups of similar sites, with variables for the differences, instead of one configuration per site;
- onboard control components first, then data centers and hubs, then branches.

<!-- section: security-model | objectives: 3.4.1 -->
## Security of the fabric

The model is zero trust between components: nobody connects because it knows an address. A WAN Edge router checks that the **certificate** of a control component comes from a trusted authority and carries the same **organization name**. The control components check the router's certificate, and its serial number in the **authorized list**.

- Most hardware routers carry a factory certificate protected in a chip. Virtual routers, and the ASR 1002-X, have none: they use a one-time password first and then receive a certificate.
- To remove a stolen router, mark it invalid in the list. It loses its control connections and the other sites drop its tunnels.
- The transport interface accepts only the services that you allow; SSH and NETCONF, for example, are blocked by default. A branch router can therefore face the Internet directly, though local Internet access for users still needs a firewall function.
- Confidentiality covers site-to-site traffic only. Traffic that leaves directly to the Internet is not in the fabric, and needs on-box security or a cloud security service.

<!-- section: failure-behavior | objectives: 3.4.1 -->
## What still works when a component fails

| Lost | Still works | Stops |
|---|---|---|
| Validator | All traffic, existing control connections | New routers, and routers that must reconnect |
| Manager | All traffic, routing, policies already sent | Changes, central visibility, API integrations |
| One of two Controllers | Everything | Redundancy |
| All Controllers | Forwarding with the last known routes, for the OMP graceful restart time (12 hours by default) | Routing updates, new keys, policy changes |
| One transport at a site | Tunnels on the other transport | The capacity of that link |

After the graceful restart time, routes learned through OMP are removed and the overlay stops. The IPsec key lifetime must stay at least twice as long as that timer, otherwise the keys expire first. The defaults, 24 and 12 hours, respect the rule; a change to only one of them may not.

> **Exam tip.** "The data center that hosts all Controllers is lost: what happens to branch-to-branch traffic?" It continues, for a limited time, with the last known information.

<!-- section: worked-example | objectives: 3.4.1 -->
## Worked example: onboarding a retail chain

**Requirements.** 300 shops, opened by shop staff, not engineers. 260 have broadband with DHCP; 40 have only an MPLS circuit with static addresses and no Internet access. Payment traffic must stay isolated from guest Wi-Fi. A stolen router must be excluded within minutes.

| Option | Verdict |
|---|---|
| Plug and Play everywhere | Fails on the 40 MPLS shops: no path to the redirect service |
| Engineer with CLI in each shop | Meets the technical needs, fails on staffing |
| One MPLS VPN for payments, one for guests | Depends on the provider and does not cover broadband shops |
| **Plug and Play for 260, bootstrap file on USB for 40, one service VPN per segment** | Meets all |

**Choice.** Serial numbers are loaded in advance and routers stay in staging until the opening day. For the 40 MPLS shops, the control components must be reachable through the MPLS network, for example through the data center; without this path the bootstrap file changes nothing. Payments and guests use two service VPNs, and marking a stolen router invalid excludes it.

<!-- section: key-points -->
## Key points

- Validator orchestrates, Manager manages, Controllers distribute routes and policy, WAN Edge routers forward. User traffic never crosses the first three.
- A TLOC is system IP, color and encapsulation; routes point to TLOCs, and the color decides between private and public addresses.
- Keys travel in OMP; there is no IKE between sites in the default model.
- The default overlay is a full mesh, with BFD in every tunnel.
- Certificates, organization name and authorized serial list admit a device; removing it from the list excludes it.
- Loss of the Manager or the Validator doesn't stop traffic; loss of all Controllers does after the graceful restart time.
- Plug and Play needs an automatic address (normally DHCP), DNS and Internet access; otherwise use a bootstrap file.
