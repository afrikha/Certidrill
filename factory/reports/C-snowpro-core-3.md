# Report C-snowpro-core-3 (COURSE, SNOWPRO-CORE)

Four English-only chapters: `31-stages-bulk-loading`, `32-continuous-pipelines`, `33-unloading-connectivity`, `41-query-analysis-caching`. About 1,900 to 2,150 words each, code blocks excluded. Source: `docs.snowflake.com` only, read on 2026-12-28 with the default identity of curl. No access refused.

## Checks

- `check-cert.ts` on the four chapters: 0 problem.
- `dups.py snowpro-core 0.6 40`: 0 question in the bank at the time of writing, so nothing to compare and no stem to read. Run it again once the questions exist.
- The SQL examples follow the documented syntax but were not executed on an account.

## Unverified facts

- Chapter 33: `SINGLE = TRUE` still being bound by `MAX_FILE_SIZE` (a large export then doesn't fit). The page gives the option as a target size per file and doesn't describe the single-file failure.
- Chapter 33: "no notification integration needed on AWS for auto-ingest". The page shows the SQS queue in `SHOW PIPES` and ties the integration to Google Cloud and Azure; an optional integration also exists for S3.
- Chapter 33: when to keep a third-party tool is general advice, not a rule of the documentation.
- Chapter 41: "What a high share suggests", for the time categories of the profile, is an interpretation of short definitions.
- Chapter 41: answers from metadata are illustrated with `COUNT(*)` only. `MIN` and `MAX` are often cited too, but no page read confirms them, so they are left out.
- Chapter 41: the documentation doesn't say in so many words that one query runs on one cluster. The chapter says that clusters are added for concurrency and that resizing serves slow queries, which it does say.

## Doubts

- Tasks: the text of the introduction page swaps `EXECUTE TASK` and `EXECUTE MANAGED TASK`; its privilege table gives `EXECUTE MANAGED TASK` for serverless tasks. The chapter follows the table.
- Result reuse: the page now lists `UUID_STRING`, `RANDOM` and `RANDSTR` as non-reusable functions. `CURRENT_TIMESTAMP`, frequent in older material, isn't in the list and isn't mentioned. Avoid a question on it.
- Points newer than the exam guide, kept out of deciding facts: Snowpipe billed per GB in all editions, `ADAPTIVE` refresh mode of dynamic tables, elastic channels of Snowpipe Streaming, version 4 of the Kafka connector, error logging for `COPY INTO` (one sentence in chapter 31).
- Preview features left out: advanced branching in task graphs, auto-ingest from internal stages.
- Partner Connect: not found in the current index of the documentation, so not mentioned.

## Deviations

- Objective 3.3.1 is split into two sections (basics, options) and objective 4.1.1 into two (history, profile).
- No price, no region list, no connector setup, no Openflow administration.

## Reference pages (rule 15)

31-stages-bulk-loading | COPY INTO table | https://docs.snowflake.com/en/sql-reference/sql/copy-into-table
31-stages-bulk-loading | CREATE STAGE | https://docs.snowflake.com/en/sql-reference/sql/create-stage
31-stages-bulk-loading | CREATE FILE FORMAT | https://docs.snowflake.com/en/sql-reference/sql/create-file-format
31-stages-bulk-loading | INFER_SCHEMA | https://docs.snowflake.com/en/sql-reference/functions/infer_schema
32-continuous-pipelines | Introduction to streams | https://docs.snowflake.com/en/user-guide/streams-intro
32-continuous-pipelines | Introduction to tasks | https://docs.snowflake.com/en/user-guide/tasks-intro
32-continuous-pipelines | CREATE DYNAMIC TABLE | https://docs.snowflake.com/en/sql-reference/sql/create-dynamic-table
32-continuous-pipelines | Manage Snowpipe | https://docs.snowflake.com/en/user-guide/data-load-snowpipe-manage
33-unloading-connectivity | COPY INTO location | https://docs.snowflake.com/en/sql-reference/sql/copy-into-location
33-unloading-connectivity | Introduction to the SQL API | https://docs.snowflake.com/en/developer-guide/sql-api/intro
33-unloading-connectivity | External network access overview | https://docs.snowflake.com/en/developer-guide/external-network-access/external-network-access-overview
33-unloading-connectivity | Openflow connectors | https://docs.snowflake.com/en/user-guide/data-integration/openflow/connectors/about-openflow-connectors
41-query-analysis-caching | Monitor query activity with Query History | https://docs.snowflake.com/en/user-guide/ui-snowsight-activity
41-query-analysis-caching | Using persisted query results | https://docs.snowflake.com/en/user-guide/querying-persisted-results
41-query-analysis-caching | Optimizing the warehouse cache | https://docs.snowflake.com/en/user-guide/performance-query-warehouse-cache
41-query-analysis-caching | Warehouse considerations | https://docs.snowflake.com/en/user-guide/warehouses-considerations
