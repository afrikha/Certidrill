# QZ-clcor-57-webex-apis-webhooks — end-of-chapter quiz (2026-12-23)

File: `content/clcor/quizzes/57-webex-apis-webhooks.yaml`, 10 questions, English only, draft. World: Webex cloud APIs (question 1 compares them with Unified CM on premises).

- Objectives: 5.7.1 ×2 (1, 4), 5.7.2 ×3 (2, 7, 8), 5.7.3 ×5 (3, 5, 6, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 ×5.
- Types: 6 single, 2 multi, 1 ordering, 1 dragdrop. Right answers of the single questions: a 1, b 2, c 1, d 2. The right answer shares the longest length once (question 3).
- Check: `npx tsx factory/check-quiz.ts clcor 57-webex-apis-webhooks` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-23)

`https://developer.webex.com/`, with `curl`, all answered 200: `messaging/docs/basics`, `messaging/docs/bots`, `admin/docs/authentication`, `admin/docs/integrations`, `admin/docs/integration-scopes`, `admin/docs/service-apps`, `admin/docs/getting-your-personal-access-token`, `admin/docs/register-and-manage-webhooks`, `admin/docs/receive-and-verify-webhooks`, `admin/docs/webhook-event-reference`, `calling/docs/api/v1/call-controls`, `calling/docs/call-control`. The browser title of a guide is only the name of its section, so the references use the title of the article, as the bank does. `www.cisco.com` was not needed. No refusal. No instruction addressed to an AI in the text read.

## Doubts

1. Question 3: the page says that the API supports "3rd Party Call Control only". That the voice stays on the user's phone is the meaning of this term and what the chapter teaches; the page has no sentence on the voice.
2. Question 5: the page says that `ownedBy` must be `org` with a filter on `hostEmail`. It doesn't give the text of the error, so the stem says only that Webex refuses.
3. Question 7: for an integration whose user leaves, Cisco writes "may break". The stem deletes the account and asks which programs need another identity, not when they stop.
4. Question 8: the wrong `targetOrgId` works because the software company also authorized the app in its own organization (in the stem). The page only warns not to use the top-level `orgId`.
5. Question 9: the stem states that the administrator can't see Paul's recordings as a user. Without this sentence, W4 would be debatable.
6. Question 10: Cisco publishes no number of failures that disables a webhook. The status is given in the exhibit, and the log is called an extract.

## Chapter to complete / correct

`57-webex-apis-webhooks`: nothing wrong found on the points tested. To complete:

- Section `receive`, line "Events stopped after an employee left | The webhook was created by this user": Webex disables the webhook automatically. The page makes no exception for `ownedBy` with the value `org`. Source: https://developer.webex.com/admin/docs/register-and-manage-webhooks
- Section `webhooks`, "`filter` narrows the events": a filter on `hostEmail` requires `ownedBy` with the value `org`. The sentence suggests it without saying it. Same source.
- Section `webhooks`, table, `recordings` `deleted`: only a permanent deletion is announced, not a move to the trash. Source: https://developer.webex.com/admin/docs/webhook-event-reference
- Section `oauth`, service app: one pair of tokens per customer organization; the organization that authorized the app is in `data.authorizerOrgId`, not in `orgId`. Source: https://developer.webex.com/admin/docs/service-apps
- Section `receive`, "No event at all": some events of call queues and agents also need an interest registration, which expires. Source: https://developer.webex.com/calling/docs/call-control
- The additions of `Q-clcor-5e.md` remain valid.
