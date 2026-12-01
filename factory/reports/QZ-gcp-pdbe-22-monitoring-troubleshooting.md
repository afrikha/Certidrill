# QZ-gcp-pdbe-22-monitoring-troubleshooting — report

File: `content/gcp-pdbe/quizzes/22-monitoring-troubleshooting.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pdbe 22-monitoring-troubleshooting` → 0 problem(s), 0 warning(s).

Objectives: 2.2.1 (q3, q6), 2.2.2 (q1, q7), 2.2.3 (q2, q8), 2.2.4 (q5, q10), 2.2.5 (q4, q9). Topics chosen to avoid the bank (sqlcommenter, audit exemptions, metrics scopes, Spanner lock stats, quota usage alerts, threshold/log alerts are already there): System Event logs, allocation quotas, `cancel_query`, metric absence, wraparound recommender, optimizer version pinning, memory components / `work_mem`, quota adjuster limits, backup-failure and database-deletion alerts, `idle_in_transaction_session_timeout`.

## Chapter issues (against the current docs, fetched 2026-12-01)

- **Audit table, Admin Activity row** lists "user changes". On *Cloud SQL for PostgreSQL audit logging*, `cloudsql.users.create/delete/update` (and `databases.*`, `import`, `login`, `executeSql`) are **Data Access DATA_WRITE**; `instances.export` is DATA_READ. Only instance-level changes, backups, SSL certs and `connect` are Admin Activity. Suggest replacing "user changes" and adding "database and user changes" to the Data Access row.
- **Quotas section, "Create usage alert"**: *Set up quota alerts and monitoring* says console usage alerts work only for project-level quotas and that some services, **including Cloud SQL**, have no quota metrics (they don't appear under Consumer Quota). The chapter's example ("filtered by service, for example Cloud SQL Admin API", then "Create usage alert") may not work for Cloud SQL; Spanner or Bigtable would be safer examples.
- **Contention table**: the high transaction ID utilization recommender is **Enterprise Plus only** (*Prevent transaction ID wraparound*); worth stating. The page also gives `google_vacuum_mgmt.pg_fix_wraparound()`.
- **Monitor active queries**: terminating sessions needs Enterprise Plus (chapter correct); the "Blocked active queries" analysis is **Preview** — the chapter doesn't present it, keep it that way.
- Missing from the chapter but useful: `database/memory/components` (usage / cache / free) as the way to judge memory pressure, and the OOM pattern of a high `work_mem` with many connections (*Optimize high memory usage in instances*).

## Mock-exam issue found

- `manage/gcppdbe-2a-disk-forecast-alert.yaml` uses a **forecast condition** as the correct answer. *Sample policies in JSON* (Cloud Monitoring) marks forecast conditions as **Preview** → violates the "never a Preview feature as the correct answer" rule. Not edited (out of scope).

## Doubts / unverified

- Quota adjuster launch stage: the page labels only the Cloud Quotas API (folder/org) as Preview, not the adjuster itself; treated as GA. The 10–20 % increase is "typically" on the page; q8 says "typically around 10 to 20 %".
- q9: database deletion as DATA_WRITE is taken from the PostgreSQL audit page; assumed identical for MySQL (the referenced backup-audit page is the MySQL one).
