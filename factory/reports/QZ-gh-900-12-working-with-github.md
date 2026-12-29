# QZ-gh-900-12-working-with-github — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`). Objectives: 1.2.1 (2, 7), 1.2.2 (9), 1.2.3 (3, 10), 1.2.4 (1, 8), 1.2.5 (5), 1.2.6 (4), 1.2.7 (6). `check-quiz.ts`: 0 problem(s), 0 warning(s).

The pages cited were read on docs.github.com through its Markdown address (`/api/article/body`), as BRIEF-2027B rule 2 says, not with WebFetch. No site refused access.

## Facts not stated word for word on a page

- Question 10: a merged pull request doesn't take the commits pushed later, and a push can create again a branch that was deleted on GitHub. General knowledge of Git and GitHub: the pages read only say that an *open* pull request updates by itself and that a deleted branch can be restored.
- Question 5, option d: `[Issue 42](#42)` leads to an anchor of the page. Deduced from the rules on section links.
- Question 6: GitHub Mobile can't send commits that exist only on a computer, and doesn't run a project. Deduced from the list of its functions; the chapter says the same.
- Question 7: an organization's owners can open the repositories of a secret team. Deduced from "complete administrative access" (Roles in an organization).

## Points for review

- Three questions go slightly beyond the words of the chapter: 4 (GitHub Desktop can open the branch of a pull request), 5 (the full address as the solution in a wiki; the chapter only says that `#42` isn't a link there) and 7 (owners have full access to their organization, taught in chapter 61). One sentence on 4 and on 5 in the chapter would help.
- Nearest mock-exam questions, with a different decision: `gh900-1c-md-relative-link-benefits` (8), `gh900-1c-gfm-reference-in-file` (5), `gh900-1c-desktop-review-comments` (4), `gh900-3a-pr-draft-effects` (3), `gh900-1b-free-private-limits` and `gh900-1b-multi-pro-adds` (9), `gh900-1c-mobile-not-enough` (6), `gh900-1b-flow-work-after-merge` (10).
- No question depends on a doubt listed in the `C-gh-900-*` reports: SAML single sign-on, the notifications inbox and the mention of outside collaborators are not used.
- No error found in the chapter or in the mock-exam questions of these objectives.
