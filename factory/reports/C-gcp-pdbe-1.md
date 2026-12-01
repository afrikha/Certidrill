# C-gcp-pdbe-1 — course report (2026-12-01)

## Result
- Written (English only): `content/gcp-pdbe/course/chapters/00-getting-started.en.md`, `11-capacity-availability.en.md` (1.1.1–1.1.3, 1.2.1–1.2.2), `12-connectivity-security.en.md` (1.3.1–1.3.3), `13-choosing-databases.en.md` (1.4.1–1.4.8).
- `npx tsx factory/check-cert.ts gcp-pdbe <4 chapters>` → 0 problems for these chapters; `npm run content:validate -- --cert gcp-pdbe --course --chapters ...` → 0 problem(s).
- Length: chapter 13 is the longest (8 objectives, about 2,900 words including tables and markup).

## Facts verified (docs.cloud.google.com / cloud.google.com, 2026-11-30 / 12-01)
Cloud SQL editions (SLA, machine series, data cache, PITR 7/35 days, maintenance downtime, Enterprise Plus-only features), storage types and Hyperdisk Balanced, automatic storage increase, HA (synchronous, ~60 s failover, same IP, 2x cost), advanced DR, read pools (1–20 nodes, Enterprise Plus), replicas, maintenance (window, timing Week 1/2/5, deny periods 90 days, notifications, reschedule, self-service), SSL modes and CA modes, connector enforcement, CMEK rules, Managed Connection Pooling (PostgreSQL page: modes, defaults, ports 6432/3307, restart; MySQL page exists, Enterprise Plus), pgAudit (Cloud SQL and AlloyDB flags), MySQL audit plugin, SQL Server audit, Cloud Audit Logs types, org policy constraints and custom constraint example, CUDs (25/52 %), AlloyDB overview/SLA/maintenance/managed pooling, Spanner editions/SLA/compute capacity, Bigtable SLA/performance/autoscaling, Firestore editions, Memorystore for Valkey overview and vector search, BigQuery federated queries, Data Boost, Oracle Database@Google Cloud overview and billing, Bare Metal Solution notice, vector search pages (Cloud SQL MySQL, Firestore, AlloyDB ScaNN), AlloyDB AI natural language (Preview), certification page.

## Doubts and deviations
- **Cloud SQL storage shrink**: the docs now describe a manual storage shrink (all editions, requires restart). Its launch stage is not stated on the page, and the profile's trap "storage auto-increase cannot shrink" is now only half true. The course says automatic increases are permanent and shrinking is a separate manual operation that restarts the instance. Question writers should not build a question whose answer depends on shrink being impossible.
- **Maintenance downtime for Enterprise**: editions page says "< 60 seconds", maintenance page says "less than 30 seconds on average"; both given.
- **Cloud SQL write endpoint (advanced DR)**: launch stage not verified (page fetch failed); mentioned only as optional, never as the deciding feature.
- **Managed Connection Pooling launch stage** not printed on the Cloud SQL pages; GA date taken from the profile (2025-09-25). MySQL variant confirmed to exist (Enterprise Plus), its modes and ports not documented the same way, so modes/ports in the course are PostgreSQL's.
- **AlloyDB Express** appears in the AlloyDB overview as Preview: not mentioned in the course.
- **Bigtable in-memory tier** (Preview) and Bigtable editions not covered.
- **"Session pooler services" (1.3.2)** interpreted as connection poolers (client-side, PgBouncer, Cloud SQL and AlloyDB managed pooling).
- Not verified, left out: Oracle Database@Google Cloud licensing (BYOL vs license included), AlloyDB billing of the HA standby node, Spanner CUD percentages, exact Memorystore SLA figures.
- Renewal: certification page says renewal via Google Skills learning path in the last year of validity; no renewal exam mentioned (unlike PCA).
