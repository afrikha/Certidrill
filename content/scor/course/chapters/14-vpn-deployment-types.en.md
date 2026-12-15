"VPN" covers very different designs: a crypto map between two firewalls, a routed tunnel interface, a hub whose branches build direct tunnels on demand, a tunnel-less group key over an MPLS core, or a laptop running Cisco Secure Client over TLS. SCOR topic 1.6 asks you to **describe** these deployment types: their building blocks, the topology each fits, and which requirement points to it. FTD VPN configuration comes in a later chapter.

<!-- section: vpn-landscape | objectives: 1.6.1 -->
## Site-to-site and remote access, policy-based and route-based

Two questions classify every VPN.

**Who are the endpoints?** A **site-to-site** VPN joins two networks: gateways build the tunnel, and hosts behind them need no VPN software. A **remote access** VPN joins one user device to a network: the device runs a client and terminates on a headend.

**How is traffic selected for encryption?** In a **policy-based** VPN, traffic is secured "using a static policy using protected networks": a crypto ACL (or the protected networks of the topology) lists what must be encrypted. In a **route-based** VPN, traffic is selected by **routing** into a virtual tunnel interface (VTI): whatever the routing table sends out of the tunnel is encrypted.

| Deployment type | Kind | Selection | Typical topology | Key building blocks |
| --- | --- | --- | --- | --- |
| Crypto map IPsec | Site-to-site | Policy-based (crypto ACL) | Point-to-point, few peers | IKEv1 or IKEv2, ESP |
| Static VTI (sVTI) | Site-to-site | Route-based | Always-on point-to-point | `tunnel mode ipsec ipv4`, IPsec profile |
| Dynamic VTI (dVTI) | Site-to-site hub or remote access headend | Route-based | Hub and spoke, on-demand sessions | Virtual template cloned per session |
| DMVPN | Site-to-site | Route-based (mGRE) | Hub and spoke with dynamic spoke-to-spoke | mGRE, NHRP, IPsec profile, routing protocol |
| FlexVPN | Site-to-site and remote access | Route-based (VTIs) | Point-to-point, hub and spoke, spoke-to-spoke | IKEv2, sVTI and dVTI, NHRP for shortcuts |
| GETVPN | Site-to-site over a private WAN | Group policy from a key server | Any-to-any, tunnel-less | GDOI, key server, group members |
| SSL VPN (Secure Client) | Remote access | Client tunnel (full or split) | Many users to one headend | TLS, optional DTLS, or IPsec IKEv2 |

> **Exam trap.** "Route-based" does not mean "uses a routing protocol". A static VTI with a static route is route-based; a crypto map with a crypto ACL is policy-based even if OSPF runs elsewhere on the router. The difference is how packets are chosen for encryption.

<!-- section: standards-ipsec | objectives: 1.6.1 -->
## Standards-based IPsec and crypto maps

"Standards-based IPsec" means the IETF suite, which interoperates with third-party peers.

| Component | Role | Standard and transport |
| --- | --- | --- |
| IKE | Authenticates the peers (pre-shared key or certificates), negotiates algorithms, derives keys | IKEv2 (RFC 7296) replaced IKEv1; UDP 500, UDP 4500 when a NAT is detected |
| ESP | Encrypts and authenticates the data | IP protocol 50; inside UDP 4500 behind a NAT |
| AH | Authenticates only, no encryption; does not survive NAT | IP protocol 51, rarely used |
| Tunnel mode | New outer IP header between the gateways | Site-to-site default, required for VTIs |
| Transport mode | Original IP header kept, payload protected | Used when the traffic is between the peers themselves (GRE over IPsec, DMVPN) |

IKEv2 establishes the IKE SA and the first child SA with **four messages** (`IKE_SA_INIT` and `IKE_AUTH`), against six plus three for IKEv1 main mode and quick mode. When a NAT sits between the peers, RFC 7296 requires the tunneled packets to be UDP-encapsulated so that NAT devices can tell endpoints apart: that is NAT traversal on UDP 4500.

A **crypto map** is the classic policy-based form: the crypto ACLs of the two peers must mirror each other, and only unicast traffic matched by the ACL is protected, so no routing protocol multicast, and every new subnet means editing ACLs on both ends. Cisco announced the end-of-life dates for the static and dynamic crypto map features in IOS XE 17.6; the **multi-SA VTI** (IOS XE 16.12 and later) is its replacement: a tunnel interface whose `tunnel protection ipsec policy ipv4` crypto ACL builds one SA per selector, backward compatible with crypto map and other policy-based peers. On FTD, a policy-based topology generates the access lists from the protected networks and supports only point-to-point topologies when you use ACL-based selection.

> **Exam tip.** Requirement "connect to a partner's non-Cisco firewall" points to standards-based IPsec (IKEv2, ESP), on a VTI: a static VTI if the partner supports route-based tunnels, a multi-SA VTI if it is policy-based (crypto maps still interoperate, but their end of life is announced). DMVPN, GETVPN and FlexVPN shortcuts are Cisco designs: the partner would need matching features.

<!-- section: virtual-tunnel-interfaces | objectives: 1.6.1 -->
## Virtual tunnel interfaces: static and dynamic

Cisco's IOS XE guide defines IPsec VTIs as "a routable interface type for terminating IPsec tunnels". Because the tunnel is an interface, the routing table decides what is encrypted, routing protocols can run over it, and interface features (QoS, ACLs, NAT, zone-based firewall) apply to the clear-text traffic on the tunnel while features for encrypted packets stay on the physical outside interface.

```text
R1(config)# crypto ipsec profile VTI-PROF
R1(ipsec-profile)# set transform-set TS-AES256
R1(ipsec-profile)# exit
R1(config)# interface Tunnel10
R1(config-if)# ip address 172.16.10.1 255.255.255.252
R1(config-if)# tunnel source GigabitEthernet0/0/0
R1(config-if)# tunnel destination 198.51.100.2
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel protection ipsec profile VTI-PROF
```

| | Static VTI (sVTI) | Dynamic VTI (dVTI) |
| --- | --- | --- |
| Use | Always-on site-to-site tunnel between two sites | Scalable hub or remote access headend: one virtual access interface per session |
| Configuration | `interface Tunnel` with a fixed `tunnel destination` | `interface virtual-template N type tunnel`, cloned for each peer |
| IPsec SAs | Plain sVTI: a single SA, traffic selector "IP any any"; multi-SA VTI (16.12+): one SA per crypto ACL entry | Multiple IPsec SAs |
| Lifetime | Configured permanently | Virtual access interface removed when the session closes |
| IKE version on IOS XE | IKEv1 or IKEv2 | IKEv2 only through FlexVPN; IKEv1 with the legacy crypto map configuration |

Restrictions that show up in questions: the transform set of an IPsec-mode VTI (`tunnel mode ipsec ipv4`) **must be in tunnel mode**; a VTI carries both unicast and multicast encrypted traffic; on FTD, VTIs exist in routed firewall mode only, a dynamic VTI supports only hub-and-spoke topologies and IKEv2, and access control rules must permit the VPN traffic because the `sysopt permit-vpn` bypass does not apply to route-based VPNs.

> **Exam trap.** A VTI does not need a crypto ACL; adding traffic to the tunnel is a routing change (static route or routing protocol), not an ACL edit. If a question says "new subnets are added every month and no VPN configuration change is allowed", the answer is a route-based design with a dynamic routing protocol.

<!-- section: dmvpn | objectives: 1.6.1 -->
## DMVPN

Dynamic Multipoint VPN combines **multipoint GRE** (one tunnel interface for all peers), **NHRP** (Next Hop Resolution Protocol, which maps tunnel addresses to public "NBMA" addresses) and **IPsec** applied with `tunnel protection ipsec profile`. The hub is the NHRP server: spokes register their public address with it at startup, and the hub configuration does not grow as spokes are added. Spoke-to-spoke tunnels are built **on demand** when traffic flows between spokes, and torn down after a period of inactivity. IPsec transport mode is the recommended mode for DMVPN; with it, NHRP can learn and use the NAT public address of a spoke behind NAT (NAT-Transparency Aware DMVPN).

| Phase | Spoke tunnel | Spoke-to-spoke | Routing |
| --- | --- | --- | --- |
| 1 | Point-to-point GRE toward the hub (`tunnel destination`) | Never: all traffic hairpins through the hub | Hub can summarize |
| 2 | mGRE (`tunnel mode gre multipoint`) | Direct tunnel when the routing next hop is the remote spoke | No summarization on the hub; hubs daisy-chained |
| 3 | mGRE, NHRP redirect on the hub and shortcut on spokes | Direct tunnel after an NHRP redirect from the hub | Hub summarizes; hierarchical hubs; OSPF point-to-multipoint possible |

Because DMVPN tunnels are GRE, they carry routing protocol multicast, so EIGRP, OSPF and BGP run over them.

> **Exam trap.** DMVPN is not an encryption protocol. Without `tunnel protection`, a DMVPN carries clear GRE: the encryption always comes from IPsec. And the spoke-to-spoke tunnel is dynamic: a question claiming that DMVPN needs a static tunnel between every pair of spokes describes a full mesh of point-to-point tunnels, the problem DMVPN solves.

<!-- section: flexvpn | objectives: 1.6.1 -->
## FlexVPN

Cisco describes FlexVPN as "Cisco's implementation of the IKEv2 standard featuring a unified paradigm and CLI". One set of IKEv2 constructs (proposal, policy, keyring, profile, authorization policy) and VTIs builds every topology: point-to-point site-to-site, hub and spoke, dynamic spoke-to-spoke, and remote access.

- **Interfaces.** Spokes and point-to-point peers use static tunnel interfaces; hubs and remote access servers use a virtual template that clones a virtual access interface per session (dVTI).
- **Route exchange.** The hub can push routes and addresses through **IKEv2 configuration exchange** (the authorization policy's `route set` commands), or a routing protocol can run over the tunnels.
- **Spoke-to-spoke.** FlexVPN reuses NHRP: `ip nhrp redirect` on the hub's virtual template and `ip nhrp shortcut virtual-template N` on spokes, so a spoke builds a direct IKEv2/IPsec tunnel after a redirect, as in DMVPN phase 3.
- **Remote access.** The FlexVPN server terminates IKEv2 clients (the FlexVPN client, Cisco Secure Client in IKEv2 mode, operating system IKEv2 clients), relays **EAP** to a RADIUS server (the server then authenticates itself with a certificate), and pushes addresses, DNS servers and routes with IKEv2 configuration mode.
- **AAA integration.** Per-peer or per-user policy (VRF, QoS, routes) can come from RADIUS through IKEv2 authorization.

| Capability (Cisco comparison) | Crypto map | DMVPN | FlexVPN |
| --- | --- | --- | --- |
| Dynamic routing | No | Yes | Yes |
| Dynamic spoke-to-spoke | No | Yes | Yes |
| Remote access VPN | Yes | No | Yes |
| Configuration push | No | No | Yes |
| AAA server integration | No | No | Yes |

> **Exam tip.** "One IKEv2 framework for site-to-site and remote access, per-peer policy from RADIUS" describes FlexVPN. "Many branches, spoke-to-spoke on demand, GRE and NHRP" describes DMVPN. Both can use NHRP shortcuts; only FlexVPN is built around IKEv2 and VTIs.

<!-- section: getvpn | objectives: 1.6.1 -->
## GETVPN

Group Encrypted Transport VPN gives **tunnel-less, any-to-any** encryption across a private WAN, typically MPLS, where full-mesh tunnels would not scale.

| Element | Role |
| --- | --- |
| Key server (KS) | Holds the group policy (what to encrypt), creates the keys and rekeys the group before they expire; cooperative key servers add redundancy |
| Group member (GM) | Router that registers with the KS using a group ID, receives policy and keys, then encrypts and decrypts |
| GDOI | Group Domain of Interpretation, the registration and rekey protocol, protected by an IKE phase 1 exchange; **UDP 848** (UDP 4500 with NAT traversal) |
| TEK | Traffic encryption key: becomes the IPsec SA shared by all group members |
| KEK | Key encryption key: protects the rekey messages, sent by unicast or multicast |

The defining property is **IP header preservation**: an ESP packet keeps the original source and destination addresses in its outer header, so the provider's core routes it normally, without tunnel endpoints. Cisco's guide draws the consequence: GETVPN "is applicable only when the WAN network acts as a private network". Over the Internet, private addresses in the preserved header are not routable, so GETVPN is the wrong answer there (DMVPN or FlexVPN is the right one). Because many senders share the same group SA, replay protection uses **time-based anti-replay**: a pseudotime clock kept by the key server and a configured window, which Cisco recommends keeping small.

> **Exam trap.** GETVPN has no point-to-point tunnels and no hub in the data path: group members encrypt directly to each other with the same group SA. The key server only distributes policy and keys.

<!-- section: ssl-remote-access | objectives: 1.6.1 -->
## Remote access: SSL VPN and IKEv2 with Cisco Secure Client

**Cisco Secure Client (including AnyConnect)** is the remote access client for Cisco headends. On Firewall Threat Defense, remote access VPN supports two protocols:

| Protocol | Transport | Notes |
| --- | --- | --- |
| SSL VPN | TLS (TCP 443), optionally **DTLS** (UDP) | DTLS "avoids latency and bandwidth problems associated with some SSL connections"; supported from Secure Client 4.7 |
| IPsec IKEv2 | UDP 500 and 4500 | Cisco recommends IPsec-IKEv2 when ECMP is used, because SSL remote access does not support ECMP |

Rules on FTD: Secure Client "is the only client supported" (no third-party or native clients); **clientless** (browser-only) VPN is not supported, the browser only downloads Secure Client; users authenticate with RADIUS, LDAP or Active Directory, certificates (alone or with AAA) or SAML 2.0 single sign-on; remote access VPN does not support clustering. The legacy clientless SSL VPN of the ASA is gone too: ASA 9.17(1) release notes state "Clientless SSL VPN is no longer supported."

**Split tunneling** sends only selected traffic into the tunnel; the default is to tunnel all traffic, and dynamic split tunneling can include or exclude traffic by DNS domain name.

> **Exam trap.** "SSL VPN" on SCOR v2.0 means a full network tunnel built by Cisco Secure Client over TLS/DTLS, not a clientless web portal. A requirement for browser-only access without any client cannot be met by FTD remote access VPN; on FTD it is a zero trust (clientless ZTNA) design, not a VPN (chapter 15).

<!-- section: choosing-a-design | objectives: 1.6.1 -->
## Choosing a deployment type

| Requirement | Best fit |
| --- | --- |
| Tunnel to a third-party firewall, a few fixed subnets | Standards-based IPsec (IKEv2) on a VTI (multi-SA VTI for a policy-based peer) |
| Two sites, OSPF across the tunnel, no ACL edits when subnets change | Static VTI (or GRE over IPsec) |
| Hundreds of branches over the Internet, direct branch-to-branch traffic without configuring every pair | DMVPN phase 3 or FlexVPN with NHRP shortcuts |
| Same framework for branches and remote users, routes pushed by the hub, per-peer policy from RADIUS | FlexVPN |
| Any-to-any encryption over an MPLS core, original IP headers preserved, no tunnels | GETVPN |
| Employees on laptops, full network access, TLS through hotel firewalls | SSL VPN with Cisco Secure Client (DTLS for voice and video) |
| Remote access headend with ECMP on FTD | IPsec IKEv2 with Cisco Secure Client |

<!-- section: key-points -->
## Key points

- Site-to-site joins networks through gateways; remote access joins one device through a client. Policy-based selects traffic with ACLs or protected networks; route-based selects it by routing into a VTI.
- Standards-based IPsec: IKEv2 (RFC 7296, four messages for the first child SA), ESP protocol 50, NAT traversal on UDP 4500; crypto maps need mirrored ACLs and carry no routing multicast.
- sVTI: always-on, single SA "IP any any", tunnel mode only; multi-SA VTI (16.12+) replaces crypto maps, whose end of life was announced in IOS XE 17.6. dVTI: virtual template cloned per session, multiple SAs, IKEv2 through FlexVPN.
- DMVPN = mGRE + NHRP + IPsec; spokes register with the hub; phase 3 adds hub redirect and spoke shortcut, summarization and hierarchical hubs.
- FlexVPN = IKEv2 + VTIs for every topology, configuration exchange, AAA authorization, EAP for remote clients.
- GETVPN = key server and group members over GDOI (UDP 848), TEK and KEK, header preservation, private WAN only, time-based anti-replay.
- FTD remote access: Cisco Secure Client only, SSL (TLS plus DTLS) or IPsec IKEv2, no clientless access; ASA clientless SSL VPN ended in 9.17(1).
