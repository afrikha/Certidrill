Network Connectivity Center (NCC) replaces a web of VPC peerings with one global **hub** to which networks attach as **spokes**. Chapter 12 chose NCC at design time; this chapter configures it for VPC-to-VPC connectivity: which spoke type to create, which preset topology the hub gets, how overlapping networks join through Private NAT, how Private Service Connect endpoints become reachable from every spoke, how export filters keep ranges local, and how to find out why a spoke doesn't route. Exam stems give a hub, a few spokes with CIDR ranges and a symptom; the answer is usually a spoke type, a group, a filter or an acceptance step.

<!-- section: spoke-types | objectives: 2.3.1 -->
## Spoke types

A hub is a global resource; a spoke is attached to exactly one hub and is backed by one or more resources.

| Spoke type | Backing resource | What it exchanges | Typical use |
| --- | --- | --- | --- |
| **VPC spoke** | A VPC network (same or different project, even a different organization) | Exports its **subnet routes** (IPv4 and IPv6) subject to export filters; imports subnet routes of other VPC spokes and dynamic routes of hybrid spokes | Many VPCs reaching each other transitively |
| **Producer VPC spoke** | A service producer network already peered with a VPC spoke (private services access, Google Cloud NetApp Volumes) | Exports the producer's subnet routes, including subnets added later, to the hub | Make a managed service reached through peering available to every other spoke, not only to the peered consumer VPC |
| **Hybrid spoke** | HA VPN tunnels, Cloud Interconnect VLAN attachments (Dedicated, Partner, Cross-Cloud) or router appliance VMs | Exports dynamic routes learned by Cloud Router; imports hub subnet routes only within its include import ranges (empty by default), and Cloud Router advertises what it imports to the peer | On-premises and other clouds (chapter 44) |

Rules that decide exam answers:

- A **VPC spoke** exchanges subnet routes only. **Static routes are not exchanged**, and subnet routes imported from a peered network can't be re-exported to the hub.
- Two VPC spokes of the same hub **can't also be peered** with each other. Exceptions: a producer VPC spoke with its peered consumer spoke, and two spokes in the **edge** group of a star topology.
- **Auto mode** VPC networks can't be spokes. Converting to custom mode is allowed but one-way.
- A producer VPC spoke is created in the consumer's project by naming the **consumer VPC spoke** and the **peering connection**, not the producer network (which sits in a Google-owned project you can't access). The consumer network must already be an active VPC spoke. NCC doesn't connect the producer spoke to its own consumer (they keep using the peering) nor to other producer spokes.
- A hybrid spoke is in the same project as the hub, holds resources of one type only, and its tunnels or attachments belong to one spoke only.
- After removing a VPC network from a hub, wait at least **10 minutes** before attaching it to a different hub (no wait for the same hub).

```bash
# Consumer VPC already a spoke; publish its private services access producer (Cloud SQL) to the hub
gcloud network-connectivity spokes linked-producer-vpc-network create sql-producer \
  --hub=corp-hub --global \
  --network=projects/data-prj/global/networks/data-vpc \
  --peering=servicenetworking-googleapis-com
```

| Requirement | Spoke |
| --- | --- |
| Twelve application VPCs must reach each other without a peering mesh | VPC spokes |
| A Cloud SQL instance with a private IP in VPC A must be reachable from VPCs B and C, which are also spokes | Producer VPC spoke on VPC A's `servicenetworking-googleapis-com` peering |
| A data center connected through HA VPN must reach every VPC spoke | Hybrid spoke with the HA VPN tunnels |
| A partner network appliance must exchange BGP routes with Google | Router appliance (hybrid) spoke |

> **Exam trap.** Private services access uses VPC Network Peering, which is not transitive: VPCs that reach the consumer VPC through NCC don't reach the Cloud SQL instance until a **producer VPC spoke** exports the producer's ranges. Adding custom route export on the peering doesn't solve it for NCC spokes.

<!-- section: vpc-topologies | objectives: 2.3.2 -->
## Hub topologies and spoke groups

The topology is a **preset** chosen when the hub is created (`--preset-topology`); it **can't be changed** afterwards. Every spoke belongs to exactly one **group**, and each group has its own route table.

| Preset | Groups | Connectivity | Typical design |
| --- | --- | --- | --- |
| `mesh` (default) | `default` | Every spoke reaches every other spoke | Flat any-to-any between VPCs and hybrid sites |
| `star` | `center`, `edge` | Center spokes reach all spokes; edge spokes reach center spokes only; NCC blocks routes between edge spokes | Shared services, security or transit VPC in the center; business units, tenants or environments at the edge |
| `hybrid-inspection` | `prod`, `non-prod`, `services`, `gateways` | Built for NCC Gateway spokes that insert third-party Security Service Edge inspection | Cross-Cloud Network designs with SSE inspection (product-specific; not a generic isolation answer) |

Placement rules for a star hub:

- The `--group` flag is required for each spoke.
- A producer VPC spoke must be in the **same group** as its consumer VPC spoke.
- Hybrid spokes that use **site-to-site data transfer** must be in the center group; other hybrid spokes can be in either group.

```bash
gcloud network-connectivity hubs create corp-hub --preset-topology=star
gcloud network-connectivity spokes linked-vpc-network create shared-svc \
  --hub=corp-hub --global --group=center \
  --vpc-network=projects/net-prj/global/networks/shared-svc-vpc
gcloud network-connectivity spokes linked-vpc-network create bu-retail \
  --hub=corp-hub --global --group=edge \
  --vpc-network=projects/retail-prj/global/networks/retail-vpc
gcloud network-connectivity hubs groups list --hub=corp-hub
```

**Spoke acceptance.** A spoke from the hub's own project is accepted automatically. A VPC spoke from another project becomes a **spoke proposal** that the hub administrator accepts or rejects, unless the group is configured to auto-accept spokes from listed projects. Creating a cross-project spoke also requires the `networkconnectivity.groups.use` permission on the hub's group, granted by the hub administrator.

| Scenario | Topology answer |
| --- | --- |
| Dev, test and prod VPCs must all reach a shared tooling VPC and on-premises, but never each other | Star: tooling VPC and hybrid spokes in center, environments at the edge |
| 40 VPCs owned by one platform team, any-to-any | Mesh |
| An existing mesh hub must now isolate two tenants | Create a new hub with the star preset and move the spokes (topology can't be changed) |
| Business units in other organizations attach their VPCs; the network team must approve each one | Cross-project spokes with proposal review (no auto-accept) |

> **Exam tip.** "Hub and spokes" in a stem is not always NCC. A hub VPC peered with spokes gives the same picture but no spoke-to-spoke transit. When spokes must reach each other through the hub, the answer is NCC mesh; when they must reach only the hub, peering or an NCC star both work, and NCC star scales past peering-group limits.

<!-- section: private-nat-psc | objectives: 2.3.3 -->
## Private NAT and Private Service Connect propagation

**Private NAT for NCC spokes** lets a VPC whose ranges overlap with other spokes still talk to them. The overlapping subnets stay out of the hub (export filters), and their traffic toward the hub is translated to a non-overlapping `PRIVATE_NAT` subnet, which is exported instead.

Configuration order:

1. Create a subnet with `--purpose=PRIVATE_NAT` in the gateway's region. It must not overlap any subnet of the connected networks, can't be used by any other resource, and should be sized for about twice the ports needed per VM.
2. Create a Cloud Router (or reuse one) in that region.
3. Create a NAT gateway with `--type=PRIVATE`, listing the source subnets.
4. Create a NAT rule whose match expression selects traffic whose next hop is the hub, with the `PRIVATE_NAT` subnet as active source range.

```bash
gcloud compute networks subnets create pnat-euw1 --network=legacy-vpc \
  --region=europe-west1 --range=10.250.0.0/24 --purpose=PRIVATE_NAT
gcloud compute routers create pnat-rtr --network=legacy-vpc --region=europe-west1
gcloud compute routers nats create pnat-gw --router=pnat-rtr --region=europe-west1 \
  --type=PRIVATE --nat-custom-subnet-ip-ranges=app-subnet:ALL
gcloud compute routers nats rules create 100 --router=pnat-rtr --region=europe-west1 \
  --nat=pnat-gw \
  --match='nexthop.hub == "//networkconnectivity.googleapis.com/projects/net-prj/locations/global/hubs/corp-hub"' \
  --source-nat-active-ranges=pnat-euw1
```

Rule priorities go from 0 (highest) to 65000. For Hybrid NAT the match expression is `nexthop.is_hybrid`, and both can be combined with `||`. Dynamic port allocation is the default. Private NAT translates TCP and UDP only, works outbound only (connections must start from the translated side), doesn't support privately used public IPv4 ranges, and one gateway serves one VPC network, region and Cloud Router.

**Private Service Connect connection propagation** solves a different problem: PSC endpoints are not transitive between VPC spokes. When the hub has propagation enabled, NCC creates **propagated connections** so that an endpoint in one VPC spoke is reachable from the other VPC spokes through the hub route table.

| Setting or fact | Value |
| --- | --- |
| Enable | `--export-psc` on `hubs create` or `hubs update` |
| Endpoints covered | PSC endpoints for **published services** and regional Google APIs; endpoints created after the spoke joins are propagated too |
| Keep an endpoint local | Exclude its address or the PSC subnet with the spoke's export filters |
| Spoke types | VPC spokes only (producer VPC spokes don't support it) |
| Delay | Asynchronous, up to 24 hours |
| Not propagated | IPv6 connections, endpoints using privately used public IPv4 addresses |
| Reach on-premises through hybrid spokes | The hub needs exactly **one routing VPC** holding all hybrid spokes, and that routing VPC must itself be a VPC spoke |
| Limits | The producer's propagated connection limit on the service attachment; consumer quota per VPC network; producer quota on consumer forwarding rules |
| Global Google APIs endpoints (`--export-psc-global-google-apis`) | **Preview**: never the production answer |

```bash
gcloud network-connectivity hubs update corp-hub --export-psc
```

> **Exam trap.** Private NAT and PSC propagation conflict. Traffic from a subnet that uses Private NAT toward a propagated PSC endpoint is dropped, and a NAT gateway configured with `--nat-all-subnet-ip-ranges` breaks propagation for the whole spoke. Scope Private NAT to the overlapping subnets with `--nat-custom-subnet-ip-ranges`.

<!-- section: spoke-filters | objectives: 2.3.4 -->
## Export filters on VPC spokes

VPC spokes (and producer VPC spokes) control what they **export** to the hub; they don't filter what they import.

| Flag | Accepts | Default | Effect |
| --- | --- | --- | --- |
| `--include-export-ranges` | CIDRs or the keywords `ALL_PRIVATE_IPV4_RANGES`, `ALL_IPV4_RANGES`, `ALL_IPV6_RANGES` | `ALL_PRIVATE_IPV4_RANGES` | Only subnets inside these ranges are exported |
| `--exclude-export-ranges` | CIDRs only | Empty | Subnets inside these ranges are never exported |

Each list holds up to **16** unique, non-overlapping CIDRs. The export filters of a VPC spoke **can't be changed** after creation: delete and re-create the spoke to change them. A subnet is exported when it falls inside an include range and outside every exclude range; a subnet larger than a filter range that cuts through it is a configuration error (spoke or subnet creation fails). Because the default include keyword covers only private IPv4 ranges, subnets using privately used public IPv4 addresses and IPv6 subnets are **not exported** until the include list names them.

```bash
gcloud network-connectivity spokes linked-vpc-network create spoke-legacy \
  --hub=corp-hub --global \
  --vpc-network=projects/legacy-prj/global/networks/legacy-vpc \
  --include-export-ranges=ALL_PRIVATE_IPV4_RANGES \
  --exclude-export-ranges=10.0.0.0/16
```

| Requirement | Filter |
| --- | --- |
| The overlapping `10.0.0.0/16` of a legacy VPC must not reach the hub; its Private NAT subnet must | Exclude `10.0.0.0/16`; keep the `PRIVATE_NAT` subnet inside the include range |
| Export only the `10.64.0.0/12` production block of a spoke | Include `10.64.0.0/12` |
| A spoke uses PUPI ranges that other spokes must reach | Add the PUPI CIDR (or `ALL_IPV4_RANGES`) to the include list |
| A PSC endpoint subnet must stay local to its VPC | Exclude that subnet |
| Stay under the hub's subnet routes quota | Narrow the include list or add excludes |

Hybrid spokes have their own filters (up to 32 CIDRs per list): include and exclude **export** ranges (default include `ALL_IPV4_RANGES`) and include and exclude **import** ranges. Without site-to-site data transfer, the default include import range is **empty**, so a hybrid spoke imports no hub subnet ranges until you set `--include-import-ranges` (for example `ALL_IPV4_RANGES`; Google recommends an explicit list). Cloud Router custom advertisements on the BGP sessions still apply.

> **Exam trap.** Filters stop route **exchange**, not packets: firewall rules still decide what is allowed between spokes that do exchange routes. Conversely, a firewall rule can't make an excluded subnet reachable: without the route, traffic has nowhere to go.

<!-- section: ncc-troubleshooting | objectives: 2.3.5 -->
## Monitoring and troubleshooting Network Connectivity Center

Where to look:

| Tool | Shows |
| --- | --- |
| Hub route table (`hubs route-tables routes list`) | Every subnet and dynamic route the hub holds, with the spoke it comes from and its state |
| VPC route table (`gcloud compute routes list`, console VPC routes) | Routes actually programmed in a spoke VPC, with the hub as next hop |
| Spoke details (`spokes describe`, `hubs list-spokes`) | State (active or inactive, pending review or rejected), group, filters |
| PSC propagation status (`hubs query-status`) | Ready, Propagating, or an error such as producer or consumer quota exceeded |
| Connectivity Tests | VM-to-VM paths through the hub and non-Google-to-VPC paths; can't see on-premises routes or firewalls; doesn't support PSC propagation |
| Network Topology, Cloud Audit Logs, NCC metrics | Traffic between spokes, who changed a hub or spoke |

```bash
gcloud network-connectivity hubs route-tables routes list \
  --hub=corp-hub --route_table=default
gcloud network-connectivity spokes describe spoke-legacy --global
gcloud network-connectivity hubs describe corp-hub --format="value(exportPsc)"
```

Symptoms and fixes:

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Spoke created, no traffic, it's in another project | Proposal not accepted | Hub admin accepts the spoke |
| Spoke creation fails | VPC already peered with another spoke; subnets overlap with existing spokes or their peers; more than 16 filters; quota | Remove the peering, exclude or renumber the overlap, reduce filters, request quota |
| A subnet is missing from the hub route table | Excluded by a filter, or created in the last 5 to 10 minutes | Re-create the spoke with corrected filters, or wait for the refresh |
| Dynamic routes from on-premises reach only one region of a spoke | Routing VPC uses regional dynamic routing | Set the routing VPC's dynamic routing mode to global |
| Some on-premises prefixes randomly missing | Dynamic route quota per prefix per region exceeded: NCC drops every route for that prefix | Summarize advertisements or raise the quota |
| Hybrid spoke creation fails | The routing VPC is already a VPC spoke or tied to another hub | Use one routing VPC per hub, attached once |
| Hub subnets not advertised on-premises | Hybrid spoke include import ranges empty (default) or too narrow, VPC spoke export filter, or a BGP route policy on Cloud Router | Set include import ranges on the hybrid spoke, fix the filter or the route policy |
| Endpoint in a star edge spoke unreachable from another edge spoke | Topology works as designed | Move the endpoint to a center spoke |
| Cross-project spoke creation denied | Missing `networkconnectivity.groups.use` on the hub | Hub admin grants it |

> **Exam tip.** Read the troubleshooting stem for "another project". Same-project spokes are active immediately; a cross-project spoke that "shows in the hub but carries no traffic" is waiting for acceptance, not missing a firewall rule.

<!-- section: key-points -->
## Key points

- Spoke types: VPC spoke (subnet routes), producer VPC spoke (publishes a peered producer such as private services access), hybrid spoke (dynamic routes from HA VPN, VLAN attachments, router appliances).
- VPC spokes never exchange static routes; spokes of one hub can't be peered except producer/consumer pairs and star edge spokes; auto mode VPCs can't be spokes.
- Topology is fixed at hub creation: mesh (any-to-any), star (edge reaches center only), hybrid-inspection (NCC Gateway with SSE).
- Cross-project spokes are proposals until accepted, unless auto-accept is configured.
- Private NAT for NCC: `PRIVATE_NAT` subnet, gateway `--type=PRIVATE`, rule matching `nexthop.hub`; exclude the overlapping subnets from export; outbound TCP/UDP only.
- PSC propagation: `--export-psc` on the hub, VPC spokes only, up to 24 hours, one routing VPC that is also a spoke to reach on-premises; global Google APIs propagation is Preview.
- Export filters: include (default `ALL_PRIVATE_IPV4_RANGES`) and exclude, 16 CIDRs each; PUPI and IPv6 need explicit include.
- Troubleshoot with the hub route table, spoke state, `hubs query-status` and Connectivity Tests.
