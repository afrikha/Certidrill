# QZ-snowpro-core-14-snowpark-cortex: report (2026-12-28)

10 questions, English only, draft: 8 single, 2 multi (positions 9 and 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 1.4.3, 1.4.6, 1.4.1, 1.4.5, 1.4.4, 1.4.2, 1.4.7, 1.4.3, 1.4.7, 1.4.4 (10 also uses 1.4.1, 1.4.2 and 1.4.5). `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; four guessed addresses gave 404. No SQL or Python was run: there is no account.

The title "Row access policies in Streamlit in Snowflake" (10) was completed by us: the Markdown page shows a variable in place of the product name.

## Close to a mock-exam question (compared by meaning)
- 03: `filter-on-its-own-line` and `first-line-that-reads-rows` test immutability and the first action. Here: rows added between two actions.
- 04: `penalty-for-a-late-order` has the opposite answer (custom tool, with the search service as a wrong option).
- 05: `answers-near-the-end-of-a-manual` has the target lag as a wrong option.
- 07: `requests-that-stay-at-home` has the same value, `DISABLED`, with a single rule. Here, the decision is the level of the parameter (account, not user).
- 08: `eight-thousand-typed-letters` has the opposite answer (`OCR`).
- 09: `still-refused-after-the-grant` and `search-services-and-nothing-more` use the same family of grants. Here: which revocations and grants are needed together.
- 10: `notes-of-every-department` already tests the owner's rights of Cortex Search. This is the closest pair: the quiz compares five ways of access, and the search service is one of its two answers.

## Doubts
- 03: the result 50 is deduced from lazy evaluation; no page shows a table that changes between two actions.
- 06: the billed states and the minimum number of nodes are documented; the total of 6 is our calculation. The stem leaves out the start and the stop of the nodes (the stop is billed, the start isn't).
- 07: that a request for a model available in Frankfurt could be processed in another region with `AWS_EU` is deduced from "routes requests to available capacity within the bounds".
- 08: `AGENTIC` mode also reads tables. It isn't an option, and nothing says that `LAYOUT` is the only way.
- 09: the pages also advise `REVOKE IMPORTED PRIVILEGES ON DATABASE SNOWFLAKE FROM ROLE PUBLIC`. The stem says that the account has the default grants and nothing more, and it isn't an option.
- 10: the Streamlit app is in a container runtime on purpose. In a warehouse runtime, context functions need `READ SESSION` for the owner role. Restricted caller's rights would change the answer, hence "default execution rights". That the notebook and the Snowpark program follow the policy for `NORTH` is deduced from the active role of the session.

## Rule 19
Options reread without the stems by the writer only, who knows the answers: this isn't a measurement. The most exposed ones are 02 and 05.

## Chapter 14, to check (not touched)
- It doesn't say that a Cortex Search service works with its owner's rights, so its results ignore the row access policies that apply to the person who searches. Questions 10 and `notes-of-every-department` depend on it: worth one sentence in the section on search.
- It doesn't mention the automatic suspension of a compute pool (3,600 seconds by default), nor that an idle pool is billed. Question 06 gives the property in its stem, but not the billing of idle time.
- "A role needs two things to call an AI Function": the page makes an exception for `AI_AGG` and `AI_SUMMARIZE_AGG`, which work without the database role.
