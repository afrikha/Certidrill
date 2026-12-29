Grants decide whether a role can read a table. Governance features decide **what it sees** in that table, how sensitive data is found and followed, and how files are encrypted. Learn each policy by its effect: masking changes values, row access removes rows, privacy policies limit the shape of the query.

<!-- section: masking | objectives: 2.3.1 -->
## Masking policies: same column, different values

A **masking policy** is a schema object that rewrites a column when a query runs. Stored data does not change, so one table serves every role.

```sql
CREATE MASKING POLICY gov.pol.mask_email AS (val STRING) RETURNS STRING ->
  CASE WHEN IS_ROLE_IN_SESSION('SUPPORT_LEAD') THEN val
       ELSE REGEXP_REPLACE(val, '.+@', '*****@') END;

ALTER TABLE crm.public.customers
  MODIFY COLUMN email SET MASKING POLICY gov.pol.mask_email;
```

- The input and output types must be **the same**, and match the column.
- `CURRENT_ROLE()` looks at the primary role only. `IS_ROLE_IN_SESSION()` also covers secondary roles and inherited roles: it is usually the right test.
- A **conditional** policy takes other columns as extra arguments, for example to show an address only when `consent = TRUE`.
- The policy applies to everyone, including the table owner and `ACCOUNTADMIN`, unless its conditions say otherwise.
- If a role that sees masked values copies the table with `CREATE TABLE ... AS SELECT`, the **masked values** are written to the new table.

**Tag-based masking** attaches the policy to a tag instead of each column:

```sql
ALTER TAG gov.tags.pii SET MASKING POLICY gov.pol.mask_email;
ALTER TABLE crm.public.customers MODIFY COLUMN email SET TAG gov.tags.pii = 'email';
```

A tag accepts one masking policy **per data type**. Set on a database or a schema, the tag protects matching columns of present and **future** tables. If a column has both a direct policy and a tag-based one, the **direct policy wins**.

The central team can hold `APPLY MASKING POLICY` on the account, so that table owners cannot remove the protection. Masking, row access and the privacy policies below require **Enterprise Edition** or higher.

<!-- section: row-access | objectives: 2.3.2 -->
## Row access policies: fewer rows

A **row access policy** returns a Boolean for each row. Rows that return `FALSE` are invisible.

```sql
CREATE ROW ACCESS POLICY gov.pol.by_region AS (r STRING) RETURNS BOOLEAN ->
  IS_ROLE_IN_SESSION('SALES_DIRECTOR')
  OR EXISTS (
    SELECT 1 FROM gov.pol.region_map m
    WHERE m.region = r AND IS_ROLE_IN_SESSION(m.role_name));

ALTER TABLE sales.public.orders ADD ROW ACCESS POLICY gov.pol.by_region ON (region);
```

The **mapping table** lets you change access by editing rows, not the policy. Users do not need privileges on it: the policy reads it with the rights of the policy owner.

Behavior to predict:

- a table or view has **one** row access policy at most, and one policy can protect many tables;
- the rows seen by `SELECT`, and those reached by `UPDATE`, `DELETE` and `MERGE`, are filtered. An `INSERT` is **not** blocked;
- the owner of the table is filtered too;
- **row access is evaluated first, masking second**. One column cannot be an argument of both kinds of policy;
- on a view over a protected table, the policy of the table runs before that of the view.

> **Exam trap.** A user counts 200 orders where a colleague counts 5,000, with no error: a row access policy is filtering. A user who sees all the rows with `*****` in one column meets a masking policy.

<!-- section: privacy-policies | objectives: 2.3.3 -->
## Aggregation, projection and join policies

These policies accept the query only in a form that reveals less.

| Requirement | Policy | Effect |
| --- | --- | --- |
| Analysts may get statistics, never individual rows | **Aggregation policy** | Queries must aggregate, with a minimum group size |
| A column may be used to filter or join, never displayed | **Projection policy** | The column cannot appear in the final result: the query fails, or returns `NULL` if the policy says `ENFORCEMENT => 'NULLIFY'` |
| Partners may only see the rows that match their own data | **Join policy** | The query must join the table on an allowed column |

```sql
CREATE AGGREGATION POLICY gov.pol.min_five AS () RETURNS AGGREGATION_CONSTRAINT ->
  CASE WHEN IS_ROLE_IN_SESSION('DATA_OWNER') THEN NO_AGGREGATION_CONSTRAINT()
       ELSE AGGREGATION_CONSTRAINT(MIN_GROUP_SIZE => 5) END;

ALTER TABLE health.public.visits SET AGGREGATION POLICY gov.pol.min_five;
```

Groups that are too small are not returned on their own: they are combined in a **remainder group** whose key is `NULL`. If one person can own several rows, add an **entity key**, so that the minimum counts people and not rows.

A projection policy hides the value but still allows a filter on it. Someone who already knows an email address can test whether it is present. These policies reduce exposure; they do not replace grants or masking against a determined user.

<!-- section: tags | objectives: 2.3.4 -->
## Tags: inheritance and propagation

A **tag** is a schema object. You attach it to other objects with a string value, for example `cost_center = 'finance'`. An object accepts up to **50** tags (for a table, 50 more different tags on all its columns together), and `ALLOWED_VALUES` can limit the values.

```sql
CREATE TAG gov.tags.sensitivity
  ALLOWED_VALUES 'public', 'internal', 'restricted'
  PROPAGATE = ON_DEPENDENCY_AND_DATA_MOVEMENT;

ALTER SCHEMA hr.payroll SET TAG gov.tags.sensitivity = 'restricted';
```

| Mechanism | Direction | Example |
| --- | --- | --- |
| **Inheritance** | Down the container hierarchy: account, database, schema, table, column | A tag on the schema applies to its tables and their columns |
| **Propagation** | From a source object to objects **derived** from it | From a table to a view, or to a table created with `CREATE TABLE ... AS SELECT` |

- A tag set directly on a lower object overrides the inherited value.
- Inheritance does not go from a table to a view, because a view is not contained in the table. That case needs propagation, an Enterprise feature.
- `ON_DEPENDENCY` keeps views and dynamic tables up to date. `ON_DATA_MOVEMENT` tags the target when data is written, and later changes of the source tag are not carried over.
- When two sources bring different values, the result is `CONFLICT`, unless `ON_CONFLICT` gives a rule. A value set by hand always wins.

Find tagged objects in the `TAG_REFERENCES` view of `SNOWFLAKE.ACCOUNT_USAGE`.

<!-- section: classify-trace | objectives: 2.3.5 -->
## Classification, access history, dependencies and lineage

**Classification** examines columns and assigns two system tags:

| Category | Says | Values |
| --- | --- | --- |
| Semantic category | What the data is | `NAME`, `EMAIL` and other types |
| Privacy category | How sensitive it is | `IDENTIFIER`, `QUASI_IDENTIFIER`, `SENSITIVE` |

A **classification profile** set on a database or a schema makes it automatic, and can map the results to your own tags. Combine this with tag-based masking: a new column with email addresses is found, tagged and masked without manual work. Custom classifiers recognize formats of your own, such as an internal file number.

Then choose the tool by the question asked:

| Question | Tool |
| --- | --- |
| Who read this column last quarter, and which tables were written from it? | `ACCESS_HISTORY` |
| Which views break if I drop or rename this table? | `OBJECT_DEPENDENCIES` |
| Where does this column come from, and where does it go? Show it as a graph | **Lineage** in Snowsight |

`ACCESS_HISTORY` keeps **one year** in `ACCOUNT_USAGE`, with a delay of up to 3 hours. Its column `direct_objects_accessed` names what the query mentions (a view), `base_objects_accessed` the tables underneath, and `objects_modified` what was written. Failed queries aren't there: look for them in `QUERY_HISTORY`. Classification, access history and lineage require Enterprise Edition.

> **Exam trap.** `QUERY_HISTORY` gives the text of the queries. To prove access to a column, including through a view, use `ACCESS_HISTORY`.

<!-- section: data-quality | objectives: 2.3.6 -->
## Data metric functions

A **data metric function** (DMF) measures a table on a schedule. System functions in `SNOWFLAKE.CORE` count nulls, duplicates and rows, or measure freshness. You can write custom ones for a business rule.

```sql
ALTER TABLE crm.public.customers SET DATA_METRIC_SCHEDULE = 'USING CRON 0 6 * * * UTC';
ALTER TABLE crm.public.customers
  ADD DATA METRIC FUNCTION SNOWFLAKE.CORE.NULL_COUNT ON (email);
```

- The schedule belongs to the **table** and applies to all its metric functions: an interval, a cron expression, or `TRIGGER_ON_CHANGES`.
- An **expectation** adds a pass or fail condition to a measure, such as "0 nulls".
- Scheduled runs use **serverless** compute, so no warehouse is needed, but they are billed.
- The feature requires Enterprise Edition. It measures and reports: it does not reject bad rows during a load.

<!-- section: encryption | objectives: 2.3.7 -->
## Encryption and keys

All customer data is encrypted **by default, in every edition**, with AES, and connections use TLS. There is nothing to turn on. Keys form a hierarchy: a **root key** in a hardware security module, then account keys, table keys and file keys. Each level encrypts the one below.

| Mechanism | What it does | Edition |
| --- | --- | --- |
| **Key rotation** | Replaces active keys older than **30 days**. Old keys only decrypt | All, automatic |
| **Periodic rekeying** | Encrypts **existing data again** when its retired key is older than **one year** | Enterprise, to enable |
| **Tri-Secret Secure** | Combines a Snowflake key with a key that **you** manage in your cloud provider's key service | Business Critical, to enable |

```sql
ALTER ACCOUNT SET PERIODIC_DATA_REKEYING = TRUE;
```

Rekeying runs in the background with no downtime, but the replaced files add Fail-safe storage. With Tri-Secret Secure, revoking your key makes the data unreadable, for Snowflake too. That is the purpose, and also the risk: losing the key has the same effect.

> **Exam trap.** Rotation creates new keys for new data. Only rekeying encrypts old data again.

<!-- section: trust-horizon | objectives: 2.3.8 -->
## Trust Center and Horizon Catalog

The **Trust Center**, in Snowsight, evaluates the security of the account with **scanners** grouped in packages:

| Package | Checks | State |
| --- | --- | --- |
| Security Essentials | MFA and network policy basics | On by default, cannot be disabled |
| CIS Benchmarks | The account settings against the CIS recommendations | To enable |
| Threat Intelligence | Risky users and suspicious activity | To enable |

A finding is a **violation** (a configuration to correct) or a **detection** (an event that happened). Additional packages consume serverless credits. The list grows: AI Security and Data Security now exist too. `ACCOUNTADMIN` grants the application roles `TRUST_CENTER_VIEWER` and `TRUST_CENTER_ADMIN` to other roles.

**Horizon Catalog** is the discovery and governance side of the platform: search across objects, descriptions, tags, lineage, data quality, and data products of the organization. In short: "Is my account configured safely?" is a Trust Center question. "Where is the approved customer table, and what is it derived from?" is a Horizon Catalog question.

<!-- section: key-points -->
## Key points

- Masking changes values at query time; row access removes rows and is evaluated first.
- A direct masking policy wins over a tag-based one. Tag-based masking covers future columns.
- Aggregation: statistics only. Projection: filter but do not display. Join: matching rows only.
- Tags inherit down containers; reaching a view or a copy takes propagation.
- Who read what: `ACCESS_HISTORY`. What depends on what: `OBJECT_DEPENDENCIES`. The graph: lineage.
- Data metric functions run on a table schedule with serverless compute.
- Rotation: 30 days, automatic. Rekeying: one year, Enterprise. Tri-Secret Secure: Business Critical.
- Trust Center checks the account; Horizon Catalog finds and describes the data.
