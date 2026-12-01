# QZ-gcp-pdbe-12-connectivity-security — report

File: `content/gcp-pdbe/quizzes/12-connectivity-security.yaml` (10 questions, 8 single, 2 multi; objectives 1.3.1 ×5, 1.3.2 ×2, 1.3.3 ×3). Check: 0 problem(s), 0 warning(s).

Facts verified on docs.cloud.google.com (2026-12-01): Private Google Access; VPC Service Controls Policy Denied logs; Cloud Audit Logs types and defaults; Data Access permission types; Cloud SQL for PostgreSQL audit logging (instances.update Admin Activity, instances.export DATA_READ, instances.get ADMIN_READ, automaticStorageIncrease System Event); log bucket retention (`_Default` 30 days configurable 1–3,650, `_Required` 400 days not configurable); private services access with on-premises (export custom routes, Cloud Router custom advertisement); CMEK (re-encrypt with `gcloud sql instances reencrypt`, replicas separately, no downtime except Hyperdisk Balanced); SSL modes; Managed Connection Pooling (Enterprise Plus only); Language Connectors (need existing VPC access, connector enforcement); Cloud Run (100 connections per instance, Direct VPC egress for private IP).

## Doubts
- Q3 relies on per-instance pools adding up across Cloud Run instances; the docs state per-instance pools and that total connections grow as the service scales, not the multiplication itself.

## Chapter / mock-exam issues found
- Chapter 12 doesn't say that a Cloud SQL export is a DATA_READ (Data Access) operation and that reading instance configuration is ADMIN_READ; Q8 uses both. Worth adding to the auditing table.
- Chapter 12's CMEK table says rotation doesn't re-encrypt existing data but doesn't mention the reencrypt operation (zero downtime on Persistent Disk, downtime on Hyperdisk Balanced, each replica separately, backups keep their version). Q6 uses it. Worth adding.
- Chapter 12 says Spanner applies CMEK "per database at creation", while mock question `gcppdbe-1b-spanner-cmek-existing-db` makes updating an existing database's encryption the correct answer. One of the two is out of date; not verified here.
- Chapter 12 "once private IP is enabled, it can't be disabled": not confirmed on the pages fetched (the private services access page only describes moving an instance to another network).
