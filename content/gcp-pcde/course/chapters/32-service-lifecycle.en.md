A service lives through planning, launch, years of maintenance and, one day, retirement. At each stage the DevOps engineer must make sure there is enough capacity, that the platform scales on its own, and that every incident and every release feeds improvements back into the system. Exam questions describe a service at one stage of that life and ask which practice, quota or reservation decision, autoscaling setting or feedback mechanism meets the requirement with the least risk and toil.

<!-- section: service-management | objectives: 3.2.1 -->
## Managing the service lifecycle

| Stage | What SRE practice requires | Google Cloud tools |
| --- | --- | --- |
| Planning | User journeys, SLIs and SLOs, dependency map, capacity forecast, architecture review | Cloud Monitoring services and SLOs, Architecture Framework reliability pillar, quotas |
| Production readiness | **Production readiness review** (PRR): monitoring, alerting, runbooks, on-call, backups, rollback tested, load tested, security review | Dashboards, burn-rate alerts, playbook links in alert documentation |
| Deployment and launch | **Launch checklist**, progressive rollout, capacity in place before announcement, feature flags | Cloud Deploy canary and approvals, Cloud Run traffic splitting, reservations |
| Maintenance | Patching and upgrades without user impact, toil reduction, SLO reviews, capacity reviews | GKE release channels, maintenance windows and exclusions, MIG rolling updates, OS patch management (VM Manager), Active Assist |
| Retirement | Announce deprecation, migrate users, watch traffic go to zero, remove access, delete resources, keep data as policy requires | Traffic metrics and logs, IAM removal, project shutdown, log and backup retention |

Maintenance details that come up:

- **GKE**: enroll clusters in a **release channel** (Rapid, Regular, Stable, Extended) for automatic, tested upgrades; control *when* with **maintenance windows** and block upgrades during critical periods with **maintenance exclusions**. Surge or blue-green node pool upgrades limit disruption; PodDisruptionBudgets protect availability.
- **Compute Engine**: MIG rolling updates with `--max-surge` and `--max-unavailable`; live migration for host maintenance on standard VMs; OS patch jobs and patch deployments from VM Manager.
- **Toil** (manual, repetitive, automatable, without lasting value) is capped: SRE practice keeps it under about half of an engineer's time and automates the rest.

Retirement must be deliberate:

- Measure remaining callers (request logs by client, Cloud Audit Logs for APIs) before switching off; publish a timeline.
- Revoke service account roles and Workload Identity Federation bindings of the retired service, delete its secrets and keys (scheduled destruction).
- Shutting down a project stops billing and resources and keeps it recoverable for 30 days; a **lien** on a project prevents accidental deletion of projects that must survive (its gcloud command is still in the alpha track, `gcloud alpha resource-manager liens create`).
- Export logs, data and backups required by retention rules before deleting their buckets.

> **Exam trap.** A service launched without a PRR, runbooks or alerting is not "done". If the stem asks what to do before handing a new service to the SRE team, the answer is a production readiness review against agreed SLOs, not a bigger machine type.

<!-- section: capacity-planning | objectives: 3.2.2 -->
## Capacity planning: quotas, limits, reservations and Dynamic Workload Scheduler

Forecast **organic** growth (trend of existing users) and **inorganic** growth (launches, marketing events, migrations); validate with load tests; provision for peak plus redundancy (N+1 or N+2 so one zone or one instance group can fail during the peak).

**Quotas and limits.**

| | Quota | System limit |
| --- | --- | --- |
| Meaning | Per-project (or per-region) cap on usage, protecting you and the platform | Fixed constraint of the product |
| Change | Request an adjustment in Cloud Quotas (console Quotas & System Limits, Cloud Quotas API) | Cannot be raised: redesign |
| Kinds | Allocation quotas (vCPUs, IP addresses, GPUs per region) and rate quotas (API requests per minute) | Example: maximum items per resource |

- Request increases **well before** a planned peak; some are approved automatically, others need review.
- **Quota adjuster** monitors usage and requests increases (about 10–20 %) before you reach supported quotas; it never lowers quotas and skips quotas with a manual cap. Enable it per project in the console (Quotas & System Limits, Configurations); folder and organization settings use a Preview API.
- Alert on quota usage with Cloud Monitoring (quota usage and limit metrics) so a pipeline or autoscaler does not fail with `QUOTA_EXCEEDED` during an incident.
- A quota is not a capacity guarantee: a zone can still be out of a machine type.

**Guaranteeing capacity.**

| Need | Option |
| --- | --- |
| VMs of a given shape must be available in a zone at any moment (failover, peak) | **On-demand reservation** (billed whether used or not; combine with committed use discounts for price) |
| Capacity needed from a known future date | **Future reservation** |
| Reservation used by several projects | Shared reservation |
| GPUs or TPUs for a short job (fine-tuning, batch inference) with a flexible start | **Flex-start** (Dynamic Workload Scheduler): waits for capacity, then runs uninterrupted up to 7 days; MIG resize requests create all VMs together |
| GPUs or TPUs for a fixed window with assured capacity | **Calendar mode** future reservation (Dynamic Workload Scheduler), up to 90 days |
| Cheapest interruptible capacity | Spot VMs (no guarantee, can be reclaimed at any time) |

```bash
gcloud compute reservations create checkout-peak \
  --zone=europe-west1-b --vm-count=40 \
  --machine-type=n4-standard-8 --require-specific-reservation
```

> **Exam trap.** Raising a quota does not reserve hardware, and a committed use discount does not reserve hardware either: it is a pricing commitment. "Must be able to start 40 VMs in this zone during Black Friday" is a reservation; "lower cost of steady usage" is a CUD.

<!-- section: autoscaling | objectives: 3.2.3 -->
## Autoscaling MIGs, Cloud Run and GKE

**Managed instance groups.**

| Setting | What to know |
| --- | --- |
| Signals | Average CPU utilization, load balancing serving capacity, Cloud Monitoring metrics, schedules. With several signals, the largest recommendation wins |
| Predictive autoscaling | Forecasts cyclical load and scales out ahead of it; CPU signal only; for apps with long initialization |
| Initialization period | Ignores metrics from VMs still booting; too short causes over-scaling, too long slows reaction |
| Scale-in controls | Limit how many VMs can be removed over a time window, to avoid dropping capacity after a short dip |
| Schedules | Minimum replicas for known events (business hours, a sales event) |
| Not autoscalable | Unmanaged instance groups, stateful MIGs |

**Cloud Run.**

| Setting | Behaviour |
| --- | --- |
| Signals | Request concurrency and CPU utilization (target 60 % each); not memory |
| Concurrency | Maximum concurrent requests per instance (default 80, up to 1000); set 1 for single-threaded code |
| Maximum instances | Caps cost and protects downstream systems (for example a database's connection limit); per revision (`--max-instances`) or per service (`--max`, no new revision) |
| Minimum instances | Keeps warm instances to avoid cold starts; billed while idle; needed for background work outside requests |
| Scale to zero | Default; only an incoming request scales from zero |
| Manual scaling | `--scaling=N` runs a fixed instance count |

When instances are at their limit, Cloud Run holds excess requests briefly, then returns **429**.

**GKE.**

| Autoscaler | Scales | Note |
| --- | --- | --- |
| Horizontal Pod Autoscaler | Pod replicas on CPU, memory, custom or external metrics | Requires resource requests |
| Vertical Pod Autoscaler | Pod CPU and memory requests | Do not combine with HPA on the same CPU or memory metric |
| Cluster autoscaler | Nodes of a node pool, based on pending Pods | Scale-down respects PodDisruptionBudgets |
| Node auto-provisioning | Creates node pools with the shape pending Pods need | Standard clusters |
| Autopilot | Nodes managed by Google from Pod requests | You manage only Pods and their requests |

```bash
gcloud run deploy checkout --image=europe-west1-docker.pkg.dev/example-prod/apps/checkout:2.4.0 \
  --region=europe-west1 --concurrency=40 --min-instances=2 --max-instances=200

kubectl autoscale deployment checkout -n shop --cpu-percent=60 --min=3 --max=50
```

> **Exam trap.** Cloud Run scaling to hundreds of instances can exhaust a Cloud SQL connection limit: cap maximum instances (and use a connection pool) rather than raising database size first. And an HPA with no CPU requests on its Pods cannot compute utilization.

<!-- section: feedback-loops | objectives: 3.2.4 -->
## Feedback loops for continuous improvement

Reliability improves only if what happens in production changes what the team does next.

| Loop | Input | Output |
| --- | --- | --- |
| Blameless postmortem | Incident timeline, logs, metrics, decisions | Root causes and contributing factors, **owned and tracked action items** with priorities |
| Error budget policy | Budget consumption per SLO | Release freeze or acceleration, reliability work in the next sprint |
| SLO review (quarterly) | SLO attainment, user complaints, business changes | Tightened, relaxed or new SLOs and SLIs |
| Toil review | Time spent on manual operations | Automation backlog |
| Delivery metrics (DORA) | Throughput: deployment frequency, lead time for changes, failed deployment recovery time. Instability: change failure rate, deployment rework rate (added by DORA to the classic four keys) | Pipeline and process improvements |
| Recommendations | Active Assist (rightsizing, idle resources, IAM), cost reports | Changes applied through infrastructure as code |
| User and support feedback | Tickets, synthetic monitors, client telemetry | New SLIs, priority of fixes |

Postmortem rules: written for every incident above an agreed severity or one that consumed a large share of the error budget; blameless (focus on systems and processes, not people); shared widely; action items have owners and due dates, and their completion is reviewed. Repeated incidents with the same unfixed cause mean the loop is broken.

> **Exam tip.** "The same outage happened three times" is answered by tracking postmortem action items to completion and automating the fix (for example a policy, a test in the pipeline or an alert), not by adding more on-call engineers or writing a longer runbook.

<!-- section: key-points -->
## Key points

- Lifecycle: plan with SLOs, PRR before launch, launch checklist, progressive rollout, maintenance windows and exclusions, deliberate retirement (callers measured, access revoked, data retained).
- Quotas cap usage and can be raised (quota adjuster can do it ahead of need); system limits cannot; neither guarantees hardware.
- Reservations guarantee zonal capacity; CUDs only lower price; Flex-start (up to 7 days) and calendar mode (up to 90 days) obtain GPUs and TPUs.
- MIG autoscaling on CPU, load balancing, metrics, schedules; predictive for slow starters; initialization period and scale-in controls.
- Cloud Run scales on concurrency and CPU (60 % targets): concurrency default 80, cap max instances to protect databases, min instances against cold starts.
- GKE: HPA for replicas, VPA for requests (not both on the same metric), cluster autoscaler or Autopilot for nodes.
- Feedback loops: blameless postmortems with tracked actions, error budget policy, SLO reviews, toil reduction, DORA metrics.
