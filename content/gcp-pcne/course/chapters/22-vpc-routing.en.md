Routing questions are the most precise of the exam: a destination, a set of routes with priorities, tags and next hops, and one packet whose path you must predict or change. This chapter configures static and dynamic routes, the dynamic routing mode, tag-scoped routes, priorities across regions, internal passthrough Network Load Balancers as next hops, route exchange over VPC Network Peering and Network Connectivity Center, and policy-based routes. Keep the route selection order of Google Cloud in mind: every answer follows from it.

<!-- section: static-dynamic-routes | objectives: 2.2.1 -->
## Static and dynamic routes

| Route type | Created by | Next hops | Scope |
| --- | --- | --- | --- |
| Subnet routes | Automatically, one per subnet range | The subnet | Whole network; can't be overridden by a static route |
| Default route `0.0.0.0/0` | Automatically at network creation (deletable) | `default-internet-gateway` | All VMs, or replaced by your own |
| **Static routes** | You | Instance (`--next-hop-instance` or `--next-hop-address`), internal passthrough Network Load Balancer (`--next-hop-ilb`), Classic VPN tunnel (`--next-hop-vpn-tunnel`), default internet gateway | All VMs, or VMs with given network tags |
| **Dynamic routes** | Cloud Router, from BGP sessions over HA VPN, Cloud Interconnect or router appliances | The tunnel, VLAN attachment or appliance | Region or whole network, per the dynamic routing mode |
| Custom learned routes | You, on a Cloud Router BGP session | The session's tunnel or attachment | Like dynamic routes; withdrawn when the session goes down |

```bash
# Static route to an appliance VM, only for VMs tagged "egress-fw"
gcloud compute routes create to-onprem-via-fw --network=prod-vpc \
  --destination-range=172.16.0.0/12 --next-hop-instance=fw-a \
  --next-hop-instance-zone=europe-west1-b --priority=800 --tags=egress-fw
# Cloud Router and a BGP peer on an HA VPN tunnel
gcloud compute routers create cr-euw1 --network=prod-vpc \
  --region=europe-west1 --asn=65010
gcloud compute routers add-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=onprem-a --interface=if-tunnel0 \
  --peer-ip-address=169.254.10.2 --peer-asn=65001
```

| Requirement | Choice |
| --- | --- |
| HA VPN or Interconnect | Dynamic routing with Cloud Router (HA VPN and VLAN attachments require BGP) |
| On-premises device can't run BGP | Classic VPN with static routes (HA VPN requires BGP) |
| Send all internet egress through a firewall VM | Static `0.0.0.0/0` to the appliance (or its internal load balancer) with a better priority than the default route, possibly tag-scoped |
| Automatic failover when a link fails | Dynamic routes: withdrawn when BGP goes down; static routes to a stopped VM are skipped, but a static route to a running but broken appliance is not |

> **Exam trap.** A static route can't take precedence over a subnet route, whatever its priority: traffic to another subnet of the same VPC always uses the subnet route. Only policy-based routes are evaluated before subnet routes.

<!-- section: dynamic-routing-mode | objectives: 2.2.2 -->
## Regional or global dynamic routing

The **dynamic routing mode** is a network setting:

| Mode | Behavior |
| --- | --- |
| **Regional** (default) | Each region uses only the routes learned by Cloud Routers in that region; Cloud Routers advertise only the subnets of their region |
| **Global** | Each region also receives the best paths learned in other regions; Cloud Routers advertise the subnets of all regions |

```bash
gcloud compute networks update prod-vpc --bgp-routing-mode=global
```

Under global mode, next hops from other regions get an **inter-region cost** added to their MED-derived ranking, so a VM prefers its own region's links at equal advertised priority and falls back to another region when they disappear.

The network also has a **best path selection mode**:

| | Legacy (default for new networks) | Standard |
| --- | --- | --- |
| AS path length | Considered only within one Cloud Router BGP task | Considered across all Cloud Routers of the network; AS path prepending influences Google Cloud's choice |
| MED comparison | Per Cloud Router logic | `bgpAlwaysCompareMed`: compare always, or only within routes from the same neighbor ASN |
| Inter-region cost | Always added in global mode | Configurable with `bgpInterRegionCost` (`ADD_COST_TO_MED` or default) |

| Requirement | Choice |
| --- | --- |
| VMs in `asia-east1` must use the Interconnect in `europe-west1` (no local link) | Global dynamic routing |
| Each region must use only its local VPN, never cross regions | Regional dynamic routing |
| On-premises prepends the AS path on its backup link and Google Cloud must honor it | Standard best path selection |
| A second region's attachments must serve as backup for the first region's VMs | Global mode; the inter-region cost already makes them less preferred |

> **Exam trap.** With regional dynamic routing, a Cloud Router in `us-east4` neither advertises `europe-west1` subnets to on-premises nor gives `europe-west1` VMs the on-premises routes. "Only the subnets of one region are reachable from the data center" is the routing mode, not a firewall rule.

<!-- section: tags-and-priority | objectives: 2.2.3 -->
## Network tags and priority

Static routes can apply to every instance, or only to instances with one of the route's **network tags**. Policy-based routes can also be tag-scoped. Subnet and dynamic routes are never tag-scoped.

**Priority** ranges from 0 (highest) to 65535 (lowest); the default for new static routes is 1000. Among routes for the **same, most specific** destination, the lower priority value wins; at equal priority and category, traffic is spread by ECMP (five-tuple hash when ports are available).

Typical design: different egress paths per workload group.

```bash
gcloud compute routes create web-egress-fw --network=prod-vpc \
  --destination-range=0.0.0.0/0 --next-hop-ilb=fw-ilb-fr \
  --next-hop-ilb-region=europe-west1 --priority=500 --tags=web
gcloud compute routes create batch-egress-direct --network=prod-vpc \
  --destination-range=0.0.0.0/0 --next-hop-gateway=default-internet-gateway \
  --priority=600 --tags=batch
```

Evaluation for one packet: keep only routes that apply to the VM (untagged routes plus routes whose tags match), choose the most specific prefix, discard routes with unusable next hops, keep the lowest priority value, then apply the next-hop preference categories and ECMP.

| Symptom | Cause |
| --- | --- |
| The tagged route is ignored by a new VM | The VM lacks the network tag (tags are case-sensitive, set on the instance) |
| A `/0` route with priority 100 doesn't catch traffic to `10.20.0.0/16` | A more specific route wins regardless of priority |
| Tag-based route doesn't reach the peered network | Tagged static routes aren't exchanged over peering |
| Two equal routes to two appliances share traffic | ECMP; to make one primary, give the backup a higher priority value |

> **Exam trap.** Priority is compared only between routes of the same destination length. A `10.0.0.0/8` route at priority 0 loses to a `10.1.0.0/16` route at priority 65535 for a packet to `10.1.2.3`.

<!-- section: priority-global-routing | objectives: 2.2.4 -->
## Route priorities with global dynamic routing and policy-based routing

On-premises routers influence which link Google Cloud uses with **MED**; Cloud Router turns the received MED into the dynamic route's priority. Google Cloud influences which link on-premises uses with the **advertised route priority** that Cloud Router sends as MED.

| Direction | Control | Lower value wins |
| --- | --- | --- |
| Google Cloud to on-premises | MED sent by on-premises (or custom learned route priority) | Yes |
| On-premises to Google Cloud | `--advertised-route-priority` on the BGP peer (sent as MED), or AS path prepending on-premises | Yes |
| Across regions in global mode | Inter-region cost added for remote next hops | Local links preferred at equal MED |

```bash
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=onprem-a --advertised-route-priority=100
gcloud compute routers update-bgp-peer cr-use4 --region=us-east4 \
  --peer-name=onprem-b --advertised-route-priority=1000
```

How the categories combine for one destination (simplified order):

1. Special routing paths (for example health check and Google Front End ranges).
2. **Policy-based routes** by priority; a match sends the packet to its ILB next hop, unless the route uses `DEFAULT_ROUTING` to skip policy routing.
3. Subnet routes.
4. PSC endpoints for global Google APIs.
5. Most specific static or dynamic route; then local routes over NCC dynamic routes over peering routes; then lowest priority; then next-hop category: static instance or Classic VPN, then dynamic, then static ILB, then default internet gateway.

| Scenario | Outcome |
| --- | --- |
| Static route (any priority, even 65535) and dynamic route, same prefix | The static route: dynamic routes are programmed at an internal priority (65536 and above) lower than any static route |
| Dynamic route learned in another region at the same MED as a local one, global mode | The local one (inter-region cost) |
| Policy-based route matching source `10.10.0.0/20` to an appliance, and a subnet route for the destination | The policy-based route |

> **Exam trap.** To make an HA VPN a backup for Interconnect in both directions, set a worse advertised priority on the VPN BGP sessions (on-premises to Google Cloud) **and** have on-premises send a higher MED over the VPN (Google Cloud to on-premises). Changing only one side gives asymmetric routing.

<!-- section: ilb-next-hop | objectives: 2.2.5 -->
## Internal passthrough Network Load Balancer as next hop

A static route can point to an **internal passthrough Network Load Balancer**, which spreads matching traffic across a group of appliance VMs (firewalls, NAT, IDS) and removes failed ones through health checks.

Requirements:

- The backends are appliance VMs with **IP forwarding** enabled (`--can-ip-forward` at creation) that route or translate traffic.
- The next hop is the load balancer's forwarding rule, given by name and region (`--next-hop-ilb`, `--next-hop-ilb-region`) or by its IP address; the IP must belong to an internal passthrough forwarding rule in the route's network or a peered network, otherwise the route is disregarded.
- The forwarding rule usually uses all ports (`--ports=ALL`) so every protocol is forwarded.
- Without **global access** on the forwarding rule, VMs in other regions can't use it and their packets are dropped.
- Firewall rules must allow the health check range (`35.191.0.0/16`) and the forwarded traffic to the appliances.

```bash
gcloud compute forwarding-rules create fw-ilb-fr --region=europe-west1 \
  --load-balancing-scheme=INTERNAL --network=prod-vpc --subnet=fw-euw1 \
  --ip-protocol=TCP --ports=ALL --backend-service=fw-bes --allow-global-access
gcloud compute routes create default-via-fw --network=prod-vpc \
  --destination-range=0.0.0.0/0 --next-hop-ilb=fw-ilb-fr \
  --next-hop-ilb-region=europe-west1 --priority=900
```

Behavior to know:

- Session affinity and symmetric hashing keep both directions of a flow on the same appliance when a load balancer is used for both directions (for example two internal load balancers in two VPCs on each side of multi-NIC appliances).
- A static route with an ILB next hop can be exported over peering with custom route export.
- Several routes to next-hop load balancers for the same destination and priority aren't ECMP: Google Cloud picks one, with no consistency guarantee.
- Traffic to Google APIs, including Private Google Access, must not go through an ILB next hop: route it to the default internet gateway.
- If every backend fails, the route stays in effect and traffic is still sent to the backends.
- The route doesn't override subnet routes; inspecting traffic between subnets of one VPC needs policy-based routes.

| Requirement | Choice |
| --- | --- |
| Highly available egress firewalls in a VPC | Static default route to an internal passthrough NLB with appliance backends |
| Firewalls in one region must serve VMs in all regions | Global access on the forwarding rule |
| Inspect traffic between two subnets of the same VPC | Policy-based route to the ILB |
| Route to an Application Load Balancer | Not possible: only internal passthrough Network Load Balancers can be next hops |

> **Exam trap.** If the appliance VMs drop traffic without failing the health check, the route keeps sending to them. Health checks must test the forwarding function (or the appliance must fail the health check when its data plane fails).

<!-- section: custom-route-exchange | objectives: 2.2.6 -->
## Custom route import and export over peering and NCC

**VPC Network Peering**:

| Route | Exchanged |
| --- | --- |
| Subnet routes (private IPv4) | Always |
| PUPI subnet routes | Export on by default; import must be enabled |
| Static and dynamic routes | Only with `--export-custom-routes` on the sender and `--import-custom-routes` on the receiver |
| Static routes with tags, policy-based routes | Never |
| Routes with the default internet gateway next hop | Never |

```bash
gcloud compute networks peerings update hub-to-spoke \
  --network=hub-vpc --export-custom-routes
gcloud compute networks peerings list-routes hub-to-spoke --network=hub-vpc \
  --region=europe-west1 --direction=OUTGOING
```

Imported peering routes are used only when no local route or NCC dynamic route exists for the destination. A peered network that imports dynamic routes from a hub with regional dynamic routing receives them only in the hub's Cloud Router region.

**Network Connectivity Center**:

| Spoke type | Exports to the hub | Imports |
| --- | --- | --- |
| VPC spoke | Subnet routes (IPv4 and IPv6), filtered by **include** and **exclude export ranges** | Subnet routes of other VPC spokes, dynamic routes from hybrid spokes |
| Hybrid spoke (HA VPN, VLAN attachment, router appliance) | Dynamic routes learned by Cloud Router | VPC spoke subnet routes, advertised by Cloud Router to the peer; with site-to-site data transfer, other hybrid spokes' routes |

```bash
gcloud network-connectivity spokes linked-vpc-network create spoke-dev \
  --hub=corp-hub --global --vpc-network=projects/dev-prj/global/networks/dev-vpc \
  --exclude-export-ranges=10.50.8.0/21
```

VPC spokes don't exchange static routes; VPC Network Peering between two VPC spokes of the same hub isn't allowed (except in documented cases such as star edge spokes); IPv6 dynamic route import into VPC spokes is in Preview.

| Requirement | Choice |
| --- | --- |
| Spokes must learn on-premises routes from the hub's VPN without NCC | Hub exports custom routes, spokes import |
| One spoke's lab subnet must stay invisible to the others in NCC | Exclude export range on that VPC spoke |
| Peered network receives a tagged static route | Impossible: remove the tags or use another design |

> **Exam trap.** Enabling `--import-custom-routes` on the spoke has no effect until the hub also enables `--export-custom-routes` on its side of the same peering.

<!-- section: policy-based-routing | objectives: 2.2.7 -->
## Configuring policy-based routes

Policy-based routes choose a next hop from the packet's **source** and **destination** ranges and protocol, not only the destination. Their next hop is an **internal passthrough Network Load Balancer** (by IP address), or `DEFAULT_ROUTING` to skip policy routing.

```bash
gcloud network-connectivity policy-based-routes create pbr-inspect \
  --network=projects/net-prj/global/networks/prod-vpc \
  --source-range=10.10.0.0/20 --destination-range=10.20.0.0/20 \
  --ip-protocol=ALL --protocol-version=IPV4 \
  --next-hop-ilb-ip=10.30.0.10 --priority=100 --tags=pci
gcloud network-connectivity policy-based-routes create pbr-skip-fw \
  --network=projects/net-prj/global/networks/prod-vpc \
  --source-range=10.30.0.0/24 --destination-range=0.0.0.0/0 \
  --ip-protocol=ALL --protocol-version=IPV4 \
  --next-hop-other-routes=DEFAULT_ROUTING --priority=10
```

| Property | Detail |
| --- | --- |
| Scope | All VMs, VLAN attachments and Cloud VPN tunnels of the network (default), VMs with network tags, or the Cloud Interconnect VLAN attachments of a region (attachments must use Dataplane v2) |
| Matching and changes | Protocol, source and destination ranges, no ports; can't be updated (delete and re-create) |
| Evaluation | Before subnet, static and dynamic routes; highest priority (lowest value) first; give each route a unique priority |
| Exchange | Never exchanged over peering or NCC |
| Loop avoidance | Keep the appliances out of the route's scope: network tags carried only by the workloads, and a higher-priority `DEFAULT_ROUTING` route for sources that must bypass inspection (such as the appliances' own subnet) |

| Requirement | Choice |
| --- | --- |
| Inspect traffic from on-premises entering through Interconnect before it reaches workloads | Policy-based route scoped to the VLAN attachments, next hop the firewall ILB |
| Only PCI workloads' traffic to other subnets goes through the IDS | Tag-scoped policy-based route with source and destination ranges |
| Route by destination only to an appliance | A static route is enough (unless the destination is a subnet of the same VPC) |

> **Exam trap.** A policy-based route that also applies to the appliances sends their traffic back to the load balancer in a loop. The fix is in the routes, not the firewall: exclude the appliances with network tags, or add a higher-priority policy-based route with `DEFAULT_ROUTING` for the sources that must bypass it.

<!-- section: key-points -->
## Key points

- Subnet routes beat static and dynamic routes; only policy-based routes are evaluated before them.
- Most specific prefix first, then lowest priority value, then next-hop category, then ECMP.
- Regional dynamic routing keeps routes in the Cloud Router's region; global mode shares them with an inter-region cost; standard best path selection honors AS path across Cloud Routers.
- MED from on-premises sets Google Cloud's choice; `--advertised-route-priority` sets on-premises' choice.
- ILB next hops need IP-forwarding appliances, health checks that reflect forwarding, and global access for other regions.
- Peering custom routes need export plus import; tagged static routes and policy-based routes never cross.
- NCC VPC spokes export subnet routes with include and exclude filters; no static route exchange.
- Policy-based routes match source and destination, next hop an internal passthrough NLB or `DEFAULT_ROUTING`.
