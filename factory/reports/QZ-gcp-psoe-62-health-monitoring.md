# QZ-gcp-psoe-62-health-monitoring — report

File: `content/gcp-psoe/quizzes/62-health-monitoring.yaml` (10 questions, 8 single + 2 multi, objectives 6.2.1 ×2, 6.2.2 ×1, 6.2.3 ×3, 6.2.4 ×1, 6.2.5 ×2, 6.2.6 ×1). Check: 0 problem(s), 0 warning(s).

## Verified (pages fetched 2026-12-01)
- Analyze ingestion with Cloud Monitoring: metric list (Ingestion log count and size, Normalizer states, Log Type > Outofband feed metrics, Agent Exporter Accepted Spans Count, forwarder memory/disk/CPU, drop_count, buffer_used, last_heartbeat); special collector IDs; `quota_limit` not for contract volume; sum grouped by `project_id`; daily-volume sample (bytes_count, 1-day rolling window sum, above threshold, value in bytes, 400 GB = 400000000000); silent forwarder and HA cluster absence samples.
- Configure silent-host monitoring: two methods, ingestion time vs event time, dashboard without alerting and up to 6 h latency, Bindplane Copy Field (`host.name` -> `chronicle_ingestion_label["ingestion_source"]`), "lower thresholds detect collector outages; higher thresholds detect upstream log gaps".
- Create and manage notification channels: channel types; mobile app, PagerDuty, webhooks and Slack share one internal service (single point of failure), pair with email or Pub/Sub; SMS not fully reliable; Google Chat channel is Preview.
- Cloud Audit Logs overview: Admin Activity always written; Data Access disabled by default except BigQuery.
- Dashboards overview: ingestion source 365 days, events 90 days.

## Unverified / doubts
- Q4 assumes a bucket IAM policy change appears in Admin Activity audit logs (the overview page cites IAM permission changes generically, not Cloud Storage `setIamPolicy` specifically).
- Q10 relies on the shared-single-point-of-failure note of the notification channels page, which the chapter does not state (the chapter only says "several channels for redundancy").
- The Data Ingestion and Health curated dashboard details (filters, `UNSPECIFIED_LOG_TYPE`) could not be confirmed: the curated dashboards overview page fetched does not describe it.

## Chapter notes (62-health-monitoring.en.md)
- Collector IDs: the docs list more values than the chapter: `aaaa1111-aaaa-1111-aaaa-1111aaaa1111` for collection agents including Bindplane (Google Edition), `aaaa3333-...-3333aaaa3333` for Cloud Storage logs including Event Threat Detection, and `aaaaaaaa-...` also covers Amazon S3/SQS, Azure Blob Storage and HTTP(S) files; `aaaa2222` also covers Kinesis Firehose.
- Notifications: the chapter lists Google Chat among the channels without its stage; the docs mark the Google Chat channel as Preview. Add the single-point-of-failure note (mobile app, PagerDuty, webhooks, Slack) and the recommendation to pair them with email or Pub/Sub.
- Threshold alerts: add that the threshold value of the daily-volume policy is entered in bytes.
- The silent-host page groups alerts "per collector" and refers to the sample policies; the chapter's grouping by `ingestion_source` comes from the HA-cluster sample of the ingestion page (consistent, but the silent-host page itself does not show it).
