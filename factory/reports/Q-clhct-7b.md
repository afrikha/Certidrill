# Q-clhct-7b — 35 questions, CLHCT domain `apis` (7.3.2 to 7.3.5)

Date: 2026-12-23. Files: `content/clhct/questions/apis/clhct-7b-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 7.3.2 | 8 | Some invitees without email, exceptions of a series, new host, ad-hoc meeting, missing time zone, ID of series / occurrence / instance, participants of one date, meeting attached to a space |
| 7.3.3 | 9 | Routing test (reason of a refusal, class of the caller), one device for a dial, hang up / divert / transfer, host and period of the call history, dial plan, service app and workspace, missed calls of a user |
| 7.3.4 | 10 | Extension and routing prefix, 206, GET-change-PUT, body of a calling user, search by name, licenses in a list, values that a PUT can't change, `loginEnabled`, licenses after SCIM, page smaller than `max` |
| 7.3.5 | 8 | `actorId` and `data`, `appId`, role and scope, `to` in the future, type `ended`, `attachmentActions`, needs that fit, state at the time of the event |

- Types: single 26, multi 6, dragdrop 2, ordering 1. Difficulty: 9 easy, 17 medium, 9 hard. Exhibits: 15.
- Answers of the single questions: a 6, b 7, c 7, d 6. The right answer is the longest option in 6 of 26 (two of them are ties).
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-7b-` → `35 files, 0 problem(s)`. All JSON exhibits parse.
- No request was run against a real organization. The exhibits are shortened, and the logs and `text` requests are summaries written for the questions.

## Sources read

`developer.webex.com` only, with Playwright (shadow DOM), all 200: Create / List / Patch / Delete a Meeting, Reassign Meetings to a New Host, Create a Meeting Invitee, List Meeting Participants, List Recordings, Webex Meetings Overview; Call Controls (Dial, List Calls, Hangup, Divert, Transfer, List Call History), Call Controls Members, Dial by Member ID, Test Call Routing, Read the List of Trunks, Create a Dial Plan, Detailed Call History (overview and operation), List Locations; People (overview and six operations), Licenses (two operations), Events (overview and two operations), Events & Archiving, List Admin Audit Events, REST API Basics, Using Webex Service Apps.

## Doubts, to look at in the review

1. **`mtg-hour-without-zone`**: UTC as the default time zone is written in the Meetings guide (rules for an update), not in the field table of Create a Meeting. Same doubt as C-clhct-8.
2. **`mtg-space-meeting-refused`**: the page says that the call fails when the caller isn't a member of the space, even with `hostEmail`. The field table adds that `hostEmail` is ignored when `roomId` is given. The question asks only for the cause of the failure.
3. **`evt-text-before-the-edit`**: the guide says that `data` represents the resource "at the time the event took place". It gives no example with an edited message.
4. **`evt-message-from-an-app`**: the page defines `actorId` (person) and `appId` (integration or bot). That an integration acts for the user who authorized it comes from the integrations guide and chapter 71. The stem says that `A-PLANNER` is an integration.
5. **`evt-meetings-list-empty`**: the reference lists four types for all the resources; the table of the guide gives only `ended` for meetings.
6. **`ppl-licenses-not-in-list`**: the page says that `licenses` and `roles` aren't shown with `GET /people?id=`. The question uses this filter only.
7. **`evt-end-in-the-future`**: the page says that `to` can't be in the future, but not which code is returned. The stem says "refused".

Not used, as C-clhct-8 asks: code for a missing scope, code of a creation, exact damage of a partial `PUT`, longest period and age of the call records, future of `GET /recordings`, limits.

## Closeness with other questions

- `call-ring-one-device` starts where `clcor-5e-cap-click-to-dial` stops (all the devices ring).
- `ppl-page-smaller-than-asked` tests a page smaller than `max`; `clcor-5e-type-empty-page` tests an empty page.
- `call-history-wrong-host` tests the host; `clcor-5e-type-cdr-region` tests the region.
- `evt-two-conditions-for-token` is near `clcor-5e-auth-compliance-service-app` (role missing at the authorization of a service app).
- `clhct-7a-` had no file yet when this batch was finished: compare it with `evt-answers-to-cards` if it asks about `attachmentActions` (webhook).

## Chapter to complete / correct

No sentence found wrong. Tested points that are missing (`DV/` = `https://developer.webex.com/`):

- **73**, `schedule-meeting`, "`sendEmail` | `true` by default: a test really sends invitations": add that the value applies to all the invitees; to spare a few people, add them later with `POST /meetingInvitees` and `sendEmail` set to `false`. `DV/meeting/docs/api/v1/meetings/create-a-meeting`
- **73**, `schedule-meeting`, "It sends no email, and you can't change it later with the API.": add that an ad-hoc meeting must be created each time, its number must not be kept. For any meeting with a `roomId`, the caller must be a member of the space, even with administrator scopes. Same page.
- **73**, `change-meeting`: add the change of host, `POST /meetings/reassignHost`: identifiers of series only, new host qualified on the site. `DV/meeting/docs/api/v1/meetings/reassign-meetings-to-a-new-host`
- **73**, `after-meeting`, "With the identifier of a series, the list of participants shows only the last instance": add `meetingStartTimeFrom` and `meetingStartTimeTo` to reach another date. `DV/meeting/docs/api/v1/meeting-participants/list-meeting-participants`
- **74**, `call-control`, table of actions: add `endpointId` (one device rings), `divert` (ringing call, voicemail) and `transfer` (two calls, or one call and a destination that must answer). `DV/calling/docs/api/v1/call-controls/transfer`, `…/divert`, `…/dial`
- **74**, `test-routing`, "`originatorNumber` gives the number of the caller": add that only then the answer contains `callSourceInfo`; add `configurationLevel` in `appliedServices`. `DV/calling/docs/api/v1/call-routing/test-call-routing`
- **72**, `people-read`, "They are complete when you read **one** person": add that `GET /people?id=` doesn't show them. `DV/admin/docs/api/v1/people/list-people`
- **72**, `people-update`, table: add `nickName`, set to the first name at each update. `DV/admin/docs/api/v1/people/update-a-person`
- **72**, `people-update`, "`PATCH /licenses/users` adds or removes a licence": add the status `206` (some licenses not assigned, compare the lists), and that it is the recommended way after a creation with SCIM 2.0. `DV/admin/docs/api/v1/licenses/assign-licenses-to-users`, `DV/admin/docs/api/v1/people`
- **74**, `events-api`: add `appId` (action of an integration or bot), `attachmentActions`, and the type `ended` as the only one for meetings; `data` shows the resource at the time of the event. `DV/compliance/docs/compliance-events`

## Access and rules

- `www.cisco.com` wasn't needed: no fetch there. No 401, 403 or 429. One address (`/admin/docs/compliance-events`) answered 404; the guide is under `/compliance/docs/`.
- No instruction addressed to an AI was seen in the pages. No git, no sub-agent, no page saved in the repository.
