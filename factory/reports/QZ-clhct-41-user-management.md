# QZ-clhct-41-user-management: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/41-user-management.yaml`, 10 questions, objective 4.1.1.

- Types: single 7, multi 2, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Five exhibits.
- The right answer is the longest option in 1 of the 7 `single` questions. Positions: c, a, d, b, a, c, d.
- Check: `npx tsx factory/check-quiz.ts clhct 41-user-management` gives 0 problem, 0 warning.
- The 14 mock-exam questions of 4.1.1 were read, and those of 4.1.2, the ordering question `clhct-2a-dc-order-claim-account`, quiz 12 and the CLCOR stems on SCIM, roles and cloud users. The quiz tests other decisions: urgent user with a directory, invitation, scope of an assignment, leavers with just-in-time creation, effects of a new address, license removed without preservation, accounts ready before the first sign-in, action for each departure, errors in a file, long leave of a synchronized user.

## Pages read

With `curl`, code 200, on `https://help.webex.com/en-us/article/`: `nj34yk2`, `v71ztb`, `nlkiw8e`, `afv3q8`, `ndl247o`, `nikzbgy`, `nceb8tm`, `nqj88gt`, `nsi3kgb`, `nfiu0ed`, `0qse04`. No www.cisco.com page.

## Doubts

1. Question 4: `nj34yk2` says that SCIM follows the users removed from the application. That just-in-time creation doesn't remove leavers comes from its description (account created and updated by the assertion) and from chapter 41.
2. Question 9: one sentence of `nlkiw8e` says that the onboarding fails without a location, another that only the email address is mandatory. The question uses the location only for a user with Calling. The table of `afv3q8` shows a phone number without `+`, while `nlkiw8e` asks for it: the question follows `nlkiw8e`.
3. Question 10: the license of a deactivated user is given in the exhibit, because the pages differ on this subject (report C-clhct-5). `nikzbgy` says that synchronized users who are deactivated in the directory are held indefinitely.
4. The name of the status after a deactivation isn't used anywhere.
5. The exhibits are summaries written for the questions, not Control Hub screens.

## Chapter to complete / correct

Chapter `41-user-management`. No sentence was found wrong. Optional additions:

- Section `before-adding`, row "Assignment deleted later": "Users will also lose any manually assigned licenses if Preserve licenses for existing users is deselected." The chapter doesn't say it for licenses given by hand. https://help.webex.com/en-us/article/ndl247o
- Section `status-removal`: synchronized users who are deactivated in the directory are kept without a time limit, and the delay of 30 to 90 days doesn't apply to them. https://help.webex.com/en-us/article/nikzbgy
- Section `csv`: with Directory Connector, leave the attributes that the directory manages empty in the file. https://help.webex.com/en-us/article/afv3q8

No instruction addressed to an AI was noticed in the pages.
