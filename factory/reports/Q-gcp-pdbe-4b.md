# Q-gcp-pdbe-4b — questions report (2026-11-30)

## Result
- 42 questions in `content/gcp-pdbe/questions/deploy/`, prefix `gcppdbe-4b-`, English only, `status: draft`.
- 4.1.3: 21 (single 16, multi 5; difficulty 4 / 11 / 6). 4.1.4: 21 (single 18, multi 3; difficulty 4 / 10 / 7).
- Total: single 34, multi 8 (all "Choose two."); easy 8, medium 21, hard 13. Single answers spread a 9 / b 8 / c 8 / d 9.
- No scoring NOTE sentence: `blueprint.scoring.multi` is `all_or_nothing`.
- `CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-4b-` → 42 files, 0 problem(s). `npm run content:validate -- --cert gcp-pdbe --prefix gcppdbe-4b-` → 0 problem(s), 0 warning(s).

## Coverage
- 4.1.3: Cloud SQL advanced DR set-up (designation command, DR replica must be direct not cascading, no replication filter flags, recommended tier/HA settings), write endpoint (prerequisites at creation, generation on an existing instance by creating the DR replica), cross-region replica on the primary's VPC, PSC replica endpoints not copied; AlloyDB secondary instance creation, secondary readiness (manual scaling, read pools), switchover for a planned move with several secondaries, facts (5 secondaries, same-region secondary); Spanner default leader change, dual-region change-quorum failover and failback, custom-configuration rules; Bigtable default app profile not updated, cluster-group routing, cluster placement; Memorystore for Valkey new secondary only, switchover vs detach.
- 4.1.4: Cloud SQL replica prerequisites, read pool creation (Cloud SQL and AlloyDB syntax), Enterprise Plus requirement, HA replica → zonal before conversion, autoscaling (min 2 for SLA, current size within range, long-lived connections not rebalanced), session consistency on pools, concurrent operations, pool limitations, cascading parent binlog, lag (sizing + parallel workers, primary keys), max_connections, shared-core 3,054 GB limit, IAM auth flag not inherited, HA on a replica, SQL Server Enterprise requirement, AlloyDB 20-node cluster cap with a second pool, connector enforcement vs replicas.
- Existing stems grepped first; decisions already tested elsewhere (cross-region replica for DR, switchover drill, AlloyDB secondary for DR, Spanner read-only replicas, Bigtable batch isolation, cascading for cross-region traffic, read pool endpoint/SLA, replica storage, private path) were not repeated.

## Doubts and choices
- **Fetch quota**: the WebFetch hourly limit was reached mid-task; the Bigtable gcloud app-profile reference, Bigtable replication settings, Memorystore for Valkey replicas page and Cloud SQL SQL Server edition-upgrade page could not be fetched. Questions avoid exact flags from those pages.
- **Course mismatch**: the course chapter 41 states Cloud SQL automatic replica recreation (`replicationLagMaxSeconds`) as a feature; the Replication lag page labels it **Preview**. Used only as a wrong option (`sql-replica-lag-apply`). The course text may need a Preview note.
- **SQL Server edition change** (`sqlserver-replica-edition`): the replica requirement (SQL Server 2017/2019/2022 Enterprise) is verified; the in-place change from Standard to Enterprise (correct option) relies on Cloud SQL's database edition upgrade, not fetched in this session.
- **Connector enforcement** (`sql-connector-enforcement-replica`): docs say replicas and connector enforcement can't coexist "except private services access"; the answer moves the instance to PSA and removes public IP to stay clearly within that exception.
- **Spanner dual-region regions** (`spanner-change-quorum-*`): Japan dual-region assumed to use asia-northeast1 and asia-northeast2 (configuration name not cited).
- **Write endpoint generation** (`sql-write-endpoint-existing-instance`): based on two pages saying the endpoint is generated for an existing Enterprise Plus instance when its DR replica is created.
- **Valkey shard replicas in-region** (distractors in `valkey-*`): stated from general product behaviour (replicas spread across zones of the instance's region); replica page not fetched.
- The create-replica page also says "You can't create a replica of a replica" while documenting cascading replicas; questions follow the cascading-replica sections.
