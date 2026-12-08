Cisco Catalyst SD-WAN builds a secure overlay across any mix of WAN transports (MPLS, broadband internet, LTE) and manages it centrally. Its components are split into orchestration, management, control and data planes, each with its own element. ENCOR objective 1.2 asks you to **explain** these planes (which component does what, which protocol runs between them, what identifies a site, a transport and a segment) and the benefits and limitations of the solution. Old names (vManage, vSmart, vBond) still fill older material: the exam uses SD-WAN Manager, SD-WAN Controller and SD-WAN Validator.

<!-- section: planes-components | objectives: 1.2.1 -->
## Four planes, four components

| Plane | Component (former name) | Role |
| --- | --- | --- |
| Orchestration | SD-WAN Validator (vBond) | First point of contact: authenticates WAN Edge routers and control components, tells them where the Manager and Controllers are, and acts as a STUN server so that devices behind NAT learn their translated address and port |
| Management | SD-WAN Manager (vManage) | Centralized GUI and network management system: Day 0, Day 1 and Day 2 configuration, monitoring and troubleshooting; pushes configuration to the routers |
| Control | SD-WAN Controller (vSmart) | Centralized control plane: runs the Overlay Management Protocol (OMP) with every WAN Edge router, acts like a route reflector for routes, TLOCs, policies and encryption keys |
| Data | WAN Edge router | Hardware or virtual router at a site or in the cloud: forwards traffic, encrypts it in IPsec tunnels to other WAN Edges, runs QoS, security and routing protocols (OSPF, BGP, EIGRP) toward the site |

The Manager, Controller and Validator are software components and together are called the control components. They can be hosted by Cisco in the cloud (Cisco's recommended mode) or deployed on premises.

Redundancy of each component:

| Component | How it is made redundant |
| --- | --- |
| Validator | Several Validators behind one DNS name; no connections or state between Validators |
| Controller | Several Controllers working active/active; by default each WAN Edge connects to two Controllers over each transport; Controllers keep a full mesh of OMP sessions to stay synchronized |
| Manager | Clusters (3 or 6 nodes) for scale, all members active, members at the same site (4 ms or less between them); a backup Manager or cluster in standby for redundancy |

> **Exam trap.** The Validator does not distribute routes, and the Controller does not onboard devices. "Which component first authenticates a new router and gives it the Controller addresses?" is the Validator; "which component reflects OMP routes and keys?" is the Controller.

<!-- section: overlay-identifiers | objectives: 1.2.1 -->
## Site ID, system IP, TLOC, color and VPN

| Term | Meaning |
| --- | --- |
| System IP | Persistent IPv4 address that identifies a device, like a router ID; assigned to the system interface in VPN 0, never advertised; OMP peerings use it |
| Site ID | Number (1 to 4294967295) identifying the site where a prefix comes from; the same on all WAN Edges of one site; by default no IPsec tunnels form between routers that share a site ID |
| Organization name | Case-sensitive name of the overlay, identical on every device; checked against the certificate's OU during authentication |
| TLOC (transport locator) | Attachment point of a WAN Edge to a transport, identified by system IP, color and encapsulation (IPsec or GRE) |
| Color | Static keyword identifying a transport: private colors (`mpls`, `metro-ethernet`, `private1` to `private6`) or public colors (`biz-internet`, `public-internet`, `lte`, `gold`, `red`...); one color only once per router |
| Private / public IP | The interface address before NAT / the post-NAT address that the Validator detects; identical without NAT |

Segmentation uses **VPNs**, the SD-WAN equivalent of VRFs: each has its own forwarding table, and a label after the ESP header tells the remote router which VPN a packet belongs to.

| VPN | Purpose |
| --- | --- |
| VPN 0 | Transport VPN: WAN interfaces; control connections start here; needs a route to the transports |
| VPN 512 | Management VPN: out-of-band management, ignored by OMP |
| Service VPNs (1–511 recommended) | Site-side user traffic; OSPF, BGP, VRRP, QoS on the LAN side |

On IOS XE SD-WAN routers the configuration uses VRF terms: VPN 0 is the global table, VPN 512 is `Mgmt-intf`, and service VRFs are numbers only.

When two devices connect, both private colors make each side use the other's private IP; if either side uses a public color, they use public IPs.

<!-- section: control-plane | objectives: 1.2.1 -->
## Control plane: onboarding, control connections and OMP

Onboarding a new WAN Edge router:

1. The router gets a minimal bootstrap (transport IP address and gateway, Validator address or name, organization name, system IP, site ID) by manual configuration or through Plug and Play (PnP) for IOS XE routers, and reaches the Validator over each transport.
2. It authenticates to the Validator over DTLS; the Validator returns the addresses of the Manager and Controllers and informs them of the new router.
3. The router builds DTLS or TLS connections to the Manager and Controllers and tears down the Validator connection.
4. The Manager pushes the configuration (over NETCONF), and the router establishes an OMP session with each Controller.
5. The router learns routes, TLOCs, keys and policies over OMP and brings up IPsec tunnels with BFD to the other WAN Edges.

Authentication uses certificates and **authorized lists**: the Manager distributes a list of control components and a list of WAN Edge serial numbers. Each router is set to **valid** (fully operational), **invalid** (no control connections) or **staging** (control connections form, but OMP sends no routes, policies or TLOCs, so no traffic is forwarded).

Control connections:

| From | To | Transport |
| --- | --- | --- |
| WAN Edge | Validator | DTLS, temporary, one per transport |
| WAN Edge | Manager | DTLS by default (TLS configurable), permanent, over one transport only |
| WAN Edge | Controllers | DTLS by default (TLS configurable), permanent, two Controllers over each transport by default (`max-control-connections` 2 per TLOC, `max-omp-sessions` 2) |
| Manager and Controllers | Validator | DTLS, permanent, one per core |

Connections to the Validator are always DTLS. DTLS uses UDP with base source port 12346; WAN Edges hop through 12366, 12386, 12406 and 12426 if a connection attempt fails.

**OMP** runs over these connections, peering by system IP, with only one OMP session per Controller even over several transports. It carries three route types:

| OMP route type | Content |
| --- | --- |
| OMP routes (vRoutes) | Service-side prefixes redistributed into OMP, with the TLOC as next hop, site ID, preference, origin and VPN |
| TLOC routes | Each TLOC with its private and public addresses, color, preference, weight and encryption key information |
| Service routes | Services such as firewalls or IPS at a site, for service insertion |

Connected, static and OSPF intra-area and inter-area routes are redistributed into OMP by default; others (OSPF external, BGP) must be configured. OMP routes have an administrative distance of 251 on IOS XE SD-WAN routers, so local site routes win. If all Controllers are lost, routers keep forwarding with the last known information for the OMP graceful restart timer: 43200 seconds (12 hours) by default.

> **Exam trap.** OMP routes are advertised to the Controller, not directly between WAN Edges. A WAN Edge installs an OMP route in its forwarding table only if the TLOC it points to is active.

<!-- section: data-plane | objectives: 1.2.1 -->
## Data plane: IPsec tunnels, BFD and application-aware routing

WAN Edges build **IPsec** tunnels to the TLOCs they learn, over every transport. By default they try every remote TLOC, even of other colors; the `restrict` keyword on a color limits tunnels to TLOCs of the same color (typical for MPLS). Policies or tunnel groups build hub-and-spoke or partial mesh topologies when full mesh would exceed tunnel capacity.

There is **no IKE**: each router generates one AES-256 key per TLOC and sends it to the Controllers over the already encrypted control connections, and the Controllers distribute it. Each router generates a new key periodically: by default a key is valid for 86400 seconds (24 hours), the rekey timer. If OMP graceful restart is enabled, Cisco requires the rekey timer to be at least twice the graceful restart timer, so that keys stay valid while the Controllers are unreachable. IPsec tunnels use AES-256-GCM by default, which provides both encryption and authentication, in a modified ESP. The receiver keeps an anti-replay sliding window of 512 packets by default (64 to 4096, a power of 2); because QoS reorders packets, a router with QoS may need a larger window.

**BFD** runs automatically in every tunnel and cannot be disabled: hello every 1 second by default, tunnel declared down after 7 missed hellos on hardware routers (default multiplier 7; 20 on cloud software routers). BFD also measures loss, latency and jitter for **application-aware routing**: at each poll interval (10 minutes by default) the router computes the averages over the last 6 poll intervals (multiplier 6, so one hour of data) and compares them with the SLA class of each application's policy; a path that misses the SLA loses the application to a path that meets it. Lowering the multiplier makes the decision react faster.

Verification commands on an IOS XE SD-WAN router (privileged EXEC):

```text
Edge1# show sdwan control connections
Edge1# show sdwan omp peers
Edge1# show sdwan omp routes
Edge1# show sdwan omp tlocs
Edge1# show sdwan bfd sessions
```

<!-- section: benefits-limitations | objectives: 1.2.2 -->
## Benefits and limitations

| Benefit | What provides it |
| --- | --- |
| Centralized management and policy, fewer changes per site | SD-WAN Manager templates and centralized policies pushed to Controllers and routers |
| Transport independence, active/active use of cheap broadband with MPLS | TLOCs, colors and IPsec tunnels over any transport |
| Better application experience | Application-aware routing on BFD measurements, QoS, FEC and packet duplication, TCP optimization |
| Segmentation end to end | Service VPNs with VPN labels in the data plane |
| Zero-trust device identity and IKE-less scale | Certificates and authorized lists; keys distributed by OMP instead of n² IKE exchanges |
| Secure direct internet access and cloud | DIA with embedded IOS XE security features or Cisco Umbrella SIG tunnels; Cloud onRamp for SaaS and Multicloud |
| Zero-touch provisioning | PnP: the router finds its Validator, then the rest, and downloads its configuration |

Limitations and design constraints that questions use:

| Limitation | Consequence |
| --- | --- |
| Dependence on control components | Without Controllers, routers forward on stale information only until OMP graceful restart expires (12 hours by default); cloud-hosted control needs internet reachability from each site |
| Tunnel scale | Default full mesh to every TLOC; small branch routers need hub-and-spoke or tunnel restrictions |
| NAT | Two sites both behind symmetric NAT have trouble forming a direct tunnel; Cisco recommends one-to-one (full-cone) NAT at hubs. GRE TLOCs behind NAT support one-to-one NAT only |
| Convergence of SLA decisions | Default application-aware routing reacts in minutes, not seconds; BFD detects a dead tunnel in about 7 seconds |
| Manager clustering | Members must be at one site (4 ms or less); geographic redundancy needs a standby cluster |
| Platform differences | vEdge routers are end of life; features differ between platforms and releases, to be checked in Cisco Feature Navigator |

> **Exam tip.** For a "benefit" question, pick the option tied to a component or mechanism (OMP-distributed keys, application-aware routing, centralized policy). For a "limitation" question, look for the dependency on the control components or the cost of full mesh, not a claim that SD-WAN "requires MPLS".

<!-- section: key-points -->
## Key points

- Validator = orchestration (authentication, discovery, NAT traversal); Manager = management (GUI, configuration over NETCONF); Controller = control (OMP route reflector); WAN Edge = data plane.
- TLOC = system IP + color + encapsulation. Private colors use private IPs between them; any public color means public IPs.
- VPN 0 transport, VPN 512 management, service VPNs for users.
- DTLS by default (TLS optional), always DTLS to the Validator; base port 12346.
- OMP route types: OMP (vRoutes), TLOC, service. IOS XE AD 251. Graceful restart 12 hours.
- IPsec without IKE: keys via OMP, AES-256-GCM, rekey timer 86400 s (24 hours) by default, at least twice the graceful restart timer; anti-replay window 512 packets.
- BFD always on: 1 s hello, multiplier 7 on hardware routers (20 on cloud software routers); feeds application-aware routing (10-minute poll interval, multiplier 6 by default).
- Verify with `show sdwan control connections`, `show sdwan omp peers`, `show sdwan bfd sessions`.
