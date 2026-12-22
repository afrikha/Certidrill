Application Quality of Experience (AppQoE) groups the WAN Edge features that improve how applications perform over imperfect transports: TCP optimization and Data Redundancy Elimination (DRE) work on TCP flows through a proxy and a cache, packet duplication and forward error correction (FEC) recover lost packets, and AppNav-XE redirects flows to optimization nodes. The objectives are "Describe": expect role, prerequisite and "which feature fits this symptom" questions. The topic also lists the next-generation firewall (NGFW), which in current releases is the security policy that sits next to AppQoE in policy groups.

<!-- section: appqoe-architecture | objectives: 5.5.1, 5.5.2, 5.5.5 -->
## AppQoE architecture: controllers, service nodes and clusters

TCP optimization and DRE run in a **service node** to which a **service controller** redirects traffic, using the AppNav service-insertion framework of IOS XE.

| Component | Role |
| --- | --- |
| AppQoE controller (service controller) | IOS XE Catalyst SD-WAN device that intercepts traffic and, according to the AppQoE policy, distributes it to one or more service nodes |
| Service node | Optimization instance (TCP optimization, DRE). **Integrated**: runs inside the router. **External**: a separate device |
| AppQoE cluster | One controller and its service nodes at a site |

| Site type | Typical design |
| --- | --- |
| Branch | One router acts as **controller and integrated service node** |
| Data center | Controller and service-node roles on **separate devices**, to handle more traffic |

Rules for external service nodes (since 17.4.1a):

- Only **Cisco Catalyst 8000V** instances (and a few listed platforms in later releases) take the service-node role; a Catalyst 8000V configured as service node cannot also be a service controller.
- Up to **64 service nodes per controller**; service nodes do not talk to each other and answer only their controller.
- Controller and service nodes must share the **same site ID**; on a mismatch, the nodes show **Yellow** and receive no new flows. Only **Green** nodes receive new flows.
- The controller reaches the nodes through a **service VPN**; the nodes answer through **VPN 0**. Keep the **MTU** uniform on the path between them.
- One service cluster per site; a dedicated VRF for controllers and nodes; VRRP is not supported between controller and nodes; if a controller fails, its flows are reset.

A branch router acting as controller and integrated node renders like this:

```text
Edge1# show sdwan running-config
service-insertion appnav-controller-group ACG-APPQOE
 appnav-controller 192.168.2.1
!
service-insertion service-node-group SNG-APPQOE
 service-node 192.168.2.2
!
service-insertion service-context appqoe/1
 appnav-controller-group ACG-APPQOE
 service-node-group      SNG-APPQOE
 enable
 vrf global
!
interface VirtualPortGroup2
 no shutdown
 ip address 192.168.2.1 255.255.255.0
 service-insertion appqoe
exit
```

The integrated service node lives behind the **VirtualPortGroup2** interface; SD-WAN Manager uses 192.168.2.1/24 for that VirtualPortGroup by default, so do not reuse that subnet in transport or service VPNs. In templates, the **AppQoE** feature template (Other Templates) sets the role: **Controller** (with Controller IP, Internal checked for an integrated node, Service Node IP) or **Service Node**. With configuration groups, AppQoE is a feature of the **Service Profile** (17.14.1a and later).

> **Exam trap.** Enabling AppQoE does not optimize anything by itself. Traffic is optimized only when a **data policy** sequence has the action **TCP Optimization** (and **DRE Optimization** if DRE is used); with policy groups, the action is **AppQoE Optimization** in a traffic policy rule.

<!-- section: tcp-optimization | objectives: 5.5.1 -->
## TCP optimization

With TCP optimization, the router becomes a **TCP proxy**. The router near the client (client proxy) terminates the client's TCP connection and opens one to the router near the server (server proxy), which opens the last one to the server. Buffering on both proxies hides the long round-trip time from the endpoints.

| Point | Detail |
| --- | --- |
| Goal | Lower round-trip latency effects and higher throughput for TCP |
| Best fit | Long-latency links: transcontinental circuits, **VSAT** satellite links; also SaaS applications |
| Recommended deployment | **Dual-ended**: optimization on the router near the client and on the router near the server |
| Single-ended | Possible on the client side only, **not recommended** |
| Same router for client and server | No optimization is performed |
| Congestion control | **BBR** (Bottleneck Bandwidth and Round-trip propagation time); if a client asks for ECN, the proxy disables it |
| Incompatibility | Packet duplication cannot be enabled with AppQoE on the same connection |

Monitoring: Monitor > Devices > device > On-Demand Troubleshooting > **AppQoE TCP Optimization**; on the CLI, `show sdwan appqoe status`, `show sdwan appqoe flow closed all` and `show sdwan appqoe error recent`.

> **Exam tip.** "Slow file transfers over a satellite link although the link is not saturated" points to TCP optimization; "the same files are sent again and again over a thin link" points to DRE.

<!-- section: dre | objectives: 5.5.2 -->
## Data Redundancy Elimination (DRE)

DRE is a WAN **compression** technology. Both peers keep a **synchronized cache** of data chunks on secondary storage; the sending side replaces data the other side already has with short references, and the receiving side rebuilds the original stream. DRE uses LZW compression.

When DRE is on, an intercepted TCP connection becomes three connections:

| Segment | Data carried |
| --- | --- |
| Client to branch router (LAN) | Original data |
| Branch router to data center router (overlay tunnel) | **DRE-compressed** data |
| Data center router to server (LAN) | Original data |

| Requirement or restriction | Detail |
| --- | --- |
| Dual-sided | Integrated or external service nodes at **both ends** of the overlay tunnel |
| Symmetry | Flow symmetry required; **asymmetric flows are not supported** |
| Controllers | DRE does not run on devices configured as service controllers |
| Encrypted traffic | Needs **SSL decryption** (SSL proxy, TLS 1.3 by default since 17.13.1a, falling back to TLS 1.2), with **dual-side** SSL optimization for DRE |
| Profiles | **S, M, L, XL** (since 17.6.1a) allocate resources by branch size; changing a profile means uninstalling and reinstalling DRE, which **loses the cache** |
| Image | The DRE container image is uploaded under Maintenance > Software Repository > **Virtual Images** |
| UCS E-Series | Catalyst 8000V on UCS E-Series modules runs DRE as external node with the **app-heavy** resource profile |

Enable it in the AppQoE feature template (Advanced > **DRE Optimization**, optional Resource Profile and SSL Decryption), attach the template to the device template, then add the **DRE Optimization** action to the data policy.

> **Exam trap.** DRE compresses only between two DRE-capable sites. A branch talking to a SaaS provider on the internet gets no DRE benefit, because nothing on the far side holds the cache.

<!-- section: packet-duplication | objectives: 5.5.3 -->
## Packet duplication

Packet duplication sends a **copy of each packet over another available SD-WAN tunnel**. The receiving IOS XE Catalyst SD-WAN device forwards the first copy to the server and discards the duplicates. It suits sites with **multiple WAN links** and loss-sensitive traffic such as voice and video over noisy channels.

| Point | Detail |
| --- | --- |
| Configuration (classic) | Centralized data policy, sequence type **QoS**, action **Loss Correction** > **Packet Duplication** |
| Configuration (policy groups) | Application Priority & SLA policy, Advanced Layout, rule action **Loss Correction**, type **Packet Duplication** |
| Direction | Only **from-service** traffic; not for traffic arriving from the tunnel |
| Tunnel choice | Cannot be combined with a local or remote TLOC action in the policy; since 17.18.1a the duplicate tunnel preferably uses a **different local color** |
| Copies | One additional tunnel by default; `packet-duplication max-preselect` under `sdwan` allows 2 to 4 additional tunnels (26.1.1) |
| Not with | AppQoE on the same connection; traffic inspected by UTD IPS |
| Large packets | Since 17.15.1a, underlay fragmentation lets packets larger than the duplicate tunnel's PMTU be duplicated |

```text
Edge1# show sdwan tunnel statistics pkt-dup
tunnel stats ipsec 192.0.2.1 203.0.113.1 12366 12406
pktdup-rx                           1313388
pktdup-rx-other                     526666
pktdup-rx-this                      1324958
pktdup-tx                           0
pktdup-capable                      true
pktdup-max-preselect               4
```

The tunnel is duplication-capable and receives duplicated traffic but sends none (`pktdup-tx 0`): on this side, no duplication policy matches the flows.

<!-- section: fec | objectives: 5.5.4 -->
## Forward error correction (FEC)

FEC sends one extra **parity packet for every group of 4 data packets**. If the receiver gets at least N−1 packets of the group plus the parity packet, it **rebuilds one lost packet**; two losses in the same group cannot be repaired.

| Mode | Behaviour |
| --- | --- |
| **FEC Adaptive** | Sends parity only when the measured loss exceeds the **loss threshold** (default **2 %**, configurable 1 to 5 %) and stops when loss improves |
| **FEC Always** | Sends parity with every transmission |
| None | No loss protection |

FEC is configured like packet duplication: centralized data policy, sequence type **QoS**, match the applications, action **Loss Correction**. Monitoring FEC through SD-WAN Manager is not supported; use the CLI:

```text
Edge1# show sdwan tunnel statistics fec
tunnel stats ipsec 192.0.2.1 203.0.113.1 12346 12346
fec-rx-data-pkts     122314
fec-rx-parity-pkts   30578
fec-tx-data-pkts     125868
fec-tx-parity-pkts   31467
fec-reconstruct-pkts 3
fec-capable          true
fec-dynamic          false
```

About one parity packet per four data packets in each direction, and **3 packets rebuilt**: FEC is working on this tunnel.

| Requirement | Choose |
| --- | --- |
| Light random loss on a transport, little spare bandwidth | FEC (Adaptive sends parity only when loss appears) |
| Loss or brownouts on one link while a second link is available | Packet duplication |
| High latency hurting TCP throughput | TCP optimization |
| Repeated data over a thin link between two sites | DRE |

<!-- section: appnav | objectives: 5.5.5 -->
## AppNav-XE

AppNav-XE (since 17.2.1r) redirects LAN-to-WAN and WAN-to-LAN flows from a WAN Edge router to **WAAS** nodes for WAN optimization, with class and policy rules.

| Component | Role |
| --- | --- |
| AppNav controller | The IOS XE Catalyst SD-WAN device that intercepts traffic and distributes it to WAAS nodes according to the AppNav policy |
| WAAS nodes (service nodes) | WAAS or vWAAS instances that optimize the traffic |
| AppNav cluster | All AppNav controllers and WAAS nodes of a site |
| WAAS Central Manager (WCM) | Configures and monitors the AppNav-XE solution |

In Catalyst SD-WAN, **WCM is registered as a third-party controller** in SD-WAN Manager (visible under Administration > Integration Management). You still define the AppNav-XE policy in WCM; WCM sends it to SD-WAN Manager, which **pushes it to the AppNav controllers**. WCM keeps configuring the WAAS nodes directly, and monitoring of nodes and AppNav-XE is done in WCM.

Benefits to recognize: load-aware distribution, pass-through for flows that need no optimization, VRF awareness, **asymmetric flow support** through AppNav controller groups (both controllers send the flow to the same node) and controller high availability.

> **Exam trap.** AppNav-XE serves **WAAS**; AppQoE service nodes run TCP optimization and DRE natively. Both use the same service-insertion building blocks (`appnav-controller-group`, `service-node-group`, `service-context`), so read which nodes the question describes.

<!-- section: ngfw | objectives: 5.5.6 -->
## Next-generation firewall (NGFW)

In policy groups, **NGFW** is the security policy (called Embedded Security up to SD-WAN Manager 20.15.1). It is created with the Create NGFW Policy workflow or under Configuration > Policy Groups > NGFW, and contains sub-policies of rules between zones (built from VPNs or interfaces), matching on applications, protocols, prefixes and geolocation, with advanced inspection (IPS, URL filtering, Advanced Malware Protection). Chapter 52 covers these engines.

Where NGFW meets AppQoE:

| Situation | Rule |
| --- | --- |
| DRE or TCP optimization of HTTPS traffic | The **TLS/SSL decryption profile** is chosen in the NGFW policy (**Additional Settings**) of the policy group; decrypted traffic is optimized, then re-encrypted |
| Policy group with AppQoE | The NGFW field maps an existing TLS/SSL decryption policy to the policy group |
| UTD and external service nodes | Traffic learned by UTD for a VRF cannot also be redirected to an external AppQoE service node |
| Packet duplication | Not applied to traffic inspected by UTD IPS |

Since Release 26.2.1, Cisco Catalyst 8000 Series Secure Routers can run **Secure Router NGFW**, a V2 inspection engine that succeeds UTD (V1): the zone-based firewall selects traffic, the engine inspects it with Snort 3 and Talos content and returns a verdict. A device runs one engine at a time.

> **Exam trap.** An NGFW rule decides whether traffic is allowed and inspected; it does not optimize anything. A requirement such as "optimize encrypted file transfers between branch and data center" needs DRE **and** a TLS/SSL decryption profile, not a firewall rule.

<!-- section: key-points -->
## Key points

- AppQoE controller intercepts and distributes; service nodes optimize (integrated at branches, external Catalyst 8000V nodes in data centers); same site ID, uniform MTU, Green nodes only.
- Nothing is optimized until a data policy action (TCP Optimization, DRE Optimization, AppQoE Optimization) matches the traffic.
- TCP optimization: TCP proxy, dual-ended recommended, BBR, best on long-latency links.
- DRE: shared synchronized cache at both ends, symmetric flows only, S/M/L/XL profiles, SSL decryption for encrypted traffic.
- Packet duplication: copies over another tunnel, from-service traffic only, receiver keeps the first copy.
- FEC: one parity packet per 4 packets repairs one loss; Adaptive (2 % default threshold, 1–5 %) or Always; monitored by CLI.
- AppNav-XE: WCM defines policy, SD-WAN Manager pushes it to the routers, WAAS nodes optimize.
- NGFW: policy-group security policy; its TLS/SSL decryption profile is what lets AppQoE optimize encrypted traffic.
