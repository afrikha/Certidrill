# QZ-gh-200-51-gates-tokens-injection — quiz report (2026-12-28)

10 questions, `gh200-qz-51-01` to `-10`: 7 `single`, 3 `multi` (07, 09, 10). Difficulty 1, 1, 2, 2, 2, then 3. 5.1.1: 01, 04, 08. 5.1.3: 03, 09. 5.1.4: 05, 07. 5.1.5: 02, 06, 10. `check-quiz.ts`: 0 problems, 0 warnings. The YAML blocks were parsed. No workflow, setting or REST request was tried on GitHub.

## Sources
Pages of docs.github.com read through the article API with `curl` (BRIEF-2027B rule 2). The OpenID Connect, `GITHUB_TOKEN` and workflow runs (REST) pages were also read with WebFetch. No refusal.

## Deduced, not stated word for word on a page
- 01: the page says that a rejected job makes the workflow fail. That the first refusal decides, without waiting for the other reviewers, follows from the single approval rule; no page says it in these words.
- 03: ordinary behavior of Bash, checked locally with the same command.
- 04: "a team counts as one entry" follows from "up to six users or teams". That a job references a single environment follows from the syntax page.
- 05: the page says that an action can read `github.token` even if it isn't passed. The effect of `persist-credentials: false` (option d) is general knowledge: the README of the action is on github.com and wasn't opened.
- 07: the page names the exceptions to the "no new run" rule and advises a GitHub App token to start workflows; `release` and `milestone` fall under "all other events". The approval of pull requests opened with the `GITHUB_TOKEN` (listed as a contradiction in `C-gh-200-4.md`) isn't used.
- 08: the page compares the rules with `GITHUB_REF`; another page gives the default branch as the ref of `workflow_run`. The combination is ours.
- 09: `head_branch` is in the response schema of a workflow run, without a description. That it holds the branch name chosen by the contributor, and that `source` executes the file, are general knowledge (`source` checked locally).
- 10: the ref of an `issues` run is the default branch, and the subject of a job without an environment contains the ref. That an injected command obtains the subject of `deploy.yml` is our conclusion. The reference page shows a request with a chosen audience (option e).

## Doubts avoided
- `Resource not accessible by integration`, environment secrets in reusable workflows, `pull_request_target`, custom protection rules (public preview): not used.
- Numeric identifiers in the subject: 02 and 06 say that the repository doesn't use them. 10 shows the subject that the role accepts.

## Close mock-exam questions (different decision)
- Two first drafts were replaced, because `gh200-1a-job-permissions-replace-workflow` and `gh200-1c-environment-name-typo` already test the same decision under other objectives (1.1.2 and 1.3.5). A draft of 01 was replaced for the same reason (`gh200-1c-job-waiting-for-approval`).
- 03 / `gh200-5a-step-still-open-to-injection`: result of a missing pair of quotes, not the search for a vulnerable step.
- 06 / `gh200-5a-refused-after-adding-an-environment`: two conditions for three workflows, with a wildcard to refuse.
- 07 / `gh200-1a-push-by-a-workflow-starts-nothing`: prediction over five events, not a correction to choose.
- 08 / `gh200-5a-version-tag-refused`, `gh200-5a-preview-refused-for-pull-requests`: their rules are wrong options here; the right answer rests on the ref of `workflow_run`.
- 09 / `gh200-2b-file-that-comes-from-a-fork`: which steps are dangerous, not where to extract the file.

## Rule 19
The options were reread without the stems by the author only; no independent blind test. Easiest to guess: 01 and 05.

## Chapter and mock-exam questions
- No error found in the chapter or in the stems, options and answers of the 33 mock-exam questions of 5.1.1, 5.1.3, 5.1.4 and 5.1.5 (explanations of the first 12 read, the others not reread).
- Chapter, section on privileged triggers: it could say that a `workflow_run`, `issues` or `pull_request_target` run has the ref of the default branch, so it passes a branch rule for `main` and gets the subject of `main`. An addition to consider; chapters 11 and 21 give the refs.
