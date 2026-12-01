A VPC design fixes how many networks exist and who owns them, how they reach each other, which addresses they use, whether they span regions, which packet size they carry and where third-party appliances sit in the path. These choices are hard to undo: a subnet can't shrink, an MTU change needs VM restarts and an overlapping range blocks peering forever. Exam questions give an organization, its teams and environments, its ranges and its constraints, and ask for the design that meets them with the least operational overhead.

<!-- section: vpc-type-quantity | objectives: 1.2.1 -->
## Standalone VPC or Shared VPC, and how many

A VPC network is a global resource of one project. Two administration models exist:

| Model | When to choose it |
| --- | --- |
| **Standalone VPC** per project | A small organization, a single team, a sandbox, or a workload that must be fully isolated with its own administrators |
| **Shared VPC** | Many projects in one organization; a central network team controls subnets, routes, firewall rules and hybrid links while application teams keep their own projects, billing and IAM |

In Shared VPC, a **host project** holds the network; **service projects** are attached and create their resources in the shared subnets. A service project attaches to **one** host project only (a fixed limit), and a host project can't be a service project. An organization has up to 100 host projects by default.

How many networks:

| Requirement | Design |
| --- | --- |
| Separate production and non-production with different administrators and firewall baselines | One Shared VPC host project per environment (for example `net-host-prod`, `net-host-nonprod`) |
| A team must not see or reach other environments at all | A separate VPC (and host project), not just separate subnets: routes inside one VPC connect every subnet |
| Same environment, several applications | One Shared VPC with subnets per application or team and subnet-level Network User grants |
| Regulated workload with its own perimeter | Dedicated host project inside its VPC Service Controls perimeter |
| Hybrid connectivity shared by many VPCs | Connect it once in a hub (a dedicated VPC or the Shared VPC host), then connect other VPCs through Network Connectivity Center |

Always use **custom mode** for production. Auto mode creates one /20 per region from 10.128.0.0/9 and adds subnets when new regions open: the ranges collide with other auto mode networks, so two auto mode networks can't be peered or connected by Cloud VPN. An auto mode network can be converted to custom mode (one way only), which is required before adding IPv6 subnets.

```bash
gcloud compute networks create prod-vpc --subnet-mode=custom --bgp-routing-mode=global
gcloud compute shared-vpc enable net-host-prod
gcloud compute shared-vpc associated-projects add app-orders-prod --host-project=net-host-prod
```

> **Exam trap.** Separate subnets in one VPC don't isolate workloads: every subnet route is in the network's route table, so only firewall rules separate them. When the stem says "must not be able to route to", the answer is a separate VPC network, not another subnet.

<!-- section: interconnect-networks | objectives: 1.2.2 -->
## How networks interconnect

| Option | Transitive | Overlapping ranges | Typical use |
| --- | --- | --- | --- |
| VPC Network Peering | No | Not allowed between peered subnets | Two or a few networks, possibly in different organizations, full subnet route exchange, lowest latency (no gateway) |
| Network Connectivity Center, VPC spokes | Yes, through the hub | Not allowed (use export filters or Private NAT) | Many VPCs any-to-any or hub-and-spoke, together with hybrid spokes |
| Private Service Connect | Not needed (one service, one endpoint) | Allowed | Publish one service to many consumers, partners or tenants |
| HA VPN between VPCs | Yes for dynamic routes learned through Cloud Router | Not allowed on routed ranges | Encrypted link, or connecting networks with route control through BGP |
| Multi-NIC appliance | Through the appliance | Each NIC in a different network | Inspection between networks |

**VPC Network Peering** facts tested:

- Subnet routes (private IPv4 and IPv6) are always exchanged. Privately used public IPv4 subnet routes are exported by default but must be explicitly imported (`--import-subnet-routes-with-public-ip`).
- Static and dynamic routes are exchanged only with `--export-custom-routes` on one side and `--import-custom-routes` on the other. Static routes that use network tags are never exchanged, and neither are policy-based routes.
- Peering is non-transitive: if A peers with B and B with C, A can't reach C through B.
- Both sides must create the peering; it becomes `ACTIVE` when both exist.
- Each side keeps its own firewall rules and administration.

```bash
gcloud compute networks peerings create prod-to-shared \
  --network=prod-vpc --peer-project=shared-svc-prj --peer-network=shared-vpc \
  --export-custom-routes --import-custom-routes
```

**Network Connectivity Center** uses a global **hub** and **spokes**. A preset topology is chosen when the hub is created and can't be changed afterwards:

| Topology | Behavior | Use |
| --- | --- | --- |
| Mesh (default) | All spokes in one group reach each other | Flat any-to-any connectivity between VPCs and hybrid sites |
| Star | **Center** spokes reach everyone; **edge** spokes reach only center spokes, never other edge spokes | Shared services or a transit VPC in the center, isolated business units or tenants at the edges |

VPC spokes can be in other projects and other organizations, and a Shared VPC can be a spoke. VPC spokes export subnet routes only (not static, dynamic, peering or policy-based routes), so the hub-side route table is predictable.

> **Exam tip.** "Five business units each have a VPC; they must reach a shared services VPC and on-premises but not each other" is an NCC **star** topology with the shared services VPC and the hybrid spokes in the center group. A chain of peerings fails because peering is not transitive, and a full mesh fails the isolation requirement.

<!-- section: ipam | objectives: 1.2.3 -->
## IP address management

Plan one enterprise address plan that covers on-premises, every cloud and every environment, with room for growth, and never overlaps where networks must route to each other.

Valid IPv4 subnet ranges in a VPC:

| Range type | Examples | Notes |
| --- | --- | --- |
| RFC 1918 | 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 | First choice |
| Other non-RFC 1918 private ranges | 100.64.0.0/10 (RFC 6598), 192.0.0.0/24, 198.18.0.0/15, 240.0.0.0/4 (Class E, not supported by some operating systems) | Extra space when RFC 1918 is exhausted, typically for GKE Pods |
| Privately used public IPv4 (PUPI) | A public range you don't own, used internally | Google doesn't advertise it to the internet; the internet copy of that range becomes unreachable from the VPC; peers must import it explicitly |
| Bring your own IP (BYOIP) | Your own public prefix | Used for external addresses so customers keep allowlisting your IPs after migration; can't overlap PUPI ranges in the same VPC |

Prohibited ranges include Google API public addresses, the Private Google Access VIPs 199.36.153.4/30 and 199.36.153.8/30, 0.0.0.0/8, 127.0.0.0/8, 169.254.0.0/16 and 224.0.0.0/4. Subnet sizes go from /29 (8 addresses) upwards, with /8 as the recommended maximum. Four addresses of each primary range are reserved (network, default gateway, second-to-last, broadcast); secondary ranges have none. A primary range can be **expanded, never shrunk or replaced**.

IPv6:

| Subnet type | Addresses | Use |
| --- | --- | --- |
| Internal IPv6 | ULA: the VPC receives a /48 inside fd20::/20, each subnet a /64 | Private IPv6 between workloads and hybrid networks |
| External IPv6 | GUA from Google (or BYOIP), a /64 per subnet | Internet-reachable IPv6 |

A subnet is IPv4-only, dual-stack or IPv6-only; it uses internal **or** external IPv6, not both, and the access type can't change. Each VM interface receives a /96. IPv6 subnets need a custom mode network.

Address space for managed services is part of the plan: the **private services access** allocated range (a /16 or more is common for several services), GKE Pod and Service secondary ranges, proxy-only subnets for Envoy-based load balancers, Private Service Connect NAT subnets for producers and `PRIVATE_NAT` subnets.

**Private NAT** solves overlaps without renumbering: it translates source addresses of VMs, GKE nodes and serverless endpoints to addresses of a `PRIVATE_NAT` subnet when they reach other NCC VPC spokes or on-premises and other clouds through Cloud VPN or Cloud Interconnect (Hybrid NAT). Overlapping source subnets can then reach non-overlapping destinations. It is outbound only (no unsolicited inbound), TCP and UDP only, and doesn't apply to destinations reached through VPC Network Peering.

**IPAM automation** uses **internal ranges** (Network Connectivity Center resources) to reserve and allocate blocks centrally:

| Setting | Values |
| --- | --- |
| Usage | `FOR_VPC` (default, subnets can use it), `EXTERNAL_TO_VPC` (reserve a range used on-premises or elsewhere so nobody creates a subnet in it), `FOR_MIGRATION` |
| Peering | `FOR_SELF` (default: only the parent VPC uses it), `FOR_PEER` (only peers use it), `NOT_SHARED` (parent and peers; for example an on-premises-only block with `EXTERNAL_TO_VPC`) |
| Allocation | Explicit CIDR, or automatic from a prefix length and target blocks (`RANDOM` by default, `FIRST_AVAILABLE`, `FIRST_SMALLEST_FITTING`…) |

A subnet must be explicitly associated with an internal range to use its addresses. Terraform pipelines that request "the next free /22" from an internal range replace spreadsheets.

> **Exam trap.** Subnets expand but never shrink. "The subnet is too large and overlaps a new on-premises range" means creating a new subnet and migrating workloads; there is no command to reduce the mask.

<!-- section: global-regional | objectives: 1.2.4 -->
## Global or regional network environments

A VPC network is global; subnets, Cloud Routers, Cloud NAT gateways, VLAN attachments and VPN gateways are regional. One VPC can therefore span every region with internal traffic carried on Google's backbone (inter-region traffic is billed).

| Requirement | Design |
| --- | --- |
| One flat network for workloads in several regions | One global VPC (or Shared VPC) with subnets per region |
| Hybrid routes learned in one region used everywhere | Dynamic routing mode **global** |
| Each region must keep its own exit to on-premises and fail independently | Cloud Routers and attachments in each region; global routing so a region can fail over to the other region's attachment |
| Data residency, workloads must stay in one region | Regional resources only: regional subnets, regional load balancers, regional network firewall policies, Standard Tier if internet egress cost matters |
| Limit the blast radius of configuration errors per geography | Separate VPCs (or host projects) per geography, connected through NCC |
| Internal clients in other regions reach a regional internal load balancer | Enable global access on the forwarding rule, or use a cross-region internal load balancer |

With global dynamic routing, a route learned in another region remains usable but is less preferred than a route learned in the client's own region with the same priority. This gives each region its local exit and a remote backup.

> **Exam trap.** "Single global VPC" doesn't mean single point of failure: the data plane is regional and distributed. Choose several VPCs for isolation, administration or residency reasons, not for availability.

<!-- section: mtu | objectives: 1.2.5 -->
## MTU sizing for the VPC

| Fact | Value |
| --- | --- |
| Default VPC MTU | 1,460 bytes |
| Allowed values | 1,300 to 8,896 bytes (1,500 and 8,896 are common) |
| Change on an existing network | Allowed, but every VM must be **stopped and started** to pick it up (a reboot from the guest isn't enough) |
| Linux public images | Learn the VPC MTU through DHCP option 26 |
| Windows public images | Keep 1,460 until changed manually in the guest |
| Fragmentation inside a VPC | None: oversized packets are dropped |

Choose the MTU from the workload and from the paths it uses:

| Workload | MTU |
| --- | --- |
| Default, internet-facing, Cloud VPN | 1,460 (Cloud VPN doesn't carry jumbo frames) |
| Migration from an on-premises 1,500-byte network, over Cloud Interconnect | 1,500 on the VPC and the same value on every VLAN attachment |
| HPC, storage replication, large transfers between VMs, Interconnect with jumbo frames | 8,896 |

Packets leaving the VPC (internet, Google APIs) between 1,300 and 1,600 bytes pass; larger ones are dropped with an ICMP "Fragmentation Needed" or "Packet Too Big" message. TCP adapts through MSS clamping on traffic leaving the VPC; UDP senders must size packets themselves. Path MTU discovery needs ingress firewall rules that allow ICMP (or ICMPv6) from the destinations. Peered networks deliver full-size packets only if both networks use the same MTU. On GKE, Autopilot Pods inherit the VPC MTU; Dataplane V2 inherits the node MTU while Calico uses 1,460.

> **Exam trap.** "SSH and small requests work, but large transfers between two peered VPCs stall" is an MTU mismatch, not a firewall or a route. Set both networks to the same MTU, then stop and start the VMs.

<!-- section: appliance-insertion | objectives: 1.2.6 -->
## Inserting third-party network appliances

A network virtual appliance (NVA: firewall, IDS, SD-WAN, proxy) is a VM that forwards packets that aren't addressed to it. It needs:

1. **IP forwarding** enabled at creation (`--can-ip-forward`).
2. One network interface per VPC it connects (each interface in a different VPC network).
3. Routes that send traffic to it, and firewall rules that allow traffic to and through it.

| Requirement | Routing design |
| --- | --- |
| Send all internet egress of a spoke VPC through the appliance | Static route `0.0.0.0/0` with the internal passthrough Network Load Balancer as next hop, priority better than the default internet route |
| Inspect only traffic of tagged VMs | Static route with network tags |
| Inspect traffic by source range or protocol (for example only traffic from a subnet to on-premises) | **Policy-based route** with the load balancer IP as next hop |
| Highly available appliances | Several appliance VMs in an instance group behind an **internal passthrough Network Load Balancer** used as next hop, with health checks; not a static route to one instance |
| Appliance that must exchange routes with Cloud Router by BGP | Router appliance spoke in Network Connectivity Center |
| Inspection by a Google-managed service instead of an NVA | Cloud NGFW Enterprise or Network Security Integration (chapters 62 and 65) |

```bash
gcloud compute routes create spoke-default-via-fw --network=spoke-vpc \
  --destination-range=0.0.0.0/0 --priority=900 \
  --next-hop-ilb=fw-ilb --next-hop-ilb-region=europe-west1
gcloud network-connectivity policy-based-routes create pbr-to-onprem \
  --network=projects/net-host-prod/global/networks/prod-vpc \
  --source-range=10.10.0.0/16 --destination-range=172.16.0.0/12 \
  --ip-protocol=ALL --protocol-version=IPV4 \
  --next-hop-ilb-ip=10.0.255.10 --priority=100
```

Policy-based routes:

- Match on source range, destination range and protocol (not on ports); one rule covers one direction, so return traffic needs its own rule.
- Their only next hop is an **internal passthrough Network Load Balancer** with a dedicated forwarding rule IP; backend VMs need IP forwarding.
- They are evaluated **before** subnet, static and dynamic routes (after special routing paths). A higher-priority route with `--next-hop-other-routes=DEFAULT_ROUTING` lets matching sources skip policy-based routing and continue with the normal routing order.
- They apply to all VMs, VLAN attachments and Cloud VPN tunnels of the network, to VMs with network tags, or to the VLAN attachments of a region (Dataplane v2 attachments only), never to one tunnel or attachment. They can't be updated: delete and re-create.
- They aren't exchanged over VPC Network Peering or through NCC, and they can't target Private Service Connect endpoints. They can disturb GKE control plane to node traffic if they match it.

Static routes to an internal load balancer next hop are exchanged over peering when custom routes are exported, which lets a transit VPC with appliances serve peered spokes for the routes they import.

> **Exam trap.** A plain static route can't override a subnet route: traffic between two subnets of the same VPC never follows a static route to an appliance. To inspect intra-VPC traffic, use a policy-based route (evaluated before subnet routes) or put the workloads in separate VPCs on each side of the appliance.

<!-- section: key-points -->
## Key points

- Shared VPC for many projects in one organization with central network control; one host project per environment; a service project attaches to one host only.
- Custom mode always; auto mode ranges collide and block peering and VPN.
- Peering is non-transitive and refuses overlaps; NCC gives transitive mesh or star (fixed at hub creation); PSC tolerates overlaps.
- PUPI must be imported explicitly by peers; Private NAT handles overlaps toward NCC spokes and hybrid networks, outbound only.
- Internal ranges automate IPAM; `EXTERNAL_TO_VPC` reserves on-premises blocks.
- VPC is global, its connectivity resources regional; global dynamic routing lets regions use each other's hybrid routes.
- VPC MTU 1,460 by default, 1,300 to 8,896 allowed; change requires stopping VMs; peered networks need the same MTU.
- Appliances: IP forwarding, internal passthrough Network Load Balancer as next hop, policy-based routes to match by source and to beat subnet routes.
