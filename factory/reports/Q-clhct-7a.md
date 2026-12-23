# Q-clhct-7a — 33 questions, CLHCT domain `apis` (7.1.1 to 7.3.1)

Date: 2026-12-23. Files: `content/clhct/questions/apis/clhct-7a-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 7.1.1 | 4 | Submission to correct, embedded app for selected groups, bot with an integration, supplier that asks for a token |
| 7.1.2 | 4 | Try It with the wrong account, projects that need a sandbox, support of service apps for an operation, changelog |
| 7.1.3 | 4 | Privacy impacting command on a personal device, role of a local account, types of xAPI element, comparison of two releases |
| 7.2.1 | 10 | From the touch to the command, Control Hub and personal mode, `Macros AutoStart`, two questions and `FeedbackId`, simultaneous HTTP requests, self-signed certificate, state lost after a Runtime restart, modules, needs that a macro can't meet, detection of a function |
| 7.3.1 | 11 | `html` before an edit, announcement space, text beside a card, direct messages, memberships of one person, space moved under a team, mention of everybody, type of a file, request for a task, scopes, card already answered |

- Types: single 24, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 17 medium, 8 hard. Exhibits: 14, at most 15 lines.
- Answers of the single questions: a 6, b 6, c 6, d 6. The right answer is the longest option in 7 of 24, by 1 to 11 characters.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-7a-` → `33 files, 0 problem(s)`. The JSON exhibits parse and the macros pass a JavaScript syntax check.
- No macro was run on a device and no request was sent to a real organization. Exhibits (settings, histories, tables of members) were written for the questions.

## Sources read

All with Playwright (shadow DOM) or a plain page read, all 200 except where noted under "Access":

- `developer.webex.com`: App Hub guides (Choose Your App Hub App Type, Submit Your App, Plan Customer Setup and Authorization, Workspace Integrations), Suite Sandbox, Using Webex Service Apps, Personal Access Token, Integrations, Access the API, Changelog, Bots, REST API Basics, Buttons and Cards, Integration Scopes; reference pages of messages, rooms, memberships, teams, team memberships, room tabs and attachment actions.
- `roomos.cisco.com`: xAPI reference and the pages of the elements in the exhibits, Cisco Macro Scripting Tutorial, RoomOS Integrations Explained, User Interface Extensions, HTTP Client, The xAPI, Introduction.
- `help.webex.com`: `y1eqyd` (embedded apps), `igy96e` (integrations), `bbtwoj` (bots), `gj962f` (macros in Control Hub).

## Doubts, to look at in the review

1. **`msg-card-answered-twice`**: the reference of the messages refuses the edit of a message with attachments; the guide of the cards accepts it for cards without images. The stem has a card *with a photo*, which both pages refuse. The right answer (delete the message) doesn't depend on the difference.
2. **`msg-spaces-of-one-employee`**: the page says that a compliance officer can omit `roomId`, for the spaces owned by the organization. It says nothing about a full administrator; the explanation relies on "`roomId` is required". Chapter 73 says that an administrator role doesn't open the spaces of others.
3. **`ros-personal-device-privacy`**: the marks of the four commands are those of the portal today. They can change; the exhibit gives them.
4. **`mac-stopped-after-restart`**: `AutoStart` is `On` by default. The question shows it `Off`, as after the repair procedure of the tutorial.
5. **`mac-self-signed-server`**: the guide writes the value `True` for the configuration `AllowInsecureHTTPS`; the page of `HttpClient Post` says `On`. The question uses `On`, and the value isn't what is tested.
6. **`hub-submission-to-correct`**: these are rules of the App Hub team, which can change. The two errors are explicit on the page (name that begins with "Webex", landing page with authentication).
7. **`dev-projects-for-a-sandbox`**: the list of tasks that need a licensed organization is on the page of the sandbox. Bots in *moderated* spaces are in it, so the stem says "ordinary group space".

Not used, as C-clhct-8 asks: code for a missing scope, success code of a creation, complete list of App Hub types, allow lists that need Pro Pack, App Hub for Government, sizes and limits.

## Closeness with other questions

- `msg-card-answered-twice` and `msg-text-beside-the-card` don't ask which resource reports an answer: that is `clhct-7b-evt-answers-to-cards` (Events API) and chapter 73.
- `msg-smallest-scopes` is near `clcor-5e` on `spark:all`; here the point is that the creator is already a member.
- `hub-supplier-asks-for-token` starts where the `clcor-5e` onboarding of a service app stops.
- `msg-direct-conversation` and `msg-announcement-space` test points that chapter 73 states in a table.

## Chapter to complete / correct

No sentence found wrong. Tested points that are missing (`DV/` = `https://developer.webex.com/`, `RO/` = `https://roomos.cisco.com/`):

- **71**, `app-hub`, "**Publication**: the App Hub team reviews the submission, then lists it.": add what is checked (name that doesn't begin with Webex or Cisco, public landing page, answer to `help`, real contact). `DV/app-hub/docs/app-hub-submission-process`
- **71**, `app-hub`, after the table of types: add that an app can combine two types with separate authorizations, and that the customer never sends a token or a secret to the supplier. `DV/app-hub/docs/app-hub-customer-onboarding`
- **71**, `developer-portal`, "It is a *real* request, with your own token.": add that, for the sandbox, you must sign in to the portal with its administrator account. `DV/admin/docs/developer-sandbox-guide`
- **71**, `developer-portal`, "A test organization in which you are an administrator": add what needs it with a free account (embedded apps, administrator and compliance APIs, bots in moderated spaces). Same page.
- **71**, `developer-portal`, table of tools: add the changelog, `DV/docs/api/changelog`, and the support of service apps shown for each operation, `DV/admin/docs/service-apps`
- **71**, `roomos-portal`, "The page of an element also gives the **products** that support it": add the mark *privacy impacting* (blocked for a workspace integration on a personal device) and the comparison tool. `DV/app-hub/docs/workspace-integrations`, `RO/xapi`
- **71**, `where-code-runs`, "It works only if the setting `HttpClient Mode` is `On`": add one request at a time with `await`, and the two settings for a self-signed certificate. `RO/doc/Features/HttpClient`
- **71**, `where-code-runs`, table: add that a macro has no fine control over the xAPI elements it uses, unlike a workspace integration. `RO/doc/TechDocs/Integrations`
- **71**, `write-a-macro`: add `FeedbackId` for questions, modules (an imported macro needn't be enabled) and `xapi.doc`. `RO/doc/TechDocs/MacroTutorial`
- **71**, `deploy-macros`, table of checks: add `Macros AutoStart`. `RO/xapi/Configuration.Macros.AutoStart/`
- **73**, `create-space`, "| `teamId` | The space belongs to a team | |": add the conditions for an existing space (no team yet, all its moderators in the team). `DV/messaging/docs/api/v1/rooms/update-a-room`
- **73**, `create-space`, "First find its identifier with `GET /memberships?roomId=…`": add that a filter on a person also needs `roomId`, except for a compliance officer. `DV/messaging/docs/api/v1/memberships/list-memberships`
- **73**, `create-space`: add `POST /team/memberships` and `POST /room/tabs`. `DV/messaging/docs/api/v1/room-tabs/create-a-room-tab`
- **73**, `send-message`, "The mention is written *inside* the Markdown.": add `<@all>`, and `HEAD` on the address of a file for its name and type. `DV/messaging/docs/basics`
- **73**, `send-message`, "**Cards.** A card with buttons goes in `attachments`.": add that `text` or `markdown` is required, should offer another way to act and can't contain a mention; every member of the space can use the card until the message is deleted. `DV/messaging/docs/buttons-and-cards`
- **73**, `read-messages`, "`PUT` changes a text.": add that `html` must be removed when the object that was read is sent back with `markdown`. `DV/messaging/docs/api/v1/messages/edit-a-message`

## Access and rules

- `www.cisco.com` wasn't needed: no fetch there. No 401, 403 or 429. Two addresses answered 404 and weren't retried: `developer.webex.com/docs/support` and `/messaging/docs/message-attachments`.
- No instruction addressed to an AI was seen in the pages. No git, no sub-agent, no page saved in the repository.
