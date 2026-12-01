Site reliability engineering turns "how reliable should this service be?" into numbers that drive decisions: service level indicators (SLIs) measure what users experience, service level objectives (SLOs) set the target, and the error budget says how much unreliability the team can still spend on change. When an incident happens, the first job is to stop user impact (drain, add capacity, roll back), not to find the root cause. Exam questions ask you to pick the right SLI, compute or interpret an error budget, choose a burn-rate alert, justify a reliability target by its cost, and choose the fastest safe mitigation.

<!-- section: sli-slo-sla | objectives: 3.1.1 -->
## SLIs, SLOs and SLAs

| Term | Definition | Owned by | Example |
| --- | --- | --- | --- |
| SLI | A ratio of good events to valid events, measured as close to the user as possible | Engineering | Share of checkout requests answered with a non-5xx status in under 400 ms |
| SLO | A target for an SLI over a compliance period | Engineering and product | 99.5 % of checkout requests good over a rolling 28 days |
| SLA | A contract with consequences (credits) if a lower target is missed | Business, legal | 99 % monthly availability, otherwise service credits |

Rules the exam applies:

- **SLA looser than SLO.** The internal SLO must be stricter so the team reacts before the contract is breached.
- **Measure at the user's edge.** Load balancer logs or metrics, client-side or synthetic probes beat CPU or VM health. CPU, memory and queue depth are *causes*, not SLIs.
- **Few SLIs per user journey.** Typical SLI types: **availability** (good responses / valid requests), **latency** (requests under a threshold / valid requests, often at a percentile), quality, freshness (data pipelines), correctness, throughput, durability.
- **Exclude invalid events**: health checks, requests from load tests, 4xx caused by the client (a 429 caused by your own throttling is a failure).
- **100 % is the wrong target**: users cannot tell 100 % from 99.99 % behind their own network, and it leaves no room for change.

In **Cloud Monitoring**, you define a **service**, then SLOs on it:

| Service type | How it appears | SLI options |
| --- | --- | --- |
| App Engine, Cloud Service Mesh (single GKE cluster), Istio on GKE | Detected automatically | Availability, latency or other |
| GKE namespace, service or workload; Cloud Run service | Candidate you select | Other (custom metric, including a Managed Service for Prometheus metric) |
| Anything else | Custom service | Other |

| SLO setting | Options |
| --- | --- |
| Evaluation | **Request-based** (good requests / total requests) or **windows-based** (good windows / total windows, with a goodness threshold per window) |
| Custom SLI shape | **Distribution cut** (share of a distribution metric inside a range, for latency) or **time-series ratio** (good / total time series) |
| Compliance period | **Rolling window** of 1 to 30 days or **calendar** period (the error budget resets at the end of each period) |
| Limit | Up to 500 SLOs per service |

```json
{
  "displayName": "Checkout latency: 99.5% under 400 ms, rolling 28 days",
  "goal": 0.995,
  "rollingPeriod": "2419200s",
  "serviceLevelIndicator": {
    "requestBased": {
      "distributionCut": {
        "distributionFilter": "metric.type=\"run.googleapis.com/request_latencies\" resource.type=\"cloud_run_revision\" resource.label.\"service_name\"=\"checkout\"",
        "range": { "min": 0, "max": 400 }
      }
    }
  }
}
```

> **Exam trap.** Windows-based SLOs hide short outages inside "good" windows and punish a single bad minute of low traffic as much as a busy one. When the stem cares about the share of user requests affected, choose a request-based SLO.

<!-- section: error-budgets | objectives: 3.1.2 -->
## Error budgets and burn-rate alerts

**Error budget** = (1 − SLO) × valid events in the compliance period. With a 99.5 % SLO and 10 million requests in 28 days, 50,000 requests may fail. The budget is a shared currency: as long as some remains, the team ships; when it runs out, the **error budget policy** (agreed in advance by product and engineering) applies, typically a freeze on feature releases except fixes and reliability work until the budget recovers, and a postmortem if one incident consumed a large share.

**Burn rate** = how fast the budget is spent relative to the rate that would exactly exhaust it at the end of the period. Burn rate 1 = on track to use 100 % of the budget; 10 = the budget would be gone in a tenth of the period.

Cloud Monitoring alerting policies on SLOs use the **`select_slo_burn_rate`** time-series selector with a **lookback period** (burn-rate alerts support lookbacks up to 24 hours). Google's starting points:

| Alert | Threshold | Lookback | Catches | Notification |
| --- | --- | --- | --- | --- |
| Fast burn | 10× baseline | 1–2 hours | A sudden outage consuming budget quickly | Page the on-call |
| Slow burn | 2× baseline | 24 hours | A low-grade problem that would exhaust the budget before the period ends | Ticket, next business day |

Shorter lookbacks detect faster but are noisy at low traffic: raise the threshold rather than shorten further. Use both alerts together.

Where error budgets come from on Google Cloud:

- **Cloud Service Mesh**: services are detected automatically with availability and latency SLIs from the mesh proxies, so SLOs and budgets need no instrumentation in the application.
- **Cloud Run**: request count (with response code class) and request latency metrics per service and revision give availability and latency SLIs; select the service as a candidate in Cloud Monitoring and define the SLO.
- **Cloud Monitoring** shows SLO status, remaining error budget and burn rate per SLO; budgets are also visible in dashboards.

> **Exam trap.** Alert on the symptom users feel (SLO burn rate), not on causes such as CPU above 80 %. And a page on every error is wrong: an SLO alert fires only when the budget is at risk.

<!-- section: cost-of-nines | objectives: 3.1.3 -->
## The opportunity cost of reliability

| SLO | Allowed downtime per 30 days | Per year |
| --- | --- | --- |
| 99 % | 7.2 hours | 3.65 days |
| 99.5 % | 3.6 hours | 1.83 days |
| 99.9 % | 43.2 minutes | 8.76 hours |
| 99.95 % | 21.6 minutes | 4.38 hours |
| 99.99 % | 4.32 minutes | 52.6 minutes |
| 99.999 % | 25.9 seconds | 5.26 minutes |

Each extra nine costs roughly an order of magnitude more: multi-zone then multi-region redundancy, automated failover, slower and more careful releases, more on-call engineering. The **opportunity cost** is the features not shipped and the experiments not run because the budget is too small to absorb risk.

How to choose:

- Start from what users and the business need (revenue impact of downtime, contractual SLA), not from what the infrastructure can do.
- A service cannot be more available than its **critical dependencies in series**: two dependencies at 99.9 % each cap the service near 99.8 %. Redundant components in parallel raise availability.
- Compare the cost of the next nine with the cost of the downtime it avoids. If an extra nine costs more than the outages it prevents, keep the lower target.
- A budget consistently unspent means the SLO is stricter than needed or releases are too cautious: ship faster or run more experiments. A budget consistently overspent means invest in reliability or relax the SLO with the business.

> **Exam tip.** "Users have not complained, the team rarely ships and the SLO is always met with budget left" points to spending the budget (more releases, chaos tests), not to tightening the SLO.

<!-- section: drain-redirect | objectives: 3.3.1 -->
## Draining and redirecting traffic

Mitigate first, investigate later: move users away from the failing component.

| Situation | Action |
| --- | --- |
| One backend (zone, MIG, NEG) of a load balancer misbehaves | Set its **capacity scaler** to 0 on the backend service (fully drained: no new traffic, which goes to the other backends). A value of 0 isn't allowed when the backend service has only one backend; removing a backend or instance instead triggers **connection draining** for in-flight requests |
| Unhealthy instances or endpoints | Health checks remove them; **outlier detection** on the backend service ejects endpoints that return errors |
| Whole region degraded | Global external Application Load Balancer sends traffic to the next closest healthy region automatically when backends fail health checks; Cloud DNS **failover** or geolocation routing policies with health checks for DNS-based designs |
| Bad Cloud Run revision | Send 100 % of traffic to the previous revision (seconds, no rebuild) |
| GKE node to maintain or suspect | `kubectl cordon` then `kubectl drain`: Pods are evicted gracefully, respecting PodDisruptionBudgets |
| Service mesh | Shift weights between versions or subsets in routing rules; circuit breaking to stop cascading failures |

```bash
gcloud compute backend-services update-backend web-backend --global \
  --instance-group=web-mig-euw1 --instance-group-region=europe-west1 \
  --capacity-scaler=0

gcloud run services update-traffic checkout --region=europe-west1 \
  --to-revisions=checkout-00041-xoz=100

kubectl cordon gke-prod-pool-1-a1b2 && kubectl drain gke-prod-pool-1-a1b2 \
  --ignore-daemonsets --delete-emptydir-data
```

> **Exam trap.** Deleting the failing instances or backends destroys evidence and capacity. Drain them (capacity scaler 0, cordon) so they stop serving but stay available for debugging.

<!-- section: add-capacity | objectives: 3.3.2 -->
## Adding capacity

When the cause is load (traffic spike, retry storm after a dependency recovers), add capacity fast:

| Platform | Fast lever |
| --- | --- |
| MIG | Raise the autoscaler maximum, or `resize` the group; regional MIGs spread new VMs across zones |
| Cloud Run | Raise maximum instances (`--max` at service level applies without a new revision); keep minimum instances warm for cold starts |
| GKE | Scale the Deployment or raise the HPA maximum; raise node pool autoscaling limits; Autopilot adds nodes for pending Pods |
| Databases | Add read replicas, scale up the instance |

```bash
gcloud compute instance-groups managed update-autoscaling web-mig \
  --region=europe-west1 --max-num-replicas=60

gcloud run services update checkout --region=europe-west1 --max=400
```

Capacity is only fast if it is available: **quotas** must have headroom (request increases before peak events), and critical zonal capacity can be guaranteed with **reservations**. Shed load gracefully (rate limiting with Cloud Armor, return degraded responses, disable non-essential features) when capacity cannot grow fast enough.

> **Exam tip.** If adding instances does not help because a downstream database is saturated, more frontends make it worse. Limit concurrency, add caching or replicas, or shed load.

<!-- section: rollback | objectives: 3.3.3 -->
## Rollback strategies

If an incident starts right after a change, **roll back first**: it is the fastest, best-understood mitigation. Roll forward with a fix only when rollback is impossible or slower.

| Platform | Rollback |
| --- | --- |
| Cloud Deploy | `gcloud deploy targets rollback`: creates a new rollout of the previous successful release on that target, keeping audit history |
| Cloud Run | Traffic back to the previous revision (`update-traffic --to-revisions`), revisions are immutable |
| GKE | `kubectl rollout undo deployment/NAME` (or redeploy the previous manifest through GitOps by reverting the commit) |
| MIG | `rolling-action start-update` with the previous instance template; canary versions roll back by setting the canary target size to 0 |
| Feature flag | Turn the feature off without any deployment |
| Infrastructure as code | Revert the commit and apply; avoid console fixes that drift from code |

```bash
gcloud deploy targets rollback prod --delivery-pipeline=checkout \
  --region=europe-west1

kubectl rollout undo deployment/checkout -n shop

gcloud compute instance-groups managed rolling-action start-update web-mig \
  --region=europe-west1 --version=template=web-tmpl-v41 --max-unavailable=0
```

Make rollback possible before you need it:

- Keep previous images in Artifact Registry (cleanup policies must keep recent versions) and reference them by digest.
- **Database changes** must be backward compatible (expand, migrate, contract), otherwise the old code cannot run against the new schema and rollback fails.
- Progressive delivery (canary, traffic splitting) limits the blast radius and makes rollback a traffic change.
- With GitOps, the Git revert is the rollback; a manual `kubectl` change is reverted by the sync agent.

> **Exam trap.** In Cloud Deploy, "promote the previous release again" or "create a new release from old code" is slower and noisier than `targets rollback`. And debugging in production while users suffer is never the first step: mitigate, then find the root cause in the postmortem.

<!-- section: key-points -->
## Key points

- SLI = good events / valid events measured near the user; SLO = target over a period; SLA = contract, looser than the SLO.
- Request-based SLOs count requests; windows-based count good windows; rolling or calendar compliance periods.
- Error budget = (1 − SLO) × valid events; an error budget policy freezes features when it is spent.
- Burn-rate alerts with `select_slo_burn_rate`: fast burn 10× over 1–2 hours pages, slow burn 2× over 24 hours tickets.
- Each nine costs about ten times more; dependencies in series cap availability; spend unused budget.
- Mitigate before debugging: capacity scaler 0 and connection draining, Cloud Run traffic to the previous revision, cordon and drain, raise autoscaling maxima within quota, roll back with `gcloud deploy targets rollback`, `kubectl rollout undo` or the previous template.
