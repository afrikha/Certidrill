# Q-gcp-pcde-4b — questions gcp-pcde, domain observability (4.2.2–4.2.4, 4.3.1–4.3.4)

## Output
49 files `content/gcp-pcde/questions/observability/gcppcde-4b-*.yaml`, English only, `status: draft`.
- 4.2.2 `exp-*` 7, 4.2.3 `pii-*` 7, 4.2.4 `tr-*` 7, 4.3.1 `mx-*` 7, 4.3.2 `dash-*` 7, 4.3.3 `al-*` 7, 4.3.4 `tp-*` 7.
- Types: single 39, multi 10 (all "Choose two." with 5 options; no scoring NOTE, because the blueprint scores multi all or nothing).
- Difficulty: 10 easy / 24 medium / 15 hard (20 / 49 / 31 %).
- Correct option of single: a 11, b 10, c 10, d 8.
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-4b-` → 49 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-4b-` → 0 problem(s), 0 warning(s).

## Overlap avoided
These stems were already in the bank, so I tested other decisions:
- 1a: aggregated sink to central bucket, log view per team, exclusion per sink, default storage location, intercepting sink, regionalize `_Default`, metrics scope.
- 3a: fast/slow burn, budget fraction, low-traffic pages, burn-rate meaning.
- 3b: quota usage alert.
- 2b: Cloud Build Slack notifier.

My SLO question (`al-symptom-paging`) is about symptom vs cause paging, not about burn-rate thresholds. The course chapters 42 and 43 agree with the questions.

## Facts verified (WebFetch, 2026-12-01)
- **Routing:**
  - Destinations, including the linked dataset that can't be a destination.
  - Writer-identity roles per destination; Cloud Storage sinks processed hourly.
  - The `topic_region_not_allowed` error with in-transit restrictions.
  - The one-hop limit for project destinations; 200 sinks and 50 exclusions per sink; disabling a sink.
  - Sinks aren't retroactive (copying from a bucket to Cloud Storage is the way to move older entries), and exclusions apply per sink.
- **BigQuery export:** date-sharded tables by default, partitioned as the alternative; the `export_errors` / `export_errors_YYYYMMDD` tables on a type mismatch.
- **Log buckets:** retention 1–3650 days; lock with `--locked` is irreversible; location fixed; the Observability Analytics upgrade can't be undone; 7-day grace when retention is shortened.
- **Field-level access:**
  - `--restricted-fields`, up to 20 per bucket, and an update replaces the list.
  - `roles/logging.fieldAccessor`, which supports an IAM condition on a field path.
  - Permission denied on a direct query; global search ignores restricted fields.
  - Limits: no Observability Analytics, a linked BigQuery dataset isn't enforced, no live tailing.
- **IAM:** Private Logs Viewer = Logs Viewer plus Data Access logs.
- **Ops Agent:** `exclude_logs` (2.9.0+), `modify_fields` (2.14.0+), config path, restart needed.
- **Structured logging:** special keys → `trace`, `spanId`, `traceSampled`; Ops Agent maps them with `parse_json`.
- **Traces:**
  - Trace Explorer: heatmap percentiles, span filters, Spans table sortable by duration, Logs & events tab, 30-day retention, Cloud Trace User.
  - Trace sampling: head vs tail; Cloud Trace doesn't support tail sampling (use the Collector tail sampling processor with all spans of a trace on one Collector); `traceparent` sampled flag.
  - Trace overview: OpenTelemetry and OTLP; the Telemetry API is recommended over the Cloud Trace API.
- **Metrics Explorer:** rate, delta, next older (gauge only), percentile aligners; group-by reducers; 50-line limit with Sort & limit; auto-widened interval on long ranges.
- **PromQL:** name mapping; `monitored_resource` required for metrics on several resource types (error message).
- **Dashboards:**
  - Service dashboards are read-only; widget kinds; created with gcloud or the API; performance vs series count.
  - A pinned filter is ignored by widgets that have their own filter on the label.
  - Variables: `${var}`, `${var.value}` with `=~`, `@var` in SQL with an `IF` for `*`, SQL-query source for value-only variables.
- **Alerting:** condition types; absence window max 24 h; forecast window 1 h–7 d; documentation carries playbook links.
- **Log-based alerts:** can't count, notification rate limit, auto-close 7 days.
- **Burn rate:** guidance.
- **Budgets:** forecasted thresholds; linking Monitoring email channels; Pub/Sub; notifications can lag by hours.
- **Pricing:** alerting $0.35 per metric reference plus $0.50 per million points, "no sooner than September 1, 2027"; Logging and Trace prices.
- **Notification channels:**
  - PagerDuty can't close a Monitoring alert and reopens incidents resolved in PagerDuty; severity mapping by event orchestration on `event.custom_details.incident.severity`.
  - Slack needs `/invite` for private channels.
  - Webhooks need a public endpoint (Pub/Sub for private ones); schema 1.2.
  - Pub/Sub channels use the notification service agent with Publisher, and need a subscription.
  - Mobile App, PagerDuty, webhook and Slack share one internal delivery service, so pair them with email or Pub/Sub.

## Doubts / not printed on a fetched page
- **Main doubt: `logging.googleapis.com/billing/bytes_ingested`** (`al-log-ingestion-volume`). I named this metric from knowledge; it wasn't printed on a fetched page.
- **`--use-partitioned-tables`** (`exp-bq-partitioned`): the flag name isn't on the fetched pages. The question creates a new sink, so it doesn't depend on whether `sinks update` accepts the flag.
- **`omit_if` semantics:** the Ops Agent page was truncated before describing `omit_if`. I used "removes the field when the condition matches", as the course chapter does.
- **Trace field format:** `projects/PROJECT_ID/traces/TRACE_ID` (`tr-log-format`) comes from knowledge and the course; the structured logging page doesn't print it.
- **`gcloud logging copy`** (`exp-copy-existing`): the routing page confirms that copying from a bucket to Cloud Storage exists, but not the command syntax.
- **Archive storage class pricing vs $0.01 per GiB per month log retention** (`exp-gcs-archive`): from knowledge; the Cloud Storage pricing page wasn't fetched.
- **Budgets page mentions "spend cap budgets"** for eligible services, which is a new option. No question relies on "budgets can't cap spending".
- **Pages that failed to fetch** (client_error): dashboard temporary filters, the Sensitive Data Protection de-identification page, and the Google-Built OpenTelemetry Collector page. Because of this, I wrote no question on Sensitive Data Protection or on OpenTelemetry Collector redaction processors.
