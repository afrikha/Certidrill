# C-gcp-psoe-4 — course chapters 53, 61, 62 (2026-12-01)

## Result
- Written (English only): `content/gcp-psoe/course/chapters/53-case-management.en.md` (~1,980 words), `61-dashboards-reports.en.md` (~1,710), `62-health-monitoring.en.md` (~1,970).
- `npx tsx factory/check-cert.ts gcp-psoe 53-case-management 61-dashboards-reports 62-health-monitoring`: 0 course problems (all chapters: 0). `npm run content:validate -- --cert gcp-psoe --course --chapters …`: 0 problem(s), 86/86 objectives covered.
- Objectives in section markers: 5.3.1, 5.3.2, 6.1.1–6.1.3, 6.2.1–6.2.6.

## Verified on the documentation (docs.cloud.google.com/chronicle unless noted)
- Set the SLA: alert/case SLA, SLA period, time to critical, precedence (playbook → stage/type → priority), pause/resume, hourglass C/A icons, menu paths.
- Take actions on a case: stages (Triage default, Assessment, Investigation, Improvement, Research, Incident; Incident final), priorities, Incident behavior (Critical, stage Incident, SOC Manager, notify all analysts), Report formats DOC/XLSX/CSV, test cases excluded from dashboards, close alert conditions.
- Resolve and close cases (bulk 50, Close Cases Based On Search job, custom range warning); Configure the close case dialog (root causes per reason, custom parameters, Disposition recommendation: True Positive, Benign Positive, False Positive, Undetermined; FP rate per rule ID).
- Investigation management journey (grouping, 500 detections / 5,000 events per case, bulk 50).
- Siemplify integration actions: Assign Case, Case Tag, Change Case Stage, Change Priority, Change Alert Priority, Close Case/Alert (reasons Malicious, NotMalicious, Maintenance, Inconclusive), Raise Incident (Soc Role), Mark As Important, Set/Pause/Resume Case and Alert SLA (30-day max), Instruction, Export Case.
- SOAR data foundations for dashboards (case fields, closure reasons, case history activity types, SLA types CASE/ALERT/STAGE, playbook statuses, `@Tier 1`/`@SOC_Manager` assignee examples).
- Dashboards overview (YARA-L charts, data sources and windows 90/365 days, prefixes, 1,000/10,000 rows, curated not editable, IAM permissions, data RBAC and SOAR global-only visibility, May 10, 2025 SOAR data cutoff); Common curated dashboards overview; Configure scheduled reports (**Pre-GA**, formats, frequencies, CRON, GCS `dsr-` bucket, 50 per tenant, 10 MB, allowlist, creator's scopes); Explore legacy SOAR reports (four predefined reports, Looker unavailable after Aug 6, 2025); Track case response and closure times.
- Analyze ingestion with Cloud Monitoring (metrics, labels, state values, collector IDs, forwarder metrics, `bytes_count` vs `quota_limit`, sum by project_id, alertPolicyEditor, silent forwarder / agent / HA cluster policies, notification settings); Configure silent-host monitoring (two methods, Bindplane Copy Field, dashboard 6 h latency, no alerting); Check data ingestion health (Health Hub widgets, 15-min refresh, z-score −1.645, +5 pp parsing errors).
- SCC Compliance Manager audit (Premium/Enterprise, ODS reports and JSON evidence in Cloud Storage, statuses, roles). GTI Threat Profiles (gtidocs: recommendations, Reporting tab, Brief, TTP Analysis, Threat Profile Digest 9:00 UTC, IoC export JSON/CSV/STIX, roles).

## Doubts and deviations
- **Dashboard YARA-L examples not verified** against a docs example: `detection.detection.rule_name`, `count(detection.id)`, and the events chart fields. A reviewer should check the detection-source field path.
- **Scheduled reports are Pre-GA** while objective 6.1.3 asks for report generation: the chapter states it; question writers should prefer GA report paths (case report, legacy SOAR reports, Compliance Manager audit, GTI profile).
- `@Tier 2` SOC role name is an illustrative example (only `@Tier 1` and `@SOC_Manager` seen in docs).
- Cloud Monitoring notification channel list (email, SMS, Slack, PagerDuty, webhooks, Pub/Sub, Google Chat, mobile app), SCC continuous export of findings to BigQuery, Observability Analytics SQL, and Cloud Audit Logs on the SecOps project: from general knowledge, not re-fetched.
- Health Hub, feed analysis in Cloud Logging and Gemini Cloud Assist stated as Preview per the exam profile (Health Hub pages fetched showed no launch stage).
- The z-score/parsing-error thresholds come from the "Check data ingestion health" page; the page does not make clear which feature (Health Hub or another) applies them, so the chapter attributes them to "ingestion-health guidance".
- SLA page is internally inconsistent on whether a stage SLA resumes or resets on re-entering the stage; the chapter says only that it runs while the case is in that stage.
- Case-management KPI definitions (time to assign from history events, escalation rate) are derived design guidance, not Google-defined metrics.
- No questions written (course task); `content/gcp-psoe/questions/` does not exist yet.
