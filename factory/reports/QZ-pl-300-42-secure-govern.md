# QZ-pl-300-42-secure-govern — notes, 2026-12-28

`content/pl-300/quizzes/42-secure-govern.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 4.2.1 (q1, q8), 4.2.2 (q2, q6), 4.2.4 (q3, q10), 4.2.6 (q4), 4.2.5 (q5, q9), 4.2.3 (q7). Positions 6–10: single, hotarea, multi ×2, dropdown. Facts read on Microsoft Learn (en-us); no site refused access. Nothing was run in the Power BI service.

## Chapter, to complete
- Sections `row-level-security` and `rls-membership`: roles are presented as defined in Desktop only. The current RLS page says that they can be configured "in Power BI Desktop or the Power BI service" for imported models (same page, further down: roles once defined in the service must be re-created in Desktop). No question depends on it.
- Exam tip on Test as role: the RLS page still contradicts itself (**Now viewing as** can test "a specific person", but dynamic rules use the tester's identity). Not tested.

## Deduced or not verified in the product
- q4: the stem excludes Purview protection policies, the exception noted in C-pl-300-4. The overview page now says without exception that labeling doesn't affect access in the service.
- q5: "a team relies on a Microsoft 365 group" is general knowledge, not on the pages cited.
- q6: Learn says that people who use a deleted link "might lose access"; the stem excludes any other access.
- q7: Write without a workspace role isn't filtered by RLS: semantic model permissions page.
- q10: the total of 95 is computed from "the union of those filters" (RLS guidance), applied to roles that filter two different dimensions. Worth one test in Desktop with View as.

## Close to the mock exam, different decision
- q8 / `pl300-4a-ws-secure-update-limits`: the mock asks what the setting allows; q8 asks for the combination of group, role and setting.
- q10 / `pl300-4b-mem-visible-rows`: the mock tests the union on one dimension; q10 tests two dimensions and how to obtain the intersection.
