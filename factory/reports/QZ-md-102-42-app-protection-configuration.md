# QZ-md-102-42-app-protection-configuration — notes

`content/md-102/quizzes/42-app-protection-configuration.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 4.2.1 (q1, q3, q7, q10), 4.2.2 (q4, q6, q8), 4.2.3 (q2, q5, q9). Positions 6–10: ordering, dropdown, yesno_statements, dragdrop, multi.
Facts read on learn.microsoft.com on 2026-12-28. Nothing was run in a tenant.

## Chapter and mock questions

No error found in the chapter or in the mock-exam questions of 4.2.x.

## Contradictions between Learn pages (no question depends on them)

- **Approved client app.** The Entra grant controls page still says that this grant "is retiring in early March 2026", and the policy page still shows how to select it. The chapter follows the migration page (existing policies are read-only since June 30, 2026). The migration page was not fetched again here.
- **App protection for Edge on Windows.** Two Entra pages (grant controls, approved app or app protection policy) still say preview. The Intune page on MAM for Windows says generally available. q8 depends only on the rule that excludes PCs managed by MDM.

## Deductions to check by a reviewer

- q5, q6, q10: Learn says that app protection policies are assigned to groups of users. That a group of devices, included or excluded, has no effect is deduced from it.
- q7: the order "wipe, then block, then warn" is stated on the overview page for several values of the same setting. q7 applies it to Phone3, which breaks two different settings.
- q9: "app configuration policies only support MDM-managed apps" comes from the iOS managed app and Apple VPP pages (2026). These pages may change as declarative management (DDM) develops.
