Before any subnet is created, a network engineer fixes the architecture: which Network Service Tier carries internet traffic, how the design survives a zone or a region failure, where names are resolved, which load balancer fronts each workload, how much address space GKE will need, who may change what, how workloads reach managed services and which quotas will bite first. Exam questions in this area describe a workload and its constraints and ask for the design choice; the wrong options are valid Google Cloud features that fail one stated requirement.

<!-- section: network-tiers | objectives: 1.1.1 -->
## Premium and Standard Tier

Network Service Tiers decide how internet traffic travels between users and your resources.

| | Premium Tier | Standard Tier |
| --- | --- | --- |
| Inbound path | Enters Google's network at the point of presence closest to the user | Enters through a point of presence near the region of the IP address |
| Outbound path | Stays on Google's network and leaves where it minimizes distance on Google's network | Leaves Google's network near the region, then crosses the internet |
| External IP addresses | Global and regional | Regional IPv4 only (Standard Tier global IPs and regional IPv6 are in Preview) |
| Global external Application Load Balancer, global external proxy Network Load Balancer | Supported | Not supported |
| Regional external load balancers, VMs, Cloud NAT | Supported | Supported |
| Cloud VPN gateways, Cloud CDN | Supported | Not supported |
| SLA (network) | 99.99 % | 99.9 % |
| Price per GB | Higher | Lower; 200 GB per month per region free |

Premium is the default. The tier is set at the project level and can be overridden per resource (forwarding rule, VM, instance template). A Standard Tier address can't be converted to Premium: you reserve a new Premium address. Internal traffic between VMs always uses Google's network whatever the tier.

```bash
gcloud compute project-info update --default-network-tier=STANDARD
gcloud compute addresses create web-eu-ip --region=europe-west1 --network-tier=STANDARD
```

> **Exam trap.** "Reduce egress cost for a single-region, latency-tolerant workload" is Standard Tier. As soon as the stem needs one global anycast IP, Cloud CDN, a global load balancer or Cloud VPN, Standard Tier is excluded. Standard Tier is also not a backup path for Premium during an outage.

<!-- section: ha-dr-scale | objectives: 1.1.2 -->
## High availability, failover, disaster recovery and scale

Design each layer so that a failure of one zone, one region or one link leaves a working path:

| Failure to survive | Network design |
| --- | --- |
| A zone | Regional managed instance groups or GKE regional clusters behind a regional or global load balancer with health checks |
| A region | Backends in two regions behind a global external Application Load Balancer (or cross-region internal Application Load Balancer for internal clients); Cloud DNS failover or geolocation routing policies with health checks for regional endpoints |
| A hybrid link | Redundant links in separate edge availability domains, HA VPN with two tunnels, Cloud Routers in two regions and **global dynamic routing** so every region can use the surviving path |
| An appliance | Several appliance VMs behind an internal passthrough Network Load Balancer used as a route next hop, with health checks |
| A backend overload | Autoscaling instance groups; capacity settings (balancing mode, maximum rate or utilization) on backend services; Cloud CDN to offload cacheable content |

Failover options inside a load balancer: the internal passthrough Network Load Balancer and the regional external passthrough Network Load Balancer support **failover backends** (a standby instance group used when healthy primary VMs fall under a ratio). Global load balancers send traffic to the closest healthy backend and spill over to the next region when a backend is unhealthy or full.

For hybrid disaster recovery across regions, the routing mode is the deciding setting. With **regional** dynamic routing (the default), routes learned by a Cloud Router are installed only in its region: if the only surviving attachment is in another region, VMs lose on-premises connectivity. With **global** dynamic routing, every region learns the routes, and each region prefers the routes learned in its own region when priorities are otherwise equal.

```bash
gcloud compute networks update prod-vpc --bgp-routing-mode=global
```

> **Exam tip.** Availability numbers are design facts. HA VPN gives 99.99 % only with one tunnel on each gateway interface. Dedicated Interconnect gives 99.99 % with four connections, two in each of two metros; two connections in one metro in different edge availability domains give 99.9 %. Chapter 13 details these topologies.

<!-- section: dns-topology | objectives: 1.1.3 -->
## DNS topology with on-premises and Cloud DNS

Cloud DNS gives every VPC network a resolver at the metadata server address `169.254.169.254` (the internal DNS server of the VM). The design decides which side is authoritative for which names and how queries cross.

| Requirement | Cloud DNS feature |
| --- | --- |
| Names visible only to selected VPC networks | Private zone authorized for those networks |
| VMs resolve on-premises names (`corp.example.com`) | Outbound **forwarding zone** targeting the on-premises DNS servers |
| On-premises hosts resolve Google Cloud private zones | Inbound **server policy**: creates inbound forwarder addresses in each subnet region; on-premises resolvers forward to them over VPN or Interconnect |
| Many spoke VPCs use the zones of one central "DNS hub" VPC | **DNS peering zones** in each spoke targeting the hub VPC (DNS peering doesn't need VPC Network Peering) |
| One zone used by networks in several projects | Cross-project binding: a private zone in one project authorized for a network in another project |
| Override or block answers for selected names | Response policies |
| Return different answers by region or health | Routing policies (geolocation, weighted round robin, failover) |

Forwarded queries from Cloud DNS to on-premises come from **35.199.192.0/19**: on-premises firewalls must allow it, and on-premises routers need a route back to it, so Cloud Router advertises 35.199.192.0/19 to on-premises with a custom route advertisement when the targets are reached over VPN or Interconnect.

The recommended hybrid pattern is a hub: one VPC connected to on-premises holds the forwarding zones and the inbound server policy; other VPCs reach it with DNS peering. DNS peering is transitive through at most one intermediate network (three VPC networks in a chain), so the simplest design has every spoke peer directly with the hub.

> **Exam trap.** A forwarding zone sends queries **out** of Google Cloud; an inbound server policy lets queries come **in**. "On-premises servers can't resolve names of the private zone" is fixed with an inbound server policy, not with another forwarding zone. Chapter 14 configures hybrid DNS in detail.

<!-- section: load-balancer-choice | objectives: 1.1.4 -->
## Choosing a load balancer

Three questions select the load balancer: the protocol, where the clients are, and where the backends are.

| Traffic | Clients | Backends | Load balancer |
| --- | --- | --- | --- |
| HTTP(S) | Internet | Several regions | Global external Application Load Balancer (Premium Tier) |
| HTTP(S) | Internet | One region, regional compliance or Standard Tier | Regional external Application Load Balancer |
| HTTP(S) | Internal | One region | Regional internal Application Load Balancer |
| HTTP(S) | Internal | Several regions | Cross-region internal Application Load Balancer |
| TCP, optional SSL offload | Internet | Several regions | Global external proxy Network Load Balancer |
| TCP | Internet | One region | Regional external proxy Network Load Balancer |
| TCP, no SSL offload | Internal | One or several regions | Regional or cross-region internal proxy Network Load Balancer |
| TCP, UDP, ESP, GRE, ICMP, or client IP must be preserved | Internet | One region | Regional external passthrough Network Load Balancer |
| TCP, UDP, ICMP, SCTP, ESP, AH, GRE | Internal | One region | Internal passthrough Network Load Balancer |

Design facts behind the table:

- **Proxy** load balancers terminate the client connection and open a new one to the backend: the backend sees a proxy address (the client IP is passed in `X-Forwarded-For` for HTTP). **Passthrough** load balancers forward the packets unchanged and backends reply directly to the client.
- Only external load balancers are global. Internal multi-region designs use the **cross-region** internal load balancers, which have regional internal IP addresses in each region.
- Regional internal load balancers accept clients from their region only, unless **global access** is enabled on the forwarding rule.
- Envoy-based load balancers (regional and cross-region internal and regional external Application and proxy Network Load Balancers) need a **proxy-only subnet** in each region where they run.
- Internal load balancers always use Premium Tier.
- The global external Application Load Balancer is the one that combines Cloud CDN, Cloud Armor at the edge, Google-managed certificates and backend buckets.

> **Exam trap.** "The application must log the real client IP for a TCP service" excludes the proxy Network Load Balancers unless PROXY protocol is acceptable; the regional external passthrough Network Load Balancer keeps the client IP. The global external passthrough Network Load Balancer is Preview: never the answer.

<!-- section: gke-planning | objectives: 1.1.5 -->
## Planning GKE networking

GKE clusters are VPC-native: nodes take addresses from the subnet's primary range, Pods from a secondary range, Services from another secondary range (or a Google-managed range). Size them before creating the subnet, because the maximum Pods per node can't be changed on an existing node pool.

| Maximum Pods per node | Pod range per node | Addresses per node |
| --- | --- | --- |
| 8 | /28 | 16 |
| 9 to 16 | /27 | 32 |
| 17 to 32 | /26 | 64 |
| 33 to 64 | /25 | 128 |
| 65 to 128 (default 110) | /24 | 256 |
| 129 to 256 | /23 | 512 |
| 257 to 512 | /22 | 1,024 |

The number of nodes the Pod range supports is 2 to the power of (per-node prefix length minus Pod range prefix length). With the default 110 Pods per node, a /21 Pod range gives 2^(24−21) = 8 nodes; with 8 Pods per node, the same /21 gives 2^(28−21) = 128 nodes. Lowering the maximum Pods per node is the cheapest way to fit more nodes in a scarce range. Standard clusters accept up to 512 Pods per node; Autopilot chooses the value itself (8 to 256). When a range is exhausted, add Pod ranges with **discontiguous multi-Pod CIDR** rather than recreating the cluster. A subnet can have up to 170 secondary ranges.

Control plane access, now called network isolation:

| Choice | Effect |
| --- | --- |
| DNS-based endpoint | Access through a DNS name authorized by IAM; recommended; protected by VPC Service Controls when `container.googleapis.com` is in the perimeter |
| IP-based endpoints | An external and an internal endpoint, or the internal one only; restrict with **authorized networks** (up to 100 CIDR ranges) |
| Private nodes | Nodes have internal IP addresses only; they need Cloud NAT to reach the internet |

> **Exam tip.** Address plans for GKE are about the Pod range, not the node range. A stem that says "the cluster can't add nodes although the subnet has free addresses" points to an exhausted Pod secondary range. Chapters 15, 24 and 25 configure GKE networking.

<!-- section: iam-roles | objectives: 1.1.6 -->
## IAM roles for network designs

Separate network administration from application teams and grant each role on the narrowest resource.

| Task | Role | Where to grant it |
| --- | --- | --- |
| Enable Shared VPC, attach service projects | Shared VPC Admin (`roles/compute.xpnAdmin`) | Organization or folder |
| Create VMs, GKE nodes or load balancers in a shared subnet | Compute Network User (`roles/compute.networkUser`) | Host project, or only the needed subnets (least privilege) |
| Create and manage networks, subnets, routes, Cloud Router, load balancers | Compute Network Admin (`roles/compute.networkAdmin`) | Host or network project; it doesn't manage firewall rules or SSL certificates |
| Manage firewall rules and SSL certificates | Compute Security Admin (`roles/compute.securityAdmin`) | Project holding the rules |
| Create and manage load balancers and their components only | Compute Load Balancer Admin (`roles/compute.loadBalancerAdmin`) | Project of the load balancer |
| Let a load balancer in one project use backend services of another project (cross-project service referencing) | Compute Load Balancer Services User (`roles/compute.loadBalancerServiceUser`) | Project or backend service owning the backends |
| Manage hierarchical firewall policies | Compute Organization Firewall Policy Admin (`roles/compute.orgFirewallPolicyAdmin`) | Organization or folder |
| Read network configuration | Compute Network Viewer (`roles/compute.networkViewer`) | As needed |
| Manage DNS zones | DNS Administrator (`roles/dns.admin`) | Project of the zones |

In Shared VPC, the host project owns the network, the firewall rules and the hybrid connectivity; service projects own their instances and load balancers. A service project admin creating an internal load balancer in a shared subnet needs Network User on that subnet; the network team keeps Network Admin and Security Admin in the host project.

```bash
gcloud compute networks subnets add-iam-policy-binding app-eu \
  --project=net-host-prod --region=europe-west1 \
  --member=group:orders-devs@example.com --role=roles/compute.networkUser
```

> **Exam trap.** Compute Network Admin can't create firewall rules: a stem where the network team "must also manage firewall rules" needs Compute Security Admin as well. And Network User granted on the whole host project gives access to every subnet: "only the subnets of their environment" means a subnet-level grant.

<!-- section: managed-services | objectives: 1.1.7 -->
## Connectivity to managed services

| Service to reach | Option | Design consequence |
| --- | --- | --- |
| Cloud SQL, Memorystore, AlloyDB, Filestore and other services built on the Service Networking API | **Private services access** | You allocate an internal range in your VPC; Google creates a VPC Network Peering with the producer network. Peering is non-transitive: on-premises reaches the service only if you export custom routes and advertise the allocated range from Cloud Router |
| A service published by Google, a partner or another team | **Private Service Connect endpoint** | One internal IP in your subnet; the producer's ranges may overlap yours; consumer and producer administered separately |
| Google APIs on an internal IP | PSC endpoint for Google APIs (`all-apis` or `vpc-sc` bundle) | Reachable from on-premises through VPN or Interconnect when the endpoint IP is advertised |
| A managed service instance deployed for you | Service connection policies | The producer creates the PSC endpoint automatically in the allowed subnet |
| A VPC from Cloud Run, Cloud Run functions or App Engine standard | **Direct VPC egress** (preferred), or a Serverless VPC Access connector when Direct VPC egress isn't an option | Direct VPC egress takes addresses from a subnet; a connector runs instances in its own /28 subnet and adds cost |

> **Exam trap.** Private services access and Private Service Connect are both "private", but only PSC tolerates overlapping ranges and avoids peering limits. "Several VPCs with overlapping ranges must reach the same managed database" points to PSC, where the service supports it.

<!-- section: quotas-limits | objectives: 1.1.8 -->
## Planning for quotas and limits

**Quotas** can usually be raised (Cloud Quotas page in the console, or a support case when the edit option is missing). **Limits** are fixed by the system and generally can't be raised. Plan for both when you choose the number of VPCs and the address plan.

| Item | Type | Value or behavior |
| --- | --- | --- |
| Primary IPv4 range per subnet | Limit | 1 |
| Secondary IPv4 ranges per subnet | Limit | 170 |
| Alias IP ranges per network interface | Limit | 150 |
| Network interfaces of a VM in one VPC network | Limit | 1; the total number of interfaces depends on the machine type |
| VPC MTU | Limit | 1,300 to 8,896 bytes |
| Shared VPC host projects a service project can attach to | Limit | 1 |
| Shared VPC host projects per organization | Quota | 100 (raised through a support case) |
| Instances per VPC network, subnet ranges per network, static routes per network, peerings per network | Quotas per network | Visible and adjustable on the Quotas page |
| Peering group | Effective limits | Some per-network quotas apply to the whole group of peered networks (subnet ranges, static routes and dynamic routes per region counted across the peering group; the former per-group instance and alias IP quotas are now enforced per network) |

Monitor quota usage with Cloud Monitoring (metric `serviceruntime.googleapis.com/quota/allocation/usage`) and alert before a deployment fails.

> **Exam tip.** Peering-group effective limits are a classic reason to prefer Network Connectivity Center or Private Service Connect when many VPCs must connect: a large peering mesh hits limits computed across all peered networks, not only your own.

<!-- section: key-points -->
## Key points

- Premium Tier is the default and the only tier for global IPs, global load balancers, Cloud VPN and Cloud CDN; Standard Tier is regional and cheaper.
- Survive a region failure with global or cross-region load balancers, Cloud DNS routing policies and global dynamic routing for hybrid links.
- DNS: forwarding zones go out, inbound server policies come in, DNS peering shares a hub's zones; on-premises must allow 35.199.192.0/19.
- Choose the load balancer by protocol, client location and backend scope; passthrough keeps the client IP; Envoy-based load balancers need a proxy-only subnet.
- GKE Pod range size depends on maximum Pods per node: 110 Pods means a /24 per node.
- Shared VPC Admin at organization or folder, Network User per subnet, Security Admin for firewall rules.
- Private services access peers with the producer; PSC uses one endpoint and tolerates overlapping ranges; Direct VPC egress is preferred for serverless.
- Quotas can be raised, limits can't; peering groups share effective limits.
