# QZ-md-102-51-automation-copilot — notes

`content/md-102/quizzes/51-automation-copilot.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 5.1.1 (q1, q7, q9), 5.1.2 (q2), 5.1.3 (q3, q8), 5.1.4 (q5, q6), 5.1.5 (q4, q10). Positions 6–10: ordering, multi, single, dropdown, yesno_statements.
Facts read on learn.microsoft.com on 2026-12-28. No script, query or JSON file was run in a tenant.

## Chapter: one sentence to correct

- Section "Review recommendations and make a decision": "read the source of each recommended setting (the citation icon)" / « lisez la source de chaque paramètre recommandé (icône de citation) ». Learn ("Use the Vulnerability Remediation Agent to Manage Vulnerabilities") says that the citation icon "displays that setting's description and might include links to the underlying Configuration Service Provider (CSP) documentation". It is not the source of the recommendation. Proposal: "read the description of each recommended setting (the citation icon)" / « lisez la description de chaque paramètre recommandé (icône de citation) ». q6 uses the Learn wording.

## Preview feature

- The Vulnerability Remediation Agent is still in public preview, and it is the subject of objective 5.1.2 and part of 5.1.4. q2 and q6 use it and say "preview" in the stem. Neither presents it as the product to choose: the answers are actions of the administrator. Review both when the agent changes status.

## Deductions to check by a reviewer

- q4: a French text under the language `en_US`, as the only message, follows from "There must be at least one string for the language `en_US`". Its display on a French Windows was not tested.
- q6: the order "verify in Defender, then Mark as applied" comes from the bank's rules in the stem. Learn does not impose it.
- q8: columns `AppName`, `AppVersion` and `LoggedDateTime` checked in the Intune Data Platform Schema. The query itself was not run.
- q9: `deviceComplianceScripts` was read on its beta page, so the table says "beta". The permission pages list only one permission for steps 1, 2 and 4.
- q10: 4.10.1.0 greater than 4.2 with the `Version` type is the normal comparison of version numbers; Learn has no example of it. The answer does not depend on how often the script runs.

## Avoided on purpose

Evaluation frequency of custom compliance, custom compliance on macOS, renewal of the agent's authorization, literal values of the log table, preview status of "Run remediation", and "Status returned to Defender: No" for agent suggestions (a deduction of the chapter, not found on Learn).
