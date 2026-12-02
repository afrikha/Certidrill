# Q-gcp-cdl-2b — questions GCP-CDL, domain `data` (EN + FR)

40 files `content/gcp-cdl/questions/data/gcpcdl-2b-*.yaml`: 2.1.6 ×8, 2.2.1 ×8, 2.2.2 ×8, 2.2.3 ×8, 2.2.4 ×8. Types: single 32, multi 8 (5 options, "Choose two." / « Choisissez deux réponses. », no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing). Difficulty 16 / 18 / 6 (40 / 45 / 15 %).
Checks: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-2b-` → 0 problem(s); `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-2b-` → 0 problem(s), 0 warning(s).
No gcp-cdl question existed for these objectives before this batch (2a covers 2.1.1–2.1.5, 2c covers 2.3.x), so there were no earlier stems to compare against.

## Verified on 2026-12-01 (WebFetch)
- Storage classes: Standard / Nearline (30 d) / Coldline (90 d) / Archive (365 d), and Archive data is "available within milliseconds, not hours or days". The default bucket class is Standard.
- Autoclass: the default terminal class is Nearline and Archive is optional. A read moves the object back to Standard. There is a management fee, but retrieval and early deletion fees are not charged. Recommended for unpredictable access. Autoclass never deletes objects. Lifecycle rules (Delete, SetStorageClass, conditions such as age).
- Database Migration Service: serverless, continuous CDC, minimal downtime at switchover. Homogeneous migrations to Cloud SQL / AlloyDB. Heterogeneous migrations from Oracle or SQL Server to Cloud SQL for PostgreSQL / AlloyDB use a conversion workspace.
- Datastream: serverless CDC from MySQL and other sources to BigQuery for near real-time analytics. External sources connect over VPN or Interconnect.
- Spanner (product page): relational, strong consistency, horizontal scale, single-, dual- or multi-region, ledger and gaming use cases. Modernizing sharded MySQL is named.
- Firestore: fully managed NoSQL document database with offline persistence and sync (Android, Apple, web). Cloud SQL supports MySQL, PostgreSQL and SQL Server. AlloyDB: columnar engine, HTAP on live transactional data. Bigtable overview.
- BigQuery: serverless, ANSI SQL, ODBC/JDBC, Looker/Sheets/Tableau/Power BI, Iceberg. BigQuery Omni works on S3 and Azure Blob without copying. BigQuery sharing shares data without replication. "BigLake is now called Lakehouse" (title "What is borderless Lakehouse?"). Managed Service for Apache Spark (formerly Dataproc on Compute Engine) runs existing jobs "without redevelopment".

## Doubts and deviations
1. **Cloud SQL and "replication"**: the Cloud SQL overview does not use the word. The stems and answers about managed-database benefits say "patching / maintenance updates, backups, high availability (failover)".
2. **Bigtable "NoSQL wide-column"**: the Bigtable overview describes a sparse sorted key-value map with column families but never says "NoSQL" or "wide-column". That wording follows the course and Google's usual product positioning.
3. **Spanner reference** is the product page `cloud.google.com/spanner` because `docs.cloud.google.com/spanner/docs/overview` now redirects there. Its title is a marketing title.
4. **Rapid storage class**: the storage-classes page now lists a fifth, zonal "Rapid" class for I/O-intensive workloads. It is not in the exam guide. The questions say "the four classes" (Standard to Archive) and do not use Rapid. The course chapter says "all four classes" and might want a note.
5. **Silo / lock-in references**: no fetched page uses the words "silo" or "lock-in". The references (BigQuery sharing, Lakehouse) cover the remedies (sharing without copies, open table formats). The definitions follow the course chapter 21.
6. **"Choose two." in French**: « Choisissez deux réponses. » follows the existing AWS French banks. The real French CDL exam wording was not checked.
7. WebFetch hit the hourly rate limit once (2026-12-01, about 07:45 UTC). All references were fetched after the reset.
