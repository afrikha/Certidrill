Some organizations require their own firewall, IDS or packet broker vendor in Google Cloud. The exam tests how to insert such **network virtual appliances** into the traffic path (multi-NIC VMs between VPC networks, internal passthrough Network Load Balancers as next hops, policy-based routes) and how to send **copies** of traffic to collectors without being in the path (Network Security Integration out-of-band mirroring and VPC Packet Mirroring). The deciding details are almost always routing: which route catches the packet, which NIC receives it, and whether both directions of a flow reach the same appliance.

<!-- section: multi-nic-appliances | objectives: 6.4.1 -->
## Multi-NIC appliances between VPC networks

A VPC network can't route to another VPC network through a VM unless that VM has one interface in each. A **multi-NIC appliance** (for example a third-party NGFW) has one vNIC per VPC network and **IP forwarding** enabled, so it can receive packets whose destination isn't its own address and forward them out of another interface after inspection.

Facts to know:

| Property | Detail |
| --- | --- |
| Number of vNICs | Up to 10 for most machine types, scaling with vCPUs (1 vCPU: 2 interfaces; 2–10 vCPUs: as many as vCPUs); Dynamic NICs can raise the total to 16 |
| When vNICs are set | **Only at instance creation**; adding a VPC later means recreating the appliance (Dynamic NICs are the exception) |
| Subnets | Each NIC uses a unique subnet; NICs normally attach to different VPC networks |
| Default route | Delivered on **nic0** (DHCP option 121); other destinations leave through nic0 unless the guest OS has policy routing (`ip rule`, `ip route`, separate route tables) |
| IP forwarding | One setting for the instance, applies to all NICs |
| Firewall rules | Evaluated separately in each NIC's VPC network |
| Internal DNS | Records only for nic0's primary internal IPv4 address |
| MTU | Each NIC can use its own VPC network's MTU |

```bash
gcloud compute instances create ngfw-a --zone=europe-west1-b \
  --machine-type=n2-standard-8 --can-ip-forward \
  --network-interface=subnet=untrust-euw1,no-address \
  --network-interface=subnet=trust-euw1,no-address \
  --network-interface=subnet=mgmt-euw1,no-address
```

Typical hub topology: an **untrusted** VPC (internet or on-premises facing), a **trusted** VPC (workloads, or a hub peered or NCC-connected to spokes), and a **management** VPC. In each VPC whose traffic must be inspected, a custom route sends the relevant destination (often `0.0.0.0/0` in the trusted VPC) to the appliance.

| Requirement | Choice |
| --- | --- |
| Inspect traffic between two VPC networks with a vendor firewall | Multi-NIC appliances with one NIC in each VPC and IP forwarding, plus routes in each VPC toward them |
| Separate the appliance's management plane from data traffic | A dedicated management NIC in its own VPC |
| Spokes must reach on-premises only through the firewall | Spokes peer with the trusted VPC; the trusted VPC's default or summary route points to the appliances and is exported over peering with custom route export |
| Inspect traffic between two subnets of the same VPC | Not a static route (subnet routes win): policy-based routes, see below |
| Add a fourth VPC to an existing appliance | Recreate the appliance with an additional vNIC (or use Dynamic NICs where supported) |

> **Exam trap.** Without guest-OS policy routing, a reply to a packet that arrived on nic1 leaves through nic0, the default route's interface, into the wrong VPC, and the session fails. Multi-NIC appliances need per-interface routing in the guest OS (vendor images do this).

> **Exam trap.** `--can-ip-forward` must be on the appliance. Without it, Google Cloud drops packets whose destination isn't one of the VM's addresses, even if every route and firewall rule is correct.

<!-- section: ilb-next-hop-ha | objectives: 6.4.2 -->
## Internal passthrough Network Load Balancer as next hop for HA appliances

A single appliance is a single point of failure, and a static route to a running but broken VM keeps sending traffic to it. The recommended HA design: **two or more multi-NIC appliances** as backends of an **internal passthrough Network Load Balancer in each VPC network**, and routes whose next hop is the load balancer.

How the pieces fit:

- One instance group of the appliances serves backend services in several networks: each VPC has its own internal passthrough NLB whose backend service references the instance group, with the backend service's network set to that VPC (the matching NIC receives the traffic).
- nic0 can always receive load-balanced traffic; a non-nic0 vNIC can when it is the only interface of the instance in that network. Each instance has one load balancer target interface per network.
- Forwarding rules use a dedicated IP address (no `SHARED_LOADBALANCER_VIP`), a TCP or UDP protocol and all ports (`--ports=ALL`); the route then forwards TCP, UDP and other protocols to the backends whatever the forwarding rule's protocol. A forwarding rule with the `L3_DEFAULT` protocol can't be a next hop: traffic sent through such a route is silently dropped.
- **Global access** lets clients in other regions use the next hop.
- Health checks from `35.191.0.0/16` must be allowed in each VPC, and the health check should prove the forwarding path, not only that the VM is up.

```bash
# Backend service and forwarding rule in the trusted VPC
gcloud compute backend-services create ngfw-trust-bes --region=europe-west1 \
  --load-balancing-scheme=INTERNAL --protocol=TCP \
  --network=trust-vpc --health-checks=ngfw-hc \
  --health-checks-region=europe-west1 --session-affinity=CLIENT_IP
gcloud compute backend-services add-backend ngfw-trust-bes --region=europe-west1 \
  --instance-group=ngfw-mig --instance-group-region=europe-west1
gcloud compute forwarding-rules create ngfw-trust-fr --region=europe-west1 \
  --load-balancing-scheme=INTERNAL --network=trust-vpc --subnet=trust-euw1 \
  --ip-protocol=TCP --ports=ALL --backend-service=ngfw-trust-bes \
  --allow-global-access
# Default route in the trusted VPC through the appliances
gcloud compute routes create trust-default-via-ngfw --network=trust-vpc \
  --destination-range=0.0.0.0/0 --next-hop-ilb=ngfw-trust-fr \
  --next-hop-ilb-region=europe-west1 --priority=900
```

**Symmetry.** Stateful firewalls must see both directions of a flow. With one load balancer per side, use **symmetric hashing** behavior of internal passthrough NLBs as next hops and the same **session affinity** on both backend services (`CLIENT_IP`, `CLIENT_IP_PROTO` or `CLIENT_IP_PORT_PROTO` for TCP and UDP; not `CLIENT_IP_NO_DESTINATION`), so the request entering from the trusted side and the reply entering from the untrusted side select the same appliance. When an appliance fails, sessions it held are lost unless the vendor syncs state.

| Requirement | Choice |
| --- | --- |
| Appliances must fail over automatically | Internal passthrough NLB next hop with health checks, not static routes to instances |
| Active-active firewalls, stateful, both directions | Same instance group behind an NLB in each VPC, consistent session affinity |
| Active-passive vendor cluster | Failover policy on the backend service (primary and failover backends) |
| VMs in `us-east1` use firewalls in `europe-west1` | Global access on the forwarding rule |
| Load-balance across several next-hop load balancers for one prefix | Not supported by ECMP: add backends to one load balancer instead |

> **Exam trap.** Only an **internal passthrough** Network Load Balancer can be a route next hop. An internal Application Load Balancer or proxy Network Load Balancer can't, and a passthrough NLB also preserves client source IPs, which a firewall needs.

> **Exam trap.** A static route with an NLB next hop never overrides a subnet route. "Inspect east-west traffic between two subnets of the same VPC" can't be solved by adding a more specific static route.

<!-- section: pbr-ha-appliances | objectives: 6.4.3 -->
## Policy-based routes for HA appliance routing

**Policy-based routes** are evaluated **before** subnet, static and dynamic routes and match on source range, destination range and protocol. Their next hop is the IP address of an **internal passthrough Network Load Balancer** (the appliance group) or `DEFAULT_ROUTING` (skip policy routing and use the normal route table).

| Scope | Use |
| --- | --- |
| All VMs of the network | Global inspection rule |
| VMs with network tags | Inspect only some workloads (for example PCI) |
| Cloud Interconnect VLAN attachments of a region | Inspect traffic arriving from on-premises before it reaches workloads |

```bash
# Traffic from the app VMs (tag app-tier) to the database subnet goes through the firewalls
gcloud network-connectivity policy-based-routes create app-to-db-inspect \
  --network=projects/net-prj/global/networks/trust-vpc \
  --source-range=10.10.1.0/24 --destination-range=10.10.2.0/24 \
  --ip-protocol=ALL --protocol-version=IPV4 --tags=app-tier \
  --next-hop-ilb-ip=10.10.0.10 --priority=200
# Traffic sourced from the firewalls' own subnet bypasses policy routing
gcloud network-connectivity policy-based-routes create ngfw-bypass \
  --network=projects/net-prj/global/networks/trust-vpc \
  --source-range=10.10.0.0/28 --destination-range=0.0.0.0/0 \
  --ip-protocol=ALL --protocol-version=IPV4 \
  --next-hop-other-routes=DEFAULT_ROUTING --priority=100
```

Design rules:

- For **symmetric** inspection of east-west flows, create the reverse route too (source `10.10.2.0/24`, destination `10.10.1.0/24`) to the same load balancer, with consistent session affinity.
- Keep the appliances out of the inspection route's scope, or their forwarded packets match it again and loop back into the load balancer. Scope the route with network tags that only the workloads carry (forwarded packets keep the workload's source address, so a source range alone doesn't tell them apart), and exempt sources such as the appliances' own subnet with a `DEFAULT_ROUTING` route of a **numerically lower** priority.
- Give each policy-based route a unique priority; the lowest value wins.
- Matching uses protocol, source and destination ranges only (no ports). A policy-based route can't be updated: delete and re-create it. The forwarding rule of the next hop needs a dedicated IP address.
- Untagged, unscoped routes apply to all VMs, VLAN attachments and Cloud VPN tunnels of the network; VLAN attachments must use Dataplane v2.
- Policy-based routes are **not exchanged** over VPC Network Peering or Network Connectivity Center: create them in each network that needs them.

| Requirement | Choice |
| --- | --- |
| Inspect traffic between subnets of one VPC | Policy-based routes in both directions to the firewall NLB |
| Inspect only traffic from on-premises entering through Interconnect | Policy-based route scoped to the region's VLAN attachments |
| Route only by destination to appliances in another VPC | A static route with NLB next hop is enough |
| A spoke peered with the hub must follow the hub's policy-based route | Not possible: policy-based routes don't cross peering; use static routes exported from the hub or create the route in the spoke |

> **Exam trap.** A policy-based route that also applies to the appliances catches their own packets and loops. The fix is routing, not a firewall rule: network tags that exclude the appliances, or a higher-priority `DEFAULT_ROUTING` route for the sources that must bypass inspection.

<!-- section: nsi-out-of-band | objectives: 6.4.4 -->
## Out-of-band Network Security Integration strategy

**Network Security Integration** (NSI) connects third-party security appliances through a producer and consumer model. **Out-of-band** integration (GA) uses NSI Packet Mirroring: copies of selected traffic, headers and payload, are sent to collector appliances for deep inspection; the original traffic is untouched, so the appliances add no latency and their failure doesn't stop the application. (In-band integration, which places appliances in the path, is a separate mode.)

| Side | Owner | Resources |
| --- | --- | --- |
| **Producer** | Security vendor or central security team | Collectors behind an internal passthrough NLB (instance group backends only, no NEGs) whose forwarding rule is a mirroring collector; a zonal **mirroring deployment** per forwarding rule; a project-level **mirroring deployment group** |
| **Consumer** | Workload network owner | A **mirroring endpoint group** referencing the deployment group; an **endpoint group association** per VPC (at most one per VPC, without it mirroring rules are ignored); a security profile of type `CUSTOM_MIRRORING`; a **security profile group**; **mirroring rules** in a **global network firewall policy** |

Flow: a mirroring rule (direction, sources, destinations, protocols and port ranges) with action `mirror` and the security profile group selects sessions; Google Cloud encapsulates the copies in **Geneve** (UDP 6081) with network, endpoint and profile identifiers and sends them to the producer's load balancer in the same zone.

Strategy points:

- **Separate VPCs.** Producer and consumer must not share a VPC network (mirroring loop). They can be in different projects or organizations; the same organization is recommended, and the producer controls which consumers may connect with IAM.
- **Zonal coverage.** A mirroring deployment is zonal. In the default direct mode, traffic of a VM in a zone without a deployment isn't mirrored; cross-zone mirroring is supported but charged. Create a deployment in every zone where mirrored sources run.
- **Producer firewall.** Allow UDP 6081 from the producer subnet's gateway or local range, plus health checks; consumer ranges aren't needed.
- **Rule order.** Ingress: firewall rules are evaluated first, then mirroring rules. Egress: mirroring rules first. Actions are `mirror`, `do_not_mirror` (exclude) and `goto_next`. Regional network firewall policies don't support mirroring rules.
- **Roles.** Consumer side: `roles/networksecurity.mirroringAdmin` and `roles/networksecurity.mirroringEndpointNetworkAdmin`.
- **Cost and limits.** Mirrored traffic is billed for processing; mirroring rules don't support source secure tags; Firewall Rules Logging doesn't log mirrored packets; same-node Pod traffic needs GKE intranode visibility.
- **Broker mode** (one copy replicated to several producer deployment groups) is **Preview**: never the answer on the exam; direct mode is.

| Requirement | Choice |
| --- | --- |
| A vendor IDS must analyze traffic without adding latency or a failure point | NSI out-of-band (mirroring) |
| The vendor must block traffic inline | Not out-of-band: in-band NSI or appliances in the routing path |
| One security project serves many application VPCs, even in other organizations | Producer deployment group shared with consumer endpoint groups, endpoint group association per consumer VPC |
| Mirror only ports 80 and 443 from production VMs | Mirroring rule with destination port filter in a global network firewall policy |
| Some VMs are never mirrored | Missing deployment in their zone, or missing endpoint group association on their VPC |

> **Exam trap.** Creating the mirroring rule isn't enough: without an **endpoint group association** between the consumer VPC and the endpoint group, mirroring rules are ignored.

<!-- section: packet-mirroring | objectives: 6.4.5 -->
## Packet Mirroring toward self-managed collectors

**VPC Packet Mirroring** (the original, policy-based feature) clones packets of selected VM interfaces to a collector group behind an **internal passthrough Network Load Balancer** whose forwarding rule is configured for Packet Mirroring. Google now recommends NSI Packet Mirroring for new deployments and third-party appliances; the exam still tests VPC Packet Mirroring policies.

| Element | Rule |
| --- | --- |
| Mirrored sources | Subnets (existing and future VMs), network tags, or instance names; at most 5 subnets, 5 tags or 50 instances per policy |
| Scope | All sources in the **same project, VPC network and region**; only the NIC in the policy's network is mirrored |
| Collector | Instance group behind an internal passthrough NLB in the **same region**, in the same VPC or a **peered** VPC; one collector per policy, several policies per collector; use more than one collector instance |
| Filters | Protocols, IPv4 or IPv6 CIDR ranges, direction (ingress, egress, both); default all IPv4 traffic; up to 30 filters (ranges × protocols); `::/0` for all IPv6 |
| Priority | Always 1000; overlapping filters resolved by most specific CIDR, then most specific protocol |
| Shared VPC | Collector in host or service project; `compute.packetMirroringUser` on the collector's project, `compute.packetMirroringAdmin` on the mirrored sources |

```bash
gcloud compute forwarding-rules create collector-fr --region=europe-west1 \
  --load-balancing-scheme=INTERNAL --network=sec-vpc --subnet=collectors \
  --ip-protocol=TCP --ports=ALL --backend-service=collector-bes \
  --is-mirroring-collector
gcloud compute packet-mirrorings create pm-web --region=europe-west1 \
  --network=prod-vpc --collector-ilb=projects/sec-prj/regions/europe-west1/forwardingRules/collector-fr \
  --mirrored-tags=web --filter-protocols=tcp \
  --filter-cidr-ranges=0.0.0.0/0 --filter-direction=both
```

| Comparison | VPC Packet Mirroring | NSI out-of-band mirroring |
| --- | --- | --- |
| Configured in | Packet mirroring policy (per network and region) | Mirroring rules in global network firewall policies |
| Evaluation | Per packet: may mirror one side of a session | Per session |
| Encapsulation | None | Geneve, UDP 6081 |
| Filters | Source and destination IPs, protocols, direction | Adds destination port ranges |
| Where the collectors can be | Same region, same or peered VPC network | Another project or organization, through deployment and endpoint groups |
| Both configured on a workload | Ignored | NSI takes precedence |

Operational behavior:

- Mirroring happens on the source VM and **consumes its egress bandwidth**: a VM with 1 Gbps in and 1 Gbps out, both mirrored, sends 3 Gbps egress in total. Size machine types accordingly.
- A NIC can't be both mirrored and a collector (loop).
- Non-mirrored traffic sent to the collector's load balancer is dropped.
- VPC Flow Logs don't log mirrored packets; encryption is only what the application applies.
- Charges: data processed by Packet Mirroring, collector VMs, and inter-zone traffic as egress.

| Requirement | Choice |
| --- | --- |
| Capture all traffic of the web tier in one region for a self-managed IDS | Packet mirroring policy by network tag, collector NLB in the same region |
| Central security VPC collects traffic from several application VPCs | Collector in a VPC peered with each, one policy per source network |
| Mirror workloads in two regions | One policy and one collector per region |
| Reduce volume to only traffic to the payment API range | CIDR and protocol filters on the policy |

> **Exam trap.** A collector in another region doesn't work, and neither does a collector reachable only through NCC or VPN: the collector must be in the same region, in the same or a peered VPC network.

> **Exam tip.** Packet Mirroring copies traffic; it never blocks. "Detect" or "analyze" points to mirroring; "prevent" or "block" points to Cloud NGFW, Cloud Armor or in-path appliances.

<!-- section: key-points -->
## Key points

- Multi-NIC appliances: one NIC per VPC, set at creation, `--can-ip-forward`, default route on nic0, guest-OS policy routing for replies.
- HA appliances: same instance group behind an internal passthrough NLB in each VPC; routes with `--next-hop-ilb`; global access for other regions; health checks that prove forwarding.
- Stateful symmetry: consistent session affinity and routes in both directions to the same appliance group.
- Only internal passthrough NLBs are route next hops; static routes never override subnet routes.
- Policy-based routes match source and destination, run before subnet routes, need a `DEFAULT_ROUTING` exemption for the appliance subnet, and don't cross peering or NCC.
- NSI out-of-band: producer deployments (zonal, NLB collectors, Geneve UDP 6081) and consumer endpoint groups, associations and mirroring rules in global network firewall policies; broker mode is Preview.
- VPC Packet Mirroring: same project, network and region for sources; collector NLB in the same region, same or peered VPC; filters by protocol, CIDR and direction; mirrored traffic uses source VM bandwidth.
