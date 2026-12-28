# QZ-snowpro-core-43-querying-transformation: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 5, 8, 9). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 4.3.1, 4.3.3, 4.3.5, 4.3.2, 4.3.4, 4.3.1, 4.3.6, 4.3.7, 4.3.4, 4.3.2. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; two guessed addresses gave 404. No SQL was run: there is no account. The results of 02, 05, 06 and 10 were worked out by hand from the documented rules.

## Close to an existing question (compared by meaning)
- 01: `4b-null-for-the-next-system` and `4b-product-of-the-second-line` also use a cast, for a JSON null and for an array position. Here: the quotes on display.
- 05: `4c-amounts-sent-to-three-tables` counts the rows sent by one `INSERT ALL`. Here: which conditions make `ALL` or `FIRST` correct.
- 06: `4b-orders-without-lines` counts the rows given by `OUTER`. Here: a value of the parent row repeated by `FLATTEN`; `OUTER` is a wrong answer.
- 07: `4c-a-batch-number-for-the-next-query` has caller's rights as its answer, because the variable must be set. Here it's only read, and the answer is owner's rights with an argument.
- 08: `4c-who-opened-which-scan` chooses a URL for a new view. Here: repair a view that shows file URLs, with two possible corrections.
- 09: `4c-after-the-rollback` asks what remains. Here: how to change the script.
- 10: `4c-order-four-arrives-twice` and `4b-total-on-the-filtered-row` test one rule each (duplicates without a match, order of `QUALIFY`). Here both rules decide the source of a `MERGE`, which is the pattern of the chapter with a filter added.

## Doubts
- 03: that a table function is refused in the `SELECT` list, and `FLATTEN` refuses its result, is deduced from "called in the `FROM` clause" and from the types that `FLATTEN` accepts.
- 04: `UNION ALL BY NAME` also corrects the query. It isn't an option, and the explanation gives it.
- 08: a pre-signed URL in the view would also work; it isn't an option. That a view on `DIRECTORY(@stage)` needs `READ` from its owner is deduced from the general rule on views.
- 09: `INSERT OVERWRITE ... DELETING WHERE` (recent) would also work; it isn't an option. The page doesn't agree with the general page on what follows a DDL statement (see below): the answer is the same in both cases.
- Rule 19: options reread without the stem by the writer only, who knows the answers. The most exposed: 01 and 06.

## Left out
Ties in a running total, external functions (three mock-exam questions already), what happens to statements between a DDL statement and `ROLLBACK`, `HLL_*` states, automatic refresh of directory tables on internal stages, restricted caller's rights.

## Chapter 43, to check (not touched)
- Table of transactions, `ROLLBACK` after a DDL statement: "with autocommit on, there is nothing left to undo". The page "Transactions" supports this, but "CREATE TABLE" says that the next statement after the DDL "starts a new transaction". To be tested on an account.
- Table of transactions, "The session ends without `COMMIT`: rolled back". The page lists this for autocommit off. After an abrupt disconnection, it describes a detached transaction that keeps its locks for some time. Worth a nuance.
- Running total: "the default frame stops at the current row". The default is `RANGE`, so rows with the same `ORDER BY` value are added together. Worth one line.
- Procedures: "`CALL`, one per statement". A procedure that returns a table can now also be called in `FROM TABLE(...)`.
- File URL on an external stage: the page on directory tables now accepts `READ` as well as `USAGE`.
- The 49 mock-exam questions on 4.3.x: stems, answers and explanations read, no error noticed.

## Deviations
`AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
