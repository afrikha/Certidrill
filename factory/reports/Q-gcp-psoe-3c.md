# Q-gcp-psoe-3c — questions 3.2.4 / 3.2.5 / 3.2.6 (2026-12-01)

## Result
- 24 standalone questions in `content/gcp-psoe/questions/hunting/gcppsoe-3c-*.yaml` (English only): 3.2.4 ×8, 3.2.5 ×8, 3.2.6 ×8.
- Types: single 19, multi 5 (5 options, "Choose two.", no scoring NOTE since `multi` is all_or_nothing). Difficulty: 5 easy / 12 medium / 7 hard. Correct positions spread a–e.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-3c-`: 24 files, 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-3c-`: 0 problem(s), 0 warning(s).
- No existing gcp-psoe questions when the batch was written (the `hunting/` folder was created by this task), so no stem overlap check was possible beyond the course chapter 32.

## Verified on the documentation (fetched 2026-12-01)
- Run a rule against historical data: Yara-L Retrohunt menu, default range one week, scheduling depends on resources, alerting-enabled retrohunt floods SOAR (recommend alerting off; new version with alerting on to get alerts), range >= match window for multi-event rules, cancel keeps detections, reference-list removals need a new rule version.
- Route log entries (Cloud Logging): sinks cannot route entries received before creation; BigQuery destination.
- Emerging Threats Center overview: Enterprise Plus only, campaigns/operations, IOCs and Rules badges, one-year recency.
- ATI curated detections: rule set names, enabled with alerting off by default, keep Medium alerting off.
- GTI Livehunt guide: new and reanalyzed files, >100 MB not scanned, email notifications, 24 h notification cap, IOC Stream view.
- Triage Agent page: SIEM-ingested data only (not SOAR connector alerts), no queue, ~60 s / 20 min, delay 5 min configurable up to 20, Summary by Gemini (disposition + confidence), timeline stages, next steps, Run Investigation / Re-run, thumbs feedback.
- Triage Agent dashboard page: "Triage and Investigation Agent Metrics" curated dashboard, disposition trends, feedback metrics, global data access needed.

## Doubts
- `_Required` 400-day and `_Default` 30-day retention and Data Access logs off by default (except BigQuery) in `gcppsoe-3c-logging-history-multi` come from general knowledge; the fetched routing page did not state the figures.
- `gcppsoe-3c-bq-sink-no-backfill` option a (no default expiration on sink tables) is general knowledge.
- Triage Agent page shows no launch stage; treated as GA. The page title says "Triage Agent" while the exam guide says "Triage and Investigation Agent" (questions use the guide's name).
- `gcppsoe-3c-dtm-leaked-creds-multi` and `gcppsoe-3c-hunt-behavior-udm-multi` rely on general SOC practice; no DTM or UDM search page was fetched (references point to the Livehunt and Emerging Threats pages, which only partly cover them). A reviewer may want better references.
- "Renamed binary" option in `gcppsoe-3c-hunt-behavior-udm-multi` is described in prose (no UDM field name), to avoid an unverified field path.
