Cisco SD-Access is a campus fabric: a simple routed network underneath, virtual networks on top, and one controller that builds and operates both. This chapter describes the architecture the way a designer needs it: what each plane does, what each component costs, what still works when it fails, and when a fabric is the right answer at all. Chapter 27 then sizes and connects a fabric.

<!-- section: fabric-planes | objectives: 2.4.1 -->
## Four planes and what each one solves

| Plane | Technology | Problem it solves | If it is lost |
| --- | --- | --- | --- |
| Management | Cisco Catalyst Center | Hundreds of switches configured by hand, with drift | Wired and wireless traffic **keeps flowing**; no provisioning, no policy change, no assurance |
| Control | LISP | Finding an endpoint that can be behind any switch | New lookups fail; destinations already in the map cache still work |
| Data | VXLAN | Carrying Layer 2 and Layer 3 segments over a routed network | Not a separate device: it follows the underlay |
| Policy | Cisco TrustSec, with Cisco ISE | Rules tied to IP addresses and VLANs | New endpoints cannot authenticate if all ISE policy nodes are down (plan a critical VLAN) |

The key idea of LISP is to separate **identity** from **location**. An endpoint identifier (EID: MAC, IPv4 or IPv6 address) is mapped to a routing locator (RLOC: the Loopback 0 address of the fabric node in front of it). When the endpoint moves, only the mapping changes; its address, gateway and policy stay the same.

VXLAN keeps the original Ethernet frame and adds two fields that matter for design: the VNI, which identifies the virtual network, and the 16-bit security group tag (SGT). Both cross the fabric with every packet.

> **Exam trap.** Catalyst Center is in neither the data path nor the control path. A stem that says "users lost connectivity because Catalyst Center was down" describes a wrong diagnosis. A three-node cluster protects **operations**, not forwarding; it survives the loss of one node.

<!-- section: underlay | objectives: 2.4.1 -->
## Underlay: the part that must be boring

The underlay is a **Layer 3 routed access** network. It carries only infrastructure addresses: user subnets exist only in the overlay.

| Requirement | Design rule | Failure if ignored |
| --- | --- | --- |
| Fast, loop-free convergence | Point-to-point routed links, an IGP with ECMP and BFD; no spanning tree or EtherChannel needed between fabric nodes | Slow failover |
| Tunnels between all nodes | Loopback 0 with a /32 mask on each fabric node, reachable through a **/32 route**, never through the default route | Overlay forwarding fails although the loopbacks answer a ping |
| VXLAN overhead of 50 bytes, with the DF bit set | MTU 9100 recommended on the whole path, 1550 at the very least | Small packets pass, large packets are dropped |
| APs that join the WLC | A specific route to the WLC (host route or summary) in the global table of each access switch, not the default route | Fabric APs do not join |
| IPv6 users | The underlay stays IPv4; the overlay can be IPv4 only or dual stack | An IPv6-only underlay is not an option |

Two ways to build it:

| | LAN Automation (Catalyst Center) | Manual underlay |
| --- | --- | --- |
| Routing protocol | IS-IS | IS-IS, OSPF or EIGRP |
| Best for | New sites with many switches: zero-touch discovery, IP addressing, MTU 9100, optional underlay multicast | An existing routed campus, or a standard that imposes another IGP |
| Cost | You accept Cisco's template | You own MTU, loopbacks, BFD and multicast on every link |

A subtle consequence: summarizing the loopbacks **inside** a fabric site breaks the /32 rule. Summarize the infrastructure range only toward the rest of the network.

<!-- section: overlay-control-plane | objectives: 2.4.1 -->
## Overlay and control plane

An overlay is a **virtual network (VN)**: a VRF on every fabric node that hosts it. A Layer 2 VNI corresponds to a VLAN, a Layer 3 VNI to a VRF.

Every edge node presents the same gateway (IP and MAC address) for a subnet: the **anycast gateway**. The gateway is always one hop away, a subnet can span all wiring closets without spanning tree, and an endpoint keeps its address when it moves. Broadcast is not flooded by default, so subnets can be larger than in a traditional campus and DHCP scopes fewer.

What happens when A talks to B, on another switch:

1. A's edge node has registered A with the control plane nodes; B's edge node has done the same for B.
2. A's edge node asks where B is, receives B's RLOC and caches it.
3. It encapsulates the frame in VXLAN with the VNI and A's SGT, and sends it to that RLOC.
4. If no mapping exists, the traffic goes to the default border node.

Two control plane designs exist, and a site and its SD-Access transit must use the same one:

| | LISP Pub/Sub | LISP/BGP |
| --- | --- | --- |
| Status | **Recommended for new fabrics** | The original design (2017), still found |
| Distribution to border nodes | Control plane nodes publish mappings to subscribers | BGP, with redistribution between LISP and BGP |
| Design gain | Faster convergence, less protocol interaction. **Dynamic default border**: a border that loses its default route stops being an exit, without BGP per VN between the borders. **Backup internet**: a site can use the exit of another site over a Pub/Sub transit | None for a new site, and no automated migration to Pub/Sub yet |

> **Exam trap.** Pub/Sub removes BGP **between fabric nodes**, not from the border handoff: toward external routers, the border still uses BGP. "No BGP anywhere" is not a property of SD-Access.

<!-- section: fabric-roles | objectives: 2.4.1 -->
## Fabric roles

| Role | Function | Design weight |
| --- | --- | --- |
| Edge node | Access switch: registers endpoints, authenticates them, hosts the anycast gateway, encapsulates, enforces group policy | Limits per model for endpoints and VNs |
| Control plane node | LISP map server and map resolver with the host tracking database | Mandatory. Deploy a pair; memory and CPU follow endpoints and roaming |
| Border node | Exit and entry of the fabric: advertises the user subnets outside, extends VNs, maps SGTs | The only way out: deploy a pair |
| Intermediate node | Routes the underlay between the others | Needs IP routing and MTU only: a switch without VXLAN or SGT support can stay in this role |
| Fabric WLC and fabric APs | Wireless joined to the fabric | Latency between AP and WLC (chapter 27) |
| Extended node | Layer 2 switch behind an edge node, for warehouses or outdoor areas | No VXLAN or LISP itself; a policy extended node also tags and enforces SGTs |

Roles are software functions. Small sites combine them; large ones separate them. In a three-tier campus, the usual mapping is core = border (with or without control plane), distribution = intermediate, access = edge.

<!-- section: wireless-architecture | objectives: 2.4.1 -->
## Wireless in the architecture

| | Fabric-enabled wireless | Over the top (OTT) |
| --- | --- | --- |
| Control traffic | CAPWAP from AP to WLC | CAPWAP from AP to WLC |
| Client traffic | **VXLAN from the AP to its edge node**, which encapsulates again from its own Loopback 0 | CAPWAP to the WLC, carried by the fabric as ordinary IP traffic |
| Policy | Same VN and SGT as wired users | Applied at or behind the WLC, separate from the fabric |
| Bandwidth | Distributed: the WLC is not a data bottleneck | All client traffic converges on the WLC |
| Use | Target design | Migration, or APs and WLCs that cannot join the fabric |

In fabric mode, the WLC registers the wireless clients with the control plane nodes. When a client roams to an AP behind another switch, the new AP informs the WLC, the WLC updates the MAC entry, and the control plane node informs both edge nodes. The new edge node then updates the IP entry, and the client keeps its address.

<!-- section: security-architecture | objectives: 2.4.1 -->
## Security: two levels of segmentation

- **Macro-segmentation (VN).** Isolation of the routing tables. Two VNs exchange nothing unless a device outside the fabric, preferably a firewall, or an extranet policy connects them.
- **Micro-segmentation (SGT).** Rules between groups **inside** a VN: a matrix of source group, destination group and contract, enforced where traffic leaves the fabric toward the destination: the packet carries only the source group, and the egress device knows the group of the destination. No address appears in the rule.

Cisco ISE is **optional** for a fabric that uses only VNs. It becomes mandatory with SGTs and group policy. A third-party RADIUS server can authenticate users, but without ISE there is no micro-segmentation.

By default, a pair of groups with no rule is **permitted**. A default-deny policy is closer to zero trust, but it also hits underlay traffic such as routing protocols and BFD unless TrustSec enforcement is disabled on the uplinks: prepare it, and test it on one site.

> **Exam trap.** "Contractors must not reach the finance servers, and both are in the Corporate VN" is solved with SGTs, not with a new VN. "Guests must have no route to anything internal" is solved with a VN, not with an SGT rule.

<!-- section: automation-operations | objectives: 2.4.1 -->
## Automation: what Catalyst Center does and does not do

| Phase | What is automated | What stays yours |
| --- | --- | --- |
| Underlay | Discovery, addressing and routing of new switches with LAN Automation | The two seed devices and their connection to the existing network |
| Fabric | Roles, LISP, VXLAN, VNs, anycast gateways, port assignment | The choice of roles, VNs, address pools |
| Border handoff | Interfaces, VRF-lite and BGP **on the border node** | The **peer** router or firewall: its VRFs, BGP and route leaking |
| Policy | Groups, contracts and matrix, shared with ISE (IPv4 between the two) | The policy itself |
| Operation | Health of devices, clients and fabric; software images; replacement of devices | Reaction to what assurance reports |

Availability options: a single node (small deployments, or when an outage of the management plane is acceptable), a **three-node cluster** (high availability on one site), and disaster recovery (1+1+1 or 3+3+1 nodes) toward a second location when the loss of a whole data center must not stop operations. Clusters of five or seven nodes do not exist. Large companies can connect several Catalyst Center clusters to one ISE deployment to share policy while each region manages its own fabrics. This needs multiple-cluster operation: the first cluster is the **author**, and up to four **readers** receive its groups and contracts. Clusters integrated independently share nothing.

> **Exam trap.** A new VN that works inside the fabric but cannot reach the data center often means that the border was provisioned and the peer was not. The peer is outside the fabric, so its configuration is manual or template-based.

<!-- section: when-to-choose | objectives: 2.4.1 -->
## When SD-Access is the right answer: a worked example

A university has 220 access switches in 14 buildings. Requirements: (1) staff, students, laboratories and building systems isolated from one another end to end; (2) the same rules for wired and wireless users, based on identity; (3) laptops keep their address between buildings; (4) no spanning tree between buildings; (5) a five-person team that cannot configure switches one by one.

| Design | Result |
| --- | --- |
| VLANs stretched across the campus, access lists on the core | Meets 3; fails 1 at scale, 2 and 4 |
| Routed access with VRF-lite | Meets 1 and 4; fails 3 (each switch has its own subnets) and 5 (every VRF on every hop) |
| BGP EVPN VXLAN built by the team | Can meet 1, 3 and 4; the operational load fails 5 unless the team also builds automation and identity integration |
| **SD-Access with Catalyst Center and ISE** | Meets all five |

The price: Catalyst Center, ISE, licenses and switches that support the fabric roles, and a team that must learn to troubleshoot an overlay. For one building with two VLANs and no segmentation requirement, that price buys nothing: routed access or a StackWise Virtual distribution is the better design.

<!-- section: key-points -->
## Key points

- Management: Catalyst Center; control: LISP; data: VXLAN; policy: TrustSec with ISE. Losing Catalyst Center stops changes, not traffic.
- Underlay: IPv4 routed access, /32 loopbacks reached through /32 routes, MTU 9100 (minimum 1550), specific route to the WLC. LAN Automation uses IS-IS; manual underlays can use OSPF or EIGRP.
- Overlay: VN = VRF; anycast gateway on every edge node; no flooding by default.
- LISP Pub/Sub for new fabrics; a border still uses BGP toward external peers.
- Fabric wireless: CAPWAP for control, VXLAN from AP to edge node for data. OTT: everything in CAPWAP to the WLC.
- VN isolates routing; SGT filters inside a VN. ISE is optional without SGTs, mandatory with them.
