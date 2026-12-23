A virtual machine moves to another rack, or to another site, and users must notice nothing. For this, more than the machine has to move: the network must find its **MAC address** in the new place, keep its **IP address** and its **gateway** valid, and bring the **incoming traffic** to the right door. Endpoint mobility (Layer 2) and IP mobility (Layer 3) are two views of the same design. This chapter compares the options, inside a fabric and between sites. Chapter 110 explains how sites are joined, and chapter 112 what the business gains from two sites.

<!-- section: what-must-follow | objectives: 1.3.1, 1.4.1 -->
## What must follow the endpoint

Start with the question that the requirements must answer: does the application need the **same Layer 2 segment**, or only the **same IP address**?

| Requirement in the stem | What it really asks for |
| --- | --- |
| "The cluster uses broadcast or Layer 2 multicast" | A stretched segment **with flooding** |
| "The machine moves while it is running" | Same address, same gateway, and a fast update of its location |
| "The application restarts in the other site with its address" | IP mobility; no flooding needed between the sites |
| "The application is reached by name, and the address may change" | No network mobility: DNS or a load balancer |
| "The firewall session must survive the move" | The state too: chapter 18 |

The last two rows matter. A stretched segment is the most expensive answer, because it also stretches the failure domain (chapter 15). A design that offers more mobility than required is a worse design.

<!-- section: options | objectives: 1.3.1, 1.4.1 -->
## Comparing the mobility options

| Option | Live move, same address | Gateway after the move | Failure domain | Fits |
| --- | --- | --- | --- | --- |
| VLAN on trunks or vPC | Yes, where the VLAN exists | HSRP or VRRP pair, at a fixed place | All switches of the VLAN | One hall, existing network |
| **VXLAN EVPN segment with anycast gateway** | Yes, on every leaf that has the segment | **On the local leaf**, same IP and MAC addresses | All leaves of the segment | A fabric; several fabrics with Multi-Site |
| VXLAN segment with a gateway outside the fabric | Yes | Fixed: traffic returns to it | All leaves of the segment | The gateway must be a firewall |
| **ACI bridge domain stretched without flooding** | Yes | Present in each site | Broadcast stays in each site | IP mobility between ACI sites |
| ACI bridge domain stretched with flooding | Yes | Present in each site | Broadcast crosses the sites | Applications that need broadcast |
| One subnet per rack or site, no overlay | No | Local | Rack or site | Applications reached by name |

vPC can also extend VLANs between **two** data centers at most. The spanning tree domains are then kept apart by filtering BPDUs on the link. This doesn't stop broadcast: the VLAN remains one flood domain.

> **Exam trap.** "Keep the IP address" and "extend broadcast" are different requirements. For disaster recovery with unchanged addresses between ACI sites, stretching without flooding is enough, and it keeps a storm in its site.

<!-- section: move-convergence | objectives: 1.3.1 -->
## How the network learns a move

In a VXLAN EVPN fabric, the location of a host is a BGP route: route type 2, with the MAC address and usually the IP address. A move is an update of this route.

1. The host sends a frame from its new place, often a gratuitous ARP.
2. The new leaf learns it locally. It already knew the host behind another leaf, so it advertises the route with a **sequence number increased by one**.
3. The other leaves keep the route with the highest number. The old leaf withdraws its own route.

The number gives an order to the moves, so a late update can't win over a recent one. Two design consequences follow.

**Silent hosts.** A host that sends nothing after its move is found only when the old leaf ages the entry and probes it. Appliances and some standby servers behave like this. If the stem says that a device "never initiates traffic", don't rely on the immediate update.

**Duplicate addresses.** Two hosts with the same address look like one host that moves without end. By default, NX-OS counts **5 moves in 180 seconds** as a duplicate and blocks the updates of this address for 30 seconds; after 3 blocks in 24 hours for a MAC address, or 5 for an IP address, it freezes the entry. The same symptom appears when active/active devices share one address behind two leaf switches without a common logical link. The remedy is to attach them correctly, not to raise the threshold.

> **Exam tip.** With trunks and VLANs, MAC addresses are learned from traffic, and the moved host must send a frame that crosses the whole VLAN. With EVPN, one leaf learns and BGP informs the others.

<!-- section: gateway | objectives: 1.4.1 -->
## The gateway: central or on every leaf

A host keeps the gateway that it learned: an IP address and a MAC address. Both must answer in the new place.

| | HSRP or VRRP pair | Distributed anycast gateway |
| --- | --- | --- |
| Place | Two switches | Every leaf that has the segment |
| Traffic between two subnets of the same rack | Goes up to the pair and comes back | Routed by the local leaf |
| Loss of a gateway | The other router takes over | Only the hosts of that leaf are concerned |
| Firewall as gateway | Possible | No: the firewall is inserted in another way (chapter 18) |
| Routing protocol with a server on the segment | Possible | **Not supported** over an anycast gateway interface |

All leaves must use the same gateway MAC address. In the final design, a subnet has **one type of gateway**, HSRP or anycast. Two Cisco sources differ on the migration:

- The [Multi-Site paper](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html) excludes both types for the same network, as of NX-OS 7.0(3)I7(1). Border gateways in a vPC can provide the anycast gateway for the old network instead.
- The [NX-OS 10.6(x) guide](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-default-gateway-coexistence-of-hsrp-and-vxlan-evpn.html) lets both work **during a migration**, with a common gateway IP and MAC address, then removes HSRP. It describes border leaves, not Multi-Site border gateways: for these, keep the rule of the paper.

A fixed gateway is expensive when hosts move to another site. Two machines of different subnets have both moved to Site B; their active gateway stayed in Site A; the round trip between the sites is 8 ms.

```text
Request   VM1 (B) -> gateway (A) -> VM2 (B)     one round trip between sites   8 ms
Reply     VM2 (B) -> gateway (A) -> VM1 (B)     one round trip between sites   8 ms
Added to each exchange with the central gateway                               16 ms
Added with an anycast gateway on the leaves of Site B                          0 ms
```

The two machines may be in the same rack: the detour is the same. An application that makes 50 successive exchanges per transaction loses 50 x 16 = 800 ms. The inter-site link also carries this traffic twice.

<!-- section: ingress | objectives: 1.4.1 -->
## Incoming traffic: subnet or host routes

The anycast gateway solves the **outgoing** path. For the incoming path, the network outside the fabric sees only prefixes. If two sites announce the same stretched subnet, users may arrive at the wrong site.

| Option | Path of the incoming traffic | Cost |
| --- | --- | --- |
| Subnet announced by both sites | Any site; then across the inter-site link | None, but a wrong entry for part of the hosts |
| Subnet preferred through a **home site** | Always the home site | Simple; a detour for the hosts that have moved |
| Subnet from both sites, plus **host routes** (/32, /128) from the site where the host is | The right site | More routes outside; the provider must accept them |
| DNS or global load balancer | Chosen for each new connection | Another address per site; existing sessions don't follow |

Host routes need a discipline, given by Cisco's Multi-Site guide:

- Announce them **only for stretched subnets**. A subnet that exists in one site needs only its prefix.
- Each site announces only the hosts that it has **learned locally**, not those learned from the other site. This filter is optional with BGP toward the WAN, because the remote routes have a longer AS path, and required with another protocol.
- Keep the subnet prefix too, for hosts not yet known and for networks that refuse long prefixes.

```text
Fabric: 60 subnets, 9,000 hosts; 4 subnets are stretched, with 500 hosts in all

Host routes for every subnet        9,000 routes + 60 prefixes
Host routes for stretched subnets     500 routes + 60 prefixes
```

VXLAN EVPN announces host routes by default at the border, unless they are filtered or summarized. In ACI, it is an option of each bridge domain, and it can be limited to the endpoints that have left their home site. A summary at the border protects the routing tables of the partners, but the optimization of the incoming path is lost.

**Firewalls make this mandatory.** If each site has its own stateful firewall, without shared state, a flow that enters through Site A and leaves through Site B is dropped. Host routes bring both directions through the same site. When the external network refuses them, choose a home site for each subnet, or extend the VRF outside the firewalls between the sites: traffic that enters at the wrong site then reaches the right one before it crosses a firewall.

For the way out, an endpoint in ACI Multi-Site uses only the external connection (L3Out) of its own site, unless **intersite L3Out** (ACI 4.2 or later) is configured.

> **Exam trap.** The anycast gateway doesn't optimize incoming traffic. If users outside the fabric still reach a moved server through the old site, the missing element is the **host route**, not another gateway.

<!-- section: worked-example | objectives: 1.3.1, 1.4.1 -->
## Worked example: two sites for an insurer

```text
R1  120 machines of 2 subnets move while running between Site A and Site B
R2  They keep their IP address and their gateway
R3  Each site has its own firewall pair; no state shared between sites
R4  A broadcast storm in one site must not saturate the other
R5  The provider accepts at most 1,000 extra routes
R6  The other 6,000 machines never move
```

| Option | Verdict |
| --- | --- |
| All VLANs trunked between the sites, HSRP pair in Site A | Fails R4; the gateway is a detour, and R3 is met only if everything enters through Site A |
| One fabric over both sites, host routes for all hosts | Fails R5 (6,120 routes) and R4: one flood domain |
| New address in the other site, DNS update | Fails R1 and R2 |
| Two fabrics, 2 stretched segments, anycast gateway, subnet prefix only | Meets R1, R2; fails R3: the entry site may differ from the exit site |
| **The same, with rate-limited broadcast between the sites and host routes for the 2 subnets** | 120 extra routes: meets all six |

One point remains to be stated to the customer: a session that crosses the firewall of Site A may be cut when its machine moves to Site B, since the state doesn't follow. R1 asks for the machine to keep running, not for each session through the firewall to survive. If this is required, the choice of firewall changes (chapter 18).

<!-- section: key-points -->
## Key points

- Separate the needs: same segment with broadcast, same IP address, or only the same name. Choose the smallest one that meets the requirement.
- EVPN signals a move by a route type 2 with a higher sequence number. Silent hosts are found late.
- NX-OS treats 5 moves in 180 seconds as a duplicate address by default.
- The anycast gateway gives the same IP and MAC addresses on every leaf: no detour after a move. HSRP can share the subnet only during a migration.
- A fixed gateway adds one inter-site round trip in each direction between two machines that have moved.
- Host routes bring incoming traffic to the right site. Announce them for stretched subnets only, and for local hosts only.
- Independent stateful firewalls need both directions in the same site.
- ACI can stretch a bridge domain without flooding: IP mobility without a common broadcast domain.
