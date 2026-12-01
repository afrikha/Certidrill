# Q-gcp-pdbe-4a — report

42 questions in `content/gcp-pdbe/questions/deploy/`, prefix `gcppdbe-4a-`: 4.1.1 = 20, 4.1.2 = 22 (within ±1), single 34 / multi 8, difficulty 9 easy / 20 medium / 13 hard. Validator: `0 problem(s)`.

## Sources fetched (2026-11-30)

Cloud SQL: About high availability (MySQL), Enable and disable high availability (MySQL, PostgreSQL), Maintenance updates, Use advanced disaster recovery (DR), Cloud SQL metrics. AlloyDB: overview, high availability overview, manual failover, Test a primary instance for high availability (+ gcloud `inject-fault` reference). Bigtable: Failovers, Manage failovers, Replication overview, SLA. Memorystore: Redis About manual failover / Initiate a manual failover, Valkey High availability and replicas. Spanner: instance configurations.

The hourly WebFetch quota ran out partway through. The AlloyDB cross-region switchover, the Bigtable consistency token API, the Cloud SQL restore-backup pages and the Spanner leader-change pages could not be fetched, so no question relies on them.

## Doubts

- **gcppdbe-4a-sql-switch-back-after-drill**: the DR page says a switchover reverses replication (the old primary becomes a replica of the new primary). It does not state step by step that a second `switchover` run on the former primary restores the original roles. The question assumes it does, consistent with the existing `gcppdbe-1a-cloudsql-switchover-drill` and the course chapter. This is the main doubt.
- **gcppdbe-4a-sql-enterprise-dr-test**: the answer (create a temporary cross-region replica, promote it, then delete it) follows from documented behavior: promotion is one-way and switchover is Enterprise Plus only. It is not a documented Google procedure.
- **gcppdbe-4a-bigtable-one-region-sla**: the SLA row "Multi-Cluster routing policy, fewer than 3 Regions: >= 99.99 %" is read as including two clusters in two zones of one region. The SLA text does not show that case explicitly.
- **gcppdbe-4a-bigtable-cluster-group-routing**: cluster group routing comes from the replication overview. Its launch stage (GA) was not checked on a dedicated page.
- **gcppdbe-4a-alloydb-inject-fault-test / -fault-test-outcome**: the GA `gcloud alloydb instances inject-fault` reference has no ALPHA/BETA label, and the test page shows no Preview banner. GA is assumed.
- **gcppdbe-4a-sql-ha-enable-restart**: distractor c relies on the fact that `patch` changes start immediately rather than in the maintenance window. This is standard behavior, but no page fetched in this task states it.
- Some stems use Cloud SQL for PostgreSQL while the reference is the MySQL page (HA cost and behavior are the same for both engines). Prerequisite questions use the engine-specific page.
- Not covered on purpose, because existing questions already test these decisions: enabling Cloud SQL HA for zone failover, the AlloyDB HA primary for the SLA, Bigtable 99.999 % with three regions, Memorystore Basic Tier for dev, Enterprise Plus sub-second maintenance, and choosing switchover for drills.
