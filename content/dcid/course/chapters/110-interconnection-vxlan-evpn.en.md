Joining two data centers is easy; keeping the failure of one out of the other is the design. This chapter compares the ways to interconnect sites when VXLAN EVPN is used in the fabrics or between them: one stretched fabric, separate fabrics with another technology in the middle, VXLAN EVPN Multi-Site with border gateways, and Layer 3 only. It then sizes the border gateways and the inter-site network. Chapter 16 covers the gateway of the moved servers, and chapter 112 covers what the business gets from two sites.

<!-- section: requirements | objectives: 1.6.1 -->
## What must cross, and what must not

| Question | Direction |
| --- | --- |
| Must the same subnet exist in both sites (cluster, moves that keep the address)? | If not, don't extend Layer 2: routing is enough |
| How many VLANs and VRFs? | A few VLANs and a few VRFs, not "all of them by default" |
| Must a loop, a broadcast storm or a control-plane error stay in its site? | A boundary that filters and hides: border gateways, or a separate handoff |
| What does the provider sell: fiber, routed IP, Layer 2 service? With multicast? Which MTU? | Removes options at once |
| Are both sites VXLAN EVPN, or is one still made of VLANs? | Decides the type of border gateway |
| Must traffic between the sites be encrypted? | Decides platform and options |

> **Exam trap.** "The application needs both sites" isn't a reason to extend Layer 2. Extend a VLAN only for a stated need: a cluster that requires one subnet, or a live move that keeps the address.

<!-- section: options | objectives: 1.6.1 -->
## The options compared

| | One stretched fabric (Multi-Pod) | Separate fabrics, other technology between them | **VXLAN EVPN Multi-Site** | Layer 3 only (VRF lite) |
| --- | --- | --- | --- | --- |
| Overlay | One, from leaf to leaf across the sites | One per site; VLAN or VRF handoff at the border | One per site, joined at the border gateways | One per site, routed handoff per VRF |
| Extends | Layer 2 and Layer 3 | Depends: VPLS or OTV extend Layer 2 only, MPLS L3VPN Layer 3 only | Layer 2 and Layer 3, chosen per VNI and VRF | Layer 3 only |
| Failure domain | **One** | One per site | One per site | One per site |
| A leaf knows | All the VTEPs of all the sites | Its own site | Its own site and the border gateways | Its own site |
| Cost | The least equipment | Extra devices and a second technology; one VLAN per extended segment at the handoff | Two or more border gateways per site | One subinterface and one session per VRF and link |
| Fits | Buildings close together, one team, modest scale | A provider or another team owns the middle, clear demarcation | Several sites, independent failures, growth | No subnet in common |

**The stretched fabric** needs nothing new. That is also its weakness: no device between the buildings can filter flooding or reduce what a leaf must know. Cisco's design guide recommends moving a very large fabric, with hundreds of VTEPs in each location, to Multi-Site.

**The separate handoff** is what RFC 9014 calls a *decoupled* interconnection: gateway and WAN edge are two systems with VLANs between them. Its strong point is demarcation: each provider keeps its own technology, QoS and security rules. Its weak point is a handoff configured segment by segment.

**Two overlays joined without border gateways** aren't a Multi-Site design. The NX-OS guide warns that such a connection bypasses traffic enforcement and failure containment.

<!-- section: multisite | objectives: 1.6.1 -->
## What a border gateway changes

A border gateway (BGW) ends the VXLAN tunnel of its site and starts another toward the remote site. A packet between two sites therefore crosses three tunnels: leaf to border gateway, border gateway to border gateway, border gateway to leaf. The routers between the sites read only the outer IP address. Four consequences matter in a design.

- **It hides the inside.** In a stretched fabric of two sites with 60 leaves each, a leaf can have 119 VTEP peers. With Multi-Site, it has the 59 others of its site and the border gateways.
- **It separates the flood domains.** Broadcast, unknown unicast and multicast (BUM) traffic is replicated again at the border, and can be limited there by type before it leaves the site. The source site still suffers.
- **It extends only what you choose.** A VNI that isn't configured on the border gateways stays local. Plan the VNIs for all sites together: Cisco's design paper asks for a consistent assignment.
- **It keeps the inside free.** One site can use multicast for BUM and the other ingress replication. Between the sites, the border gateways use external BGP.

<!-- section: border-gateways | objectives: 1.6.1 -->
## Choosing the border gateways

| | Anycast border gateways | vPC border gateways |
| --- | --- | --- |
| Number per site | Several, all active behind one virtual address | One pair only |
| Growth | Add a node: bandwidth rises and each loss costs less | None in the pair |
| Local attachment | Layer 3 services only; a service that needs a VLAN goes on the leaves of the site | Layer 2 hosts, service devices, orphan ports and Layer 3 |
| Fits | **VXLAN EVPN fabrics**: Cisco's recommended choice | A site made of **VLANs**, a migration, or a small site where the pair also connects hosts |

Choose one type per site. A site accepts a single vPC pair, and the NX-OS 10.6(x) guide excludes a mix of both types in its limits for tenant routed multicast. The number of anycast border gateways has a documented limit that depends on the release: check it, and don't design at the limit.

**Where to place them.**

| Place | For | Against |
| --- | --- | --- |
| Dedicated leaves | Role, upgrades and failures are separate | Two more switches per site |
| Border leaf and border gateway together | Same boxes serve the WAN and the other site | The interfaces for VRF lite can't be the inter-site ones; the two roles share a failure |
| Spine | No extra switch | More complex control plane; Cisco strongly discourages it for vPC border gateways |

**What happens in a failure?** Anycast border gateways track both sides:

| Failure on one border gateway | Reaction | Result |
| --- | --- | --- |
| All links to the fabric down | It stops advertising the shared address and withdraws its routes | The remote site uses the other gateways |
| All inter-site links down | It stops advertising the shared address inside, and works as an ordinary VTEP | Local leaves use the other gateways |
| The whole device fails | Routing removes it | The capacity of the others must be enough |

A **vPC pair** differs on the first line: the gateway without links to the fabric keeps its shared addresses, and half of the traffic from the other sites crosses the peer link. Size the peer link for it.

**Size for the loss of one device.** Two gateways per site, each with two 100 Gbps inter-site links:

```text
normal                     : 2 x 2 x 100 = 400 Gbps
one gateway lost           : 1 x 2 x 100 = 200 Gbps
one gateway and one link   : 1 x 1 x 100 = 100 Gbps
```

A requirement of 250 Gbps "after the loss of one border gateway" needs a third gateway (2 × 200 = 400 Gbps left) or faster links.

<!-- section: inter-site-network | objectives: 1.6.1 -->
## The network between the sites

Multi-Site asks little of it: IP reachability between the border gateways, and a **larger MTU**.

- **MTU.** VXLAN adds 50 bytes, or 54 with an inner VLAN tag. For servers that send 9,000-byte packets, the path must carry at least 9,054. The border gateways don't fragment, and RFC 7348 forbids fragmentation by VTEPs, so an ordinary 1,500-byte service fails even for ordinary servers.
- **BUM traffic.** With **ingress replication**, the border gateway sends copies in unicast. No multicast is needed from the provider, and the copies grow with the number of remote sites. Recent NX-OS releases also allow multicast between the sites. It saves copies, but every router on the way must support it.
- **Paths.** Use two separate circuits that don't share a duct. The remote border gateways must be reachable **only** through the inter-site links: if the fabric offers a second way, traffic can bypass the control.
- **Overlay sessions.** Every border gateway peers with every remote one. With many sites, route servers replace this full mesh of eBGP sessions.
- **Distance.** VXLAN has no distance limit that you should quote. The applications have: storage replication and clusters fix the latency (chapter 112).

**Encryption.** Two options meet "encrypt between the sites":

| | MACsec on each link | CloudSec between border gateways |
| --- | --- | --- |
| Protects | One link: both of its ends must support it | The path from border gateway to border gateway, across a routed network |
| Fits | Dark fiber between your own devices | A provider that sells routed IP |
| Limits | Every link and every hop | Certain Nexus platforms; no multicast between the sites; no tenant routed multicast |

If a remote gateway doesn't support CloudSec, its traffic isn't encrypted, unless the policy drops it. "Must be encrypted" therefore means the strict policy, after the migration.

<!-- section: mixed-sites | objectives: 1.6.1 -->
## Sites that aren't all alike

**An older site with VLANs.** A pair of vPC border gateways connects its aggregation layer to the VXLAN sites, extends the chosen VLANs and VRFs, and stays in place when the site is rebuilt. It replaces both OTV or VPLS for Layer 2 and a second technology for Layer 3. Cisco's papers on Multi-Site and on vPC border gateways exclude HSRP and an anycast gateway together in a subnet: move the gateway of each subnet in one step. The NX-OS 10.6(x) guide does describe [their coexistence](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-default-gateway-coexistence-of-hsrp-and-vxlan-evpn.html), but for a migration, on border nodes, without a word on border gateways.

**Cisco ACI.** ACI sites are joined by ACI Multi-Site, with its own orchestration. An ACI fabric and an NX-OS fabric can also be joined by ACI border gateways, on dedicated leaves, from ACI 6.1(1). This is later than the exam topics: know that it exists.

**Firewalls between the sites.** An extended subnet with a firewall in each site creates asymmetric paths. Decide the firewall model first (chapter 18).

<!-- section: worked-example | objectives: 1.6.1 -->
## Worked example: three sites

1. Sites A and B are VXLAN EVPN fabrics, 30 km apart. Site C is an older network of VLANs with vPC, to be rebuilt within 18 months. Only two new switches fit in its racks.
2. 20 of the 300 VLANs must exist in the three sites. Three VRFs must stay separate everywhere.
3. A broadcast storm in one site must be limited before it reaches the others.
4. The provider sells a routed IP service, unicast only, MTU 9,216. Servers use an MTU of 9,000.
5. At least 150 Gbps between A and B after the loss of any one border device.
6. One technology for Layer 2 and Layer 3 between the sites.

| Option | Verdict |
| --- | --- |
| Stretch the fabric of A to B and C | Fails 3: no filter between the sites. Site C has no VTEPs |
| VPLS for the VLANs, L3VPN for the VRFs | Fails 6: two technologies |
| VRF lite between borders | Fails 2: no VLAN is extended |
| Multi-Site, anycast border gateways everywhere | Fails 1: they accept no Layer 2 attachment, so C would also need leaf switches |
| Multi-Site with multicast between the sites | Fails 4: unicast only |
| **Multi-Site: anycast border gateways in A and B, a vPC pair in C, ingress replication** | Meets all |

**Check.** MTU: 9,000 + 54 = 9,054, below 9,216. Bandwidth: two gateways in A and in B with two 100 Gbps links each; 200 Gbps remain after the loss of one. Only the 20 VLANs and three VRFs are configured on the border gateways, with limits on BUM traffic.

**Accepted cost.** Six border gateways, a common VNI plan, and a gateway change for the servers of site C. When C is rebuilt, its new leaves join behind the same vPC pair.

<!-- section: key-points -->
## Key points

- One stretched fabric is one failure domain. Multi-Site gives one per site and extends chosen VNIs and VRFs.
- VPLS and OTV extend Layer 2 only, VRF lite and L3VPN Layer 3 only; Multi-Site does both.
- Border gateways hide the VTEPs of a site and limit BUM traffic. Joining overlays without them loses containment.
- Anycast border gateways for VXLAN fabrics; one vPC pair for VLAN sites, migrations and Layer 2 attachment. One type per site.
- The inter-site network needs IP reachability and at least 50 to 54 more bytes of MTU, not multicast.
- Size the links for the loss of one border gateway.

Sources: [VXLAN EVPN Multi-Site design](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html), [vPC border gateways](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/whitepaper-c11-742114.html), NX-OS 10.6(x) [Multi-Site](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_multisite_93x.html) and [CloudSec](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-configuring-cloudsec.html), [VXLAN EVPN design guide](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-bgp-evpn-design-and-implementation-guide.html), [Nexus One](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-nexus-one-fabric-architecture-white-paper.html), [RFC 7348](https://www.rfc-editor.org/rfc/rfc7348), [RFC 9014](https://www.rfc-editor.org/rfc/rfc9014).
