# QZ-gh-200-22-templates-reusable-workflows — quiz report (2026-12-28)

10 questions, 5 `single` and 5 `multi` (positions 6 to 10). 2.3.1: 01, 09. 2.3.2: 03, 06. 2.3.3: 05, 08. 2.3.4: 04, 10. 2.3.5: 02, 07. `check-quiz.ts`: 0 problems, 0 warnings. Every `yaml` fence of the stems was parsed. No workflow was run on GitHub.

## Sources
Pages of docs.github.com read through the article API with `curl` (BRIEF-2027B rule 2). The reference page "Reusing workflow configurations" was also read with WebFetch. No refusal.

## Deduced, not stated word for word on a page
- 02: that a push starts nothing once the file is deleted follows from the page "Workflows" (GitHub looks for the files in the commit of the event). The stem has a single branch, so the doubt of `C-gh-200-2.md` about other branches plays no part. The effect of a deletion on a run in progress isn't documented: option a is ruled out by the effect of disabling only.
- 05: the pages say that the placeholder is replaced at the creation of the workflow, and that workflows don't follow the renaming of a branch (the example there is an action called by its branch). That the branch filter keeps the old name is deduced; the stem states the symptom.
- 06: `^Dockerfile` also matches `Dockerfile.prod`, and not `app.Dockerfile`. The page speaks of a regular expression on the files of the root folder; the result is ordinary regular expression reading.
- 07: a manual start on a branch uses its latest commit; `b2` is the latest commit in the stem. The stem states that the push of Tuesday started no run.
- 09: the page says that a chain fails if a nested workflow is inaccessible to the initial caller. The five results apply this rule and the visibility table. The chain `shop` → `hub` → `pipelines` (public workflow that calls a private one, for a private caller) agrees with `gh200-4a-chain-that-ends-in-a-private-repository`.
- 10: the loss of the files between the caller's job and `ship.yml` is deduced from the fact that each job has its own runner.

## Doubts of `C-gh-200-*` avoided
No question depends on a deleted file that remains on another branch, "disabling covers every branch", the effect of disabling a reusable workflow, merge keys, `cache-mode`, `$/` references or environment secrets in a called workflow. Internal host repositories of reusable workflows are left out of 09, because the general reference page lists only private and public ones.

## Close mock-exam questions (different decision)
- 03 / `gh200-2b-templates-for-public-projects`, `gh200-2b-github-repository-made-private`: choice of a visibility at the creation, with two constraints.
- 05 / `gh200-2c-placeholder-copied-with-git`: the copy was created normally; the branch was renamed later.
- 06 / `gh200-2b-who-can-use-the-templates`, `gh200-2b-template-tied-to-a-root-file`: visibility and pattern combined.
- 07 / `gh200-2c-rerun-while-disabled`: there, the re-run is the goal; here, it is the trap.
- 08 / `gh200-1a-keywords-refused-in-a-calling-job`, `gh200-1a-caller-env-not-received`: here, what a team can adapt in a copy.
- 09 / `gh200-4a-chain-that-ends-in-a-private-repository`: five chains to predict, with a private caller and a call inside one repository. This is the closest pair.
- 10 / `gh200-2c-from-reusable-to-composite`: the opposite conversion, with files and an output.

## Chapter and mock-exam questions
- No error found in chapter 22, nor in the stems, options and answers of the 50 mock-exam questions of 2.3.1 to 2.3.5 (explanations not reviewed).
