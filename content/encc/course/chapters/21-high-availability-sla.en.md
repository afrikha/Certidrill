Chapters 11 to 15 described the connectivity models. From here on, you must **recommend** one. This chapter treats the first family of requirements: how long the connection may be down, what may fail without stopping the service, and what the provider commits to. List the failures to survive, remove the options that don't survive them, then check capacity and failover time.

<!-- section: read-requirements | objectives: 2.1.1 -->
## From business words to technical requirements

Translate the stem before you look at the options:

| In the stem | Technical requirement |
|---|---|
| "The loss of a building or a colocation site must not stop the service" | Two connection locations, not two circuits in one |
| "Router maintenance during working hours" | Two devices on your side, each with its own connection |
| "The provider must commit to an availability" | A topology that the provider's SLA covers |
| "Users must not notice a failure" | Active paths already carrying traffic, fast detection |
| "The same performance during a failure" | The remaining paths carry the full load |
| "A few minutes of degraded service are acceptable" | A smaller backup of another type is enough |
| "Predictable delay" | A private connection; the internet doesn't give it |

Four words are easy to mix up:

- **Availability**: the share of time when the service works. 99.9 % allows about 43 minutes of outage in a 30-day month, 99.99 % about 4 minutes.
- **Redundancy**: a second component exists.
- **Resiliency**: the service continues, or recovers quickly, when a component fails.
- **SLA**: a contractual commitment, with compensation if it is missed. It doesn't repair the outage.

<!-- section: sla-scope | objectives: 2.1.1 -->
## What an SLA covers, and what it doesn't

A provider commits to **its** part, on condition that you build the topology that it prescribes.

| Service | The SLA covers | It leaves out |
|---|---|---|
| Cloud VPN gateways | The gateway or the VPN connection on the cloud side | The internet path and your router |
| [ExpressRoute](https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/) | The circuit between Microsoft's edge and the connectivity provider | Your path to the provider, and the gateway in the virtual network |
| [Partner Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/partner-overview) | The part between your VPC network and the service provider's network | The part between the service provider and you; ask that provider for its own SLA |
| [Direct Connect](https://aws.amazon.com/directconnect/sla/) | Dedicated connections, in the prescribed layouts | Hosted connections supplied by a partner; anything beyond AWS's demarcation point |
| Virtual router in the cloud (Catalyst 8000V) | The virtual machine platform | The router function: its high availability is your design (below) |

A second Catalyst 8000V isn't enough if a cloud route table points to the first one. With the [high availability feature](https://www.cisco.com/c/en/us/td/docs/routers/C8000V/HighAvailability/c8000v-high-availability-configuration-guide/overview.html), the two routers monitor each other with BFD over a tunnel, and the survivor calls the cloud provider's API to become the next hop.

Two consequences for a recommendation:

1. **A chain is as good as its links together.** If a 99.99 % circuit ends on one router behind one access line, the business doesn't get 99.99 %.
2. **"SLA for the whole path" excludes the public internet.** An IPsec tunnel to a gateway with a 99.99 % SLA still crosses networks that nobody guarantees.

> **Exam trap.** "The VPN gateway has an SLA, so the connection has an SLA" is wrong. The gateway can be up while the internet path loses packets.

<!-- section: private-resiliency | objectives: 2.1.1 -->
## Resiliency models for private connections

Each cloud provider publishes its layouts. The logic is the same: first separate devices, then separate locations.

| Provider | Highest level | Middle level | Lowest level |
|---|---|---|---|
| [AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html) | *Maximum resiliency*, 99.99 %: separate devices in **each** of at least two locations | *High resiliency*, 99.9 %: one connection in each of two locations | *Development and test*: separate devices in one location, for non-critical workloads |
| [Azure ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/design-architecture-for-resiliency) | *Maximum*: two circuits in two distinct locations | *High*: ExpressRoute Metro, one circuit across two sites of a metropolitan area | *Standard*: one circuit, two connections at one site |
| [Google Cloud Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview) | 99.99 %: at least four connections; the multi-region layout uses two metropolitan areas and both edge availability domains in each. A single-region layout keeps the four in one metropolitan area | 99.9 %: two connections, in two edge availability domains of one metropolitan area | No SLA |

Details that decide questions:

- **The AWS SLA also has conditions outside the topology.** Both levels require the Enterprise Support plan and, for private endpoints, two Availability Zones. 99.99 % also requires a Well-Architected Review. The ports of a link aggregation group count as one connection, and a single dedicated connection has a 95 % SLA.
- **An ExpressRoute circuit is already a pair of connections.** Both BGP sessions must be set up for the SLA to be valid. Ending both on the same router [compromises the high availability](https://learn.microsoft.com/en-us/azure/expressroute/designing-for-high-availability-with-expressroute) that you pay for.
- **Google's multi-region 99.99 % layout** also needs Cloud Routers in two regions and **global dynamic routing**, so that each region can use the attachments of the other.
- **An edge availability domain** is an isolated part of a metropolitan area. Two connections in the same one can be under maintenance together.
- **Link aggregation adds bandwidth, not location diversity.** All its member links end at the same place.

**Two sites, two circuits.** Each circuit must advertise the prefixes of both sites, with a longer AS path for those of the other site. Otherwise, the loss of a circuit removes the route to its site, even if the WAN link between the sites works.

Then check your side. Two circuits from two carriers can share one conduit or one building entry: ask for the physical path.

<!-- section: vpn-resiliency | objectives: 2.1.1 -->
## High availability of IPsec connections

| Cloud | Built in | What you add |
|---|---|---|
| [AWS](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html) | Each VPN connection has two tunnels, in different Availability Zones | Configure **both**: AWS can take one down for maintenance. Against the loss of your router, add a second VPN connection to a [second customer gateway device](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-redundant-connection.html) |
| [Azure](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable) | Two gateway instances, active-standby by default | Active-active mode: a public address and a tunnel for each instance. Two on-premises devices: BGP is required |
| [Google Cloud HA VPN](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies) | A gateway with two interfaces, BGP only | 99.99 % only if there is a tunnel from **each** interface |

Azure calls the strongest layout *dual redundancy*: an active-active gateway and two on-premises devices, four tunnels in full mesh, with BGP.

For HA VPN, a single on-premises device with one address can still satisfy the 99.99 % condition on the Google side, if both interfaces have a tunnel. The router remains your single point of failure.

> **Exam trap.** "Two tunnels" doesn't mean "no single point of failure". Ask where each tunnel starts, where it ends and which internet circuit carries it. Two tunnels from one router over one circuit protect only against a failure in the cloud gateway.

<!-- section: vpn-backup | objectives: 2.1.1 -->
## A VPN as the backup of a private circuit

One private circuit with an IPsec backup is a frequent compromise. Three checks decide whether it is acceptable.

**Capacity.** A standard AWS tunnel carries up to 1.25 Gbps, so it can't replace a loaded 10 Gbps connection. AWS offers Large Bandwidth Tunnels of up to 5 Gbps each, on a transit gateway or Cloud WAN, partly for this use. Microsoft doesn't recommend a VPN backup for workloads that are sensitive to latency, mission-critical or bandwidth-intensive.

**Preference.** Traffic must use the circuit while it works, **in both directions**.

| Cloud side | Behavior with the same prefix on both paths |
|---|---|
| [AWS](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html) virtual private gateway | Direct Connect BGP routes, then static VPN routes, then BGP VPN routes |
| [Azure](https://learn.microsoft.com/en-us/azure/expressroute/use-s2s-vpn-as-backup-for-expressroute-privatepeering) | ExpressRoute is preferred over the VPN |

The longest prefix wins before these rules. If your router announces 10.10.0.0/16 on the circuit and 10.10.1.0/24 on the tunnel, that /24 returns through the **tunnel** all the time. On your side, give the routes learned from the circuit a higher local preference.

**Test.** A backup that never carries traffic fails on the day it is needed. For Direct Connect, AWS offers a failover test that brings the BGP session down.

<!-- section: failover-time | objectives: 2.1.1 -->
## Capacity and time during the failure

**Capacity rule.** Plan for the largest failure to survive, then add up what remains. Google's [best practice](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/best-practices) says that each edge availability domain must carry all production traffic. Two 100 Gbps connections in active/active that carry 150 Gbps look healthy, and overload the survivor at the first failure.

**Time.** Published figures:

| Event | Time |
|---|---|
| ExpressRoute link failure seen by BGP alone | About 3 minutes to detect |
| The same with BFD | Less than one second to detect; convergence to a redundant site can still take up to 180 seconds in some conditions |
| Cloud Router (Google), default settings | 60 seconds with BGP, 5 seconds with [BFD](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/bfd) |
| HA VPN tunnel lost | 40 to 60 seconds to withdraw the routes |
| Azure VPN gateway, active-standby | 10 to 15 seconds for planned maintenance, 1 to 3 minutes for an unplanned failure |

BFD must run at **both** ends. Microsoft enables it on its edge for new circuits, and AWS on each virtual interface; nothing happens until your router is configured too. Between two different settings, BFD uses the slower interval, and BGP the lower hold time.

**Planned maintenance.** Before it works on a Direct Connect endpoint, AWS [announces it in BGP](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html): three more ASNs in the AS path, and the communities 7224:2200 and 65535:0. A router that sets its own local preference ignores the longer path: its import policy must match a community and lower the preference.

**Active/active or active/passive.** Active/active proves every day that all paths work, and moves only part of the flows at a failure. It asks for load control and for devices that accept asymmetric paths. Active/passive is simpler to follow and keeps capacity constant, but the passive path can be broken without anyone noticing. Microsoft recommends active-active for ExpressRoute. For HA VPN, Google recommends active-passive with a single gateway and active-active with several.

<!-- section: decision-table | objectives: 2.1.1 -->
## Decision table

| Requirement | Recommend | Rejected, and why |
|---|---|---|
| 99.99 % commitment on Direct Connect | Dedicated connections on separate devices in two locations (four in total) | One connection in each of two locations: 99.9 % |
| Survive the loss of a peering location, Azure, critical application | Two circuits in two distinct locations | One standard circuit: two links, one site |
| 99.99 % with Google over the internet | HA VPN, a tunnel on each interface | One tunnel; Classic VPN |
| Survive the loss of the on-premises router, AWS VPN | Second customer gateway device and VPN connection | The two tunnels of one connection: same router |
| Private performance, short degraded periods accepted | One circuit with a VPN backup | Two circuits: more than the need |
| Full performance during any failure | Two circuits, each sized for the total | A VPN backup, or two circuits sized for half |

> **Exam tip.** When two options both meet the requirements, the exam expects the one that doesn't exceed them. "Short degraded periods are acceptable" points away from maximum resiliency.

<!-- section: worked-example | objectives: 2.1.1 -->
## Worked example: a payment processor

**Requirements.** Two data centers, DC1 and DC2, linked by a private network. The authorization service moves to one AWS Region.

1. The private connection must be covered by a 99.99 % commitment from AWS.
2. The loss of a data center or of a connection location must not stop the service.
3. The service needs 6 Gbps, during a failure too.
4. A path failure must be detected in seconds.

**Options.**

| Option | Verdict |
|---|---|
| A. One 10 Gbps dedicated connection, one site-to-site VPN with standard tunnels as backup | Fails 1. Fails 3: 1.25 Gbps per tunnel |
| B. Two 10 Gbps dedicated connections on separate devices in one location | Fails 1 and 2: development and test model |
| C. One 10 Gbps dedicated connection in each of two locations | Meets 2, 3 and 4, but the commitment is 99.9 %: fails 1 |
| D. Two 10 Gbps hosted connections in each of two locations | The layout is right, but the SLA doesn't apply to hosted connections: fails 1 |
| E. Two 10 Gbps dedicated connections on separate devices in each of two locations | Meets 1 to 4, with BFD |

**Choice: E.** DC1 connects to the first location and DC2 to the second. If a location disappears, the other still offers 20 Gbps for a 6 Gbps need. BFD on the four customer routers gives fast detection. If one data center loses AWS, its traffic uses the link to the other.

**What would change the answer.** Without requirement 1, C is sufficient and costs half the ports. If 3 allowed 1 Gbps during a failure and 1 disappeared, A would become the economical choice.

**What remains.** The commitment covers AWS's side only. The access lines between the data centers and the locations, and the routers, need the same diversity.

<!-- section: key-points -->
## Key points

- Turn business sentences into failures to survive, capacity during the failure and detection time.
- A provider's SLA covers its own part, in its prescribed layout; it never covers the public internet.
- AWS: 99.99 % needs separate devices in two locations; one connection in each gives 99.9 %; hosted connections aren't covered.
- Azure: a standard circuit has two links but one site; Metro uses two sites; maximum resiliency uses two circuits.
- Google Cloud: at least four connections for 99.99 %; HA VPN needs a tunnel on each interface.
- A VPN backup needs checked capacity, the same preference in both directions and regular tests.
- Size what remains after the failure, and configure BFD at both ends.
