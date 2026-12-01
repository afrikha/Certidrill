# QZ-gcp-psoe-61-dashboards-reports — report

File: `content/gcp-psoe/quizzes/61-dashboards-reports.yaml` (10 questions, 8 single + 2 multi, objectives 6.1.1 ×2, 6.1.2 ×4, 6.1.3 ×4). Check: 0 problem(s), 0 warning(s).

## Verified (pages fetched 2026-12-01)
- Dashboards overview (native-dashboards): data sources, prefixes and windows (events 90 days; ioc, playbook, case, case_history, ingestion, detection, graph 365 days; rules no limit); 1,000 rows by default, 10,000 with `limit` (custom queries only); `chronicle.nativeDashboards.list/get/create/duplicate/update/delete` meanings; SOAR dashboards visible only to global users, no SOAR environments or SOC roles; curated dashboards can't be edited or deleted; SOAR case data from 2025-05-10.
- Manage cases (quick-actions): Case Actions > Report in DOC, XLSX or CSV with case details, alerts, entities, insights, activity, playbook actions and Case Wall; Export to CSV batch action = case list metadata only.
- GTI Threat Profiles: Brief, TTP Analysis, Threat Profile Digest (daily or weekly, 9:00 AM UTC, sent to the email of the user who set it up), IoC export JSON/CSV/STIX, owner/editor/viewer sharing.
- SCC Stream findings to BigQuery: new and updated findings in near real time; existing findings not exported unless updated; org/folder/project level; Looker Studio for reports.

## Unverified / doubts
- Q3 and Q9 explanations say SecOps scheduled reports are Pre-GA: taken from the chapter and profile, not re-fetched.
- Q9 distractor b (SCC Pub/Sub notification config + Cloud Run function): the feature is well known but its page was not fetched.

## Chapter notes (61-dashboards-reports.en.md)
- Data sources table: the docs also list the Triage and Investigation Agent sources (`gemini_investigation`, `gemini_investigation_feedback`, 365 days) and give `%` as the data table prefix; the chapter omits both.
- GTI section: worth adding that a Threat Profile Digest goes to the email of the user who set it up (it is not a distribution list feature).
- SCC section: worth adding that a continuous export sends only new and updated findings (existing findings are not back-filled unless updated), and that Looker Studio is the documented reporting layer on the BigQuery findings table.
