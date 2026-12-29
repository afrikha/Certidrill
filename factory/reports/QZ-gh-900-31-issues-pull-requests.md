# QZ-gh-900-31-issues-pull-requests — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 3.1.1 = 2 (2, 6), 3.1.2 = 3 (1, 3, 8), 3.1.4 = 2 (5, 10), 3.1.5 = 1 (7), 3.1.6 = 2 (4, 9). `check-quiz.ts`: 0 problem(s), 0 warning(s). All pages were read on docs.github.com, through its Markdown address (`/api/article/body`) with `curl`, not WebFetch; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 5: a number alone refers to the repository of the pull request. The page gives `KEYWORD #NUMBER` for the same repository and `OWNER/REPOSITORY#NUMBER` for another one.
- Question 7: a new version of the template doesn't change the descriptions of existing pull requests, and a pull request towards `develop` uses the template of the default branch. The pages say that the template fills in the body and that templates on other branches aren't available; they don't describe this exact case.
- Question 8: a **Comment** review doesn't count as an approval. The page defines it as feedback "without explicitly approving"; the rule asks for approving reviews.
- Question 9: the author of a pull request isn't assigned to it automatically. No page read says so (general knowledge). That a reviewer leaves the `review-requested:` results after the review is stated on "Searching issues and pull requests".
- Question 10: issue #12 stays open when the commits of pull request A reach `main` through pull request B. The page says that keywords in a description are ignored when the target is another branch, and that merging has no effect on the issues; it doesn't describe the two-step case.

## Points for review

- Chapter 31 doesn't say that a required approval must come from someone with write access, although it says that anyone who can read may review. The page on protected branches states it. One sentence would help; question 8 gives the colleague the Write role, so it doesn't depend on it.
- Chapter 31 doesn't say that a reviewer who has answered disappears from `review-requested:@me` until asked again. The table says "wait for your review", which is enough for question 9.
- The page on transfers now asks for the Moderate role or above on both repositories. Question 2 uses the Write role on both and doesn't depend on it.
- Left out: issue forms (preview), issue statuses (preview), issue fields, turning off automatic closing.
- Nearest mock-exam questions, with a different decision: `gh900-3a-issue-transfer-effects` (2), `gh900-3a-issue-close-not-planned` (4), `gh900-3a-issue-blocked-by` (6), `gh900-3b-template-other-branch` (7), `gh900-3a-pr-check-not-required` and `gh900-3a-pr-draft-effects` (8), `gh900-3b-filter-both-labels` (9), `gh900-3a-link-other-branch` and `gh900-3a-link-commit-message` (10: both rules combined over a two-step merge).
- No error found in the mock-exam questions of these objectives. No question depends on a doubt listed in the `C-gh-900-*` reports.
