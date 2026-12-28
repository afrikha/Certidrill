# QZ-snowpro-core-12-virtual-warehouses: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 5, 7, 9). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives: 1.2.1 (01, 10), 1.2.2 (03, 07), 1.2.3 (02, 09), 1.2.4 (04, 08), 1.2.5 (05, 06). `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl, not with WebFetch. No refusal; two guessed addresses gave 404. No sample question opened. No SQL statement was run: there is no account.

## Close to mock-exam questions (compared by meaning)
- 06 and `1a-four-statement-timeouts`: same rule (lowest value). There, find the value that applies; here, choose a session value and a warehouse for a report of known length.
- 07 and `1b-two-ways-to-end-a-queue`: more clusters is one of the answers in both. The change of type is the new decision.
- 08 and `1b-policy-without-effect`, `4a-two-clusters-out-of-four`: here the policy without effect in maximized mode begins to count when the minimum is lowered.
- 09 and `1b-larger-size-with-a-queue`: running or queued is in both. Here tasks and Snowpipe are added.
- 10 and `1b-morning-with-three-clusters`: here a change of size and idle time are added.

## Doubts
- 08: that `ECONOMY` begins to apply once the minimum is lowered is deduced from "the policy only applies in auto-scale mode". No page describes this sequence.
- 03: that Small is refused with the default configuration is deduced from the minimum size of `MEMORY_16X` (Medium). The error isn't shown, so the explanation doesn't quote one.
- 07: the page says that a Snowpark-optimized warehouse "might" take longer to resume. The stem gives it as an observation of the users.
- 10: "the resources are ready at once" is a simplification, as in the examples of the documentation. The answer, 22, is our arithmetic.
- 01, 04 and 10 use Gen1 rates and say so. 01 sets `GENERATION = '1'` to avoid the default generation.
- Rule 19: options reread without the stem by the writer only, no independent reader. Weakest points: 03 and 05, which can be answered in part by knowing the subject.

## Documentation that contradicts itself
- Default generation: still open. The overview says that Gen2 isn't the default; the Gen2 and CREATE WAREHOUSE pages say that it is. No question depends on it.
- The Gen2 page still shows `RESOURCE_CONSTRAINT = STANDARD_GEN_2`; ALTER WAREHOUSE and CREATE WAREHOUSE say that this value can no longer be set. The chapter doesn't mention it.

## Chapter and mock exam
No error found in the parts of the chapter that were compared with the pages, nor in the mock-exam questions of 1.2.1 to 1.2.5 (stems and options read, not every explanation). The section on adaptive warehouses wasn't checked again.

## Left out
Adaptive and interactive warehouses as answers, prices, maximum number of clusters for each size, query acceleration by default on new warehouses.

## Deviations
`AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
