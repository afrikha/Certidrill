The SnowPro Core exam (COF-C03) checks that you know the whole Snowflake platform at working level: how it is built, who can access what, how data gets in and out, why a query is slow and how data is protected and shared. Few questions need long SQL. Most turn on one fact: an edition, a limit, a default, a privilege or the object made for the job. This chapter covers the format, a reading method, the facts that have changed since older study material, and the pairs that cost the most points. Certidrill is an independent site; its questions, objectives and practice threshold are its own.

<!-- section: exam-format -->
## How the exam works

| Item | Value | Status |
| --- | --- | --- |
| Exam code | COF-C03, in force since February 2026 | Official |
| Passing score | 750 on a scale of 0 to 1000 | Official |
| Questions | 100 | To confirm on the official exam page |
| Duration | 115 minutes | To confirm on the official exam page |
| Question types | One answer, or several ("Choose two.") | To confirm on the official exam page |
| Case studies, labs | None on Certidrill | Our setting |
| Language on Certidrill | English | Our setting |

The values marked "to confirm" come from public third-party descriptions, and our mock exams use them. For price, registration, languages, validity and retake rules, rely only on the official exam page.

A scaled score is not a percentage of correct answers, and we don't know the conversion. Certidrill computes a mock score as a simple share of 1000, so 750 means 75 % correct. Treat it as a training target. Questions with several answers are scored all or nothing here.

The domain weights below also need confirming, but they are the ones our mock exams follow:

| Domain | Weight | Course chapters |
| --- | --- | --- |
| AI Data Cloud features and architecture | 31 % | 11 to 14 |
| Account management and data governance | 20 % | 21 to 23 |
| Data loading, unloading and connectivity | 18 % | 31 to 33 |
| Performance optimization, querying and transformation | 21 % | 41 to 43 |
| Data collaboration | 10 % | 51 and 52 |

> **Exam tip.** 115 minutes for 100 questions is 69 seconds each. Answer the direct ones in 30 seconds, mark the ones you doubt and come back to them. Never leave a question empty: a blank answer can't earn anything.

<!-- section: reading-questions -->
## Reading a question

Read the last sentence first, then look for the one constraint that decides. Most stems contain exactly one.

| Words in the stem | What they usually point to |
| --- | --- |
| "Standard Edition account" | Remove every Enterprise feature: multi-cluster, masking, materialized views, search optimization, Time Travel beyond 1 day |
| "customer-managed key", "private connectivity", "failover" | Business Critical |
| "many users at the same time", "queries are queuing" | Scale **out**: more clusters, or a separate warehouse |
| "one complex query is slow", "spilling to disk" | Scale **up**: a larger warehouse, once the query itself is sound |
| "without managing a warehouse" | A serverless feature: Snowpipe, serverless tasks, automatic clustering |
| "data can be reloaded easily", "reduce storage cost" | A transient table |
| "only for this session" | A temporary table |
| "single-row lookups and updates at high concurrency" | A hybrid table |
| "consumer has no Snowflake account" | A reader account |
| "including objects created later" | A future grant |
| "including dropped objects", "last 365 days" | `ACCOUNT_USAGE` views rather than the Information Schema |
| "least privilege" | A custom role with the full chain of `USAGE` plus the object privilege, never ACCOUNTADMIN |

Then test each option in this order:

1. **Does it exist?** Distractors often use a plausible command, parameter or role that Snowflake doesn't have.
2. **Is it allowed here?** Check the edition, the table type and the role given in the stem.
3. **Does it act on the right thing?** A resource monitor acts on warehouses, not on serverless features. A network policy filters addresses, not rows.
4. **Does it do what is asked, and no more?** Of two options that work, the cheaper, simpler or narrower one wins if the stem says so.

When a question says how many answers to choose, judge each option as a separate true or false statement. Don't look for a "pair" that sounds right.

<!-- section: reading-sql -->
## Reading SQL in a question

When a stem shows SQL, the point is usually a default that the statement leaves out. Take this one:

```sql
CREATE TRANSIENT TABLE staging.raw.events (id NUMBER, payload VARIANT);

CREATE WAREHOUSE load_wh
  WAREHOUSE_SIZE = 'LARGE'
  AUTO_SUSPEND = 60;
```

What a prepared candidate sees:

- `TRANSIENT`: no Fail-safe, and Time Travel of at most 1 day, whatever the edition.
- `staging.raw.events`: a full name, so the current database and schema don't matter.
- No `AUTO_RESUME`: it is on by default, so the next query restarts the warehouse.
- No `INITIALLY_SUSPENDED`: the default is `FALSE`, so the warehouse starts now and is billed for at least 60 seconds.
- No `MAX_CLUSTER_COUNT`: a single cluster. More users mean queuing, not more clusters.
- No `USE WAREHOUSE`: `CREATE WAREHOUSE` has already made `load_wh` the current warehouse of the session.

Do the same with every example of this course: ask what each missing clause defaults to.

<!-- section: changed-facts -->
## Facts that have changed

Snowflake releases every week, and many summaries still in circulation describe an older product. These points are current in December 2026:

| Older material says | Current documentation says |
| --- | --- |
| Write SQL in worksheets and build dashboards in Snowsight | Workspaces has replaced Legacy Worksheets, and you can't switch back |
| SnowSQL is the command-line client | Snowflake CLI (`snow`) is the preferred client; SnowSQL is legacy, supported in version 1.5.x until April 2028 |
| A multi-cluster warehouse has at most 10 clusters | The maximum depends on the size: 300 from X-Small to Medium, 10 from 4X-Large up |
| Only `NOT NULL` is enforced on standard tables | `NOT NULL` **and** `CHECK` are enforced; primary, foreign and unique keys are not |
| A `VARIANT` value holds up to 16 MB | Up to 128 MB of uncompressed data |
| Snowpipe adds a fee per 1,000 files | A fixed number of credits per GB, no charge for the number of files |
| Only secure views can be shared | Regular views too, in a share created with `SECURE_OBJECTS_ONLY = FALSE` |
| ORGADMIN manages the organization | GLOBALORGADMIN, in the organization account; ORGADMIN is being phased out for organizations with several accounts |
| Iceberg tables always sit in your own bucket | They can also use Snowflake storage |

> **Exam trap.** The documentation moves faster than an exam. If a question seems to rest on a change of the last few weeks, look again for a simpler fact that decides it.

<!-- section: confusing-pairs -->
## Answers that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Scale up (size) | Scale out (clusters) | Size helps heavy queries; clusters help many simultaneous queries |
| Time Travel | Fail-safe | You query and restore with the first; only Snowflake can recover data from the second, for 7 days |
| Transient table | Temporary table | Both lack Fail-safe; the first persists and is shared, the second ends with the session |
| Result cache | Warehouse cache | The first survives suspension and lasts 24 hours, renewed up to 31 days; the second is lost at suspension |
| Resource monitor | Budget | A monitor can suspend warehouses; a budget follows spending, serverless features included |
| Masking policy | Row access policy | One hides values in a column, the other hides rows |
| Materialized view | Dynamic table | One table with limited SQL and always current; versus joins and a target lag |
| Stream | Task | A stream records what changed; a task runs a statement |
| Storage integration | External stage | The integration holds the trust with the cloud account; the stage holds the URL and uses it |
| External table | Iceberg table | Read-only over files; versus a full table in an open format, which can be writable |
| Share | Replication | Live access without a copy, in the same region; versus a copy in another account of your organization |

<!-- section: study-plan -->
## A study plan that works

1. **Read chapters 11 to 13 first.** Layers, editions, warehouses and table types return in every other domain.
2. **Open a trial account.** It lasts 30 days or until the free balance is spent, and you choose the edition when you sign up: take Enterprise, to try multi-cluster warehouses and masking policies. Two limits to know: hybrid tables aren't available in trial accounts, and AI features stay disabled until you add a credit card. Set a short automatic suspension on every warehouse.
3. **Run the examples and check the effect.** `SHOW WAREHOUSES`, `SHOW TABLES`, `SHOW GRANTS` and `SHOW PARAMETERS` show the defaults that questions rely on.
4. **Keep one page of numbers**: credits per size, 60 seconds, 1 and 90 days, 7 days, 24 hours and 31 days, 64 days of load history, 10 % for cloud services.
5. **Take a mock exam after each domain.** For each question, even a right one, say why the other options fail.
6. **Book the exam** when three full mock exams in a row reach 810 or more on questions you hadn't seen, with no domain under 670.

<!-- section: key-points -->
## Key points

- COF-C03, 750 out of 1000 to pass; confirm the number of questions, duration and weights on the official page.
- One constraint decides most stems: edition, concurrency or complexity, persistence, privilege.
- In SQL, look for the clause that is missing and recall its default.
- Old summaries are wrong on cluster limits, `CHECK` constraints, `VARIANT` size, Snowpipe billing and shared views.
- Architecture is the heaviest domain, and its vocabulary serves all the others.
