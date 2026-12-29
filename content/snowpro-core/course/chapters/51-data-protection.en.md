Snowflake protects data at several levels: you undo an error yourself with Time Travel, Snowflake can recover data in Fail-safe, a backup keeps an unchangeable copy, and replication covers the loss of a region. Exam questions describe an incident or a requirement and ask which level answers it, for how long, at what cost and in which edition.

<!-- section: time-travel | objectives: 5.1.1 -->
## Time Travel: query, clone, restore

When rows are changed or deleted, or a table is dropped, Snowflake keeps the previous micro-partitions for the **retention period**. During that time, you act without help:

```sql
-- Query the past
SELECT * FROM orders AT (OFFSET => -60*30);                                  -- 30 minutes ago
SELECT * FROM orders AT (TIMESTAMP => '2026-12-20 08:00:00'::TIMESTAMP_LTZ);
SELECT * FROM orders BEFORE (STATEMENT => '<query_id>');                     -- just before an UPDATE

-- Restore
CREATE TABLE orders_fixed CLONE orders BEFORE (STATEMENT => '<query_id>');
UNDROP TABLE orders;
UNDROP SCHEMA sales;
UNDROP DATABASE crm;
```

`OFFSET` is a negative number of **seconds**. `AT` includes the changes made by the statement or at that moment, `BEFORE` stops just before the statement.

| Incident | Restore with |
| --- | --- |
| Wrong `UPDATE` or `DELETE` | Clone or `CREATE TABLE ... AS SELECT` with `BEFORE (STATEMENT => ...)` |
| Dropped table, schema or database | `UNDROP` |
| Dropped table, then a new table created with the same name | Rename the new one, then `UNDROP` |

How long the past stays available is set by `DATA_RETENTION_TIME_IN_DAYS`, on the account, a database, a schema or a table. The most specific level wins.

| Table type | Standard edition | Enterprise and higher |
| --- | --- | --- |
| Permanent | 0 or 1 day | 0 to **90** days |
| Transient, temporary | 0 or 1 day | 0 or 1 day |

The default is **1 day**, whatever the edition: 90 days must be asked for. Setting 0 on an object turns Time Travel off for it. An administrator can set a floor with the account parameter `MIN_DATA_RETENTION_TIME_IN_DAYS`: the period applied is the **greater** of the two values.

When you change the period:

- extending it applies to data still in Time Travel, not to data already in Fail-safe;
- shortening it moves the data that is now too old to Fail-safe;
- dropping a database keeps its tables for the period of the **database**, even if a table had a longer one. To honor a table's own period, drop the table first.

> **Exam trap.** The clock starts when the data is changed or dropped, not when the table is created. With one day of retention, an error made on Friday evening can't be undone on Monday with Time Travel.

<!-- section: fail-safe | objectives: 5.1.2 -->
## Fail-safe

**Fail-safe** begins when Time Travel ends, for permanent tables only.

| | Time Travel | Fail-safe |
| --- | --- | --- |
| Duration | 0 to 90 days, set by you | **7 days**, fixed |
| Tables | All types | Permanent only |
| Who recovers the data | You, in SQL | Snowflake Support only |
| Speed | Immediate | Hours to days, best effort, no guarantee |
| Query the data | Yes | No |
| Storage | Billed | Billed |

Fail-safe is a last resort after a serious operational failure, not a backup you plan around. Its storage can't be turned off on a permanent table: it's the table type that decides. The maximum number of days of old data that you can pay for:

| Table | Standard edition | Enterprise and higher |
| --- | --- | --- |
| Permanent | 1 + 7 = 8 days | 90 + 7 = 97 days |
| Transient, temporary | 1 day | 1 day |

Only the micro-partitions that changed are kept, unless the table is dropped or truncated: then all of it is. A small table rewritten completely twenty times a day can therefore occupy far more storage in history than in live data. For staging tables that you can rebuild, choose **transient**: at most one day of Time Travel, no Fail-safe. A permanent table can't be altered into a transient one: create a new table and copy the data. In a transient schema or database, every table is transient.

> **Exam trap.** Setting retention to 0 on a permanent table removes Time Travel, not Fail-safe. The 7 days still apply and are still billed.

<!-- section: clones | objectives: 5.1.3 -->
## Zero-copy clones

`CREATE TABLE test CLONE prod` copies the metadata only. The clone points to the same micro-partitions as its source, so it is created without duplicating the data and **adds no storage at first**. Then each side lives its own life: a change on one is invisible on the other, and only new micro-partitions are billed. If the source is dropped, the micro-partitions that the clone still uses stay, and so does their storage cost.

You can clone a table, a schema or a whole database, and add `AT` or `BEFORE` to clone the past. A clone of a schema or database includes its contents.

**Privileges.** You need `SELECT` on a table to clone it, `USAGE` on a schema or database, `OWNERSHIP` on a pipe, stream or task.

| Cloned object | Grants on the clone |
| --- | --- |
| Table | None copied, unless you add `COPY GRANTS`. The role that clones becomes the owner |
| Schema or database | Not copied for the container itself. The objects **inside** keep theirs |

**What is left out or changes state:**

| Object | In a cloned schema or database |
| --- | --- |
| External table | Not cloned |
| Internal named stage | Not cloned, unless you ask with `INCLUDE INTERNAL STAGES` |
| Pipe on an internal stage | Not cloned. On an external stage, it is cloned and must be restarted |
| Task | Cloned **suspended** |
| Stream | Cloned, but the changes it hadn't yet delivered are not readable |
| Load history | Not copied: the clone can load the same files again |
| Time Travel history | Not carried over: that of the clone starts at its creation |

A permanent table can be cloned to a transient or temporary table, but not the reverse.

> **Exam tip.** "A full test copy of production in minutes, with no extra storage" is a clone. "Another region" or "another account" isn't: a clone stays in the same account, so think of replication or a share.

<!-- section: backups | objectives: 5.1.4 -->
## Backup sets, policies and retention lock

A clone can be modified or dropped, and Time Travel stops at 90 days and can be shortened. A **backup** is a point-in-time copy of a table, a schema or a database that **nobody can modify**. It uses the zero-copy mechanism of clones: you pay for the data that has to be kept because of it.

| Object | Role |
| --- | --- |
| Backup set | Holds the backups of **one** table, schema or database |
| Backup policy | Schedule (every 60 minutes at the most often), expiry in days, or both. Can serve several sets |
| Backup | One dated, read-only copy, added by the policy or by hand |

```sql
CREATE BACKUP POLICY daily_90 SCHEDULE = '1440 MINUTE' EXPIRE_AFTER_DAYS = 90;
CREATE BACKUP SET orders_bk FOR TABLE orders WITH BACKUP POLICY daily_90;
ALTER BACKUP SET orders_bk ADD BACKUP;          -- extra backup by hand

SHOW BACKUPS IN BACKUP SET orders_bk;           -- find the backup_id
CREATE TABLE orders_restored FROM BACKUP SET orders_bk IDENTIFIER '<backup_id>';
```

To use the data of a backup, you restore it as a **new object**, with a new name.

Backups exist in all editions. Two protections need **Business Critical** or higher:

- **Retention lock** (`WITH RETENTION LOCK` in the policy): no role, `ACCOUNTADMIN` included, and not even Snowflake Support can delete the backups before they expire. The lock is **irreversible**, and the expiry can be extended but not shortened. The database or schema that holds the set can't be dropped either.
- **Legal hold**: keeps a given backup past its expiry until an authorized role lifts the hold.

Transient, temporary, external and hybrid tables, materialized views, stages, pipes and streams aren't included, nor are account objects such as users and roles. Backups stay in the region of their source: against the loss of a region, add replication, which also carries backup sets and policies.

> **Exam trap.** Test a policy without the lock first. A mistake such as ten years instead of ten days, once locked, is paid until the end.

<!-- section: replication | objectives: 5.1.5 -->
## Replication, failover and client redirect

Replication keeps a copy in **another account of the same organization**, in another region or on another cloud. An organization administrator enables it for the accounts, then you group the objects to copy.

| | Replication group | Failover group |
| --- | --- | --- |
| Copy in the target account | Read-only | Read-only, until it is **promoted** to primary |
| Edition | All, for databases and shares | Business Critical or higher |
| Purpose | Reads near users, sharing with other regions | Disaster recovery |

Replicating other account objects (users, roles, warehouses, integrations, network policies, resource monitors) also needs Business Critical.

```sql
-- Source account
CREATE FAILOVER GROUP dr_group
  OBJECT_TYPES = DATABASES, ROLES, USERS, WAREHOUSES
  ALLOWED_DATABASES = crm, sales
  ALLOWED_ACCOUNTS = myorg.dr_account
  REPLICATION_SCHEDULE = '10 MINUTE';

-- Target account
CREATE FAILOVER GROUP dr_group AS REPLICA OF myorg.main_account.dr_group;

-- Target account, on the day of the outage
ALTER FAILOVER GROUP dr_group PRIMARY;
```

- **Consistency.** The objects of one group are refreshed together, to the same point in time. Put databases that depend on each other in the same group.
- **Data loss.** With a refresh every 10 minutes, whatever changed since the last successful refresh is missing after a failover.
- **After a failover**, scheduled refreshes are suspended on the secondary groups. Run `ALTER FAILOVER GROUP ... RESUME` in each target account.
- **Cost.** Transfer and compute are billed to the **target** account, which also pays the storage of the copy. A higher frequency costs more when data changes often.
- **Left out.** Temporary, external and hybrid tables, and databases created from a share received. Time Travel history isn't replicated.

A failover group moves the data, not the applications. **Client Redirect** (Business Critical or higher) handles them with a **connection** object. Its URL, `myorg-myconnection.snowflakecomputing.com`, names no account, and it leads to the account that holds the primary connection. After an outage, `ALTER CONNECTION myconnection PRIMARY` in the other region sends the clients there, with no change to their settings. The two accounts must be in different regions.

| Need | Answer |
| --- | --- |
| Undo a bad `DELETE` from this morning | Time Travel |
| Copy of production for a test | Clone |
| Copies that even an administrator can't delete for 7 years | Backup set with retention lock |
| Read-only copy of a database in another region | Replication group |
| Resume work, writes included, in another region | Failover group and Client Redirect |

<!-- section: key-points -->
## Key points

- Time Travel: 1 day by default, 90 days at most from Enterprise, on permanent tables only.
- Fail-safe: 7 fixed days after Time Travel, permanent tables only, through Snowflake Support, billed as storage.
- Transient table: at most 1 day of Time Travel, no Fail-safe, for data you can rebuild.
- A clone adds no storage until something changes. Grants on a cloned table need `COPY GRANTS`, and cloned tasks are suspended.
- Backup set: unchangeable copies of one object. The retention lock can't be undone, even by `ACCOUNTADMIN`, and needs Business Critical.
- Replication group: read-only copy, all editions. Failover group and Client Redirect: Business Critical.
