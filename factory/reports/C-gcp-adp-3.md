# C-gcp-adp-3 — COURSE gcp-adp, chapters 42-lifecycle-resilience and 43-encryption (2026-11-30)

## Result
- `content/gcp-adp/course/chapters/42-lifecycle-resilience.en.md` (objectives 4.2.1–4.2.3, 4.3.1–4.3.3), `43-encryption.en.md` (4.4.1–4.4.3). English only.
- `npx tsx factory/check-cert.ts gcp-adp 42-lifecycle-resilience 43-encryption`: 0 problem in these chapters. `content:validate --course`: 0 problem(s).
- No questions exist yet in `content/gcp-adp/questions/` (nothing to grep).

## Deviations
- **Length of 42**: about 2,400 prose words without code (2,200 target). It merges two subsections (6 objectives: classes, lifecycle/expiration, archiving, backups, replication, location types); trimmed once, kept the decision tables. 43: about 1,650 words.
- `sql` fences used (accepted by `lib/content/course.ts` and announced in `course.yaml`).

## Facts verified (docs.cloud.google.com, 2026-11-30)
- Storage classes, minimum durations, SLA; Autoclass (30/90/365 days, 128 KiB, terminal class); lifecycle actions/conditions, Delete beats SetStorageClass, 24 h delay; soft delete 7 days (3–90); location types, default replication (99.9 % in 1 h, 100 % in 12 h), turbo replication 15 min dual-region only; cross-bucket replication via Storage Transfer Service (no RPO, deletions not replicated); bucket relocation needs Storage Intelligence.
- BigQuery: partition/table/dataset default expirations and precedence; long-term storage after 90 days (~50 %); time travel 2–7 days (48–168 h), fail-safe 7 days via Customer Care; snapshots syntax; `UNDROP SCHEMA`; `bq cp table@-3600000`; cross-region replication (`ADD REPLICA`, cannot promote during primary-region outage); managed DR (Enterprise Plus, RPO 15 min, RTO 5 min).
- Cloud SQL: backups (7 retained by default, 1–365), final backup 30 days, enhanced backups (Backup and DR, up to 10 years), PITR creates a new instance, log retention Enterprise 1–7 (7) / Enterprise Plus 1–35 (14), PITR on by default for Enterprise Plus; HA (synchronous, ~60 s failover, standby not readable, 2x cost); read replicas; advanced DR switchover/replica failover; `--ssl-mode` values; Auth Proxy encrypts automatically; CMEK only at creation, region-matched key, suspension when key disabled.
- KMS: hierarchy, protection levels, rotation does not re-encrypt, no auto-rotation for asymmetric keys, scheduled destruction default 30 days, Autokey; CSEK limits (no bucket default, no STS/Dataflow, console); BigQuery CMEK (`default_kms_key_name`, new tables only, `bq cp --destination_kms_key`, no CSEK, 60-day inaccessibility); gcloud flags `--placement`, `--rpo=ASYNC_TURBO`, `--retention-period=P7Y` (ISO 8601), `--default-encryption-key`, `gcloud storage service-agent --authorize-cmek`.

## Doubts
- Not fetched, written from knowledge: `gcloud storage cp --encryption-key/--decryption-keys`, `gcloud kms keys create --rotation-period/--next-rotation-time/--protection-level`, `gcloud sql instances create --master-instance-name`, `promote-replica`, `patch --availability-type=REGIONAL`, `bq update --expiration`, `bq extract --destination_format=PARQUET`, `gcloud storage buckets update --lock-retention-period`. All are long-standing flags; a reviewer may spot-check.
- Managed disaster recovery GA vs Preview was not shown on the fetched part of the page; the chapter mentions it in a replication table only (not as a recommendation). Question writers should verify the stage before using it as a correct answer.
- The "primary vs secondary location" wording of 4.3.3 is interpreted as primary/secondary copies (Cloud Storage dual-/multi-region, Cloud SQL and BigQuery replicas); the guide gives no further detail.
