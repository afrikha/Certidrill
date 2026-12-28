# QZ-gh-200-41-governance-policies — quiz report (2026-12-28)

10 questions, 6 `single` and 4 `multi` (07 to 10). 4.1.1: 05, 08. 4.1.2: 03, 06, 07. 4.1.3: 01, 02, 04, 09, 10. `check-quiz.ts`: 0 problems, 0 warnings. No workflow, setting or REST request was tried on GitHub.

## Sources
Pages of docs.github.com read through the article API with `curl` (BRIEF-2027B rule 2). The organization settings page was also read with WebFetch. No refusal.

## Deduced, not stated word for word on a page
- 02: the pages give the limit of 90 days for public repositories; copying the logs elsewhere is our conclusion.
- 03: the page says that outside collaborators of the other repositories can view the logs of runs that use the private component. The four cases apply this and the visibility rule.
- 04: the page gives the full path form for a reusable workflow and the `*` wildcard, but no example with `*` in place of a file name. That `partner-org/flows@v2` doesn't match a workflow of the repository follows from the documented syntax.
- 05: the page says that the reference can be a SHA, a tag or a branch. That a file deleted on `main` stays callable through an older tag, and no longer once the tag is moved, follows from it.
- 06: the page exempts reusable workflows from the pinning rule and includes the organization's own actions. No page says that an immutable release satisfies the rule.
- 08: the split between the caller's file (triggers, permissions) and the called file (jobs) applies the documented rules.
- 09: `site.yml` rests on two sentences of the reference page: without `permissions` in the calling job, the called workflow gets the default permissions, and it can only downgrade them.

## Doubts of `C-gh-200-*` avoided
- Internal host repositories: 07 has private hosts only. The internal caller refused by a private host isn't contradicted by any page read.
- An organization stricter than the enterprise allow list is only deduced in chapter 41: left out of 10, where each result is documented.
- `patterns_allowed` (REST), effect of disabling a reusable workflow, `pull_request_target`, transfers and redirects: not used.
- Dependency lockfiles change two results: a pattern with a tag no longer matches a locked dependency (04), and a locked dependency satisfies the pinning rule (06). The stems show no lockfile. To specify in the stems if lockfiles become common.

## Close mock-exam questions (different decision)
- 03 / `gh200-4a-names-visible-to-contractors`: who will see the logs before the opening, not how to stop a leak.
- 05 / `gh200-4a-tag-moved-to-an-unreviewed-commit`, `gh200-4a-callers-of-an-old-workflow`: withdrawal of one file among six served by the same tag.
- 06 / `gh200-2c-template-under-sha-policy`: same rule, found here by diagnosis. This is the closest pair.
- 07 / `gh200-4a-enterprise-wide-private-host`, `gh200-4a-callers-in-the-sister-organization`: which failures the **Access** setting can solve.
- 08 / `gh200-qz-22-08`: the opposite point of view (platform team here, calling team there).
- 09 / `gh200-4a-push-despite-the-read-only-default`: effect of the change on six files.
- 10 / `gh200-4a-three-levels-for-fork-approval`, `gh200-4a-private-forks-under-an-enterprise-policy`, `gh200-1c-retention-limit-hierarchy`: five policies and three levels combined.

## Rule 19
The options were reread without the stems by the author only; no independent blind test. Easiest to guess: 02.

## Chapter and mock-exam questions
- Chapter 41, retention: since October 1, 2026, the setting also covers workflow runs, checks and commit statuses, according to the settings pages. The chapter doesn't say what the period applies to. An addition to consider, not an error.
- No error found in the stems, options and answers of the 38 mock-exam questions of 4.1.1 to 4.1.3 (explanations read, not checked again on the pages).
