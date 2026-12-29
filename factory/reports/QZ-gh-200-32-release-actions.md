# QZ-gh-200-32-release-actions — report (2026-12-28)

10 questions, `gh200-qz-32-01` to `-10`: 6 single, 4 multi (positions 7 to 10). Difficulty 1, 1, 2, 2, 2, then 3. Objectives: 3.1.2 (3), 3.3.1 (2), 3.3.2 (2), 3.3.3 (3). `check-quiz.ts`: 0 problem, 0 warning. Nothing was run on GitHub.

## Deduced from the documentation, not quoted
- `32-04`: the JavaScript action tutorial says that actions are downloaded before `run` can be used. That one missing tag stops the job before its first step is the reading of chapter 32 and of `gh200-3a-proxy-set-in-a-step`.
- `32-02`: the return of the patch number to 0 is a rule of semantic versioning, not stated on the GitHub page.
- `32-05`: the page says that immutability applies to future releases only. That editing an older release doesn't lock it is deduced.
- `32-06`: that the old commits become public with a repository is general knowledge (as in `gh200-3c-internal-notes-beside-the-action`).
- `32-08`: the page removes an action by clearing the box in each release. That clearing it in one release withdraws this version only is deduced (same reading as `gh200-3c-release-with-the-box-cleared`).
- `32-09`: that a container tag or `@latest` of npm can change is general knowledge. The page on lockfiles confirms the case of nested actions.
- `32-10`: that the filter `v*` matches `v2`, and `v*.*.*` doesn't match `v2-stable`, follows from the filter pattern table. That the release created by `gh release create` for `v2` is immutable like any other is deduced.

## Closest mock-exam questions, kept on purpose
- `32-06` / `gh200-3b-caller-in-a-public-repository`: same rule on visibility; here the decision is which of two actions leaves the repository, because of the history and of the forty callers.
- `32-07` / `gh200-3a-jobs-start-but-no-download`, `gh200-3a-image-of-one-action-refused`, `gh200-3a-wildcard-in-the-allow-list`: entries to remove, against entries to add.
- `32-09` / `gh200-3a-tag-inside-a-pinned-action`, `gh200-3a-image-tag-behind-a-full-sha`: five contents to judge behind immutable releases, against one cause or one correction.
- `32-10` / `gh200-3c-major-tag-locked-by-a-release`: the cause is the tag filter of the workflow, and the lost name `v2` has to be replaced.

## Left out on purpose
- Rename, transfer and redirects (contradictory pages), packages of immutable actions, effect of turning immutability off, `$/` references. `32-06` relies on visibility only: the contradiction on internal repositories doesn't change its answer.

## Chapter 32 and mock exam
- No error found. The secure use page now ranks lockfiles above SHA pinning, while the chapter calls a full SHA "the strictest choice" and doesn't mention lockfiles. The profile lists them as newer than the outline; one sentence in the chapter would be useful.
- The chapter says that turning the setting off doesn't unlock published releases: not found on the pages read (already noted in `Q-gh-200-3c`).
