Not every security function runs inside the branch router. Cisco Catalyst SD-WAN can steer traffic through a firewall or other device attached to a hub (**service insertion**, extended into **service chains**), or send it to a cloud security service: **DNS security** with Cisco Umbrella or Cisco Secure Access, and a **Secure Internet Gateway (SIG)** or Security Service Edge (SSE) reached through IPsec or GRE tunnels. This chapter covers objective 5.1.1 (service insertion) and objectives 5.3.1 and 5.3.2 (DNS security and SIG). The SD-WAN guides use both product names, Umbrella and Secure Access; what matters for the exam is the mechanism, which is the same.

Topology for the chapter: hub router Edge1 (site 1) has a firewall at 10.1.1.1 in service VPN 10; branch Edge2 (site 2) has users in VPN 1 and an internet transport on GigabitEthernet1. Policies are built on the SD-WAN Controller (formerly vSmart), prompt `Controller1#`.

<!-- section: service-routes | objectives: 5.1.1 -->
## Service insertion with service routes

A router that has a service device behind it (firewall, IDS, IPS or another network service) advertises a **service route** to the SD-WAN Controllers through OMP. The service route carries the VPN, the service ID, a label, the originator, the TLOC and a path ID. The SD-WAN Controllers keep service routes in their RIB and **do not propagate them to the other edge routers**: they use them to rewrite the routes that they send.

| Service | Service ID |
| --- | --- |
| FW (firewall) | 1 |
| IDS | 2 |
| IDP | 3 |
| netsvc1 to netsvc4 | 4 to 7 |

On the hub, the service is declared in the service VPN. The service address must be reachable from the hub itself (resolved locally):

```text
sdwan
service firewall vrf 10
  ipv4 address 10.1.1.1
```

Tracking of the service address (Release 17.3.1a) is **enabled by default**; `no track-enable` turns it off. In the VPN feature template, a service takes up to four IPv4 addresses, and a VPN can list up to eight services.

The SD-WAN Controller then applies a **control policy** outbound to the sites whose traffic must be inspected. The configuration guide example sends traffic from site 1 toward site 2 through the firewall:

```text
policy
  lists
    site-list firewall-sites
      site-id 1
  control-policy firewall-service
    sequence 10
      match route
        site-id 2
      action accept
        set service FW vpn 10
    default-action accept
apply-policy
  site-list firewall-sites control-policy firewall-service out
```

In the routes advertised to site 1, the SD-WAN Controller replaces the TLOC of site 2 with the TLOC of the hub that advertised the FW service route, and replaces the label with the label of the firewall service. Site 1 therefore sends traffic for site 2 to the hub, which hands it to 10.1.1.1, gets it back and forwards it to site 2.

| Need | Policy type |
| --- | --- |
| Steer by destination prefix or site | Control policy with `set service` |
| Steer by source, port, DSCP or application | Centralized data policy with a service action |

Restrictions: service insertion over a tunnel interface is not supported on IOS XE routers, and service chaining and AppQoE cannot run on the same device.

> **Exam trap.** The `set service` action is applied by the SD-WAN Controller to the routes it advertises; the edge routers never receive the service routes themselves. If the hub's firewall address is not reachable locally (tracking down), the service route is not usable.

<!-- section: service-chains | objectives: 5.1.1 -->
## Service chains

From SD-WAN Manager 20.13.1 and Release 17.13.1a, a **service chain** sends traffic through several services in order (for example firewall then IPS) in one service VPN. Service chains are defined with configuration group and policy group workflows or with the `sdwan` `service-chain` CLI.

| Element | Detail |
| --- | --- |
| Number of chains | Up to 16 in a Catalyst SD-WAN network (SC1 to SC16) |
| Services per chain | Up to 4 service types; all services of a chain in the same VPN |
| Service types | firewall, intrusion-detection, intrusion-detection-prevention, netsvc1 to netsvc10 |
| Service redundancy | Active and backup interfaces per service (HA pairs, up to 8), load-balanced across up to four active and backup pairs |
| Health | Service tracking on by default, endpoint trackers available |
| Traffic models | Hairpin (each service returns traffic to the hub, which sends it to the next service or the destination) or exit (the service forwards traffic to the destination itself) |

Traffic reaches a chain in three ways:

| Steering method | Action |
| --- | --- |
| Control policy | `set service-chain` with an optional TLOC or TLOC list, applied `out` |
| Centralized data policy | `set service-chain SC1 vpn 10 restrict` or `fallback`; `local` when the chain is on the same router |
| Interface ACL | `set service-chain` in an access list applied in or out on an interface |

**Restrict and fallback.** With **fallback** (the default), traffic falls back to normal routing if the chain is down or the TLOCs named in the policy are unavailable. With **restrict**, the packets are dropped, which suits security services such as a firewall: traffic must never bypass inspection.

> **Exam trap.** With an **egress** ACL, `restrict` has no effect: the forwarding decision has already been made, so packets continue to the destination even when the chain is down. Use a data policy or an ingress ACL to fail closed.

> **Exam tip.** A service-chain policy whose default action is drop can also drop VRRP control traffic in a dual-router site. Accept VRRP before the default action.

<!-- section: dns-security | objectives: 5.3.1 -->
## DNS security

DNS-layer security blocks access to malicious or unwanted domains before any connection is made. The router becomes a **DNS forwarder**: it intercepts DNS requests from the LAN and handles them as follows.

1. Names that match the **local domain bypass list** (internal domains) are sent to the original DNS server unchanged.
2. Other requests get an **EDNS** record (device ID, organization ID, client IP) and are redirected to the cloud resolvers, Umbrella resolvers 208.67.222.222 and 208.67.220.220 by default.
3. The cloud service answers: a **blocked** domain gets the address of a block page, an **allowed** domain gets the real address, and a **grey** (uncertain) domain gets the address of an intelligent proxy that inspects the traffic further.

| Item | Detail |
| --- | --- |
| Encryption | DNSCrypt between the router and the resolvers, enabled by default; DNSCrypt packets are larger than 512 bytes |
| Records handled | A, AAAA and TXT, over UDP |
| Not covered | Hosts that use IP addresses directly, or a web proxy, never send the DNS request that would be inspected |
| DNS server | Umbrella default or a custom server, per VPN or for all VPNs |
| Registration | Organization ID, registration key and secret (or a legacy API token); from Release 17.15.1a, shared Cloud Credentials under **Administration > Settings > Cloud Credentials** |
| Requirements | Security K9 license, a cloud subscription, the router as DNS gateway of the clients, and NAT DIA |

In SD-WAN Manager the policy is built under **Configuration > Security > Add Security Policy > Direct Internet Access > DNS Security**: match all VPNs or custom VPNs, choose the local domain bypass list and the DNS server, and enable or disable DNSCrypt. On the router, the result appears as a `parameter-map type umbrella global` with the per-VRF `dns-resolver` and `match-local-domain` settings; `show sdwan umbrella dnscrypt` checks DNSCrypt.

Rules that combine DNS security with policies:

- In a data policy, a `redirect-dns umbrella` sequence must come **before** the sequence that sends the traffic to NAT DIA.
- `redirect-dns umbrella` works only for DIA; it is not used with SIG or SSE tunnels. (`redirect-dns` with an IP address can be combined with the SSE action from Release 17.15.5.)
- Release 26.1.1 adds DNS security with Cisco Secure Access, with a fallback: if the NAT DIA route is unavailable, DNS follows service VPN routing.

> **Exam trap.** DNS security protects only what is resolved through the router. A client configured with a public DNS server that the router does not intercept, or an application that connects to an IP address, is not filtered.

<!-- section: secure-internet-gateway | objectives: 5.3.2 -->
## Secure Internet Gateway and SSE

A **SIG** moves full security inspection (firewall, proxy, URL filtering, malware protection) to a cloud service. It is the answer when branch routers are too small to run UTD locally, or when the same internet security policy must apply everywhere. The router builds tunnels to the provider and redirects internet-bound traffic into them.

| Tunnel type | Providers and protocols |
| --- | --- |
| Automatic | Umbrella (IPsec); Zscaler IPsec (Release 17.5.1a) or GRE (Release 17.9.1a); Secure Access through an SSE policy group (Release 17.13.1a) |
| Manual | IPsec or GRE to another provider, GRE to Zscaler |

Automatic tunnels need API credentials for the provider (for Umbrella: organization ID, registration key, secret), a DNS server reachable through VRF 65528 and `ip domain lookup`. They are built from the first transport interface with NAT enabled.

**High availability.** Up to four active tunnels to the primary data center and up to four backup tunnels to the secondary one. Several active tunnels and no backups give active-active; one backup per active tunnel gives active-backup. Traffic is shared equally (ECMP) or by weight (1 to 255; 10 and 20 give a 10:20 ratio). Source-only load sharing (Release 17.8.1a) keeps all flows of one source on one tunnel; if a tunnel fails, sources are mapped again to the remaining tunnels.

**Layer 7 health check.** SD-WAN Manager creates a tracker in VPN 65530 for automatic tunnels; manual tunnels need a custom tracker (Release 17.8.1a). The tracker sends HTTP probes (for Umbrella `http://service.sig.umbrella.com`) and compares the latency with the SLA (from Release 17.6.1a, only the HTTP transaction time counts, not TCP or DNS); from Release 17.14.1a jitter and loss also count. A failed tunnel is marked down and the service VPN routes that point to it become **standby**, while IKE stays up. A down tracker shows a last RTT of 4294967295 ms, meaning unreachable.

**Redirecting traffic.** Either a service route in the service VPN or a data policy:

```text
Edge2(config)# ip sdwan route vrf 1 0.0.0.0/0 service sig
```

A data policy with the SIG action can select only some traffic, and its **Fallback to Routing** option (Release 17.8.1a) sends internet traffic over the overlay when all SIG tunnels are down.

```text
Edge2# show sdwan secure-internet-gateway tunnels
TUNNEL IF     TUNNEL                                                  HA      DEVICE  SIG    TRACKER              DESTINATION            TUNNEL
NAME          ID        TUNNEL NAME                                   PAIR    STATE   STATE  STATE    SITE ID     DATA CENTER  PROVIDER  TYPE    TIMESTAMP
------------------------------------------------------------------------------------------------------------------------------------------------------------
Tunnel100001  52615809  site1820851800sys172x16x255x15ifTunnel100001  Active  Up      NA     Enabled  1820851800  NA           zScaler   IPsec   NA
Tunnel100002  52615814  site1820851800sys172x16x255x15ifTunnel100002  Backup  Up      NA     Enabled  1820851800  NA           zScaler   IPsec   NA
```

Provider-specific views: `show sdwan secure-internet-gateway umbrella tunnels` and `show sdwan secure-internet-gateway zscaler tunnels`. With SSE, SD-WAN Manager can also share context (VPN and SGT) with the provider (**Administration > Settings > Cloud Credentials > Context Sharing**), so the cloud policy can differ per VPN or per security group.

| Requirement | Best fit |
| --- | --- |
| Block malicious domains with little overhead | DNS security |
| Full cloud inspection of all internet traffic | SIG or SSE tunnels |
| Inspection on the router itself | Enterprise firewall and UTD (next chapter) |
| Force traffic through a hub firewall | Service insertion or a service chain |

> **Exam trap.** When a SIG tracker fails, IKE stays up: a tunnel can look established while its routes are standby and no traffic uses it. Check the tracker state, not only the IPsec session.

<!-- section: key-points -->
## Key points

- Service routes are advertised to the SD-WAN Controllers in OMP and are not propagated to edges; service IDs FW 1, IDS 2, IDP 3, netsvc1 to 4 are 4 to 7.
- `service firewall vrf 10` plus `ipv4 address` on the hub; tracking on by default. A control policy with `set service FW vpn 10` applied `out` rewrites TLOC and label.
- Control policy steers by destination; data policy steers by source, port, DSCP or application.
- Service chains (20.13.1, 17.13.1a): up to 16 chains in the network, 4 service types per chain, one VPN; fallback (default) routes around a failed chain, restrict drops; `restrict` is ignored with an egress ACL.
- DNS security: the router forwards DNS with EDNS to the cloud resolvers, bypasses local domains, uses DNSCrypt by default, needs NAT DIA; it does not see traffic to raw IP addresses.
- `redirect-dns umbrella` only with DIA, before the NAT sequence.
- SIG: automatic tunnels to Umbrella, Zscaler or Secure Access, manual tunnels to others; up to 4 active plus 4 backup tunnels, ECMP or weights.
- Layer 7 trackers in VPN 65530 mark failed tunnels down and their routes standby; redirect with `ip sdwan route vrf 1 0.0.0.0/0 service sig` or a data policy with Fallback to Routing.
