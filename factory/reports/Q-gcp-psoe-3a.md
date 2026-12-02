# Q-gcp-psoe-3a — questions 3.1.1–3.1.5 (2026-12-01)

## Result
- 45 files in `content/gcp-psoe/questions/hunting/gcppsoe-3a-*.yaml`, 9 per objective (3.1.1–3.1.5), English only.
- Types: single 36, multi 9 (all "Choose two.", 5 options, no scoring NOTE since multi is all_or_nothing). Difficulty: 9 easy / 23 medium / 13 hard. Single answers: a 9, b 10, c 9, d 8.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-3a-`: 45 files, 0 problem(s).
- No other gcp-psoe question existed in `hunting/` at start. Checked against `data/gcppsoe-2a-*` (written in parallel): my first draft "value in raw log, not in UDM → parser extension" repeated `gcppsoe-2a-ext-missing-user-agent` and was replaced by a different decision (confirm absence with raw log search before refuting a hypothesis).

## Verified on the documentation (fetched 2026-12-01)
- SecOps "Understand search": max results default 30k, up to 1,000,000; UDM/RAW 365 days, STATS 90 days, SQL 90 days; 100 UDM fields per query; saved searches private until shared (shared = whole organization), `${variable}` placeholders; search metrics can't be edited or deleted; Basic vs Advanced Mode; raw logs mainly for ingestion/parsing health.
- "Understand search syntax": regex between slashes, `nocase` suffix, case-sensitive by default, grouped fields slower than single fields, "reference lists are also supported".
- "Analyze search data with statistics": match/outcome/dedup/order/limit, outcome without match, order default asc, `by` = `over every`, granularities, zero values instead of NULL, arrays 1,000 in search / 25 in dashboards and rules, ingestion-processing latency.
- Cloud Audit Logs overview (defaults, BigQuery exception, buckets used, callerIp); Logging query language (OR binds tighter than AND, `=~`, `ip_in_net`, RE2); View logs routed to BigQuery (`protopayload_auditlog`); Route log entries (no retroactive routing); VPC Flow Logs (5-tuple, estimated bytes/packets).
- Retrohunt page (default range one week, range ≥ match window, run with alerting disabled recommended); cases overview (Case Wall content); SCC attack exposure page (Premium/Enterprise, org-level only, up to every 48 h, not triggered by changes, default high-value set, no evidence of actual attack, Enterprise shutdown 2027-05-21); toxic combinations and chokepoints page.

## Doubts
- `_Required` 400 days / `_Default` 30 days (question `retention-default-buckets`): standard values, but no fetched page stated them (the audit and routing pages point to the quotas page, not fetched).
- `metadata.log_type = "GCP_CLOUDAUDIT"` and the API method in `metadata.product_event_type` (`cloudaudit-sa-key-filters`): from the course chapter and general knowledge, not seen on a fetched page.
- `in %list` syntax in UDM search (`reference-list-approved-domains`, `new-ioc-reference-list`): the syntax page only says reference lists are supported; syntax taken from YARA-L.
- `principal.ip_geo_artifact.location.country_or_region` is a repeated field; using it in `count_distinct`/`array_distinct` (`stats-geo-anomaly-outcomes`) assumed valid.
- Retrohunt page contains two contradictory sentences on SOAR alerts ("creates a SOAR alert for every detection" vs "don't trigger SOAR alerts"); `retrohunt-alerting-disabled` relies on the first one plus the explicit recommendation to run with alerting disabled.
- Cases page title: WebFetch reported "Investigation and case management overview", search results list "Cases overview"; the former is used.
- Conceptual questions (`hypothesis-well-formed`, `attack-technique-mapping`) cite the search page for lack of a fetched page on hunting methodology / MITRE ATT&CK; a reviewer may prefer another reference.
