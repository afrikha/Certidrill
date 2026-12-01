A GKE cluster consumes more network design than any other Google Cloud resource: one address per node, a block per node for Pods, a range for Services, a control plane endpoint that someone must reach, load balancers created from Kubernetes objects, and node pools that each add their own constraints. Most of these choices are hard or impossible to change after the cluster exists, which is why the exam asks them at design time: "how large must the Pod range be", "which endpoint lets on-premises administrators reach the API server without a bastion", "which GatewayClass gives an internal load balancer".

<!-- section: node-isolation | objectives: 1.4.1 -->
## Public or private nodes and node pools

GKE now presents private clusters as **network isolation**, with two independent settings: whether nodes have external IP addresses (private nodes), and how the control plane is reached (next section).

| | Public nodes | Private nodes |
| --- | --- | --- |
| Node addresses | Internal IP plus an external IP | Internal IP only |
| Inbound from the internet | Possible to NodePort Services if firewall rules allow it | Impossible directly; only through load balancers |
| Outbound to the internet (image pulls from public registries, external APIs) | Direct | Needs **Cloud NAT** or another NAT solution |
| Google APIs (Artifact Registry, Cloud Logging) | Direct | Private Google Access on the subnet: GKE enables it automatically, **except in Shared VPC**, where the host project's network admin must enable it |
| Control plane to nodes | Internal IPs | Internal IPs |

Private nodes can be set for the whole cluster, per **node pool** on Standard clusters, or per workload on Autopilot; the node pool or workload setting overrides the cluster setting. Isolation settings can be changed later without recreating the cluster.

```bash
gcloud container clusters create payments-prd --region=europe-west1 \
  --network=prod-vpc --subnetwork=gke-euw1 \
  --enable-ip-alias --enable-private-nodes
# A public node pool for a workload that needs inbound NodePort access
gcloud container node-pools create edge-pool --cluster=payments-prd \
  --region=europe-west1 --no-enable-private-nodes
```

| Requirement | Choice |
| --- | --- |
| Nodes must not be reachable from the internet; workloads pull public images | Private nodes plus Cloud NAT on the subnet's region |
| Only one team's workloads need public node IPs | A separate node pool with public nodes; the rest private |
| Switching node pools to private breaks API calls in a Shared VPC cluster | Enable Private Google Access on the shared subnet |

> **Exam trap.** Private nodes don't stop Pods from reaching the internet by themselves; they only remove the external IPs. Without Cloud NAT, egress to the internet fails, but egress to Google APIs works through Private Google Access.

<!-- section: control-plane-endpoints | objectives: 1.4.2 -->
## Control plane endpoints

| Endpoint | How it is reached | Access control |
| --- | --- | --- |
| **DNS-based endpoint** | A unique, immutable FQDN per cluster, served through Google Cloud APIs; reachable from any network that reaches Google APIs, including on-premises and other clouds | IAM and authentication tokens; VPC Service Controls when `container.googleapis.com` and `kubernetesmetadata.googleapis.com` are restricted services of the perimeter |
| **IP-based external endpoint** | A public IP address | **Authorized networks** (up to 100 ranges, external and internal combined) |
| **IP-based internal endpoint** | An internal IP in the cluster's VPC | Authorized networks; optionally restricted to the cluster's VPC region or reachable from any region and from on-premises |

Google recommends the DNS-based endpoint: no bastion host, no proxy, no authorized network maintenance when client IPs change. The most secure IP-based option is the internal endpoint only, with the external endpoint disabled. When both IP endpoints are enabled, allowlisted external addresses also reach the internal one; to restrict to internal addresses, disable the external endpoint first, then enable authorized networks. Google-reserved addresses and the cluster's own ranges are always allowed.

```bash
gcloud container clusters update payments-prd --region=europe-west1 \
  --enable-dns-access
gcloud container clusters update payments-prd --region=europe-west1 \
  --enable-master-authorized-networks \
  --master-authorized-networks=10.0.0.0/16,192.168.10.0/24
```

| Requirement | Choice |
| --- | --- |
| CI runners in another cloud and admins on-premises, no bastion, IAM-based access | DNS-based endpoint |
| Exfiltration protection on the Kubernetes API with VPC Service Controls | DNS-based endpoint (IP-based endpoints don't integrate with VPC Service Controls) |
| Only on-premises admin subnets over Interconnect may reach the API server by IP | Internal endpoint only, authorized networks with the on-premises ranges, access from other regions enabled if the link lands elsewhere |
| After expanding the node subnet, new nodes can't reach the control plane | Add the expanded range to authorized networks |

> **Exam trap.** Authorized networks don't apply to the DNS-based endpoint; it is protected by IAM. A stem that asks to "restrict access to the control plane to the corporate CIDR" with IP-based endpoints answers with authorized networks, not with firewall rules (firewall rules don't protect the control plane).

<!-- section: subnet-ranges | objectives: 1.4.3 -->
## Planning the subnet: primary and secondary ranges

VPC-native clusters, the default for every new cluster, use **alias IP ranges**:

| Range | Holds | Sizing |
| --- | --- | --- |
| Subnet **primary** range | Node IPs and internal load balancer addresses | Nodes = 2^(32 − prefix) − 4. A /24 gives 252 nodes, a /20 gives 4,092. Can be expanded, never shrunk |
| **Pod** secondary range | One block per node, by default a /24 (256 addresses) for up to 110 Pods | Per-node mask = 31 − ⌈log₂(max Pods per node)⌉. Nodes supported = 2^(per-node mask − Pod range prefix) |
| **Services** range | ClusterIP addresses | GKE-managed `34.118.224.0/20` by default (Autopilot 1.27+, Standard 1.29+), or a user-managed secondary range from /28 to /16; can't be changed after creation |

Worked sizing:

| Max Pods per node | Per-node block | Pod range /17 supports | Pod range /14 supports |
| --- | --- | --- | --- |
| 110 (Standard default) | /24 | 128 nodes | 1,024 nodes |
| 32 (Autopilot, fixed) | /26 | 512 nodes | 4,096 nodes |
| 16 | /27 | 1,024 nodes | 8,192 nodes |

With the GKE-managed Services range, GKE creates no Services secondary range and the subnet's secondary range quota isn't consumed. In a **Shared VPC**, GKE can't create secondary ranges: the host project's network admin creates the subnet and both secondary ranges, and the cluster names them.

```bash
gcloud compute networks subnets create gke-euw1 --network=prod-vpc \
  --region=europe-west1 --range=10.10.0.0/22 \
  --secondary-range=pods=100.64.0.0/14,services=10.10.8.0/24
gcloud container clusters create orders-prd --region=europe-west1 \
  --network=prod-vpc --subnetwork=gke-euw1 --enable-ip-alias \
  --cluster-secondary-range-name=pods --services-secondary-range-name=services \
  --default-max-pods-per-node=64
```

When Pod addresses run out (`IP space of [subnet] is exhausted`): add a range with **discontiguous multi-Pod CIDR** (new node pools use it), lower max Pods per node on new node pools, or recreate the cluster.

> **Exam trap.** The node count is usually limited by the **Pod** range, not the primary range. A /20 primary range allows 4,092 nodes, but a /20 Pod range at 110 Pods per node allows only 16 nodes.

<!-- section: gke-ip-addressing | objectives: 1.4.4 -->
## Address types for GKE

| Address family | Use for GKE | Constraints |
| --- | --- | --- |
| RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) | Nodes, Pods, Services | Scarce in large hybrid plans; Pod ranges consume big blocks |
| Non-RFC 1918 private ranges (for example `100.64.0.0/10`) | Pod ranges, to preserve RFC 1918 space | On-premises must accept them if Pods talk directly to on-premises; otherwise keep them unadvertised and masquerade Pod traffic to node IPs |
| **Privately used public IPv4 (PUPI)** | Pod or Service ranges when private space is exhausted | The public range you reuse becomes unreachable from the VPC; peers must import PUPI routes explicitly; SNAT must be disabled for Pod traffic to keep Pod IPs |
| GKE-managed Services range `34.118.224.0/20` | ClusterIP Services by default | Not routable outside the cluster, never usable as external addresses |
| **Shared IP ranges** | A user-managed Pod or Services secondary range used by several clusters with `--cluster-secondary-range-name` | GKE-managed and additional Pod ranges can't be shared; shared Services ranges don't support VPC-scope Cloud DNS |
| **Private Service Connect** | Clusters whose control plane connects to the VPC through PSC (current architecture) | An internal address for the control plane endpoint, from the node subnet unless a private endpoint subnet is specified |

Design pattern for large hybrid estates: nodes and internal load balancers on RFC 1918 addresses that on-premises knows; Pods on `100.64.0.0/10` or PUPI, kept local to Google Cloud; IP masquerade (chapter 25) translates Pod traffic to the node address when it leaves for on-premises.

| Requirement | Choice |
| --- | --- |
| Only a /22 of RFC 1918 left for a cluster that needs 2,000 Pods | Nodes in the /22, Pods in a non-RFC 1918 or PUPI secondary range |
| On-premises firewalls must see Pod source addresses | Routable RFC 1918 Pod range advertised by Cloud Router |
| 30 small clusters, one subnet, minimal address waste | Shared user-managed Pod and Services secondary ranges |

> **Exam tip.** Pod ranges in a VPC-native cluster are real VPC alias ranges: they are reachable across peering and over Cloud VPN or Cloud Interconnect when advertised, and firewall rules can target them. Routes-based clusters lack all of this.

<!-- section: gke-ipv6 | objectives: 1.4.5 -->
## Planning for IPv6

**Dual-stack** clusters (GKE 1.24 and later) give nodes and Pods both IPv4 and IPv6 addresses. Requirements: VPC-native, **GKE Dataplane V2**, a dual-stack subnet in a **custom mode** VPC.

| Element | IPv6 allocation |
| --- | --- |
| Subnet | A /64 primary IPv6 range |
| Node | A /96 from the subnet's /64 |
| Pods of a node | A /112 |
| Services | A /112 from the reserved `2600:2D00:0:4::0:0/64` |

| Subnet `ipv6-access-type` | Addresses | Internet |
| --- | --- | --- |
| `EXTERNAL` | From `2600:1900::/28`, globally routable | Reachable from and to the internet subject to firewall rules |
| `INTERNAL` | ULA from `fd20::/20` | No internet IPv6 access, no Cloud NAT for IPv6 |

```bash
gcloud compute networks subnets create gke-ds --network=prod-vpc \
  --region=europe-west1 --range=10.20.0.0/22 \
  --stack-type=IPV4_IPV6 --ipv6-access-type=INTERNAL
gcloud container clusters create ds-prd --region=europe-west1 \
  --network=prod-vpc --subnetwork=gke-ds --enable-ip-alias \
  --enable-dataplane-v2 --stack-type=ipv4-ipv6
```

Dual-stack limits to plan for: no Private Google Access over IPv6, no Windows nodes, extra memory per node; dual-stack Services support ClusterIP, NodePort and LoadBalancer (LoadBalancer from GKE 1.29). Single-stack IPv6 clusters are in Preview, so a design that must be production-ready uses dual-stack. An existing IPv4 VPC-native cluster created on GKE 1.25 or later can be updated to dual-stack with `--stack-type=ipv4-ipv6` once its subnet is dual-stack.

> **Exam trap.** An auto mode VPC or a routes-based cluster can't host a dual-stack cluster. "Enable IPv6 for Pods in the existing default network" first requires custom mode subnets with a dual-stack configuration and Dataplane V2.

<!-- section: gke-load-balancing | objectives: 1.4.6 -->
## Load balancing for GKE

| Kubernetes object | Load balancer created | Backends |
| --- | --- | --- |
| Service `type: LoadBalancer` | External passthrough Network Load Balancer (client IP preserved) | Nodes, or GCE_VM_IP NEGs with GKE subsetting |
| Service `type: LoadBalancer` with `networking.gke.io/load-balancer-type: "Internal"` | Internal passthrough Network Load Balancer | Nodes, or NEGs with GKE subsetting (needed for more than 250 nodes behind one internal load balancer) |
| Ingress (class `gce`) | External Application Load Balancer | **Container-native** load balancing with zonal NEGs of Pod IPs on VPC-native clusters |
| Ingress (class `gce-internal`) | Internal Application Load Balancer | NEGs; needs a proxy-only subnet in the region |
| Gateway, class `gke-l7-global-external-managed` | Global external Application Load Balancer | NEGs |
| Gateway, class `gke-l7-regional-external-managed` | Regional external Application Load Balancer | NEGs |
| Gateway, class `gke-l7-rilb` | Regional internal Application Load Balancer | NEGs |
| Gateway, class `gke-l7-gxlb` | Classic Application Load Balancer | NEGs |
| Gateway, classes ending in `-mc` (multi-cluster) | Same load balancers spread across clusters of a fleet, for example `gke-l7-cross-regional-internal-managed-mc` | NEGs in several clusters |

Google recommends **Gateway API** over Ingress (a superset of Ingress, role-oriented, multi-cluster), and `gke-l7-global-external-managed` over `gke-l7-gxlb` for advanced traffic management and security. Container-native load balancing sends traffic directly to Pods, avoiding the extra hop through node `kube-proxy` and giving accurate health checks.

| Requirement | Choice |
| --- | --- |
| TCP game servers, client source IP needed by the Pods | Service `type: LoadBalancer` (passthrough) with `externalTrafficPolicy: Local` |
| HTTPS with Cloud Armor and Cloud CDN for a public web front end | Gateway `gke-l7-global-external-managed` (or Ingress) |
| Internal HTTP API for other VPC workloads, header-based routing | Gateway `gke-l7-rilb`, proxy-only subnet in the region |
| One global entry point for clusters in three regions | Multi-cluster Gateway (`gke-l7-global-external-managed-mc`) |
| Data residency: the load balancer must stay in one region | Regional external Application Load Balancer class |

> **Exam trap.** Proxy-based load balancers (Application Load Balancers) terminate the client connection, so the Pod sees a proxy address and reads the client IP from `X-Forwarded-For`. A stem that needs the client IP in the TCP packet points to a passthrough Network Load Balancer.

<!-- section: node-pool-network | objectives: 1.4.7 -->
## Node pool network configuration

Network settings that can differ per node pool in a Standard cluster:

| Setting | Use |
| --- | --- |
| Max Pods per node (`--max-pods-per-node`) | Smaller per-node Pod blocks for pools with few Pods; fixed when the pool is created |
| Pod range (`--pod-ipv4-range`) | Point a new pool at an additional Pod range (discontiguous multi-Pod CIDR) when the default one is full |
| Private nodes (`--enable-private-nodes`) | Override the cluster's node isolation for this pool |
| Network tags (`--tags`) | Target firewall rules and tag-based routes at this pool's nodes |
| Additional networks | Multi-network Pods and nodes with extra interfaces (high-throughput or isolated traffic) |

```bash
gcloud compute networks subnets update gke-euw1 --region=europe-west1 \
  --add-secondary-ranges=pods-2=100.72.0.0/16
gcloud container node-pools create batch-pool --cluster=orders-prd \
  --region=europe-west1 --pod-ipv4-range=pods-2 --max-pods-per-node=32 \
  --tags=gke-batch --enable-private-nodes
```

Address impact of operations: a **surge upgrade** temporarily adds nodes (each needs a primary IP and a Pod block), and cluster autoscaling up to the maximum must fit both ranges. Plan the primary and Pod ranges for maximum node count plus surge, not for today's node count.

> **Exam tip.** "The cluster can't scale and the Pod range is exhausted, but the cluster must not be recreated" is solved by adding a secondary range to the subnet and creating a new node pool that uses it, then draining the old pool if needed. The cluster's default Pod range itself can't be changed.

<!-- section: key-points -->
## Key points

- Private nodes remove external IPs; they need Cloud NAT for internet egress, and in Shared VPC the subnet's Private Google Access must be enabled manually.
- DNS-based control plane endpoint: IAM-protected, reachable anywhere Google APIs are, works with VPC Service Controls; IP endpoints use up to 100 authorized networks.
- Primary range = nodes and internal load balancers; Pod secondary range = a /24 per node at 110 Pods; Services default to the GKE-managed `34.118.224.0/20` and can't change after creation.
- Pod range size usually limits node count; extend with discontiguous multi-Pod CIDR and new node pools.
- Use non-RFC 1918 or PUPI ranges for Pods to save RFC 1918 space; share user-managed secondary ranges between clusters if needed.
- Dual-stack needs custom mode subnets, VPC-native and Dataplane V2; single-stack IPv6 is Preview.
- Passthrough load balancers preserve the client IP; Gateway API is the recommended way to create Application Load Balancers with container-native NEGs.
