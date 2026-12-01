# Q-gcp-pdbe-1b — questions GCP-PDBE, domain `design`, objectives 1.2.2, 1.3.1–1.3.3

52 files `content/gcp-pdbe/questions/design/gcppdbe-1b-*.yaml`, all `draft`, English only. Validator: `CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-1b-` → `52 files, 0 problem(s). Types: single=42 multi=10`; `npm run content:validate -- --cert gcp-pdbe --prefix gcppdbe-1b-` → 0 problem(s), 0 warning(s).

- Per objective: 1.2.2 = 13, 1.3.1 = 13, 1.3.2 = 13, 1.3.3 = 13.
- Types: single 42, multi 10 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing).
- Difficulty: 11 easy, 26 medium, 15 hard.
- Single answers: a 9, b 9, c 12, d 12.
- No other gcp-pdbe question existed when the batch was written (grep of `content/gcp-pdbe/questions/` empty), so no cross-batch duplicate check was possible. Chapter 11 section `maintenance-windows` (1.2.2) was read: the questions agree with it. Chapter 12 (1.3.x) did not exist yet.

## Coverage

- 1.2.2: Cloud SQL window, deny period (recurring, 90 days, replicas inherit, blocked when maintenance version is more than 12 months old), maintenance timing preview/production/week5, notifications (opt-in, needs a window, no alias, not for replicas), rescheduling to a specific time, Enterprise Plus sub-second maintenance and SLA, app resilience, skipped/cancelled maintenance (disk > 97 %, running export); AlloyDB window and default, read pool zero downtime; Memorystore for Redis Basic vs Standard Tier.
- 1.3.1: PSC vs private services access, PSC allowlist (PENDING endpoint), org policies sql.restrictPublicIp / restrictAuthorizedNetworks (not retroactive), Cloud SQL CMEK (creation only, same-region key, cross-region replica key), Spanner CMEK in place, Cloud EKM + Key Access Justifications, SSL modes, customer-managed server CA, connector enforcement, VPC Service Controls (sqladmin + storage, IP bypass), Auth Proxy ports 3307/443, Memorystore in-transit encryption at creation only.
- 1.3.2: Cloud SQL Managed Connection Pooling (Enterprise Plus only, edition upgrade, transaction vs session mode, max_prepared_statements for asyncpg, ports 5432/6432/3307, max_pool_size / query_wait_timeout, restart when enabled, Auth Proxy 2.15.2+, client IP not tracked, when not to use it), AlloyDB managed pooling (read pool, public IP and REPLICATION role unsupported), Spanner sessions / multiplexed sessions instead of an external pooler.
- 1.3.3: Admin Activity vs Data Access logs, pgAudit (flag, extension, Data Access logs, pgaudit.role, disk buffering 4 MB/s), MySQL audit plugin (flag, rules, reload on replicas), SQL Server auditing to a bucket, locked user-defined log bucket, aggregated sink, Access Transparency, Spanner DATA_READ, exempted principals, AlloyDB pgAudit on read pools.

## Sources fetched (2026-11-30/12-01)

Cloud SQL: maintenance (MySQL, PostgreSQL), View and set maintenance windows, Perform self-service maintenance, Cloud SQL editions overview (MySQL, PostgreSQL), Upgrade in place, Managed Connection Pooling overview (PostgreSQL, MySQL), Configure Managed Connection Pooling, Manage database connections, Quotas and limits, About the Cloud SQL Auth Proxy, Connect using Cloud SQL Language Connectors, Configure SSL/TLS certificates, About customer-managed encryption keys (CMEK), Cloud SQL organization policies, Overview of Private Service Connect in Cloud SQL, Private IP configuration options, Configure VPC Service Controls, Cloud SQL for PostgreSQL audit logging, Audit for PostgreSQL using pgAudit, MySQL database auditing, Use MySQL database auditing, SQL Server database auditing. AlloyDB: Maintenance overview, Manage AlloyDB for PostgreSQL cluster maintenance windows, Configure managed connection pooling, About CMEK, Enable pgAudit. Spanner: CMEK overview, Sessions, Spanner audit logging, Make schema updates. Memorystore for Redis: About maintenance, About/Manage in-transit encryption. Logging: Cloud Audit Logs overview, Enable Data Access audit logs, Configure log buckets, aggregated sinks. Access Transparency overview and supported services.

## Doubts and deviations

- Downtime figures differ between engine pages: Cloud SQL Enterprise maintenance connectivity loss is "< 60 s" on the MySQL pages and "< 30 s" on the PostgreSQL pages. Questions avoid quoting the Enterprise figure; only Enterprise Plus "under one second" is used.
- Cloud SQL Managed Connection Pooling for MySQL is described as a server-side thread pool (no pool modes, ports), unlike PostgreSQL. All MCP questions are PostgreSQL. The architect's note that MySQL support was unconfirmed is now resolved: the MySQL editions page lists MCP for Enterprise Plus.
- The Cloud SQL CMEK page does not name the role for the Cloud SQL service account; the cross-region replica question uses Cloud KMS CryptoKey Encrypter/Decrypter (named on the AlloyDB and Spanner CMEK pages and the standard role for CMEK service agents).
- Cloud SQL audit-logging page classifies `connect` (cloudsql.instances.connect) as Admin Activity (ADMIN_WRITE); not used in a question because it is surprising and may change.
- Not used: whether Memorystore for Redis tier can be changed in place (the Standard Tier question says "create a Standard Tier instance and move the application"); whether `gcloud sql reschedule-maintenance` flags are current (the reschedule question describes actions, not commands); AlloyDB deny period limits (1 to 30 days) are only cited in an explanation.
- The exempted-principal question puts the exemption in the organization's audit configuration (where the logs are enabled); whether a project-level exemption overrides an org-level enablement was not verified, so it is not offered as an option.
- AlloyDB "about managed connection pooling" and "pgaudit" overview URLs returned errors; the configure / enable pages were used instead.
- Some reference titles were obtained from WebFetch's H1 extraction (direct curl to docs.cloud.google.com is blocked by the proxy). "Upgrade in place" is the H1 of `sql/docs/postgres/upgrade-in-place`; search results show a longer title for the `...-to-enterprise-plus-in-place` URL, which was not used.
