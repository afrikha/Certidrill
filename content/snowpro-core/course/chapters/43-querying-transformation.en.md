This chapter covers the SQL that turns loaded data into usable tables: JSON, ranking, sampling, merging, functions and procedures. Questions often show a statement and ask what it returns, why it fails, or which object to create.

<!-- section: semi-structured | objectives: 4.3.1 -->
## Paths, casts and FLATTEN

A `VARIANT` column holds a whole JSON document. You read inside it with a path:

```sql
-- doc = {"client": {"name": "Ana"}, "lines": [{"sku": "A1", "qty": 2}, {"sku": "B7", "qty": 1}]}
SELECT doc:client.name::VARCHAR     AS client,
       doc:lines[0].sku::VARCHAR    AS first_sku,
       doc['client']['name']        AS client_variant
FROM orders_raw;
```

- A colon follows the column name, then dots or brackets go deeper. Array positions start at **0**.
- The column name isn't case-sensitive. The **element names are**: `doc:Client` returns `NULL` here. Put a name that contains spaces or special characters in double quotes.
- A path always returns a `VARIANT`. Without a cast, text keeps its double quotes on display, so cast with `::VARCHAR`, `::NUMBER` or `::DATE`.
- A path that doesn't exist returns `NULL`, not an error.

`FLATTEN` is a table function that turns an array or an object into rows. With `LATERAL`, each row of the table is joined to its own elements:

```sql
SELECT o.order_id, l.index, l.value:sku::VARCHAR AS sku, l.value:qty::NUMBER AS qty
FROM orders_raw o,
     LATERAL FLATTEN(INPUT => o.doc:lines) l;
```

The output columns are `SEQ`, `KEY`, `PATH`, `INDEX`, `VALUE` and `THIS`. For an array inside an array, chain a second `LATERAL FLATTEN` on the `VALUE` of the first. By default, a row whose array is empty or missing **disappears** from the result. `OUTER => TRUE` keeps it, with `NULL` in the element columns.

**JSON null and SQL NULL are two different things.**

| Case | `doc:x IS NULL` | `IS_NULL_VALUE(doc:x)` |
| --- | --- | --- |
| Key present with the JSON value `null` | False | True |
| Key missing | True | `NULL` |
| Key present with a value | False | False |

Casting a JSON null to text gives a SQL `NULL`. At load time, the file format option `STRIP_NULL_VALUES = TRUE` removes the elements that contain JSON nulls. That also helps speed: Snowflake doesn't store elements that hold JSON nulls or mixed types in columns of their own.

<!-- section: windows-sets | objectives: 4.3.2 -->
## Window functions, QUALIFY, CTEs and set operators

A **window function** computes over a group of rows but keeps each row, unlike `GROUP BY`. `PARTITION BY` sets the group, `ORDER BY` the order within it.

| Function | Values 100, 90, 90, 80 in descending order |
| --- | --- |
| `ROW_NUMBER()` | 1, 2, 3, 4: always unique, ties are numbered arbitrarily |
| `RANK()` | 1, 2, 2, 4: gap after a tie |
| `DENSE_RANK()` | 1, 2, 2, 3: no gap |

`SUM(amount) OVER (PARTITION BY region ORDER BY sold_at)` is a running total, because an `ORDER BY` in the window makes the default frame stop at the current row. This frame is a `RANGE`: rows with the same `ORDER BY` value are added together. Write `ROWS` for a strict row-by-row total. Without that `ORDER BY`, each row gets the total of the region.

**QUALIFY** filters on the result of a window function, as `HAVING` does for `GROUP BY`. The classic use is to keep the latest version of each record:

```sql
SELECT *
FROM customer_events
QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) = 1;
```

The logical order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, window functions, `QUALIFY`, `DISTINCT`, `ORDER BY`, `LIMIT`. A window function in a `WHERE` clause is therefore an error.

A **CTE** (`WITH name AS (...)`) names a subquery for the length of one statement, and a CTE can use those defined before it. A **recursive** CTE walks a hierarchy: a starting query, `UNION ALL`, then a query that refers to the CTE itself. Without a condition that ends it, it runs until a timeout.

| Set operator | Result |
| --- | --- |
| `UNION` | Rows of both queries, duplicates removed |
| `UNION ALL` | All rows, duplicates kept. Faster: there is no deduplication step |
| `INTERSECT` | Rows present in both |
| `EXCEPT` or `MINUS` | Rows of the first query missing from the second |

Columns are matched by **position**, and both queries need the same number. `INTERSECT` is evaluated before the others unless you add parentheses. `UNION ALL BY NAME` matches columns by name and fills missing ones with `NULL`.

<!-- section: approximate-sample | objectives: 4.3.3 -->
## Approximate functions and samples

An exact answer on billions of rows can cost a lot of memory and time. When a small error is acceptable:

| Need | Exact | Approximate |
| --- | --- | --- |
| Number of distinct values | `COUNT(DISTINCT c)` | `APPROX_COUNT_DISTINCT(c)`, also called `HLL`: average error about 1.6% |
| Percentile | `PERCENTILE_CONT` | `APPROX_PERCENTILE(c, 0.95)` |
| Most frequent values | `GROUP BY`, then sort | `APPROX_TOP_K(c, 10)`: array of values with their estimated counts |
| Similarity of two sets | Compare the sets | `MINHASH`, then `APPROXIMATE_SIMILARITY` |

`HLL_ACCUMULATE`, `HLL_COMBINE` and `HLL_ESTIMATE` keep an intermediate state. You can store one state per day and combine them into a month without reading the detail again, whereas adding daily distinct counts would count the same customer several times.

`SAMPLE` (or `TABLESAMPLE`) returns a random part of a table:

| Clause | Effect |
| --- | --- |
| `SAMPLE (10)` | Each **row** has a 10% chance of being kept (`BERNOULLI`, the default) |
| `SAMPLE SYSTEM (10)` | Each **block** of rows has a 10% chance: faster, but may be biased on a small table |
| `SAMPLE (1000 ROWS)` | A fixed number of rows, up to 1,000,000. Not available with `SYSTEM` |
| `SAMPLE SYSTEM (10) SEED (42)` | The same sample at each run, as long as the table doesn't change |

> **Exam trap.** `SAMPLE (10)` means 10 percent, not 10 rows. And `LIMIT 1000` isn't a random sample: it returns the rows that are fastest to obtain.

<!-- section: dml-transactions | objectives: 4.3.4 -->
## MERGE, multi-table INSERT and transactions

**MERGE** inserts, updates and deletes in one statement, from a source compared with a target:

```sql
MERGE INTO customers t
USING (
  SELECT * FROM customers_stage
  QUALIFY ROW_NUMBER() OVER (PARTITION BY id ORDER BY loaded_at DESC) = 1
) s
ON t.id = s.id
WHEN MATCHED AND s.deleted THEN DELETE
WHEN MATCHED THEN UPDATE SET t.email = s.email
WHEN NOT MATCHED AND NOT s.deleted THEN INSERT (id, email) VALUES (s.id, s.email);
```

If several source rows match the same target row, the statement fails by default (`ERROR_ON_NONDETERMINISTIC_MERGE = TRUE`). Deduplicate the source, as above. Duplicates with no match in the target raise no error: each copy is inserted.

A **multi-table INSERT** reads the source once and writes to several tables. `INSERT ALL` without conditions writes every row to every target. With `WHEN` clauses, `INSERT ALL` applies **every** true condition, `INSERT FIRST` only the **first** true one, and `ELSE` catches the rest.

**Transactions.** With `AUTOCOMMIT` on, the default, each statement is its own transaction. `BEGIN` groups statements until `COMMIT` or `ROLLBACK`.

| Event inside an open transaction | What happens |
| --- | --- |
| A DDL statement runs (`CREATE TABLE`, `ALTER`...) | The transaction is **committed** first, then the DDL runs in a transaction of its own |
| One DML statement fails | Only that statement is undone. The transaction stays open, and `COMMIT` saves the others |
| `ROLLBACK` | Everything since `BEGIN` is undone. If a DDL statement has run in between, the transaction is already closed: with autocommit on, there is nothing left to undo |
| The session ends without `COMMIT` | The transaction is rolled back |

The isolation level is **read committed**: a statement sees what was committed before it started. Two identical queries in one transaction can therefore differ if another session commits in between. `UPDATE`, `DELETE` and `MERGE` lock the resources they change, and a waiting statement gives up after `LOCK_TIMEOUT`, 12 hours by default.

> **Exam trap.** `BEGIN; INSERT ...; CREATE TABLE ...; ROLLBACK;` leaves the inserted rows in place. The `CREATE TABLE` committed them.

<!-- section: functions | objectives: 4.3.5 -->
## User-defined and external functions

A **user-defined function** (UDF) adds a calculation that you call inside a query. It can be written in SQL, JavaScript, Python, Java or Scala.

| Type | Returns | Called |
| --- | --- | --- |
| Scalar UDF | One value per input row | In an expression: `SELECT net(price)` |
| Table function (UDTF) | Zero, one or more rows, declared with `RETURNS TABLE (...)` | In the `FROM` clause: `TABLE(split_words(txt))` |
| External function | One value per input row, computed **outside** Snowflake | Like a scalar UDF |

```sql
CREATE FUNCTION net(price NUMBER(10,2), rate NUMBER(4,3))
  RETURNS NUMBER(10,2)
  AS 'price / (1 + rate)';
```

An **external function** calls code hosted elsewhere, through a proxy service such as Amazon API Gateway or Azure API Management. An **API integration** object holds the authorized endpoints and the credentials, so none appear in the function. It fits a remote service or a language that Snowflake doesn't run. The price is latency, plus transfer and provider fees on top of the warehouse. It is scalar only and can't be shared through a share.

<!-- section: procedures | objectives: 4.3.6 -->
## Stored procedures and their rights

A **stored procedure** runs a series of actions: loops, conditions, DDL, DML, dynamic SQL. It is written in Snowflake Scripting (SQL), JavaScript, Python, Java or Scala.

| | Function | Procedure |
| --- | --- | --- |
| Purpose | Calculate and return a value | Perform operations |
| Call | Inside a query, many times | `CALL load_day('2026-12-01')`, one per statement |
| Return value | Required | Declared, but the code may return nothing |
| DDL and DML | No | Yes |

A procedure runs with one of two sets of rights:

| | Owner's rights (default) | Caller's rights |
| --- | --- | --- |
| Clause | `EXECUTE AS OWNER` | `EXECUTE AS CALLER` |
| Privileges used | Those of the role that owns the procedure | Those of the role that calls it |
| Session variables of the caller | Can't read or set them | Can read and set them |
| Unqualified names | Database and schema of the procedure | Current database and schema of the caller |
| Typical use | Let a role purge old rows without giving it `DELETE` on the table | Maintenance script that acts within the user's own privileges |

In both cases the caller needs `USAGE` on the procedure, and the caller's warehouse does the work.

> **Exam tip.** "Users must perform one precise task without getting the privilege on the table" points to a procedure with owner's rights. "Use the caller's session settings" points to caller's rights.

<!-- section: files | objectives: 4.3.7 -->
## Files: directory tables and URLs

Images, PDFs and other unstructured files stay on a stage. A **directory table** is a catalog of these files, attached to the stage:

```sql
CREATE STAGE contracts
  DIRECTORY = (ENABLE = TRUE)
  ENCRYPTION = (TYPE = 'SNOWFLAKE_SSE');

ALTER STAGE contracts REFRESH;
SELECT relative_path, size, last_modified, file_url FROM DIRECTORY(@contracts);
```

It isn't a separate object with its own privileges: access to the stage decides. New files appear only after a refresh, by hand or, for an external stage, from cloud storage notifications. Server-side encryption is needed on an internal stage for people to open files through a URL, and it can't be added after creation.

| URL | Function | Validity | Who can open it |
| --- | --- | --- | --- |
| **Scoped** | `BUILD_SCOPED_FILE_URL` | 24 hours at present, the life of the cached result | Only the user who generated it, with no privilege needed on the stage |
| **File** | `BUILD_STAGE_FILE_URL` | Doesn't expire | A role with `READ` (internal) or `USAGE` (external) on the stage |
| **Pre-signed** | `GET_PRESIGNED_URL` | 1 hour by default, up to 7 days | Anyone who has the link, without signing in to Snowflake |

Choose the pre-signed URL for readers with no Snowflake login, the scoped URL to give access through a view without opening the stage, and the file URL for applications whose role can read the stage.

<!-- section: key-points -->
## Key points

- Element names in a path are case-sensitive, and a path returns a `VARIANT` until you cast it.
- `FLATTEN` drops rows with an empty array unless `OUTER => TRUE`. A JSON null isn't a SQL `NULL`.
- `QUALIFY` filters on a window function. `UNION` removes duplicates, `UNION ALL` keeps them.
- `SAMPLE (10)` is a percentage. `APPROX_COUNT_DISTINCT` trades about 1.6% of error for speed.
- `MERGE` fails when several source rows match one target row. A DDL statement commits the open transaction.
- A function calculates inside a query, a procedure acts. Owner's rights are the default.
- A scoped URL is for one user, a file URL needs a role on the stage, a pre-signed URL opens for anyone who has it.
