A WAN service is a contract about **who does what**: who routes, who encrypts, who repairs, and what the provider can see. This chapter compares the services by those questions, then designs site-to-site connectivity with provider Layer 2 and Layer 3 VPNs. Overlays that you build yourself (IPsec, DMVPN, GET VPN) are in chapter 32, redundancy in chapter 33 and SD-WAN design in chapters 34 and 35.

<!-- section: selection-criteria | objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5 -->
## Compare the options by requirement

| Option | What you receive | Meets | Main limit |
| --- | --- | --- | --- |
| DWDM wavelength or dark fiber | Layer 1: light between two points | Very high bandwidth, lowest delay, any protocol (Ethernet, Fibre Channel) | Needs fiber; metropolitan or regional distances; cost |
| Metro Ethernet, Layer 2 VPN | Layer 2: Ethernet between sites | Full control of routing, non-IP traffic, extended VLANs | You own every adjacency; faults can spread between sites |
| MPLS Layer 3 VPN | Layer 3: routed any-to-any network | Many sites, no full mesh to manage, QoS classes from the provider | Provider sees and influences your routing; delivery time; price per Mbps |
| 4G/5G | IP access without a cable | Fast deployment, mobile or temporary sites, path diversity | Variable performance, usage charges, coverage |
| SD-WAN edge over any of these | An encrypted overlay with application policy | Several transports used at the same time, central policy | Controllers and licenses; still needs good underlays |

None of the first four encrypts your data by default. A VPN from a provider is **separation, not confidentiality**: if the requirement says "encrypted", add IPsec, GET VPN or MACsec.

<!-- section: dwdm | objectives: 3.1.4 -->
## DWDM

Dense wavelength-division multiplexing carries many wavelengths on one fiber pair, each an independent channel with its own bit rate and protocol. You either light dark fiber with your own optics or rent a wavelength.

**Choose it** for data center pairs with storage replication, or for campuses that need several 10 or 100 Gbps links where fiber pairs are scarce: adding capacity means adding a wavelength, not a cable.

Design points:

- **Distance is delay.** Light needs about 5 microseconds per kilometer of fiber, one way. Two data centers 80 km apart have 0.8 ms of round-trip time before any device adds its share. Synchronous replication lives within that budget; use the length of the fiber route, not the distance on a map.
- **Protection is a choice.** An unprotected wavelength fails with its fiber. Either buy optical protection over a second route (the only choice for a client that cannot change path by itself), or buy two unprotected wavelengths on different routes and let ECMP routing use both.
- **All channels share the fate of the fiber.** Ten wavelengths on one fiber pair are one failure domain.
- **No routing and no encryption** are included. MACsec fits Ethernet channels well, because the devices at both ends are direct neighbors; Fibre Channel needs its own encryption.

<!-- section: layer2-services | objectives: 3.1.1, 3.1.3 -->
## Metro Ethernet and Layer 2 VPN services

Metro Ethernet services are defined by the shape of the connection, whatever technology the provider uses underneath:

| Service | Shape | Typical provider technology | Use |
| --- | --- | --- | --- |
| E-Line | Point to point | Pseudowire (VPWS, EoMPLS) | Data center interconnect, headquarters to one large site. **Port-based** (EPL) uses a whole port; **VLAN-based** (EVPL) multiplexes several E-Lines on one port, one VLAN tag each |
| E-LAN | Any to any: the provider behaves like a switch | VPLS or EVPN | A few sites in one region that exchange traffic directly. The provider may limit the MAC addresses it learns; an E-Line needs no MAC learning |
| E-Tree | Hub (root) to spokes (leaves); leaves cannot talk to each other. Several roots are possible and reach one another: make a second data center a root too | VPLS or EVPN with leaf isolation | Branches that need only the hub, wholesale or guest access |

**VPLS or EVPN?** Both offer a multipoint Ethernet service. With VPLS, provider devices learn MAC addresses by flooding, and a dual-homed site can use only one active link. EVPN advertises MAC addresses in BGP and supports **all-active multihoming**. If a stem asks for two active links from one site to a multipoint Layer 2 service, EVPN is the answer.

> **Exam trap.** E-LAN and E-Tree are not interchangeable. If branches must exchange voice traffic directly, E-Tree fails. If branches must **not** reach each other, E-LAN needs filters that E-Tree makes unnecessary.

<!-- section: l2vpn-design | objectives: 3.2.2 -->
## Designing site-to-site with a Layer 2 VPN

The provider is transparent: your routers see one another as direct neighbors, and **you own the routing**.

| Advantage | Its price |
| --- | --- |
| Any protocol: IPv6, multicast, IS-IS, without asking the provider | You design, scale and troubleshoot it all |
| Convergence depends on your IGP | A failure in the provider cloud may leave your interface **up**: use BFD to detect it |
| Same subnet possible at both sites | Broadcast storms and loops can cross the WAN |

Rules:

- **Connect routers, not switches.** A router ends the broadcast domain at each site and shows the provider one MAC address. Extend a VLAN only for a real requirement (cluster, migration), and then prefer an overlay with loop protection, such as VXLAN EVPN over routed links.
- **Count adjacencies.** On one E-LAN, *n* routers form up to n(n−1)/2 adjacencies: 10 for 5 sites, 1,225 for 50. OSPF reduces them with a designated router, but each site still floods to all. The broadcast network type also assumes that every router reaches every other: if the provider loses the path between two sites only, their traffic is dropped. The point-to-multipoint type sends it through a third site, at the price of more adjacencies. Cisco's Layer 2 WAN guide limited its validated design to 25 remote routers per VLAN: treat it as a guideline and split larger networks into several VLANs or a hub-and-spoke design.
- **Check the MTU** end to end, including 802.1Q tags, MACsec or MPLS labels of your own.
- **Shape per remote site.** If the hub has 1 Gbps and a branch 50 Mbps, the hub can overrun the branch and the provider drops without looking at priorities. Use hierarchical QoS at the hub: a shaper per site with queuing inside it.
- **Encrypt** with WAN MACsec if the service carries its frames transparently, EAPOL key negotiation included (some routers can change the EAPOL destination address when the provider drops it), or with IPsec.

<!-- section: l3vpn-design | objectives: 3.1.2, 3.2.3 -->
## Designing site-to-site with an MPLS Layer 3 VPN

Your customer edge (CE) router peers only with the provider edge (PE) router. The provider keeps your routes in a VRF, carries them in MP-BGP and delivers any-to-any reachability. Adding site 51 needs one adjacency, not 50. In exchange, routing is **shared responsibility**: the provider's timers, route limits and policies are part of your convergence. One summary per site keeps you under a route limit.

The central decision is the PE-CE protocol:

| PE-CE routing | Choose it when | Watch for |
| --- | --- | --- |
| Static | Single-homed small site | No failure detection beyond the link; provider must act on each change |
| eBGP | The usual choice, and necessary in practice with two providers: policy, attributes, clear demarcation | Same AS number on all sites: a CE drops routes that contain its own AS |
| OSPF | The provider offers it and the sites already run OSPF | Remote routes appear as inter-area or external: a backdoor link wins |
| EIGRP | The provider offers it and the sites run EIGRP | Loops with backdoor links or two PE connections: Site of Origin, with the **same** value on all the connections of a site and another value for each other site |

Failure modes to recognize:

- **Same AS at all sites.** Remote prefixes are missing although the PE advertises them. Cures: the provider replaces your AS with its own (`as-override`), or your CE accepts its own AS a limited number of times (`allowas-in`), or each site gets its own private AS.
- **OSPF backdoor.** Two sites in the same area have a slow private link. OSPF always prefers its intra-area path, so the backup carries all traffic. A **sham link** between the PEs makes the VPN path intra-area too, and cost then decides.
- **Transit site.** A branch with two providers readvertises the routes of one to the other, and becomes a transit path when a hub link fails. Advertise only local routes:

```text
ip as-path access-list 10 permit ^$
route-map NO-TRANSIT permit 10
 match as-path 10
router bgp 65010
 neighbor 192.0.2.1 route-map NO-TRANSIT out
```

- **Not any-to-any.** To force traffic through a central site (firewall, internet exit), ask for a hub-and-spoke VPN: branches import only the hub's route target, and the hub announces a default route. Separate VPNs can also reuse the same addresses.
- **Multicast and IPv6.** The basic service is IPv4 unicast. The provider must offer multicast VPN and IPv6 VPN, or you tunnel this traffic yourself.
- **QoS.** The provider honors only the classes in the contract. Map your classes to them before the handoff (chapter 42). Several sites can fill the circuit of one site together, so only the output queue of the PE can protect its voice: a shaper at one site is not enough.

> **Exam trap.** "The enterprise wants the provider to take no part in its routing" points to a Layer 2 VPN. "A small team wants to add sites without managing a mesh" points to a Layer 3 VPN. Bandwidth is not the criterion: both exist at the same speeds.

<!-- section: cellular | objectives: 3.1.5 -->
## 4G and 5G access

| Requirement | Role of cellular |
| --- | --- |
| Shop open in two weeks, fiber in three months | Primary link first, backup later |
| Survive a cable cut in the street | Backup with real path diversity: no shared duct |
| Vehicles, building sites, kiosks | Only realistic primary link |

Limits that decide:

- **Addressing.** The router usually receives a dynamic address, often behind the operator's NAT, so nobody can open a connection to it. The branch must start the tunnel (DMVPN spokes and SD-WAN edges do), or you buy a private APN or a static public address.
- **Cost by usage.** Routing hellos, probes and backups consume the data plan even on an idle link. Restrict the applications allowed during backup.
- **Variable quality.** Bandwidth and delay depend on signal and load. Survey the signal (RSRP) of each operator at the site, and plan an external antenna with a short, low-loss cable. Two SIM cards from two operators protect against an operator failure, but one modem uses only one SIM at a time: no added bandwidth, and a failover that starts only after several minutes. Two active connections need two modems.

5G adds bandwidth and lower latency where coverage exists, not a guarantee: only a contract, such as a network slice with an SLA, gives one.

<!-- section: sdwan-edge | objectives: 3.1.6 -->
## The SD-WAN customer edge

With Cisco Catalyst SD-WAN, the customer edge becomes a **WAN Edge router** that builds IPsec tunnels over any transport. The underlay only has to connect the tunnel endpoints, so the provider no longer learns your user prefixes, and PE-CE routing shrinks to a default route or a minimal BGP session.

| Placement | Choose it when | Price |
| --- | --- | --- |
| WAN Edge **replaces** the CE | Branches: one device, simple routing | A cutover for the site; voice or other functions of the old router must be supported |
| WAN Edge **behind** the existing CE | Data centers during migration; the CE keeps the path to sites not yet migrated | One more device and hop; care with routing between the two |

Each transport is marked with a color, and all transports can be active together. Cellular can be active, or a circuit of last resort that stays silent until all others fail.

Migrate the **data center first**: it becomes the transit between migrated and other sites. Then convert each branch completely. A branch that routes through both the overlay and the old WAN risks loops and becoming a transit site. If both must stay for a time, let the branch announce only its own prefixes on each side.

> **Exam trap.** SD-WAN does not replace the transport. Two overlays over two circuits in the same duct fail together, and loss on every path cannot be routed around.

<!-- section: worked-example | objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.5, 3.2.2, 3.2.3 -->
## Worked example: 120 clinics and two data centers

Requirements: (1) 120 clinics exchange voice directly; (2) a three-person team that cannot operate a routing mesh; (3) four QoS classes honored by the provider in normal operation; (4) the two data centers, 60 km apart, exchange Fibre Channel storage traffic and 10 Gbps of Ethernet; (5) each clinic survives a cable cut; (6) patient data encrypted on every link.

| Option | Verdict |
| --- | --- |
| One E-LAN for all sites | Fails 2 (more than 7,000 possible adjacencies, one broadcast domain) and 4 (Ethernet only) |
| E-Tree | Fails 1: leaves cannot talk to each other |
| Cellular only | Fails 3: no class guarantee |
| MPLS Layer 3 VPN for all, data centers included | Meets 1, 2 and 3; fails 4 (carries IP only), 5 and 6 |
| **Layer 3 VPN with eBGP for clinics, cellular backup, IPsec over both, and wavelengths on two diverse routes with encryption between data centers** | **Meets all six** |

Details that finish the design: a different AS per clinic or `as-override`; a no-transit filter; clinics start the cellular tunnel; only voice and clinical applications use the backup.

<!-- section: key-points -->
## Key points

- Layer 1: DWDM, for bandwidth and delay (about 5 µs per km). Layer 2: you route. Layer 3: the provider routes with you.
- Provider VPNs separate customers but do not encrypt.
- E-Line point to point, E-LAN any to any, E-Tree hub to leaves. EVPN gives all-active multihoming; VPLS does not.
- On a Layer 2 WAN: routers at the edge, BFD, limited neighbors per VLAN, shaping per site.
- On a Layer 3 VPN: eBGP by default; know `as-override`, `allowas-in`, sham link, Site of Origin and the no-transit filter.
- Cellular: diversity and speed of deployment, but dynamic addresses, NAT and usage costs.
- SD-WAN edge: replace the CE in branches, keep it in data centers during migration, data center first.
