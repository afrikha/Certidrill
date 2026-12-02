This chapter turns availability designs into running, tested and monitored deployments: zonal failure protection with HA configurations, regional failure protection with cross-region replicas and multi-region configurations, read scaling with replicas and pools, provisioning as code, and the drills and alerts that prove it all works. Exam questions often contrast two options that both "replicate": the right one depends on synchronous versus asynchronous replication, automatic versus manual failover, and whether the copy can take writes.

<!-- section: provision-ha | objectives: 4.1.1 -->
## Provisioning highly available databases

| Product | HA configuration | What fails over, and how |
| --- | --- | --- |
| Cloud SQL | `--availability-type=regional`: primary and standby in two zones; writes synchronously replicated to regional persistent disks in both zones | Automatic after missed heartbeats; about 60 seconds; same IP address; the standby serves no reads |
| AlloyDB | Primary instance `--availability-type=REGIONAL`: active and standby nodes in different zones (basic, single-node primary for non-production) | Automatic failover to the standby node |
| Spanner | Built in: a regional configuration has three read-write replicas in three zones, two form the write quorum | No failover to manage; dual-region and multi-region configurations (Enterprise Plus) survive a region loss |
| Bigtable | Add a second cluster in another zone or region, use a **multi-cluster routing** app profile | Automatic rerouting to the nearest available cluster; eventual consistency |
| Memorystore for Valkey | At least one replica per shard (0 to 5 allowed); primaries and replicas spread across zones | Replica promoted in tens of seconds; acknowledged writes can be lost (asynchronous replication) |
| Firestore | Multi-region location chosen at database creation | Managed by the service |

**Cloud SQL HA rules:**

- HA instances require automated backups and point-in-time recovery (except on read replicas).
- An HA instance costs twice a standalone one (CPU, memory, storage).
- Enabling HA on an existing instance (`gcloud sql instances patch ... --availability-type=regional`) **restarts** it.
- SLA coverage needs HA with dedicated cores: 99.95 % on Enterprise, 99.99 % on Enterprise Plus. Legacy HA (failover replica) is deprecated and not covered.
- A standalone instance is not recovered automatically from a zonal outage: recovery is PITR to a new instance or promoting a read replica.

```bash
gcloud sql instances create orders-pg \
  --database-version=POSTGRES_17 --edition=enterprise-plus --tier=db-perf-optimized-N-8 \
  --region=europe-west1 --availability-type=regional \
  --enable-point-in-time-recovery --backup-start-time=01:00 \
  --network=projects/example-prod/global/networks/prod-vpc --no-assign-ip \
  --deletion-protection

gcloud alloydb instances create orders-primary \
  --cluster=orders --region=europe-west1 \
  --instance-type=PRIMARY --availability-type=REGIONAL --cpu-count=8
```

> **Exam trap.** The Cloud SQL standby is not a read replica: it serves no traffic. Adding HA does not add read capacity, and adding a read replica does not add automatic failover.

<!-- section: test-ha-dr | objectives: 4.1.2 -->
## Testing high availability and disaster recovery

An HA or DR design is only proven when the team has failed over, measured RTO and RPO, and checked that applications reconnect (retries with backoff, short DNS TTLs, connection pools that drop dead connections).

| Test | Command or method | Effect |
| --- | --- | --- |
| Cloud SQL zonal failover | `gcloud sql instances failover PRIMARY` | Standby becomes primary; brief unavailability; same IP |
| Cloud SQL planned maintenance rehearsal (Enterprise Plus) | `gcloud sql instances patch PRIMARY --simulate-maintenance-event` | Exercises near-zero-downtime maintenance without changing versions |
| Cloud SQL DR drill (Enterprise Plus advanced DR) | `gcloud sql instances switchover DR_REPLICA` | **Zero data loss**: primary goes read-only, logs drain, roles swap, old primary becomes a replica; run it again to fail back |
| Cloud SQL real regional disaster (advanced DR) | `gcloud sql instances promote-replica DR_REPLICA --failover` | Immediate; data loss possible if lag; old primary rejoins as a replica when its region returns |
| Cloud SQL without advanced DR | `gcloud sql instances promote-replica REPLICA` | Replica becomes standalone (keeps its name); repoint clients, rebuild HA; delete the old primary and its other replicas, then create new replicas from the new primary under new names |
| AlloyDB zonal failover | `gcloud alloydb instances failover PRIMARY --cluster=... --region=...` | Standby node takes over |
| AlloyDB DR drill | `gcloud alloydb clusters switchover SECONDARY_CLUSTER --region=...` | Zero data loss role swap; needs replication lag 0 to complete quickly |
| AlloyDB regional disaster | `gcloud alloydb clusters promote SECONDARY_CLUSTER --region=...` | Secondary becomes a standalone primary cluster |
| Bigtable | Change the app profile routing (single-cluster profile to another cluster) | Manual failover; unreplicated writes can be missing until replication catches up |
| Memorystore for Redis | `gcloud redis instances failover INSTANCE --region=...` | Replica promoted; `--data-protection-mode` limits data loss |
| Backup recovery | Restore a backup or PITR to a new instance | Measures restore RTO; validates backups |

Practices: run drills in a production-like environment first, then in production during a maintenance window; record the measured RTO and RPO and compare them with the requirements; verify that monitoring and alerts fired; rehearse the fallback as well as the failover.

> **Exam trap.** A DR drill on Cloud SQL Enterprise Plus uses **switchover** (planned, zero data loss, reversible). Replica failover is for a real outage and can lose the transactions not yet replicated. AlloyDB cross-region failover with automatic recreation of the old primary, and AlloyDB write endpoints, are Preview: never the expected answer.

<!-- section: multi-region-replication | objectives: 4.1.3 -->
## Multi-regional replication

| Product | Mechanism | RPO on region loss | Writes in the other region |
| --- | --- | --- | --- |
| Cloud SQL | Cross-region read replica (asynchronous); with Enterprise Plus, a designated **DR replica** and a **write endpoint** | Non-zero (lag), zero for a planned switchover | Only after promotion or failover |
| AlloyDB | Up to five **secondary clusters** (asynchronous), each with a secondary instance (basic or HA) and optional read pools up to 20 nodes | Non-zero, zero for switchover | Only after promotion |
| Spanner | Dual-region (two regions in one country, 99.999 %) or multi-region configuration (Enterprise Plus) | **Zero** (synchronous quorum across regions) | Yes, writes commit through the leader region |
| Bigtable | Clusters in up to 8 regions (one per zone), multi-cluster routing | Writes not yet replicated (eventual consistency, last write wins) | Yes, every cluster accepts writes |
| Firestore | Multi-region location | Managed | Yes |

**Cloud SQL advanced DR (Enterprise Plus):**

- The DR replica is a **direct** (not cascading) cross-region replica, the same size as the primary, with HA if the primary has HA, binary logging on, and the same database version.
- The **write endpoint** is a global DNS name that always resolves to the current primary: applications use it so that switchover or failover needs no connection-string change. Requirements: Cloud DNS API enabled, Enterprise Plus with private IP (or Private Service Connect).
- After switchover or failover, PITR is re-enabled on the new primary and works from its first automated backup.

```bash
gcloud sql instances create orders-pg-dr \
  --master-instance-name=orders-pg --region=europe-west4 \
  --edition=enterprise-plus --tier=db-perf-optimized-N-8 --availability-type=regional
gcloud sql instances patch orders-pg --failover-dr-replica-name=orders-pg-dr

gcloud alloydb clusters create-secondary orders-dr --region=europe-west4 \
  --primary-cluster=projects/example-prod/locations/europe-west1/clusters/orders
gcloud alloydb instances create-secondary orders-dr-primary \
  --cluster=orders-dr --region=europe-west4
```

**Spanner placement**: put write-heavy clients in or near the **default leader region** of a dual-region or multi-region instance to keep commit latency low. Read-only replicas added through a custom instance configuration (Enterprise and Enterprise Plus) serve low-latency reads in more regions but do not vote, so they are not a disaster recovery solution. Copy backups to another region for protection against logical corruption, which replication propagates.

> **Exam tip.** "RPO zero across regions with relational writes" → Spanner dual-region or multi-region. "Low-cost DR for Cloud SQL with minimal application change on failover" → Enterprise Plus DR replica plus write endpoint. "Multi-region writes, wide-column, eventual consistency acceptable" → Bigtable multi-cluster routing.

<!-- section: read-replicas | objectives: 4.1.4 -->
## Deploying and scaling read replicas

**Cloud SQL read replicas:**

- Prerequisites: automated backups enabled; on MySQL, binary logging (which requires PITR) and at least one backup taken after enabling it.
- Up to 10 direct replicas recommended per primary; **cascading** replicas up to four levels including the primary, a replica can have up to eight siblings. Cascading offloads replication from the primary and pre-builds a replica tree in a DR region.
- Replicas are asynchronous and read-only; they can have HA enabled (recommended for critical read traffic) and can be in another region.
- Size a replica at least as large as the primary; set `replica_parallel_workers` (MySQL) near the replica's vCPU count; give every table a primary key (`sql_require_primary_key=ON` on MySQL 8).
- Automatic recreation of a lagging replica (`--replication-lag-max-seconds-for-recreate`, minimum 300 seconds) is **Preview**, off by default and set with `gcloud beta`; it rebuilds the replica with downtime, at most once a day. Not an exam answer: fix the cause of the lag instead.

**Cloud SQL read pools (Enterprise Plus):** one **read endpoint** with a fixed IP in front of 1 to 20 read pool nodes, so adding nodes needs no application change. Autoscaling on CPU usage, client connections, or both (GA for MySQL since November 2025). A read pool replicates directly from the primary: it cannot cascade, be promoted or fail over, and a regional replica must become zonal before conversion to a pool. Scaling causes sub-second downtime. Routing is health-based, not lag-based, so consecutive reads can hit nodes at different lag. A pool with at least two nodes has a 99.99 % SLA.

```bash
gcloud sql instances create orders-mysql-r1 \
  --master-instance-name=orders-mysql --region=europe-west1 --tier=db-perf-optimized-N-4

gcloud sql instances create orders-mysql-pool \
  --master-instance-name=orders-mysql --instance-type=READ_POOL_INSTANCE \
  --edition=enterprise-plus --tier=db-perf-optimized-N-4 --node-count=2 \
  --auto-scale-enabled --auto-scale-min-node-count=2 --auto-scale-max-node-count=8
```

**Other products:**

| Product | Read scaling | Notes |
| --- | --- | --- |
| AlloyDB | Read pool instances, up to 20 nodes, load-balanced behind one IP | Read pool horizontal autoscaling is Preview: scale node count manually for exam answers |
| Spanner | Add compute (nodes or processing units); read-only replicas in custom configurations | Stale reads served locally by the nearest replica |
| Bigtable | Extra cluster plus a **single-cluster routing** app profile for analytics; Data Boost for batch reads | Isolates batch jobs from serving traffic |
| Memorystore for Valkey | Replicas per shard; reader endpoint (cluster mode disabled) or `READONLY` (cluster mode enabled) | Replica reads can be stale |

> **Exam trap.** Read-your-writes breaks when an application writes to the primary and immediately reads from an asynchronous replica or pool. Route those reads to the primary, or accept staleness explicitly.

<!-- section: automate-provisioning | objectives: 4.1.5 -->
## Automating database provisioning

Provision databases from code so that every environment gets the same HA, backup, network and encryption settings, and drift is visible:

| Option | Use |
| --- | --- |
| Terraform (Google provider) | Declarative standard; modules encode the approved database configuration |
| Infrastructure Manager | Google-managed Terraform: runs `terraform init`, `validate` and `apply` in Cloud Build, stores state, logs and revisions in Cloud Storage, supports preview deployments |
| gcloud in CI/CD (Cloud Build) | Imperative scripts and one-off operations (clone, failover drills) |
| Organization policies | Guardrails the code cannot bypass (allowed locations, no public IP on Cloud SQL, CMEK required) |

```text
resource "google_sql_database_instance" "orders" {
  name                = "orders-pg"
  region              = "europe-west1"
  database_version    = "POSTGRES_17"
  deletion_protection = true

  settings {
    edition           = "ENTERPRISE_PLUS"
    tier              = "db-perf-optimized-N-8"
    availability_type = "REGIONAL"

    backup_configuration {
      enabled                        = true
      point_in_time_recovery_enabled = true
      start_time                     = "01:00"
    }

    ip_configuration {
      ipv4_enabled    = false
      private_network = "projects/example-prod/global/networks/prod-vpc"
    }

    maintenance_window {
      day  = 7
      hour = 2
    }
  }
}
```

Practices: keep passwords in Secret Manager (or use IAM database authentication) rather than in variables or state; protect production with deletion protection; create replicas from the same module with a `master_instance_name`; review `terraform plan` (or an Infrastructure Manager preview) before changes, because some changes restart or recreate an instance; label resources for cost and Database Center filtering.

> **Exam tip.** "Repeatable, reviewable provisioning with managed state and no self-hosted Terraform runner" → Infrastructure Manager. "Prevent anyone from creating Cloud SQL instances with public IP" → an organization policy, not a convention in the Terraform module.

<!-- section: monitor-ha | objectives: 4.1.6 -->
## Monitoring highly available databases

| Product | Watch | Alert when |
| --- | --- | --- |
| Cloud SQL | `cloudsql.googleapis.com/database/up`, `database/replication/replica_lag`, `database/replication/network_lag` | Instance down; replica lag above the RPO budget; replica lag negative (replication inactive) |
| AlloyDB | Replication lag from primary instance and replication status (`streaming`) on the secondary cluster | Lag above budget; status not streaming |
| Spanner | High-priority CPU utilization and the 24-hour smoothed CPU | Above 65 % (regional) or 45 % per region (dual-region, multi-region); smoothed above 90 % |
| Bigtable | Replication latency, CPU, Automatic Failovers graph (System insights) | Rising failovers or replication delay |
| Memorystore | Replica health, memory usage (keep at or under 80 % so replicas can be added) | Failover events, memory pressure |

Read lag correctly: on Cloud SQL for MySQL, high `replica_lag` with near-zero `network_lag` means the replica cannot **apply** changes fast enough (undersized replica, single-threaded apply, tables without primary keys, long transactions); high network lag points to the transfer. Spanner CPU limits exist so that the surviving zones or regions can absorb the load of a lost one: running above them makes the HA design fail exactly when needed.

Also monitor failovers and promotions through Cloud Audit Logs (Admin Activity `cloudsql.instances.failover` and `promoteReplica`; automatic failovers are System Event `autoFailover` entries) and the instance operation list, alert on backup failures, and use Database Center for a fleet view of instances without HA, backups or recommended settings. Tie the alerts to the SLOs of the previous module: page on fast error-budget burn, ticket on slow burn.

> **Exam trap.** A CPU alert at 80 % on a multi-region Spanner instance is too late: the recommended maximum is 45 % high-priority CPU per region, so that one region can take over the other's traffic.

<!-- section: key-points -->
## Key points

- Cloud SQL HA: synchronous to two zones, about 60 seconds failover, same IP, no reads on standby, double cost, enabling it restarts the instance.
- AlloyDB HA primary: active and standby nodes; Spanner regional: three zones built in; Bigtable: second cluster plus multi-cluster routing; Memorystore for Valkey: at least one replica per shard.
- Drills: `failover` for zones; Enterprise Plus `switchover` for zero-data-loss DR drills; `promote-replica --failover` for real disasters; AlloyDB `clusters switchover` and `clusters promote`.
- Cross-region: Cloud SQL DR replica plus write endpoint (Enterprise Plus); AlloyDB up to five secondary clusters; Spanner dual-region and multi-region for zero RPO; Bigtable up to 8 regions.
- Read scaling: Cloud SQL replicas (cascading, HA-capable, asynchronous) and Enterprise Plus read pools (1 to 20 nodes, one endpoint, autoscaling); AlloyDB read pools up to 20 nodes.
- Provisioning: Terraform or Infrastructure Manager, organization policies as guardrails, deletion protection, secrets outside code.
- Monitoring: replica lag and network lag, AlloyDB replication status, Spanner CPU 65 % and 45 % limits, Bigtable failovers and replication latency.
