# QZ-gh-200-13-services-matrix-anchors — quiz report

Date: 2026-12-28. 10 questions (6 `single`, 4 `multi`): 1.2.4 = 3 (2, 4, 8), 1.2.5 = 2 (5, 6), 1.2.6 = 2 (3, 7), 1.2.7 = 3 (1, 9, 10). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read on docs.github.com through the Markdown address (`/api/article/body`) with `curl`; the page on anchors was also read with WebFetch. The changelog announcement of question 3 was read with WebFetch. No site refused access.

## Deduced, not stated word for word on a page

- Question 3: the dates (September 2 to 30, 2025) and the gradual move come from the changelog announcement, reopened for this quiz. It was published before the move. `windows-2025` as the way to move early is deduced: the announcement names no label for this.
- Question 4: an `image` with the value `none` would be read as an image name. The page only says that an empty string disables the service.
- Question 6: `continue-on-error: true` on the deployment step hides the failure from the matrix (from the definition of `conclusion`). The effect of a concurrency group on five matrix jobs comes from the default of one pending job per group; `queue: max` isn't in the option.
- Question 9: merge keys are general YAML; GitHub documents only anchors and aliases. The stem says that the file isn't a workflow. The four expansions were checked with PyYAML, except the literal copy of `REGION`. The reference covers anchors and aliases only: no allowed host documents `<<`.
- Question 10: `matrix.node` is empty in a job without a matrix (contexts reference: a nonexistent property gives an empty string), and the aliased expression is evaluated in the job that uses it. Neither workflow was run on GitHub. The use of the preinstalled Node.js version is given as an observation in the stem.

## Points for review

- Question 7: "about ten times" (in the explanation) comes from the pricing page: $0.062 a minute on macOS, $0.006 on Linux 2-core. To update if the rates change.
- Key of `job.services.<id>.ports`: the two pages still disagree (host port or container port). No question depends on it.
- **Chapter 13, "Planning for runner image changes", to clarify**: "during a few weeks, two runs of the same workflow can use different images". For the move of `windows-latest`, the announcement says that a workflow, once migrated, doesn't go back to Windows Server 2022. The image changes once; it doesn't alternate between runs. No question depends on it.
- Newer fact absent from the chapter: a changelog post of May 14, 2026 announces a move of `windows-latest` and `windows-2025` to an image with Visual Studio 2026 (seen in search results only, post not opened; the runner reference lists the same image for both labels). It is a good example of a numbered label whose tools change.
- No error found in the mock-exam questions of 1.2.4 to 1.2.7.

## Nearest mock-exam questions, with a different decision

`gh200-1b-image-latest-moved` (3: the build is already adapted, so the opposite label), `gh200-1b-svc-job-in-container` and `gh200-1b-svc-port-conflict` (8: the opposite move, out of a container, with a fixed free port), `gh200-1b-matrix-max-parallel` and `gh200-1b-matrix-fail-fast-off` (6: three settings combined to stop a deployment), `gh200-2a-merged-mapping-with-its-own-env` (9: repair the merge, not predict it), `gh200-2a-repeated-step-with-an-expression` (10: the context is missing in the second job), `gh200-1b-size-by-event` and `gh200-1b-size-rounded-minutes` (7: choice of savings; grouping the jobs is a wrong option here).
