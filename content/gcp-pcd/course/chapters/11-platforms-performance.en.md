A cloud developer chooses where code runs before writing much of it: Compute Engine, GKE or Cloud Run, in which regions and zones, behind which load balancer, with which cache and how much CPU and memory. Exam questions give a workload and a requirement (least operational overhead, lowest latency, state kept between requests, survive a zone failure, lowest cost) and ask for the platform, the setting or the replication model that meets it.

<!-- section: choose-platform | objectives: 1.1.1 -->
## Choosing Compute Engine, GKE or Cloud Run

| | Compute Engine | GKE | Cloud Run |
| --- | --- | --- | --- |
| Unit you deploy | VM image or instance template | Container in Pods, Kubernetes manifests | Container image or source code |
| Who manages servers | You (OS, patches, scaling through managed instance groups) | Google manages the control plane; Autopilot also manages nodes | Google manages everything |
| Scaling | Managed instance group autoscaler | Horizontal Pod Autoscaler, cluster autoscaler or Autopilot | Automatic on requests or CPU, scale to zero |
| Protocols | Any | Any (TCP, UDP, HTTP, gRPC) | HTTP/1, HTTP/2 (gRPC, WebSockets), plus jobs and worker pools for non-request work |
| State on local disk | Persistent disks | PersistentVolumes, StatefulSets | In-memory file system only, lost when the instance stops |
| Choose when | Custom OS or kernel, licensed software tied to a VM, lift and shift without containers, specific GPUs or machine types | Many services needing Kubernetes features (DaemonSets, StatefulSets, service mesh, custom controllers), portability, existing Kubernetes skills | Stateless HTTP services, APIs, event handlers, batch jobs; least operational overhead |

**Cloud Run** has two resource types for code: a **service** answers HTTP requests at a stable URL, each deployment creates an immutable **revision**; a **job** runs one or more tasks to completion (task timeout up to 168 hours, 12 hours with GPUs). Cloud Run functions are Cloud Run services built from a function's source.

**GKE Autopilot or Standard.** Autopilot is the default choice: Google provisions nodes from the Pods' requests and bills mostly by those requests. Standard gives control of node pools (machine types, node configuration) and bills per node.

> **Exam trap.** "Stateless HTTP service, spiky traffic, team doesn't want to manage infrastructure" is Cloud Run, not GKE Standard and not a managed instance group. GKE becomes the answer when the stem needs something Cloud Run doesn't offer, such as a DaemonSet on every node or an existing set of Kubernetes manifests to run unchanged.

<!-- section: build-deploy-containers | objectives: 1.1.2 -->
## Building and deploying containers to Cloud Run and GKE

Refactoring an application for containers follows the twelve-factor rules: one process per container, configuration from environment variables or mounted secrets, logs to stdout and stderr, no local state (sessions and files go to Memorystore, Firestore, Cloud SQL or Cloud Storage), listen on the port given by the `PORT` environment variable (Cloud Run sets it, 8080 by default), and handle `SIGTERM` to shut down cleanly.

```bash
# Build with Cloud Build and push to Artifact Registry
gcloud artifacts repositories create apps --repository-format=docker --location=europe-west1
gcloud builds submit --tag europe-west1-docker.pkg.dev/example-prod/apps/orders:1.4.0

# Deploy the image to Cloud Run
gcloud run deploy orders \
  --image=europe-west1-docker.pkg.dev/example-prod/apps/orders:1.4.0 \
  --region=europe-west1 --service-account=orders-sa@example-prod.iam.gserviceaccount.com \
  --cpu=1 --memory=512Mi --concurrency=80 --min-instances=1 --max-instances=20 \
  --no-allow-unauthenticated

# Or build and deploy from source (Dockerfile or buildpacks)
gcloud run deploy orders --source=. --region=europe-west1
```

On GKE, the same image is deployed with a Deployment and exposed with a Service:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 3
  selector:
    matchLabels:
      app: orders
  template:
    metadata:
      labels:
        app: orders
    spec:
      serviceAccountName: orders-ksa
      containers:
      - name: orders
        image: europe-west1-docker.pkg.dev/example-prod/apps/orders@sha256:3f1c...
        ports:
        - containerPort: 8080
        resources:
          requests:
            cpu: 500m
            memory: 512Mi
          limits:
            memory: 512Mi
```

| Need | Setting |
| --- | --- |
| Avoid cold starts on Cloud Run | `--min-instances` (billed while idle) and `--cpu-boost` (startup CPU boost) |
| Cap cost or protect a database from too many connections | `--max-instances` |
| One request at a time per instance (CPU-heavy or non thread-safe code) | `--concurrency=1` |
| Longer requests | `--timeout` (default 5 minutes, maximum 60 minutes) |
| gRPC or HTTP/2 end to end | `--use-http2` |
| Same image everywhere, immutable reference | Deploy by digest (`@sha256:...`) rather than a mutable tag |

> **Exam trap.** A Cloud Run container that listens on a hard-coded port other than `PORT`, or that keeps user sessions in memory, fails or loses data when Cloud Run starts more instances. The fix is in the code (read `PORT`, externalize state), not in a bigger instance.

<!-- section: geography | objectives: 1.1.3 -->
## How Google Cloud services are distributed

| Scope | Examples | Survives |
| --- | --- | --- |
| Zonal | Compute Engine VM, zonal persistent disk, zonal GKE cluster control plane, Bigtable cluster | Nothing beyond the zone |
| Regional | Cloud Run service, Cloud SQL with high availability, regional GKE cluster, regional managed instance group, Memorystore Standard tier, Cloud Tasks queue, regional bucket | Loss of one zone |
| Multi-region or global | Spanner multi-region configuration, dual-region and multi-region buckets, Firestore multi-region, Pub/Sub, global external Application Load Balancer, IAM | Loss of a region (depending on the product) |

Latency follows distance: place compute next to its data (same region), and data next to its users. A Cloud Run service in `europe-west1` calling a Cloud SQL instance in `us-central1` pays a transatlantic round trip on every query. For users on several continents, deploy the service in several regions behind a global external Application Load Balancer, which sends each user to the closest healthy backend, and add Cloud CDN for cacheable content.

<!-- section: load-balancers | objectives: 1.1.4 -->
## Use cases for load balancers

| Requirement | Load balancer |
| --- | --- |
| HTTP(S) from the internet, users worldwide, URL maps, Cloud CDN, Cloud Armor | Global external Application Load Balancer |
| HTTP(S) from the internet, TLS must terminate in one region (compliance) | Regional external Application Load Balancer |
| HTTP(S) between internal services in a VPC | Regional internal or cross-region internal Application Load Balancer |
| TCP with TLS offload, no HTTP features | Proxy Network Load Balancer |
| UDP, any IP protocol, client IP preserved, no proxy | Passthrough Network Load Balancer (external or internal) |

Application Load Balancers are proxies: they terminate the connection, route by host and path, and can send traffic to Cloud Run, Cloud Run functions and App Engine through **serverless NEGs**, to GKE Pods through container-native NEGs, or to managed instance groups. Passthrough Network Load Balancers forward packets and are the only option for UDP. On GKE, a Service of type `LoadBalancer` creates a passthrough Network Load Balancer; an Ingress or a Gateway creates an Application Load Balancer.

Put Cloud Run behind a load balancer when you need a custom domain with Google-managed certificates on a single IP, several regions behind one address, Cloud CDN, Cloud Armor or path-based routing to several services. Then set the service's ingress to `internal-and-cloud-load-balancing` so the `run.app` URL can't bypass the load balancer.

<!-- section: session-affinity | objectives: 1.1.5 -->
## Session affinity

Session affinity sends the requests of one client to the same backend so that a local cache stays warm. It is always **best effort**: it breaks when a backend becomes unhealthy, is removed, scales or reaches its capacity.

| Platform | How to enable | Mechanism |
| --- | --- | --- |
| Cloud Run | `gcloud run services update orders --session-affinity` | Cookie with a 30-day TTL, set per revision |
| Application Load Balancer backend service | `--session-affinity=GENERATED_COOKIE` (or `CLIENT_IP`, `HEADER_FIELD`, `HTTP_COOKIE`) | Cookie generated by the load balancer, client IP, a header or an application cookie |
| GKE Gateway | `GCPTrafficDistributionPolicy` (default, recommended method) or `GCPBackendPolicy` (only `GENERATED_COOKIE` or `CLIENT_IP`) | Configures the backend service; if both target the same Service, `GCPTrafficDistributionPolicy` wins |
| Kubernetes Service (inside the cluster) | `sessionAffinity: ClientIP` | kube-proxy pins a client IP to a Pod |

```yaml
apiVersion: networking.gke.io/v1
kind: GCPBackendPolicy
metadata:
  name: catalog-affinity
spec:
  default:
    sessionAffinity:
      type: GENERATED_COOKIE
      cookieTtlSec: 3600
  targetRef:
    group: ""
    kind: Service
    name: catalog
```

On Cloud Run, affinity is set per revision and takes precedence over traffic splitting; an instance with affinity still serves other clients. Don't enable load balancer session affinity on a serverless NEG: it isn't supported; use Cloud Run's own setting. Client IP affinity works poorly when many users share one IP behind a corporate NAT; prefer cookie affinity for browsers.

> **Exam trap.** Session affinity improves cache hit rates; it doesn't make state safe. If losing the session (cart, login state) is unacceptable, store it in Memorystore or Firestore. Affinity is the answer only when the stem asks for better performance from a per-instance cache.

<!-- section: caching | objectives: 1.1.6 -->
## Caching with Memorystore and Cloud CDN

| Offering | Use it for |
| --- | --- |
| Memorystore for Redis, Basic tier | Single node, no replication, no failover: development or a cache that can be rebuilt |
| Memorystore for Redis, Standard tier | Primary and replica in different zones, automatic failover, 99.9 % SLA, up to 5 read replicas; up to 300 GB |
| Memorystore for Redis Cluster | Sharded Redis for larger datasets and throughput |
| Memorystore for Valkey | Managed Valkey (open source Redis fork), cluster mode enabled (shards) or disabled, 0 to 5 replicas per shard |
| Cloud CDN | Static and cacheable HTTP responses at Google's edge, behind a global external Application Load Balancer |

Memorystore instances have only private IP addresses: Cloud Run reaches them through **Direct VPC egress** (or a Serverless VPC Access connector), GKE through the cluster's VPC.

**Cache-aside** is the usual pattern: read from the cache; on a miss, read the database, write the value to the cache with a TTL, return it. Invalidate or overwrite the key when the data changes. A TTL bounds staleness; a write-through approach (write to the database and cache together) keeps hot keys fresh at the cost of write latency.

```text
value = redis.get("product:42")
if value is null:
    value = db.query("SELECT ... WHERE id = 42")
    redis.setex("product:42", 300, value)   # TTL 300 seconds
return value
```

> **Exam trap.** An in-memory cache inside each Cloud Run instance is lost when the instance stops and differs between instances. When the stem asks for a cache shared by all instances or one that survives scale-in, the answer is Memorystore, not a bigger instance or more memory.

<!-- section: resource-requirements | objectives: 1.1.10 -->
## Defining resource requirements

**Cloud Run.** Each instance gets the CPU and memory you set: up to 8 vCPU and 32 GiB. Concurrency defaults to 80 (console) or 80 per vCPU for a new service created with gcloud, up to 1,000. Memory must hold the concurrent requests' working sets plus files written to the in-memory file system.

| Billing setting | CPU | Best for |
| --- | --- | --- |
| Request-based billing (default) | Allocated only while requests are processed | Spiky or sporadic traffic |
| Instance-based billing | Allocated for the whole life of the instance (minimum 512 MiB memory) | Background work after the response, steady traffic, health probes |

**GKE.** `requests` reserve resources and drive scheduling; `limits` cap them. A container that exceeds its memory limit is killed (OOMKilled); one that exceeds its CPU limit is throttled. The Horizontal Pod Autoscaler computes CPU and memory utilization as a percentage of requests, so it needs requests. On Autopilot, a Pod without requests gets defaults (0.5 vCPU and 2 GiB for general-purpose Pods), requests below the minimum are raised, and the allowed CPU:memory ratio is 1:1 to 1:6.5.

> **Exam trap.** A Cloud Run service that runs background threads after returning the response gets throttled to almost no CPU with request-based billing. Switch to instance-based billing or move the work to Cloud Tasks or a Cloud Run job.

<!-- section: cost-optimization | objectives: 1.1.11 -->
## Optimizing cost and resource usage

| Situation | Cost lever |
| --- | --- |
| Traffic only during business hours or in bursts | Cloud Run with request-based billing and scale to zero (no `--min-instances`) |
| Steady, predictable usage | Committed use discounts: Cloud Run CUDs (Cloud Run only) or Compute flexible CUDs (Compute Engine, GKE and Cloud Run) |
| Fault-tolerant batch work that can be interrupted | Spot VMs (Compute Engine, GKE Spot Pods or node pools), no SLA |
| Over-provisioned Pods or VMs | Rightsizing recommendations, Vertical Pod Autoscaler recommendations, lower requests |
| Idle GKE Standard nodes | Autopilot (billing by Pod requests) or the cluster autoscaler |
| Repeated identical reads | Cache in Memorystore or Cloud CDN instead of scaling the database |
| Data rarely read | Cloud Storage lifecycle rules to Nearline, Coldline or Archive |

Raising concurrency on Cloud Run lets fewer instances serve the same traffic. `--min-instances` removes cold starts but bills idle instances: use it only when the stem asks for consistent latency.

<!-- section: replication-failover | objectives: 1.1.12 -->
## Data replication for zonal and regional failover

| Product | Replication | Failover model |
| --- | --- | --- |
| Cloud SQL with high availability | Synchronous to a standby in a second zone of the region; the standby can't serve reads | Automatic zonal failover, about 60 seconds; same IP address |
| Cloud SQL read replica | Asynchronous | Serves reads; a cross-region replica can be promoted for regional disaster recovery (manual) |
| AlloyDB | Highly available primary: active and standby nodes in two zones; read pools; secondary clusters in other regions replicated asynchronously | Automatic zonal failover; promote a secondary cluster for a regional outage |
| Spanner | Synchronous, strongly consistent across zones (regional) or regions (multi-region) | Automatic; 99.99 % (regional) or 99.999 % (multi-region) availability SLA |
| Bigtable | Replication between clusters is eventually consistent; single-cluster routing gives read-your-writes | Multi-cluster routing fails over automatically; single-cluster routing needs a manual failover |
| Firestore | Synchronous across zones (regional) or regions (multi-region), strongly consistent | Automatic |
| Cloud Storage | Regional: redundant across zones. Dual-region and multi-region: asynchronous between regions, RPO 12 hours by default, 15 minutes with turbo replication (dual-region only) | Active-active, no manual failover (RTO zero) |
| Memorystore for Redis Standard tier | Replica in another zone | Automatic failover |
| Persistent disk | Zonal; regional persistent disk replicates synchronously to two zones | Attach the regional disk to a VM in the other zone |

**RPO** (how much data can be lost) is decided by synchronous versus asynchronous replication; **RTO** (how long until service resumes) by automatic versus manual failover. Synchronous replication across regions (Spanner multi-region) costs write latency.

> **Exam trap.** "Survive a zone failure with no data loss" is Cloud SQL high availability, not a read replica: a replica is asynchronous and isn't promoted automatically. "Survive a region failure with zero RPO and automatic failover for a relational database" points to Spanner multi-region.

<!-- section: key-points -->
## Key points

- Cloud Run for stateless HTTP and event code with least overhead; GKE for Kubernetes features; Compute Engine for OS-level control or software that can't be containerized.
- Containers read `PORT`, log to stdout, keep no local state and deploy by digest.
- Application Load Balancers proxy HTTP(S) and reach Cloud Run through serverless NEGs; passthrough Network Load Balancers handle UDP and preserve client IPs.
- Session affinity is best effort: Cloud Run's cookie setting, `GENERATED_COOKIE` on backend services, `GCPTrafficDistributionPolicy` (recommended) or `GCPBackendPolicy` on GKE Gateway; shared state goes to Memorystore.
- Memorystore Standard tier and Valkey replicas give failover; Memorystore is private-IP only, reached from Cloud Run with Direct VPC egress.
- HPA percentages are based on requests; Autopilot fills in default requests.
- Request-based billing throttles CPU outside requests; instance-based billing keeps it.
- Synchronous replication protects RPO; automatic failover protects RTO; Bigtable replication is eventually consistent.
