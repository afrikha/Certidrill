Observability starts with getting the right signals into Cloud Logging, Cloud Monitoring and Cloud Trace at a reasonable cost. Exam questions ask which agent, library or service collects a given log or metric (on VMs, GKE, Cloud Run, the network, a service mesh, another cloud or an AI agent), how to cut log volume without losing what audits need, how to probe an endpoint before users notice a failure, and how to turn a log line or an application value into a metric you can alert on.

<!-- section: collect-logs | objectives: 4.1.1 -->
## Collecting and importing logs

| Source | How logs arrive | Notes |
| --- | --- | --- |
| Compute Engine VMs | **Ops Agent** (Fluent Bit for logs, OpenTelemetry Collector for metrics and traces) | Replaces the legacy Logging and Monitoring agents, which are deprecated. Config in `/etc/google-cloud-ops-agent/config.yaml` |
| GKE | Built-in: system and workload logs (container stdout and stderr) | Logging components chosen per cluster (system, workloads, API server, scheduler...) |
| Cloud Run, Cloud Run functions, App Engine | Built-in: stdout and stderr plus request logs | A JSON line on stdout becomes a structured entry (`severity`, `message`, trace fields) |
| Google Cloud APIs | **Cloud Audit Logs** | See table below |
| VPC networks | **VPC Flow Logs** | Sample of TCP/UDP flows per VM interface, configurable sampling, aggregation interval and metadata |
| Service mesh | **Cloud Service Mesh** proxies | Access logs and telemetry from the Envoy sidecars, no application change |
| Any application, any environment | **OpenTelemetry** SDKs and Collector, or Cloud Logging client libraries | OTLP into Google Cloud through the Telemetry (OTLP) API (`telemetry.googleapis.com`) |
| On-premises, other clouds | OpenTelemetry Collector, Logging API, or a partner agent | Write with an identity federated through Workload Identity Federation |

**Cloud Audit Logs.**

| Type | Enabled | Cost | Stored in |
| --- | --- | --- | --- |
| Admin Activity | Always, cannot be disabled | No charge | `_Required` bucket (400 days) |
| System Event | Always | No charge | `_Required` |
| Data Access | **Off by default** (except BigQuery); enable per service and per log type (ADMIN_READ, DATA_READ, DATA_WRITE) | Charged, can be very large | `_Default` |
| Policy Denied | On by default; can be excluded | Charged | `_Default` |

Ops Agent configuration combines receivers, processors and pipelines:

```yaml
logging:
  receivers:
    orders_app:
      type: files
      include_paths: [/var/log/orders/*.json]
  processors:
    parse_orders:
      type: parse_json
  service:
    pipelines:
      orders:
        receivers: [orders_app]
        processors: [parse_orders]
```

The VM's service account needs `roles/logging.logWriter` and `roles/monitoring.metricWriter`.

> **Exam trap.** "Who changed the firewall rule?" is answered by Admin Activity audit logs, which are always there. "Who read objects in this bucket?" needs Data Access logs, which must have been enabled **before** the access: audit logs are not retroactive.

<!-- section: optimize-logs | objectives: 4.1.2 -->
## Optimizing log volume and cost

Every log entry passes through the **Log Router**; **sinks** decide where it goes. Each project has a `_Required` sink (cannot be changed or disabled; Admin Activity, System Event and some access transparency logs, kept 400 days at no charge) and a `_Default` sink (everything else, to the `_Default` bucket, 30 days by default, retention configurable).

Cost levers:

| Lever | Effect |
| --- | --- |
| **Exclusion filter** on a sink | Matching entries are not stored by that sink: no ingestion charge for it. Exclusions apply **per sink**: an entry excluded from `_Default` still goes to other sinks that match |
| **Sampling** with `sample(insertId, 0.95)` in an exclusion | Drops 95 % of the matching entries and keeps a representative 5 % of high-volume, low-value logs |
| Fix at the source | Lower application log level in production, stop logging health checks and successful requests, set GKE logging components to what you need |
| VPC Flow Logs settings | Lower sampling rate, longer aggregation interval, metadata excluded, enable only on subnets that need them |
| Data Access logs | Enable only for the services and log types an audit needs; exempt noisy principals |
| Retention | Keep `_Default` short; route long-term compliance logs to a dedicated bucket or to Cloud Storage |
| Routing | Send logs needed only for archive to Cloud Storage, analytics to BigQuery or a log bucket with Observability Analytics |

Logging charges for ingested storage beyond a monthly free allotment per project and for retention beyond the default period; there is no charge for `_Required`.

```bash
gcloud logging sinks update _Default \
  --add-exclusion=name=debug-logs,filter='severity=DEBUG'

gcloud logging sinks update _Default \
  --add-exclusion=name=lb-success-sample,filter='resource.type="http_load_balancer" AND httpRequest.status<400 AND sample(insertId, 0.95)'
```

> **Exam trap.** An exclusion on `_Default` alone does not stop a second sink (for example an aggregated sink to BigQuery) from receiving the same entries, and excluded entries cannot be searched later. If an exclusion would remove logs required by an audit, route those logs to a cheaper destination such as Cloud Storage instead of excluding them.

<!-- section: collect-metrics | objectives: 4.1.3 -->
## Collecting metrics

| Source | Metrics come from |
| --- | --- |
| Google Cloud services (Cloud Run, GKE, load balancers, Cloud SQL, Pub/Sub...) | Built-in system metrics, no setup |
| Compute Engine guest OS and third-party apps (Nginx, MySQL, JVM...) | **Ops Agent** integrations |
| Kubernetes workloads exposing `/metrics` | **Google Cloud Managed Service for Prometheus**: managed collection with `PodMonitoring` (namespaced) or `ClusterPodMonitoring` |
| Applications | OpenTelemetry SDK to a collector or to the OTLP endpoint; Ops Agent OTLP receiver on VMs |
| Networking | Load balancer and VPC metrics, VPC Flow Logs, Network Intelligence Center (Performance Dashboard, Network Topology) |
| Cloud Service Mesh | Golden signals per service from the proxies: request count, latency, errors; service topology |
| Other clouds and on-premises | Managed Service for Prometheus self-deployed collection or OpenTelemetry Collector running there; AWS accounts can be added to a metrics scope |

Managed collection is enabled by default on GKE Autopilot (1.25 and later, cannot be disabled) and on Standard clusters from 1.27; turn it on for older clusters with `gcloud container clusters update CLUSTER --enable-managed-prometheus --region=REGION`. Use **self-deployed collection** to keep existing prometheus-operator configurations. Data is queried with **PromQL** in Cloud Monitoring and Grafana.

```yaml
apiVersion: monitoring.googleapis.com/v1
kind: PodMonitoring
metadata:
  name: orders
  namespace: shop
spec:
  selector:
    matchLabels:
      app: orders
  endpoints:
  - port: metrics
    interval: 30s
```

Ops Agent OTLP receiver (gRPC on port 4317, Ops Agent 2.37.0 or later): with the default `metrics_mode: googlemanagedprometheus`, metrics land as `prometheus.googleapis.com/` with sample-based billing; with `googlecloudmonitoring`, as `workload.googleapis.com/`. Spans go to Cloud Trace.

> **Exam tip.** A team already running Prometheus on GKE that wants managed, long-term, global storage without operating Prometheus servers: Managed Service for Prometheus. Not a self-managed Prometheus on a VM, not rewriting metrics to custom metrics.

<!-- section: synthetic-monitors | objectives: 4.1.4 -->
## Uptime checks and synthetic monitors

| | Uptime check | Synthetic monitor |
| --- | --- | --- |
| Tests | One request: HTTP, HTTPS or TCP (public checks can add ICMP pings); validates status and content | A scripted flow: login, checkout, multi-step API calls, broken links |
| Runs | From checkers in several regions you choose | A Node.js 2nd gen Cloud Run function using the open source Synthetics SDK (Mocha template, broken-link checker, custom) |
| Private targets | Private uptime checks reach internal IPs (VMs, internal L4 load balancers) | Not covered |
| Result | Check passed/failed metrics and latency, optional logs | Pass/fail, duration, logs and traces of each run |
| Alerting | Alerting policy on the check | Alerting policy on the monitor |

Limits: 100 uptime checks and 100 synthetic monitors per metrics scope (synthetic monitors can be raised by request). Public checks and synthetic monitors cannot be created inside an enabled VPC Service Controls perimeter; private uptime checks can. The synthetic monitors page prints no launch stage.

Synthetic probes measure what a user would see when real traffic is low (night, new region, before launch) and catch broken journeys that per-request metrics miss.

> **Exam trap.** An uptime check on the home page stays green while the checkout flow is broken. "Detect failures in a multi-step user journey before customers report them" is a synthetic monitor.

<!-- section: custom-metrics | objectives: 4.1.5 -->
## Custom metrics and log-based metrics

| Type | Prefix | Source |
| --- | --- | --- |
| User-defined (custom) metric | `custom.googleapis.com/` | Monitoring API or client libraries, OpenTelemetry exporters |
| Agent and OTLP metric | `workload.googleapis.com/` | Ops Agent (Monitoring mode) |
| Prometheus metric | `prometheus.googleapis.com/` | Managed Service for Prometheus, OTLP default mode |
| User-defined log-based metric | `logging.googleapis.com/user/` | A filter on log entries |

**Log-based metrics** turn logs into time series:

- **Counter**: number of matching entries (for example `severity>=ERROR` from the payments service).
- **Distribution**: values extracted from a field (for example latency in a JSON payload) with a regular expression or field path, giving percentiles.
- **Labels** extracted from fields (up to 10 user-defined labels per metric) split the metric; high-cardinality labels (user IDs, request IDs) explode cost and should be avoided. A label can't be deleted, renamed or retyped once created (only its extractor and description change): to drop a label, create a new metric without it and move dashboards and alerts to it.
- They count only entries received **after** creation: **not retroactive**. They can be scoped to a project or to a log bucket.
- A **user-defined** metric counts every matching entry received by the Logging API, including entries that an exclusion filter keeps out of the buckets; a **system** log-based metric counts only included (stored) entries.

```bash
gcloud logging metrics create payment_failures \
  --description="Payment authorization failures" \
  --log-filter='resource.type="cloud_run_revision" AND resource.labels.service_name="payments" AND jsonPayload.event="auth_failed"'
```

Choose custom metrics written by the application when the value never appears in logs or must be precise and cheap at high volume; choose log-based metrics when the signal is already logged and you cannot change the code.

> **Exam trap.** A log-based metric created today shows no data for last week's incident. To analyse history, query the logs (Logs Explorer, Observability Analytics); to alert from now on, create the metric.

<!-- section: emit-telemetry | objectives: 4.1.6 -->
## Emitting logs and metrics from services and agents

| Platform | Logs | Metrics and traces |
| --- | --- | --- |
| GKE | Write to stdout or stderr; JSON lines become structured entries | Managed Service for Prometheus scrapes `/metrics`; OpenTelemetry Collector for OTLP; Workload Identity Federation for GKE gives the collector its identity |
| Cloud Run | stdout or stderr; JSON with `severity`, `message` and `logging.googleapis.com/trace` correlates logs with traces | Built-in request metrics; custom metrics through an OpenTelemetry Collector **sidecar** container or direct export |
| Gemini Enterprise Agent Platform, Agent Development Kit | ADK (1.17.0 and later) has built-in OpenTelemetry instrumentation: `adk web --otel_to_cloud` locally; for deployments to Agent Platform set `GOOGLE_CLOUD_AGENT_ENGINE_ENABLE_TELEMETRY=true`; the agent's identity writes traces with Cloud Telemetry Traces Writer (`roles/telemetry.tracesWriter`) | Traces to Cloud Trace (spans such as `call_llm`), prompts and responses as log events in Cloud Logging, metrics to Cloud Monitoring, through the Telemetry (OTLP) API |
| Developer tools and local agents (for example Antigravity) | Instrument with OpenTelemetry and export with a federated or service account identity | Same OTLP path |

Structured log line from a Cloud Run service:

```json
{"severity": "ERROR", "message": "payment declined", "orderId": "A-1042", "logging.googleapis.com/trace": "projects/example-prod/traces/4bf92f3577b34da6a3ce929d0e0e4736"}
```

ADK telemetry settings to know: `OTEL_SERVICE_NAME` names the service; `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=EVENT_ONLY` records prompts and responses as events; `ADK_CAPTURE_MESSAGE_CONTENT_IN_SPANS=false` keeps message content (and possible PII) out of span attributes. The writing identity needs Cloud Telemetry Traces Writer, Logs Writer and Monitoring Metric Writer, plus Vertex AI User to call models; readers need Logs Viewer, Monitoring Viewer and Cloud Trace User. Enable the Telemetry, Logging, Monitoring and Cloud Trace APIs.

> **Exam tip.** For agents, the reliable answer is OpenTelemetry into Cloud Trace, Cloud Logging and Cloud Monitoring with least-privilege writer roles, and prompt content kept out of spans when PII is a concern. Gemini Cloud Assist investigation features are Preview or shut down and are never the collection mechanism.

<!-- section: key-points -->
## Key points

- Ops Agent on VMs (legacy agents deprecated); GKE and Cloud Run collect stdout and stderr automatically; OpenTelemetry and the OTLP endpoint everywhere else.
- Admin Activity and System Event audit logs are always on and free; Data Access is off by default, charged, and not retroactive.
- Exclusions and `sample()` cut cost per sink; `_Required` cannot be changed; fix noisy sources and route archives to Cloud Storage.
- Managed Service for Prometheus: default on recent GKE clusters, `PodMonitoring`, PromQL; self-deployed collection for existing operators and other environments.
- Uptime checks probe one endpoint; synthetic monitors (Cloud Run function, Synthetics SDK) probe user journeys.
- Log-based metrics (counter, distribution) are not retroactive; avoid high-cardinality labels; custom metrics use `custom.googleapis.com/`.
- ADK and Agent Platform emit traces, logs and metrics through OpenTelemetry; keep message content out of spans.
