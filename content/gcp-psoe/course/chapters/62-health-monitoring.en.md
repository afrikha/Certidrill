Detections are only as good as the data behind them: a forwarder that stops, a feed whose credentials expire or a parser that starts failing removes coverage without raising any security alert. This chapter covers which health metrics matter, how to centralize them in dashboards, how to create threshold and absence alerts in Cloud Monitoring with notifications, how to diagnose health issues with Cloud Logging and Google SecOps tools, and how to detect silent sources.

<!-- section: health-metrics | objectives: 6.2.1 -->
## Important health metrics

Google SecOps publishes **ingestion metrics** to Cloud Monitoring in the Google Cloud project bound to the SecOps instance (the `project_id` label identifies it). The main ones:

| Metric (Cloud Monitoring display path) | What it shows | Typical alert |
| --- | --- | --- |
| Chronicle Collector → Ingestion → Total ingested log count | Raw log entries received, per `collector_id` and `log_type` | Absence (silent source), sudden drop |
| Chronicle Collector → Ingestion → Total ingested log size (`chronicle.googleapis.com/ingestion/log/bytes_count`) | Bytes received | Daily volume above the contracted volume, unusual surge |
| Chronicle Collector → Normalizer → Total record count / Total event count | Records through the parser and UDM events produced, with a `state` label | Rising `failed_parsing` or `failed_validation` |
| Chronicle Log Type → Outofband → Total ingested log count and size | Volume from feeds, per `feed_name` | Feed silence |
| Chronicle Collector → Agent → Exporter Accepted Spans Count | Data accepted from the collection agent | Silent collection agent |
| Forwarder metrics: memory, disk and CPU used, `drop_count`, `buffer_used`, `last_heartbeat` | Health of each forwarder | Buffer filling, drops, missing heartbeat |

Normalizer `state` values: `parsed`, `validated`, `failed_parsing`, `failed_validation`, `failed_indexing`. Other labels include `namespace`, `event_type`, `drop_reason_code` and `ingestion_source` (an ingestion label set by the sender).

Special `collector_id` values identify the ingestion path: `aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa` for storage and API feeds (Cloud Storage, Amazon S3 and SQS, Azure Blob Storage, third-party APIs, HTTP(S) files), `aaaa1111-aaaa-1111-aaaa-1111aaaa1111` for collection agents including Bindplane (Google Edition), `aaaa1111-aaaa-1111-aaaa-1111aaaa1115` for the Chronicle API, `aaaa2222-aaaa-2222-aaaa-2222aaaa2222` for HTTPS push feeds (webhooks, Amazon Kinesis Firehose, Pub/Sub), `aaaa3333-aaaa-3333-aaaa-3333aaaa3333` for Cloud Storage logs including Event Threat Detection, `aaaa4444-aaaa-4444-aaaa-4444aaaa4444` for Azure Event Hub; forwarders have randomly generated IDs.

Beyond ingestion, monitor the response side: playbook runs ending FAILED or TERMINATED, actions FAULTED or timing out, integration connectivity (Ping), and SLA breaches.

> **Exam trap.** For daily volume against the contract, use total ingested log size (`bytes_count`). The `chronicle.googleapis.com/ingestion/quota_limit` metric tracks proximity to dynamic backend limits and causes false alarms if used for contractual volume.

> **Exam trap.** A silent source and an ingestion error are different symptoms: silence shows as **no data** in the ingestion count; an error shows as data arriving with `failed_parsing` or `failed_validation` states. The alert types differ (absence versus threshold on a state).

<!-- section: health-dashboards | objectives: 6.2.2 -->
## Centralizing health metrics in dashboards

| Tool | What it centralizes | Notes |
| --- | --- | --- |
| **Data Ingestion and Health** dashboard (SecOps curated dashboard) | Ingestion volume and parsing over time, filterable by namespace, log type and ingestion source | Built on the `ingestion` data source; `UNSPECIFIED_LOG_TYPE` can appear before parsing completes |
| **Custom SecOps dashboard** with `ingestion`, `playbook` and `case_history` sources | Pipeline health next to playbook failures and SLA breaches | 365-day query window on these sources |
| **Silent-host dashboard** in SecOps | Daily count of hosts that went silent | No alerting; latency up to 6 hours |
| **Cloud Monitoring custom dashboard** | Ingestion and forwarder metrics, alert policy status, other Google Cloud metrics (Pub/Sub backlog, Bindplane hosts) | Same metrics that drive alerting |
| SecOps **Health Hub** | Failed sources and parsers, latest issue details, last event and last ingested times, link to Cloud Monitoring alerts | **Preview** on 2026-11-30 |

Practice: group charts by layer (collection, ingestion, parsing, detection, response) so an operator sees where the chain breaks; always aggregate ingestion metrics with **sum grouped by `project_id`** (or by `collector_id` or `log_type` for per-source views) to avoid duplicated series.

> **Exam tip.** A dashboard does not wake anyone up. When the requirement is to be notified, the answer is a Cloud Monitoring alert policy; dashboards answer "give the team one place to look".

<!-- section: threshold-alerts | objectives: 6.2.3 -->
## Creating alerts with thresholds

Prerequisites: permissions of `roles/monitoring.alertPolicyEditor` in the project, and at least one notification channel. Steps in the console: **Monitoring → Alerting → Create policy**, select the metric, then under **Transform data** set time series aggregation to **sum** grouped by `project_id` (skipping this causes false alerts), then define the condition.

| Requirement | Condition type and settings |
| --- | --- |
| Source stopped sending | **Metric absence**; rolling window plus absence time = the alert delay (for example 1 hour in total) |
| Volume dropped below normal | **Threshold** below a value on total ingested log count, per `collector_id` or `log_type` |
| Daily volume above contract | Threshold above a value on `bytes_count` over a 1-day window |
| Parsing failures rising | Threshold on normalizer count filtered on `state = failed_parsing` |
| Forwarder in trouble | Threshold on `buffer_used` or `drop_count`; absence of `last_heartbeat` |

A policy can hold several conditions. The trigger can be **any time series violates** (one silent collector is enough) or **all time series violate** (for example both members of an active-passive firewall cluster must be silent before alerting).

Threshold design: lower thresholds catch collector outages; higher thresholds catch upstream log gaps (a source still sending but less). Set thresholds from the observed baseline of each source, not one global value, and exclude known intermittent collectors with a `collector_id` filter (`!=` or a regular expression such as `(?:id1|id2)`).

> **Exam trap.** A global threshold on total ingestion across all sources hides the loss of a small but critical source. Group by `collector_id` or `log_type` so each source has its own series.

<!-- section: notifications | objectives: 6.2.4 -->
## Configuring notifications in Cloud Monitoring

An alert policy sends incidents to **notification channels** created in Monitoring (for example email, SMS, Slack, PagerDuty, webhooks, Pub/Sub and the Cloud mobile app). Configure in the policy:

- **Channels**: several channels for redundancy (for example a chat channel for the shift and a paging tool for after hours), paired with email or Pub/Sub so that one third-party service is not a single point of failure. Pub/Sub or webhook channels let automation react (open a ticket, trigger a SOAR workflow).
- **Notify on incident closure**, so the team knows when the source recovered.
- **User labels** on the policy to carry the severity, used for routing.
- **Documentation**: what the alert means, the affected source, the first checks (forwarder status, feed credentials, parser changes) and the owner.
- A clear **policy name** that includes the source or collector.

> **Exam tip.** When on-call engineers ignore ingestion alerts, improve the documentation and severity labels and route critical sources to a paging channel; do not lengthen absence windows until real outages go unnoticed.

<!-- section: health-diagnosis | objectives: 6.2.5 -->
## Identifying health issues

| Symptom | Where to look | Likely cause |
| --- | --- | --- |
| No data from a forwarder or Bindplane collector | Cloud Monitoring (absence, `last_heartbeat`), collector logs | Host down, network or proxy change, expired credentials |
| Feed shows errors | SecOps feed status in Settings, Health Hub (Preview) latest issue details | Expired API credentials, permission removed on a bucket or Pub/Sub subscription |
| Data arrives but no UDM events | Normalizer `failed_parsing` and `failed_validation`, parser errors | Vendor log format change, broken parser extension |
| Events arrive late | Gap between last event time and last ingested time | Pipeline latency, or a source replaying historical data |
| Sudden volume surge | `bytes_count` per log type | Debug logging enabled, loop, attack (for example password spraying) |
| Playbooks failing | Playbook runs FAILED, actions FAULTED | Integration credentials, API quota, remote agent down |

Ingestion-health guidance flags drops with z-score standardization (a drop when both the daily and weekly standardized differences fall below -1.645) and parsing problems when the share of parser errors rises by 5 percentage points or more compared with the previous day.

**Cloud Logging** helps where the pipeline touches Google Cloud: Cloud Audit Logs show who changed a feed, parser or IAM binding of the SecOps project; logs from Bindplane or forwarder hosts and from Pub/Sub or Cloud Storage sources explain delivery failures; **Observability Analytics** (formerly Log Analytics) runs SQL over those logs. Feed analysis in Cloud Logging is in **Preview**.

**Gemini Cloud Assist** can explain errors and troubleshoot Google Cloud resources in natural language, but it is in **Preview** on 2026-11-30: useful in practice, never the expected exam answer.

> **Exam trap.** A large gap between last event time and last ingested time is not always pipeline latency: a source that is sending historical data shows the same gap with normal pipeline behavior. Check the source before tuning collectors.

<!-- section: silent-sources | objectives: 6.2.6 -->
## Configuring silent source detection

Silent-host (silent source) monitoring detects collectors and hosts that stopped sending logs, often a sign of a collector stoppage or of an attacker disabling logging.

**Method 1: Cloud Monitoring with ingestion labels.** Alerts are configured per collector or per host and fire when the ingestion rate falls below a threshold or data is absent. Advantages: it measures **ingestion time** (not event time) and uses Cloud Monitoring alerting and channels. Limits: configuration outside SecOps, and the number of ingestion labels. With Bindplane, tag each host:

```text
Bindplane pipeline (Log tab)
  Processor: Google SecOps Standardization  -> sets log_type and an ingestion label
  Processor: Copy Field
    Telemetry type:   Logs
    Copy From:        Resources
    Resource field:   host.name
    Copy To:          Attributes
    Attributes Field: chronicle_ingestion_label["ingestion_source"]
```

Then alert on the **Total ingested log count** metric grouped by `ingestion_source`.

Policy patterns from the documentation:

```text
Silent forwarder
  Metric: Chronicle Collector > Ingestion > Total ingested log count
  Rolling window: 30 min, function mean; aggregation mean, group by collector_id
  Condition: Metric absence, trigger "Any time series violates", absence time 30 min
  Result: alert after 60 minutes of silence from any collector
          (rolling window + absence time = 1 hour)

Active-passive firewall cluster
  Filter: ingestion_source one_of prod-fw-1, prod-fw-2
  Rolling window: 5 min, function rate; aggregation mean, group by ingestion_source
  Condition: Metric absence, trigger "All time series violate", absence time 5 min
  Result: alert only when both members are silent (one policy per cluster)
```

Each of the two durations can be up to 1 hour, but the alert delay is their **sum**: to be alerted after 60 minutes of silence, make the rolling window and the trigger absence time total 1 hour (a 1-hour window plus a 1-hour absence time alerts later than required).

For a silent collection agent, apply the same absence pattern to **Exporter Accepted Spans Count**.

**Method 2: SecOps dashboard.** Shows daily counts of silent hosts for overviews; no alerting and up to 6 hours of latency.

Choosing the approach:

| Requirement | Approach |
| --- | --- |
| Be notified within an hour when any forwarder stops | Cloud Monitoring absence policy grouped by `collector_id` |
| Track individual hosts behind one collector | Ingestion label per host (Bindplane Copy Field) plus absence policy grouped by `ingestion_source` |
| Avoid alerts when only one cluster member is passive | Trigger "All time series violate" on the cluster's series |
| Weekly overview of silent hosts for management | SecOps silent-host dashboard |

> **Exam trap.** Silent source detection belongs on ingestion metrics, not on a YARA-L rule over event timestamps: a rule only sees events that arrive, and event-time gaps can be caused by late or replayed data. The documented method uses Cloud Monitoring on ingestion time.

<!-- section: key-points -->
## Key points

- Ingestion metrics live in Cloud Monitoring in the SecOps project: log count, log size (`bytes_count`), normalizer states, feed volumes, forwarder health.
- Aggregate with sum grouped by `project_id`, or per `collector_id`, `log_type` or `ingestion_source` for per-source alerts.
- Absence conditions detect silence; threshold conditions detect drops, surges and parsing failures; do not use `quota_limit` for contract volume.
- Notifications: several channels, closure notifications, severity labels and documentation; `roles/monitoring.alertPolicyEditor` to create policies.
- Health Hub, feed analysis in Cloud Logging and Gemini Cloud Assist are Preview.
- Silent hosts: ingestion labels per host (Bindplane Copy Field) plus absence policies; the SecOps silent-host dashboard has no alerting and up to 6 hours latency.
