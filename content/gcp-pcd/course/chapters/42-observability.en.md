Google Cloud Observability gathers the three signals of an application (logs in Cloud Logging, metrics in Cloud Monitoring, traces in Cloud Trace) plus Error Reporting and Cloud Profiler. The exam asks how to instrument code so that these signals are useful, which tool answers which troubleshooting question, how to manage errors, how to follow one request across services with its trace ID, and what the AI-assisted features of Gemini Cloud Assist add.

<!-- section: instrument | objectives: 4.3.1 -->
## Instrumenting code: logs, metrics and traces

**Logs.** On Cloud Run, Cloud Run functions and GKE, anything written to `stdout` or `stderr` is collected. Write **structured logs**: one JSON object per line. The built-in agents parse it into `jsonPayload` and map special fields to the log entry.

```json
{"severity":"ERROR","message":"payment declined","orderId":"A-1042","logging.googleapis.com/trace":"projects/example-prod/traces/4bf92f3577b34da6a3ce929d0e0e4736","logging.googleapis.com/spanId":"00f067aa0ba902b7","logging.googleapis.com/labels":{"component":"checkout"}}
```

| Special field | Becomes |
| --- | --- |
| `severity` | Log entry severity (filterable, used by Error Reporting and alerts) |
| `message` | Main text shown in Logs Explorer |
| `httpRequest` | HTTP request details (status, latency, URL) |
| `logging.googleapis.com/trace`, `logging.googleapis.com/spanId`, `logging.googleapis.com/trace_sampled` | Link to the trace |
| `logging.googleapis.com/labels` | User-defined labels |
| `logging.googleapis.com/sourceLocation` | File, line and function |

Plain text lines are stored as `textPayload`; to give an entry a severity, write single-line JSON with a `severity` field. The Cloud Logging client libraries write structured entries and can fill trace fields for you. On Compute Engine, install the **Ops Agent** to collect logs and metrics.

**Metrics.**

| Need | Mechanism |
| --- | --- |
| CPU, memory, request count and latency of Cloud Run, GKE, load balancers | System metrics: nothing to instrument |
| Business or application counters and histograms from code | OpenTelemetry metrics SDK exported to Cloud Monitoring (custom metrics) |
| Prometheus-instrumented workloads on GKE | Google Cloud Managed Service for Prometheus, queried with PromQL |
| A metric derived from existing logs without touching code | **Log-based metric**: counter (count matching entries) or distribution (extract a value such as latency) |

Log-based metrics are named `logging.googleapis.com/user/NAME`, can extract labels from entries, are billed as custom metrics, and are **not retroactive**: they count only entries received after their creation.

```bash
gcloud logging metrics create checkout_errors \
  --description="Checkout errors" \
  --log-filter='resource.type="cloud_run_revision" AND severity>=ERROR AND jsonPayload.component="checkout"'
```

**Traces.** Google recommends a vendor-neutral framework, **OpenTelemetry**, for traces and metrics: its SDKs and auto-instrumentation libraries create spans for incoming HTTP or gRPC requests, outgoing calls and database clients, and export them (OTLP) to Cloud Trace, directly or through a collector. Add custom spans around expensive steps, with attributes such as the order ID.

**Profiles.** **Cloud Profiler** continuously samples production code with low overhead (commonly under 0.5 % averaged) and keeps profiles 30 days. Profile types depend on the language: CPU time for Go, Java and Python (not Node.js); heap for Go, Java and Node.js (not Python); wall time for Java, Node.js and Python; allocated heap, contention and threads for Go only. Use it to find which function consumes CPU or memory in production, which traces and metrics do not show.

> **Exam trap.** A log-based metric created today cannot chart last week's errors. For past data, query the logs (Logs Explorer or Observability Analytics); create the metric for alerting from now on.

<!-- section: troubleshoot | objectives: 4.3.2 -->
## Identifying and resolving issues

| Question | Tool |
| --- | --- |
| What happened to this request, what did the code log? | **Logs Explorer** (Logging query language) |
| Aggregate logs: count errors per endpoint, percentiles, joins with trace data | **Observability Analytics** (SQL on an upgraded log bucket; optional linked BigQuery dataset) |
| Is latency or error rate rising, since when, on which revision? | **Metrics Explorer**, dashboards |
| Be told when it breaks | **Alerting policy** on a metric (or on a log match) with notification channels; uptime checks for endpoints |
| Which service in the call chain is slow? | **Cloud Trace** (trace list, waterfall of spans) |
| Which function burns CPU or memory? | **Cloud Profiler** (flame graph) |
| Which exceptions are new, how often, since which version? | **Error Reporting** |

Logs Explorer queries:

```text
resource.type="cloud_run_revision"
resource.labels.service_name="orders"
severity>=ERROR
jsonPayload.orderId="A-1042"
timestamp>="2026-11-30T08:00:00Z"
```

```bash
gcloud logging read 'resource.type="k8s_container" AND resource.labels.namespace_name="shop" AND severity>=WARNING' \
  --limit=20 --freshness=1h --format=json
```

Logs land in the `_Required` bucket (audit and system logs, 400 days, cannot be changed) and the `_Default` bucket (30 days by default, configurable). Route logs with sinks to other buckets, BigQuery, Cloud Storage or Pub/Sub; exclusion filters on the `_Default` sink drop noisy logs to cut cost.

Logs Explorer does not support aggregations; Observability Analytics (formerly Log Analytics) does, with SQL:

```text
SELECT json_payload.component AS component, COUNT(*) AS errors
FROM `example-prod.global._Default._AllLogs`
WHERE severity = 'ERROR'
GROUP BY component
ORDER BY errors DESC
```

Common symptoms:

| Symptom | Likely cause and where to look |
| --- | --- |
| GKE Pod in `CrashLoopBackOff` | The container exits at start: `kubectl logs --previous`, then the application logs |
| Container `OOMKilled` | Memory limit too low or a leak: raise the limit, check Profiler heap |
| `ImagePullBackOff` | Wrong image path or missing Artifact Registry Reader for the node service account |
| Cloud Run 503 or 429 on bursts | Maximum instances reached or slow cold starts: check instance count and request latency metrics, set minimum instances |
| 403 from a Google API | Missing role for the runtime service account, or API disabled (`SERVICE_DISABLED`) |
| High tail latency on one dependency | Trace waterfall: the long span shows the slow call |

> **Exam tip.** Alert on symptoms users feel (error rate, latency SLO burn) rather than on causes such as CPU, and send the alert to a notification channel that the on-call team watches.

<!-- section: error-reporting | objectives: 4.3.3 -->
## Managing application issues with Error Reporting

Error Reporting groups errors and shows their count, first and last seen time, affected versions and a sample stack trace. Errors reach it in two ways:

- **From logs**: it scans log entries for stack traces and common error patterns, so a Cloud Run or GKE application that logs exceptions with their stack trace (with `ERROR` severity) is picked up with no extra code. A structured entry can also be marked explicitly with `"@type": "type.googleapis.com/google.devtools.clouderrorreporting.v1beta1.ReportedErrorEvent"`.
- **From the API**: the Error Reporting client libraries (Go, Java, C#, Node.js, Python, PHP, Ruby) report an error directly.

Grouping: errors with a stack trace are grouped by exception type and the five topmost frames (innermost exception for nested ones, third-party frames ignored); errors without a stack trace by message and (if present) function name, using only the first three literal tokens of the message.

| Resolution status | Meaning |
| --- | --- |
| Open | Default for a new group |
| Acknowledged | Someone is working on it |
| Resolved | Fixed; if the error occurs again, the group **reopens** and a notification is sent |
| Muted | Hidden from the default view; no notifications |

Notifications are sent when a new error group appears and when a resolved group regresses, to Monitoring notification channels (email, mobile app, Slack, webhooks), at most 20 per project per 60 minutes. Configuring them needs **Error Reporting User** plus Monitoring roles to view or create channels; viewing errors needs **Error Reporting Viewer**. A group can be linked to an issue in your bug tracker.

> **Exam trap.** Error Reporting does not analyze entries that are encrypted with customer-managed encryption keys in their log bucket, and log entries below `ERROR` from App Engine standard are ignored. An exception logged as a plain message with no stack trace and low severity may never appear as an error group.

<!-- section: trace-correlation | objectives: 4.3.4 -->
## Using trace IDs to correlate spans across services

A **trace** is one request end to end; each **span** is one operation with its own span ID, the trace ID, and the ID of its parent span. Spans from different services join the same trace only if each hop **propagates the trace context**: Cloud Trace does not do it for you.

| Header | Format | Note |
| --- | --- | --- |
| `traceparent` (W3C Trace Context) | `00-TRACE_ID-PARENT_SPAN_ID-FLAGS`: 32 hex characters, 16 hex characters, `01` = sampled | Recommended; OpenTelemetry default propagator |
| `X-Cloud-Trace-Context` | `TRACE_ID/SPAN_ID;o=1` (decimal span ID) | Legacy Google header; fallback |
| gRPC metadata | `traceparent` (or `grpc-trace-bin`) | Use `traceparent` for components you own |

```text
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
```

What the code must do:

1. Use OpenTelemetry instrumentation for the HTTP or gRPC server and clients, with the W3C propagator, so incoming context is extracted and outgoing calls carry it.
2. For asynchronous hops (Pub/Sub, Cloud Tasks), copy the context into message attributes or task headers and extract it on the consumer side.
3. Write the trace ID and span ID into each log entry (`trace`, `spanId`, `traceSampled` fields, or the `logging.googleapis.com/trace` and `logging.googleapis.com/spanId` keys in structured JSON). Logging client libraries fill them automatically from the active OpenTelemetry span or from the incoming `traceparent` or `X-Cloud-Trace-Context` header.

The `trace` field takes the bare trace ID or the legacy `projects/PROJECT_ID/traces/TRACE_ID` form. Once logs carry it, the trace details pane shows **Show logs** for the request, and Logs Explorer can filter every entry of one request across services:

```text
trace="projects/example-prod/traces/4bf92f3577b34da6a3ce929d0e0e4736"
```

> **Exam trap.** Generating a new trace ID in each service (or not forwarding the header on the outgoing call) produces several disconnected one-service traces. The fix is propagation of the incoming context, not a higher sampling rate.

> **Exam tip.** Sampling is decided at the root and carried in the flags: a log entry can carry a trace ID whose trace was not sampled, so `traceSampled` tells you whether spans exist for it.

<!-- section: ai-assisted | objectives: 4.3.5 -->
## AI-assisted observability with Gemini Cloud Assist

**Gemini Cloud Assist** brings generative AI into the console for operations. Google documents it as a **Preview** offering under the Pre-GA terms; the exam guide names AI-assisted observability, so know what it does and where it appears.

| Capability | Where | What you get |
| --- | --- | --- |
| Summarize a log entry | Logs Explorer: select the entry, then **Investigate log** in its toolbar | A plain-language summary in the Cloud Assist pane; only that entry's text is sent, without other context |
| Investigations (root-cause analysis) | Investigations page, **Investigate** button on Warning-or-higher log entries and on alerts with a resource label, the Cloud Assist chat panel, Cloud Hub, some product pages | Observations ranked from logs, metrics and configuration, probable root causes (several hypotheses when uncertain) and recommended next steps, with links to the evidence |
| Natural-language questions | Cloud Assist chat panel | Explore metrics, logs, alerts and errors by asking in plain language |
| Proactive alert investigations | Alerting policies | Related alerts clustered with a preliminary root-cause analysis |

Operating rules:

- Set up Gemini Cloud Assist for the user and the project first. An investigation runs with the access of the user or service account that runs it; its creator becomes Investigation Owner (`roles/geminicloudassist.investigationOwner`) on it.
- Since 2026-04-10, creating and running investigations is limited to customers with a Premium Support contract or access granted by their account team.
- Gemini Cloud Assist may process data in any Google Cloud location: do not enable it on projects with data residency or customer-managed encryption key requirements.
- Validate the output: it can be plausible and wrong. With a support package, an investigation can be handed to a support case.

> **Exam trap.** AI assistance speeds up diagnosis but does not replace instrumentation: without structured logs, trace propagation and metrics, an investigation has little evidence to rank. When a stem requires a generally available, deterministic mechanism (alerting, SLO monitoring, log-based metrics), choose that, not the Preview assistant.

<!-- section: key-points -->
## Key points

- Structured JSON on `stdout` with `severity`, `message` and the `logging.googleapis.com/trace` and `spanId` keys; plain `stderr` text has no severity.
- Metrics: system metrics for free, OpenTelemetry or Managed Service for Prometheus for custom metrics, log-based counters and distributions (not retroactive).
- OpenTelemetry is the recommended instrumentation for traces and metrics; Cloud Profiler finds CPU and memory hot spots (profile types vary by language).
- Logs Explorer for single events, Observability Analytics SQL for aggregation, Metrics Explorer and alerts for trends, Trace for latency, Error Reporting for exceptions.
- Error Reporting groups by exception type and top frames; statuses Open, Acknowledged, Resolved (reopens on recurrence), Muted (no notifications).
- Propagate `traceparent` on every hop, including message attributes for Pub/Sub and Cloud Tasks, and write the trace ID into logs.
- Gemini Cloud Assist (Preview): log summaries, investigations with root causes and next steps; mind access limits, data location and validation.
