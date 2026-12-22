Cisco Catalyst SD-WAN gives each function of a classic router its own component. The SD-WAN Validator (formerly vBond) onboards devices and helps them traverse NAT. The SD-WAN Manager (formerly vManage) configures and monitors everything. The SD-WAN Controller (formerly vSmart) runs the control plane with the Overlay Management Protocol (OMP), and the WAN Edge routers forward user traffic. This chapter covers the first three components, the identity every device needs, and what OMP carries: TLOCs and vRoutes. The data plane and the Edge platforms come in the next chapter.

<!-- section: planes-and-components | objectives: 1.1.1, 1.1.2, 1.1.3 -->
## Four planes, three control components

Cisco's Catalyst SD-WAN design guide describes four planes. The Solution Overview names only a control plane and a data plane, and notes that some discussions also separate management and orchestration. The exam uses all four names:

| Plane | Component | Role | Control protocol |
| --- | --- | --- | --- |
| Orchestration | SD-WAN Validator (formerly vBond) | Authenticates joining devices, tells them where the Controllers and the Manager are, discovers NAT | Always DTLS |
| Management | SD-WAN Manager (formerly vManage) | Configuration, provisioning, monitoring, upgrades, licenses | DTLS by default, or TLS |
| Control | SD-WAN Controller (formerly vSmart) | OMP: distributes routes, TLOCs, encryption keys and policies | DTLS by default, or TLS |
| Data | WAN Edge routers | Forward user traffic in IPsec or GRE tunnels monitored by BFD | IPsec or GRE, BFD |

Together, the Validator, Manager and Controller are the SD-WAN Control Components, and they carry no user traffic. They can be hosted by Cisco in the cloud (ordered through the Cisco Catalyst SD-WAN portal, formerly the Self-Service Portal), on premises, or self-managed in AWS or Azure (chapter 21).

Every device needs four values before it can join:

| Value | Purpose | Rule to remember |
| --- | --- | --- |
| System IP | Identifies the device, like a router ID; OMP and BFD peer on it | A unique /32 outside 0.0.0.0/8, 127.0.0.0/8, 224.0.0.0/4 and 240.0.0.0/4 |
| Site ID | Identifies the site; routers with the same site ID build no tunnel to each other by default | Same value on all routers of one site |
| Organization name | Proves that the device belongs to your overlay | Case-sensitive, identical everywhere, must match the organization unit (OU) of the certificates |
| Validator address | The first device to contact | Cisco recommends a DNS name |

On an IOS XE Catalyst SD-WAN router in controller mode, they sit under `system`:

```text
Edge1# config-transaction
Edge1(config)# system
Edge1(config-system)# system-ip 10.255.255.1
Edge1(config-system)# site-id 100
Edge1(config-system)# organization-name example-corp
Edge1(config-system)# vbond validator.example.com
Edge1(config-system)# commit
```

The command is still `vbond`: product names changed, keywords did not. Traffic is separated into VPNs. VPN 0 is the transport (WAN) VPN, VPN 512 is out-of-band management, and service VPNs for user traffic range from 1 to 65527. IOS XE calls them VRFs: VPN 0 is the global table, VPN 512 is the `Mgmt-intf` VRF, and a service VPN is a VRF with a numeric name.

> **Exam trap.** The system IP isn't an interface address and needs no route on the transport. OMP peers on the system IP, not on the address of the WAN interface.

<!-- section: validator-orchestration | objectives: 1.1.1 -->
## SD-WAN Validator: the orchestration plane

Every device contacts the Validator first, so it is the one component that must have a public IP address that all devices can reach. Devices are configured with that address, or better with a DNS name: changing a configured IP address brings the connections down, and a DNS name can resolve to several Validators for redundancy. On the Validator itself, the `vbond` command with the `local` keyword makes the device act as the Validator. It always uses DTLS on port 12346.

When a WAN Edge router boots, onboarding runs in this order:

1. The router opens a DTLS connection to the Validator. The Validator sees the outer, post-NAT address and maps it to the router's own address.
2. The router authenticates the Validator: the organization name in the Validator's certificate must match its own, and the certificate chain must validate against the root CA.
3. In parallel with step 2, the Validator authenticates the router: the router signs a 256-bit random challenge and returns its serial number, chassis number and board ID certificate. The serial and chassis numbers must be on the authorized device list that the Manager pushed.
4. The Validator sends the addresses and serial numbers of the Controllers and the Manager, and announces the new router to the Controllers.
5. The router connects to the Manager and the Controllers, then tears down its Validator connection.

An Edge router's Validator connection is therefore temporary, one per transport. It becomes permanent only while the router is "out of equilibrium", meaning it has fewer control connections or OMP sessions than it should. By contrast, every core of each Manager and each Controller keeps a permanent DTLS connection to every Validator. Validators don't connect to each other.

> **Exam trap.** The Validator authenticates and redirects. The Manager holds the configuration, and the Controller distributes routes and keys.

<!-- section: nat-traversal | objectives: 1.1.1 -->
## NAT traversal and control ports

Any device may sit behind NAT without knowing it. The Validator acts as a STUN server (Session Traversal Utilities for NAT): it learns each device's private address and port (the interface address, before NAT) and its public address and port (after NAT). Each TLOC carries both pairs. Without NAT they are the same. The colors of the two ends decide which address a peer targets:

| Situation | Address used |
| --- | --- |
| Both sides use a private color (`mpls`, `metro-ethernet`, `private1` to `private6`) | Private |
| One or both sides use a public color (`biz-internet`, `public-internet`, `lte` and the others) | Public |
| Public colors with the same site ID | Private |
| Private colors behind NAT, same `carrier` setting | Private |
| Private colors behind NAT, different `carrier` setting | Public |

Full-cone (one-to-one), restricted-cone and port-restricted-cone NAT all work. Symmetric NAT works on one side of a tunnel only: a router behind it can't build a BFD tunnel to a peer behind symmetric, address-restricted or port-restricted NAT. Its control connections must use TLS, because DTLS control connections don't work through symmetric NAT. Cisco recommends one-to-one NAT at hubs and data centers.

Control connections use the base port 12346 plus a `port-offset` (0 to 19, default 0). When an attempt fails, an Edge router port-hops in steps of 20 through 12346, 12366, 12386, 12406 and 12426, then starts again. Port hopping is on by default on Edge routers and off on the Manager and Controllers. From IOS XE Catalyst SD-WAN 17.18.1a, the Port Hop field of the tunnel settings in SD-WAN Manager is deprecated: Full Port Hop, set per TLOC and off by default, replaces it. The Validator never hops. Cisco recommends turning it off on hub and data center routers, because a hop disrupts the tunnels of every site that uses them. Multi-core Managers and Controllers use one base port per core. For the Manager, DTLS uses 12346, 12446 and so on, and TLS uses 23456, 23556 and so on.

> **Exam tip.** One router behind symmetric NAT can't keep its control connections up: the fix is TLS. Opening more ports or changing the color won't help.

<!-- section: manager-management | objectives: 1.1.2 -->
## SD-WAN Manager: the management plane

The Manager is the single interface to the overlay. It holds the configuration (configuration groups, feature and CLI templates, policies), provisions devices, and manages certificates and the authorized device list. It also monitors devices and runs software upgrades and licensing. Administrators reach it over HTTPS (TCP 443), in the GUI or through its REST API.

After an Edge router and the Manager authenticate each other (DTLS or TLS), the Manager pushes the configuration with NETCONF over that control connection. An Edge router keeps one permanent connection to one Manager instance, over a single transport. The tunnel interface's `vmanage-connection-preference` (0 to 8, default 5) chooses that transport: the higher value wins, 0 means never, and at least one tunnel interface must stay above 0. A typical use is 0 on a metered LTE link.

The Manager isn't in the forwarding path. If it becomes unreachable, Controllers keep distributing routes and routers keep forwarding, but you can't change configuration or collect statistics. Managers run standalone or as a 3- or 6-node cluster (members no more than 4 ms apart), and a standby cluster can provide disaster recovery.

> **Exam trap.** A centralized control or data policy is built in the Manager but enforced by the Controller, which applies it to OMP updates or passes it on to the routers. "Which component applies the policy?" The Controller.

<!-- section: controller-omp | objectives: 1.1.3 -->
## SD-WAN Controller and OMP: the control plane

The Controller works like a BGP route reflector. Each Edge router opens a DTLS or TLS connection to two Controllers by default over each transport (`max-omp-sessions` and `max-control-connections` change this). It runs a single OMP session per Controller, peering on system IPs, however many transports are up. Edge routers never exchange OMP routes with each other: the Controllers receive everything, apply centralized control policy and reflect the result. Controllers are active/active and form a full mesh of connections between themselves.

OMP carries three kinds of routes:

| OMP route type | Content |
| --- | --- |
| OMP routes (vRoutes) | Service-side prefixes of a site, with the TLOC to reach them |
| TLOC routes | Each router's transport attachment points, with addresses and encryption keys |
| Service routes | Services such as a firewall at a site, used by service insertion (chapter 51) |

Connected, static, and OSPF or OSPFv3 intra-area and inter-area routes are redistributed into OMP automatically. BGP, EIGRP, LISP, IS-IS and external OSPF routes must be advertised explicitly, and OMP routes aren't redistributed into a site protocol automatically. On IOS XE, the administrative distance of OMP is 251, higher than iBGP (200), so a site protocol's route to the same prefix wins.

Controllers also distribute the data plane keys. Each router generates a key per TLOC and sends it in its TLOC routes, and the Controllers reflect it. By default, no IKE runs between Edge routers (chapter 12 covers the optional IKEv2 keying of Release 26.2.1). If every Controller is lost, OMP graceful restart (on by default, 43,200 seconds, or 12 hours) lets routers keep forwarding with the last information they received.

> **Exam trap.** "Edge routers exchange routes over OMP" is always wrong. OMP runs between routers and Controllers, and between Controllers. User traffic flows directly between routers, but routes and keys always go through the Controllers.

<!-- section: tloc-and-vroute | objectives: 1.1.3 -->
## TLOCs and vRoutes

A TLOC (transport locator) is where a router attaches to a transport. It is identified by system IP, color and encapsulation. An IOS XE router can have up to eight TLOCs. Configuring both IPsec and GRE on one tunnel interface creates two TLOCs with the same color.

| TLOC route attribute | Meaning |
| --- | --- |
| Private and public address and port | Pre-NAT and post-NAT endpoints learned with the Validator |
| Color and encapsulation | Transport label (public or private) and IPsec or GRE |
| Carrier | Chooses private or public address between private colors behind NAT |
| Preference | Higher is preferred among TLOCs |
| Weight | Shares traffic among TLOCs of equal preference |
| Site ID, tag | Identify the site and mark routes for policy |

A vRoute is Cisco's other name for an OMP route: a prefix in a VPN whose next hop is a TLOC, not an IP address. It carries the TLOC, the originator (the advertising router's system IP), the origin protocol and metric, the OMP preference, the site ID, the tag and the VPN. A prefix advertised by a router with two transports therefore appears as two OMP paths, one per TLOC. From IOS XE Catalyst SD-WAN 17.18.2, a Controller can instead send one advertisement per system IP to the peers that support it; it returns to one per TLOC for older peers, or when a control policy treats the TLOCs differently.

Best-path selection checks validity and active over stale paths first, then the lower administrative distance and the higher OMP route preference. After the Multi-Region Fabric checks (chapter 13), it compares the higher TLOC preference, then the origin type (connected first, iBGP last among the protocols), the lower origin metric and finally the lower private IP address. Chapter 33 details the list. A path is installed only if the BFD session to its TLOC is up. By default, a router keeps up to four equal paths and a Controller sends up to four paths per prefix.

> **Exam tip.** OMP route preference ranks prefixes from different sites, and TLOC preference ranks the transports to one site. Higher wins for both, and OMP route preference is compared first.

<!-- section: key-points -->
## Key points

- Orchestration: SD-WAN Validator (formerly vBond). Management: SD-WAN Manager (formerly vManage). Control: SD-WAN Controller (formerly vSmart). Data: WAN Edge routers.
- Each device needs a unique system IP, a site ID, the case-sensitive organization name of the certificates and the Validator address, ideally a DNS name.
- The Validator needs a public IP address. It authenticates new devices against the authorized list, hands them the Controller and Manager addresses, and acts as a STUN server.
- Private colors on both ends use private addresses. Otherwise public addresses are used, except between public colors with the same site ID. Symmetric NAT works on one side only and needs TLS control connections.
- Base port 12346. Edge routers port-hop in steps of 20 and the Validator never does. Disable port hopping at hubs.
- An Edge router keeps one Manager connection on one transport (`vmanage-connection-preference`, default 5) and two Controllers per transport, with one OMP session per Controller.
- OMP carries vRoutes, TLOC routes and service routes, plus keys. OMP AD is 251 on IOS XE, and graceful restart lasts 12 hours by default.
- A TLOC is a system IP, a color and an encapsulation. A vRoute's next hop is a TLOC, usable only while its BFD session is up.
