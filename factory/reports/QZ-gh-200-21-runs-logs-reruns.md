# QZ-gh-200-21-runs-logs-reruns — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 2.1.1 = 1 (6), 2.1.2 = 2 (4, 8), 2.1.3 = 1 (7), 2.1.4 = 2 (5, 9), 2.2.1 = 2 (1, 3), 2.2.2 = 2 (2, 10). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read with `curl` through the Markdown address of docs.github.com, not with WebFetch, and on cli.github.com. No site refused access. No workflow or `gh` command was run on GitHub.

## Deduced, not stated word for word on a page

- Question 1: the log page asks for a signed-in account, "including for public repositories", and for read access. That everyone has read access to a public repository is general knowledge.
- Question 3: the field `number` of `gh run list --json` is the run number, and `databaseId` the run ID that `gh run view` expects. The manual lists the fields without describing them.
- Question 5: a rerun as a way back to an earlier version follows from the rule on the commit and the ref. The page doesn't present this use.
- Question 7: an alias doesn't bring the keys that stand beside the anchored node (`defaults`, job `env`). It follows from the definition of aliases.
- Question 8: the table gives the commit behind the tag for each run. No page read says that the log shows it, so the stem gives the values as collected facts.
- Question 9: an unstable result is the usual reading of two results for the same commit. The axis comparison is logic.

## Points for review

- **Contradiction, `gh run download` without a run ID**: docs.github.com speaks of an interactive menu, the CLI manual says that the latest artifact is downloaded. With `-n`, both say "across all runs in a repository". Question 10 uses this last case, and the stem gives the symptom as an observation.
- **Chapter 21, `gh run download RUN_ID -n NAME`**: correct, but the current manual accepts several `-n`; one named artifact goes directly in the folder. The chapter doesn't say where the files go in that case.
- **`gh run list`**: the default limit still differs between docs.github.com (10, according to C-gh-200-2) and the manual (20). No question depends on it.
- Newer facts absent from the chapter: a scheduled workflow can stop when the account of its actor is suspended or deleted. Not used.
- Not used, because C-gh-200-2 lists them as unverified: merge keys, default names of matrix jobs (question 9 sets an explicit `name`), logs deleted without the artifacts.
- No error found in the mock-exam questions of these objectives.

## Nearest questions, with a different decision

`gh200-2a-fix-absent-from-the-rerun` (5: the same rule, used on purpose to deploy an old commit), `gh200-2a-one-variant-over-four-attempts` (9: two causes to separate over three axes, with a commit pushed in between), `gh200-qz-11-08` and `gh200-2a-push-passes-pull-request-fails` (6: explain a missing run, not predict runs or explain a failure), `gh200-3a-code-after-a-moved-tag` (8: find the cause among several changes, and choose the SHA), `gh200-2b-where-the-files-are-extracted` and `gh200-2b-failed-runs-of-one-branch` (10: choose the run and the form of the download for a script).
