Optimization starts with evidence: how applications and AI agents actually perform, and what Google's recommenders have found in your usage. This chapter covers application performance monitoring with Application Monitoring, golden signals, Cloud Trace and Cloud Profiler; monitoring agents deployed on Gemini Enterprise Agent Platform with OpenTelemetry generative AI telemetry; and Active Assist insights and recommendations. Questions ask which signal or tool answers a performance question with the least effort, and how to find and act on recommendations at scale.

<!-- section: application-performance | objectives: 5.1.1 -->
## Application performance monitoring

Measure performance with the **golden signals** of each service: **latency** (as percentiles: p50, p95, p99), **traffic** (requests per second), **errors** (rate of failed requests) and **saturation** (how full the most constrained resource is: CPU, memory, connections, queue depth). Tie latency and errors to SLOs so that optimization targets user impact.

| Platform | Built-in performance signals |
| --- | --- |
| Cloud Run | Request count, request latencies (distribution), container instance count, CPU and memory utilization, billable instance time |
| GKE | Container CPU and memory usage against requests and limits, restarts, node allocatable; Managed Service for Prometheus for application metrics |
| Compute Engine and MIGs | CPU, disk and network without agent; memory and process metrics with the Ops Agent; autoscaler utilization |
| Load balancers | Request count, backend and total latencies, response codes per backend |
| Databases | Query Insights (Cloud SQL, AlloyDB), BigQuery job statistics |

**Application Monitoring** builds the application view for you: register the services and workloads of an application in **App Hub** (or deploy it with Application Design Center), configure the observability scope, and Application Monitoring generates dashboards per application, service and workload with golden signals (traffic, latency and error rate on these dashboards; saturation comes from the resource metrics), logs, open alerts and application attributes (environment, criticality, owners), plus a **topology** graph of traffic between components. Telemetry from supported infrastructure is labeled with the App Hub application, so you can filter Logs Explorer, Metrics Explorer and Trace Explorer by application. Application metrics and traces carry these labels when the code is instrumented with OpenTelemetry or exposes Prometheus metrics through Managed Service for Prometheus.

**Code-level performance:**

| Tool | Answers | Facts |
| --- | --- | --- |
| **Cloud Trace** | Where request time goes across services | OpenTelemetry; 30-day retention; Trace Explorer percentiles and span filters |
| **Cloud Profiler** | Which function consumes CPU, heap or wall time in production | CPU time (Go, Java, Python), heap (Go, Java, Node.js), wall time (Java, Node.js, Python), contention and threads (Go); commonly under 0.5 % overhead averaged; profiles kept 30 days, downloadable |
| **Error Reporting** | Which errors grew after a release | Groups stack traces, links to versions |
| Query Insights | Which statement loads the database | Per-query load, plans, application tags |

```bash
# Profile a Python service: its runtime service account needs Cloud Profiler Agent
gcloud projects add-iam-policy-binding shop-prod \
  --member='serviceAccount:checkout@shop-prod.iam.gserviceaccount.com' \
  --role=roles/cloudprofiler.agent
```

Workflow for a performance regression: compare latency percentiles before and after the release (Metrics Explorer or the Cloud Deploy rollout's metrics), open Trace Explorer filtered on the slow span, then compare Profiler flame graphs of the two versions (Profiler filters by service version) to find the new hot function.

> **Exam trap.** Saturation is what predicts trouble: a service at 40 % CPU with a connection pool at 100 % is saturated. Scaling out compute doesn't help when the bottleneck is a database, a quota or a downstream service; the trace and saturation metrics show which.

<!-- section: agent-performance | objectives: 5.1.1 -->
## Agent performance monitoring

AI agents deployed on **Gemini Enterprise Agent Platform** (on **Agent Runtime**), and the MCP servers they call, send metrics, traces and logs in **OpenTelemetry** format to Google Cloud Observability. Traces and prompt-and-response logs follow the **OpenTelemetry semantic conventions for generative AI**, which describe agent steps, model calls, tool calls, retrieval and token usage in a standard way.

Where to look, in the agent's console page:

| Tab or view | Shows |
| --- | --- |
| **Observability** (Overview, Evaluation, Models, Tools, Usage, Logs) | Sessions, turns per session, invocations, input and output tokens, latency p50, p95 and p99, p95 latency per model and per tool, error rates, model call counts, quota failures, tool call counts, container CPU and memory |
| **Traces** | One session as a graph of spans with each step's inputs and outputs |
| **Topology** | The agent's inbound and outbound dependencies (models, tools, MCP servers) |
| Trace Explorer | GenAI spans marked, with an Inputs/Outputs tab and a GenAI-attributes filter |

Agent Runtime metrics in Cloud Monitoring are sampled every 60 to 120 seconds and can take up to about 7 minutes to appear, so alerts on them need windows longer than that delay.

What to monitor and why:

| Signal | Tells you | Typical action |
| --- | --- | --- |
| p95 latency per model and per tool | Which step makes the agent slow | Faster model for simple steps, cache tool results, parallel tool calls |
| Tokens per session | Cost and prompt growth | Trim context, summarize history, cap output tokens |
| Quota failures (HTTP 429) | Capacity shortfall on model calls | Retry with backoff, Provisioned Throughput for steady critical traffic |
| Tool errors, sessions with no tool called | Broken integrations or poor tool selection | Fix the tool, improve descriptions, evaluate |
| Turns per session | Users repeating themselves | Review quality with evaluations |

Agents built with the **Agent Development Kit (ADK)** and agents not built with ADK both have documented paths to emit this telemetry; for agents hosted elsewhere (GKE, Cloud Run), instrument with the OpenTelemetry SDK and export to Cloud Trace, Cloud Logging and Cloud Monitoring the same way as any service. Treat prompts and responses in logs as potentially sensitive: control who can read them (log views, field-level access) and how long they are kept.

> **Exam tip.** "Find which tool call makes the support agent slow" → the agent's traces (or Trace Explorer with GenAI spans) and p95 latency per tool, not CPU of the container. "Requests fail with quota errors at peak" → a capacity question (backoff, Provisioned Throughput), visible as quota failures in the agent's metrics.

<!-- section: active-assist | objectives: 5.1.2 -->
## Active Assist insights and recommendations

**Active Assist** is Google Cloud's portfolio of tools that analyze your configuration and usage and propose improvements. Two objects:

| Object | What it is | States |
| --- | --- | --- |
| **Insight** | A machine-generated finding (for example a firewall rule never hit, a role with unused permissions, a resource consistently underused). Categories: cost, security, performance. Can stand alone or be the evidence behind a recommendation | `ACTIVE`, `ACCEPTED` (content then frozen, kept 90 days), `DISMISSED` |
| **Recommendation** | A proposed change with its estimated impact (cost, security, performance, reliability, manageability, sustainability) and the operations to apply it | `ACTIVE`, `CLAIMED`, `SUCCEEDED`, `FAILED`, `DISMISSED` |

Each is produced by a **recommender** or **insight type** identified by an ID, at a location (zone, region or global) and scope (project, folder, organization, billing account).

| Recommender or insight type | Finds |
| --- | --- |
| `google.compute.instance.MachineTypeRecommender` | Over- or under-provisioned VMs |
| `google.compute.instance.IdleResourceRecommender` | Idle VMs |
| `google.compute.disk.IdleResourceRecommender` | Unattached persistent disks |
| `google.iam.policy.Recommender` | Excess IAM permissions |
| `google.compute.firewall.Insight` | Shadowed, unused or overly permissive firewall rules |
| `google.resourcemanager.projectUtilization.Recommender` | Unattended projects |
| Committed use discount recommenders | Steady usage worth a commitment |

Where to find them: the **Recommendations** (Active Assist) page in the console for all categories, product pages (a hint next to an oversized VM), the FinOps hub for cost, Cloud Hub's Optimization page, the Recommender API and gcloud, and a scheduled **BigQuery export** (BigQuery Data Transfer Service) to analyze recommendations and insights across the organization.

```bash
gcloud recommender insights list --project=shop-prod --location=global \
  --insight-type=google.compute.firewall.Insight
gcloud recommender recommendations list --project=shop-prod --location=europe-west1-b \
  --recommender=google.compute.instance.MachineTypeRecommender \
  --format='table(name,primaryImpact.category,stateInfo.state)'
gcloud recommender recommendations mark-claimed RECOMMENDATION_ID --project=shop-prod \
  --location=europe-west1-b --recommender=google.compute.instance.MachineTypeRecommender --etag=ETAG
```

Operating recommendations as a DevOps team:

- Review the impact and the evidence (insights) before applying; some recommendations can be applied in one click, but in production apply them through the normal change process (infrastructure as code, then mark `CLAIMED` and `SUCCEEDED`), or the next Terraform run reverts the change.
- Mark `DISMISSED` with a reason when a recommendation doesn't apply (a VM sized for a monthly peak), so it stops reappearing in reviews.
- Export to BigQuery and build a recurring report or dashboard per team; route high-impact items as tickets.
- Recommenders need enough history: a newly created resource has none.

> **Exam tip.** "Identify oversized VMs and unused firewall rules across 200 projects with the least effort" → Active Assist recommendations and insights, exported to BigQuery for an organization-wide view, not a custom script over Monitoring metrics. Applying a recommendation directly in the console on a Terraform-managed resource creates drift.

<!-- section: key-points -->
## Key points

- Golden signals: latency percentiles, traffic, errors, saturation; tie them to SLOs.
- Application Monitoring: App Hub application plus observability scope gives generated dashboards, golden signals, topology and application labels across Logs, Metrics and Trace Explorer.
- Trace for where time goes, Profiler for which function (30-day profiles, low overhead), Error Reporting for new errors, Query Insights for SQL.
- Agents on Agent Runtime: OpenTelemetry GenAI telemetry; Observability, Traces and Topology tabs; watch latency per model and tool, tokens, quota failures, tool errors; metrics delayed up to about 7 minutes.
- Active Assist: insights (findings, `ACTIVE`, `ACCEPTED`, `DISMISSED`) and recommendations (`ACTIVE`, `CLAIMED`, `SUCCEEDED`, `FAILED`, `DISMISSED`); `gcloud recommender insights list` and `recommendations list`; BigQuery export for scale; apply through IaC.
