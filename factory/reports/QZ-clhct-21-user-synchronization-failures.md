# QZ-clhct-21-user-synchronization-failures: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/21-user-synchronization-failures.yaml`, 10 questions.

- Objectives: 2.1.1 five questions (1, 3, 5, 6, 7), 2.1.2 five (2, 4, 8, 9, 10).
- Types: single 7, multi 2, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 5, 6, 7, 9 and 10.
- The right answer is never the longest option of a `single` question. Positions: b, c, a, d, c, a, c.
- Check: `npx tsx factory/check-quiz.ts clhct 21-user-synchronization-failures` gives 0 problem, 0 warning.
- Figures of question 5: 305 + 5 = 310; 305 + 437 = 742; 437 above the threshold of 20.
- The mock-exam questions of 2.1.1, 2.1.2 and 1.2.1 were read first. Nearest neighbours: question 5 and `clhct-1a-dir-expected-deletions` (there, the deletions are wanted); question 9 and `clhct-2a-scim-quarantine-credentials` (there, the token must be replaced; here, it has been); question 10 combines three causes that the bank tests one by one, with the choice of what isn't necessary.

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `zqvufbb`, `3211gv`, `heauzeb`, `d3p9vfb`, `nikzbgy`; `https://learn.microsoft.com/en-us/entra/identity/app-provisioning/` + `application-provisioning-quarantine-status`, `application-provisioning-config-problem-no-users-provisioned`, `how-provisioning-works`. No www.cisco.com page.

## Doubts

1. Question 6: the connector guide says that a filter with both the parent and the child group isn't supported, then gives such a filter, with `|`, as the solution. The question follows the solution, as the C-clhct-3 report advises. The page writes `|(...)(...)`; the quiz writes the complete LDAP form `(|(...)(...))`.
2. Question 7: the period of 7 days is in the exhibit, because the documentation has three periods for different cases.
3. Question 9: the time of the next attempt is in the exhibit, because the page describes the delays in two ways.
4. Question 10: "no entry" for a member of a nested group follows from the documented rule (only direct members are read). The sentence "users of verified domains only" is in the stem.

## Chapter to complete / correct

Chapter `21-user-synchronization-failures`, optional additions:

- Section `connector-deletions`, "**The harm is done?**": add that a user who is only **disabled** in Active Directory also becomes inactive, but isn't deleted after 7 days. Source: https://help.webex.com/en-us/article/zqvufbb
- Section `scim-causes`, "**User suddenly inactive.**": only the deletion changes the user name. After an unassignment or a blocked sign-in, the name stays the same, which helps to tell the cases apart. Source: https://help.webex.com/en-us/article/d3p9vfb
- Section `connector-objects`: the case "matched users to be deleted" (same address on both sides, but marked for deletion): a support case if the account must be kept. Source: https://help.webex.com/en-us/article/zqvufbb

No sentence of the chapter was found wrong. No instruction addressed to an AI was noticed in the pages.
