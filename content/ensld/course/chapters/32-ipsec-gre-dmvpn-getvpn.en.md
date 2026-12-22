An enterprise-managed VPN is the overlay you build and operate yourself on top of a transport you rent. IPsec, GRE, DMVPN and GET VPN are often presented as four competing products; they answer different questions: who must be hidden from whom, does a routing protocol or multicast have to cross, how many sites talk directly, and is the transport private or public.

<!-- section: requirements-first | objectives: 3.2.1, 3.2.4, 3.2.5, 3.2.6 -->
## Four questions before the technology

1. **Is confidentiality required?** GRE alone gives none. IPsec, DMVPN with IPsec and GET VPN encrypt.
2. **What must cross the tunnel?** Unicast only, or also multicast, a routing protocol, or non-IP payloads?
3. **What is the traffic matrix?** Everything to the data center, or voice and video between any two sites?
4. **Is the transport routed end to end with your own addresses?** A Layer 3 VPN from a provider carries your prefixes; the Internet does not. This single point separates GET VPN from everything else.

Operations matter as much. A full mesh of point-to-point tunnels between n sites needs n(n−1)/2 tunnels: 10 sites need 45, 100 sites need 4,950. Every new site touches all the others. Hub-and-spoke needs only n−1 tunnels but carries all spoke-to-spoke traffic twice through the hub. DMVPN and GET VPN exist because neither suits a large any-to-any network.

<!-- section: ipsec-design | objectives: 3.2.4 -->
## IPsec: policy-based or route-based

IPsec protects unicast IP between two peers, with IKE (preferably IKEv2) negotiating the keys. The design choice is how traffic is selected for encryption.

- **Policy-based** (crypto map): an access list describes which source and destination pairs are encrypted. There is no interface to run OSPF on, to attach QoS to or to monitor, and each new subnet changes the access lists on both sides. Keep it for a partner whose device supports nothing else.
- **Route-based** (virtual tunnel interface, VTI): the tunnel is a routable interface and whatever the routing table sends to it is encrypted. It carries multicast and routing protocols without GRE, and one security association protects "any to any"; a static VTI can also use an access list with chosen subnet pairs, for a partner whose firewall is policy-based. See the [IPsec VTI guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html).

IPsec has two modes. **Tunnel mode** encrypts the whole original packet and adds a new IP header; it is the default and is required when the peers protect traffic for hosts behind them. **Transport mode** keeps the original IP header and protects only the payload; it fits when the protected packet already goes from peer to peer, as a GRE packet does, and it saves 20 bytes.

Static VTI fits a few permanent links or a cloud gateway. Its limit is the mesh arithmetic above; its main failure mode is quiet: with static routes and no tunnel liveness check, traffic is sent into a tunnel whose far end is dead. Run a routing protocol or dead peer detection over it. **On-demand** detection sends nothing when there is no traffic; a silent site needs the **periodic** mode.

Behind address translation, use ESP encapsulated in UDP: AH protects the outer addresses, so it is incompatible with NAT. Avoid the algorithms that Cisco no longer recommends (DES, 3DES, MD5) and prefer AES-GCM.

<!-- section: gre-and-mtu | objectives: 3.2.5, 3.2.4 -->
## GRE, and why the MTU is a design parameter

GRE wraps almost any payload, including multicast and other protocols, in a unicast IP packet. It neither encrypts nor authenticates. The tunnel key is an identifier, not a security control. Requirements such as "OSPF across a provider that carries only unicast" are met by plain GRE; add "over the Internet" or "confidential" and it becomes **GRE over IPsec**.

GRE adds 24 bytes, so a tunnel over a 1,500-byte path has an IP MTU of 1,476. IPsec adds more. Cisco's [MTU and fragmentation note](https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html) gives these values:

| Encapsulation on a 1,500-byte path | Largest suitable tunnel IP MTU | Recommended |
|---|---|---|
| GRE only | 1,476 | 1,476 (the default) |
| GRE over IPsec, transport mode | 1,440 | 1,400 |
| GRE over IPsec, tunnel mode | 1,420 | 1,400 |

If the MTU stays at 1,476 with IPsec below it, a 1,500-byte packet can be fragmented twice: once before GRE and once after encryption. The receiving router must then reassemble encrypted fragments in software, and throughput collapses. When the DF bit is set and a firewall filters the ICMP "fragmentation needed" messages, large packets simply vanish: pings work and small pages load, while file transfers hang.

Set the tunnel MTU to 1,400 and clamp TCP MSS to 1,360 (1,400 minus 40 bytes of IPv4 and TCP headers; 1,340 for IPv6, whose header has 20 more bytes) on every tunnel. MSS clamping helps TCP only: a large UDP packet without the DF bit is fragmented **before** encapsulation, and the destination host reassembles it, not the remote router.

> **Exam trap.** "Users can ping the data center but large transfers stall after the move to encrypted tunnels" points to MTU, not to routing or to a wrong key.

The second GRE failure mode is **recursive routing**: the router learns the tunnel destination through the tunnel itself and the tunnel flaps. Keep transport and overlay routes separate, ideally with the transport interface in its own VRF.

The third is the **dead peer**: a GRE interface stays up while its destination has a route. GRE keepalives do not work when both ends use IPsec tunnel protection, so run a routing protocol over the tunnel.

<!-- section: dmvpn-phases | objectives: 3.2.1 -->
## DMVPN: any-to-any over any IP transport

DMVPN combines multipoint GRE, NHRP and an IPsec profile. Spokes register their transport address with the hub, so spokes may have dynamic addresses and the hub configuration does not grow with each new site. The three phases differ in what the spokes may do and in what the hub may advertise.

| | Phase 1 | Phase 2 | Phase 3 |
|---|---|---|---|
| Spoke tunnel | Point-to-point GRE | Multipoint GRE | Multipoint GRE |
| Spoke-to-spoke traffic | Always through the hub | Direct, on demand | Direct, on demand |
| Next hop in the spoke table | Hub | Must be the remote spoke | Can be the hub |
| Summary or default route from the hub | Yes | No: breaks direct tunnels | Yes |
| Hub hierarchy | Simple | Daisy-chained hubs | Regional and central hubs |
| Fits | Hub-only traffic matrix, or a hub that must inspect all traffic between spokes | Existing networks | New designs |

In phase 3 the hub forwards the first packet and sends an NHRP redirect; the spoke sends a resolution request for the destination, the remote spoke replies with its transport address, and the first spoke installs a shortcut route. The first packets of a flow still cross the hub, then the direct tunnel takes over. A spoke can therefore hold a single summary route:

```text
! Hub1, phase 3
interface Tunnel0
 ip mtu 1400
 ip tcp adjust-mss 1360
 ip nhrp redirect
 ip summary-address eigrp 100 10.0.0.0 255.0.0.0
 tunnel mode gre multipoint
```

Cisco's [shortcut switching guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html) gives the scale: with 1,000 spokes, a phase 3 hub sends 1,000 advertisements (one summary per spoke) instead of about 1,000,000.

The routing protocol follows from this. EIGRP and BGP can summarize at the hub in phase 3. OSPF works, but all spokes sit in one area, so no summarization is possible between them and each change reaches every spoke.

<!-- section: dmvpn-resilience | objectives: 3.2.1 -->
## DMVPN redundancy, limits and failure modes

- **One cloud, two hubs**: each spoke registers with both hubs through one tunnel. Simple, with less control over which hub is preferred.
- **Two clouds, one hub each**: each spoke has two tunnels, so metrics can prefer one hub, or one transport, in both directions. Usual with two transports.
- **Hub capacity**: the hub terminates every permanent tunnel. After a hub outage all spokes negotiate at once: size it for that moment.
- **Slow spokes**: a data center link can overrun a 20 Mbit/s branch. [Per-tunnel QoS](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-per-tunnel-qos.html) lets the hub shape towards each spoke according to the NHRP group that the spoke announces. It works from hub to spoke only.
- **NAT**: supported, with transport mode and a unique public address per spoke. Two spokes that are both behind port address translation cannot build a direct tunnel; their traffic stays on the hub. Count it in the hub uplink, in both directions.
- **Multicast**: use PIM sparse mode, because dense mode and bidirectional PIM are not supported. The hub replicates each stream once per receiving spoke: ten branches on a 4 Mbit/s stream cost 40 Mbit/s of hub uplink. With regional hubs in phase 3, the central hub sends one copy per regional hub.
- **Authentication**: with a wildcard pre-shared key, one stolen router opens the whole VPN. Use certificates.

To detect a hub failure in seconds, run BFD over the tunnels; it tests the real data path, unlike IKE keepalives.

<!-- section: get-vpn | objectives: 3.2.6 -->
## GET VPN: encryption without tunnels

GET VPN encrypts traffic between **group members** that all share the same traffic key, distributed by a **key server** through GDOI. There are no tunnels, no overlay routing and no per-peer security associations. It uses tunnel mode with **address preservation**: the original source and destination addresses are copied to the outer header.

That property explains its strengths and its main limit:

- the provider routes the encrypted packet as before, so any-to-any paths stay optimal and QoS policies still work;
- multicast is encrypted once and replicated **in the provider core**, not on your hub;
- your internal addresses remain visible, and the transport must be able to route them. The [GET VPN guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-get-vpn.html) therefore limits it to a WAN that acts as a private network, such as an MPLS VPN. NAT after encryption is not an option either.

> **Exam trap.** GET VPN looks ideal for "any-to-any, encrypted, no tunnels". Over the Internet, private addresses in the outer header are not routable: DMVPN is the answer.

Design points that decide availability:

- **Key servers are critical.** Without one, new members cannot register and existing members lose their keys at expiry (the traffic key and the rekey key have separate lifetimes). Deploy at least two cooperative key servers, at different sites, with identical policies. One primary creates the keys; all accept registrations.
- **Fail open by default.** Until a member registers, it forwards in clear text. If policy forbids that, configure fail-close, with exceptions for the routing protocol and management (SSH); a branch without key server access is then isolated.
- **Gradual migration.** With receive-only security associations on the key servers, members decrypt but still send clear text. Register all the sites, test encryption on two of them, then remove the setting.
- **Path MTU discovery does not work**, because ICMP errors return to the original host and not to the encrypting router. Plan the MTU and MSS by hand.
- **Shared keys** mean that a compromised member exposes the group, not one tunnel.

<!-- section: decision-table | objectives: 3.2.1, 3.2.4, 3.2.5, 3.2.6 -->
## Decision table

| Requirement | IPsec VTI | GRE | GRE over IPsec | DMVPN phase 3 | GET VPN |
|---|---|---|---|---|---|
| Confidentiality | Yes | No | Yes | Yes, with IPsec profile | Yes |
| Works over the Internet | Yes | Yes, in clear | Yes | Yes | No |
| Routing protocol and multicast | Yes | Yes | Yes | Yes | Native routing with the provider |
| Large any-to-any mesh | No | No | No | On demand | Yes, natively |
| Multicast replication | Sending router | Sending router | Sending router | Hub | Provider core |
| Hides internal addresses | Yes | No | Yes | Yes | No |
| Extra component | None | None | None | Hub pair | Key server pair |
| Best fit | Few sites, cloud, partners | Unencrypted or non-IP transport needs | Few sites with special payloads | Many sites, mixed or public transport | Many sites on one private WAN |

<!-- section: worked-example | objectives: 3.2.1, 3.2.4, 3.2.5, 3.2.6 -->
## Worked example: a regional hospital group

**Requirements.** 180 clinics on an MPLS Layer 3 VPN whose provider offers multicast; voice between any two clinics; a multicast training channel; a new rule that all patient data must be encrypted on the WAN; no extra delay for voice. In addition, 40 mobile units use broadband with dynamic addresses behind NAT.

| Option | Verdict |
|---|---|
| Static VTI full mesh | 180 sites need 16,110 tunnels. Fails on operations. |
| VTI hub-and-spoke | Clinic-to-clinic voice detours through the hub. Fails on delay. |
| DMVPN on both transports | Encrypts everything, but the hub replicates the training channel to 180 sites, first voice packets cross the hub, and MPLS gains an overlay it does not need. |
| GET VPN on both transports | The mobile units sit behind NAT on the Internet. Fails on transport. |
| **GET VPN on MPLS, DMVPN phase 3 on broadband** | Meets every requirement. |

**Choice.** GET VPN on the MPLS sites, with two cooperative key servers in two data centers and fail-close on clinics that carry patient data. DMVPN phase 3 with certificates for the mobile units, on hubs in both data centers, which advertise a summary of the clinic prefixes.

**Accepted cost.** Two encryption technologies to operate, and two routing domains that meet at the data centers, so filter routes there to prevent loops. If a single operating model mattered more than native multicast, one overlay on both transports (DMVPN or SD-WAN) would win.

<!-- section: key-points -->
## Key points

- GRE carries, IPsec protects; GRE over IPsec does both. VTI already carries routing protocols and multicast without GRE.
- Tunnel MTU 1,400 and TCP MSS 1,360 avoid double fragmentation with GRE over IPsec.
- DMVPN phase 1 stays on the hub; phase 2 goes direct but forbids hub summaries; phase 3 goes direct with summaries and hub hierarchy.
- GET VPN preserves the IP header: native any-to-any routing, QoS and multicast, but only on a private WAN, with addresses exposed.
- GET VPN depends on cooperative key servers and fails open unless told otherwise.
- DMVPN suits the Internet, NAT and dynamic addresses, with hub capacity and hub multicast replication as its limits.
