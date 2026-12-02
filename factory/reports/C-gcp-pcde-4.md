# C-gcp-pcde-4 — COURSE gcp-pcde, chapters 42, 43, 44, 51 (2026-12-01)

Files: `content/gcp-pcde/course/chapters/{42-logs-traces,43-metrics-dashboards-alerts,44-troubleshooting,51-performance-insights}.en.md` (English only). Words (whole file / prose without code): 2,420/2,202 · 2,070/1,913 · 2,258/2,139 · 1,638/1,586.
Check: `check-cert.ts` 0 problems; `content:validate --course` 79/79 objectives, 0 problems.

## Verified on docs.cloud.google.com / cloud.google.com (WebFetch 2026-12-01)
- Ops Agent logging processors: `parse_json`, `parse_multiline`, `parse_regex`, `exclude_logs` (2.9.0+, Logging-query subset, performance warning), `modify_fields` (2.14.0+: `move_from`, `copy_from`, `static_value`, `default_value`, `map_values`, `type`, `omit_if`).
- Field-level access control: `--restricted-fields`, max 20 per bucket, update replaces the list, `roles/logging.fieldAccessor` with optional IAM condition, not queryable with Observability Analytics, linked BigQuery dataset ignores restrictions, no live tailing.
- Logs Explorer "Investigate log" (Gemini Cloud Assist): only the selected entry sent, data may be stored in any region, advised against for data-residency/CMEK projects. No launch stage on that page; Preview per profile.
- Structured logging special fields (`logging.googleapis.com/trace`, `spanId`, `trace_sampled`, `labels`, `insertId`...) and platforms parsing stdout JSON (GKE, Cloud Run, Cloud Run functions, App Engine).
- Trace Explorer: heatmap (percentiles / span rate), span filters, spans and grouped tables, Details timeline + Graph, Logs & events tab, GenAI spans and Inputs/Outputs tab, 30-day retention, Cloud Trace User.
- Pricing page: Logging $0.50/GiB, 50 GiB free per project, $0.01/GiB/month beyond 30 days; Trace $0.20 per million spans, 2.5 M free per billing account, Cloud Run/functions/App Engine std auto spans free; alerting $0.35 per metric reference per month + $0.50 per million points, "no sooner than September 1, 2027"; log-match and SQL conditions return no points.
- Notification channels: Email, Mobile App, PagerDuty, SMS, Slack, Webhook, Pub/Sub, Google Chat (Preview); no Discord; Teams needs an intermediary; webhook schema 1.2.
- Dashboards: service dashboards not editable, widget kinds, permanent filters, sharing within the organization, tags for access; pinned filters vs label-based / value-only variables, `${name}`, `${name.value}`, `@name` in SQL, temporary filters.
- PromQL name mapping (`:` and `_`, `_bucket`, UTF-8 quoted form, `monitored_resource`).
- SLO burn-rate guidance: fast ~10x over 1–2 h, slow ~2x over 24 h, lookback ≤ 24 h.
- Cloud Build default service account change (Compute Engine default SA for new projects, triggers must specify a SA, `gcloud builds get-default-service-account`).
- Application Monitoring overview (App Hub, generated dashboards, golden signals, topology, application labels). Agent Platform observability overview (Agent Runtime; Observability/Traces/Topology tabs; metrics list; 60–120 s sampling, up to 420 s delay). Cloud Profiler (no deprecation; profile types per language; 30-day retention). Recommender insights (categories, states, 90-day retention of accepted insights).

## Doubts / stated from knowledge (not re-fetched)
- "Log processors" in objective 4.2.3: no Cloud Logging product feature of that name found; interpreted as Ops Agent / OpenTelemetry Collector processors. OTel `attributes` (`delete`, `hash`), `transform`, `filter` processors named from knowledge.
- Gemini Cloud Assist for metrics (natural-language chart explanation, query suggestions): kept generic and marked Preview; no Monitoring page describing an AI metrics feature was found.
- `select_slo_burn_rate("…", "60m")` syntax, alert-policy `severity` and `documentation.subject` fields, `AND_WITH_MATCHING_RESOURCE`, 7-day auto-close: from knowledge / ACE chapter.
- Troubleshooting details from knowledge: `options.logging: CLOUD_LOGGING_ONLY` required with user-specified build SA; Cloud Deploy roles (Runner, Releaser, Approver) and `gcloud deploy targets rollback`; Cloud Run `PORT` 8080, 300 s default timeout, `--cpu-boost`, "instance-based billing" name; 256 KB log entry limit; IAP range 35.235.240.0/20 and health-check ranges.
- Dashboard IAM role names (Monitoring Dashboard Configuration Editor/Viewer) not printed on the fetched page.
- Recommendation impact category "sustainability" and BigQuery export via Data Transfer Service: from knowledge.
- 42-logs-traces is at the 2,200-word upper bound in prose (2,420 with code).
