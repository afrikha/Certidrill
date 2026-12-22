Chapter 21 decided how many paths a cloud connection needs. This chapter decides what kind of paths: how much bandwidth, with which treatment of priority traffic, on a shared or dedicated medium, and with which routing. One detail, such as the capacity of a single tunnel or the routing protocol, often removes most of the options.

<!-- section: bandwidth-per-model | objectives: 2.2.1 -->
## Bandwidth: what each model can carry

| Model | Unit | Published capacity |
|---|---|---|
| [AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html) | Tunnel | 1.25 Gbps standard, 5 Gbps Large Bandwidth Tunnel (transit gateway or Cloud WAN only) |
| [Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus) | Gateway, all tunnels together | 650 Mbps (VpnGw1AZ) to 10 Gbps (VpnGw5AZ), a benchmark and not a guarantee |
| [Google Cloud HA VPN](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview) | Tunnel | 250,000 packets per second, both directions added: about 1 to 3 Gbps depending on packet size |
| [Direct Connect hosted connection](https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html) | Connection, with one virtual interface | 50 Mbps to 25 Gbps |
| Direct Connect dedicated connection | Port | 1, 10, 100 or 400 Gbps |
| [ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings) through a provider | Circuit | 50 Mbps to 10 Gbps, shared by its peerings |
| ExpressRoute Direct | Port pair | 10, 100 or 400 Gbps |
| [Partner Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview) | VLAN attachment | 50 Mbps to 50 Gbps |
| Dedicated Interconnect | Circuit | 10, 100 or 400 Gbps |

Three reading rules:

**The smallest element decides.** For ExpressRoute, the throughput is the minimum of the circuit, the gateway SKU and your own edge.

**One flow stays on one path.** Equal-cost multipath (ECMP) distributes *flows*, not packets. Four 1.25 Gbps tunnels can carry 5 Gbps of many sessions, but one backup session stays within one tunnel. If the stem speaks of a single large transfer, look at the capacity of **one** tunnel, not at the sum.

**ECMP has conditions.** On AWS, tunnels add up only on a transit gateway with **dynamic routing**. A virtual private gateway uses one tunnel for the traffic towards your site and doesn't do ECMP.

> **Exam trap.** "Add a second VPN connection to double the throughput" fails with a virtual private gateway. The same proposal works with a transit gateway, BGP and ECMP, for many flows.

**Changes over time.** A hosted connection's speed is changed by the partner. A dedicated port's speed can't be changed: you order another. An ExpressRoute circuit can grow if the port has room, but [can't shrink](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-faqs). "Double the capacity for two months a year" therefore favors software-defined interconnects (chapter 13).

<!-- section: qos | objectives: 2.2.1 -->
## QoS: where priority exists, and where it stops

| Segment | What happens to your DSCP marks |
|---|---|
| Public internet | No commitment: treat it as best effort |
| Your WAN or MPLS provider | According to the contract, class by class |
| [ExpressRoute private peering](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-qos) | Kept, but **not used** to prioritize on Microsoft's network |
| ExpressRoute Microsoft peering | Used for Teams and Skype for Business: EF for voice, AF41 for video, AF21 for application sharing. Values outside Microsoft's table must be rewritten to 0 |
| [Google Dedicated Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/how-to/dedicated/configure-traffic-differentiation) | Optional traffic differentiation: DSCP selects one of six classes, with strict priority or bandwidth percentages, for traffic that **leaves** Google Cloud |

On most private connections, therefore, the quality comes from **enough bandwidth and a predictable path**, plus queuing at the point that you control: your router's output.

That point needs a shaper. AWS polices a hosted connection: what exceeds the purchased rate is dropped, voice included. If a 1 Gbps service arrives on a 10 Gbps port, your interface never looks congested and its queues never act. Shape slightly below the purchased rate, then prioritize inside the shaper:

```text
R1(config)# class-map match-any VOICE
R1(config-cmap)# match dscp ef
R1(config-cmap)# exit
R1(config)# policy-map CLOUD-QUEUES
R1(config-pmap)# class VOICE
R1(config-pmap-c)# priority 95000
R1(config-pmap-c)# exit
R1(config-pmap)# class class-default
R1(config-pmap-c)# fair-queue
R1(config-pmap-c)# exit
R1(config-pmap)# exit
R1(config)# policy-map CLOUD-SHAPER
R1(config-pmap)# class class-default
R1(config-pmap-c)# shape average 950000000
R1(config-pmap-c)# service-policy CLOUD-QUEUES
R1(config-pmap-c)# exit
R1(config-pmap)# exit
R1(config)# interface TenGigabitEthernet0/0/1
R1(config-if)# service-policy output CLOUD-SHAPER
```

This protects traffic **towards** the cloud only. `priority 95000` guarantees 95 Mbps, and it is also a [limit during congestion](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html): voice above it is dropped, so size it for the peak of the calls.

With IPsec, the devices on the path see only the outer header. If your policy classifies on addresses, protocol or ports, use `qos pre-classify`, which classifies the packet [before it is encrypted and tunneled](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_classn/configuration/xe-17/qos-classn-xe-17-book/qos-classn-vpn.html). Classification on DSCP alone doesn't need it, because IPsec [copies the DSCP](https://www.rfc-editor.org/rfc/rfc4301.html) of the original header to the outer one.

> **Exam trap.** "Mark voice EF and send it over the VPN" doesn't guarantee voice quality on the internet. If the stem requires a delay or loss commitment, the answer is a private path.

<!-- section: dedicated-or-shared | objectives: 2.2.1 -->
## Dedicated or shared

"Dedicated" has degrees. Ask what is reserved for you: a physical port, a rate on a shared port, or nothing.

| Medium | Reserved for you | You must provide | Choose it when |
|---|---|---|---|
| Internet with IPsec | Nothing | Router and internet circuit | Fast start, modest or variable load, encryption required |
| Partner circuit (hosted connection, ExpressRoute through a provider, Partner Interconnect) | A purchased rate, on the partner's port | An access to the partner | From 50 Mbps up, no equipment in a colocation site |
| Software-defined interconnect (Megaport, Equinix) | A virtual circuit | A port, or a virtual router in the provider's fabric | Several clouds, frequent changes |
| Dedicated port (dedicated connection, ExpressRoute Direct, Dedicated Interconnect) | The whole port | Routing equipment at the provider's location, or a carrier to it | 10 Gbps and more, MACsec, full control |

Google's [product guide](https://docs.cloud.google.com/network-connectivity/docs/how-to/choose-product) uses the same logic: Cloud VPN for lower bandwidth and trials, Partner Interconnect without equipment in a colocation facility, Dedicated Interconnect for the highest rates.

No private form encrypts by itself (chapters 12 and 23).

> **Exam tip.** A stem that says "300 Mbps, private, no presence in a colocation facility" describes a partner circuit. A dedicated port would work but exceeds the need, and its smallest size on Google Cloud is 10 Gbps.

<!-- section: multihoming | objectives: 2.2.1 -->
## Multi-homing: several paths, one intended behavior

Multi-homing means several connections, to one cloud or through several providers. Decide how traffic should share them **in each direction**: your router chooses the way out, the cloud chooses the way back.

| Direction | AWS Direct Connect | Azure ExpressRoute | Google Cloud |
|---|---|---|---|
| Cloud to you | [Communities](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html) that set AWS's local preference: 7224:7100 low, 7224:7200 medium, 7224:7300 high; then AS_PATH | [More specific route, connection weight, or AS-path prepending](https://learn.microsoft.com/en-us/azure/expressroute/designing-for-disaster-recovery-with-expressroute-privatepeering) | Different MED values on the routes that you announce |
| You to cloud | Local preference on your routers | Local preference on your routers | The route priorities that Cloud Router announces, or your local preference |

- **Active/active**: same prefixes, same attributes on both paths. The capacities add up, on condition that the load still fits after a failure (chapter 21).
- **Active/passive**: make one path worse in **both** directions. If you change only one, a stateful firewall can see half of the session and drop it.
- **Don't use a longer prefix casually.** The longest match wins before any preference, on every cloud and on your router.

Longer AS paths don't always work: on Direct Connect, local preference communities are evaluated **before** AS_PATH, which is why AWS recommends them to choose between connections.

<!-- section: routing-needs | objectives: 2.2.1 -->
## Routing needs that eliminate a model

| Routing requirement | Consequence |
|---|---|
| Automatic route exchange and failover | BGP. All private connections in this course use it |
| Router without BGP | AWS and Azure VPN gateways accept static routes; HA VPN doesn't. Partner Interconnect at Layer 3: the service provider runs BGP with Google |
| OSPF or EIGRP end to end | The native gateways don't offer it: place a Catalyst 8000V in the cloud and tunnel to it (chapters 31 and 37) |
| GRE and BGP to a native endpoint | AWS Transit Gateway Connect, carried by a VPC or Direct Connect attachment |
| Many VPCs behind one connection | A transit gateway on AWS, reached by a transit virtual interface or a VPN attachment |
| Many virtual networks in Azure | 10 links per circuit by default, more with ExpressRoute Premium, or a hub virtual network |
| Two sites that exchange traffic over the provider's backbone | Direct Connect SiteLink, on private or transit virtual interfaces; ExpressRoute Global Reach, between two circuits |
| Traffic to Azure virtual machines without the hop through the ExpressRoute gateway | FastPath. A gateway with a large enough SKU is still needed, to exchange the routes |
| Many on-premises prefixes | Check the quota, and summarize |
| Separate segments extended into the cloud | SD-WAN overlay with Cloud OnRamp for Multicloud (chapter 41) |

**Route quotas are design limits**, because exceeding them can take the session down:

| Session | Prefixes accepted from you |
|---|---|
| [Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html) private or transit virtual interface | 100 IPv4 and 100 IPv6 by default, up to 1,000 each on request; above the quota, the BGP session goes down |
| AWS VPN | 100 on a virtual private gateway, 1,000 on a transit gateway |
| [ExpressRoute private peering](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-routing) | 4,000 IPv4 (10,000 with Premium) and 100 IPv6; above, the session drops |
| ExpressRoute Microsoft peering | 200 |

> **Exam trap.** A migration that redistributes 400 internal routes into the BGP session of a Direct Connect virtual interface with default quotas doesn't load a part of them: the session goes down. Announce summaries.

<!-- section: decision-table | objectives: 2.2.1 -->
## Decision table

| Requirement | Recommend | Rejected, and why |
|---|---|---|
| 4 Gbps of many flows to AWS over the internet | Transit gateway, several tunnels, BGP and ECMP | Virtual private gateway: no ECMP |
| One 3 Gbps flow to AWS over the internet | Large Bandwidth Tunnel | Three standard tunnels: one flow uses one tunnel |
| Contractual rate, 500 Mbps, no colocation | Partner circuit | IPsec: no commitment; dedicated port: needs presence |
| 40 Gbps, own routers in the provider's location | Dedicated ports | VPN: too small; partner circuits: extra party |
| Priority classes for traffic leaving Google Cloud | Dedicated Interconnect with traffic differentiation | HA VPN over the internet |
| Two clouds, capacity changed every month | Software-defined interconnect | Dedicated ports: fixed speed |
| OSPF between the site and the cloud router | Catalyst 8000V with tunnels | Native gateways: static routes or BGP |

<!-- section: worked-example | objectives: 2.2.1 -->
## Worked example: a manufacturer

**Requirements.** The headquarters connects to a hub virtual network in one Azure region; the plants already reach the headquarters by the company WAN.

1. 3 Gbps at the busy hour, with one replication session that alone reaches 2.5 Gbps.
2. Operators' voice goes to servers in Azure and needs a predictable delay.
3. Two paths through two carriers. Either one can carry everything.
4. Routes are exchanged dynamically; the company has 600 internal prefixes.
5. No company equipment outside its own sites.

**Options.**

| Option | Verdict |
|---|---|
| A. VPN gateway of 5 Gbps, active-active, over two internet providers | Fails 2: no commitment on the internet. Fails 1: observed throughput per tunnel is at most about 2.3 Gbps |
| B. ExpressRoute Direct ports | Port pairs of 10 Gbps or more to manage at the peering location: fails 5, and exceeds the need |
| C. One 5 Gbps circuit through one carrier | Fails 3 |
| D. Two 2 Gbps circuits through two carriers, active/active | Fails 1 and 3: the replication session doesn't fit in one circuit, and the survivor is too small |
| E. Two 5 Gbps circuits through two carriers, at two peering locations | Meets 1 to 5 |

**Choice: E**, with these settings:

- **Private peering**, because the servers have private addresses in a virtual network.
- **Preference.** One circuit is preferred with a higher connection weight in Azure and a higher local preference at the headquarters, so that paths stay symmetric.
- **QoS.** Shaping and a priority queue on the headquarters' routers. DSCP has no effect inside Microsoft's network.
- **Routes.** 600 prefixes fit within the default 4,000.
- **Gateway.** The virtual network gateway must also support the rate; otherwise it becomes the smallest element.

**What would change the answer.** With best-effort data only and flows below the capacity of a tunnel, A would be enough. With 40 Gbps and equipment allowed at the peering location, B would win. On AWS, 600 prefixes would have to be summarized to 100 at most, or the quota of the virtual interface increased.

<!-- section: key-points -->
## Key points

- Look for the smallest element, then ask whether the load is many flows or one.
- ECMP on AWS VPN needs a transit gateway and dynamic routing.
- DSCP: kept but unused on ExpressRoute private peering, used on Microsoft peering, optional differentiation on Dedicated Interconnect, no commitment on the internet.
- Shape to the purchased rate on your own router: beyond it, the provider drops without looking at priority.
- Partner circuit from 50 Mbps without colocation; dedicated port for high rates and full control.
- Set the preferred path in both directions; the longest prefix comes first everywhere.
- Native endpoints offer static routes or BGP, not OSPF; route quotas can close the session.
