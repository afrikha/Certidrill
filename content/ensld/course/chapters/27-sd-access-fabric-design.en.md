Chapter 26 described the parts of SD-Access; this chapter assembles them. A fabric design answers seven questions: how many sites, where the control plane runs, how traffic leaves, what joins the sites, how groups are separated, how wireless connects, and how multicast is replicated. In each case the exam states a requirement (a site size, a roaming rate, a circuit, a policy that must survive the WAN) that eliminates all options but one.

<!-- section: site-sizing | objectives: 2.5.1 -->
## How many sites, and how big

Cisco's strategy is to **maximize the size of a fabric site and minimize the number of sites**. Every extra site needs its own control plane, borders and usually a WLC. Split only for a reason: a WAN between buildings, survivability (an emergency department that must work alone), scale limits, or separate administration.

Reference models of Cisco's design guide (planning guidelines, not device limits):

| Model | Endpoints (under) | Fabric nodes (under) | APs (under) | Control plane and border |
| --- | --- | --- | --- | --- |
| Fabric in a Box | 1,000 | 1 switch, stack or StackWise Virtual pair | 50 | All roles in one logical switch |
| Small | 10,000 | 100 | 500 | Colocated on a pair of collapsed core switches |
| Medium | 50,000 | 500 | 2,500 | Colocated or dedicated |
| Large | 100,000 | 1,200 | 10,000 | Dedicated pairs; internal and external borders can be separate |

Then check the **lowest common denominator**. A VN exists on every edge node of the site, or of the **fabric zone** if you restrict it, so the weakest edge switch limits the number of VNs: some Catalyst 9200 models support only 1 or 4 user-defined VNs, others 32, while Catalyst 9300 and 9400 support 256 or more. Intermediate nodes do not count as fabric nodes.

> **Exam trap.** A second control plane node or a second border adds **availability, not scale**. Each node of the pair holds the full database, so each must be sized for the whole site.

<!-- section: control-plane-design | objectives: 2.5.1 -->
## Control plane node design

| Requirement in the stem | Design |
| --- | --- |
| Small or medium site, few devices to manage | Control plane **colocated** with the border pair |
| Thousands of clients that roam constantly (hospital, warehouse, campus with Wi-Fi calling) | **Dedicated** pair: each roam updates the control plane, and frequent roaming can drive high CPU use on a colocated border |
| Fabric-enabled wireless | **At most 2** control plane nodes for the site, because the WLC keeps sessions with only two |
| Large wired-only site | Up to 6 are possible, but 2 remain the usual answer |
| New fabric | LISP Pub/Sub |

If all control plane nodes fail, conversations with cached destinations continue, and new destinations are unreachable. Place the two nodes on different power and uplinks. Dedicated nodes do not need to be in the data path: connect them to both core switches.

<!-- section: border-design | objectives: 2.5.1 -->
## Border node design

| Border type | Connected to | Behavior | Choose it when |
| --- | --- | --- | --- |
| External | Unknown networks: internet, WAN, or everything | Gateway of last resort; does **not** register outside prefixes | One common exit. The default choice for most sites |
| Internal | Known networks: data center, shared services | Registers those prefixes with the control plane, so edge nodes send traffic straight to it | A second exit exists and traffic would otherwise hairpin through the external border |
| Internal and external | Both | Registers known prefixes and is the default exit | Two borders, each with a different data center, both with internet |
| Layer 2 | A traditional VLAN | Bridges a fabric segment to a VLAN | Migration without readdressing, or a gateway that must stay outside the fabric |

Design rules:

- Maximum **4 external borders** per site. Use the smallest number that meets the requirements: each border adds BGP sessions and one handoff per VN.
- Pair the borders. Traffic is load balanced by default; a border **priority** (lower is preferred) steers traffic leaving the fabric, and AS path prepending steers traffic coming in. Set both, or the paths are asymmetric, which breaks a stateful firewall.
- With LISP Pub/Sub, an external border needs a default route in its routing table in order to offer the default exit to the fabric. If it loses this route in a VN, the control plane tells the edge nodes to stop using it for this VN: no BGP session per VN is needed between the borders for this purpose.
- **Dedicate the Layer 2 border.** It is exposed to loops and storms of the traditional network. Connect the traditional switches to one border node only (a stack or a StackWise Virtual pair, with the uplinks in one EtherChannel, gives redundancy), and disable the old gateway SVI, because the border takes the same gateway address for the VLAN. An edge node, including Fabric in a Box, cannot be a Layer 2 handoff border.

> **Exam trap.** Registering data center prefixes with an internal border gains nothing when the site has a single exit: the traffic reaches the same nodes either way. The internal border is the answer only when there are **different** exits.

<!-- section: transit-design | objectives: 2.5.1 -->
## Transits: joining sites and the outside world

| | SD-Access transit | IP-based transit |
| --- | --- | --- |
| Between sites | VXLAN from border to border | Native IP, over any WAN |
| VN and SGT | **Carried natively** | Lost at the border unless you rebuild them |
| Circuit | Campus-like: dark fiber, wavelengths, Metro Ethernet; jumbo frames end to end | Any: MPLS, internet, SD-WAN |
| Extra components | Dedicated **transit control plane nodes**, reachable from all borders | A VRF-aware peer and BGP |
| Typical case | Buildings of one metropolitan area with a single policy | Branches behind a provider WAN |

Transit control plane nodes hold only the **aggregate prefixes** of each site, cannot be colocated with any other fabric role, and should stay out of the data path. Deploy at least two (up to four with Pub/Sub). A Pub/Sub site cannot join a LISP/BGP transit.

Rebuilding segmentation over an IP transit:

- **VNs**: hand off one VLAN per VN to a peer that carries VRFs: one SD-WAN VPN, GRE tunnel, DMVPN cloud or MPLS VPN per VN.
- **SGTs**: inline tagging if every hop (or the GRE or IPsec tunnel) supports it; otherwise SXP, which sends IP-to-SGT bindings over TCP, with its own scale limits.

> **Exam trap.** "Same group policy across two sites, provider circuit limited to a 1,500-byte MTU" is a problem for an SD-Access transit: fabric packets cannot be fragmented. Get a jumbo-capable circuit, or use an IP transit plus SXP or tunnels. Lowering the TCP MSS on the anycast gateways is a supported workaround, but it helps TCP only: large UDP packets still fail. For them, Cisco asks to lower the MTU on the UDP application servers and to permit ICMP type 3 code 4 end to end.

<!-- section: segmentation-services | objectives: 2.5.1 -->
## Segmentation and shared services

Decide the VNs first, and keep them few: corporate, guest, IoT, for example. Devices that talk to each other belong in the **same** VN and are separated by SGTs. Each extra VN costs a subinterface and a BGP session on every border and peer. Keep SGTs to a few tens of groups, because the policy matrix grows with their square: 30 groups already make 900 cells.

All VNs need DHCP, DNS and often the internet:

| Option | Strength | Limit |
| --- | --- | --- |
| VRF-aware peer that leaks routes (a "fusion" router) | Works with any design; precise control of the leaked prefixes | Manual configuration; user VNs meet on one device, so filter carefully |
| Firewall as peer | Stateful inspection between VNs, logs | Throughput, cost, high availability of the firewall |
| LISP Extranet: a provider VN and several subscriber VNs | Automated in Catalyst Center, no route leaking outside | Subscriber to provider only: no subscriber-to-subscriber traffic, no multicast between them |

Plan the **critical VLAN**, where new endpoints land when all RADIUS servers are unreachable: Cisco recommends a dedicated VN with limited access. Count that VN against the limit of the edge switches.

<!-- section: wireless-design | objectives: 2.5.1 -->
## Wireless design

| Requirement | Design |
| --- | --- |
| Same VN and SGT policy for wired and wireless | Fabric-enabled wireless (recommended) |
| Unsupported WLC or APs, or wired migration first | Over the top; accept two policies and central switching |
| Corporate SSID in the fabric, guest SSID anchored in a DMZ controller | Mixed mode: the choice is made per SSID (dedicated WLC appliances) |
| Guest traffic from several fabric sites must exit in one DMZ | Guest VN anchored to a **multisite remote border**. The path between the sites needs a sufficient MTU, because VXLAN packets cannot be fragmented |

Constraints that decide:

- **Latency**: 20 ms round trip at most between AP and WLC. A remote site beyond that needs a **local** WLC. A central fabric WLC across a typical WAN is a wrong answer.
- Fabric APs connect directly to an edge node or an extended node and sit in INFRA_VN, which belongs to the global routing table.
- The controller embedded in Catalyst 9000 switches manages fabric APs only, with at most two per site: right for small sites.
- WLC redundancy: a stateful switchover pair keeps APs and clients connected; N+1 costs less but clients reconnect.
- There is no seamless roaming between an over-the-top SSID and a fabric SSID. Migrate whole roaming areas, with a different address pool.

<!-- section: multicast-design | objectives: 2.5.1 -->
## Multicast and broadcast

| | Head-end replication | Native multicast |
| --- | --- | --- |
| Who replicates | The first fabric node, one unicast copy per edge node with receivers | The underlay |
| Underlay multicast | Not needed | Required on **every** device in the path (PIM-SSM) |
| Load | With 25 receiving edge nodes, a 10 Mbps stream becomes 250 Mbps on the source's uplink | One copy per link |
| Choose it for | Few receivers, or an underlay you cannot change | Video, many edge nodes |
| Limit | CPU and bandwidth of the first node; described for IPv4 overlay multicast | No IPv6 multicast, within a site or across sites |

The two modes are mutually exclusive in a site. The border nodes are the natural place for the overlay rendezvous point, since most sources are outside; existing external RPs can be reused.

**Layer 2 flooding** is off by default. Enable it only for the subnets that need it (silent hosts, Wake on LAN, some building systems), keep those pools at /24 or smaller, and provide PIM-ASM with an RP in the underlay.

<!-- section: worked-example | objectives: 2.5.1 -->
## Worked example: a hospital in three buildings

A hospital has a main building and a clinic 3 km apart, joined by its own fiber, and a rural center behind an MPLS VPN (1,500-byte MTU, 45 ms). It has 14,000 endpoints. Requirements: (1) one VN and SGT policy in the main building and the clinic; (2) the clinic keeps working if the fiber is cut; (3) nurses roam constantly with Wi-Fi phones; (4) Wi-Fi in the rural center, 200 endpoints.

| Decision | Choice | Why the others fail |
| --- | --- | --- |
| Sites | Main, clinic, rural: three sites | One stretched site: the clinic loses its control plane and border when the fiber is cut (2) |
| Transit main–clinic | SD-Access transit, two transit control plane nodes | IP transit: SGTs and VNs must be rebuilt (1) |
| Transit to rural | IP-based transit | SD-Access transit: 1,500-byte MTU, and no requirement asks for a shared policy there |
| Control plane, main | Dedicated pair, Pub/Sub | Colocated: roaming load on the borders (3); four nodes: more than the WLC supports |
| Rural center | Fabric in a Box on a stack, embedded WLC | Central WLC: 45 ms exceeds 20 ms (4) |
| Clinic | Local WLC, DHCP, DNS and ISE policy node, own exit to the WAN | Central services: lost with the fiber (2) |

<!-- section: key-points -->
## Key points

- Few, large sites. Redundant nodes add availability, not scale; the weakest edge switch limits the number of VNs.
- Two control plane nodes with fabric wireless; dedicate them when roaming is intense.
- External border by default; internal border when there is a different exit to known networks; Layer 2 border dedicated.
- SD-Access transit carries VN and SGT and needs jumbo frames and transit control plane nodes; an IP transit loses both.
- Few VNs, SGTs inside them; shared services by a VRF-aware peer, a firewall or LISP Extranet.
- AP to WLC within 20 ms; native multicast for scale, head-end replication when the underlay cannot do multicast.
