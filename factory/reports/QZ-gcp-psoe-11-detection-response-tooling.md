# QZ-gcp-psoe-11-detection-response-tooling — end-of-chapter quiz report (2026-12-01)

## Result
- `content/gcp-psoe/quizzes/11-detection-response-tooling.yaml`: 10 questions (`gcppsoe-qz-11-01`..`10`), English only, 8 single / 2 multi (positions 7, 8), difficulties 1,1,2,2,2,3,3,3,3,3.
- Objectives: 1.1.1 (q2), 1.1.2 (q1), 1.1.3 (q9), 1.1.4 (q7, q10), 1.1.5 (q6), 1.1.6 (q3, q8), 1.1.7 (q5), 1.1.8 (q4).
- `npx tsx factory/check-quiz.ts gcp-psoe 11-detection-response-tooling`: 0 problem(s), 0 warning(s).
- The 38 mock-exam questions of 1.1.1–1.1.8 were read first; decisions tested here are different (content packs vs legacy use cases, BigQuery Data Access default, outcome without match, IoC matches page, ATI High outbound-only on inbound web traffic, folder-level filtered BigQuery export of findings, project-specific causes of missing curated detections, stats search ingestion delay and unsupported `over`, dynamic mute rule with expiration, static mute rule precedence).

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- Content Hub overview: content packs configure feeds; Google recommends content packs instead of legacy use cases; blocks = nested playbooks; Power Ups for playbooks; rollback. Page is marked **Pre-GA** (unified platform). Stated in q1's explanation.
- Cloud Audit Logs overview: Data Access off by default except BigQuery.
- Analyze search data with statistics: outcome without match allowed; order defaults to asc; `by` and `over every` equivalent; `over` event windows not supported in search; stats available after ingestion processing completes.
- ATI prioritization: High and Medium network indicators match outbound only; inbound model for authentications. ATI overview: IoC matches page (domains, IPs, hashes, URLs, triggering events), Enterprise Plus.
- Stream findings to BigQuery: new and updated findings, near real time, org/folder/project configs, optional filters, no custom code (recommended method); existing findings not sent unless updated.
- Mute findings: static indefinite (gcloud-created static rules don't affect existing findings; console applies retroactively), dynamic applies to existing and new findings and can expire, static overrides dynamic, muting doesn't stop detection, muted findings still count in compliance reports.
- Manage curated detections: rule exclusions control volume; precise vs broad; status/alerting toggles.

## Doubts / not verified
- q7: that a curated-detection rule exclusion suppresses detections (not only alerts) for the matched events, and that direct Google Cloud log ingestion is configured per organization, are from general knowledge and the course, not quoted from a fetched page.
- q4 distractor: Digital Threat Monitoring's purpose comes from the course (GTI docs not fetched).
- The UDM search page body (nocase, regex syntax) could not be read within the fetch budget (page > 300k chars); no question depends on it.
- Chapter: no error found against the fetched pages. Minor: the chapter says the Content Hub table "replace the legacy SOAR use cases"; the doc says Google *recommends* content packs instead of legacy use cases (legacy ones still exist) — wording is compatible. The chapter does not mention that Content Hub is Pre-GA.
