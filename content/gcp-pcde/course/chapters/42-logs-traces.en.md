Once telemetry is collected, a DevOps engineer has to find the right entries fast, keep them for as long as the business requires at a sensible cost, keep personal data out of reach, and follow one request across services. This chapter covers Logs Explorer and Observability Analytics, routing and retention with the Log Router, protecting sensitive data in logs, and distributed tracing with OpenTelemetry and Cloud Trace. Exam questions usually give a requirement (find a cause, retain 7 years, hide a field from developers, correlate a slow request) and ask for the cheapest or least-effort way to meet it.

<!-- section: logs-explorer | objectives: 4.2.1 -->
## Analyzing logs with Logs Explorer and Observability Analytics

**Logs Explorer** (Logging > Logs Explorer) is the interactive tool for finding entries: a query pane using the Logging query language, a **Fields** pane (resource type, log name, severity and other facets with counts), a **histogram** of matching entries coloured by severity over the time range, and the results. Useful features:

| Need | Feature |
| --- | --- |
| Search other projects or a subset of a bucket | **Refine scope** (projects, log scopes, log views) |
| Watch entries arrive | **Stream logs** (live tailing) |
| Reuse a query | **Recent**, **Saved** and shared queries in the query library |
| Turn a query into monitoring | **Actions** > Create metric (log-based metric), Create log alert, Create sink |
| Jump between signals | On an entry with a trace: view trace details, show all logs for the trace |
| Group by a field and count | **Observability Analytics** (SQL) on an upgraded bucket |

Query language reminders that decide exam answers:

```text
resource.type="k8s_container"
resource.labels.namespace_name="checkout"
severity>=ERROR
jsonPayload.orderId:"A-1042"
timestamp>="2026-11-30T08:00:00Z" AND timestamp<="2026-11-30T09:00:00Z"
NOT httpRequest.status=200
SEARCH("connection reset")
```

- Comparisons on one line each are joined by an implicit `AND`; `AND`, `OR`, `NOT` must be uppercase (lowercase `and`, `or`, `not` are read as search terms).
- `:` is "has" (substring), `=~` a regular expression (unanchored and case-sensitive), `severity>=ERROR` works because severity is ordered.
- Restricting `resource.type`, `logName` and the time range first is what keeps queries fast; a bare word scans every field.
- `gcloud logging read` uses the same filter and searches the last day by default (`--freshness=1d`).

**Observability Analytics** (formerly Log Analytics) runs SQL on log buckets upgraded to use it, at no extra query charge from the Observability Analytics page; a **linked BigQuery dataset** is needed to query from BigQuery or join with business tables. Use it for aggregation questions that Logs Explorer can't answer (top error messages, p95 latency by service, requests per client):

```text
SELECT
  JSON_VALUE(resource.labels.service_name) AS service,
  COUNT(*) AS errors
FROM `example-prj.global._Default._AllLogs`
WHERE severity = 'ERROR'
  AND timestamp > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR)
GROUP BY service
ORDER BY errors DESC
```

**AI-assisted analysis.** In Logs Explorer, selecting an entry and choosing **Investigate log** sends the text of that single entry to **Gemini Cloud Assist**, which returns a summary and explanation in the Cloud Assist pane. Limits to know: only that entry is sent (no context from other entries or resources), Gemini Cloud Assist may store data in any Google Cloud region, so the documentation advises against enabling its API in projects with data residency or CMEK requirements, and the output must be validated. Gemini Cloud Assist is a **Preview** offering and its **investigations** (multi-signal root-cause analysis) require Premium Support or account-team access since 2026-04-10.

> **Exam trap.** AI-assisted summaries help a human read one entry; they don't replace a query, a log-based metric or an alert. "Count how many requests failed per customer over the last week" is an Observability Analytics (SQL) question, not a Gemini one, and "be paged when this error appears" is a log-based alert.

<!-- section: export-retention | objectives: 4.2.2 -->
## Exporting and retaining logs

Every project, folder, organization and billing account has a **Log Router**. Each **sink** applies one inclusion filter and its own exclusion filters, and writes matching entries to one destination. Exclusions apply **per sink**: excluding entries from `_Default` stops storing them there, but another sink with a matching filter still receives them.

| Requirement | Destination | Notes |
| --- | --- | --- |
| Interactive search, 30 days, free | `_Default` bucket | Retention 1 to 3,650 days; days beyond 30 billed per GiB per month |
| Audit trail Google keeps for you | `_Required` bucket | Admin Activity, System Event, Access Transparency; 400 days, free, can't be changed or excluded |
| SQL analytics, joins with business data | BigQuery dataset (or a bucket upgraded to Observability Analytics with a linked dataset) | `--use-partitioned-tables` to partition by day |
| Years of retention at the lowest cost, compliance hold | Cloud Storage bucket | Archive or Coldline class, lifecycle rules, Bucket Lock retention policy; files written in hourly batches |
| Stream to a SIEM, Splunk or a third-party tool | Pub/Sub topic | Subscriber pulls; Dataflow template for Splunk |
| Central log project | Log bucket in another project | Regional bucket for residency, locked retention |

```bash
# Organization-wide aggregated sink of audit logs to a central regional bucket
gcloud logging sinks create org-audit \
  logging.googleapis.com/projects/central-logs/locations/europe-west1/buckets/audit \
  --organization=123456789012 --include-children \
  --log-filter='logName:"cloudaudit.googleapis.com"'

# Grant the sink's writer identity on the destination project
gcloud logging sinks describe org-audit --organization=123456789012 --format='value(writerIdentity)'
gcloud projects add-iam-policy-binding central-logs \
  --member='serviceAccount:WRITER_IDENTITY_EMAIL' --role=roles/logging.logWriter
gcloud projects add-iam-policy-binding central-logs \
  --member='serviceAccount:WRITER_IDENTITY_EMAIL' --role=roles/logging.bucketWriter

# Seven-year archive in Cloud Storage
gcloud logging sinks create app-archive storage.googleapis.com/acme-log-archive \
  --log-filter='resource.type="k8s_container" AND resource.labels.namespace_name="payments"'

# Lock the retention of a log bucket (irreversible)
gcloud logging buckets update audit --location=europe-west1 --retention-days=400 --locked
```

Rules that appear in questions:

- **Writer identity**: a sink that writes to another project, BigQuery, Cloud Storage or Pub/Sub writes as a service account; grant it Logs Writer plus the destination role (BigQuery Data Editor, Storage Object Creator, Pub/Sub Publisher, Logs Bucket Writer). Until then, nothing arrives and the sink reports errors. A sink to a log bucket in its own project has no writer identity and needs no grant.
- **Aggregated sinks** (`--organization` or `--folder` with `--include-children`) collect from every descendant; `--intercept-children` also stops the entries from reaching the child projects' own sinks.
- **Not retroactive**: a new sink, exclusion or log-based metric only applies to entries received after it exists. To move logs already stored, `gcloud logging copy` copies from a log bucket to Cloud Storage.
- **Location**: a bucket's region is set at creation and can't change; for data residency create regional buckets and route to them, and set a default storage location for new `_Default` buckets in the organization settings.
- **Cost**: storage is billed once at ingestion into a bucket ($0.50 per GiB after 50 GiB per project per month, including 30 days); retention beyond 30 days adds $0.01 per GiB per month; routing to BigQuery, Cloud Storage or Pub/Sub is billed by those services. Excluded entries are neither stored nor charged.

> **Exam tip.** "Keep audit logs 7 years, immutable, lowest cost" → aggregated sink to a Cloud Storage bucket with Archive class and a locked retention policy. "Analysts want SQL over 90 days of application logs" → bucket with 90-day retention upgraded to Observability Analytics (plus a linked dataset if they query from BigQuery). Raising `_Default` retention to 2,555 days works but costs more than Cloud Storage.

<!-- section: sensitive-data | objectives: 4.2.3 -->
## Handling sensitive data in logs

Personal data (PII) and protected health information (PHI) should be stopped as close to the source as possible, then hidden from people who don't need it.

| Layer | Control | Effect |
| --- | --- | --- |
| Application | Don't log secrets or identifiers; log IDs or tokens instead of names, emails, card or health data | Nothing to protect downstream |
| Collector on VMs | **Ops Agent** logging processors: `modify_fields` (move, copy, map, set or omit fields), `exclude_logs` (drop matching entries) | Field or entry never leaves the VM |
| OpenTelemetry Collector (GKE, Cloud Run sidecar) | Processors such as `attributes` (`delete`, `hash`), `transform`, `filter` | Redacted before export |
| Log Router | Exclusion filters, or a sink filter that only routes non-sensitive logs | Entries not stored |
| Log bucket | **Field-level access control**: `--restricted-fields` on the bucket | Hidden fields for users without Log Field Accessor |
| Log bucket | **Log views** with Logs View Accessor | Users see only some sources or resources |
| Encryption | CMEK on log buckets (set before use) | Key control, crypto-shredding |
| Exports | Sensitive Data Protection inspection and de-identification of exported data in BigQuery or Cloud Storage | Discover and mask PII after export |

```yaml
# /etc/google-cloud-ops-agent/config.yaml: drop debug noise and remove the email field
logging:
  receivers:
    patient_api:
      type: files
      include_paths: [/var/log/patient-api/*.log]
  processors:
    parse:
      type: parse_json
    drop_debug:
      type: exclude_logs
      match_any:
      - severity = "DEBUG"
    strip_pii:
      type: modify_fields
      fields:
        jsonPayload.email:
          omit_if: 'jsonPayload.email =~ "@"'
  service:
    pipelines:
      patient:
        receivers: [patient_api]
        processors: [parse, drop_debug, strip_pii]
```

```bash
# Hide two fields of every entry in the bucket from users without field access
gcloud logging buckets update app-logs --location=europe-west1 \
  --restricted-fields=jsonPayload.patient.ssn,jsonPayload.patient.email
```

Field-level access control facts: up to **20 restricted fields** per bucket; `gcloud logging buckets update` **replaces** the whole list; readers need **Log Field Accessor** (`roles/logging.fieldAccessor`), optionally with an IAM condition naming one field or one bucket; users without it get the entries without those fields, and a query on a restricted field is denied. Caveats: Observability Analytics queries on such buckets fail for users without access to all the restricted fields, a **linked BigQuery dataset doesn't honor** the restrictions, and live tailing isn't available.

Data Access audit logs and HTTP request logs can carry user identifiers too: read access to them needs **Private Logs Viewer** (`roles/logging.privateLogViewer`), not just Logs Viewer.

> **Exam trap.** Field-level access hides fields at read time: the data is still stored, still billed, and visible through a linked BigQuery dataset. If the requirement is "PII must never be stored in Cloud Logging", redact at the source or in the collector. Exclusion filters drop the **whole entry**, not a field.

<!-- section: distributed-traces | objectives: 4.2.4 -->
## Capturing and analyzing distributed traces

A **trace** is one request's path through the system; each **span** is a timed operation (an HTTP handler, an RPC, a database call) with a parent, a status and attributes. Google recommends **OpenTelemetry** for instrumentation: SDK auto-instrumentation libraries for HTTP and gRPC frameworks, exported with OTLP to the Telemetry API directly, or through an OpenTelemetry Collector (the Google-built collector, a sidecar on Cloud Run, a DaemonSet or managed collection on GKE) or the Ops Agent on VMs. Context propagation (the W3C `traceparent` header) is what links spans across services: a service that drops the header breaks the trace into two.

| Point | Detail |
| --- | --- |
| Automatic traces | Cloud Run, Cloud Run functions and App Engine standard create request spans without code; those auto-generated spans are not charged |
| IAM | The workload identity needs Cloud Trace Agent (`roles/cloudtrace.agent`); viewers need Cloud Trace User |
| Retention | Span data is kept 30 days |
| Spans in several projects | Trace Explorer searches the selected project by default; a **trace scope** lists the other projects (viewers need Cloud Trace User on each) |
| Pricing | First 2.5 million spans per billing account per month free, then $0.20 per million spans ingested |
| Sampling | Head-based sampling in the SDK (for example 10 % of requests) controls cost and overhead; keep the parent's decision so traces stay complete |

**Trace Explorer** (Trace > Trace Explorer):

- **Heatmap** of span latency, switchable to percentiles (50th, 90th, 95th, 99th) or span rate; select a cell to filter on that latency range and time.
- **Span filters**: OpenTelemetry service (`service.name`), span name, span status, duration, span kind, App Hub application, service or workload, plus any attribute in the filter bar.
- **Spans** table (sort by duration to find outliers) and a **grouped** table by span name and service with latency statistics.
- **Trace details**: a **waterfall timeline** where each bar's length is the span's duration and its colour the status, a **Graph** view of the call hierarchy, attributes, and a **Logs & events** tab listing entries with the same trace and span IDs; **View logs** opens Logs Explorer filtered on the trace.
- Spans that follow the OpenTelemetry **GenAI semantic conventions** (agent steps, model and tool calls) are marked and show their inputs and outputs.

Reading a waterfall: a long parent with one long child points to that dependency; a long parent with short children points to work inside the service itself (then use Cloud Profiler); many short sequential children point to an N+1 call pattern that should be batched or parallelized; a gap between spans is often queueing or an uninstrumented call.

**Correlating logs with traces.** On GKE, Cloud Run, Cloud Run functions and App Engine, a single-line JSON log on stdout is parsed into a structured entry, and these special keys populate the `LogEntry` trace fields:

```json
{
  "severity": "ERROR",
  "message": "payment provider timeout",
  "logging.googleapis.com/trace": "projects/example-prj/traces/4bf92f3577b34da6a3ce929d0e0e4736",
  "logging.googleapis.com/spanId": "00f067aa0ba902b7",
  "logging.googleapis.com/trace_sampled": true,
  "orderId": "A-1042"
}
```

```text
trace="projects/example-prj/traces/4bf92f3577b34da6a3ce929d0e0e4736"
```

With `trace` and `spanId` set, Logs Explorer shows the entry under its trace, Trace Explorer shows the log on the span, and the query above lists every entry of the request across services. OpenTelemetry logging bridges and the Cloud Logging client libraries fill these fields from the active span automatically.

**AI-assisted analysis.** Gemini Cloud Assist (Preview) investigations can correlate traces, logs and metrics to propose a root cause; treat them as an aid, verify in Trace Explorer.

> **Exam trap.** Trace answers "which service or call is slow for this request"; it doesn't explain CPU or memory inside a function (Cloud Profiler) or aggregate error rates (metrics). If logs and traces don't line up, the usual cause is a missing or wrongly formatted `logging.googleapis.com/trace` field or a service that doesn't propagate the trace context.

<!-- section: key-points -->
## Key points

- Logs Explorer: filter by `resource.type`, `logName`, severity and time first; Actions create metrics, alerts and sinks; Observability Analytics adds SQL aggregation.
- Investigate log sends one entry to Gemini Cloud Assist (Preview); not for data-residency or CMEK projects; never a substitute for queries or alerts.
- Sinks: BigQuery for SQL, Cloud Storage for cheap long retention, Pub/Sub for third-party tools, log buckets for central projects; grant the writer identity; exclusions are per sink; nothing is retroactive.
- `_Required` 400 days free and untouchable; `_Default` 30 days, up to 3,650; lock retention for compliance; bucket region fixed at creation.
- PII: remove at the source or in the collector (Ops Agent `modify_fields` and `exclude_logs`, OpenTelemetry processors); hide at read time with `--restricted-fields` (max 20, Log Field Accessor) and log views.
- Traces: OpenTelemetry, context propagation, Cloud Trace Agent role, 30-day retention; Trace Explorer heatmap, span filters, waterfall; link logs with `logging.googleapis.com/trace` and `spanId`.
