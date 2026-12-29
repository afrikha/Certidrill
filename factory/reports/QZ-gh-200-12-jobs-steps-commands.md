# QZ-gh-200-12-jobs-steps-commands (2026-12-28)

`content/gh-200/quizzes/12-jobs-steps-commands.yaml`: 10 questions (7 `single`, 3 `multi`). 1.2.1: 01, 03, 07, 08. 1.2.2: 05, 09, 10. 1.2.3: 02, 04, 06. `check-quiz.ts`: 0 problem, 0 warning.

## Checks
- Pages fetched on docs.github.com with `curl` (article API, as in BRIEF-2027B rule 2): workflow syntax, workflow commands, expressions, contexts, variables, workflow cancellation, use jobs. No refusal.
- The four scripts of question 06 were run with `bash -e` on test files: exit codes and numbers of annotations match the explanations. No workflow was run on GitHub.

## Deduced or ambiguous
- 08: the cancellation page says that the conditions of unfinished steps are evaluated again. That `success()` and `failure()` are both false after a cancellation is deduced from their definitions; no page says it in these words.
- 10: the expressions page puts two sentences side by side for `failure()`: "previous step of a job" and "any ancestor job" in a chain. The chapter says that a step looks at previous steps and a job at its ancestors. The stem uses a `browser` job skipped by its own condition, so option c is wrong with either reading.
- 07: `failure()` after `continue-on-error` is a deduction in the course report; no option depends on it.

## Close mock-exam questions (different decision)
- 02 / `gh200-1a-most-specific-variable-wins`: choice of a level, not a prediction of values.
- 04 / `gh200-1c-summary-in-powershell`, `gh200-3a-bash-steps-in-a-windows-job`: one line for two systems.
- 06 / `gh200-1a-error-annotation-without-failure`: where to end the script, not whether to end it.
- 07 / `gh200-3a-composite-green-after-failed-tests`, `gh200-1a-steps-after-continue-on-error`: here `continue-on-error` is kept and `outcome` fails the job.
- 09 / `gh200-1a-alert-at-the-end-of-a-chain`: same rule for `failure()`, as one of six jobs.

## Chapter and bank
- No error found in the chapter or in the mock-exam questions of 1.2.1 to 1.2.3.
