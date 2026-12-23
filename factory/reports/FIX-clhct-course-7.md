# FIX-clhct-course-7: correction pass, CLHCT chapters 00 and 71 to 74 with their quizzes (2026-12-23)

5 files changed: the four chapters 71 to 74 and one quiz (a reference title). The 40 quiz questions of these chapters were read again; no answer key is wrong. Section markers, ids, objectives, types, difficulty and `status: draft` are unchanged. No bank question had to change.

Checks: `check-cert.ts clhct` 0 problem; `check-quiz.ts clhct` 31 files, 0 problem, 0 warning; `content:validate -- --cert clhct` 0 problem, 0 warning.

`DV/` = `https://developer.webex.com/`; `RO/` = `https://roomos.cisco.com/`; `WX/` = `https://help.webex.com/en-us/article/`.

## Changed files

Corrections:

- `73-messages-meetings-apis.en.md`: "An administrator who omits `hostEmail` receives only the administrator's *own* meetings" was too general. It is now limited to series and scheduled meetings (hosted or invited); with `meetingType=meeting` and `meeting:admin_schedule_read`, a full administrator can list the instances of the organization. DV/meeting/docs/api/v1/meetings/list-meetings
- `74-calling-events-apis.en.md`: the permission for the call history comes with a *custom role*; the older role with the same name works until 31 December 2026. DV/calling/docs/api/v1/reports-detailed-call-history . The trap on `PSTN_NUMBER` now speaks of the trunk *of the dial plan*, because a call to the PSTN can also leave through a premises trunk (`pstnNumber`). DV/calling/docs/api/v1/call-routing/test-call-routing
- `71-portals-macros.en.md`: "regenerate twice" now concerns the *newest* secret; one regeneration is enough for the one before it (section and key point). DV/messaging/docs/integrations
- `71-portals-macros.yaml` (quiz), question 2: reference title "xAPI Reference (Top Level)" replaced by the title of the page, "xAPI". RO/xapi

Additions on which a bank or quiz question relies:

- `71-portals-macros.en.md`: rules of the App Hub review (DV/app-hub/docs/app-hub-submission-process); two types in one product (DV/app-hub/docs/choose-your-app-hub-app-type); no token sent by a customer (DV/app-hub/docs/app-hub-customer-onboarding); support of service apps by operation (DV/admin/docs/service-apps); account for Try It and work that needs a sandbox (DV/admin/docs/developer-sandbox-guide); changelog (DV/docs/api/changelog); *privacy impacting* (DV/app-hub/docs/workspace-integrations); comparison tool (RO/xapi); Read Only and Full Access (DV/devices/docs/devices); no notification with cloud xAPI alone, no fine control for a macro, several devices in the local network (RO/doc/TechDocs/Integrations); one HTTP request at a time (RO/doc/Features/HttpClient); `AllowInsecureHTTPS` set to `True` twice (RO/xapi/Configuration.HttpClient.AllowInsecureHTTPS/); `FeedbackId`, modules, `xapi.doc` (RO/doc/TechDocs/MacroTutorial); `Macros AutoStart` (RO/xapi/Configuration.Macros.AutoStart/)
- `72-api-basics-people.en.md`: `licenses` and `roles` absent from `GET /people?id=` (DV/admin/docs/api/v1/people/list-people); `nickName` (DV/admin/docs/api/v1/people/update-a-person); status `206`, number or extension with a location for a calling licence (DV/admin/docs/api/v1/licenses/assign-licenses-to-users); licences after SCIM (DV/admin/docs/api/v1/people)
- `73-messages-meetings-apis.en.md`: filter on a person in the memberships (DV/messaging/docs/api/v1/memberships/list-memberships); space moved under a team (DV/messaging/docs/api/v1/rooms/update-a-room); team memberships (DV/messaging/docs/api/v1/team-memberships/create-a-team-membership); tab (DV/messaging/docs/api/v1/room-tabs/create-a-room-tab); `<@all>` and `HEAD` (DV/messaging/docs/basics); text beside a card, card usable by every member, one webhook (DV/messaging/docs/buttons-and-cards); `html` removed before an edit (DV/messaging/docs/api/v1/messages/edit-a-message); `sendEmail`, ad-hoc meeting, caller member of the space (DV/meeting/docs/api/v1/meetings/create-a-meeting); invitees (DV/meeting/docs/api/v1/meeting-invitees/create-a-meeting-invitee); future deprecation of `PUT` (DV/meeting/docs/api/v1/meetings/update-a-meeting) and of `GET /recordings` (DV/meeting/docs/api/v1/recordings/list-recordings); new host (DV/meeting/docs/api/v1/meetings/reassign-meetings-to-a-new-host); participants of one date (DV/meeting/docs/api/v1/meeting-participants/list-meeting-participants); `INTERVAL` and `COUNT` explained for quiz question 7
- `74-calling-events-apis.en.md`: `endpointId`, rejection of a ringing call, `divert`, `transfer`, `type=missed` (DV/calling/docs/api/v1/call-controls/ dial, hangup, divert, transfer, list-call-history); `callSourceInfo`, `configurationLevel` (DV/calling/docs/api/v1/call-routing/test-call-routing); reasons sorted by outcome (DV/calling/docs/api/v1/reports-detailed-call-history/get-detailed-call-history); `appId`, `attachmentActions`, `ended` for meetings, state at the time of the event (DV/compliance/docs/compliance-events); `to` absent (DV/admin/docs/api/v1/events/list-events)

Not changed: `00-getting-started.en.md` was compared with these corrections and with the reports FIX-clhct-course-1, -3 and -5; nothing in it becomes wrong. The quizzes of chapters 72, 73 and 74 are unchanged: the rules that were missing behind 71-05, 71-06, 71-09, 73-07, 73-08 and 74-08 are now in the chapters. `factory/profiles/clhct.md`: no outdated trap found for these chapters.

## How the sources were read

All the DV/ and RO/ pages above were fetched again with Playwright (shadow DOM), all 200. `WX/gj962f` (macros in Control Hub, shared mode only) was read in the text copy that Q-clhct-7a saved the same day, not fetched again. No macro was run on a device, and no API request was sent to an organization.

## Not confirmed / left as is

- **`AllowInsecureHTTPS`**: the page of the configuration and the guide write `True`, the page of `HttpClient Post` writes `On` (noted by FIX-clhct-bank-apis). The chapter follows the first two.
- **App name**: the submission page forbids "Webex" in the title without permission, then accepts it at the end. The chapter only says that the name must not *begin* with it.
- **Edit of a card**: the message reference refuses it, the cards guide accepts it for a card without images. The chapter speaks of files only, and gives the deletion as the way to remove a card.
- **Default time zone (73)**: UTC is written in the Meetings guide, not in the field table of Create a Meeting. Unchanged.
- **`actorId` with an integration (74)**: the guide defines `actorId` and `appId`; that `actorId` names the user who authorized the integration follows from the way integrations act.
- **Text of an edited message (74)**: the guide says that `data` shows the resource at the time of the event, without an example of an edit.
- **`Prompt.Response` (71)**: the tutorial says that `FeedbackId` identifies the question when there are several; it doesn't write that the event reports the answers to the questions of other macros.
- Codes for a missing scope, exact effect of an incomplete `PUT`, period of `cdr_feed`: still not stated.
- Optional points left out for length: `423`, `504` and the `errors` object (72), roles of the UI Extensions Editor (71).
- Length (`wc -w`): 71 has 2,648 words, above the guide of 2,200; 72 has about 2,120, 73 about 2,440, 74 about 2,190.
- `course.yaml`: `references` not edited (outside this task); the URLs are in C-clhct-8 and above.

## Priority for the human review

1. Chapter 73, list of meetings for an administrator, and "caller must be a member of the space".
2. Chapter 74, custom role for the call history: the sentence on 31 December 2026 must be removed after this date.
3. Chapter 71, the longest of the four: shorten it if the length matters, and check `AllowInsecureHTTPS` on a device.
4. Chapter 73, `PUT /meetings` and `GET /recordings`: replace the sentences when Webex really deprecates them.

## Access and rules

No www.cisco.com page was necessary. No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
