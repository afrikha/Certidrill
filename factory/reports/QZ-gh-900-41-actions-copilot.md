# QZ-gh-900-41-actions-copilot — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 4.1.1 = 2 (1, 10), 4.1.2 = 2 (3, 7), 4.1.3 = 1 (2), 4.1.4 = 2 (4, 6), 4.1.5 = 2 (5, 9), 4.1.6 = 1 (8). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read on docs.github.com through the Markdown address (`/api/article/body`) with `curl`, not WebFetch; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 4: the cloud agent doesn't see code that was never pushed. The page says that it works in a cloud environment on a repository; it doesn't describe uncommitted local files.
- Question 6: agent mode stops when the laptop is shut down. The page places it in the "local development environment"; it doesn't describe a shutdown.
- Question 7: merging a pull request on GitHub counts as a push to the base branch, and doesn't start a workflow limited to opened or updated pull requests. The events page gives the default activity types (`opened`, `synchronize`, `reopened`); the first half is general knowledge, consistent with the page on continuous deployment.
- Question 8: an enterprise on GitHub Enterprise Cloud can choose Copilot Business. The plans page says that Business is made for organizations and enterprises.
- Question 9: the model is hypothetical and unnamed. The three filters (plan, tool, policy) come from the page on models.
- Question 10: the times are computed from the dependencies.

## Points for review

- "Copilot access" (a billing model for eligible enterprises, with no seat charge for GitHub Enterprise Cloud users) could cost the insurer of question 8 less than Business, depending on usage. It isn't among the options and the profile excludes it, so the answer holds among the plans offered.
- The page on Copilot on GitHub now describes sessions in cloud sandboxes that can be resumed from an editor. Questions 4 and 6 therefore say precisely where each task runs.
- Some clients show "Copilot Fusion" instead of **Auto** in the list of models. Chapter 41 and `gh900-4a-model-auto` mention **Auto** only; still correct, to watch.
- Chapter 41, "Steps run one after the other": still the default, but the documentation now allows selected steps to run concurrently. "By default" could be added.
- No error found in the mock-exam questions of these objectives. No question depends on a doubt listed in the `C-gh-900-*` reports (Copilot Free and the cloud agent, audit logs).

## Nearest mock-exam questions, with a different decision

`gh900-4a-part-jobs-parallel` (10: computed timing, dependency on one test only), `gh900-4a-agent-in-editor` (4: location of the files, not live approval), `gh900-4a-assist-pr-summary` (2: opposite answer), `gh900-4a-model-company-policy` and `gh900-4a-model-factors` (9: three filters applied to five people), `gh900-4b-plan-small-organization` and `gh900-4b-plan-more-credits-company` (8: an enterprise for which Business is enough).
