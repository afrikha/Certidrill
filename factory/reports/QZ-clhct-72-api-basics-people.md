# QZ-clhct-72-api-basics-people: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/72-api-basics-people.yaml`, 10 questions.

- Objective: 7.3.4 (the only one of the chapter), ten questions.
- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 7, 9 and 10.
- The right answer is the longest option in 2 of the 6 `single` questions. Positions: b, d, a, c, b, c.
- Check: `npx tsx factory/check-quiz.ts clhct 72-api-basics-people` gives 0 problem, 0 warning.
- Read first: the 10 mock-exam questions of 7.3.4, the CLCOR questions of 5.7.x and the CLCOR quiz of chapter 57.

## Pages read

`https://developer.webex.com/` with Playwright (shadow DOM), all 200: `messaging/docs/basics`, `messaging/docs/integration-scopes`, `admin/docs/api/v1/people` and its operations (list, create, details, update, delete, own details), `admin/docs/api/v1/licenses/assign-licenses-to-users`, `admin/docs/service-apps`. No www.cisco.com page. No request was run against a real organization.

## Doubts

1. Questions 4 and 5: the pages say that a person without an administrator role must give `email` or `displayName`, and that an administrative scope gives no administrative function to a person without the role. They don't give the status code, so the stems say "refused".
2. Question 3: the reference shows that the answer of `GET /people` is a list in `items`. That an empty list has the status `200` comes from the general meaning of the codes and from the chapter.
3. Question 6: "`401`: look at the token, `403`: look at the rights" is reasoned from the definitions of the codes (see C-clhct-8). Each target gives the evidence that decides (expired token, same token that still reads). No missing scope is attributed to a code.
4. Question 7: the exact effect of an incomplete `PUT` isn't documented. The question asks for the documented method only.
5. Question 8: the order "identifiers after the search" is imposed by the stem.
6. Neighbours to compare in the review: question 7 and `clhct-7b-ppl-ord-change-department`; question 8 and `clhct-7b-ppl-partial-license-answer`; question 9 and `clcor-5e-auth-spark-all`.

## Chapter to complete / correct

Chapter `72-api-basics-people`:

- Section `people-update`, "`PATCH /licenses/users` adds or removes a licence for an existing user": add that a calling licence needs `phoneNumber` or `extension` in `properties`, and `locationId` when there is no `phoneNumber`. Source: https://developer.webex.com/admin/docs/api/v1/licenses/assign-licenses-to-users
- Section `status-codes`: optional, add `423` (file being scanned, with `Retry-After`) and `504` (reduce `max`). Source: https://developer.webex.com/messaging/docs/basics
- Section `paging`: optional, add that an item which can't be retrieved stays in the list with an `errors` object, while the status is `200`. Same source.
- The points of `factory/reports/Q-clhct-7b.md` remain valid.

No sentence was found wrong. No instruction addressed to an AI was noticed in the pages.
