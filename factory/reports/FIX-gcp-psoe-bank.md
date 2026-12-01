# FIX-gcp-psoe-bank — correction pass, gcp-psoe question bank

Scope: `content/gcp-psoe/questions/**` (no `content/gcp-psoe/case-studies/` folder exists). Docs read on 2026-12-01 (WebFetch, plus the docs pages opened in a browser for launch-stage banners). Ids, objectives, types, difficulty, section markers and `status: draft` kept in every file.
Checks: `npm run -s content:validate -- --cert gcp-psoe` → 629 files, 0 problem(s), 0 warning(s). `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-` → 629 files, 0 problem(s). `npx tsx factory/check-quiz.ts gcp-psoe` → 0 problem(s), 0 warning(s).

## Settled from the psoe FIX notes and the batch reports

| Item | Docs | Bank result |
| --- | --- | --- |
| Composite rule max match window 48 h vs 14 days (ch41) | composite-detections: "All detection rules have a maximum match window of 14 days"; detection-only rules 14 days, depth 10 | Bank already follows the docs (4b-composite-slow-chain, 4b-composite-limits). No change |
| Match window 48 h vs 72 h tumbling (4a) | yara-l/match-syntax, Limits row: Min `1m` / Max `48h` for rules and for search | 48 h answers for event rules stay (4a-time-window-too-long, 4c-ttp-sequence-match, 3a-stats-syntax-facts). 72 h page not re-read; no question depends on it |
| Content Hub Pre-GA (keep, stage stated) | content_hub: banner "covered by Pre-GA Offerings Terms", unified platform only | 1.1.2 names Content Hub: stage sentence added to the 6 `1a-hub-*` explanations. 1b-soar-gti-enrichment (1.1.8) no longer depends on Content Hub. Other mentions are wrong options or references only |
| Playbook Triage Agent step Pre-GA (5.2.8) | agentic-automation: Pre-GA banner; migrated instances only; opt-in from Gemini investigation menu; Google-managed permissions; up to 5 automatic investigations/hour; Automatic/Manual; Stop/Skip; verdict and confidence_level in Expression Builder | Objective names the feature: stage sentence added to the 5 `5c-agent-*` explanations; facts in those questions match the page |
| Custom transformers Pre-GA (5.2.9) | custom-transformers-logical-operators: Pre-GA banner; extension packs; `transformer.end`; Input parameter can't be deleted; name can't be changed; timeout 1 min default, 3 min max | Objective names the feature: stage sentence added to the 5 `5c-transformer-*`/`5c-operator-*` explanations |
| SCC security graph Preview (3.1.7) | (3b report: graph-search page banner) | Already a wrong option or stated as Preview (3b-scc-graph-facts-multi, 3b-scc-graph-freshness). No change |
| Scheduled reports Pre-GA (6.1.3) | (6a report) | Not used in any option. No change |
| Gemini rule generation single-event vs match example | generate-yara-l-with-gemini: "You can only create single-event rules", but the example rule has `match: … over 1h` | 4c-gemini-rule-correlation rewritten so nothing depends on the single-event statement |
| Vulnerability Assessment also in Standard (ch51) | (5a report: Standard weekly, Premium ~12 h) | 5a-va-* already match. No change |
| Quarantine firewall doesn't cut existing connections | vpc/docs/firewalls "Effects on existing traffic": change enforced only on new connections; existing connections persist | 5a-existing-connections-persist already correct; 5a-quarantine-tag-priority made consistent |
| Silent-forwarder window + absence = 1 h (ch62) | ingestion-notifications-for-health-metrics: rolling window and absence time each up to 1 h, combined 1 h for a 60-min alert | Now tested by the rewritten 6b-feed-silence-metric |
| Cloud Logging retention 400/30 | logging/quotas: `_Required` 400 days, not configurable; `_Default` 30 days (configurable in projects); custom 1–3,650 days | Confirmed; quotas page added as a reference where the figures decide the answer |
| YARA-L dashboard examples | dashboard-queries-rules-detections: Top 10 Detections = match `$rule_name`, `count(detection.id)`, `order: $event_count desc` | 4c-fp-top-rules-query matches. No change |
| Retrohunt SOAR alerts (3a doubt) | run-rule-historical-data: alerting enabled → SOAR alert per detection; recommend alerting disabled; default range one week; cancel keeps detections; range ≥ match window | 3a-retrohunt-alerting-disabled, 3c-retro-statements-multi, 4a-time-retrohunt-range, 3a-retrohunt-default-range consistent. No change |
| Preview/deprecated as correct answer (item 2) | grep of answers and explanations | None left besides the stage-stated objectives above. Health Hub (named "recommended" on the ingestion metrics page, Preview per profile) is not used |

## Changed files (one line each)

- `platform/gcppsoe-1a-hub-content-sources.yaml`: Content Hub Pre-GA stage sentence — https://docs.cloud.google.com/chronicle/docs/secops/content_hub
- `platform/gcppsoe-1a-hub-phishing-integration.yaml`: same — content_hub
- `platform/gcppsoe-1a-hub-playbook-no-instance.yaml`: same — content_hub
- `platform/gcppsoe-1a-hub-remote-agent-private.yaml`: same — content_hub
- `platform/gcppsoe-1a-hub-rollback-update.yaml`: same — content_hub
- `platform/gcppsoe-1a-hub-shared-instance-mssp.yaml`: same — content_hub
- `platform/gcppsoe-1b-soar-gti-enrichment.yaml`: correct option no longer says "from Content Hub" (configure an instance of the GTI response integration) — content_hub (Pre-GA)
- `platform/gcppsoe-1a-scc-project-activation-gap.yaml`: attack-path requirement removed from stem and explanation (same decision as 3a-attack-paths-project-activation); now decided by coverage of new projects — https://docs.cloud.google.com/security-command-center/docs/service-tiers (writer's fetch)
- `response/gcppsoe-5c-agent-branch-verdict.yaml`: Agentic Automation Pre-GA stage sentence — https://docs.cloud.google.com/chronicle/docs/soar/respond/working-with-playbooks/agentic-automation
- `response/gcppsoe-5c-agent-error-skip.yaml`: same — agentic-automation
- `response/gcppsoe-5c-agent-prereqs-multi.yaml`: same — agentic-automation
- `response/gcppsoe-5c-agent-rate-limit-scope.yaml`: same — agentic-automation
- `response/gcppsoe-5c-agent-step-location.yaml`: same — agentic-automation
- `response/gcppsoe-5c-operator-partner-ranges.yaml`: custom transformers/operators Pre-GA stage sentence — https://docs.cloud.google.com/chronicle/docs/soar/respond/custom-transformers-logical-operators
- `response/gcppsoe-5c-operator-trigger-unsupported.yaml`: same — custom-transformers-logical-operators
- `response/gcppsoe-5c-transformer-external-timeout.yaml`: same — custom-transformers-logical-operators
- `response/gcppsoe-5c-transformer-extract-domain.yaml`: same — custom-transformers-logical-operators
- `response/gcppsoe-5c-transformer-facts-multi.yaml`: same — custom-transformers-logical-operators
- `response/gcppsoe-5a-quarantine-tag-priority.yaml`: stem "blocked from all new network connections"; explanation adds that existing connections persist — https://docs.cloud.google.com/vpc/docs/firewalls
- `detection/gcppsoe-4c-gemini-rule-correlation.yaml`: explanation and option a explanation no longer rely on "single-event rules only" (draft reviewed and completed in the Rules Editor, then Live Rule) — https://docs.cloud.google.com/chronicle/docs/detection/generate-yara-l-with-gemini
- `detection/gcppsoe-4c-gemini-chat-privacy.yaml`: rewritten (same decision as 3b-gemini-chat-privacy); now tests thumbs down + Send feedback on a Gemini response — generate-yara-l-with-gemini
- `detection/gcppsoe-4c-score-ati-high-inbound.yaml`: rewritten (same decision as 2b-ati-high-outbound); now tests the IoC details Event tab (priority rationale per event) — https://docs.cloud.google.com/chronicle/docs/detection/ati-view-ioc-page
- `hunting/gcppsoe-3c-ati-medium-alerting.yaml`: rewritten (same decision as 3b-ati-alerting-default); now tests IOC Matches tab, Sources = Mandiant, last-month range, Associations tab — ati-view-ioc-page
- `observability/gcppsoe-6b-feed-silence-metric.yaml`: rewritten (same metric and grouping as 6a-met-feed-name); now tests rolling window + absence time totalling 1 h — https://docs.cloud.google.com/chronicle/docs/ingestion/ingestion-notifications-for-health-metrics
- `hunting/gcppsoe-3c-logging-history-multi.yaml`: reference "Quotas and limits | Cloud Logging | Google Cloud Documentation" added — https://docs.cloud.google.com/logging/quotas
- `hunting/gcppsoe-3a-retention-default-buckets.yaml`: reference "Route log entries" replaced by "Quotas and limits | Cloud Logging" (retention figures) — logging/quotas
- `hunting/gcppsoe-3b-ioc-ati-source-filter.yaml`: title "View IOCs using Applied Threat Intelligence" → "View IoCs | Google Security Operations | Google Cloud Documentation" — ati-view-ioc-page
- `hunting/gcppsoe-3b-ioc-data-table-domains.yaml`: title "Use data tables" → "Search data tables | Google Security Operations | Google Cloud Documentation" — https://docs.cloud.google.com/chronicle/docs/investigation/data-tables
- `hunting/gcppsoe-3b-ioc-past-and-future-multi.yaml`: same — data-tables
- `detection/gcppsoe-4b-mitre-custom-not-mapped.yaml`: title "Understand threat coverage with the MITRE ATT&CK matrix" → "Monitor threat coverage (MITRE) | Google Security Operations | Google Cloud Documentation" — https://docs.cloud.google.com/chronicle/docs/detection/mitre-dashboard
- `detection/gcppsoe-4b-mitre-detection-opportunity.yaml`: same — mitre-dashboard
- `detection/gcppsoe-4b-mitre-live-alerting-filters.yaml`: same — mitre-dashboard
- `detection/gcppsoe-4b-mitre-log-sources-missing.yaml`: same — mitre-dashboard
- `detection/gcppsoe-4b-mitre-navigator-export.yaml`: same — mitre-dashboard
- `detection/gcppsoe-4b-mitre-pre-platform.yaml`: same — mitre-dashboard
- `detection/gcppsoe-4b-mitre-technique-syntax.yaml`: same — mitre-dashboard
- `detection/gcppsoe-4a-risk-accumulated-low-severity.yaml`: title "Overview of Risk Analytics for UEBA category" → "Risk Analytics for UEBA | Google Security Operations | Google Cloud Documentation" — https://docs.cloud.google.com/chronicle/docs/detection/risk-analytics-ueba-category
- `detection/gcppsoe-4a-risk-entity-rule-fix-multi.yaml`: same — risk-analytics-ueba-category
- `detection/gcppsoe-4a-risk-ueba-security-channel.yaml`: same — risk-analytics-ueba-category
- `hunting/gcppsoe-3c-tin-burst-not-investigated.yaml`: URL `secops/triage-agent` → canonical `secops/triage-investigation-agent` (same page, title unchanged) — https://docs.cloud.google.com/chronicle/docs/secops/triage-investigation-agent
- `hunting/gcppsoe-3c-tin-contradicting-evidence.yaml`: same — triage-investigation-agent
- `hunting/gcppsoe-3c-tin-fp-tune-rule.yaml`: same — triage-investigation-agent
- `hunting/gcppsoe-3c-tin-low-confidence.yaml`: same — triage-investigation-agent
- `hunting/gcppsoe-3c-tin-soar-connector-alerts.yaml`: same — triage-investigation-agent
- `hunting/gcppsoe-3c-tin-summary-section.yaml`: same — triage-investigation-agent
- `hunting/gcppsoe-3c-tin-timeline-multi.yaml`: same — triage-investigation-agent

## Titles checked and left unchanged

Confirmed as the full `<title>`: "Security Command Center service tiers | Google Cloud Documentation", "Logging query language | Google Cloud Documentation", "Pricing | Google Cloud Observability" (canonical URL now cloud.google.com/products/observability/pricing; old URL kept), "Livehunt" (gtidocs titles have no suffix), Investigation and case management overview, Enable risk-based alerting, Configure the close case dialog, Deploy the Bindplane agent for collection, Generate rules with Gemini, Integrate Siemplify with Google SecOps, Google Chat, GTI score overview, Configure aliasing, Monitor case response and closure metrics, Composite detections overview, Match section syntax, Triage alerts with the Triage Agent.

## Near-duplicates checked and kept (different deciding requirement)

- 6b-sum-group-project (alert policy) vs 6a-hd-sum-by-project (dashboard chart): same documented step, different artefact.
- 6b-parsing-failure-threshold (alert threshold) vs 6a-met-failed-parsing (diagnosis): same metric/state, different task.
- 1a-ati-medium-nonalerting vs 3b-ati-alerting-default: opposite starting states (alerting on everywhere vs default off); both correct for their stems.
- 3b-risk-settings-change-multi vs 4a-risk-settings-statements-multi; 2a-bq-cloudsql-log-cost vs 3a-data-access-bigquery-exception: different settings and decisions.
- No same-objective pair across batches exists (each objective was written by one batch); same-decision pairs across objectives were rewritten as listed above.

## Not confirmed (left as is)

- Triage and Investigation Agent page: no launch-stage banner in the part read; treated as GA, as by the writers.
- Windowing logic page (72 h tumbling windows) not re-read; no question depends on it.
- Retrohunt page still has both "creates a SOAR alert for every detection" (alerting enabled) and "Detections found this way don't trigger SOAR alerts"; questions only rely on the recommendation to run with alerting disabled.
- General-knowledge points flagged by the writers (e.g. `authenticationInfo.serviceAccountKeyName`, IAP range `35.235.240.0/20`, `getIamPolicy` as ADMIN_READ, VMTD agentless scanning, `in %list` search syntax, Web Security Scanner finding classes) were not re-fetched; no change.
- "Health Hub is the recommended place to monitor source and parser health" appears on the ingestion metrics page; Health Hub is Preview per the profile and isn't used in the bank.

## For the course owner (outside this task's scope)

Chapter 41 (composite window 14 days), chapter 51 (VA in Standard; firewall changes only affect new connections), chapter 62 (rolling window + absence time = 1 h for a 60-min alert) remain to be aligned with the docs above.
