# QZ-gh-200-15-caches-artifacts-outputs — quiz report (2026-12-28)

10 questions, 7 `single` and 3 `multi` (positions 8, 9, 10). 1.3.1: 04, 09. 1.3.2: 01, 08. 1.3.3: 02, 05, 10. 1.3.4: 07. 1.3.5: 03, 06. `check-quiz.ts`: 0 problems, 0 warnings. No workflow was run on GitHub.

## Sources
Pages of docs.github.com read through the article API with `curl` (BRIEF-2027B rule 2); the caching page was also read with WebFetch. No refusal.

## Deduced, not stated word for word on a page
- 05, option d: with a constant key per branch, the later runs find an exact match and save nothing, so `test` receives an old list. Deduced from the rules on exact matches and immutability.
- 06: "the status of the default branch" is read as the latest run on this branch, whatever its event. The page doesn't say how runs of different events are combined.
- 07: `Coverage` is still skipped after a successful `Results` step. Deduced from the definition of `success()` (all the previous steps have succeeded).
- 08: the expiry dates are calculated by adding the period to the upload date (checked with a script). Each date is at least six days away from December 15.
- 09: run 2 and run 7 follow the general rule (current ref, then default branch). The page gives an example for two tags, none for a new branch.
- 10: the two matrix jobs can fill different outputs because an empty output isn't set. The workflow syntax page says so. It doesn't show this case inside a reusable workflow.

## Doubts of `C-gh-200-*` avoided
No question depends on the exact value of `cache-hit` after a partial match (only "not `true`"), the `overwrite` input, merge keys, masked step outputs, low-trust triggers or `cache-mode`.

## Close mock-exam questions (different decision)
- 01 / `gh200-1c-retention-one-artifact`: default life of a cache and of an artifact, compared after a month.
- 02 / `gh200-1c-step-output-needs-id`: the `id` is present; the choice is the context.
- 04 / `gh200-1c-key-with-lock-file-hash`: diagnosis from `cache-hit`, not the choice of a key.
- 05 / `gh200-3b-six-megabytes-for-the-next-step`: same 1 MB limit, but between two jobs.
- 07 / `gh200-3a-composite-green-after-failed-tests`, `gh200-1c-summary-step-isolation`: two steps to correct, and `>` that is harmless between steps.
- 09 / `gh200-1c-cache-scope-feature-branch`, `gh200-1c-warm-cache-default-branch`: sequence of seven runs, with tags, merge refs and a rerun.
- 10 / `gh200-1c-reusable-workflow-output-value`, `gh200-1c-matrix-job-outputs`: the three levels together, with a fixed list of targets.

## Chapter and mock-exam questions
- No error found in chapter 15, nor in the stems, options and answers of the mock-exam questions of 1.3.1 to 1.3.5 (explanations not reviewed).
- Chapter 15, protection rules table: it doesn't say that deployment branches and tags are also available in private repositories on Pro and Team plans. An addition, not an error.
