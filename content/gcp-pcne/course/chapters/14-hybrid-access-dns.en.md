Once a data center is connected to Google Cloud by HA VPN or Cloud Interconnect, the design questions move up a layer: which VPC networks on-premises hosts can reach through that link, how they reach Google APIs without the internet, how they reach managed services that live in Google-owned producer networks, how addresses are planned so nothing overlaps, and how names resolve in both directions. Exam stems give a hub, several spokes, a connection and a symptom ("on-premises can reach the hub but not the Cloud SQL instance", "queries from the data center time out"); the answer is usually a route advertisement, a topology change or a DNS policy.

<!-- section: multi-vpc-access | objectives: 1.3.5 -->
## Reaching several VPC networks from on-premises

A Cloud Router learns on-premises prefixes and advertises VPC prefixes over one VPN tunnel or VLAN attachment. By default it advertises only the subnets of **its own VPC network** (all regions with global dynamic routing, its region only with regional dynamic routing). Reaching other VPC networks is a topology decision.

| Topology | How on-premises reaches the other VPCs | What to configure | Limits |
| --- | --- | --- | --- |
| **Shared VPC** | Every workload sits in one host-project VPC network; the hybrid link terminates there | Nothing beyond the hybrid link: service projects use the host network's subnets | One network, one administrative domain; isolation between teams relies on firewall rules and IAM, not on routing |
| **Hub VPC with VPC Network Peering to spokes** | Hybrid link in the hub; spokes peered to the hub | Hub peering: `--export-custom-routes` (dynamic routes learned from on-premises go to spokes). Spoke peering: `--import-custom-routes`. Cloud Router in the hub: **custom route advertisement** of the spoke subnet ranges | Peering is non-transitive: spokes never reach each other through the hub; peering group quotas apply |
| **Network Connectivity Center hub** | VLAN attachments or HA VPN tunnels as **hybrid spokes**, VPC networks as **VPC spokes** | Hybrid spokes export dynamic routes to the hub; VPC spokes import them and export their subnet routes, which Cloud Router advertises to on-premises | Static routes are not exchanged between VPC spokes; auto mode VPCs can't be VPC spokes |
| **One hybrid link per VPC** | Separate tunnels or attachments and Cloud Routers in each VPC | Per-VPC BGP sessions | Cost and operational overhead grow with each VPC |
| **Multi-NIC appliance VMs** | An appliance with one interface per VPC routes between them | Static routes or policy-based routes to the appliance | You manage the appliance, its HA and its throughput |

```bash
# Hub side: send learned on-premises routes to the spoke
gcloud compute networks peerings update hub-to-spoke-a \
  --network=hub-vpc --export-custom-routes
# Spoke side: accept them
gcloud compute networks peerings update spoke-a-to-hub \
  --network=spoke-a-vpc --import-custom-routes
# Hub Cloud Router: advertise the spoke ranges to on-premises
gcloud compute routers update cr-hub-euw1 --region=europe-west1 \
  --advertisement-mode=CUSTOM --set-advertisement-groups=ALL_SUBNETS \
  --set-advertisement-ranges=10.20.0.0/16,10.30.0.0/16
```

`ALL_SUBNETS` covers the hub's own subnets only; peered subnets must be listed as custom ranges, and Cloud Router doesn't advertise them by itself.

| Requirement | Choice |
| --- | --- |
| A few application teams, central network team, one place to manage firewall rules | Shared VPC with the hybrid link in the host project |
| Dozens of VPCs owned by different teams, all must reach on-premises and some must reach each other | NCC hub with VPC spokes and hybrid spokes (mesh, or star to isolate spokes) |
| Existing hub-and-spoke peering, on-premises can't reach the spokes | Export/import custom routes on the peerings and add the spoke ranges to the hub Cloud Router's custom advertisement |
| Spoke A must reach spoke B through the hub | Not possible with peering alone: peer A and B directly, use NCC, or route through an appliance |

> **Exam trap.** Custom route export on the peering only gives the **spoke** a route to on-premises. The return path also needs on-premises to learn the spoke's range, which happens only when the hub's Cloud Router advertises it in custom mode. "Packets from on-premises reach the hub but not the spoke" is the missing custom advertisement.

<!-- section: private-google-apis | objectives: 1.3.6 -->
## Google APIs privately from on-premises

On-premises hosts can call Google APIs (Cloud Storage, BigQuery, Vertex AI, Artifact Registry and others) over the hybrid link instead of the internet. Two designs exist.

**Private Google Access for on-premises hosts** uses Google's special virtual IP ranges:

| Domain | IPv4 range | IPv6 range | Reaches |
| --- | --- | --- | --- |
| `private.googleapis.com` | `199.36.153.8/30` | `2600:2d00:0002:2000::/56` | Most Google APIs and services, including those not supported by VPC Service Controls |
| `restricted.googleapis.com` | `199.36.153.4/30` | `2600:2d00:0002:1000::/56` | Only APIs supported by VPC Service Controls; blocks the others, which helps prevent data exfiltration |

Configuration steps:

1. In the VPC, keep a route to the chosen range with the **default internet gateway** as next hop (the default route does this; add a static route if the default route was removed or replaced).
2. On the Cloud Router, use **custom route advertisement** to advertise the range (the IPv6 range only on IPv6-enabled BGP sessions).
3. On-premises, route the range to the tunnels or VLAN attachments. Responses return only when the tunnel or attachment is in the region where the request entered.
4. DNS: a zone for `googleapis.com` with an A record for `private.googleapis.com` (or `restricted.googleapis.com`) pointing to the four addresses of its range, and a CNAME `*.googleapis.com` pointing to that name. Other domains (`*.pkg.dev`, `*.gcr.io`, `*.run.app`, `*.gke.goog`...) need their own zones built the same way. With Cloud DNS, create an **inbound server policy** and have on-premises resolvers forward to the inbound entry point in the same region as the link.

Limits: HTTP-based protocols over TCP only; `private.googleapis.com` doesn't serve Google Workspace web applications; never mix addresses of the two ranges; VPC firewall rules don't filter traffic arriving over tunnels or attachments, so on-premises firewalls must allow the ranges.

**A Private Service Connect endpoint for Google APIs** is a global internal IP address that you choose in the VPC, mapped to a bundle:

| Bundle | Reaches |
| --- | --- |
| `all-apis` | Most Google APIs, like `private.googleapis.com` |
| `vpc-sc` | Only APIs supported by VPC Service Controls, like `restricted.googleapis.com` |

```bash
gcloud compute addresses create psc-apis-ip --global \
  --purpose=PRIVATE_SERVICE_CONNECT --addresses=10.255.255.10 --network=hub-vpc
gcloud compute forwarding-rules create pscapis --global \
  --network=hub-vpc --address=psc-apis-ip --target-google-apis-bundle=all-apis
```

Service Directory then creates a `p.googleapis.com` private zone with names such as `storage-pscapis.p.googleapis.com`. Clients that must keep the default names need a private zone (for example `googleapis.com`) with an A record to the endpoint IP and a wildcard CNAME. On-premises reaches the endpoint when Cloud Router advertises the endpoint address and DNS queries are forwarded to an inbound entry point in the same region as the link. Endpoints are **not reachable from peered VPC networks**, can't be updated (delete and recreate), and don't answer ping (test with `curl -v ENDPOINT_IP/generate_204`). Creating them needs Compute Network Admin; the DNS part needs DNS Administrator and Service Directory Editor.

| Requirement | Choice |
| --- | --- |
| Data center calls Vertex AI and Cloud Storage APIs without internet, standard design | Private Google Access for on-premises hosts with `private.googleapis.com` |
| Same, and exfiltration must be blocked with a VPC Service Controls perimeter | `restricted.googleapis.com`, or a PSC endpoint with the `vpc-sc` bundle |
| The security team forbids routing `199.36.153.0/24`-style public ranges on-premises; APIs must use an internal address of the company plan | PSC endpoint for Google APIs |
| Several endpoints for different traffic paths, monitoring per endpoint | PSC endpoints (several can exist in a VPC) |

> **Exam trap.** Enabling Private Google Access on a subnet does nothing for on-premises hosts: that flag concerns VMs without external IPs in that subnet. On-premises access needs the advertised VIP range (or PSC endpoint), the on-premises route and the DNS records.

<!-- section: managed-services-access | objectives: 1.3.7 -->
## Managed services through private services access and Private Service Connect

Google-managed services are published from **producer** VPC networks. A consumer reaches them by one of two mechanisms.

| | Private services access (PSA) | Private Service Connect (PSC) endpoint or interface |
| --- | --- | --- |
| Mechanism | An allocated internal range in your VPC plus a VPC Network Peering (`servicenetworking-googleapis-com`) to the producer | A forwarding rule with an internal IP in **your** subnet, pointing to the producer's service attachment |
| Services | Cloud SQL, AlloyDB, Memorystore, Filestore and other Service Networking services | Cloud SQL, AlloyDB, Memorystore, Vertex AI and other supported services, plus third-party and your own published services |
| IP planning | Reserve a block (a /16 is common) for all producers; it must not overlap anything in the VPC or on-premises | One IP per endpoint from an existing subnet; producer ranges can overlap yours |
| On-premises access | Peering is non-transitive: export custom routes on the `servicenetworking` peering **and** advertise the allocated range from Cloud Router | Advertise the subnet that holds the endpoint (already in `ALL_SUBNETS`) |
| Other VPCs | Not through a hub's peering (no transitive peering) | Each consumer VPC can create its own endpoint |
| Direction | Bidirectional network connectivity | Consumer to producer only (endpoint); producer to consumer through a PSC interface |

```bash
gcloud compute addresses create google-managed-services-hub --global \
  --purpose=VPC_PEERING --prefix-length=16 --network=hub-vpc
gcloud services vpc-peerings connect --service=servicenetworking.googleapis.com \
  --ranges=google-managed-services-hub --network=hub-vpc
gcloud compute networks peerings update servicenetworking-googleapis-com \
  --network=hub-vpc --export-custom-routes
gcloud compute routers update cr-hub-euw1 --region=europe-west1 \
  --advertisement-mode=CUSTOM --set-advertisement-groups=ALL_SUBNETS \
  --add-advertisement-ranges=10.100.0.0/16
```

| Requirement | Choice |
| --- | --- |
| On-premises can't reach a Cloud SQL private IP that VMs reach | Export custom routes on the service networking peering, advertise the PSA range from Cloud Router |
| Producer ranges must not consume a large block of the company plan; many consumer VPCs | PSC endpoints |
| Consumer VPCs overlap each other and still use the same service | PSC (no peering, no route exchange) |
| PSA range exhausted | Allocate an additional range and add it to the service networking connection |

> **Exam tip.** "The managed service must be reachable from on-premises and from two other VPC networks, with no new peering" points to PSC endpoints in each network rather than private services access, because a PSA peering can't be reached transitively.

<!-- section: ip-address-planning | objectives: 1.3.8 -->
## IP address space across on-premises and cloud

Rules for a hybrid plan:

- One plan for on-premises, every cloud and every VPC; reserve a summarizable block per environment and region so Cloud Router can advertise and on-premises can filter a few aggregates.
- Keep room for what consumes addresses outside subnets: PSA allocated ranges, GKE Pod and Service ranges, proxy-only subnets, PSC NAT subnets, Private NAT subnets.
- Any overlap between a VPC subnet and an on-premises prefix breaks routing: a subnet route always wins over a dynamic route for the same or a covered destination, and dynamic routes that conflict with a subnet route aren't created.
- Overlaps between VPCs prevent peering and NCC VPC spokes from exchanging those ranges.

**Internal ranges** (Network Connectivity Center) put the plan in Google Cloud: an internal range can reserve a block for future use, mark a block as used outside the VPC (for example on-premises) so no subnet is created on it, or allocate the next free block of a given prefix length automatically. For a block used only on-premises, the documented combination is usage `EXTERNAL_TO_VPC` with peering `NOT_SHARED`; `FOR_SELF` (the default) reserves a block for the VPC itself, and `FOR_PEER` donates it to peered networks.

```bash
gcloud network-connectivity internal-ranges create onprem-par \
  --network=hub-vpc --ip-cidr-range=10.0.0.0/12 \
  --usage=external-to-vpc --peering=not-shared
gcloud network-connectivity internal-ranges create apps-pool \
  --network=hub-vpc --ip-cidr-range=10.64.0.0/14 \
  --usage=for-vpc --peering=for-self
```

When overlaps already exist, the options are:

| Situation | Answer |
| --- | --- |
| Overlapping VMs must open connections to on-premises or to other NCC spokes | **Private NAT**: a gateway of type `PRIVATE` on a Cloud Router translates the source to addresses of a subnet with purpose `PRIVATE_NAT`. NCC spokes and **Hybrid NAT** (destinations learned over Cloud VPN or Cloud Interconnect) |
| On-premises must open connections to the overlapping workload | Private NAT doesn't help (outbound only): publish the workload with PSC, or renumber |
| Overlap with a peered VPC | Private NAT doesn't support peering destinations: use NCC or PSC, or renumber |
| Running out of RFC 1918 space for GKE Pods | Non-RFC 1918 ranges such as `100.64.0.0/10` or PUPI, not advertised to on-premises |

Private NAT supports TCP and UDP only, can't be resized once its subnet is created, and a VM still reaches only **non-overlapping** subnets of the connected network: it hides the source, not the destination.

> **Exam trap.** Private NAT solves "our overlapping VPC must call a service on-premises". It doesn't solve "on-premises must call our overlapping VPC", because unsolicited inbound connections are never translated.

<!-- section: hybrid-dns | objectives: 1.3.9 -->
## Hybrid DNS topology

Cloud DNS resolves for a VPC network through its metadata server resolver. Four building blocks make it hybrid:

| Need | Building block | Notes |
| --- | --- | --- |
| VMs resolve `corp.example.com` hosted on-premises | **Forwarding zone** with on-premises name servers as targets | Queries leave from `35.199.192.0/19`: on-premises firewalls must allow it and Cloud Router must advertise it (custom advertisement) when the targets are private addresses reached over VPN or Interconnect |
| On-premises resolves `gcp.example.com` private zones | **Inbound server policy**: an inbound forwarder address in each subnet region | On-premises resolvers forward to the entry point in the region of the tunnel or attachment; queries see the private zones, internal names and peered zones of that VPC |
| Many VPCs share the same zones and the same forwarding | **DNS peering** zones from each spoke to a DNS hub VPC | Unidirectional; resolution follows the hub (producer) network's order; outbound forwarding doesn't traverse VPC Network Peering, so only the hub forwards to on-premises |
| A service project team owns its zone inside a Shared VPC | **Cross-project binding**: a private zone created in the service project and bound to the host project's network by its URL | Needs `dns.networks.bindPrivateDNSZone` on the network's project and `dns.managedZones.create` on the zone's project; both projects in the same organization |

Recommended topology (Google's hybrid DNS reference):

1. One **DNS hub** VPC (often the one that holds the hybrid links) with the forwarding zone for the on-premises domain and the inbound server policy.
2. Each spoke VPC has DNS peering zones to the hub for the on-premises domain; the hub has DNS peering zones to each spoke for the spoke's own zone.
3. On-premises forwards the cloud domain to the hub's inbound forwarder addresses, or delegates it with NS records.
4. Distinct domains for cloud and on-premises (`gcp.example.com` and `corp.example.com`); the same domain in both places is an anti-pattern.

```bash
gcloud dns managed-zones create corp-fwd --visibility=private \
  --dns-name=corp.example.com. --networks=hub-vpc \
  --forwarding-targets=10.0.0.53,10.0.1.53 --description="To on-premises"
gcloud dns policies create hub-inbound --networks=hub-vpc \
  --enable-inbound-forwarding --description="On-premises to Cloud DNS"
gcloud dns managed-zones create corp-peer --visibility=private \
  --dns-name=corp.example.com. --networks=spoke-a-vpc \
  --target-network=hub-vpc --target-project=net-hub-prj --description="Peer to hub"
```

| Requirement | Choice |
| --- | --- |
| Keep resolving Compute Engine internal names and forward only one domain | Forwarding zone (not an alternative name server policy) |
| All DNS traffic must be logged and filtered by on-premises resolvers | Outbound server policy with **alternative name servers** |
| Ten spoke VPCs need the on-premises domain | DNS peering to the hub, not ten forwarding zones |
| Shared VPC: zones belong in the host project, but one team must manage its own | Cross-project binding |
| Managing DNS peering zones needs rights on the target network | DNS Peer role (`roles/dns.peer`) on the producer project |

> **Exam trap.** Forwarding from one Google Cloud VPC to another with a forwarding zone that targets an inbound forwarder address is unsupported: between VPC networks, use DNS peering. Forwarding zones and inbound policies are for the boundary with on-premises or another cloud.

<!-- section: key-points -->
## Key points

- Cloud Router advertises only its own VPC's subnets by default: peered spoke ranges, PSA ranges, PSC endpoints, `35.199.192.0/19` and Google API VIPs need custom advertisements.
- Hub-and-spoke peering to on-premises: export custom routes on the hub, import on the spoke, advertise the spoke range; spokes never transit the hub to each other.
- `private.googleapis.com` (`199.36.153.8/30`) reaches most APIs; `restricted.googleapis.com` (`199.36.153.4/30`) only VPC Service Controls APIs; PSC endpoints for Google APIs give your own internal IP, not reachable from peered VPCs.
- PSA is a peering: on-premises needs exported custom routes plus the advertised range. PSC endpoints avoid peering and tolerate overlaps.
- Plan one non-overlapping address space; internal ranges reserve and allocate blocks; Private NAT fixes outbound-only overlaps to NCC spokes and hybrid networks.
- Hybrid DNS: forwarding zone out, inbound server policy in, DNS peering between VPCs, cross-project binding for service-project zones in a Shared VPC.
