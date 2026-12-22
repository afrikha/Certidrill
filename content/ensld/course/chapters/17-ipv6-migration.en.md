IPv4 and IPv6 don't interoperate: an IPv6-only host can't exchange packets with an IPv4-only host without help. A migration strategy decides, for each part of the network, whether to run both protocols (dual stack), to carry one inside the other (tunnels), or to convert one into the other (translation). Most enterprises use all three, in different places and at different times. This chapter gives the criteria for overlays (1.6.1), native dual stack (1.6.2) and boundaries (1.6.3).

<!-- section: choosing-a-strategy | objectives: 1.6.1, 1.6.2, 1.6.3 -->
## Choosing a strategy

Ask two questions: which protocol do the two **ends** speak, and which protocol does the **path** between them support?

| Ends | Path | Strategy |
| --- | --- | --- |
| Both can run IPv4 and IPv6 | Supports both | **Dual stack** |
| IPv6 to IPv6 | IPv4 only in the middle | **Tunnel** IPv6 over IPv4 |
| IPv4 to IPv4 | IPv6 only in the middle | **Tunnel** IPv4 over IPv6, or translate twice (464XLAT) |
| IPv6-only to IPv4-only | Any | **Translation** (NAT64) or a proxy |

| Criterion | Dual stack | Tunnel | Translation |
| --- | --- | --- | --- |
| End-to-end transparency | Full | Full inside the tunnel | Lost with stateful NAT64 |
| IPv4 addresses saved | None | None | Yes, with stateful NAT64 |
| Equipment to change | Every hop | Tunnel endpoints only | The boundary, and DNS |
| Main cost | Two protocols to operate and secure | MTU, hidden paths, endpoint capacity | State, application compatibility |
| Role | Target for most networks today | Temporary bridge | Access to what remains IPv4 |

RFC 7381, written for enterprises, summarizes the preference: "dual stack when you can, tunnel when you must". It describes translation as a step toward an IPv6-only network.

> **Exam trap.** A tunnel never lets an IPv6-only host talk to an IPv4-only server. It connects two islands of the **same** protocol. If the two ends speak different protocols, only translation or an application proxy meets the requirement.

<!-- section: dual-stack-design | objectives: 1.6.2 -->
## Native dual stack

Every router, link and host runs both protocols. Applications choose: DNS returns A and AAAA records, and clients that implement Happy Eyeballs (RFC 8305) try IPv6 first, then start IPv4 shortly after (250 ms is the recommended delay). A broken IPv6 path is therefore partly hidden from users, and must be found by monitoring each protocol separately. Happy Eyeballs acts only while the connection is set up: it doesn't help when the path fails afterwards.

**What it meets:** no translation, no encapsulation, gradual migration per application, simple rollback by removing AAAA records.

**What it doesn't meet:** a shortage of IPv4 addresses. Every host still needs one.

What the design must check:

| Point | Question |
| --- | --- |
| Hardware | Do the switch tables hold both protocols at the planned scale? Each host has several IPv6 addresses |
| Routing | One IGP for both (IS-IS, OSPFv3 address families, named EIGRP) or two? Do both follow the same paths? |
| First hop | Router advertisements, DHCPv6 or SLAAC, and an FHRP for IPv6: about 3 seconds to replace a failed router with VRRPv3, 38 with Neighbor Discovery defaults (RFC 7381) |
| Security | The same policy in both protocols: ACLs, firewall rules, uRPF, plus RA guard and DHCPv6 guard at the access |
| WAN and Internet | Does the provider offer native IPv6 on the same link? |
| Operations | Monitoring, logs, address management and support skills for both |

> **Exam trap.** A dual-stack network doubles the attack surface. "Users reach a blocked server since IPv6 was enabled" means that the ACL exists in IPv4 only. The answer is a congruent policy, not the removal of IPv6.

**Order of deployment.** Core first, then distribution, access and servers, so that native paths exist before hosts use them. Many enterprises begin with the external phase: a dual-stack Internet edge and public services, because customers who only have IPv6 can't wait for the internal network. Publish the AAAA record **last**, when routing, security and monitoring work.

<!-- section: tunnel-options | objectives: 1.6.1 -->
## Overlays: tunnels

| Tunnel | Topology | Use | Limit |
| --- | --- | --- | --- |
| Manual (`ipv6ip`, IP protocol 41) | Point-to-point | Few stable sites | Carries IPv6 only, no encryption |
| GRE | Point-to-point | Few stable sites; IPv6 with a routing protocol and other protocols, IS-IS included. Over an IPv6-only path, GRE with IPv6 transport carries IPv4 | Configuration per pair |
| GRE protected by IPsec | Point-to-point | The same over the Internet, encrypted | Overhead, crypto capacity |
| DMVPN | Hub-and-spoke or dynamic mesh | Many branches | More components (chapter 32) |
| 6PE, 6VPE | Provider or enterprise MPLS core | IPv6 over an IPv4 MPLS core: only PE routers change. 6VPE adds VRFs | Needs MPLS |
| 6RD | Provider to customers | IPv6 service over a provider's IPv4 access network, with the provider's own prefix | A provider tool |
| ISATAP | Host to router, inside one site | Isolated dual-stack hosts over an IPv4 campus | Legacy; not between sites |
| 6to4 | Automatic, 2002::/16 | Isolated sites without a provider prefix | Legacy; prefix derived from an IPv4 address |

Count the tunnels: 25 branches with a full mesh of manual tunnels need 300, so many sites call for hub-and-spoke or DMVPN.

**MTU.** An IPv4 header takes 20 bytes, so a manual tunnel over a 1,500-byte path leaves 1,480; GRE leaves 1,476, and IPsec less. IPv6 routers never fragment packets in transit: the source must receive the ICMPv6 Packet Too Big message. A firewall that blocks ICMPv6 gives the classic symptom: small packets pass, large transfers hang. Set the tunnel MTU explicitly (never below 1,280), adjust the TCP MSS and permit the message. If the path leaves less than 1,280 bytes after the headers, the tunnel works only by fragmenting the outer packets.

**Other failure modes.** The tunnel hides the physical path, so the IGP may prefer a tunnel over a native link: set its cost on purpose. Security devices in the middle see only protocol 41 or GRE, so inspect the traffic before or after the tunnel. Two tunnels on the same physical link give no redundancy.

> **Exam trap.** "6to4 and ISATAP are retired" is a shortcut. RFC 7526 deprecates only the **anycast** relay service of 6to4 (192.88.99.1); basic 6to4 isn't formally deprecated, and Cisco still documents both tunnel types. Don't choose them for a new design, for a design reason: 6to4 ties IPv6 addresses to IPv4 and depends on relays to reach native IPv6, while ISATAP is meant for use within one site and delays native IPv6.

> **Exam tip.** Tunnels are a transition tool. Cisco's guide says that overlay tunnels shouldn't be considered a final IPv6 architecture. A good answer names what replaces the tunnel: native IPv6 from the provider, or the renewal of the device that lacks it.

<!-- section: translation-boundaries | objectives: 1.6.3 -->
## Boundaries: translation

**Stateful NAT64** (RFC 6146) lets many IPv6-only clients share a few IPv4 addresses to reach IPv4 servers. **DNS64** (RFC 6147) completes it: when a name has no AAAA record, it builds one from the A record and the NAT64 prefix. The client then sends IPv6 to that prefix, and routing leads to the translator.

| | Stateful NAT64 | Stateless NAT64 |
| --- | --- | --- |
| Mapping | Many to one, with ports | One to one |
| Saves IPv4 addresses | Yes | No |
| Who can start a session | The IPv6 side; the IPv4 side only with a static mapping | Both sides |
| IPv6 host addresses | Any | Must embed an IPv4 address |
| State | Per session: size it, and return traffic must reach the translator that holds the state. Translators that share no state need different prefixes (RFC 6052) | None: several translators can work in parallel |
| Typical use | IPv6-only users to IPv4 servers | A small group of servers that IPv4 clients must reach |

Prefix choice is a frequent error. The well-known prefix `64:ff9b::/96` **must not** represent private IPv4 addresses (RFC 6052). To reach internal IPv4 servers in 10.0.0.0/8, use a prefix from your own block.

Limits of NAT64 with DNS64:

- **IPv4 literals.** An application that uses `198.51.100.10` instead of a name never asks DNS64, so it fails.
- **DNSSEC.** A client that validates signatures itself rejects a synthesized record. It must learn the NAT64 prefix and synthesize the address itself.
- **Protocols.** Stateful NAT64 (RFC 6146) covers unicast TCP, UDP and ICMP, not multicast. Protocols that carry addresses in their payload need a specific gateway function: check which ones your release supports.
- **DNS bypass.** Clients that use another resolver don't receive synthesized records.

**464XLAT** (RFC 6877) solves the literal problem: a stateless translator on the client (CLAT) gives applications an IPv4 address, and the central NAT64 (PLAT) converts back. It works for client-to-server traffic only: the server needs a global IPv4 address, and inbound or peer-to-peer IPv4 connections aren't supported.

**Publish an IPv4-only service to IPv6 users**: a dual-stack reverse proxy or load balancer in front of the server is usually better than NAT64. The session ends at the proxy, so nothing depends on addresses in the payload, and the client address can be logged there or passed to the server in an HTTP header.

> **Exam trap.** NAT64 without DNS64 leaves clients with no IPv6 address to contact, unless they have a CLAT or learn the prefix another way. An option that gives only one of the two components is incomplete.

> **Exam trap.** NPTv6 (RFC 6296) translates an IPv6 prefix into another IPv6 prefix. It is a multihoming tool and never connects IPv4 and IPv6. NAT-PT, the older IPv4/IPv6 translator, is history.

<!-- section: ipv6-only-access | objectives: 1.6.2, 1.6.3 -->
## From dual stack to IPv6-only

Dual stack is two networks to run, so the long-term goal is to remove IPv4 where it is no longer needed. The access layer comes first, because it uses the most addresses.

| Segment | Design |
| --- | --- |
| Managed, recent devices | IPv6-only with NAT64, DNS64 and a CLAT on the host |
| Mixed devices | **IPv6-mostly**: one VLAN with both protocols and NAT64. DHCPv4 option 108 (RFC 8925) tells capable hosts to give up IPv4; printers and old devices keep it. Order: NAT64, its prefix in router advertisements (RFC 8781), option 108, then a smaller IPv4 subnet, because hosts keep the leases they already hold |
| Old industrial or medical devices | IPv4 only, isolated, reached through a proxy or translation |

IPv6-mostly saves IPv4 addresses without a second VLAN or SSID, which a separate IPv6-only network would require.

<!-- section: ipv6-worked-example | objectives: 1.6.1, 1.6.2, 1.6.3 -->
## Worked example: an insurance company

**Requirements.** A headquarters, 60 branches and a data center. (1) A new mobile application has IPv6-only customers and must be public in two months; its servers are IPv4-only for another year, and customer addresses must be logged. (2) Headquarters must have native IPv6. (3) The provider of the branch WAN offers no IPv6 for 18 months, and branches need IPv6 to a data center platform, encrypted. (4) The wireless network has exhausted its private IPv4 block; some scanners support only IPv4.

| Need | Choice | Why the others fail |
| --- | --- | --- |
| 1 | Dual-stack Internet edge and reverse proxy | Dual stack on the servers misses the date; behind stateful NAT64, the servers see only the shared IPv4 pool |
| 2 | Dual stack, core first | Tunnels aren't native; translation breaks transparency |
| 3 | IPv6 over DMVPN with IPsec | Manual tunnels: no encryption, one configuration per site. Dual stack: the WAN doesn't carry IPv6 |
| 4 | IPv6-mostly with NAT64 | Dual stack saves no address; IPv6-only cuts off the scanners |

Requirement 3 ends with a date. The design states that the tunnels are removed when the provider delivers IPv6, and gives them a worse IGP cost than native links from the start, so that the change needs no redesign.

<!-- section: key-points -->
## Key points

- Same protocol at both ends: dual stack or tunnel. Different protocols: translation or proxy.
- Dual stack is the preferred base, saves no IPv4 address and needs the same security policy twice. AAAA records come last.
- Tunnels: manual or GRE for a few sites, DMVPN for many, 6PE and 6VPE over MPLS. Plan the MTU, permit ICMPv6 Packet Too Big, plan the removal.
- Only anycast 6to4 is formally deprecated, but 6to4 and ISATAP aren't choices for new designs.
- Stateful NAT64 saves IPv4 and starts from the IPv6 side; stateless is one to one. DNS64 is needed for names.
- `64:ff9b::/96` isn't for private IPv4 destinations; literals need 464XLAT.
- IPv6-mostly (option 108) reduces IPv4 use on mixed segments.
