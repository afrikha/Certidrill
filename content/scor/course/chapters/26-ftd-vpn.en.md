Cisco Secure Firewall Threat Defense (FTD) terminates both VPNs that SCOR asks you to configure: site-to-site IPsec tunnels to other firewalls and routers, and remote access tunnels from Cisco Secure Client (including AnyConnect). FTD is configured through a manager: the Firewall Management Center (FMC) wizards build the IKE and IPsec settings, NAT exemption and access control behaviour, then deploy them. Objective 2.9 tests what the wizards ask for and in which order; objective 2.10 tests how you find why a tunnel does not come up. Menu paths and wizard steps are those of management center release 7.6; later releases may reorganize the menus, and the on-box Firewall Device Manager and Cisco Security Cloud Control (cloud-delivered management center) use the same concepts with their own screens.

<!-- section: s2s-models | objectives: 2.9.1 -->
## Site-to-site VPN on FTD: topologies and VPN types

A site-to-site VPN on FMC is a **topology**: a named set of endpoints sharing one IKE and IPsec configuration. **Point to point** builds one tunnel between Node A and Node B; **hub and spoke** builds tunnels from a hub to a group of spokes; **full mesh** builds tunnels among all endpoints of the set. Any topology can include **extranet** endpoints, devices that FMC does not manage (a partner's firewall, a third-party or separately managed device): FMC configures only its own side.

Two VPN types decide how traffic enters the tunnel:

| | Policy-based (crypto map) | Route-based (VTI) |
| --- | --- | --- |
| Traffic selection | A static policy of **protected networks** per endpoint | Whatever the routing table sends to the virtual tunnel interface |
| Configuration | Protected networks per endpoint, never overlapping between the pair | A static VTI on each node, or a dynamic VTI on a hub with static VTIs on the spokes |
| Routing | Not needed for the tunnel itself | Static routes, BGP, OSPF/OSPFv3 or EIGRP over the VTI |
| Tunnel shown as active | After interesting traffic has flowed | Without interesting traffic |

Route-based details: a VTI uses IP unnumbered to **borrow its IP address** from a physical or loopback interface, and for a dynamic VTI Cisco recommends borrowing it from a loopback. The borrow-IP interface and the **tunnel source** are two different things: Cisco says never to use the borrow-IP interface as the tunnel source of any VTI. A dynamic VTI does not support static routes, so the hub learns spoke networks through a routing protocol. A **backup VTI** adds a second tunnel; routing (a different metric) decides which tunnel is primary, and the two peers must not use the same tunnel source for the backup.

> **Exam trap.** A missing route to the remote LAN breaks a route-based VPN; a protected network missing from the endpoint breaks a policy-based one. Identify the VPN type in the stem before choosing the fix.

<!-- section: s2s-configuration | objectives: 2.9.1 -->
## Configuring a site-to-site VPN in the management center

You need administrator privileges, a leaf domain if FMC uses domains, and licensing: the Essentials license covers policy-based and route-based VPNs, but **strong encryption requires export-controlled functionality** on the Smart Licensing account; with an evaluation license you cannot use strong encryption.

1. **Devices > VPN > Site To Site**, add a topology: name, policy-based or route-based, topology shape.
2. IKE version: IKEv2 is the default; add IKEv1 only if a device in the topology does not support IKEv2.
3. **Endpoints**: device, interface, and the protected networks (policy-based) or the VTI (route-based).
4. **IKE tab**: IKE policies and authentication method.
5. **IPsec tab**: IPsec proposals, Perfect Forward Secrecy, lifetimes.
6. **Advanced tab**: IKE keepalive, fragmentation before encryption, NAT keepalive, VPN idle timeout, access control for decrypted traffic.
7. Save and deploy.

| Setting | What to know |
| --- | --- |
| Authentication | Pre-shared automatic key (FMC generates it for the devices it manages), pre-shared manual key (the same key entered on both sides, as for a peer FMC does not configure) or certificate (each peer enrolls in a PKI) |
| IKE policies | Up to 20 per IKE version; the lower the priority number, the higher the priority; the peers need one matching policy (algorithms and Diffie-Hellman group) |
| IPsec proposals | ESP encryption and integrity algorithms; one proposal must match on both peers |
| Perfect Forward Secrecy | A new Diffie-Hellman exchange per IPsec SA, so each session key is unique |
| IPsec SA lifetime | Default 28,800 seconds and 4,608,000 kilobytes; infinite data is not allowed |

Two settings explain most "tunnel up, nothing passes" cases:

- **NAT exemption.** VPN traffic that is translated no longer matches the protected networks and is dropped or not sent into the tunnel. Each endpoint has the check box **Exempt VPN traffic from network address translation**; the rules then appear under NAT Exemptions in the NAT policy.
- **Access control for decrypted traffic.** By default, decrypted VPN traffic goes through the access control policy and needs an allow rule. **Bypass Access Control policy for decrypted traffic (sysopt permit-vpn)** skips that inspection; a VPN filter ACL and authorization ACLs downloaded from AAA still apply. This bypass works only for policy-based VPNs: the 7.6 guide states that for **route-based** VPNs sysopt permit-vpn does not work, so VTI traffic always needs access control rules.

> **Exam trap.** `sysopt permit-vpn` does not "open the VPN": decrypted traffic skips the access control policy, and with it intrusion and file inspection. If a stem requires inspecting partner traffic, leave it off and write access control rules for the VPN traffic. And on a route-based (VTI) VPN, enabling it changes nothing: access control rules are required.

<!-- section: ravpn-configuration | objectives: 2.9.1 -->
## Remote access VPN with Cisco Secure Client

FTD is the gateway for **Cisco Secure Client** over **SSL** (TLS, plus DTLS 1.2 with Secure Client 4.7 or later) or **IPsec-IKEv2**. The headend deploys the client: after login it downloads the package matching the computer's operating system (Windows, macOS, Linux) and upgrades an installed client when needed. Licensing: strong encryption plus a **Secure Client Advantage, Premier or VPN Only** license.

Before the wizard, prepare the Secure Client images, a certificate enrollment object for the device identity certificate, the AD/LDAP realm or RADIUS server group, an address pool, and a security zone or interface group for the user-facing interfaces. The wizard (**Devices > VPN > Remote Access**, Add) runs in this order: target devices and protocols; connection profile and group policy; AAA servers; client address assignment; Secure Client image; interface for incoming VPN access (optional DTLS); device certificate, which identifies the gateway to clients; access control for VPN traffic (the same sysopt permit-vpn choice); summary and deploy.

| Object | Role |
| --- | --- |
| Connection profile | How users connect: authentication, address assignment, aliases or group URLs; the default profile is DefaultWEBVPNGroup |
| Group policy | Attribute-value pairs applied to the session: DNS, split tunneling, timeouts, Secure Client profile; the system default is DfltGrpPolicy, but unlike an ASA, FTD does not support inheriting system default attributes from DfltGrpPolicy, so set the attributes in the group policy you assign |
| Secure Client profile | XML client settings (server list, behaviour), edited with the Profile Editor shipped with Secure Client |
| Dynamic access policy (DAP) | Records matched at connection against AAA attributes, certificate attributes or SAML assertions |

- **Authentication**: AAA only (RADIUS, LDAP or AD realm), client certificate only, AAA plus client certificate, or SAML single sign-on. With RADIUS authentication, authorization defaults to the same server group; with AD or LDAP you choose authorization and accounting servers yourself.
- **Addresses**: from the AAA server, a DHCP server or an address pool, in that order.
- **Access control** (without the bypass option): the rule must allow the traffic coming in from the outside interface: outside zone as the source zone, the VPN address pool as the source network, the inside zone and corporate networks as the destination.
- **Split tunneling** (group policy): the default tunnels all traffic; you can tunnel only listed networks or exclude listed networks. If NAT is enabled, exempt traffic between the inside networks and the VPN pool.

> **Exam tip.** "Contractors get a different pool and DNS server" is a connection profile or group policy question; "the client lists two gateways" is the Secure Client XML profile; "only laptops with a valid certificate" is the connection profile's authentication method.

<!-- section: troubleshooting-tools | objectives: 2.10.1 -->
## Troubleshooting VPN tunnel establishment: where to look

| Tool | What it tells you |
| --- | --- |
| Site to Site VPN dashboard | Tunnel status; event-based, so refresh first. A policy-based tunnel stays in **No Active Data** until traffic first flows |
| Packet tracer in FMC (between two FTDs) | Follows an injected packet; red path if the tunnel is down, green if up; no decrypt trace for route-based VPNs |
| Remote access VPN dashboard | Active sessions, users, client versions |
| Secure Client DART bundle | Client-side logs (Diagnostics in the Advanced Window on Windows and Linux, Generate Diagnostic Report on macOS) |

FTD CLI commands (prompt `>`):

| Command | Use |
| --- | --- |
| `show crypto ikev2 sa [detail]` | IKEv2 SAs: peers, status, algorithms, child SAs (`show crypto ikev1 sa` for IKEv1) |
| `show crypto ipsec sa [peer peer-addr]` | IPsec SAs: selectors, SPIs, packet counters |
| `show vpn-sessiondb l2l`, `anyconnect`, `summary` | Site-to-site sessions, Secure Client sessions, counts |
| `debug crypto ikev2 protocol`, `debug crypto ikev2 platform` | IKEv2 negotiation (default level 1) |
| `debug crypto ipsec` | IPsec SA processing |
| `debug webvpn anyconnect 255` | Secure Client session setup |

To keep debug messages, the platform settings policy can log the classes vpn, webvpn, auth and ca at debugging severity. Debugs are costly: use them briefly, then `undebug`.

> **Exam trap.** "No Active Data" on a policy-based tunnel is not a failure; it means no interesting traffic yet. Generate matching traffic, then read the SAs.

<!-- section: troubleshooting-outputs | objectives: 2.10.1 -->
## Reading tunnel outputs and fixing common failures

FTD1 (outside `203.0.113.10`, inside `10.1.0.0/24`) has a policy-based IKEv2 tunnel to a partner firewall at `198.51.100.2` protecting `10.2.0.0/24`. Selected lines:

```text
> show crypto ikev2 sa detail
IKEv2 SAs:

Session-id:3, Status:UP-ACTIVE, IKE count:1, CHILD count:1

Tunnel-id            Local             Remote              Status   Role
482113920            203.0.113.10/500  198.51.100.2/500    READY    INITIATOR
      Encr: AES-GCM, keysize: 256, Hash: N/A, DH Grp:20, Auth sign: PSK, Auth verify: PSK
```

The IKE SA is up (`READY`), FTD1 initiated, both sides used a pre-shared key, and IKE runs on UDP 500 (with NAT detected, IKE and ESP move to UDP 4500). Users still cannot reach the remote LAN:

```text
> show crypto ipsec sa peer 198.51.100.2
interface: outside
      local ident (addr/mask/prot/port): (10.1.0.0/255.255.255.0/0/0)
      remote ident (addr/mask/prot/port): (10.2.0.0/255.255.255.0/0/0)
      current_peer: 198.51.100.2
      #pkts encaps: 412, #pkts encrypt: 412, #pkts digest: 412
      #pkts decaps: 0, #pkts decrypt: 0, #pkts verify: 0
      local crypto endpt.: 203.0.113.10, remote crypto endpt.: 198.51.100.2
```

FTD1 encrypts and sends but receives nothing to decrypt: both phases are up and the problem is the return path (partner NAT exemption or routing for `10.1.0.0/24`, or ESP dropped on the way). Zero in both directions means traffic never enters the tunnel on FTD1: NAT exemption, routing, or the route to the VTI.

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| No IKE SA, no answer from the peer | UDP 500/4500 blocked, wrong peer address, peer not configured | Check filtering and endpoint addresses |
| NO_PROPOSAL_CHOSEN in the IKEv2 debug | No common IKE policy or IPsec proposal | Align algorithms and DH groups |
| AUTHENTICATION_FAILED | Different pre-shared keys, or untrusted or expired certificate | Re-enter the key on both sides; check trustpoint and certificate |
| TS_UNACCEPTABLE for the child SA | Protected networks do not mirror each other | Make each side's local networks the other's remote networks |
| Tunnel up, connection events show blocks | Decrypted traffic denied by access control | Allow rule for VPN traffic; sysopt permit-vpn only on a policy-based VPN that needs no inspection |
| Secure Client users fail while others connect | Address pool exhausted, AAA or authorization mismatch | Enlarge the pool, check the connection profile; collect DART |

> **Exam tip.** Encaps and encrypt count what this firewall sent into the tunnel; decaps and decrypt count what it received. The direction stuck at 0 tells you which side to examine.

<!-- section: key-points -->
## Key points

- Topologies: point to point, hub and spoke, full mesh, with extranet peers; policy-based (protected networks) versus route-based (VTI plus routing; no static routes on a dynamic VTI).
- IKEv2 by default; automatic or manual pre-shared key or certificate; up to 20 IKE policies, lowest number first; IPsec SA lifetime 28,800 s and 4,608,000 KB; PFS for unique keys.
- Strong encryption needs export-controlled functionality; remote access also needs a Secure Client Advantage, Premier or VPN Only license.
- Decrypted traffic is inspected by access control unless sysopt permit-vpn bypasses it (policy-based VPNs only: route-based VPNs always need access control rules); exempt VPN traffic from NAT.
- Dynamic VTI: borrow its IP from a loopback, and never use the borrow-IP interface as a tunnel source.
- Remote access: connection profile (DefaultWEBVPNGroup), group policy (DfltGrpPolicy, whose attributes FTD does not inherit), XML client profile; addresses from AAA, then DHCP, then pool.
- Troubleshoot with the dashboards and packet tracer, then `show crypto ikev2 sa`, `show crypto ipsec sa` (encaps versus decaps), `show vpn-sessiondb`, IKEv2 debugs and DART.
