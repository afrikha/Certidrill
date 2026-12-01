# FIX-gcp-pdbe-course — correction pass, course chapters (English only)

Scope: `content/gcp-pdbe/course/chapters/*.en.md`, plus three bank questions flagged by the QZ reports (requested with the task). Section markers, objectives and `status: draft` unchanged; no quiz file needed a change. Pages fetched on docs.cloud.google.com (and cloud.google.com/spanner/sla) on 2026-12-01; commands checked with the local gcloud SDK 570 `--help`.

Checks: `npm run -s content:validate -- --cert gcp-pdbe` → 631 files, 0 problem(s), 0 warning(s); course 11 chapters, 66 sections, 46/46 objectives, 0 problem(s). `npx tsx factory/check-cert.ts gcp-pdbe` → course problems 0. `npx tsx factory/check-quiz.ts gcp-pdbe` → 0 problem(s), 0 warning(s).

## 11-capacity-availability

| Finding | Docs | Change |
| --- | --- | --- |
| Enterprise maintenance "about 30 seconds on average" not on the page (QZ-11) | MySQL maintenance page: 5–10 min per instance, connectivity lost < 60 s on average; PostgreSQL page: < 30 s on average | Editions table row gives both; maintenance paragraph says "under 60 seconds on average" |
| Maintenance timing names vs gcloud (bank 1b question) | set-maintenance-window: `--maintenance-release-channel` `preview` = Week 1, `production` = Week 2, `week5` = Week 5 | Sentence added in maintenance-windows |
| AlloyDB maintenance claims not fully confirmed (QZ-11) | AlloyDB maintenance overview: one-hour window, none by default, opt-in emails, events scheduled ≥ 1 week ahead, < 1 s primary, 0 s read pools; deny periods mentioned only in passing | Sentence reworded to these facts; "read pools updated first" removed (not stated) |

## 12-connectivity-security

| Finding | Docs | Change |
| --- | --- | --- |
| "Private IP can't be disabled once enabled" (QZ-12) | Not confirmed on private-ip, configure-private-ip or private services access pages; they say the allocated range can't be modified and the instance is moved to a temporary network to change its IP | Rule replaced by the documented allocated-range rule; key point trimmed |
| CMEK rotation lacks the re-encrypt operation (QZ-12) | configure-cmek: `gcloud sql instances reencrypt`, zero downtime on Persistent Disk, downtime on Hyperdisk Balanced, each replica separately, backups not re-encrypted | CMEK table row and key point |
| Spanner CMEK "per database at creation" vs bank `1b-spanner-cmek-existing-db` (QZ-12) | Spanner CMEK page: enable, change keys or revert on an existing database in place without downtime; backups not re-encrypted. No launch stage printed | Chapter corrected; bank question was already right |
| Audit table: export DATA_READ, get ADMIN_READ (QZ-12) | Cloud SQL for PostgreSQL audit logging: instances.get ADMIN_READ, export DATA_READ, import/users/databases/login/executeSql DATA_WRITE; failover, promoteReplica, connect ADMIN_WRITE | Admin Activity and Data Access rows |
| CMEK service agent role | configure-cmek: `roles/cloudkms.cryptoKeyEncrypterDecrypter` for `service-PROJECT_NUMBER@gcp-sa-cloud-sql` | Unchanged (confirmed) |

## 13-choosing-databases

| Finding | Docs | Change |
| --- | --- | --- |
| "Bigtable has no secondary indexes" (Q-1c) | Continuous materialized views act as asynchronous secondary indexes; GA 2026-04-20 (release notes), in both editions | Key-limits sentence |
| Cost table: managed autoscaler edition, Spanner CUDs (QZ-13) | managed-autoscaler: Enterprise and Enterprise Plus, minimum ≥ 1 node (1,000 PU); CUD page: 20 % / 40 %, compute only | Spanner cost row |
| Oracle "RAC" not on the overview page (QZ-13) | Architecture Center (oracle-ebs-with-oci-exadata) names Oracle RAC/Exadata users moving to Oracle Database@Google Cloud | Unchanged |

## 21-access-management

| Finding | Docs | Change |
| --- | --- | --- |
| `--database-roles` not named (QZ-21, used by quiz q10) | `gcloud sql users create --help`: `--database-roles`, MySQL and PostgreSQL, custom roles created first | Built-in users bullet |

## 22-monitoring-troubleshooting

| Finding | Docs | Change |
| --- | --- | --- |
| Admin Activity row lists "user changes" (QZ-22) | PostgreSQL audit logging: users.* and databases.* are DATA_WRITE | Admin Activity and Data Access rows rewritten |
| Quota usage alert example on Cloud SQL (QZ-22) | set-up-quota-alerts: project-level quotas only; "services that don't support quota metrics include App Engine and Cloud SQL" | Alert step, exam tip and key point |
| Wraparound recommender is Enterprise Plus only (QZ-22) | recommender-high-transactionid-utilization: Enterprise Plus only; `google_vacuum_mgmt.pg_fix_wraparound()` | Contention row |
| Memory components and work_mem OOM (QZ-22) | optimize-high-memory-usage: usage/cache/free, cache + free < 10 % = high OOM risk, high `work_mem` with many connections | Memory row (metric is BETA in the metrics list, so it is not presented as an answer by itself) |

## 23-backup-recovery

| Finding | Docs | Change |
| --- | --- | --- |
| On-demand backups "kept until you delete them" (QZ-23) | Backups overview: until deleted or the instance is deleted (retained backups until the project is deleted) | Table, exam trap, key point |
| Final backup 1–365 days only (QZ-23) | Backups overview and `gcloud sql instances create --help`: default 30; 1–365 standard, 1 day–10 years enhanced (Backup and DR) | Bullet |
| Bigtable retention (QZ-23) | Editions overview: 90 days Enterprise, 365 days Enterprise Plus (automated backups up to 90 days, existing backups extendable to 365) | Bigtable row |
| Spanner default schedule: new databases only (QZ-23) | Backups overview: only new databases, 24 h to become active, daily full, 7 days | Spanner row |
| Spanner database deletion protection (QZ-23) | PITR page: no protection against deleting the database; prevent-database-deletion: `--enable-drop-protection`, not in the console, blocks instance deletion, not project deletion (flag checked in gcloud help) | PITR row and new sentence |

## 24-cost-performance

| Finding | Docs | Change |
| --- | --- | --- |
| "Storage can never be decreased" (QZ-24, FIX-bank) | about-storage-shrink: all editions, downtime and restart; not shared-core, read pools, cascading replicas, legacy MySQL HA, external replication, Terraform; no stage printed | Autoscaling table row, storage lever, key point |
| "Sub-second" Enterprise Plus resizing (QZ-24) | instance-settings: Enterprise Plus scales vCPUs up with near-zero downtime; MySQL machine-type change offline several minutes | Scale-up row and key point |
| Managed autoscaler minimum (QZ-24) | ≥ 1 node / 1,000 PU, min ≥ 10 % of max | Autoscaling row |
| "Bigtable tiered storage where offered" | Bigtable release notes 2026-04-22 and editions page: tiered storage Preview | Storage lever: Bigtable tiered storage labelled Preview |

## 25-automation

| Finding | Docs | Change |
| --- | --- | --- |
| SLO "auto-detected services" (QZ-25) | define-svc: candidates (Cloud Service Mesh, Istio on GKE, App Engine, GKE namespaces/services/workloads, Cloud Run) become services only when chosen | SLO bullet |
| Export bucket role and parallel export (QZ-25) | SQL dump page: objectAdmin or custom role with objects.create; parallel export also objects.list and objects.delete (objectCreator kept: MySQL best-practices page, bank 2c-sql-export-least-privilege) | Export facts bullet, key point |
| MySQL minor upgrades (QZ-25) | upgrade-minor-db-version: automatic only during scheduled maintenance, not self-service; can't be disabled; 8.0 can't be downgraded | Minor-version row |

## 31-migration-replication

| Finding | Docs | Change |
| --- | --- | --- |
| "DMS itself does not provide reverse replication" (QZ-31) | DAG overview: built-in reverse replication (`FAILBACK` phase), Enterprise Edition 2017–2025; release notes: DAG GA 2026-10-28; heterogeneous SQL Server failback Preview (2026-03-18) | Section lead, exam trap, two key points |
| "Only DML" for every engine (Q-3b, QZ-31) | DMS MySQL known limitations: no DDL during the full dump (metadata deadlock), DDL allowed during CDC | Bullet scoped to PostgreSQL plus MySQL rule; key point |
| PostgreSQL 16 replica as publisher (QZ-31) | configure-logical-replication: primary also needs the flags; set flags on replicas first, then primary; vacuum/row deletion can invalidate the replica slot | Paragraph |
| MongoDB versions (QZ-31) | migrate-data: 4.0.21+, 4.2.10+, 4.4.2+, replica set or sharded cluster | Tool table row |
| HBase offline detail (QZ-31, bank 3b rewrite) | migrate-hbase-data-to-bigtable: snapshot export, `importsnapshot` with `bigtable-beam-import`, HashTable and `sync-table` | Tool table row |

## 41-ha-deployment

| Finding | Docs | Change |
| --- | --- | --- |
| Automatic replica recreation without stage (Q-4b, QZ-41) | replication-lag: Preview, off by default, `gcloud beta` `--replication-lag-max-seconds-for-recreate`, min 300 s, once a day, downtime | Bullet: Preview, not an exam answer |
| Old primary after `promote-replica` without advanced DR (QZ-41) | cross-region-replicas: delete the old primary and its other replicas, create new replicas under new names; promoted replica keeps its name | Drill table row |
| Switchover in audit logs unverified (QZ-41) | Audit logging lists failover and promoteReplica (ADMIN_WRITE), autoFailover (System Event); no switchover method | Monitoring paragraph |
| "Replica lag negative (replication inactive)" (QZ-41) | Cloud SQL metrics: replica_lag "A negative value indicates that replication is inactive" | Unchanged (confirmed) |

## Mock-exam bank questions changed

- `gcppdbe-1b-sql-maint-timing-staging`: option b now uses the console names (Week 1 / Week 5); explanation gives the gcloud values (preview = Week 1, production = Week 2, week5 = Week 5). The old answer wasn't wrong, but "preview" read as a timing option that the maintenance page doesn't list. https://docs.cloud.google.com/sql/docs/mysql/set-maintenance-window
- `gcppdbe-2c-spanner-five-nines-configs`: Spanner has no dual-region configuration in the United States (only Australia, Canada, Germany, India, Japan). Stem now allows the US or Canada; options a and d name `dual-region-canada1` and `nam7`; answer still a + d; second reference now the instance-configurations page. https://docs.cloud.google.com/spanner/docs/instance-configurations, https://cloud.google.com/spanner/sla
- `gcppdbe-2a-disk-forecast-alert`: the answer was a forecast condition, which is Preview. Rewritten (same id, objective 2.2.5, single, difficulty 3): early warning at 20 % free, no alerts on short spikes, no edits after storage increases → metric-threshold on database/disk/utilization > 0.8 with a 30-minute retest window (answer c). https://docs.cloud.google.com/monitoring/alerts/metric-forecast, https://docs.cloud.google.com/monitoring/alerts/concepts-indepth

## Checked and left unchanged

- Cloud SQL CMEK at creation only and key location (cmek page); service agent role (configure-cmek).
- Oracle Database@Google Cloud for RAC (Architecture Center page above).
- AlloyDB deny periods: only mentioned in passing on the maintenance overview (the manage-maintenance-windows page returned a site error); the chapter states no length or recurrence.
- Cloud SQL `replica_lag` negative = replication inactive (metrics page).
- Bigtable tiered storage per-node limits (32/64 TB): Preview, not added to chapter 11.

## Not confirmed / for a human decision

- Launch stage of Spanner in-place CMEK changes (no label on the CMEK page; treated as GA, consistent with the bank).
- Whether private IP can be removed from a Cloud SQL instance: no page found either way; the chapter no longer states a rule.
- Cloud SQL automated backup retention: backups overview gives 1 day–10 years by backup option and 1–365 in troubleshooting (inconsistent page); chapter keeps "7 by default, up to 365" for standard backups.
- Profile `factory/profiles/gcp-pdbe.md`: no trap outdated, so unchanged. The owner may add to its Preview list: Cloud Monitoring forecast conditions, Cloud SQL automatic replica recreation, Bigtable tiered storage, DMS heterogeneous SQL Server failback; and to GA: DMS SQL Server DAG migrations (2026-10-28), Bigtable continuous materialized views (2026-04-20).
