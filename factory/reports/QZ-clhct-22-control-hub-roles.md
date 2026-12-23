# QZ-clhct-22-control-hub-roles: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/22-control-hub-roles.yaml`, 10 questions.

- Objective: 2.1.3 for the ten questions.
- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 5, 7, 9 and 10.
- The right answer is the longest option in 2 of the 6 `single` questions. Positions: a, d, c, b, d, c.
- Check: `npx tsx factory/check-quiz.ts clhct 22-control-hub-roles` gives 0 problem, 0 warning.
- The mock-exam questions of 2.1.3, the CLCOR questions `clcor-5f-rbac-*` and question 10 of the CLCOR quiz 58 were read first. Nearest neighbours: question 9 and `clcor-5f-rbac-group-role-missing` (there, choose the correction; here, separate a delay from a conflict among four members); question 10 and `clhct-2a-rbac-custom-role-forwarding` (there, the missing permission for one task; here, what a set of permissions covers).

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `fs78p5`, `x7l1qbb`, `760wbi`, `nk1ktdo`. No www.cisco.com page.

## Doubts

1. Question 6: `760wbi` lists "Edit Call recording settings" as a restricted action of the location's Calling page. The question says "of the location", not "of a user".
2. Question 9: the page doesn't say that a support administrator role can be combined with a custom role. The exhibit proves it with Ana's successful test.
3. Question 4: the durations of the temporary access don't decide, and aren't given.
4. Not asked, because the pages don't settle them: the read-only administrator and the audit log; the user and device administrator who assigns the location administrator role; the reason for "leave the group, enter it again".

## Chapter to complete / correct

Chapter `22-control-hub-roles`:

- Section `location-administrator`, table: "Choose agents or members among the users of these locations". Incomplete. This is right for hunt groups, auto attendants, pickup groups and similar features. In a **call queue** or Customer Assist queue, the location administrator can add any user, from other locations too, but can only let the agents of the assigned locations join or unjoin the queue. Source: https://help.webex.com/en-us/article/760wbi
- Same section: "**"I can't add Carla to the call queue."** Carla belongs to Lyon, and the manager administers only Porto. An administrator of both locations, or of the organization, must do it." Wrong for a call queue. Replace the call queue with a **hunt group**. The bank already follows the page (`clhct-2a-rbac-location-admin-agents`). Source: https://help.webex.com/en-us/article/760wbi
- Section `sites-external`, table: "The full administrator has no site role | They have it by default". Add: only an administrator **of the organization**. An external full administrator must receive the site administrator role explicitly and sign in to Control Hub. Source: https://help.webex.com/en-us/article/nk1ktdo
- Section `combinations`: "Add him to the group again." Use a neutral word for Bruno ("Add Bruno to the group again").

No quiz question rests on these sentences. No instruction addressed to an AI was noticed in the pages.
