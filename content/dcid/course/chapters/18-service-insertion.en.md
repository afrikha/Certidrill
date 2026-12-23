A firewall protects only the traffic that reaches it, and it breaks the traffic that reaches it in one direction only. Service insertion is the choice of how flows get to a firewall or a load balancer, and of what happens when that device fails. This chapter compares transparent and routed insertion, redirection by policy, load balancer placement, and the redundancy of stateful devices.

<!-- section: questions-to-ask | objectives: 1.3.4, 1.4.4 -->
## Five questions before the choice

| Question | Why it decides |
| --- | --- |
| Which flows must be inspected: all, or a defined part? | A device in the forwarding path receives everything. A redirection policy sends only the matching flows |
| May the default gateway or the addressing change? | If not, the device can't become the gateway of the servers |
| Is the device stateful? | Both directions of a flow must cross the same device, or the same cluster |
| What must happen when every device is down: stop or continue? | Security usually says stop, optimization says continue |
| What bandwidth crosses the device, today and after a failure? | The device and its links are often the narrowest point of the data center |

North-south traffic already converges on the border, so a firewall there is simple. East-west traffic, between servers, has no natural meeting point: the design must create one.

<!-- section: transparent | objectives: 1.3.4 -->
## Layer 2: transparent insertion

A transparent device is a bump in the wire. It bridges two VLANs that hold the **same IP subnet**: servers in VLAN 100, their gateway in VLAN 200, the device between them.

| Aspect | Consequence |
| --- | --- |
| Meets | "No change of IP address, gateway or routing" or a device without a routed mode |
| Traffic | Everything that leaves the VLAN crosses the device. Traffic inside VLAN 100 doesn't |
| Cost | Two arms, and two VLANs per protected subnet: 40 subnets need 40 pairs |
| Failure | The device is the only path. If it stops, the subnet is cut off, unless a standby unit or a bypass function takes over |
| Risk | A second active bridge between the same two VLANs is a Layer 2 loop. Cisco Secure Firewall passes BPDUs by default, so that spanning tree can block it |

Because of that loop, the usual pair is active/standby. Cisco's vPC guide advises a port channel from each unit to the vPC pair, and a **dedicated Layer 2 port channel** for the state and keepalive VLANs of the two units, rather than the vPC peer link.

Cisco Secure Firewall also offers *inline sets*, interface pairs that form a bump in the wire. **Tap mode** analyzes copies first, and blocking comes later with the same cabling. **Hardware bypass** keeps traffic flowing during a power loss, but not in an EtherChannel or a high availability pair. Asymmetric paths need several pairs in one set.

> **Exam trap.** A transparent firewall between a VLAN and its gateway doesn't filter two servers of the same VLAN. That needs a redirection policy or segmentation (chapter 113).

<!-- section: routed | objectives: 1.4.4 -->
## Layer 3: routed insertion

A routed device has IP addresses, and packets are sent to it as a next hop.

| Design | How flows reach the device | Fits | Limit |
| --- | --- | --- | --- |
| **Device as default gateway** | The servers point to it | A small number of subnets, each a security zone; all inter-subnet traffic inspected | All routed traffic crosses it, so it can become the bottleneck. The distributed anycast gateway is lost for these subnets |
| **Perimeter device** ("VRF sandwich") | Routing: it links two VRFs, and is the next hop to leave one of them | Inspection between zones, or at the border | Inspects everything between the two VRFs and nothing inside each one. One more routing adjacency per VRF |
| **Policy-based redirection** | The fabric redirects the flows that match a policy | Selected flows, without changing the gateway | Hardware resources for the policy, health probes, and a plan for the return direction |

Cisco's paper on service nodes recommends a cluster, active/standby or active/active, when the firewall is the default gateway. Independent firewalls don't fit that design.

**Static or dynamic routing.** Static routes are the simplest, but the fabric must detect which unit is active. Cisco's paper recommends BGP between Layer 3 devices, with graceful restart on the firewall so that forwarding continues during a failover (chapter 17).

**Attachment.** The vPC best practices guide recommends Layer 3 links for a routed appliance. A routed appliance behind a vPC needs static routes to virtual addresses, or a switch that supports a routing adjacency over vPC (chapter 14).

<!-- section: redirection | objectives: 1.3.4, 1.4.4 -->
## Redirection: ACI PBR and NX-OS ePBR

Servers keep the fabric as their gateway. A switch matches the flow and sends it to the device, which returns it to the fabric.

| | ACI service graph with PBR | NX-OS ePBR |
| --- | --- | --- |
| Selects traffic with | A contract between groups, even in one bridge domain | Access lists in a policy, applied to interfaces |
| Routed devices | Yes; the fabric must be the gateway of the servers and of the device | Yes (ePBR L3) |
| Layer 1 and Layer 2 devices | Yes, with two arms, each in its own bridge domain. Active/standby requires tracking | Yes (ePBR L2), with port access lists and VLAN translation |
| Never redirects | Multicast and broadcast | Traffic that no access list matches |
| Several devices | Hashing over the active nodes | Load balancing on source or destination IP address |
| Return traffic | A redirect policy in each direction | A reverse policy |
| Action when the devices are down | With a threshold: permit (default), deny or bypass. Without one: dropped | Forward (default), drop, or bypass to the next service. Setting the action requires a probe |

Check the platform: ePBR support differs between Nexus models, and the policy consumes TCAM. In a chain, a failure leaves both directions symmetric only if every service uses bypass.

**One arm or two?** A *one-arm* device receives and returns traffic on one interface. A *two-arm* device has an inside and an outside interface. One arm needs one subnet and no routing choice on the device, so it suits east-west redirection. Two arms suit a device that separates zones.

Size a one-arm link for the sum of both directions. If a firewall inspects 20 Gbps from web to database and 10 Gbps back, its single interface **receives 30 Gbps and sends 30 Gbps**. With two arms, the inside interface receives 20 Gbps and sends 10 Gbps.

> **Exam trap.** The default action lets traffic pass **uninspected**, in ACI with a threshold (permit) as in ePBR (forward). For "never without inspection", state deny or drop, with a health probe.

<!-- section: load-balancers | objectives: 1.4.4 -->
## Placing a load balancer

Clients send traffic to the virtual IP address (VIP) of the load balancer, so the first direction needs no redirection. The question is the **return**: the server must not answer the client directly, because the client expects the VIP as source.

| Design | Return path | Meets | Fails |
| --- | --- | --- | --- |
| One arm with source NAT | The server answers the address of the load balancer | No change of routing; servers anywhere | "The server must see the client address in the IP header" |
| One arm, no source NAT, with PBR | The fabric redirects only the server replies | Client address kept; gateway unchanged | A fabric without redirection |
| Load balancer as gateway of the servers | Natural | Client address kept, no policy | All server traffic crosses it, backups included |

With HTTP, a load balancer that uses source NAT can pass the client address in a header (RFC 7239 defines `Forwarded`). That helps the application, not a firewall that filters on the IP source: put such a firewall on the client side of the source NAT.

<!-- section: stateful-redundancy | objectives: 1.3.4, 1.4.4 -->
## Redundancy of stateful devices

A stateful device drops the reply of a connection that it hasn't seen open. **Symmetry** is therefore a requirement in every firewall stem, even when it isn't written.

| Model | Symmetry | After a failure | Capacity |
| --- | --- | --- | --- |
| Active/standby pair | Simple: one active path | State is replicated, sessions continue | Half of the hardware is idle |
| Active/active cluster | The cluster shares state | Sessions move to other members | All members work: size for N − 1 |
| Independent firewalls | The network must guarantee it, with redirection of both directions | No shared state: sessions must be opened again | All members work |

**Size after the failure.** Peak inspected traffic is 70 Gbps, and a firewall inspects 50 Gbps.

```text
2 active members : 100 Gbps, 50 Gbps after a loss -> fails (50 < 70)
3 active members : 150 Gbps, 100 Gbps after a loss -> meets 70 Gbps
active/standby   : 50 Gbps at any time -> fails before any failure
```

When a node of a redirection group fails, traffic is hashed again over the others. ACI's *resilient hashing* moves only the flows of the failed node, but to one node, so check its capacity. A **backup policy** sends them to an idle node instead.

**Between two data centers** (chapters 110 and 112), three models compete:

- An **active/standby pair stretched** over both sites keeps one policy and one state. Traffic between two servers of site B crosses the link to site A and returns (*hairpin*). 12 Gbps of such traffic takes 12 Gbps in each direction of the inter-site link.
- An **active/active cluster** gives each site a local member and avoids most of this hairpin. The cluster sets a limit on latency between members: check it against the distance.
- **Independent firewalls per site** isolate failures, but state isn't shared. The network must keep both directions of a flow on one firewall, and both rule sets must stay identical.

Cisco's paper attaches the firewalls to service leaf switches in each fabric, rather than to the border gateways.

<!-- section: worked-example | objectives: 1.3.4, 1.4.4 -->
## Worked example: a payment company

**Requirements.**

1. One VXLAN EVPN fabric with a distributed anycast gateway. Server addresses and gateways can't change.
2. Traffic between the web and database subnets, in the same VRF, must pass a stateful firewall: 30 Gbps at peak, both directions added.
3. Nightly backups between the same subnets, 80 Gbps, must not cross the firewall.
4. If no firewall is available, web-to-database traffic must stop.
5. Two firewalls, active/standby, each inspects 50 Gbps and has two 25 Gbps ports.

| Option | Verdict |
| --- | --- |
| Firewall as default gateway | Fails 1. It also receives the backups: 30 + 80 = 110 Gbps, more than 50 |
| Transparent firewall between the database VLAN and its gateway | Fails 3: the backups cross it |
| Web and database in two VRFs joined by the firewall | Fails 3: all routed traffic between the VRFs crosses it |
| ePBR to the firewalls, default action on failure | Meets 1, 2 and 3; fails 4: traffic is forwarded without inspection |
| **ePBR, one-arm firewalls, probe, action drop** | Meets all |

**Check of the choice.** The access lists match the application ports in both directions, not the backups. The two ports of each firewall form a 50 Gbps port channel. The arm receives 30 Gbps and sends 30 Gbps, so it fits. A single flow still can't exceed one 25 Gbps port.

**Accepted cost.** TCAM, a probe, and access lists to update for each new application port.

<!-- section: key-points -->
## Key points

- Transparent insertion keeps addresses and routing, costs two VLANs per subnet, and inspects all the traffic that leaves the subnet.
- Routed insertion: as gateway it inspects everything, as a VRF sandwich it inspects between zones, with redirection it inspects selected flows.
- Redirection keeps the anycast gateway. It needs both directions for a firewall, only the return for a load balancer without source NAT.
- The default action after a failure lets traffic pass, in ACI (with a threshold) and in ePBR. Ask for deny or drop when inspection is mandatory.
- Size for the loss of one member. A one-arm link carries the sum of both directions each way.
- Independent firewalls don't share state: the network must provide symmetry.

Sources: [ACI PBR service graph design](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html), [ePBR L3](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/epbr/cisco-nexus-9000-series-nx-os-epbr-configuration-guide/m-configuring-epbr-l3.html) and [ePBR L2](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/epbr/cisco-nexus-9000-series-nx-os-epbr-configuration-guide/m-configuring-epbr-l2.html) for NX-OS 10.6(x), [VXLAN Multi-Site and service node integration](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-multi-site-and-service-node-integration.html), [vPC best practices](https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf), [RFC 7239](https://www.rfc-editor.org/rfc/rfc7239).
