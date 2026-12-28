# QZ-snowpro-core-33-unloading-connectivity: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 8, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 3.3.1, 3.3.2, 3.3.3, 3.3.4, 3.3.2, 3.3.2, 3.3.1, 3.3.3, 3.3.1, 3.3.4. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; two guessed addresses gave 404 (`spark-connector-pushdown`, `data-load-snowpipe-streaming-overview` at its old address). No SQL, Spark or HTTP request was run: there is no account.

## Close to an existing question (compared by meaning)
- 02: `1a-when-a-driver-is-needed` has a BI tool with ODBC among its answers, but asks when a driver is needed. Here the question is which driver, and the stem gives the DSN, not the word ODBC.
- 03 and 08: `3b-rates-from-an-outside-host` and `3b-a-service-that-moves` ask for the type of integration and for the network rule. Here: where the token goes, and which privileges the author of the function needs.
- 04: `3b-where-the-connector-runs` asks where the Kafka connector runs. Here that fact rules it out.
- 06: `1c-nightly-job-outside-snowflake` removes the Spark cluster. Here the cluster stays.
- 07: `2b-four-roles-one-email` tests the owner and the role hierarchy on a query. Here the question is why an export is masked although its test wasn't.
- 08: `4c-refused-at-the-last-statement` has `USAGE` on an API integration as its answer. Same principle, other object, plus the secret.
- 09: `3b-options-next-to-partition-by` asks which options are refused. Here the question is how to avoid duplicates, and the refused option is a wrong answer.
- 10: `3b-read-without-a-copy` and `3b-sources-for-openflow` also list five sources. Here a plan is reviewed, and both answers are plans that seem to work.

## Doubts
- 04: a version of the connector hosted by Confluent Cloud also avoids a Kafka Connect cluster. The stem has a cluster on the company's servers, and the question says "which of these solutions".
- 06: that comparison operators would be translated follows from the list of supported operations. Writing the filter in the `query` option of the connector would also work; it isn't offered.
- 07: running the script with `FINANCE`, or a condition with `IS_ROLE_IN_SESSION`, would also work. The stem excludes the first, and the explanation gives the second.
- 08: the page asks for `READ` on the secret and `USAGE` on the integration from the role that creates the function. The general table of privileges describes `USAGE` on a secret as "enables using a secret", which is vague; the specific page was followed.
- 09: that several exports pile up is deduced from the names of the files, which contain the query ID.
- 10: that a script based on `updated_at` misses deletions is reasoning, not a sentence of the documentation. The PostgreSQL connector marks deleted rows in a column and doesn't remove them; the stem therefore says "known". 600 GB in six hours on a warehouse of the right size is an estimate.
- Rule 19: options reread without the stem by the writer only, who knows the answers. The most exposed: 03 and 05.

## Left out
A single file larger than `MAX_FILE_SIZE` (doubt of C-3), `NULL` and empty text in CSV (doubt of 3b), auto-ingest on S3 without a notification integration (doubt of C-3), criteria for third-party tools (no source), version 4 of the Kafka connector, elastic channels, gen 2 of Openflow.

## Chapter 33, to check (not touched)
- `INCLUDE_QUERY_ID = TRUE` can't be combined with `SINGLE = TRUE` or `OVERWRITE = TRUE`, and it's always on with `PARTITION BY`. The chapter doesn't say so, and question 09 depends on the second point. Worth one line.
- `HEADER = TRUE`: with several files, each one contains the column names. Worth adding.
- External access: the chapter doesn't give the privileges of the role that creates the function (`USAGE` on the integration, `READ` on the secret). Question 08 depends on them.
- Python connector: "It doesn't depend on JDBC or ODBC" isn't on the current page. Version 5 is built on a library shared with these two drivers (Universal Core).
- Folder of the rows whose partition expression is NULL: the text of the page says `_NULL_`, its example shows `__NULL__`. No question on it.
- Creating an external access integration: a narrower privilege, `CREATE EXTERNAL ACCESS INTEGRATION`, now exists beside `CREATE INTEGRATION`.
- The 24 mock-exam questions of these objectives: stems, options and answers read, no error noticed. Their explanations were not checked.

## Deviations
None.
