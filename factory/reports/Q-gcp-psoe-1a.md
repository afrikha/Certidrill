# Q-gcp-psoe-1a — questions report (2026-12-01)

## Result
- 42 standalone questions in `content/gcp-psoe/questions/platform/`, prefix `gcppsoe-1a-`, 6 per objective 1.1.1–1.1.7, English only, `status: draft`.
- Types: single 35, multi 7 (task asked ~34/8; within the blueprint's 15–25 % multi range). Difficulty: 8 easy / 21 medium / 13 hard (19 / 50 / 31 %).
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-1a-`: 42 files, 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-1a-`: 0 problem(s), 0 warning(s).
- No existing gcp-psoe questions to grep (folder was empty); decisions were varied within each objective and kept consistent with course chapter 11.
- Multi questions end with "Choose two." and carry no scoring NOTE (blueprint scores multi all-or-nothing).

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- Stats search: section order, `count`/`count_distinct`, `order` asc by default, `by`/`over every` granularity, event-window `over` and `condition` unsupported in search, missing fields default to "" / 0 and show as `[Unknown]` (statistics-aggregations-in-udm-search).
- Search time ranges: UDM/raw 365 days, stats 90 days; max results default 30k up to 1M; 100 UDM fields per query; Gemini natural-language search generates YARA-L 2.0 queries (udm-search, generate-udm-search-queries-gemini: prompt must be English, review before running).
- ATI models (Active breach, High, Medium, Inbound IP authentication), outbound-only for High/Medium, Medium recommended non-alerting, inbound model needs the UDM authentication extension, Enterprise Plus licence (ati-prioritization).
- Curated detections: Status/Alerting toggles, precise vs broad, verify required data with test rules, ATT&CK IDs per rule set (curated-detections).
- Content Hub sources (Google/Partner/Community/Custom), rollback of integrations, playbooks need a configured integration instance (content_hub). Remote Agent initiates communication, runs connectors/integrations remotely (remote-agents-for-cloud-overview).
- SCC tiers: Premium project or org activation, attack path simulation needs org-level activation, Enterprise deprecated (service-tiers). ETD log sources and cryptomining findings (ETD overview). Pub/Sub notification configs with filters (how-to-notifications). Log-based alerting policies (log-based-alerts). Data Access audit logs off by default (configure-data-access). Direct Google Cloud ingestion default filters, SCC Premium findings option (ingest-gcp-logs). Chrome Enterprise reporting connector, `CHROME_MANAGEMENT` (chrome-management). SecOps ingestion metrics in Cloud Monitoring with `log_type` label and metric-absence alerting (ingestion-notifications-for-health-metrics).

## Doubts
- **Content Hub (unified platform page) is marked Pre-GA.** All six 1.1.2 questions rely on Content Hub because the exam guide names it; they test long-standing SOAR concepts (response integrations, instances, shared instances, rollback, remote agent) and avoid content packs as an answer. Re-check the launch stage before publishing.
- "Shared instance" for SOAR integrations (gcppsoe-1a-hub-shared-instance-mssp) and per-environment instances (gcppsoe-1a-hub-playbook-no-instance) come from the course and general SOAR knowledge, not from a fetched page body.
- Cloud Run Threat Detection detecting reverse shells / malicious binaries and Container Threat Detection detecting reverse shells in GKE: from general knowledge (service-tiers page confirms the services are Premium, not the detector list).
- Testing a rule against historical data in the rules editor (gcppsoe-1a-gemini-rule-test) is cited with the Gemini search page only; the rules-editor test page was not fetched.
- IOC decay (hashes vs IPs/domains, gcppsoe-1a-ioc-decay-hash-vs-ip) is general threat-intel practice; the referenced ATI page does not state it explicitly.
- Reference pages whose body was not readable (title only confirmed): Bindplane agent, Okta, parser extensions (facts from the course report). Content Hub title written as "Content Hub overview | Google Security Operations | Google Cloud Documentation" (fetch returned "Content Hub overview").
- Gemini features in SecOps: no launch stage found on the fetched pages; only natural-language search (documented how-to) is used as a correct answer.
