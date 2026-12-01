A DevOps engineer owns the bill of the platform as much as its uptime. The exam gives you a service with a cost problem (a logging bill that doubled, idle clusters, an AI feature that spends too many tokens) and asks for the action that cuts cost without breaking the stated requirement: availability, latency, compliance or low operational overhead. This chapter covers observability costs, Spot VMs, rightsizing and autoscaling, discounts and network tiers, Active Assist recommenders, per-workload levers on GKE, Cloud Run and Compute Engine, and the cost controls of generative AI: Provisioned Throughput and token consumption.

<!-- section: observability-costs | objectives: 5.2.1 -->
## Observability costs

Know what is billed and what is free; most "reduce the observability bill" questions are answered by that list.

| Signal | Billed | Free |
| --- | --- | --- |
| Cloud Logging | $0.50 per GiB stored in a log bucket (includes 30 days of retention); $0.01 per GiB per month beyond 30 days; vended network logs (VPC Flow Logs, Firewall Rules Logging, Cloud NAT) $0.25 per GiB with no free allotment | First 50 GiB per project per month; routing (Log Router); Log Analytics queries; the `_Required` bucket (Admin Activity and System Event audit logs, 400 days) |
| Cloud Monitoring, byte-based | Custom metrics, user-defined log-based metrics, Ops Agent third-party metrics: per MiB ingested, from $0.2580 per MiB, cheaper at volume | First 150 MiB per billing account; Google Cloud system metrics; system-defined log-based metrics |
| Managed Service for Prometheus | Per sample: $0.06 per million for the first 50 billion samples, cheaper at volume | Nothing beyond the tiers |
| Monitoring API reads | $0.50 per million time series returned (since October 2, 2025), first million free; console reads free | Write calls |
| Uptime checks and synthetic monitors | $0.30 per 1,000 regional executions (1 million free per project); synthetic monitors $1.20 per 1,000 executions | |
| Cloud Trace | $0.20 per million spans ingested, first 2.5 million per billing account free | Spans generated automatically by Cloud Run and Cloud Run functions |

Alerting policies are free today; Google has announced charges per metric reference and per point returned, starting no sooner than September 1, 2027.

**Levers, from most to least effective:**

| Problem | Action |
| --- | --- |
| Noisy debug or health-check logs fill `_Default` | **Exclusion filter** on the `_Default` sink: excluded entries are neither stored nor charged (exception: VPC Flow Logs sent to Logging and then excluded still incur VPC Flow Logs charges; lower their sampling at the source instead) |
| You need only a fraction of high-volume logs (load balancer requests) | Exclusion filter with `sample()` to keep, for example, 10 % |
| Logs kept for compliance for years | Route with a sink to Cloud Storage (Archive class) or BigQuery instead of long retention in a log bucket |
| Same log routed to three buckets | Each bucket charges again: keep one copy |
| Data Access audit logs enabled everywhere | Enable them only for the services and projects that need them; they are off by default except for BigQuery |
| Prometheus bill grows with cardinality | Drop unneeded series with relabeling, remove high-cardinality labels (user ID, request ID), lengthen the scrape interval (30 s instead of 10 s halves samples) |
| Trace volume | Head-based sampling in the OpenTelemetry SDK (for example `TraceIdRatioBased` at 0.1) |
| Ops Agent process metrics | Already billed at 5 % of the standard rate; disable the receivers you don't use |

```bash
# Exclude 90 % of successful load balancer request logs from the _Default sink
gcloud logging sinks update _Default \
  --add-exclusion=name=lb-sample,filter='resource.type="http_load_balancer" AND httpRequest.status<400 AND sample(insertId, 0.9)'
```

> **Exam trap.** An exclusion filter belongs to **one sink**: excluding logs from the `_Default` sink does not stop another sink from routing them, and excluded logs are lost unless another sink keeps them. A user-defined log-based metric only counts entries that arrive after it is created, and it is itself billed as a custom metric. Admin Activity audit logs can't be excluded or deleted, and they are free.

> **Exam tip.** "Reduce Cloud Logging cost but keep the logs for an audit in five years" → a sink to a Cloud Storage bucket with a cheap storage class plus an exclusion on `_Default`, not a 5-year retention on the log bucket.

<!-- section: spot-vms | objectives: 5.2.2 -->
## Spot VMs

Spot VMs use spare Compute Engine capacity at up to 91 % off on-demand prices (VMs, GPUs, TPUs, Local SSD); the price can change up to once a day. They are the latest version of preemptible VMs, without the old 24-hour limit.

| Property | Spot VM |
| --- | --- |
| Preemption | Any time, when Compute Engine needs the capacity; availability varies by zone and machine type |
| Shutdown | Best-effort shutdown period of up to 30 seconds; the `preempted` metadata value turns `TRUE`; use a shutdown script to checkpoint |
| Termination action | `STOP` (default, the VM stays `TERMINATED` with its disks) or `DELETE` |
| Runtime | No minimum or maximum, unless you set a run duration |
| SLA | None; no live migration, no automatic restart |
| Discounts | Not covered by CUDs (resource-based or compute flexible); not eligible for SUDs |
| Free tier credits | Don't apply |

```bash
gcloud compute instance-templates create render-spot \
  --machine-type=c3-standard-8 --provisioning-model=SPOT \
  --instance-termination-action=DELETE
gcloud compute instance-groups managed create render-mig \
  --template=render-spot --size=20 --zone=europe-west1-b
```

A **managed instance group** with a Spot template recreates preempted VMs when capacity returns; with instance flexibility (several machine types) it favours types with lower observed preemption rates. On GKE, use **Spot node pools** (`gcloud container node-pools create ... --spot`) in Standard, or **Spot Pods** in Autopilot (`nodeSelector: cloud.google.com/gke-spot: "true"`), and keep a regular node pool for workloads that must not be interrupted.

| Workload | Spot? |
| --- | --- |
| Batch rendering, CI runners, data processing with checkpoints, stateless workers behind a queue | Yes |
| Dev and test environments that tolerate restarts | Yes |
| Stateless web tier | Only as extra capacity on top of standard VMs or nodes |
| Databases, stateful single instances, jobs that cannot restart, anything with an SLA | No |

> **Exam trap.** Spot VMs are never the answer for a workload that "must not be interrupted" or "must meet an SLA". And a stopped Spot VM still bills its disks: with `STOP`, delete what you don't restart.

<!-- section: resource-optimization | objectives: 5.2.3 -->
## Optimizing resource usage for cost and efficiency

Cost optimization is a loop: make cost visible, remove waste, size to real demand, then commit to the steady baseline.

| Step | Actions |
| --- | --- |
| Visibility | **Labels** on every resource (`team`, `env`, `app`) and project per environment; Cloud Billing export to BigQuery (detailed usage cost) for chargeback; **GKE cost allocation** to split cluster costs by namespace and label; budgets with alerts |
| Remove waste | Delete idle VMs, unattached persistent disks, unused static external IP addresses (billed more when unattached), old snapshots and images; shut down abandoned projects |
| Schedule | Stop non-production VMs at night and on weekends (instance schedules), scale GKE dev node pools to zero, let Cloud Run scale to zero |
| Rightsize | Apply machine type recommendations; custom machine types when the ratio of vCPU to memory doesn't match a predefined type; newer machine series for better price-performance |
| Autoscale | MIG autoscaler on CPU, load balancing utilization or a custom metric; GKE cluster autoscaler, HPA and VPA; Cloud Run maximum instances |
| Storage | Lifecycle rules to Nearline, Coldline, Archive or Autoclass; delete expired objects; Artifact Registry cleanup policies to delete untagged and old images |
| Commit | CUDs only for the baseline left after rightsizing |

> **Exam tip.** Order matters: rightsize and remove idle resources **before** buying commitments. A commitment bought for an oversized fleet locks in the waste for one or three years, and it can't be cancelled.

<!-- section: cost-planning | objectives: 5.2.4 -->
## Infrastructure cost planning: discounts and network tiers

**Committed use discounts (CUDs)** trade a one-year or three-year commitment for a lower price. Neither type can be cancelled: you pay for the full term whether you use it or not.

| | Resource-based CUD | Compute flexible CUD (spend-based) |
| --- | --- | --- |
| Commitment | Amount of vCPUs, memory, GPUs, Local SSD, sole-tenant nodes or OS licenses, in **one region**, for one machine series | Minimum **hourly spend** |
| Scope | Project and region; shared across the billing account's projects if CUD sharing is on (default for billing accounts created since June 16, 2026) | Billing account, across projects and **regions** |
| Services | Compute Engine SKUs used by Compute Engine, GKE and others | Compute Engine, GKE and Cloud Run |
| Discount | Up to 55 %, up to 70 % for memory-optimized series | About 16–28 % for one year, 17–63 % for three years (46 % for most series) |
| Assured capacity | Yes, with attached reservations | No |
| Best for | Stable, predictable usage of a known machine series in a known region | Steady overall spend that moves between series, regions or products |

Resource-based CUDs apply first, then compute flexible CUDs; the rest is billed on demand. Compute flexible commitments can't be used for Spot or preemptible VMs. Some older spend-based CUDs migrate automatically to a new consumption model based on discounts instead of credits; the console shows the date.

**Sustained use discounts (SUDs)** are automatic: once a resource runs more than 25 % of a month, each further hour is cheaper, up to **30 %** net for a full month on N1 (and M1, M2, GPUs on N1) and **20 %** on N2, N2D and C2. They apply only to the listed series (not E2 or the newer series), only to Compute Engine and GKE VMs, and never to usage already covered by a CUD.

| Usage pattern | Plan |
| --- | --- |
| 24/7 baseline for three years, same region and series | Three-year resource-based CUD |
| Steady spend that shifts between regions or between Compute Engine and Cloud Run | Compute flexible CUD |
| Variable load above the baseline | On demand (SUD where eligible) plus autoscaling |
| Interruptible batch | Spot VMs |
| Capacity must be guaranteed for an event or failover | Reservation (attached to a resource-based CUD to get the discount) |

**Network Service Tiers** set how internet traffic travels:

| | Premium Tier (default) | Standard Tier |
| --- | --- | --- |
| Routing | Enters and leaves Google's network at the edge closest to the user; crosses the world on Google's backbone | Uses the public internet; enters and leaves Google's network in the region of the resource |
| Cost | Higher internet egress price | Lower internet egress price |
| Load balancing | Global external Application Load Balancer, global anycast IP, multi-region failover | Regional load balancers and regional IP addresses only |
| Fits | Global users, latency-sensitive services | Users close to one region, cost-sensitive traffic such as bulk downloads |

> **Exam trap.** A CUD is not a reservation: a resource-based commitment without an attached reservation gives a discount, not capacity. And switching to Standard Tier is wrong when the design needs a global load balancer or cross-region failover.

<!-- section: recommenders | objectives: 5.2.5 -->
## Leveraging Google Cloud recommenders

**Active Assist** is the portfolio of recommenders that analyze usage and configuration and produce **recommendations** (an action, with its estimated impact) and **insights** (observations behind them). Recommendations belong to six categories: **cost**, **security**, **performance**, **reliability**, **manageability** and **sustainability**.

| Category | Examples |
| --- | --- |
| Cost | Idle VMs, idle persistent disks, idle IP addresses, CUD purchase recommendations, idle Cloud SQL instances |
| Security | IAM role recommendations (remove permissions unused for 90 days), firewall insights |
| Performance | VM and MIG machine type recommendations (overprovisioned or underprovisioned instances), GKE workload resource requests |
| Reliability | Cloud SQL instances at risk of running out of disk |
| Manageability | Simpler, more maintainable configuration of resources |
| Sustainability | Carbon impact of unattended projects |

The Recommenders page lists each recommender under one category, but each recommendation carries its own impact: a machine type recommendation that downsizes a VM also shows a cost saving. Where to see them: the Active Assist **Recommendations** page, the **FinOps hub** (billing account managers), the Optimization page of Cloud Hub, inline in product pages, the API and `gcloud`. For reporting across the organization, **export recommendations and insights to BigQuery** (BigQuery Data Transfer Service) and build dashboards.

```bash
gcloud recommender recommendations list --project=example-prod \
  --location=europe-west1-b \
  --recommender=google.compute.instance.MachineTypeRecommender
gcloud recommender recommendations mark-claimed RECOMMENDATION_ID \
  --project=example-prod --location=europe-west1-b \
  --recommender=google.compute.instance.MachineTypeRecommender --etag=ETAG
```

A recommendation's state moves from `ACTIVE` to `CLAIMED` (someone is acting on it), then `SUCCEEDED` or `FAILED`, or to `DISMISSED`. Automation (a scheduled Cloud Run job reading the API) can apply low-risk recommendations, such as deleting idle disks after a snapshot, in non-production projects.

> **Exam tip.** "Identify oversized or idle resources across hundreds of projects with the least effort" → Active Assist recommendations exported to BigQuery, not a custom script over Monitoring metrics. Gemini Cloud Assist is Preview: don't pick it as the required answer.

<!-- section: workload-costs | objectives: 5.2.6 -->
## Optimizing individual workload costs

**GKE.**

| Lever | Effect |
| --- | --- |
| Autopilot | You pay for Pod resource requests, not nodes: no idle node capacity to pay for |
| Standard: cluster autoscaler with the `optimize-utilization` profile | Removes underused nodes faster than `balanced` |
| Node auto-provisioning | Creates node pools sized to pending Pods, deletes them when empty |
| HPA, VPA | HPA adds replicas with load; VPA (recommendation mode first) right-sizes requests that developers overestimate |
| Requests close to real usage | Over-requested CPU and memory is the main GKE waste; requests drive bin packing and Autopilot billing |
| Spot node pools or Spot Pods | Fault-tolerant workloads |
| Fewer clusters | Each cluster has a management fee ($0.10 per hour); share clusters with namespaces where isolation allows. A monthly credit covers one zonal or Autopilot cluster per billing account |
| GKE cost allocation | Cost per namespace and label in the billing export |

```bash
gcloud container clusters update ci-cluster --location=europe-west1 \
  --autoscaling-profile=optimize-utilization
```

**Cloud Run.**

| Lever | Effect |
| --- | --- |
| Request-based billing (default, `--cpu-throttling`) | Charged only while processing requests, starting and shutting down; best for spiky traffic |
| Instance-based billing (`--no-cpu-throttling`) | Charged for the whole instance life; needed for background work after the response; can be cheaper for high, steady traffic |
| Concurrency | Raise from 1 to the value the code supports: fewer instances for the same traffic |
| Minimum instances | Remove cold starts but bill idle instances; set to 0 for non-production |
| Maximum instances | Caps cost and protects downstream databases |
| CPU and memory | Size to measured usage; instance-based billing needs at least 512 MiB |
| Compute flexible CUD | Covers steady Cloud Run spend |

**Compute Engine.** Rightsize with recommendations, choose E2 for general purpose low-cost VMs or custom machine types for odd ratios, autoscale MIGs (with scale-in controls for slow-starting apps), schedule non-production VMs, use Spot for interruptible work, Balanced persistent disk or Hyperdisk sized to need, and delete unattached disks and IP addresses.

> **Exam trap.** Setting Cloud Run minimum instances "to save money" is backwards: they reduce latency and add cost. For a service that does background processing after returning a response, request-based billing is wrong because CPU is throttled outside requests.

<!-- section: provisioned-throughput | objectives: 5.2.7 -->
## Using Provisioned Throughput to control costs

**Provisioned Throughput** (Gemini Enterprise Agent Platform, formerly Vertex AI) is a **fixed-cost, fixed-term subscription** that reserves throughput for a supported generative AI model in chosen locations. You buy **generative AI scale units (GSUs)**; each GSU gives a model-specific throughput in tokens per second. Terms: 1 week, 1 month, 3 months or 1 year, at a fixed weekly or monthly price.

| Consumption option | Use when |
| --- | --- |
| Standard pay-as-you-go | Variable or low traffic, experiments |
| Provisioned Throughput | Production chatbots and agents with high, steady traffic; predictable cost and latency |
| Batch inference | Large, non-urgent jobs: 50 % discount, 24-hour target turnaround |
| Flex PayGo (Preview) | Latency-tolerant work at 50 % off Standard PayGo; Preview, so not a required answer |

How requests are handled, controlled by the `X-Vertex-AI-LLM-Request-Type` header:

| Header value | Behavior |
| --- | --- |
| None (default) | Uses Provisioned Throughput; a request that exceeds the remaining quota is processed and billed **pay-as-you-go** (shown as **spillover**) |
| `dedicated` | Provisioned Throughput only; over quota returns **HTTP 429**, so no pay-as-you-go charge |
| `shared` | Bypasses Provisioned Throughput and uses pay-as-you-go; for development and experiments |

```text
X-Vertex-AI-LLM-Request-Type: dedicated
```

Size the order with the calculation page from peak queries per second and input and output tokens, then monitor (traffic monitoring is in Preview): the Provisioned Throughput dashboard shows total GSUs, peak usage, average utilization and how often the limit was reached; metrics such as `consumed_throughput` and `dedicated_gsu_limit` have a `request_type` dimension (`dedicated`, `spillover`, `shared`). Google recommends alerts at 80 % and 90 % utilization. Dashboards aggregate per minute, so short bursts can spill over even when average utilization looks low. Context caching with Provisioned Throughput is in Preview.

> **Exam trap.** "The budget for the AI feature must never exceed the subscription" → send `dedicated` (accept 429s and retry with backoff). The default lets overflow spill to pay-as-you-go. Conversely, a dev team hitting production capacity should send `shared` so it doesn't consume the GSUs.

<!-- section: token-consumption | objectives: 5.2.8 -->
## Optimizing token consumption

Generative AI cost is mostly tokens: input, output (more expensive) and thinking tokens. Reduce each.

| Technique | Saves |
| --- | --- |
| **Context caching** | Implicit caching is on by default: cached input tokens get a 90 % discount on Gemini 2.5 and 3 models (95 % on Gemini 4 and later, 75 % on Gemini 2). Put the large, shared content (system instructions, documents) at the **start** of the prompt and send similar requests close together. Explicit caches (default TTL 60 minutes) add a storage charge per hour |
| Batch inference | 50 % off for non-urgent jobs; on Gemini 3 and later it stacks with the cache discount |
| Smaller model | Flash or Flash-Lite instead of Pro for classification, extraction and routing; use the large model only where quality requires it |
| Limit output | `maxOutputTokens`, concise answer instructions, structured output (JSON schema) instead of prose |
| Limit thinking | A lower thinking budget or level for simple tasks |
| Smaller prompts | Retrieval (RAG) of the relevant chunks instead of whole documents; summarize long conversation history; remove redundant examples |
| Measure | `countTokens` before sending; `usageMetadata` in responses (`promptTokenCount`, `candidatesTokenCount`, `cachedContentTokenCount`); token metrics in Cloud Monitoring per model |
| Avoid waste | Cache identical answers in the application (Memorystore), cap retries, stop agent loops with a step limit |

```json
{
  "contents": [{"role": "user", "parts": [{"text": "Classify this ticket: ..."}]}],
  "generationConfig": {"maxOutputTokens": 64, "responseMimeType": "application/json"}
}
```

> **Exam trap.** Putting the variable part of the request (user question, timestamp) before the long shared context defeats implicit caching, because caching matches the **prefix**. And Provisioned Throughput doesn't reduce tokens: it fixes the price of a throughput level; token techniques reduce how much of it you need.

<!-- section: key-points -->
## Key points

- Logging: $0.50 per GiB beyond 50 GiB per project; exclusion filters (per sink, `sample()`) and sinks to cheap storage cut cost; `_Required` is free; log-based metrics are billed as custom metrics and not retroactive.
- Prometheus is billed per sample: lower cardinality and longer scrape intervals; trace sampling in OpenTelemetry.
- Spot VMs: up to 91 % off, preempted any time, no SLA, not covered by compute flexible CUDs; MIGs recreate them; never for uninterruptible work.
- Rightsize and delete idle resources, then commit. Resource-based CUD (region, series, up to 55–70 %, reservations) vs compute flexible CUD (spend, across regions, Compute Engine, GKE, Cloud Run); no cancellation.
- SUDs: automatic, up to 30 % (N1) or 20 % (N2, N2D, C2), not stacked with CUDs.
- Standard Tier is cheaper but regional only; Premium for global load balancing.
- Active Assist: cost, security, performance, reliability, manageability, sustainability; export to BigQuery for fleet-wide reports.
- GKE: Autopilot bills requests, `optimize-utilization`, VPA, Spot, fewer clusters. Cloud Run: request-based billing, concurrency, min instances cost money.
- Provisioned Throughput: GSUs, fixed term; default overflow = pay-as-you-go spillover; `dedicated` = 429 instead; `shared` = bypass.
- Tokens: prefix caching, batch, smaller models, output and thinking limits, RAG, `countTokens`.
