# QZ-snowpro-core-21-access-security: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 6, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 2.1.2, 2.2.3, 2.1.3, 2.1.4, 2.2.2, 2.2.1, 2.1.2, 2.2.3, 2.1.1, 2.1.3. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl, not with WebFetch as the task says, to read the exact text. No refusal. No sample question opened. No SQL statement was run: there is no account.

## Close to mock-exam questions (compared by meaning)
- 02 and `2a-turn-on-the-network-policy`: there, which role can activate the policy; here, that it must be activated.
- 03 and `1b-only-supervisors-start-it`: `OPERATE` is part of the answer in both. There, to start a warehouse; here, to abort a query of another user.
- 04 and `2a-statements-with-a-second-role`: same rule on creation. There, find what works; here, choose the two kinds of roles from the owner wanted.
- 07 and `2a-tables-out-of-reach-of-sysadmin`: there, the role goes to `SYSADMIN`; here, the stem excludes `SYSADMIN` and the answer is `ACCOUNTADMIN`.
- 08 and `2a-identity-provider-is-down`: both rest on the user policy that overrides the account policy. There, who can sign in; here, how to repair a job.
- 09 and `2a-two-tables-two-ways-to-grant`, `2a-three-roles-in-a-chain`: rules combined here with a database role and `USE SECONDARY ROLES NONE`.
- 10 and `2a-customer-table-changes-hands`: there, `REVOKE CURRENT GRANTS`; here, `COPY CURRENT GRANTS` with future ownership, which no mock question tests.

## Doubts
- 04: the page says that privileges of all active roles count for statements other than `CREATE`. That `INSERT ... SELECT` can write with one role and read with another is deduced. `CREATE TABLE ... AS SELECT` was avoided as a deciding case: the pages don't say which roles count for its reading part.
- 05: Snowflake now recommends named key pairs (`ADD KEY PAIR`, `ROTATE KEY PAIR`). The stem uses the older properties, still documented, and the explanation mentions the other way.
- 07: the best practices page gives both ways (directly to `ACCOUNTADMIN`, or preferably under `SYSADMIN`). `SECURITYADMIN` can still change grants with `MANAGE GRANTS`, hence the word "inherit" in the stem.
- 08: another way exists, a policy for all users of type `SERVICE` (`FOR ALL SERVICE USERS`). It isn't an option, and nothing says that the answer is the only way. That an employee with a key could then avoid single sign-on is deduced.
- 10: that a future grant of ownership takes the new table from `ETL` is deduced from the general rule on future grants. `ETL` could no longer load the table afterwards, so the stem creates and fills it in one statement.
- Rule 19: options reread without the stem by the writer only, no independent reader. Most exposed: 06 and 08.

## Chapter 21, to check (not touched)
- Key pair: the chapter says that a user can have two active keys. True for the two `RSA_PUBLIC_KEY` properties; the page now recommends named key pairs, with expiry and role restriction.
- Authentication policy: "can apply to the account or to one user". It can also apply to all users of one type (`FOR ALL SERVICE USERS`).
- Hierarchy: the exam trap says to grant the role to `SYSADMIN`. The page also accepts a direct grant to `ACCOUNTADMIN`, as in question 07.
- Network policies: for Snowflake OAuth, the policy of the user isn't considered for token requests. The order given in the chapter (integration, user, account) is right in general; no question tests this case.
- No error found in the mock-exam questions of these objectives (stems, options and answers read, not every explanation).

## Left out
Named key pairs, workload identity federation, `SERVICE_AGENT`, `ORGADMIN`, dates of the multifactor rollout, database roles granted to users (contradictory pages), a network policy at three levels.
