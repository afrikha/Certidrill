# QZ-gh-200-52-supply-chain-cost — report (2026-12-28)

10 questions, `gh200-qz-52-01` to `-10`: 6 single, 4 multi (positions 7 to 10). Difficulty 1, 1, 2, 2, 2, then 3. Objectives: 5.1.2 (1), 5.1.6 (1), 5.1.7 (1), 5.1.8 (2), 5.2.1 (2), 5.2.2 (3). `check-quiz.ts`: 0 problem, 0 warning. No workflow, setting or `gh attestation` command was run on GitHub. Rule 19: options reread without the stem by the author only, no independent blind test.

## Deduced from the documentation, not quoted
- `52-04`: the effect of moving the group to the job `deploy` (tests in parallel, one deployment at a time) follows from the rules on groups; no page gives this example.
- `52-06`: our calculation, on the documented rounding of each job to the next minute.
- `52-07`: the page gives the order (oldest last access first) and the end (total below the limit). It doesn't show an example with sizes. That GitHub doesn't look for the smallest number of caches is our reading.
- `52-09`: that a tag is resolved at the time of the run, and that a SHA copied during an attack stays bad, follows from the description of tags and SHAs. The stem excludes lockfiles.
- `52-10`: the manual lists `--source-ref` as an option that adds a check of the branch; that the branch isn't checked without it is deduced. The refusal of the signed file, of the laptop build and of the fork follows from the digest and from `--repo`.

## To check again if GitHub changes its rules
- `52-03`: shared allowance of artifacts and Packages, 2 GB in the stem (GitHub Team today), separate 10 GB for caches. The stem says npm packages, because container image storage is currently free.

## Closest mock-exam questions, kept on purpose
- `52-06` / `gh200-5b-four-parallel-parts-of-a-test-job`, `gh200-1b-size-rounded-minutes`: there one calculation without rounding, or one job instead of thirty; here a choice under a time limit, where the rounding reverses the order of 5 and 6 parts.
- `52-08` / `gh200-1a-required-check-stays-pending`: there the correction to choose; here which pull requests are blocked, with mixed files, a nested `docs` folder and a job skipped by `if`.
- `52-09` / `gh200-3a-callers-reached-by-an-intruder`: there which tags can move; here the time of the run and the time when the SHA was copied decide.
- `52-05` / `gh200-5b-approved-publishers-without-tags`: opposite situation (pinning is in place, the list is missing).

## Left out on purpose
- `patterns_allowed` (REST), enterprise and organization lists together, lockfiles as an answer, `queue: max`, `cache-mode`, cache retention maximums, `--owner` with a signer in the same organization.

## Chapter 52 and mock exam
- Chapter, "Who pays?": "Larger runners are always billed" is imprecise. The billing page now says that larger runners can draw from the included compute usage on GitHub Team and GitHub Enterprise Cloud. They remain billed for public repositories.
- Chapter, same paragraph: the included usage is now an amount in dollars, not a number of minutes. The text ("included usage") stays correct.
- Chapter, exam trap on trusted actions and pinning table: the secure use page ranks a lockfile above SHA pinning. Already noted in `C-gh-200-4.md`; no question depends on it.
- No error found in the mock-exam questions of these objectives.
