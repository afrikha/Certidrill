# QZ-gh-200-11-triggers-inputs — quiz report (2026-12-28)

10 questions, 7 `single` and 3 `multi` (positions 7, 8, 9). Objectives: 1.1.1 (01, 08), 1.1.2 (05, 06, 07), 1.1.3 (02, 03), 1.1.4 (04, 09, 10). `check-quiz.ts`: 0 problems, 0 warnings. The YAML blocks were parsed; no workflow was run on GitHub.

## Deduced from the documentation, not quoted
- 07: a job without `permissions` falls back to the default even if another job of the workflow has a block. Deduced from the order given in the workflow syntax page (default, then workflow level, then job level).
- 09: `==` between the text `true` and the Boolean `true` is always false. Deduced from the conversion table of the expressions page (`NaN` against 1). The page on reusable workflows requires the type of the value to match; it doesn't quote the error message, so the stem doesn't either.
- 10: `github.event.inputs` in a called workflow holds the inputs of the caller. Deduced from two statements: the called workflow receives the caller's event payload, and the `github` context is that of the caller.

## Doubts of `C-gh-200-*` avoided
- No question on a `number` input of `workflow_dispatch`, environment secrets in a reusable workflow, pull requests opened with the `GITHUB_TOKEN`, or merge keys.
- 08 uses `pull_request_target` in a private repository only, because of the default block in public repositories since December 2026.

## Chapter `11-triggers-inputs`: one point to correct
- Table of filters, row `branches`: `workflow_run` is listed among the events, but the column "Compared with" gives only the pushed branch or the target branch of a pull request. For `workflow_run`, the filter is compared with the branch on which the **triggering workflow ran** (workflow syntax page, `on.workflow_run.<branches|branches-ignore>`). No question depends on it.

## Mock-exam questions
- No error found in the questions of 1.1.1 to 1.1.4 (stems, options and answers read; explanations not reviewed).

## Sources
Pages read through the article API of docs.github.com, not with WebFetch. No refusal.
