# Q-snowpro-core-2a: report (2026-12-28)

42 questions, English only, draft, in `content/snowpro-core/questions/governance/` (prefix `snowprocore-2a-`): 6 for each of 2.1.1 to 2.1.4 and 2.2.1 to 2.2.3; 32 single, 10 multi; difficulty 13 easy, 21 medium, 8 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with a question of this batch after two rewrites. At 0.25, the first pairs were compared by meaning: shared vocabulary, no shared decision with the same answer. Batch 1d was being written at the same time and was not compared.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; three guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options were reread without their stems by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). Several questions share the same options with a different answer: OAuth, key pair and token (3), the `ALTER USER` statements (2), the roles that can grant (2). Others cross two values in a 2 x 2 table. The most exposed ones: `people-who-leave-the-directory`, `tables-out-of-reach-of-sysadmin`, `private-endpoint-still-public`, `role-granted-during-the-session`, `payroll-database-on-its-own`.

## Doubts
- `reader-role-of-one-database`: the best practices page and `CREATE DATABASE ROLE` say that `USAGE` on the database comes with the database role. That a database role can't receive `USAGE` on a warehouse is deduced from "objects contained in the database".
- `grant-refused-to-the-developers`: the table of the documentation says that `SYSADMIN` can't grant in a managed schema. The explanation for a role that inherits the ownership is deduced.
- `sysadmin-as-owner-of-a-role`: the overview says that the owner of a role doesn't inherit its privileges, and `GRANT ROLE` asks for its ownership. The answer combines the two pages.
- `two-tables-two-ways-to-grant`: the pages say that grants to a user need all secondary roles. The case where one role is named is deduced from this.
- `turn-on-the-network-policy` and `five-tasks-for-an-administrator`: the `CREATE NETWORK POLICY` page says that `NETWORK_POLICY` is the only account parameter that `SECURITYADMIN` can set "currently". To check again before publication.
- `second-factor-for-five-users`: the account is new, so the answer doesn't depend on the dates of the rollout. Reader and trial accounts are exempt; the stem doesn't mention them.
- `more-than-the-length-changes`: the defaults of a password policy are figures that can change.
- `identity-provider-is-down`: sessions that are already open are not considered.
- `token-for-a-service-user`: programmatic access tokens and privileges granted to users (2.1.1) date from 2025. They are named by our objectives, not checked against the official guide.
- `user-called-load-script`: `SERVICE_AGENT` is recent and is a wrong option only.
- Whether database roles can be granted to users is contradictory in the pages (report C-2): no question depends on it.

## Compare with later batches
Resource monitors are named in a wrong option here (2.4.2), and session policies too. PrivateLink and editions are also in 1a.

## Left out
`LEGACY_SERVICE` as an answer (being deprecated), container-level `MANAGE GRANTS`, named key pairs, temporary role grants, restricted session scope, workload identity federation, `CLIENT_TYPES`, dates of the multifactor rollout, ORGADMIN and GLOBALORGADMIN.

## Deviations
`AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
