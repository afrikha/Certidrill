# QZ-gcp-pdbe-41-ha-deployment — report

File: `content/gcp-pdbe/quizzes/41-ha-deployment.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pdbe 41-ha-deployment` → 0 problem(s), 0 warning(s).

Coverage: 4.1.1 (q1, q8), 4.1.2 (q3, q9), 4.1.3 (q7, q10), 4.1.4 (q2, q6), 4.1.5 (q4), 4.1.6 (q5). Multi: q8, q10.

## Bank saturation

The mock bank has 20–22 questions per objective. The quiz avoids its decisions. It tests Firestore location fixed at creation (q1), read-your-writes (q2), a backup restore drill on a new instance (q3), a scheduled failover drill with Cloud Build and Cloud Scheduler (q4), the Admin Activity audit log for a manual failover (q5), Valkey `READONLY` vs reader endpoint (q6), Spanner backup copies vs PITR's 7-day limit (q7), Valkey memory headroom before adding replicas (q8), the old primary after a promotion without advanced DR (q9), and cascading replicas as a pre-built DR tree (q10).

## Chapter issues against current docs

- **Automatic replica recreation (`replicationLagMaxSeconds`)** (section read-replicas): the Replication lag page says the feature is **Preview** and disabled by default. It is set with `gcloud beta ... --replication-lag-max-seconds-for-recreate` (not in the console), runs at most once a day, and rebuilds the replica with downtime. The chapter gives no stage: add "(Preview)" or remove the line.
- **"Replica lag negative (replication inactive)"** (monitoring table): not found on the Replication lag page. Verify or remove.
- **Old primary after `promote-replica` without advanced DR:** the chapter says "isolate the old primary". The docs procedure is to delete the old primary and its other replicas, then create new replicas from the new primary under new names. Worth stating.
- **Valkey:** the chapter's 80 % memory rule matches the page. The page also recommends reducing write traffic while replicas are added and over-provisioning read capacity for a single-zone outage; the chapter could add both.
- **Cloud SQL audit logging:** the MySQL audit-logging page lists `cloudsql.instances.failover` and `promoteReplica` (Admin Activity) but no `switchover` method. The chapter's "monitor failover and switchover events through Cloud Audit Logs" is unverified for switchover.

## Unverified or inferred facts

- q8: that a multi-zone Valkey instance can be created with 0 replicas and get replicas later is inferred (the replica count is 0–5, and the page recommends single-zone only without replicas). It wasn't stated explicitly.
- q10: binary logging on the intermediate replica comes from the bank question `gcppdbe-4b-sql-cascading-parent-binlog` and the replication page ("binary logging is supported on read replicas"). The fetched page doesn't state it as a requirement for cascading.
- q7: that Spanner read-only replicas don't vote and aren't a DR solution comes from the chapter and was not re-fetched. The PITR 7-day maximum and cross-region backup copies were verified.
