Network Connectivity Center (NCC) is a hub that exchanges routes between spokes. Chapter 23 covered VPC spokes; this chapter covers **hybrid spokes**, which bring HA VPN tunnels, VLAN attachments and router appliances into the hub, **site-to-site data transfer**, which uses Google's backbone as a WAN between your sites, and **router appliances**, which let third-party appliances (SD-WAN, virtual routers) peer with Cloud Router. The exam also asks you to diagnose why traffic doesn't go through a middle network: VPC Network Peering is not transitive, regional dynamic routing hides routes, and Cloud Router doesn't advertise peered subnets. NCC is often the fix.

<!-- section: hybrid-spokes | objectives: 4.4.1 -->
## Creating hybrid spokes

A hybrid spoke wraps one or more connectivity resources of **one type**:

| Spoke type | Backing resources | IP versions |
| --- | --- | --- |
| VPN spoke | HA VPN tunnels | IPv4; IPv6 in Preview |
| VLAN attachment spoke | Dedicated, Partner, Cross-Cloud and Partner Cross-Cloud Interconnect VLAN attachments | IPv4; IPv6 in Preview |
| Router appliance spoke | Compute Engine VMs running a BGP-capable appliance image | IPv4 only |

Rules to know:

- One spoke can reference several resources of the same type, never a mix (no tunnels and attachments together).
- All resources of a spoke are in the same VPC network; a hybrid spoke is in the **same project as the hub**.
- **Classic VPN tunnels aren't supported**, and spoke resources can't be in a legacy network.
- Each spoke's resources need a Cloud Router with BGP; hybrid spoke routes are treated as dynamic routes.
- Peers on the same spoke use the same ASN; different spokes use different ASNs. BGP communities aren't supported.

```bash
gcloud network-connectivity hubs create corp-hub --description="Corporate WAN"
gcloud network-connectivity spokes linked-vpn-tunnels create spoke-paris-vpn \
  --hub=corp-hub --region=europe-west1 \
  --vpn-tunnels=paris-tun0,paris-tun1
gcloud network-connectivity spokes linked-interconnect-attachments create spoke-fra-ic \
  --hub=corp-hub --region=europe-west3 \
  --interconnect-attachments=fra-att-z1,fra-att-z2 \
  --include-import-ranges=ALL_IPV4_RANGES
```

Route exchange in a hub with VPC and hybrid spokes:

| From | To | What moves |
| --- | --- | --- |
| VPC spoke | Hybrid spokes | Subnet routes (filtered by the VPC spoke's export ranges) that fall inside the hybrid spoke's **include import ranges**, which are empty by default; the hybrid spoke's Cloud Router re-advertises them to the peer |
| Hybrid spoke | VPC spokes | Dynamic routes learned from the peer; VPC spokes import them |
| Hybrid spoke | Other hybrid spokes | Only with **site-to-site data transfer** |

> **Exam trap.** A new hybrid spoke imports **no** hub subnet ranges by default (empty include import ranges, without site-to-site data transfer): on-premises then doesn't learn the other VPC spokes' subnets. Set `--include-import-ranges` on the hybrid spoke.

This gives **site-to-cloud** connectivity: a data center connected by one HA VPN spoke reaches every VPC spoke of the hub, without a VPN per VPC and without peering.

| Requirement | Choice |
| --- | --- |
| One Interconnect must serve 12 VPC networks in several projects | VLAN attachment spoke in the transit VPC plus a VPC spoke for each network |
| Add an existing Classic VPN to the hub | Not possible: migrate to HA VPN |
| Combine the site's HA VPN backup and Interconnect in one spoke | Not possible: one spoke per resource type |

> **Exam trap.** Adding a hybrid spoke doesn't create connectivity by itself: the Cloud Router on that tunnel or attachment must have an up BGP session. A spoke whose BGP session is down contributes no routes.

<!-- section: site-to-site | objectives: 4.4.2 -->
## Site-to-site data transfer

**Site-to-site data transfer** lets two external sites (data centers, branches, other clouds) exchange traffic through Google's network. Each site connects with a hybrid spoke that has data transfer enabled; the hub gives full mesh between those spokes.

| Requirement | Detail |
| --- | --- |
| Location | Only in supported locations (a published list of regions) |
| Single VPC network | All connectivity resources of spokes with data transfer are in one VPC network |
| Several regions | The VPC network uses **global** dynamic routing |
| High availability | Every connectivity resource uses an HA configuration (HA VPN with two tunnels, redundant attachments, two appliances) |
| ASNs | Follow the site-to-site ASN requirements (distinct per spoke) |
| Prefixes | Advertise a prefix only inside the hub or only outside it, never both |

```bash
gcloud network-connectivity spokes linked-vpn-tunnels create spoke-lyon-vpn \
  --hub=corp-hub --region=europe-west1 \
  --vpn-tunnels=lyon-tun0,lyon-tun1 --site-to-site-data-transfer
```

Behavior:

- Hybrid spokes re-advertise dynamic routes imported from the other data-transfer spokes, so site A learns site B's prefixes from its own Cloud Router.
- For duplicate advertisements of the same prefix at the same priority, preference is **VLAN attachments, then Cloud VPN, then router appliances**; within one type, ECMP.
- Traffic between sites is **best effort**: no bandwidth or latency guarantee.
- Cloud Router **custom learned routes aren't honored** and aren't propagated to other sites.
- Changing a Cloud Router base priority doesn't change site-to-site re-advertisement; use BGP route policies.

| Requirement | Choice |
| --- | --- |
| Branches in Europe and Asia must reach each other over Google's backbone | Hybrid spokes in the closest supported regions, data transfer enabled, global dynamic routing |
| Two data centers each have HA VPN to the same VPC but can't reach each other | Enable site-to-site data transfer on both spokes (in supported locations) |
| Inter-site traffic needs a guaranteed latency SLA | Not NCC data transfer (best effort): a provider WAN |
| A spoke's resources are in a different VPC network from the others | Move them, or don't enable data transfer for that spoke |

> **Exam trap.** Two HA VPN connections terminating in the same VPC network don't exchange routes with each other by default: Cloud Router advertises subnets, not routes learned from other peers. Without NCC site-to-site data transfer, Google Cloud isn't a transit between your sites.

<!-- section: router-appliances | objectives: 4.4.3 -->
## Router appliances

A **router appliance** is a Compute Engine VM running a third-party image (an NCC partner image such as an SD-WAN appliance, or a custom image) that peers with Cloud Router over BGP. It has no API of its own: you use Compute Engine and Cloud Router resources and attach the VM as a spoke. A router appliance requires NCC: a standalone VM can't peer with Cloud Router.

Build order:

1. Create the appliance VMs (IP forwarding enabled so they route traffic), in at least **two zones** for a 99.99 % VM SLA (99.5 % for one VM).
2. Create a Cloud Router in the **region of the subnet** of the appliance's peering interface.
3. Create the router appliance spoke with the VMs and their IP addresses.
4. Add two **redundant Cloud Router interfaces** in that subnet, with internal RFC 1918 addresses.
5. Add BGP sessions from each Cloud Router interface to each appliance, and configure the matching sessions on the appliances.

```bash
gcloud network-connectivity spokes linked-router-appliances create spoke-sdwan \
  --hub=corp-hub --region=europe-west1 \
  --router-appliance=instance=projects/net-prj/zones/europe-west1-b/instances/sdwan-a,ip=10.20.0.10 \
  --router-appliance=instance=projects/net-prj/zones/europe-west1-c/instances/sdwan-b,ip=10.20.0.11
gcloud compute routers add-interface cr-sdwan --region=europe-west1 \
  --interface-name=ra-if0 --subnetwork=sdwan-subnet --ip-address=10.20.0.20
gcloud compute routers add-interface cr-sdwan --region=europe-west1 \
  --interface-name=ra-if1 --subnetwork=sdwan-subnet --ip-address=10.20.0.21 \
  --redundant-interface=ra-if0
gcloud compute routers add-bgp-peer cr-sdwan --region=europe-west1 \
  --peer-name=sdwan-a-if0 --interface=ra-if0 --peer-ip-address=10.20.0.10 \
  --peer-asn=65100 --instance=sdwan-a --instance-zone=europe-west1-b
```

| Property | Detail |
| --- | --- |
| Use cases | SD-WAN into Google Cloud, site-to-site over Google's network, connecting VPC networks through an appliance, linking other clouds |
| Shared VPC | Supported only when the appliance is in the **host project** |
| Multi-NIC appliances | Each interface peers with Cloud Routers in its own subnet's network |
| ECMP | Several appliances advertising the same prefix with the same MED share traffic |
| Path choice on one Cloud Router | Shortest AS path first, then MED |
| Limits | IPv4 only; BFD isn't supported on router appliance sessions |

| Requirement | Choice |
| --- | --- |
| Hundreds of branches on an existing SD-WAN must reach Google Cloud and each other | Router appliance spokes running the SD-WAN image, with data transfer |
| Appliances in a Shared VPC service project | Not supported: deploy in the host project |
| Fail over between appliances quickly and evenly | Two appliances in two zones, each peered with both redundant Cloud Router interfaces |
| Mix router appliances and VLAN attachments for the same prefixes | Avoid: VLAN attachments are preferred and traffic becomes unbalanced |

> **Exam trap.** Each appliance needs BGP sessions to **both** redundant Cloud Router interfaces. With one interface only, Cloud Router maintenance on that interface drops the appliance's routes.

<!-- section: transitivity | objectives: 4.4.4 -->
## Solving transitivity issues

Most "A reaches B, B reaches C, but A can't reach C" questions have one of these causes:

| Symptom | Cause | Fix |
| --- | --- | --- |
| VPC A peers with B, B peers with C; A can't reach C | VPC Network Peering is **non-transitive** | Peer A with C directly, or make A, B, C VPC spokes of an NCC hub |
| On-premises reaches the VPN VPC but not a VPC peered with it | Cloud Router doesn't advertise peered subnets; the peer doesn't learn the on-premises routes | Custom advertisement of the peered ranges on Cloud Router **and** export custom routes from the VPN VPC, import in the peered VPC |
| On-premises can't reach a managed service using private services access | Same peering limits | Custom advertisement of the allocated range, export custom routes on the `servicenetworking` peering |
| VMs in another region can't reach on-premises | Regional dynamic routing | Global dynamic routing |
| Site A and site B can't communicate through Google Cloud | Cloud Router doesn't re-advertise learned routes | NCC hybrid spokes with site-to-site data transfer |
| Spoke VPCs peered with a transit VPC can't reach each other | Each peering is non-transitive, even if the transit VPC has a route | NCC VPC spokes, or appliances in the transit VPC with routes exported over peering |
| Two VPC networks with overlapping subnets must join the same hub | Overlapping subnet routes can't be exchanged | Exclude export ranges, renumber, or Private NAT |

```bash
# Peered VPC reachable from on-premises through the VPN VPC
gcloud compute networks peerings update vpn-to-app --network=vpn-vpc \
  --export-custom-routes
gcloud compute networks peerings update app-to-vpn --network=app-vpc \
  --import-custom-routes
gcloud compute routers update cr-euw1 --region=europe-west1 \
  --advertisement-mode=CUSTOM --set-advertisement-groups=ALL_SUBNETS \
  --add-advertisement-ranges=10.60.0.0/16
```

NCC as the general fix:

| Path | Transitive through NCC? |
| --- | --- |
| VPC spoke to VPC spoke | Yes (mesh or star topology) |
| VPC spoke to hybrid spoke | Yes |
| Hybrid spoke to hybrid spoke | Only with site-to-site data transfer |
| VPC spoke to a network peered with it (not a spoke) | No: peering rules apply |
| Classic VPN behind the hub | No: unsupported as a spoke |

> **Exam trap.** Exporting custom routes on the peering isn't enough: the return path also matters. On-premises must learn the peered VPC's ranges through **custom advertisement**, or replies leave the peered VPC with no route back.

<!-- section: key-points -->
## Key points

- Hybrid spokes: HA VPN tunnels, VLAN attachments (including Cross-Cloud) or router appliances; one type per spoke, same VPC, same project as the hub; no Classic VPN.
- VPC spokes learn hybrid dynamic routes; hybrid spokes re-advertise VPC spoke subnets.
- Site-to-site data transfer: supported locations, one VPC network, global routing across regions, HA resources, best effort; VLAN attachments preferred over VPN over appliances.
- Router appliance: BGP-capable VM attached as a spoke, two zones, two redundant Cloud Router interfaces, host project in Shared VPC, IPv4 only.
- Peering is non-transitive; peered ranges need custom advertisement plus custom route export and import.
- NCC gives transitivity between VPC spokes and between VPC and hybrid spokes; between sites only with data transfer.
