# QZ-gcp-psoe-32-threat-intel-hunting — report

Quiz: `content/gcp-psoe/quizzes/32-threat-intel-hunting.yaml` (10 questions, English only). `npx tsx factory/check-quiz.ts gcp-psoe 32-threat-intel-hunting` → 0 problem(s), 0 warning(s).

Objectives: 3.2.1 (q4), 3.2.2 (q2), 3.2.3 (q1, q7, q8), 3.2.4 (q10), 3.2.5 (q5, q9), 3.2.6 (q3, q6). Types: 8 single, 2 multi (q9, q10).

## Chapter issues against the current docs (fetched 2026-12-01)

- **IoC matches timings (3.2.1).** The chapter gives "streaming matches in about 5 to 15 minutes, historical matches in 1 to 4 hours". "Manage alerts and IOC matches" gives no figures: it says streaming matches are near real time and that new IOCs are matched retroactively over the full retention (typically one year), with a five-day lookback before the start of time-limited IOCs and reversion to the previous IOC version when one expires. The chapter's figures should be checked or removed.
- **Triage Agent (3.2.6).** The page title is now "Triage alerts with the Triage Agent". Facts missing from the chapter: the automatic start delay (5 minutes by default) can be extended to 20 minutes (q6); hourly quotas of 100 automatic and 100 manual investigations (10 each on trials), tracked separately; alerts over the automatic quota are skipped for that hour; custom criteria also accept `detection.rule_name`.
- **Retrohunts and entity context (3.2.4).** "Run a rule against historical data" doesn't mention entity context validity or infrequent context ingestion; the chapter's sentence on that could not be verified.
- **Cloud Logging comparison (3.2.4).** The chapter omits Observability Analytics: upgrading a bucket makes it queryable with SQL, pre-upgrade entries are backfilled (can take several days), the upgrade can't be undone, and a linked BigQuery dataset allows joins with no ingestion/storage cost (q10). "Route log entries" also mentions copying existing log entries from a bucket to Cloud Storage.
- **Risk Analytics (3.2.3).** Confirmed: global scope only under data RBAC, RESOURCE and GROUP not scored, 1–1000 normalization, zero-risk entities excluded, watchlist weight added to the detection risk score, defaults 15/40.

## Doubts

- q9 (OAuth consent phishing) and q5 cite pages that cover the tools used (UDM search, data tables), not the GTI campaign itself; no GTI page was fetched for this quiz.
