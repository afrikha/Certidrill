# C-gcp-psoe-2 — course chapters (2026-12-01)

## Result
- Written (English only): `content/gcp-psoe/course/chapters/22-entity-context-threat-intel.en.md`, `31-threat-hunting.en.md`, `32-threat-intel-hunting.en.md`, `41-yara-l-detection-rules.en.md`.
- `npx tsx factory/check-cert.ts gcp-psoe 22-entity-context-threat-intel 31-threat-hunting 32-threat-intel-hunting 41-yara-l-detection-rules`: 0 problems for these chapters. `npm run content:validate -- --cert gcp-psoe --course --chapters ...`: 0 problem(s).
- Every assigned objective is in at least one section marker (2.2.1–2.2.3, 2.3.1–2.3.2, 3.1.1–3.1.7, 3.2.1–3.2.6, 4.1.1–4.1.4, 4.1.8, 4.1.9, 4.1.12, 4.1.13).

## Sources fetched (docs.cloud.google.com unless noted)
YARA-L get started, windowing logic, match section syntax, data tables, composite detection rules, context-aware analytics, UDM enrichment and aliasing overview, aliasing overview, Entity Context Graph overview, integrate your own threat intelligence feeds, run a rule against historical data, statistics and aggregations in search, Risk Analytics overview, risk-based alerting with entity-only rules, generate YARA-L with Gemini, generate search queries with Gemini, Triage Agent, Emerging Threats Center overview, SCC graph search, SCC toxic combinations overview; gtidocs: Google Insights prevalence, Livehunt guide, DTM overview, Private Scanning.

## Doubts and deviations
- **SCC graph search is Preview** (page says Pre-GA terms; Premium or Enterprise (deprecated), organization-level activation only). Objective 3.1.7 names the security graph; the chapter covers it and states the Preview stage. Question writers must not make it a correct answer.
- **Gemini rule generation**: the doc says the feature creates "single-event rules", yet its own example output has a `match` section (`over 1h`) with a count. The chapter repeats the doc statement; ambiguous.
- **Data table values in outcome**: no doc example uses a data table column in `outcome`. The chapter's data table rule binds a column to a placeholder in `events` (`%privileged_users.risk_tier = $tier`, pattern `%table.col = $placeholder` is documented) and uses `$tier` in `if()` inside `max()`. Syntax plausible but not verified end to end.
- **Prevalence rule join field**: the domain entity is joined on `graph.entity.hostname` (as in the IOC feed doc for `DOMAIN_NAME`); the ECG page's prevalence snippet did not show the join line.
- **Composite detections**: "run input rules without alerting" and "longer span than a single rule" are design guidance derived from the doc (48-hour window, detections summarize their own windows), not a quoted Google statement. Suppression-window syntax not given.
- **Windowing**: windowing-logic page mentions a tumbling max of "72 hours or three days" (ambiguous); match-syntax page gives Min 1m / Max 48h for rules — the chapter uses 1 minute to 48 hours.
- **Retrohunt**: the threat-intel feeds page says retrohunts run "against up to 30 days"; the retrohunt page gives no maximum (default one week). The chapter gives no maximum.
- **Triage and Investigation Agent**: launch stage still not shown on the page; verdict values beyond true/false positive not documented (no "undetermined").
- **Log type names** used: `GCP_CLOUDAUDIT`, `OKTA`, `OKTA_USER_CONTEXT`, `AZURE_AD_CONTEXT`, `CS_EDR`, `CSV_CUSTOM_IOC`, `MISP_IOC`, `STIX`, `THREATCONNECT_IOC_V3` (the context and IOC ones seen in docs; `GCP_CLOUDAUDIT` and `OKTA` from memory, widely used). Cloud Asset Inventory log type deliberately not named.
- `metadata.product_event_type = "google.iam.admin.v1.CreateServiceAccountKey"` (audit methodName mapped to product_event_type) and BigQuery export field `protopayload_auditlog` are from memory, not re-fetched; Cloud Logging retention (400 / 30 days) and Data Access default-off also from memory.
- Risk Analytics settings: "Default detection risk score 0–1000, default 15; alert 40; weighting default 0.2; normalization 1–1000" as read on the overview page.
- 22 and 31 are near the 2,200-word upper bound (counted with table markup).
