# C-snowpro-core-2 — course chapters 14, 21, 22, 23 (2026-12-28)

## Result
- `content/snowpro-core/course/chapters/`: `14-snowpark-cortex`, `21-access-security`, `22-data-governance`, `23-cost-monitoring` (`.en.md` only, about 1,700 to 2,200 words). All 27 objectives have a section.
- `check-cert.ts` and `content:validate --course --chapters`: 0 problems for these four chapters.
- No question was written, and `content/snowpro-core/questions/` did not exist: no stems to read, `dups.py` not run.

## Sources
- docs.snowflake.com only, read as Markdown pages with plain curl. No refusal. Five old addresses returned 404 (moved pages, for example `user-guide/security-encryption`); current pages were used.
- SQL samples were written from the documented syntax. **None was run on an account.**

## Not verified, or uncertain
- **New names**: the pages say "Snowflake CoWork" and "CoCo"; that they are the former Snowflake Intelligence and Cortex Code is deduced from addresses and object names, not from a statement in the documentation.
- **`SNOWFLAKE` database roles granted to users**: the pages disagree (one says impossible, a syntax page shows `GRANT DATABASE ROLE ... TO USER`). The chapter only says to grant them to account roles. Do not write a question on it.
- `ALTER ACCOUNT SET RESOURCE_MONITOR` is not shown; the chapter only says that an account monitor exists.
- That resource monitors do not cover compute pools follows from "warehouses only"; the page itself names serverless features and AI services.
- The markdown pages leave some product names as unresolved variables, so a few names were read from context.

## For question writers
- **`CORTEX_ENABLED_CROSS_REGION`**: the default depends on when the organization was created. Never use the default as the deciding fact.
- **MFA** enforcement is rolling out in stages. The chapter states the rule without dates; reader and trial accounts are exempt and are not mentioned.
- **Join policies** became generally available very recently (December 2026): avoid them as the only deciding fact.
- **Cortex Analyst**: the documentation now steers new projects to Cortex Agents. A stem that expects Analyst should say "one semantic view, structured data only".
- **AI usage views**: `CORTEX_AI_FUNCTIONS_USAGE_HISTORY` has data from January 2026; an older view, `CORTEX_FUNCTIONS_USAGE_HISTORY`, also exists.
- **AI Functions**: the pages of the functions named in chapter 14 carry no preview banner for the functions themselves. Still in preview: document input of `AI_CLASSIFY`, citations of `AI_EXTRACT`, image results of the `AGENTIC` mode of `AI_PARSE_DOCUMENT`. The chapter does not mention these options.
- Resource monitors disable, rather than suspend, adaptive warehouses; the chapter describes standard warehouses.

## Deviations
- `course.yaml` was not edited (not in the task): `references` stays empty. Suggested pages, all opened:

14-snowpark-cortex | Snowpark API | https://docs.snowflake.com/en/developer-guide/snowpark/index
14-snowpark-cortex | Snowflake Cortex AI Functions | https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql
14-snowpark-cortex | Cortex Agents | https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents
14-snowpark-cortex | Privileges and model access for Cortex AI Functions | https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-privileges-and-access
21-access-security | Overview of Access Control | https://docs.snowflake.com/en/user-guide/security-access-control-overview
21-access-security | Access control best practices | https://docs.snowflake.com/en/user-guide/security-access-control-considerations
21-access-security | Multi-factor authentication (MFA) | https://docs.snowflake.com/en/user-guide/security-mfa
21-access-security | Controlling network traffic with network policies | https://docs.snowflake.com/en/user-guide/network-policies
22-data-governance | Understanding Column-level Security | https://docs.snowflake.com/en/user-guide/security-column-intro
22-data-governance | Understanding row access policies | https://docs.snowflake.com/en/user-guide/security-row-intro
22-data-governance | Introduction to object tagging | https://docs.snowflake.com/en/user-guide/object-tagging/introduction
22-data-governance | Understanding Encryption Key Management in Snowflake | https://docs.snowflake.com/en/user-guide/security-encryption-manage
23-cost-monitoring | Understanding compute cost | https://docs.snowflake.com/en/user-guide/cost-understanding-compute
23-cost-monitoring | Working with resource monitors | https://docs.snowflake.com/en/user-guide/resource-monitors
23-cost-monitoring | Monitor credit usage with budgets | https://docs.snowflake.com/en/user-guide/budgets
23-cost-monitoring | Account Usage | https://docs.snowflake.com/en/sql-reference/account-usage
