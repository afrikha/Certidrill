# QZ-gh-900-42-codespaces-githubdev — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 4.1.7 = 4 (3, 6, 9, 10), 4.1.8 = 3 (2, 4, 8), 4.1.9 = 3 (1, 5, 7). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read on docs.github.com through the Markdown address (`/api/article/body`) with `curl`, not WebFetch; no site refused access. One guessed address answered 404 and isn't used.

## Chapter 42: points to complete or correct

- "An organization can impose shorter values for its own repositories": incomplete. The two pages on restrictions say that these policies apply only to codespaces that the organization **pays for**. A codespace created at the person's own expense isn't bound by them. Question 9 therefore says who pays.
- The chapter doesn't say that opening a codespace restarts the retention countdown. The page on automatic deletion does. Question 10 uses it for `atlas`; the chapter's "stays stopped for 30 days" leads to the same answer, but one sentence would help.
- The chapter doesn't say that a new idle timeout or retention period applies to new codespaces only. No question depends on it.

## Facts deduced, not stated word for word on a page

- Question 5: a codespace created from `main` doesn't contain edits left uncommitted in github.dev. The page says that they are in the browser's local storage. Visual Studio Code has features to carry uncommitted changes elsewhere; docs.github.com doesn't mention them here and none is an option.
- Question 6: result computed from the multipliers (20 × 4 = 80; 40 ÷ 2 = 20). The billing table says "120 hrs"; the page on included usage explains that these are core hours. The stem gives "120 core hours".
- Question 8: a configuration change in an open pull request isn't applied by a rebuild, because the codespace doesn't contain it.
- Question 10: dates computed from the 30-day default.

## Nearest mock-exam questions, with a different decision

- `gh900-4b-space-long-absence`, `space-tab-closed`, `space-cost-statements` (10: four codespaces, with a restarted countdown, an exemption and commits already pushed; 3: which action ends the usage).
- `gh900-4b-dev-config-not-applied` (8: what a rebuild keeps or loses, not when to rebuild).
- `gh900-4b-dev-shell-aliases` (4: which codespaces receive a later change to the dotfiles).
- `gh900-4b-web-needs-a-machine`, `web-missing-extension` (7: tasks for which github.dev is enough, with tests run by a workflow and a web extension).
- `gh900-4b-web-changes-missing` (5: how to move the work to a codespace).

No error found in the mock-exam questions of these objectives. No question depends on a doubt listed in the `C-gh-900-*` reports.
