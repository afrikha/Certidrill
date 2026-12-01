Inside the cluster, networking is about Pods: which dataplane forwards their packets, which source address they carry when they leave the node, which Pods may talk to which, where their addresses come from when the first range runs out, and how they resolve names. These settings are where GKE and the VPC meet, so the exam frames them as network problems: "on-premises sees the node IP instead of the Pod IP", "the cluster can't add nodes", "DNS lookups time out under load".

<!-- section: dataplane-v2 | objectives: 2.4.6 -->
## GKE Dataplane V2

**GKE Dataplane V2** is an eBPF dataplane implemented with **Cilium**. It runs as the `anetd` DaemonSet in `kube-system`, replaces `kube-proxy` and `iptables` for Service routing, and enforces Kubernetes network policies natively. The legacy dataplane uses `kube-proxy` and, for network policies, Calico.

| | Legacy dataplane | Dataplane V2 |
| --- | --- | --- |
| Service routing | `kube-proxy` with `iptables` | eBPF in `anetd` (no `iptables` scaling bottleneck) |
| Network policy | Optional Calico add-on, enabled in two steps, nodes recreated | Always on, nothing to enable, can't be disabled |
| Network policy logging | Not available | Built in (allowed and denied connections to Cloud Logging) |
| Observability | VPC Flow Logs | Plus Dataplane V2 observability (metrics and flow visibility) |
| Required for | Nothing | Dual-stack IPv6 clusters, Autopilot (default for all new Autopilot clusters) |

Enabling it: on a **new** Standard cluster, `--enable-dataplane-v2`. The documentation states that Dataplane V2 can be enabled only when a cluster is created, so the supported path for an existing cluster is to create a new cluster with Dataplane V2 and move workloads.

```bash
gcloud container clusters create shop-prd --location=europe-west1 \
  --network=prod-vpc --subnetwork=gke-euw1 --enable-ip-alias \
  --enable-dataplane-v2
```

Scale and limits worth knowing: up to 10,000 Pods behind one Service, 10,000 ClusterIP Services and 750 LoadBalancer Services per cluster; clusters using the `CiliumNetworkPolicy` CRD are limited to 1,000 nodes. Custom eBPF programs on nodes aren't supported, fragmented ICMP packets are dropped, and manually created internal passthrough Network Load Balancers pointing at NodePort Services aren't supported.

| Requirement | Answer |
| --- | --- |
| Network policies with logging of denied connections, minimal operations | Dataplane V2 with network policy logging |
| Thousands of Services, `iptables` update latency on nodes | Dataplane V2 |
| An existing Calico-enforced Standard cluster must get policy logging, no Preview features | New Dataplane V2 cluster, migrate workloads |
| Dual-stack Pods | Dataplane V2 is a prerequisite |

> **Exam trap.** On a Dataplane V2 cluster you don't run `--enable-network-policy` or install Calico: enforcement is built in and the two are mutually exclusive. Conversely, on a legacy Standard cluster without Calico, `NetworkPolicy` objects are accepted by the API but **not enforced**.

<!-- section: ip-masquerade | objectives: 2.4.7 -->
## Source NAT and IP masquerade

When a Pod sends a packet off the node, GKE either keeps the **Pod IP** as source or **masquerades** (SNAT) it to the **node IP**. The decision is per destination.

**Default non-masquerade destinations** (Pod IP preserved): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10`, `192.0.0.0/24`, `192.0.2.0/24`, `192.88.99.0/24`, `198.18.0.0/15`, `198.51.100.0/24`, `203.0.113.0/24`, `240.0.0.0/4`. Every other destination (the internet, privately used public IPv4 ranges) sees the node IP.

| Cluster | Behavior |
| --- | --- |
| Standard, no `ip-masq-agent`, default | Pod IP preserved for the default list only |
| Standard, `--disable-default-snat` | Pod IP preserved for **all** destinations (needed for PUPI ranges) |
| Standard, `ip-masq-agent` deployed automatically | When network policy is enforced without Dataplane V2, or when the Pod range isn't inside `10.0.0.0/8`; it changes nothing until its ConfigMap sets `nonMasqueradeCIDRs` |
| Autopilot | `ip-masq-agent` always deployed, configured through the `EgressNATPolicy` resource |

The `ip-masq-agent` ConfigMap in `kube-system`:

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: ip-masq-agent
  namespace: kube-system
data:
  config: |
    nonMasqueradeCIDRs:
    - 10.0.0.0/8
    - 100.64.0.0/10
    masqLinkLocal: false
    resyncInterval: 60s
```

`nonMasqueradeCIDRs`, when set, **replaces** the default list: any range left out is masqueraded. `masqLinkLocal` (default false) masquerades traffic to `169.254.0.0/16`. The agent rereads the ConfigMap every `resyncInterval` (default 60 s). To change behavior, edit the ConfigMap: deleting it doesn't revert masquerading settings already applied on the nodes, so don't rely on deletion to restore the defaults.

On **Autopilot**, edit the `default` `EgressNATPolicy` (GKE also creates a non-editable policy that always preserves the cluster's own node, Pod and Service ranges):

```yaml
apiVersion: networking.gke.io/v1
kind: EgressNATPolicy
metadata:
  name: default
spec:
  action: NoSNAT
  destinations:
  - cidr: 10.0.0.0/8
  - cidr: 172.16.0.0/12
```

Cloud NAT interplay: masqueraded Pod traffic leaves with the node IP, so Cloud NAT must cover the node subnet's primary range; Pod traffic that keeps its Pod IP toward the internet needs Cloud NAT configured for the Pods' secondary range.

| Requirement | Configuration |
| --- | --- |
| On-premises (`172.20.0.0/16`) only allows the node range `10.10.0.0/22`; Pods use `100.64.0.0/14` | Set `nonMasqueradeCIDRs` to the cluster and VPC ranges only, leaving out `172.16.0.0/12`, so Pod traffic to on-premises is masqueraded to node IPs |
| On-premises must log Pod IPs; Pods use RFC 1918 ranges | Defaults already preserve them; advertise the Pod range |
| Pods use a PUPI range; other VPC workloads must see Pod IPs | `--disable-default-snat` (or include the PUPI destinations in `nonMasqueradeCIDRs`) |
| Pods use PUPI and must reach the internet | Cloud NAT for the Pod secondary range, or keep default SNAT for internet destinations |

> **Exam trap.** Masquerading to node IPs to satisfy an on-premises allowlist only works if the node range doesn't overlap on-premises ranges. And remember that writing `nonMasqueradeCIDRs` drops the built-in defaults: a ConfigMap that lists only `10.0.0.0/8` starts masquerading traffic to `172.16.0.0/12` and `192.168.0.0/16`.

<!-- section: network-policies | objectives: 2.4.8 -->
## Kubernetes network policies

By default every Pod can reach every other Pod in the cluster. A `NetworkPolicy` selects Pods by label; once a Pod is selected for a direction (ingress or egress), only traffic allowed by some policy is accepted in that direction. Policies are additive allows; there is no deny rule.

Enabling enforcement:

| Cluster | Steps |
| --- | --- |
| Dataplane V2 or Autopilot | Nothing: always enforced, can't be disabled |
| Standard, legacy dataplane (Calico) | `--enable-network-policy` at creation; on an existing cluster, first `--update-addons=NetworkPolicy=ENABLED`, then `--enable-network-policy` (recreates nodes) |

```bash
gcloud container clusters update legacy-prd --location=europe-west1 \
  --update-addons=NetworkPolicy=ENABLED
gcloud container clusters update legacy-prd --location=europe-west1 \
  --enable-network-policy
```

Calico enforcement needs node resources (about 128 MB memory and 300 millicores) and isn't supported on `f1-micro` or `g1-small` nodes.

Typical policy pair: deny all ingress in a namespace, then allow the front end to reach the API on one port.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: payments
spec:
  podSelector: {}
  policyTypes:
  - Ingress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-to-api
  namespace: payments
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes:
  - Ingress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          team: web
      podSelector:
        matchLabels:
          app: frontend
    ports:
    - protocol: TCP
      port: 8443
```

Design rules:

- Select Pods with **labels and selectors**, not with `ipBlock` CIDRs of Pod ranges (Pod IPs are ephemeral, and Dataplane V2 doesn't support Pod or Service IPs in `ipBlock`).
- A default-deny **egress** policy also blocks DNS: add an egress rule to the cluster DNS (port 53 TCP and UDP).
- Load-balanced Pods must accept the load balancer's **health check** ranges (and, for proxy load balancers, the proxies) or backends go unhealthy.
- `hostNetwork: true` Pods aren't reliably matched by selectors.
- Network policies work inside the cluster; VPC firewall rules (or Cloud NGFW policies) still govern traffic between nodes and the rest of the VPC.

> **Exam trap.** In the second policy, `namespaceSelector` and `podSelector` in the **same** `from` item mean "Pods labelled `app: frontend` in namespaces labelled `team: web`". Written as two separate list items, they would mean "any Pod in those namespaces, or frontend Pods in this namespace": one dash changes the security outcome.

<!-- section: pod-service-ranges | objectives: 2.4.9 -->
## Configuring Pod and Service ranges

| Setting | Flag | Changeable later |
| --- | --- | --- |
| Pod range (GKE-managed) | `--cluster-ipv4-cidr` (CIDR or mask such as `/14`) | No (add ranges instead, next section) |
| Pod range (user-managed) | `--cluster-secondary-range-name` | No |
| Services range (GKE-managed default `34.118.224.0/20`) | None needed | No |
| Services range (user-managed, /28 to /16) | `--services-secondary-range-name` or `--services-ipv4-cidr` | No |
| Max Pods per node, cluster default | `--default-max-pods-per-node` (Standard, up to 512; default 110; Autopilot 8 to 256, chosen by GKE) | Per node pool only, at pool creation |
| Max Pods per node, node pool | `--max-pods-per-node` | No (new pool) |

GKE gives each node a Pod block twice the size of its maximum Pod count, rounded to a power of two: 110 Pods take a /24, 64 a /25, 32 a /26, 16 a /27, 8 a /28. Lowering max Pods per node is therefore the fastest way to fit more nodes in a Pod range.

```bash
gcloud container clusters create batch-prd --location=europe-west1 \
  --network=prod-vpc --subnetwork=gke-euw1 --enable-ip-alias \
  --cluster-ipv4-cidr=/16 --services-ipv4-cidr=/22 \
  --default-max-pods-per-node=32
```

| Requirement | Configuration |
| --- | --- |
| A /20 Pod range must host 100 nodes | Max Pods per node 16 (a /27 each: 128 nodes fit) |
| Services must not consume a subnet secondary range | Keep the GKE-managed Services range |
| Several clusters must reuse one Services range | User-managed range named in each cluster (shared ranges, not GKE-managed ones) |
| Pods must be reachable from on-premises and peered VPCs | VPC-native Pod range inside the advertised and exported space |

> **Exam tip.** Primary range, Pod range and Services range are three distinct checks when a cluster "can't scale". `IP_SPACE_EXHAUSTED` errors on node creation usually mean the **Pod** range has no free per-node block left, even when the primary range still has free node addresses.

<!-- section: additional-pod-ranges | objectives: 2.4.10 -->
## Additional Pod ranges (discontiguous multi-Pod CIDR)

When the Pod range is full, VPC-native clusters can take **more Pod ranges** from new subnet secondary ranges, without recreating the cluster.

| Method | Command | Who uses it |
| --- | --- | --- |
| Node pool, user-managed range | `node-pools create --pod-ipv4-range=RANGE_NAME` | Standard; required in Shared VPC |
| Node pool, GKE-managed range | `node-pools create --create-pod-ipv4-range='name=...,range=/20'` | Standard, cluster and VPC in the same project |
| Cluster level | `clusters update --additional-pod-ipv4-ranges=RANGE_NAME` | Autopilot (1.26 and later) and Standard; used by node pools created **afterwards** |

```bash
gcloud compute networks subnets update gke-euw1 --region=europe-west1 \
  --add-secondary-ranges=pods-2=100.72.0.0/16
gcloud container node-pools create pool-b --cluster=shop-prd \
  --location=europe-west1 --pod-ipv4-range=pods-2 --max-pods-per-node=64
gcloud container node-pools describe pool-b --cluster=shop-prd \
  --location=europe-west1 --format="value(networkConfig.podRange)"
```

A node pool's Pod range is fixed once the pool exists: existing pools keep their range, so scale out with new pools and drain old ones if needed. A node pool's own range overrides the cluster-level ranges.

After adding a range, GKE updates its `gke-CLUSTER-HASH-all` firewall rule to include the new Pod addresses automatically, but you must update what you configured yourself: `nonMasqueradeCIDRs` of the IP masquerade agent, `ipBlock` entries of network policies, your own firewall rules, Cloud NAT source ranges and Cloud Router custom advertisements.

> **Exam trap.** "Add a secondary range and the cluster scales" is incomplete: the existing node pools still draw from the exhausted range. The new range is used by a **new node pool** (or by pools created after a cluster-level addition).

<!-- section: cluster-dns | objectives: 2.4.11 -->
## Cluster DNS: kube-dns, Cloud DNS and NodeLocal DNSCache

| Provider | How it works | When to use |
| --- | --- | --- |
| **kube-dns** | DNS Pods in the cluster behind a Service (`10.x.y.10`-style address in Pods' `resolv.conf`) | Default on Standard; custom stub domains through the `kube-dns` ConfigMap |
| **Cloud DNS for GKE** | Managed private zones; Pods query the metadata server, no DNS Pods to scale | Large clusters, DNS availability, VPC-wide resolution of Services |
| **NodeLocal DNSCache** | A caching DaemonSet on every node (`169.254.20.10`); misses go to kube-dns or Cloud DNS | Lower latency, fewer conntrack issues; default on Autopilot and on Standard from 1.34.1-gke.3720000 |

Cloud DNS scopes:

| Scope | Resolves Service names from | Notes |
| --- | --- | --- |
| Cluster (`--cluster-dns-scope=cluster`) | The cluster only | Default; Autopilot default for recent versions |
| Additive VPC (`--additive-vpc-scope-dns-domain=DOMAIN`) | The cluster, plus the whole VPC under a unique domain | Not in Shared VPC service projects; on Autopilot only at creation |
| VPC (`--cluster-dns-scope=vpc`) | The whole VPC | Standard only, disruptive, kube-dns ConfigMap ignored, can't share the Services range |

```bash
# Standard cluster: switch from kube-dns to Cloud DNS, then recreate nodes
gcloud container clusters update shop-prd --location=europe-west1 \
  --cluster-dns=clouddns --cluster-dns-scope=cluster
gcloud container clusters upgrade shop-prd --location=europe-west1 \
  --node-pool=default-pool --cluster-version=NEW_VERSION
# Enable NodeLocal DNSCache on an existing cluster (recreates nodes)
gcloud container clusters update shop-prd --location=europe-west1 \
  --update-addons=NodeLocalDNS=ENABLED
```

Migration from kube-dns to Cloud DNS on Standard takes effect only when nodes are **recreated** (upgrade each pool to a new version or create new pools; an upgrade to the same version does nothing). Autopilot clusters can't be migrated: recreate them. The DNS scope can't be changed once set. kube-dns keeps running after the switch until you scale it to zero. Custom domains must be unique in the VPC and must not end in `.local`.

NodeLocal DNSCache caps cache TTL at 30 seconds, needs node ports 53, 9253, 9353 and 8080 free, and isn't supported on Windows Server node pools. With network policies on a legacy-dataplane cluster without Cloud DNS, allow TCP and UDP 53 to the kube-dns Service IP.

| Symptom or requirement | Answer |
| --- | --- |
| Intermittent DNS timeouts under heavy lookup load, conntrack drops | NodeLocal DNSCache |
| VMs outside the cluster must resolve headless Service names | Cloud DNS additive VPC scope (or VPC scope on Standard) |
| kube-dns Pods are a scaling bottleneck in a 3,000-node cluster | Cloud DNS for GKE, cluster scope |
| `resolv.conf` in Pods still shows `10.x.y.10` after enabling Cloud DNS | Nodes not recreated yet |
| Pods must resolve an on-premises zone | Cloud DNS forwarding zone or policy in the VPC (Cloud DNS provider), or a stub domain in the kube-dns ConfigMap (kube-dns provider) |

> **Exam trap.** VPC scope ignores the `kube-dns` ConfigMap: stub domains and upstream servers configured there stop working, and must be recreated as Cloud DNS forwarding zones. Prefer cluster or additive VPC scope when the stem doesn't explicitly require VPC scope.

<!-- section: key-points -->
## Key points

- Dataplane V2: eBPF/Cilium, replaces `kube-proxy`, network policy always enforced with built-in logging; set at cluster creation only.
- Default SNAT keeps Pod IPs for RFC 1918, `100.64.0.0/10` and other reserved ranges and masquerades the rest to node IPs; `nonMasqueradeCIDRs` replaces the defaults; `--disable-default-snat` for PUPI; Autopilot uses `EgressNATPolicy`.
- Network policies: Pods are open until selected; Calico needs two update steps on legacy Standard clusters; use labels, allow DNS when denying egress, allow health checks.
- Pod block per node is twice max Pods rounded up (110 = /24); ranges and max Pods per node are fixed after creation.
- Additional Pod ranges serve new node pools only; update masquerade, policies, firewall and NAT yourself.
- Cloud DNS for GKE: cluster, additive VPC and VPC scopes, nodes must be recreated; NodeLocal DNSCache reduces latency and conntrack pressure.
