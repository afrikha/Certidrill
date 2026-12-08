Cisco SD-Access turns the campus into a fabric: a routed underlay carries VXLAN tunnels between switches, LISP tells each switch where every endpoint is, and group tags carry policy with the traffic. Cisco Catalyst Center automates the whole build and Cisco ISE supplies identity and groups. ENCOR objective 1.3 asks you to **explain** the control and data plane elements (which node does what, which protocol carries what) and how a fabric works with a traditional campus around it: external networks, shared services, Layer 2 handoff and migration.

<!-- section: sda-planes | objectives: 1.3.1 -->
## The planes of SD-Access

| Plane | Technology | Role |
| --- | --- | --- |
| Management | Cisco Catalyst Center | Design, policy, provisioning and assurance; turns intent into device configuration, so engineers do not configure LISP or VXLAN by hand |
| Control | LISP (Locator/ID Separation Protocol) | Maps each endpoint identity (EID: MAC, IPv4 or IPv6 address) to the routing locator (RLOC: Loopback 0 of the fabric node behind which it sits) |
| Data | VXLAN | MAC-in-IP encapsulation over UDP that keeps the original Ethernet frame, so the overlay can bridge (Layer 2) or route (Layer 3) |
| Policy | Cisco TrustSec | Security group tags (SGT), 16-bit values assigned by ISE at authorization, carried in the VXLAN header and enforced by group-based policy |

The fabric VXLAN header carries the virtual network (VNI) and the SGT: SD-Access uses 16 reserved bits of the header (the VXLAN-GPO, also called VXLAN-GBP, format) for the group. A **Layer 2 VNI** maps to a VLAN, a **Layer 3 VNI** to a VRF (the LISP instance ID).

Two levels of segmentation follow:

| Level | Construct | Use |
| --- | --- | --- |
| Macro-segmentation | Virtual network (VN) = VRF | Full isolation of data and control planes; traffic between VNs leaves the fabric through a firewall or another device |
| Micro-segmentation | SGT and group-based policy | Permit or deny between groups inside one VN, independent of IP addresses |

> **Exam trap.** LISP does not carry user traffic and VXLAN does not find endpoints. "Which protocol resolves where an endpoint is?" is LISP (control plane); "which encapsulation carries the frame and the SGT across the underlay?" is VXLAN (data plane).

<!-- section: fabric-roles | objectives: 1.3.1 -->
## Fabric roles

A fabric site has its own control plane node, border node and edge node; for wireless, a fabric-mode WLC is dedicated to the site. A role is software on a Catalyst device, and one device may hold several roles.

| Role | What it does |
| --- | --- |
| Control plane node | LISP map server and map resolver: keeps the host tracking database (HTDB) of EID-to-RLOC mappings, receives registrations and answers lookups. Mandatory; deploy two (active/active); often colocated with the border |
| Edge node | The access switch of the fabric (LISP ingress/egress tunnel router, xTR): detects endpoints and registers them, hosts the **anycast gateway** (same SVI IP and MAC on every edge node), authenticates endpoints (802.1X/MAB, as network access device), places them in a VLAN/VN and SGT, encapsulates and de-encapsulates VXLAN |
| Border node | Gateway between the fabric and everything outside it: advertises the fabric prefixes outside (BGP), extends VNs out with VRF-lite, maps SGTs out of the fabric, encapsulates traffic coming in |
| Intermediate node | Underlay router or switch between fabric roles (for example the distribution layer when the core is border and the access is edge); only routes IP and supports the larger MTU; no VXLAN, LISP or SGT needed |
| Fabric WLC and fabric-mode APs | The WLC keeps wireless control (and updates the control plane node when clients roam); APs encapsulate client traffic in VXLAN to their edge node, so wireless traffic is not tunneled to the WLC |
| Extended node | Layer 2 switch (often industrial) attached to a single edge node by an 802.1Q trunk configured as an EtherChannel of one or more links (Catalyst Center automates the trunk and port channel); the edge node provides VXLAN, routing and policy. Policy extended nodes add inline SGT tagging and SGACL enforcement |
| Fabric in a Box | Border, control plane and edge roles (and optionally an embedded WLC) on one switch, stack or StackWise Virtual pair, for small sites |
| Transit control plane node | With an SD-Access transit between sites: keeps the site aggregate prefixes of every fabric site; dedicated role, not in the data path |

Border node types, by the external networks they connect to:

| Type | Behavior |
| --- | --- |
| External border | Connects to unknown networks (internet, WAN); gateway of last resort for the fabric (LISP proxy tunnel router); its routes are not registered with the control plane node. Cisco's recommended default |
| Internal border | Connects to known networks (data center, shared services); registers those prefixes with the control plane node so edge nodes send traffic straight to it |
| Internal + external | Registers known prefixes and is also the default exit |
| Layer 2 border | Hands off a fabric segment as a VLAN to a traditional network (see below) |

<!-- section: underlay-overlay | objectives: 1.3.1 -->
## Underlay, overlay and how traffic flows

The **underlay** is a Layer 3 routed access network: no spanning tree, no Layer 2 between fabric nodes. Cisco's requirements:

- Point-to-point routed links and an IGP (IS-IS when Catalyst Center LAN Automation builds the underlay; OSPF or EIGRP when it is built manually), with BFD.
- Loopback 0 on each node with a /32 mask: it is the RLOC, and RLOCs must be reached through /32 routes, not a default route.
- MTU: VXLAN adds 50 bytes and sets the DF bit; Cisco recommends 9100 bytes, with at least 1550.

The **overlay** carries endpoints: user subnets exist only there, stretched across all edge nodes thanks to the anycast gateway, so an endpoint keeps its IP address and policy wherever it connects.

How a packet reaches a remote endpoint:

1. When an endpoint connects, its edge node adds it to its local EID table and sends a LISP **map-register** to the control plane nodes, which update the HTDB.
2. When a local host sends traffic to a remote endpoint, the ingress edge node looks up the destination (a pull model, like DNS) and caches the answer; with LISP Pub/Sub, mappings are also pushed to subscribers.
3. The edge node encapsulates the frame in VXLAN with the VN and the source SGT, toward the destination RLOC (another edge node, or a border).
4. The egress node de-encapsulates, enforces group policy and delivers the frame.
5. If the destination cannot be resolved, traffic goes to the default (external) border.

Two LISP control plane architectures exist: the original **LISP/BGP** and **LISP Pub/Sub** (publish/subscribe), which pushes updates to subscribers, needs no BGP redistribution and is recommended for new deployments.

> **Exam trap.** If the control plane nodes fail, endpoints can still reach remote endpoints already in their edge node's map cache, but they cannot reach remote endpoints that are not cached. The control plane node is a mandatory role, which is why Cisco recommends a pair.

<!-- section: external-connectivity | objectives: 1.3.2 -->
## Connecting the fabric to the traditional network

Everything outside the fabric (data center, WAN, internet, the rest of the campus) is reached through border nodes, using a **transit**:

| Transit | How traffic leaves the fabric | Policy |
| --- | --- | --- |
| IP-based transit | Border de-encapsulates to native IP; VRF-lite (one 802.1Q subinterface or SVI per VN) and BGP to the upstream peer; Catalyst Center automates the border side, the peer is configured by the administrator | SGTs are not copied from VXLAN to IP: propagate them with inline tagging or SXP |
| SD-Access transit | VXLAN end to end between fabric sites (SD-Access for Distributed Campus), with transit control plane nodes | VN and SGT carried natively |

**Shared services** (DHCP, DNS, AD, NTP, internet) sit outside the fabric VNs. A **VRF-aware peer** attached to the border leaks routes between the fabric VNs and the shared services; because it fuses the overlay routes with the shared-services routes, it is commonly called a fusion router or fusion device:

| Shared services in | Leaking method on the peer |
| --- | --- |
| Global routing table | Route leaking: prefix lists, route maps referenced by the VRF configuration |
| A dedicated VRF | VRF leaking with BGP route targets |

LISP Extranet is the fabric-native alternative that gives VNs access to shared services without BGP route leaking.

**Carrying SGTs outside the fabric:**

| Method | How |
| --- | --- |
| Inline tagging | The SGT travels in the Cisco metadata (CMD) field of the Ethernet frame (EtherType 0x8909), hop by hop or inside GRE or IPsec; a device that does not understand it drops the frame |
| SXP (SGT Exchange Protocol) | IP-to-SGT bindings sent over TCP to devices that cannot tag inline |

> **Exam tip.** "Endpoints in the fabric must reach a DHCP server in the data center, and every VN needs it" points to the border handoff to a VRF-aware (fusion) peer that leaks the shared-services routes into each VN.

<!-- section: layer2-handoff-migration | objectives: 1.3.2 -->
## Layer 2 handoff, extended nodes, wireless and migration

The **Layer 2 border handoff** connects a fabric segment to a traditional VLAN so that the same IP subnet exists on both sides; the border node translates between the VLAN and the fabric segment. For a routed segment, the anycast gateway SVI moves to the handoff border, which becomes the default gateway of the traditional VLAN: **any SVI with the same IP in the traditional network must be disabled**. Design rules:

- Connect the traditional switches to a **single** border node (dual homing only through link aggregation to a stack or StackWise Virtual pair).
- Dedicate that border node to the handoff: it is exposed to spanning tree problems, loops and broadcast storms of the traditional network. Edge nodes, including Fabric in a Box, are not supported as Layer 2 handoff borders.
- Combined with Layer 2 flooding, it lets broadcast-based OT and building systems migrate gradually.

**Extended nodes** bring Layer 2 switches in noncarpeted areas (warehouses, parking lots, plants) into fabric management and segmentation without making them fabric nodes.

**Wireless** can stay **over the top (OTT)**: the fabric only transports CAPWAP between APs and a traditional WLC, useful during migration, before moving to fabric-enabled wireless. There is no seamless roaming between an OTT SSID and a fabric SSID.

Migration strategies:

| Strategy | How | Trade-off |
| --- | --- | --- |
| Parallel | Build the fabric next to the existing network and move users by re-patching cables | Simplest change control and rollback; needs extra rack space, power and cabling |
| Incremental | Convert existing switches to fabric edge nodes one by one, using the Layer 2 border handoff in the meantime | Reuses capable hardware; fits sites without space or power |
| Hybrid | For example: new core pair as border and control plane nodes, then convert access switches incrementally | Combines both |

> **Exam trap.** A host in a traditional VLAN and a host in the fabric in the **same subnet** need a Layer 2 border handoff. A Layer 3 handoff (IP transit) routes between different subnets and cannot keep them in one broadcast domain.

<!-- section: key-points -->
## Key points

- Management: Catalyst Center; control: LISP; data: VXLAN; policy: TrustSec SGTs from ISE.
- Control plane node = LISP map server/resolver with the HTDB; edge node = xTR with anycast gateway; border node = exit, VRF-lite and BGP out; intermediate node = underlay only.
- External border: gateway of last resort; internal border: registers known prefixes (data center, shared services).
- Underlay: routed access, /32 Loopback 0 RLOCs, MTU 9100 recommended (VXLAN adds 50 bytes).
- VN = VRF (macro), SGT (micro); Layer 2 VNI = VLAN, Layer 3 VNI = VRF.
- IP transit loses SGTs: use inline tagging (CMD) or SXP. SD-Access transit keeps VN and SGT.
- Shared services through a VRF-aware (fusion) peer: route leaking or VRF leaking.
- Layer 2 handoff: same subnet on both sides, dedicated border, disable the old SVI.
- Migration: parallel, incremental, hybrid.
