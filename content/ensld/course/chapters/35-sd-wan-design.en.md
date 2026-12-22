A Catalyst SD-WAN design comes down to a few decisions, taken in this order: where the control components live, which sites build tunnels to which, how each site connects to its LAN and transports, and what happens when each part fails. The defaults work well for fifty sites. They are what breaks first at a thousand.

<!-- section: control-deployment | objectives: 3.5.1 -->
## Where to run the control components

| Model | Strength | Limits | Choose when |
|---|---|---|---|
| Hosted by Cisco in the cloud | Cisco handles certificates, capacity, backups and disaster recovery | Every site needs a path to the Internet, directly or through a hub | Default choice |
| Hosted by a provider | Outsourced operations | Depends on the contract | Managed WAN |
| On premises or in your own cloud | Full control, data stays in house | You own sizing, backup, disaster recovery and public reachability | A rule forbids external hosting |

The recurring problem is the site with a private circuit that has no Internet path. Three answers exist: a provider extranet to the components, a route through the data center, or no control connection at all on that transport. The third looks harmless, because data tunnels still form over MPLS. But an Internet failure at the site then also removes its control plane, and it runs on old information until the graceful restart time ends.

<!-- section: control-redundancy | objectives: 3.5.1 -->
## Redundancy and scale of the control plane

Each component protects itself differently, and mixing up the three models is a frequent error.

| Component | Redundancy model | Design rule |
|---|---|---|
| Validator | Several independent instances behind one DNS name; no state shared | At least two, in different places |
| Controller | Active/active, full mesh of OMP sessions between them, identical policies | At least two, in different places; one alone must be able to carry the load |
| Manager | Single node, or a 3-node or 6-node cluster; plus a standby at another location | The cluster gives scale and survives a node, **not** a site |

Cluster members must stay close, within 4 ms of each other according to the [design guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html), so stretching a cluster over two distant data centers is not a disaster recovery plan. The plan is a second Manager, or cluster, at the other location, with replicated or restored data. An administrator triggers the [switchover](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/ha-scaling/ios-xe-17/high-availability-book-xe/m-disaster-recovery.html), and replication runs every 15 minutes by default.

> **Exam trap.** "Three Managers in one cluster" does not answer "must survive the loss of a data center". A standby at another site does.

**Affinity.** With more than two Controllers, a WAN Edge still connects to only two by default. Controller groups decide which: put the Controllers of each location in one group, and give each router a preferred group in **two different locations**. If both connections end in the same data center, its loss forces every router to reconnect at once. Keep enough spare capacity in each group for that event.

**Scale** depends on the number of routers and TLOCs, because each TLOC carries its own control connections. Validate the numbers with Cisco's [recommended computing resources](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/release/notes/compatibility-and-server-recommendations/server-requirements.html) for your release rather than from memory. One figure helps to frame a design: a Validator supports 4,000 DTLS sessions, and routers use it at boot or when they reconnect, so size it for a mass restart.

<!-- section: overlay-topology | objectives: 3.5.1 -->
## Overlay topology: full mesh is a default, not a decision

Without policy, every router builds a tunnel to every remote TLOC, across colors as well. With 500 sites of one router and two TLOCs, each router faces 499 × 2 remote TLOCs from two local ones, close to 2,000 tunnels if all colors reach each other. The smallest branch router sets the limit.

| Topology | Meets | Costs and failure modes |
|---|---|---|
| Full mesh | Any-to-any with lowest delay | Tunnels grow with the network; BFD traffic on small links |
| Hub-and-spoke | Few tunnels on spokes; central inspection | Hub carries transit traffic and all tunnels; extra delay; hub loss isolates branches |
| Partial mesh | Direct tunnels only where traffic justifies them | Policy to maintain |
| Dynamic on-demand tunnels | Direct path only while used | First packets go through the hub; a hub path must exist |
| Regions (Multi-Region Fabric) | Global scale, a different core transport | Border routers per region; inter-region traffic crosses three tunnels |

Tools, from the simplest to the most flexible:

- **`restrict` on a color** limits its tunnels to the same color. Use it when MPLS cannot reach the Internet anyway: tunnels that cannot come up only waste resources.
- **Tunnel groups** do the same with a number, across colors.
- **Centralized control policy** on the Controllers filters TLOCs and routes, or changes the next hop, and creates hub-and-spoke or regional topologies without touching branches.

A subtle failure mode: in a hub-and-spoke built by filtering TLOCs only, branches still receive each other's prefixes with unreachable TLOCs and spoke-to-spoke traffic is dropped. The hub must advertise a summary or default route, or the policy must rewrite the next hop to the hub.

**Horizontal scaling at hubs.** When one hub pair reaches its limit, add pairs and divide the branches between them, instead of buying a larger router. Each branch then builds tunnels to its own pairs only.

<!-- section: transport-side | objectives: 3.5.1 -->
## Transport side and site redundancy

A site is described by its number of routers and of transports. One router with two transports survives a circuit. Two routers survive a device, but only if **each** can use **both** transports.

Three ways to give two routers both transports:

1. each router has its own link to each provider: simplest, but four circuits or four provider ports;
2. a switch in front shares each circuit: cheap, but the switch becomes a shared element;
3. **TLOC extension**: each router owns one circuit and extends it to its neighbor over a direct link. Two circuits are enough, and no switch is needed.

TLOC extension has its own rules: the extended subnet must be routable in the MPLS network, or behind NAT on the Internet side, and a cellular interface cannot be extended (an Ethernet interface connected to an external modem can).

**Active/active or not.** By default all tunnels to a destination are used equally. TLOC *preference* makes one path primary (highest wins); *weight* shares traffic in proportion. A cellular link can be a **last-resort circuit**, which comes up only when the others are down: low cost, slower failover.

**NAT.** Symmetric NAT at both ends prevents direct tunnels. Give data centers and hubs one-to-one NAT or public addresses, so every branch can reach them.

**Data center.** Place the WAN Edge routers beside the existing path, not in line: they join the provider router and the firewall on the transport side and the core on the service side. During migration the data center is the transit between converted and unconverted sites, so migrate it first and size it for that traffic.

<!-- section: lan-side | objectives: 3.5.1 -->
## LAN side: Layer 2 or Layer 3 hand-off

| | Layer 2 with VRRP | Layer 3 with OSPF, BGP or EIGRP |
|---|---|---|
| Fits | Small branch, routers are the gateway | Branch with a distribution switch, campus, data center |
| Use of two routers | One active per VLAN | Both can be active |
| Main risk | VRRP stays active on a router that lost its WAN | Routing loops and unwanted transit |

- With VRRP, **track the WAN**, through OMP or through a list of overlay prefixes. A prefix list reacts faster, because it doesn't wait for the OMP hold timer. Track on the primary router only; otherwise a common failure can make both step down.
- With Layer 3, redistribution in both directions at two routers invites loops. The platform marks overlay routes (OSPF down bit, EIGRP and BGP equivalents), but a second routing domain on the LAN may lose the marking, so filter at the edges. A marked OSPF route gets distance 252, behind OMP (251); without the mark, it keeps 110 and wins.
- Keep traffic **symmetric** when a stateful firewall or application recognition runs on the routers: prefer the same router on the LAN side (VRRP priority, routing cost) and on the WAN side (TLOC or OMP route preference).

<!-- section: security-design | objectives: 3.5.1 -->
## Security design

- **Segmentation**: one service VPN per trust level, end to end. Traffic between VPNs crosses a firewall at a chosen place. Different VPNs can have different topologies: guests to the Internet only, payments hub-and-spoke, voice full mesh.
- **Internet access**: backhaul to the data center (central control, extra delay and load), direct access with on-box security (needs a router with enough resources), or direct access through a cloud security service (consistent policy, recurring cost).
- **Service insertion**: control policy steers chosen traffic through a firewall at a hub without changing branches.
- A firewall in front of a WAN Edge sees encrypted packets only. It can filter addresses and ports, not inspect applications.

<!-- section: qos-multicast | objectives: 3.5.1 -->
## QoS and multicast over the fabric

**QoS.** The provider reads only the outer header, so the DSCP written there must match its classes: five internal classes on a four-class MPLS service need a rewrite rule. Shape to the contracted rate, not to the interface speed, or the provider drops at random. A hub with 1 Gbit/s overruns a 20 Mbit/s branch, so use **per-tunnel QoS**: branches announce their downstream rate and the hub shapes to each. It acts from hub to spoke only.

Because packets are queued after encryption, low-priority packets arrive late and can fall outside the anti-replay window. The symptom is loss in low-priority classes without congestion drops; IOS XE routers reduce it by creating a separate sequence number space for each class. The design still chooses the window size, and a similar number of classes at both ends.

**Application-aware routing** moves an application when loss, delay or jitter exceeds its class limits. It chooses between existing paths; it cannot repair a site with one bad link. [Forward error correction](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/config_and_monitor_fec.html) can: a parity packet rebuilds one lost packet in each group of four, which suits isolated losses. Packet duplication sends copies through another tunnel, so it needs a second path. Both cost bandwidth.

**Multicast.** Sources and receivers use PIM sparse mode or SSM and IGMP on the service side; OMP carries the group information between sites, so the provider needs no multicast. A branch does not copy a stream to 200 sites itself: it sends one copy to a **replicator**, a WAN Edge at a site with high bandwidth, usually the data center. No replicator, no overlay multicast. [Bidirectional PIM and IPv6 multicast](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/multicast-overlay/multicast-overlay-routing-for-sd-wan.html) are not supported over the fabric, so an application that depends on them needs another solution. The RP can be a WAN Edge router or another Layer 3 device of the site. Hub-and-spoke multicast needs a topology made by centralized control policy, with the replicator at the hub, and no on-demand tunnels between spokes.

<!-- section: worked-example | objectives: 3.5.1 -->
## Worked example: a national logistics company

**Requirements.** 900 depots with small routers, MPLS and broadband at each; two data centers; voice between depots of the same region; everything else to the data centers. The WAN must keep working if one data center is lost, control plane included. No rule against external hosting. The live video channel can be sent from either data center.

| Decision | Choice | Why the alternatives fail |
|---|---|---|
| Control components | Hosted by Cisco, Controllers in two regions, affinity to both | A 3-node Manager cluster on premises in one data center fails on its loss |
| Topology | Regional mesh by control policy, hub-and-spoke to both data centers | A full mesh needs thousands of tunnels on small routers; pure hub-and-spoke detours regional voice |
| Colors | `restrict` on MPLS | Cross-color tunnels double the count without adding a path |
| Head ends | Several pairs per data center, depots divided between them | One large pair is a scale limit and a wide failure domain |
| MPLS control path | Through the data centers towards the Internet | No control on MPLS leaves depots without control when broadband fails |
| Multicast | Replicators in both data centers | A single replicator site stops the channel when it is lost |

**Accepted cost.** Region numbers must be the leading digits of the site IDs before the first depot, because policies select sites by lists and ranges, without wildcards, and moving a depot to another region becomes a policy change.

<!-- section: key-points -->
## Key points

- Validators: several behind one name. Controllers: active/active in two locations. Manager: a cluster for scale, a standby elsewhere for disaster recovery.
- Use affinity so each router holds control connections in two locations.
- Full mesh is the default; reduce it with `restrict`, tunnel groups or control policy before the smallest router reaches its limit.
- Two routers need access to both transports: TLOC extension does it with two circuits.
- VRRP must follow the state of the WAN; keep flows symmetric for stateful functions.
- Per-tunnel QoS protects slow branches; rewrite DSCP to the provider's classes.
- Overlay multicast needs a replicator and no provider support.
