# Q-gcp-psoe-6a — questions GCP-PSOE, domain observability (2026-12-01)

## Result
- 40 standalone questions in `content/gcp-psoe/questions/observability/`, prefix `gcppsoe-6a-`, English only, `status: draft`.
- Per objective: 6.1.1 = 8, 6.1.2 = 8, 6.1.3 = 8, 6.2.1 = 8, 6.2.2 = 8.
- Types: single 32, multi 8 (5 options, choose 2, "Choose two.", no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing).
- Difficulty: 8 easy / 20 medium / 12 hard. Single answers spread evenly: a 8, b 8, c 8, d 8.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-6a-` → 40 files, 0 problem(s).
- Existing stems grepped first (1a silent EDR source, 1b restricted viewer dashboards, 3c TIN dashboard, 2b industry targeting): no decision repeated. 6.2.3–6.2.6 (alerts, notifications, diagnosis, silent sources) left to Q-gcp-psoe-6b; 6.2.1 questions test metric choice, not alert policy design.

## Pages fetched (used as references)
- Dashboards overview (SecOps): data sources, prefixes, 90/365-day windows, 1,000/10,000 rows, curated not editable, duplicate, nativeDashboards permissions, data RBAC, SOAR dashboards global-only and not honoring environments, May 10, 2025 cutoff, ingestion metrics scoped by namespace/log type/ingestion source.
- Common curated dashboards overview; Analyze ingestion with Cloud Monitoring (metrics, labels, states, reserved collector_id values, bytes_count vs quota_limit, sum by project_id); Explore legacy SOAR reports (four predefined reports, PDF/Word, Scheduler tab, Looker unavailable after Aug 6, 2025); Manage cases (Case Actions → Report, DOC/XLSX/CSV, contents); Monitor case response and closure metrics; GTI Threat Profiles (gtidocs); SCC Compliance Manager audit (prerequisites, ODS reports, JSON evidence, statuses); SCC Stream findings to BigQuery; Cloud Monitoring Create and manage custom dashboards (widgets incl. alerting policies, metrics scope, JSON copy, Grafana import).

## Doubts
- **Scheduled reports (SecOps) are Pre-GA**: not used in any option. Brief (GTI) opens an "Agentic view" whose launch stage was not checked: not used as a correct answer.
- `gcppsoe-6a-hd-curated-ingestion`: the curated dashboard name "Data Ingestion and Health" comes from the course chapter (C-gcp-psoe-4 verified it); my fetch of the curated catalog page did not show it in the excerpt.
- `gcppsoe-6a-met-failed-validation`: the meaning of the `failed_validation` state (parsed but UDM validation failed, e.g. missing required fields for the event type) is inferred from the state name; the page lists the states without defining them.
- `gcppsoe-6a-kpi-automation-rate` and `kpi-consistent-closure-data`: "closed automatically" in case closure details and the close case dialog root-cause configuration come from the course chapter (verified by the course agent on SOAR data foundations / Configure the close case dialog); I could not get those parts of the very large pages, so the reference is the Dashboards overview only.
- KPI questions (6.1.1) rest on SOC practice rather than Google-defined metrics; distractors were chosen to be clearly off-requirement.
- `gcppsoe-6a-hd-metrics-scope` / `hd-monitoring-widgets`: Pub/Sub backlog metrics and VM CPU in Monitoring from general knowledge.
- Manage cases page: the URL `.../quick-actions` now has the title "Manage cases" (search engines still show "Take actions on a case").
