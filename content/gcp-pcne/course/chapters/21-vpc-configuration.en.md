This chapter turns the VPC design into configuration: creating networks, subnets and firewall policies, peering networks, building a Shared VPC with the right IAM bindings, giving workloads access to Google APIs and managed services, expanding subnets that ran out of space, and protecting Google services with VPC Service Controls. Questions at this level show a `gcloud` command or a console setting and ask which one achieves the requirement, or why an existing configuration fails.

<!-- section: vpc-resources | objectives: 2.1.1 -->
## Creating VPC resources

| Resource | Key decisions | Command |
| --- | --- | --- |
| Network | **Custom** subnet mode for production (auto mode creates a /20 per region from `10.128.0.0/9` and can't be peered with another auto mode network); dynamic routing mode; MTU | `gcloud compute networks create` |
| Subnet | Region, primary range, secondary ranges, Private Google Access, flow logs, stack type, purpose | `gcloud compute networks subnets create` |
| Firewall | VPC firewall rules or **network firewall policies** (global or regional), plus hierarchical policies at organization or folder level | `gcloud compute firewall-rules create`, `gcloud compute network-firewall-policies` |
| Private services access range | An allocated range with purpose `VPC_PEERING` and the Service Networking connection | `gcloud compute addresses create`, `gcloud services vpc-peerings connect` |
| Private pool (Cloud Build) | Worker pool peered to your VPC through Service Networking, to reach private resources | `gcloud builds worker-pools create --peered-network` |
| Special-purpose subnets | Proxy-only subnet (`REGIONAL_MANAGED_PROXY`) for Envoy-based regional load balancers, PSC NAT subnet (`PRIVATE_SERVICE_CONNECT`), Private NAT subnet (`PRIVATE_NAT`) | `gcloud compute networks subnets create --purpose` |

```bash
gcloud compute networks create prod-vpc --subnet-mode=custom \
  --bgp-routing-mode=global --mtu=1500
gcloud compute networks subnets create app-euw1 --network=prod-vpc \
  --region=europe-west1 --range=10.10.0.0/20 \
  --enable-private-ip-google-access --enable-flow-logs
gcloud compute networks subnets create proxy-euw1 --network=prod-vpc \
  --region=europe-west1 --range=10.10.255.0/24 \
  --purpose=REGIONAL_MANAGED_PROXY --role=ACTIVE
```

Network firewall policies group rules into one resource, can be associated with several networks, and support features that VPC firewall rules lack (secure tags with IAM control, address groups, FQDN and geolocation objects, threat intelligence lists, depending on the Cloud NGFW tier):

```bash
gcloud compute network-firewall-policies create prod-fw --global
gcloud compute network-firewall-policies rules create 1000 \
  --firewall-policy=prod-fw --global-firewall-policy --direction=INGRESS \
  --action=allow --layer4-configs=tcp:443 --src-ip-ranges=10.0.0.0/8
gcloud compute network-firewall-policies associations create \
  --firewall-policy=prod-fw --network=prod-vpc --global-firewall-policy
```

Private pools for Cloud Build:

```bash
gcloud builds worker-pools create build-pool --region=europe-west1 \
  --peered-network=projects/net-prj/global/networks/prod-vpc --no-public-egress
```

A private pool is peered through the same Service Networking connection as other private services access producers, so the VPC needs an allocated range first; to reach on-premises from the pool, export custom routes on that peering.

> **Exam trap.** Every new network has the implied rules **deny all ingress** and **allow all egress** (priority 65535, not visible or deletable). The `default` network also has pre-populated rules such as `default-allow-ssh`, but a custom network you create has none: a new VM in it accepts no SSH until you add a rule.

<!-- section: vpc-peering | objectives: 2.1.2 -->
## Configuring VPC Network Peering

Peering connects two VPC networks (same or different projects or organizations) with internal routing on Google's network. It becomes `ACTIVE` only when **both** sides create a peering that matches.

```bash
gcloud compute networks peerings create prod-to-shared \
  --network=prod-vpc --peer-project=shared-svc-prj --peer-network=shared-vpc \
  --export-custom-routes --import-custom-routes --stack-type=IPV4_IPV6
```

| Option | Default | Effect |
| --- | --- | --- |
| Subnet routes (private ranges) | Always exchanged | Can't be turned off; no overlapping subnet ranges allowed |
| `--export-subnet-routes-with-public-ip` | Exported | Shares subnets that use privately used public IPv4 ranges |
| `--import-subnet-routes-with-public-ip` | Not imported | The peer must import PUPI subnet routes explicitly |
| `--export-custom-routes` / `--import-custom-routes` | Off | Exchange static and dynamic routes; both sides must agree (export on one, import on the other) |
| `--stack-type=IPV4_IPV6` | IPv4 only | Also exchanges IPv6 subnet routes |

What peering doesn't do:

- **No transitivity**: A peered with B and B peered with C doesn't connect A and C.
- No sharing of firewall rules; source tags and service accounts of the peer can't be used as sources, so use IP ranges.
- No internal DNS names across the peering (use DNS peering zones).
- Static routes with network tags and policy-based routes are never exchanged.
- Peering group quotas: the effective limits of a network (instances, forwarding rules) count the resources of its peers.

| Symptom | Cause |
| --- | --- |
| Peering stays `INACTIVE` | The other side hasn't created its peering |
| Creation fails | Overlapping subnet ranges between the two networks, or with a network already peered |
| VM in A reaches B but not on-premises routes learned by B | B doesn't export custom routes, or A doesn't import them |
| Firewall rule with a source tag from the peer doesn't match | Tags don't cross peering: use the peer's ranges |

> **Exam trap.** Peering two networks of the same organization doesn't require Shared VPC or any special org policy, but it does require both network administrators to act. A question that says "only the producer team created the peering" is the `INACTIVE` state.

<!-- section: shared-vpc-setup | objectives: 2.1.3 -->
## Creating a Shared VPC and sharing subnets

Steps, all in the same organization:

1. A **Shared VPC Admin** (`roles/compute.xpnAdmin` on the organization or a folder) enables the host project.
2. The admin attaches service projects (a service project attaches to one host project only).
3. The admin shares the whole host project or only selected subnets, by granting Network User to service project principals.

```bash
gcloud compute shared-vpc enable net-host-prd
gcloud compute shared-vpc associated-projects add orders-prd \
  --host-project=net-host-prd
gcloud compute networks subnets add-iam-policy-binding app-euw1 \
  --project=net-host-prd --region=europe-west1 \
  --member=group:orders-devs@example.com --role=roles/compute.networkUser
```

A project can't be both a host project and a service project, and a service project attaches to one host project only.

Ownership after sharing: the host project owns the network, subnets, routes, firewall rules or policies, Cloud Routers, VPN and Interconnect resources; the service project owns the VMs, instance templates, GKE clusters, internal load balancers and their forwarding rules, which consume addresses from the shared subnets. Billing for the VMs goes to the service project.

| Requirement | Choice |
| --- | --- |
| Central network team, separate billing per application | Shared VPC, one service project per application |
| A team may use only its two subnets | Network User granted on those subnets, not on the host project |
| Firewall rules must be managed centrally only | Keep firewall rights in the host project (Compute Security Admin there); service project admins get Network User only |

> **Exam tip.** Enabling a host project needs the Shared VPC Admin role at organization or folder level; project Owner is not enough. If the organization uses folders, a Shared VPC Admin at folder level can only attach projects inside that folder.

<!-- section: shared-vpc-iam | objectives: 2.1.4 -->
## IAM for service projects

Who needs `roles/compute.networkUser` (on the host project or on the specific subnets):

| Principal | Why |
| --- | --- |
| Service project admins and developers who create VMs, templates or load balancers in shared subnets | Use the shared subnet (`compute.subnetworks.use`) |
| The service project's **Google APIs service account** (`PROJECT_NUMBER@cloudservices.gserviceaccount.com`) | Managed instance groups create VMs on its behalf |
| The **GKE service agent** of the service project (`service-PROJECT_NUMBER@container-engine-robot.iam.gserviceaccount.com`) | GKE creates nodes and load balancer resources in the shared subnet |
| Serverless service agents (Cloud Run with Direct VPC egress) | Use the shared subnet for egress |

Extra GKE bindings in a Shared VPC:

- The GKE service agent of the service project gets **Host Service Agent User** (`roles/container.hostServiceAgentUser`) on the host project, so it can manage firewall rules and read the network.
- The host project's network admin creates the subnet's secondary ranges for Pods and Services before cluster creation.
- For Ingress or Gateway load balancers, GKE needs rights to create firewall rules in the host project (Compute Security Admin for the service agent), or a network admin creates the rules GKE reports in events.

Other roles:

| Role | Scope |
| --- | --- |
| Compute Network Admin (`roles/compute.networkAdmin`) | Create and modify networks, subnets, routes, peering, load balancers; not firewall rules or SSL certificates |
| Compute Security Admin (`roles/compute.securityAdmin`) | Firewall rules and policies, SSL certificates |
| Compute Network Viewer (`roles/compute.networkViewer`) | Read-only network configuration |
| Compute Load Balancer Services User (`roles/compute.loadBalancerServiceUser`) | Use backend services of another project (cross-project service referencing) |

> **Exam trap.** A service project user with Network User can attach VMs to the shared subnet but still can't create firewall rules in the host project. "The developer's VM works but the new port is blocked" is answered by a security admin in the host project, not by granting the developer Compute Admin in the service project.

<!-- section: google-api-access | objectives: 2.1.5 -->
## Access to Google APIs and managed services

| Workload | Configuration |
| --- | --- |
| VM with an external IP | Reaches Google APIs over its external interface; nothing to enable |
| VM without an external IP | **Private Google Access** on the subnet (per subnet, per region); default route to the default internet gateway, or routes to the VIP ranges |
| VMs that must use only VPC Service Controls APIs | Private Google Access plus a private zone for `googleapis.com` resolving to `restricted.googleapis.com` (`199.36.153.4/30`), or a PSC endpoint with the `vpc-sc` bundle |
| On-premises hosts | Private Google Access for on-premises hosts or a PSC endpoint (chapter 14) |
| Cloud SQL, Memorystore, AlloyDB private IP | Private services access or PSC |
| Serverless to VPC resources | Direct VPC egress (preferred) or a Serverless VPC Access connector |

```bash
gcloud compute networks subnets update app-euw1 --region=europe-west1 \
  --enable-private-ip-google-access
gcloud dns managed-zones create googleapis --visibility=private \
  --dns-name=googleapis.com. --networks=prod-vpc --description="Restricted VIP"
gcloud dns record-sets create restricted.googleapis.com. --zone=googleapis \
  --type=A --ttl=300 --rrdatas=199.36.153.4,199.36.153.5,199.36.153.6,199.36.153.7
gcloud dns record-sets create "*.googleapis.com." --zone=googleapis \
  --type=CNAME --ttl=300 --rrdatas=restricted.googleapis.com.
```

Private Google Access requirements: the VM has no external IP (a VM with one uses it), the subnet has the feature enabled, a route exists to the API addresses through the default internet gateway, and egress firewall rules allow them. It doesn't give internet access and doesn't apply to on-premises hosts.

"Public interfaces" means reaching Google APIs on their public addresses: VMs with external IPs, or Cloud NAT. Both work, but traffic to Google APIs doesn't need Cloud NAT when Private Google Access is enabled.

> **Exam trap.** If the default route `0.0.0.0/0` was deleted to block internet egress, Private Google Access stops working for the default domains. Add static routes for `199.36.153.8/30` (or `199.36.153.4/30`) with next hop `default-internet-gateway` and point DNS at the matching VIP.

<!-- section: subnet-expansion | objectives: 2.1.6 -->
## Expanding subnet ranges

```bash
gcloud compute networks subnets expand-ip-range app-euw1 \
  --region=europe-west1 --prefix-length=19
```

| Rule | Detail |
| --- | --- |
| Direction | Only expand (smaller prefix length); a subnet can never shrink, and the change can't be undone |
| Scope | The **primary** IPv4 range; secondary ranges can't be expanded but can be added or removed (if unused) |
| Overlap | The new range must not overlap other subnets of the network, peered networks' subnets, NCC spoke ranges, destinations of static routes, or on-premises ranges reached over Cloud VPN or Cloud Interconnect |
| Downtime | None; existing VMs keep their addresses |
| Dependencies | GKE authorized networks must be updated with the new range; firewall rules that list the old range must be updated |

| Requirement | Choice |
| --- | --- |
| Subnet full, adjacent space free | `expand-ip-range` |
| Subnet full, adjacent space taken | Add another subnet in the region, or a secondary range for alias IPs |
| Need a smaller subnet | Create a new subnet and migrate; no shrink |
| GKE Pods out of addresses | Add a secondary range and a node pool that uses it (chapter 15) |

> **Exam trap.** Expansion keeps the same network address: a `10.10.0.0/20` can grow to `10.10.0.0/19` only if `10.10.16.0/20` is free. If the larger block would cover another subnet or a peered range, the command fails.

<!-- section: vpc-service-controls | objectives: 2.1.7 -->
## VPC Service Controls perimeters

VPC Service Controls protects **Google APIs** (Cloud Storage, BigQuery, Vertex AI and others) against data exfiltration: a **service perimeter** around projects allows API calls between resources inside and blocks calls that cross the boundary, even with valid IAM credentials.

| Element | Role |
| --- | --- |
| Access policy | Organization-level container of perimeters (Access Context Manager) |
| Service perimeter | Projects (or VPC networks) and the **restricted services** it protects |
| Access levels | Allow requests from outside by IP range, identity or device attributes |
| Ingress and egress rules | Fine-grained exceptions: which identities may call which services and methods across the boundary |
| Perimeter bridge | Lets two perimeters share data; a project can be in one regular perimeter but in several bridges |
| VPC accessible services | Limits which APIs can be called from VPC networks inside the perimeter |
| **Dry run** mode | Logs violations without blocking, to test before enforcement |

```bash
gcloud access-context-manager perimeters dry-run create data-prd \
  --policy=POLICY_ID --perimeter-title="Data production" \
  --perimeter-type=regular --perimeter-resources=projects/123456789012 \
  --perimeter-restricted-services=storage.googleapis.com,bigquery.googleapis.com
gcloud access-context-manager perimeters dry-run enforce data-prd \
  --policy=POLICY_ID
```

Network pieces that make the perimeter effective:

- VMs and on-premises hosts use `restricted.googleapis.com` or a PSC endpoint with the `vpc-sc` bundle, so only perimeter-supported APIs are reachable privately.
- On-premises networks are inside the perimeter when their traffic arrives through a VPC network of a protected project (VPN or Interconnect in that project).
- Violations appear in Cloud Audit Logs with a `vpcServiceControlsUniqueIdentifier`; dry-run violations are logged the same way.

| Requirement | Choice |
| --- | --- |
| Stop copying BigQuery data to a project outside the company, even by admins with valid credentials | Perimeter with BigQuery as a restricted service |
| A partner project must read one bucket | Ingress rule (or egress rule from the partner's side) scoped to the identity and the service |
| Measure impact before blocking | Dry-run perimeter, review logs, then enforce |
| Two perimeters must exchange data | Perimeter bridge, or ingress/egress rules (more granular, preferred) |
| Admins outside the corporate network must use the console | Access level on corporate IP ranges or device attributes |

> **Exam trap.** VPC Service Controls doesn't filter VM-to-VM traffic or internet traffic; that is firewall rules and Cloud NGFW. It controls calls to Google APIs. A stem about "preventing data exfiltration through Cloud Storage APIs with stolen credentials" is VPC Service Controls, not a firewall rule.

<!-- section: key-points -->
## Key points

- Custom mode networks for production; special-purpose subnets for proxies, PSC NAT and Private NAT; network firewall policies associate with several networks.
- Peering needs both sides, no overlap, no transitivity; custom routes need export plus import; PUPI subnet routes must be imported explicitly.
- Shared VPC: Shared VPC Admin at organization or folder level; Network User on subnets for users, the Google APIs service account and the GKE service agent; GKE also needs Host Service Agent User.
- Private Google Access is per subnet and only for VMs without external IPs; use `restricted.googleapis.com` with VPC Service Controls.
- Subnets expand, never shrink; the new range must not overlap anything.
- VPC Service Controls perimeters protect Google APIs; test with dry run, open exceptions with ingress and egress rules.
