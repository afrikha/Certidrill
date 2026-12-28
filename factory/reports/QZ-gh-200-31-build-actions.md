# QZ-gh-200-31-build-actions (2026-12-28)

`content/gh-200/quizzes/31-build-actions.yaml`: 10 questions, 7 `single` and 3 `multi` (07, 09, 10). 3.1.1: 01, 09. 3.1.3: 08, 10. 3.2.1: 03, 05, 07. 3.2.2: 02, 04, 06. `check-quiz.ts`: 0 problems, 0 warnings.

## Checks
- Pages read on docs.github.com through the article API with `curl` (BRIEF-2027B rule 2); the metadata reference was also read with WebFetch. The changelog post on `set-output` was read too. No refusal.
- The YAML blocks of the stems were parsed. The shell behavior of 06, 07 and 10 was run locally with `sh` and `bash`: exit code of the pipeline, `$INPUT_DRY-RUN`, `${INPUT_DRY-RUN}`, `echo` with a missing script. No workflow was run on GitHub.

## Deduced, not stated word for word on a page
- 02: the changelog post of July 2023 says that `set-output` still works with a warning. No later page on its removal was found; the workflow commands page no longer describes it.
- 05: the page says that `pre` runs "at the start of a job". That the workspace is empty at that time on a hosted runner is deduced; the stem names `ubuntu-latest` for this reason.
- 07: the `inputs` context in `runs.env` of a Docker container action comes from the chapter. The metadata page shows it only under `args`.
- 08: the page says that `./` is read in the workspace. The effect of checking out an old tag follows from it. `$/` would also solve the case; it isn't offered as an option.
- 10: the page says that `default` is a string. That a `true` or `false` passed by the caller also reaches the `inputs` context of a composite action as a string is general knowledge; the contexts page gives types only for workflows.

## Doubts of `C-gh-200-*` avoided
No question quotes an error message as exact, uses `core.getInput` with `required`, a masked output, a transfer of repository, or `$/`.

## Close mock-exam questions (different decision)
- 01 / `gh200-3a-change-absent-from-the-bundle`: packages never shipped, not a bundle left out of date.
- 04 / `gh200-3b-required-input-with-a-default`: how to enforce the input, not the effect of a default value.
- 05 / `gh200-3a-setup-script-skipped-in-local-tests`: moment when `pre` runs, not its absence for a local action.
- 06 / `gh200-1a-green-step-with-failed-tests`, `gh200-3a-linter-failure-not-reported`: pipeline in an entrypoint script, where `shell: bash` can't be set and `set -e` isn't enough.
- 07 / `gh200-3a-input-name-with-a-hyphen`: a shell can't read the name that JavaScript can.
- 08 / `gh200-1b-ref-local-action`, `gh200-3a-repository-in-a-subfolder`: two checkouts to separate the version of the action from that of the code.
- 10 / `gh200-3b-script-that-reads-the-callers-file`, `gh200-1b-expr-string-false`: three causes to separate in one file.

## Chapter and mock-exam questions
- Chapter 31, `$/` reference: the documentation now presents it as the recommended way to call an action of the same repository, and `./` as a form for edge cases. The chapter only says that it exists. An addition to consider, not an error.
- No error found in the stems, options and answers of the mock-exam questions of 3.1.1, 3.1.3, 3.2.1 and 3.2.2 (explanations not reviewed).
