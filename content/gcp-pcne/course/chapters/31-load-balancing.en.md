Cloud Load Balancing is a family of products built from the same parts: a forwarding rule with an IP address, a target proxy for proxy load balancers, a URL map for Application Load Balancers, backend services, and backends with health checks. The exam asks three kinds of questions about it: which load balancer fits a requirement (client IP, protocol, scope, tier), how to configure backends and their settings (balancing mode, affinity, capacity, health checks, global access), and how to steer traffic (URL maps, weights, mirroring, rewrites), including when GKE creates the load balancer for you.

<!-- section: choosing-load-balancer | objectives: 3.1.1 -->
## Choosing a load balancer

| Load balancer | Scope | Traffic | Proxy or passthrough | Tier | Load-balancing scheme |
| --- | --- | --- | --- | --- | --- |
| Global external Application LB | Global | HTTP, HTTPS, HTTP/2 | Proxy (GFE and Envoy) | Premium | `EXTERNAL_MANAGED` |
| Regional external Application LB | Regional | HTTP(S) | Proxy (Envoy) | Premium or Standard | `EXTERNAL_MANAGED` |
| Classic Application LB | Global (Premium) or regional (Standard) | HTTP(S) | Proxy (GFE) | Both | `EXTERNAL` |
| Regional internal Application LB | Regional | HTTP(S) | Proxy (Envoy) | Premium | `INTERNAL_MANAGED` |
| Cross-region internal Application LB | Multi-region | HTTP(S) | Proxy (Envoy) | Premium | `INTERNAL_MANAGED` |
| Global external proxy Network LB | Global | TCP, optional SSL offload | Proxy | Premium | `EXTERNAL_MANAGED` |
| Regional external and internal proxy Network LB, cross-region internal proxy Network LB | Regional or multi-region | TCP | Proxy (Envoy) | Internal: Premium | `EXTERNAL_MANAGED`, `INTERNAL_MANAGED` |
| Regional external passthrough Network LB | Regional | TCP, UDP, ESP, GRE, ICMP, ICMPv6 | Passthrough | Premium or Standard | `EXTERNAL` |
| Internal passthrough Network LB | Regional | TCP, UDP, ICMP, ICMPv6, SCTP, ESP, AH, GRE | Passthrough | Premium | `INTERNAL` |

Decision order: **traffic type** (HTTP(S) gives an Application LB; TCP with TLS offload or one global anycast IP gives a proxy Network LB; UDP, other IP protocols or client IP preservation give a passthrough Network LB), then **external or internal**, then **global, cross-region or regional** (compliance that requires regional TLS termination, Standard Tier), then tier.

| Requirement | Load balancer |
| --- | --- |
| Public HTTPS site, users worldwide, one anycast IP, Cloud CDN and Cloud Armor | Global external Application LB |
| TLS must be terminated in the EU only | Regional external Application LB in an EU region |
| UDP game traffic, backends must see the client IP | Regional external passthrough Network LB |
| Internal HTTP API with path routing, clients in one region | Regional internal Application LB |
| Internal HTTP API that must survive a regional outage | Cross-region internal Application LB with backends in two regions |
| Next hop for routes toward a firewall appliance pair | Internal passthrough Network LB |
| Global TCP service (non-HTTP) with TLS offload | Global external proxy Network LB |
| Lowest-cost internet egress for a regional HTTP service | Regional external Application LB in Standard Tier |

Facts that decide answers:

- **Client IP**: passthrough load balancers deliver the original packet; backends answer clients directly. Proxy load balancers open a new connection: Application LBs add `X-Forwarded-For`; proxy Network LBs can add a PROXY protocol header.
- Envoy-based regional and cross-region load balancers (external and internal Application LBs, proxy Network LBs) need a **proxy-only subnet** in each region (purpose `REGIONAL_MANAGED_PROXY`, or `GLOBAL_MANAGED_PROXY` for cross-region), shared by all of them in that region and VPC; backends must allow traffic from it.
- Only external load balancers can be global. The **global external passthrough Network LB** is in Preview: never the production answer.
- Internal load balancers accept clients from their own region only, unless **global access** is enabled on the forwarding rule.

> **Exam trap.** "The application logs show the load balancer's address instead of the user's address" with an Application LB is expected behavior: read `X-Forwarded-For`. Replacing the load balancer is only right if the stem says the backend needs the client IP at the TCP layer.

<!-- section: backend-services | objectives: 3.1.2 -->
## Backend services, NEGs and instance groups

A backend service holds the backends, the health check, the balancing mode, session affinity, timeout and connection draining. Backend types can't be mixed in one backend service, with one exception: zonal `GCE_VM_IP_PORT` NEGs together with hybrid connectivity NEGs (in GKE, only with standalone NEGs).

| Backend | Endpoints | Used for |
| --- | --- | --- |
| Managed instance group (zonal or regional) | VMs, autoscaled, autohealed | Stateless VM fleets behind any load balancer |
| Unmanaged instance group | Existing heterogeneous VMs | Lift-and-shift, no autoscaling |
| Zonal NEG `GCE_VM_IP_PORT` | IP and port of a VM or of a Pod (container-native) | Proxy load balancers, GKE Pods |
| Zonal NEG `GCE_VM_IP` | VM primary IP | Passthrough Network LBs (GKE subsetting) |
| Serverless NEG | Cloud Run, App Engine, Cloud Run functions | Application LBs in front of serverless |
| Internet NEG | External FQDN or IP and port | Custom origins (Cloud CDN, migration) |
| Hybrid connectivity NEG `NON_GCP_PRIVATE_IP_PORT` | On-premises or other-cloud IP and port over VPN or Interconnect | Hybrid load balancing |
| Private Service Connect NEG | A published service or Google API | Load balancer in front of a PSC service |
| Backend bucket | Cloud Storage bucket | Static content on global external and classic Application LBs |

Health checks are **required** for instance group and zonal NEG backends and **not allowed** for serverless NEGs and global internet NEGs. Proxy load balancers with instance groups reach the backends on a **named port**: the backend service names it (for example `http`), and each instance group maps it to a number.

**Autoscaling** of a managed instance group can follow **load balancing serving capacity**: the autoscaler targets a fraction of the capacity defined by the backend's balancing mode (`UTILIZATION` or `RATE`). Only external and internal Application Load Balancers support this signal.

**Hybrid connectivity NEGs** need dynamic routing to the on-premises endpoints: Cloud Router with **global** dynamic routing (static routes and regional mode aren't supported). For centralized health checks (global external Application LB), Cloud Router must advertise Google's probe ranges, including `35.191.0.0/16`, to on-premises, and the on-premises firewalls must allow them.

```bash
gcloud compute instance-groups set-named-ports web-mig --region=europe-west1 \
  --named-ports=http:8080
gcloud compute backend-services create web-bs --global \
  --load-balancing-scheme=EXTERNAL_MANAGED --protocol=HTTP --port-name=http \
  --health-checks=hc-http-8080
gcloud compute backend-services add-backend web-bs --global \
  --instance-group=web-mig --instance-group-region=europe-west1 \
  --balancing-mode=RATE --max-rate-per-instance=200
gcloud compute instance-groups managed set-autoscaling web-mig \
  --region=europe-west1 --max-num-replicas=20 \
  --target-load-balancing-utilization=0.8
```

| Requirement | Backend |
| --- | --- |
| Route `/api` to Cloud Run and `/` to a MIG behind one IP | Serverless NEG and instance group, two backend services in one URL map |
| Move an on-premises web service gradually to Google Cloud behind one load balancer | Hybrid connectivity NEG for on-premises endpoints, weighted splitting toward the cloud backend service |
| Serve images from Cloud Storage with CDN | Backend bucket |
| Load-balance directly to Pods, accurate health checks | Zonal `GCE_VM_IP_PORT` NEGs (container-native) |

> **Exam trap.** Health check probes come from Google ranges (`35.191.0.0/16` for most load balancers; regional Envoy health checks for hybrid and regional internet NEGs come from the proxy-only subnet). Without an ingress allow rule for them, the implied deny rule marks every backend unhealthy, which shows up as 502 errors with "no healthy upstream" on an otherwise correct configuration.

<!-- section: backend-settings | objectives: 3.1.3 -->
## Balancing mode, capacity, affinity, health checks and global access

**Balancing modes** define a backend's capacity:

| Mode | Capacity in | Supported by |
| --- | --- | --- |
| `UTILIZATION` | Approximate CPU of instance group VMs | Instance groups only (not NEGs); session affinity must be `NONE`; incompatible with other modes on a shared group |
| `RATE` | Requests per second (`max-rate`, `max-rate-per-instance`, `max-rate-per-endpoint`) | Application LBs |
| `CONNECTION` | Connections (`max-connections` variants) | Proxy Network LBs; the only mode of regional passthrough LBs |
| `IN_FLIGHT` | Concurrent requests, for requests longer than one second | Not the classic Application LB |
| `CUSTOM_METRICS` | Metrics reported by backends | Application and proxy Network LBs |

The **capacity scaler** (0 to 1, lowest non-zero 0.1) multiplies the target: 0 drains a backend without removing it (a backend service with a single backend can't use 0). Passthrough load balancers ignore capacity settings. Target capacity is not a circuit breaker: when every zone is full, traffic overfills proportionally.

**Session affinity** (default `NONE`, a 5-tuple hash):

| Affinity | Key | Typical load balancers |
| --- | --- | --- |
| `CLIENT_IP` | Client IP | Proxy and passthrough |
| `CLIENT_IP_PORT_PROTO`, `CLIENT_IP_PROTO` | Hash of IP, protocol, port | Passthrough Network LBs |
| `GENERATED_COOKIE` | Cookie created by the load balancer | Application LBs |
| `HTTP_COOKIE`, `HEADER_FIELD` | A named cookie or header (with `RING_HASH` or `MAGLEV` locality policy) | Envoy-based Application LBs |
| `STRONG_COOKIE_AFFINITY` | Cookie, kept even when backends are added | Envoy-based Application LBs |

Affinity breaks when backends are added or removed, change health, or reach capacity. **Locality policies** (`ROUND_ROBIN` by default for proxy LBs, `LEAST_REQUEST`, `RING_HASH`, `MAGLEV`, `WEIGHTED_MAGLEV`) choose the endpoint inside a backend; classic Application LBs and internal passthrough LBs don't support them.

**Health checks**: default interval 5 seconds, timeout 5 seconds, 2 successes for healthy, 2 failures for unhealthy. Protocols: TCP, SSL, HTTP, HTTPS, HTTP/2, gRPC, gRPC with TLS. Global health checks for global and cross-region load balancers, regional ones for regional load balancers; legacy HTTP health checks only for target-pool-based passthrough LBs. **Connection draining** gives in-flight requests time to finish when a backend is removed. The **backend service timeout** defaults to 30 seconds (ignored by passthrough LBs).

**Global access** lets clients in any region (and on-premises links in any region) reach an internal load balancer's regional forwarding rule:

```bash
gcloud compute forwarding-rules update ilb-fr --region=europe-west1 \
  --allow-global-access
gcloud compute backend-services update web-bs --global \
  --session-affinity=GENERATED_COOKIE --connection-draining-timeout=60
```

| Requirement | Setting |
| --- | --- |
| Shopping carts kept in memory; users must return to the same VM | `GENERATED_COOKIE` (or `CLIENT_IP` if clients can't keep cookies) |
| Drain one zone for maintenance without changing the backend list | Capacity scaler 0 on that zone's backend |
| Long-polling requests time out after 30 seconds | Raise the backend service timeout |
| On-premises clients reach an internal LB through an attachment in another region | Enable global access on the forwarding rule |
| A backend VM is "unhealthy" but answers on its port | Firewall rule allowing health check ranges, correct port and request path |

> **Exam trap.** Global access doesn't make an internal load balancer multi-region: backends stay in one region. Resilience to a regional outage needs a **cross-region internal** load balancer or a DNS failover between two regional ones.

<!-- section: gke-load-balancers | objectives: 3.1.4 -->
## Load balancers created by GKE

| Controller | Kubernetes resource | Load balancer |
| --- | --- | --- |
| Service controller | Service `type: LoadBalancer` | External passthrough Network LB, or internal passthrough with the `networking.gke.io/load-balancer-type: "Internal"` annotation |
| **GKE Ingress controller** | Ingress (`gce`, `gce-internal`) | Classic external Application LB, or regional internal Application LB (NEGs and a proxy-only subnet required) |
| **GKE Gateway controller** | Gateway and HTTPRoute, by GatewayClass | Global, regional or internal Application LBs, single- or multi-cluster |

Google recommends **Gateway API**: GKE Ingress is in maintenance mode, and Gateway supports Certificate Manager certificates, role separation (platform team owns the Gateway, application teams own HTTPRoutes) and multi-cluster. Ingress exposes only ports 80 and 443 and can't merge several Ingress resources into one load balancer.

**Container-native load balancing** uses `GCE_VM_IP_PORT` NEGs of Pod IPs: the load balancer sends traffic to Pods directly, skipping the node hop, and health checks see Pods. It requires VPC-native clusters. It is used automatically for internal Ingress and enabled by default (annotation `cloud.google.com/neg: '{"ingress": true}'`) when the cluster is VPC-native, doesn't use Shared VPC or GKE network policy, and has the `HttpLoadBalancing` add-on. **Pod readiness gates** keep a Pod out of rotation until the load balancer sees it healthy. Regional external passthrough Network LBs don't use container-native NEGs.

**Standalone NEGs** let you build your own load balancer (for example a backend service shared with VMs) while GKE keeps the NEG membership up to date:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: checkout
  annotations:
    cloud.google.com/neg: '{"exposed_ports": {"8080": {"name": "checkout-neg"}}}'
spec:
  type: ClusterIP
  selector:
    app: checkout
  ports:
  - port: 8080
    targetPort: 8080
```

Gateway policies attach load balancer settings to Kubernetes objects: `GCPBackendPolicy` for backend service settings (timeout, session affinity, connection draining, Cloud Armor security policy, logging), `HealthCheckPolicy` for health checks, `GCPGatewayPolicy` for Gateway-level settings such as global access on internal Gateways.

| Requirement | Answer |
| --- | --- |
| Several teams publish routes on one shared external IP | Gateway owned by the platform team, HTTPRoutes per team |
| One self-managed load balancer in front of both Pods and VMs | Standalone NEGs for the Pods, in a backend service you manage (VMs as NEG endpoints or in a separate backend service, since NEGs and instance groups can't be mixed) |
| Pods receive traffic before they are ready, causing 502s during rollouts | Container-native load balancing with readiness gates |
| Manual edits to an Ingress-created load balancer keep disappearing | Expected: GKE reconciles it; use policies or annotations |

> **Exam trap.** Manual changes to a load balancer that GKE created (Ingress, Gateway or Service) are overwritten by the controller. Configure it through Kubernetes resources and policies; if the design truly needs manual control, use standalone NEGs and manage the load balancer yourself.

<!-- section: traffic-management | objectives: 3.1.5 -->
## Traffic management on Application Load Balancers

The **URL map** routes requests: **host rules** pick a **path matcher**; a path matcher uses either simple **path rules** (longest path wins) or advanced **route rules** (evaluated by ascending `priority`, matching on path prefix, full path, template or regex, headers and query parameters). The two styles can't be mixed in one path matcher.

| Route action | Purpose | Notes |
| --- | --- | --- |
| `weightedBackendServices` | Traffic splitting, canary, A/B | Weights 0 to 1000 |
| `requestMirrorPolicy` | Copy requests to a second backend service, fire and forget | Both services must use MIGs, zonal NEGs or hybrid NEGs (not serverless, internet or PSC); mirrored requests aren't logged |
| `urlRewrite` | Rewrite host or path before forwarding (`pathTemplateRewrite` with wildcards) | Client sees the original URL |
| `urlRedirect` | Return a 3xx with a `Location` header | Can't be combined with another route action |
| `headerAction` | Add or remove request and response headers | |
| `retryPolicy`, `timeout` | Retries on conditions; timeout covers all retries | |
| `faultInjectionPolicy` | Inject delays or aborts for a percentage of requests | Resilience testing |
| `corsPolicy` | CORS responses | |

Advanced traffic management is a feature of the **global external, regional external, regional internal and cross-region internal** Application LBs; the **classic** Application LB supports only a subset, so a stem needing weighted canaries, mirroring or header-based routing on a classic load balancer is answered by migrating to the global external Application LB. On the global external Application LB, circuit breaking isn't configurable (use Cloud Armor rate limiting and capacity settings).

```yaml
defaultService: global/backendServices/shop-v1
hostRules:
- hosts:
  - shop.example.com
  pathMatcher: shop
name: shop-map
pathMatchers:
- name: shop
  defaultService: global/backendServices/shop-v1
  routeRules:
  - priority: 10
    matchRules:
    - prefixMatch: /
      headerMatches:
      - headerName: x-beta-user
        exactMatch: 'true'
    service: global/backendServices/shop-v2
  - priority: 20
    matchRules:
    - prefixMatch: /api/v1/
    routeAction:
      urlRewrite:
        pathPrefixRewrite: /v1/
      weightedBackendServices:
      - backendService: global/backendServices/api-blue
        weight: 90
      - backendService: global/backendServices/api-green
        weight: 10
      requestMirrorPolicy:
        backendService: global/backendServices/api-shadow
```

```bash
gcloud compute url-maps import shop-map --global --source=shop-map.yaml
```

In GKE, the same features are expressed in an **HTTPRoute**: `backendRefs` with `weight` for splitting, and filters for request mirroring, URL rewrite, redirects and header modification, subject to what each GatewayClass supports.

| Requirement | Feature |
| --- | --- |
| Send 5 % of users to a new version, increase gradually | Weighted backend services |
| Test a new version with real production traffic without affecting responses | Request mirroring |
| Beta testers identified by a header get v2 | Route rule with a header match |
| Old paths `/shop/*` must reach a backend that serves `/store/*`, URL unchanged in the browser | URL rewrite |
| Move users permanently from HTTP to HTTPS or to a new domain | URL redirect (301) |
| Verify that clients handle backend latency | Fault injection with a delay |

> **Exam trap.** Rewrite versus redirect: a **rewrite** changes the request on the way to the backend and the browser never knows; a **redirect** answers the client with a 3xx and the browser sends a new request. "Users must see the new URL" is a redirect; "the backend expects a different path" is a rewrite.

<!-- section: key-points -->
## Key points

- Pick by traffic type, then external or internal, then global, cross-region or regional, then tier; passthrough preserves the client IP, proxies use `X-Forwarded-For` or PROXY protocol.
- Envoy-based regional and cross-region load balancers need a proxy-only subnet; internal load balancers need global access for clients in other regions.
- Backends: MIGs (autoscaling on serving capacity), NEGs (zonal, serverless, internet, hybrid, PSC), backend buckets; don't mix instance groups and NEGs in one backend service.
- Balancing modes `UTILIZATION`, `RATE`, `CONNECTION`, `IN_FLIGHT`, `CUSTOM_METRICS`; capacity scaler 0 drains.
- Health checks need firewall rules for `35.191.0.0/16` (or the proxy-only subnet for regional Envoy checks of hybrid and internet NEGs).
- GKE: Service gives passthrough LBs, Ingress is in maintenance mode, Gateway API is recommended; container-native NEGs; GKE reconciles away manual edits.
- URL maps: path rules or route rules; weighted splitting, mirroring, rewrites, redirects, retries, fault injection on the non-classic Application LBs.
