Chapter 15 sized the ranges and chose the endpoints; this chapter builds the cluster. Most of what it configures is fixed at creation: a cluster is VPC-native or routes-based for life, it joins a Shared VPC only when it is created, and its Pod and Services ranges are set once. The control plane endpoints and node isolation, on the other hand, can be changed later with `gcloud container clusters update`, which is why exam stems on access usually ask for the change to make rather than a cluster to recreate.

<!-- section: vpc-native | objectives: 2.4.1 -->
## Creating VPC-native clusters with alias IPs

A **VPC-native** cluster gives Pods addresses from a **subnet secondary range** through **alias IP ranges**: each node receives an alias block for its Pods, and Services take addresses from a second range. The older **routes-based** mode programs one custom static route per node instead.

| | VPC-native (alias IPs) | Routes-based |
| --- | --- | --- |
| Pod addresses | Subnet secondary range, native to the VPC | Cluster CIDR outside the subnet, reached through one route per node |
| Route quota | Not consumed by Pods | One route per node |
| Anti-spoofing | The VPC checks Pod source addresses | Needs IP forwarding on nodes |
| Peering, VPN, Interconnect | Pod ranges exchanged and advertisable like any subnet range | Custom static routes; not exchanged by default |
| Firewall rules | Can use Pod ranges as sources or destinations | Same, but less predictable |
| Required for | Container-native load balancing with NEGs, Shared VPC, private nodes, Dataplane V2, Autopilot | Nothing new |
| Default | Yes for new clusters (`--enable-ip-alias`) | Only with `--no-enable-ip-alias` on Standard |

The routing mode can't be changed after creation: moving a routes-based cluster to VPC-native means creating a new cluster and migrating workloads.

Two ways to provide the secondary ranges:

| Method | Flags | Who creates the ranges |
| --- | --- | --- |
| GKE-managed | `--cluster-ipv4-cidr=/14` (or a CIDR) for Pods; Services default to the GKE-managed `34.118.224.0/20` | GKE adds the secondary ranges to the subnet (or creates the subnet with `--create-subnetwork`) |
| User-managed | `--cluster-secondary-range-name`, `--services-secondary-range-name` | The network admin creates the secondary ranges on the subnet first |

```bash
# User-managed ranges: the subnet already has secondary ranges "pods" and "svc"
gcloud container clusters create api-prd --location=europe-west1 \
  --network=prod-vpc --subnetwork=gke-euw1 --enable-ip-alias \
  --cluster-secondary-range-name=pods --services-secondary-range-name=svc
# GKE-managed Pod range carved by GKE in the subnet
gcloud container clusters create api-dev --location=europe-west1 \
  --network=dev-vpc --subnetwork=gke-dev --enable-ip-alias \
  --cluster-ipv4-cidr=/17
```

> **Exam trap.** In a VPC-native cluster the Pod range is a subnet secondary range, so Cloud Router's default advertisement includes it. "On-premises reaches the nodes but not the Pods over Cloud Interconnect" then points to a custom advertisement that omits the Pod range, or to the on-premises firewall. In a routes-based cluster the Pod CIDR isn't a subnet range at all and is never advertised by default, one more reason new designs are VPC-native.

<!-- section: shared-vpc-clusters | objectives: 2.4.2 -->
## Clusters in a Shared VPC

The cluster lives in a **service project**; its nodes use a subnet of the **host project**. GKE can't convert an existing cluster to Shared VPC: it must be created that way, VPC-native.

Order of operations:

1. Enable the GKE API in the host project and in each service project (this creates each project's GKE service agent).
2. In the host project, create the subnet with its Pod and Services **secondary ranges** (user-managed: GKE-managed ranges can't be used in a Shared VPC).
3. Enable Shared VPC on the host and attach the service projects.
4. Grant IAM (table below).
5. Check usable ranges: `gcloud container subnets list-usable` (an empty result usually means the GKE API isn't enabled in the host project or the host project's GKE service agent is missing).
6. Create the cluster in the service project with the full network and subnet paths.

| Principal (from the service project) | Role | Where |
| --- | --- | --- |
| GKE service agent `service-SERVICE_PROJECT_NUM@container-engine-robot.iam.gserviceaccount.com` | Compute Network User (`roles/compute.networkUser`) | The shared subnet |
| Google APIs service agent `SERVICE_PROJECT_NUM@cloudservices.gserviceaccount.com` | Compute Network User | The shared subnet |
| GKE service agent | **Host Service Agent User** (`roles/container.hostServiceAgentUser`) | The host project |
| GKE service agent | Compute Security Admin, or a custom role with `compute.firewalls.*` create/get/list/update/delete and `compute.networks.updatePolicy` (recommended) | The host project, so that GKE can create firewall rules for load balancers |

The Google Cloud console grants Host Service Agent User automatically when it attaches the project with GKE access; with gcloud you grant it yourself.

```bash
gcloud container subnets list-usable \
  --project=retail-svc-prj --network-project=net-host-prj
gcloud container clusters create retail-prd --project=retail-svc-prj \
  --location=europe-west1 --enable-ip-alias \
  --network=projects/net-host-prj/global/networks/shared-net \
  --subnetwork=projects/net-host-prj/regions/europe-west1/subnetworks/tier-1 \
  --cluster-secondary-range-name=tier-1-pods \
  --services-secondary-range-name=tier-1-services
```

Operational consequences:

- Without the firewall permissions, load balancer Services still work only after a host admin creates the rules by hand; GKE reports `firewallXPNError` events.
- For an internal Application Load Balancer created by Ingress, the host admin creates the rule that allows the **proxy-only subnet** to reach the backends; health check rules are created by the controller.
- **Private Google Access** isn't enabled automatically on a shared subnet for private nodes: the host project's network admin enables it.
- Additional Pod ranges for a Shared VPC cluster are always user-managed (`--pod-ipv4-range` naming a range the host admin created).
- Secondary ranges must not overlap `172.17.0.0/16`.

> **Exam trap.** A service project owner with Owner on the service project still can't create the cluster if the **GKE service agent** lacks Host Service Agent User on the host project. Granting the user Compute Network User doesn't fix it: the failing principal is the service agent.

<!-- section: private-nodes-endpoints | objectives: 2.4.3 -->
## Private nodes and the private control plane endpoint

GKE network isolation has two independent levers.

**Nodes.** `--enable-private-nodes` gives nodes internal IP addresses only (requires `--enable-ip-alias`). On a Standard cluster, changing the cluster-level setting applies to **new** node pools; existing pools are changed with `gcloud container node-pools update`. On Autopilot the change applies as workloads are rescheduled. Private nodes need **Cloud NAT** for internet egress; Private Google Access is enabled automatically on the subnet, except in Shared VPC.

**Control plane IP endpoints.** When IP-based access is enabled, the **internal endpoint** always exists; the **external endpoint** exists unless you disable it.

| Goal | Flags |
| --- | --- |
| Disable the external endpoint, keep the internal one | `--enable-private-endpoint` |
| Disable both IP endpoints (DNS-based endpoint only) | `--no-enable-ip-access` |
| Re-enable IP-based endpoints | `--enable-ip-access` |
| Let clients in other regions (and on-premises links landing elsewhere) reach the internal endpoint | `--enable-master-global-access` |
| Block access from Google Cloud external IP addresses | `--no-enable-google-cloud-access` |

```bash
gcloud container clusters create pay-prd --location=europe-west1 \
  --network=prod-vpc --subnetwork=gke-euw1 --enable-ip-alias \
  --enable-private-nodes --enable-private-endpoint \
  --enable-master-authorized-networks \
  --master-authorized-networks=10.20.0.0/24 \
  --enable-master-global-access
gcloud container clusters get-credentials pay-prd --location=europe-west1 --internal-ip
```

| Symptom | Fix |
| --- | --- |
| Pods on private nodes can't pull images from Docker Hub | Cloud NAT for the subnet's region |
| Pods on private nodes in a Shared VPC can't pull from Artifact Registry | Enable Private Google Access on the shared subnet |
| `kubectl` from a VM in another region times out against the internal endpoint | `--enable-master-global-access` |
| Admins over Interconnect can't reach the internal endpoint | Make sure Cloud Router advertises the range that holds the endpoint, add the admins' range to authorized networks, and enable global access if their VLAN attachment is in another region |

> **Exam trap.** Private nodes and a private endpoint are separate choices. "Nodes must have no public IP, but developers must keep running `kubectl` from home" is private nodes with the DNS-based endpoint (or the external endpoint with authorized networks), not `--enable-private-endpoint`.

<!-- section: authorized-networks | objectives: 2.4.4 -->
## Authorized networks

Authorized networks are an allowlist of CIDR ranges for the **IP-based** endpoints. Up to **100** ranges per cluster, external and internal addresses counted together.

| Configuration | External endpoint | Internal endpoint |
| --- | --- | --- |
| IP access enabled, no authorized networks | Any external IP | Any internal source that routes to it |
| `--enable-master-authorized-networks` with a list | Listed public ranges | Not filtered by the list unless the next flag is set |
| Plus `--enable-authorized-networks-on-private-endpoint` | Listed ranges | Listed ranges |
| `--enable-private-endpoint` | Disabled | Filtered by the list when authorized networks on the private endpoint are enabled |

```bash
gcloud container clusters update pay-prd --location=europe-west1 \
  --enable-master-authorized-networks \
  --master-authorized-networks=10.20.0.0/24,192.168.50.0/24 \
  --enable-authorized-networks-on-private-endpoint
```

For internal-only access, **disable the external endpoint first, then enable authorized networks**: allowlisted external addresses added while the external endpoint was on can still reach the internal endpoint. `--master-authorized-networks` **replaces** the whole list: include the existing ranges when adding one. After **expanding the node subnet's primary range**, add the new range to authorized networks or new nodes may fail to register.

| Requirement | Answer |
| --- | --- |
| Only the CI/CD runner subnet `10.30.4.0/24` may call the API over the internal endpoint | Authorized networks with `10.30.4.0/24` and `--enable-authorized-networks-on-private-endpoint` |
| An office with egress IP `203.0.113.10` must use the external endpoint | Add `203.0.113.10/32` |
| Runners' IP addresses change daily | DNS-based endpoint with IAM (next section) |

> **Exam trap.** VPC firewall rules don't protect the control plane: it isn't a VM in your network. Restricting who reaches the API server by IP is done with authorized networks; by identity, with IAM on the DNS-based endpoint.

<!-- section: dns-endpoint | objectives: 2.4.5 -->
## DNS-based control plane endpoint

Every cluster can expose a **DNS-based endpoint**: a unique FQDN served through Google Cloud APIs. Any client that reaches Google APIs (internet, VPC with Private Google Access, on-premises through Private Google Access or a PSC endpoint for Google APIs, another cloud) can use it, with no bastion host and no authorized networks to maintain.

| Element | Detail |
| --- | --- |
| Enable | `--enable-dns-access` on `create` or `update` |
| Permission | `container.clusters.connect` (in Kubernetes Engine Developer and Kubernetes Engine Viewer) in addition to Kubernetes RBAC |
| kubeconfig | `gcloud container clusters get-credentials CLUSTER --dns-endpoint` |
| Other credentials | Kubernetes ServiceAccount tokens (`--enable-k8s-tokens-via-dns`) or X.509 client certificates (`--enable-k8s-certs-via-dns`) are optional; IAM is recommended |
| Exfiltration control | **VPC Service Controls** perimeter restricting `container.googleapis.com` and `kubernetesmetadata.googleapis.com` |
| Private clients through a PSC endpoint for Google APIs | Need DNS records for `gke.goog` pointing to the endpoint |

```bash
gcloud container clusters update pay-prd --location=europe-west1 \
  --enable-dns-access --no-enable-ip-access
gcloud container clusters get-credentials pay-prd --location=europe-west1 \
  --dns-endpoint
```

| Requirement | Endpoint choice |
| --- | --- |
| Engineers worldwide and a SaaS CI system, access by Google identity, no IP lists | DNS-based endpoint, IP access disabled |
| API access must be blocked from outside a VPC Service Controls perimeter | DNS-based endpoint with the two services restricted |
| A legacy tool only connects to an IP address from a fixed subnet | Internal IP endpoint with authorized networks |
| Remove every IP-based path to the control plane | `--no-enable-ip-access` with `--enable-dns-access` |

> **Exam tip.** When a stem lists "no bastion host", "IAM-based access", "access from on-premises and other clouds" or "VPC Service Controls" for the Kubernetes API, the answer is the DNS-based endpoint. Authorized networks don't apply to it.

<!-- section: key-points -->
## Key points

- VPC-native (alias IPs) is the default and is required for Shared VPC, private nodes, NEGs and Dataplane V2; the mode can't be changed after creation.
- GKE-managed ranges (`--cluster-ipv4-cidr`) versus user-managed secondary ranges (`--cluster-secondary-range-name`, `--services-secondary-range-name`).
- Shared VPC: host admin creates subnet and secondary ranges; GKE service agent needs Host Service Agent User on the host and Network User on the subnet (with the Google APIs service agent); firewall permissions for load balancer rules; Private Google Access is manual.
- Private nodes need Cloud NAT for internet; cluster-level changes affect new node pools only.
- `--enable-private-endpoint` disables the external endpoint; `--enable-master-global-access` opens the internal endpoint to other regions.
- Authorized networks: up to 100 CIDRs, list replaced on update, internal endpoint filtered only with `--enable-authorized-networks-on-private-endpoint`.
- DNS-based endpoint: `--enable-dns-access`, `container.clusters.connect`, `--dns-endpoint`, VPC Service Controls; the recommended way to reach the control plane.
