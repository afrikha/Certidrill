# QZ-clhct-73-messages-meetings-apis: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/73-messages-meetings-apis.yaml`, 10 questions.

- Objectives: 7.3.1 five (1, 3, 6, 8, 10), 7.3.2 five (2, 4, 5, 7, 9).
- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 7 (JSON body) and 10 (table).
- The right answer is the longest option in 2 of the 6 `single` questions, by one character each time. Positions: a, d, c, b, a, d.
- Check: `npx tsx factory/check-quiz.ts clhct 73-messages-meetings-apis` gives 0 problem, 0 warning.
- Read first: the 11 `clhct-7a-msg-*` and 8 `clhct-7b-mtg-*` questions, `Q-clhct-7a.md`, `Q-clhct-7b.md`, `C-clhct-8.md`, the CLCOR quiz of chapter 57.

## Pages read

`https://developer.webex.com/` with Playwright (shadow DOM), all 200: `messaging/docs/basics`, `buttons-and-cards`, `bots`, `integration-scopes`; the reference of messages (create, list, edit), rooms (create), memberships (create, update), attachment actions (details); `meeting/docs/meetings`; the reference of meetings (create, list, patch, update, delete), invitees (create), participants (list), recordings (list). No www.cisco.com page. No request was run against a real organization.

## Doubts

1. Question 5: the pages for `PATCH` and `PUT` say that the update of a meeting that comes from a calendar connector is blocked, and that an exception can be asked of the support. The question gives the normal behaviour.
2. Question 7: `INTERVAL=2` means every second week by the recurrence standard that the reference names (RFC 2445). The Webex page shows examples but doesn't explain `INTERVAL`.
3. Question 9: the guide says that `spark:all` is required when `roomId` is present, and lists `meeting:schedules_write` for the creation. I read them as both necessary, as the chapter does.
4. Question 6: the page says that bots "must" send `mentionedPeople` to list a group space. The code of the refusal isn't given, so the target says "refused".
5. Neighbours to compare in the review: question 8 and `clhct-7a-msg-card-answered-twice`; question 6 (target 4) and `clhct-7b-evt-answers-to-cards`; question 9 and `clhct-7a-msg-smallest-scopes`; question 4 and `clhct-7b-mtg-dd-which-identifier`.

Not used: figures (size of messages, number of edits, limits per day), default zone, editing of a card, future of `GET /recordings`.

## Chapter to complete / correct

Chapter `73-messages-meetings-apis`:

- Section `meeting-types`, "An administrator who omits `hostEmail` receives only the administrator's *own* meetings.": too general. The reference says that a full administrator can list all the ended and ongoing instances of the organization with `meetingType=meeting` and the scope `meeting:admin_schedule_read`. The sentence remains right for series and scheduled meetings. Source: https://developer.webex.com/meeting/docs/api/v1/meetings/list-meetings
- Section `change-meeting`, "`PATCH /meetings/{meetingId}` sends only the fields that change. It is the recommended method.": add that `PUT` will be deprecated. Source: https://developer.webex.com/meeting/docs/api/v1/meetings/update-a-meeting
- Section `after-meeting`, "`GET /recordings?meetingId=…`": add that this request will be deprecated and that the page recommends "Query Recordings". Source: https://developer.webex.com/meeting/docs/api/v1/recordings/list-recordings
- Section `schedule-meeting`: optional, explain `INTERVAL` and `COUNT` in one sentence, because the example uses them.
- Section `send-message`, the paragraph on the answers to a card: add that one webhook on `attachmentActions` covers all the cards of the application, without a filter, and that it must exist before the card is sent. Source: https://developer.webex.com/messaging/docs/buttons-and-cards
- The points of `Q-clhct-7a.md` and `Q-clhct-7b.md` for this chapter remain valid.

No instruction addressed to an AI was noticed in the pages.
