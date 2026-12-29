# QZ-gh-900-62-policies-visibility-protection — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 6.1.5 = 2 (2, 6), 6.1.6 = 2 (3, 9), 6.1.7 = 2 (4, 7), 6.1.8 = 4 (1, 5, 8, 10). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read on docs.github.com through the Markdown address (`/api/article/body`) with `curl`, not WebFetch; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 4: an outside collaborator can be added to an internal repository. The page says that this uses a paid license, which implies it. That the other internal repositories stay closed follows from "not visible to people outside of the enterprise".
- Question 5: a template doesn't pass on its protection rules. The page lists only the directory structure, branches and files.
- Question 6: commenting on an issue in an internal repository of another organization follows from the read access of enterprise members.
- Question 7: a copy of the current files starts a new history (general Git knowledge). That the old commits become visible follows from the definition of a repository; the page on visibility says "the code".
- Question 8: a ruleset binds administrators who aren't on its bypass list. The page says that bypass is granted, and lists repository admins among those who can receive it.

## Points for review

- Question 10: the priority of a rule that names the branch is on the page "Managing a branch protection rule", not in the chapter. The stem states it, so the question doesn't require it.
- Question 9: "least restrictive" is documented for both features used (Copilot Chat in the IDE, Copilot CLI). The features for which the most restrictive setting applies are avoided.
- Question 5 uses GitHub Enterprise Cloud: "About rulesets" names Team and Enterprise for organization rulesets in one paragraph, and Enterprise only in another.
- No question depends on the default base permission, forks after a change from internal to private, the Moderate role, or a retired or preview feature.
- Rule 19: the options were reread without the stems by the writer only. Most exposed, in the writer's opinion: questions 4 and 5.
- Chapter 62, "Protecting important branches": "A push ruleset can also refuse files" doesn't say that push rulesets exist only for private and internal repositories, and are disabled when a repository becomes public. Correct but incomplete.
- No error found in the mock-exam questions of these objectives.

## Nearest mock-exam questions, with a different decision

`gh900-6b-failed-tests-merged` (1: other setting), `gh900-6a-managed-user-own-repository` (2: repository of an organization, not of a user), `gh900-6b-enterprise-disabled-cli` (3: here the enterprise leaves the choice open), `gh900-6b-internal-readers` (4: how to add an outsider), `gh900-1b-multi-managed-limits` (6: what remains possible), `gh900-6b-published-what-shows` (7: how to publish without exposing), `gh900-6b-two-rulesets-add-up` and `gh900-6b-admin-merged-alone` (8: a rule and a ruleset differ for administrators), `gh900-6b-two-organizations-conflict` and `gh900-6b-supplier-seat-governs` (9: three people and three features combined), `gh900-6b-move-to-ruleset` and `gh900-6b-rule-defaults` (10: four protections combined).
