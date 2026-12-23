# C-clhct-8 — course chapters 71 to 74 (portals, macros, Webex APIs)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `71-portals-macros.en.md` | 7.1.1, 7.1.2, 7.1.3, 7.2.1 | 2,186 |
| `72-api-basics-people.en.md` | 7.3.4 | 2,038 |
| `73-messages-meetings-apis.en.md` | 7.3.1, 7.3.2 | 2,004 |
| `74-calling-events-apis.en.md` | 7.3.3, 7.3.5 | 1,984 |

Check: `npx tsx factory/check-cert.ts clhct 71-portals-macros 72-api-basics-people 73-messages-meetings-apis 74-calling-events-apis` → 0 problem. All JSON bodies parse, and `node --check` accepts the two macros. The macros and the API requests were **not** run: no device and no organization here.

Code fences: `text` for HTTP requests and macros, `json`, `bash`, as the header of `course.yaml` says (the task file names `http` and `javascript`).

## Pages read (references for `course.yaml`, not edited here)

`DV/` = `https://developer.webex.com/`, `RO/` = `https://roomos.cisco.com/`, `WX/` = `https://help.webex.com/en-us/article/`. The request tables were read with Playwright (shadow DOM).

| Chapter | Title | URL |
|---|---|---|
| 71 | Webex App Hub | `https://apphub.webex.com/` |
| 71 | Choose Your App Hub App Type; Submit Your App; Plan Customer Setup and Authorization | `DV/app-hub/docs/choose-your-app-hub-app-type`, `…/app-hub-submission-process`, `…/app-hub-customer-onboarding` |
| 71 | Workspace Integrations; Devices guide | `DV/app-hub/docs/workspace-integrations`, `DV/devices/docs/devices` |
| 71 | Integrations, bots and embedded apps in Control Hub | `WX/igy96e`, `WX/bbtwoj`, `WX/y1eqyd` |
| 71 | Macros in Control Hub | `WX/gj962f` |
| 71 | Macro introduction, macro tutorial, integration types, HttpClient | `RO/doc/TechDocs/MacroIntroduction`, `RO/doc/TechDocs/MacroTutorial`, `RO/doc/TechDocs/Integrations`, `RO/doc/Features/HttpClient` |
| 71 | xAPI elements used | `RO/xapi/Command.Dial/`, `…/Command.Audio.Volume.Set/`, `…/Status.Audio.Volume/`, `…/Event.UserInterface.Extensions.Panel.Clicked/`, `…/Configuration.HttpClient.Mode/`, `…/Configuration.Macros.Mode/` |
| 72 | REST API basics (paging, errors, rate limits) | `DV/messaging/docs/basics` |
| 72 | People: list, create, update, delete, own details | `DV/admin/docs/api/v1/people/…` |
| 72 | Licenses: list, assign to users | `DV/admin/docs/api/v1/licenses/list-licenses`, `…/assign-licenses-to-users` |
| 73 | Messages, rooms, memberships, attachment actions | `DV/messaging/docs/api/v1/…` |
| 73 | Buttons and Cards; Bots | `DV/messaging/docs/buttons-and-cards`, `DV/messaging/docs/bots` |
| 73 | Meetings guide; meetings, invitees, participants, recordings | `DV/meeting/docs/meetings`, `DV/meeting/docs/api/v1/…` |
| 74 | Call Controls; Call Controls Members | `DV/calling/docs/api/v1/call-controls/…`, `DV/calling/docs/api/v1/call-controls-members/dial-by-member-id` |
| 74 | Call Routing: test, trunks, create a dial plan | `DV/calling/docs/api/v1/call-routing/…` |
| 74 | Reports: Detailed Call History | `DV/calling/docs/api/v1/reports-detailed-call-history/get-detailed-call-history` |
| 74 | List Events; Events and archiving guide | `DV/admin/docs/api/v1/events/list-events` (guide reread from the copy saved by C-clcor-9) |

## Doubts (no question may depend on them)

**Portals and macros (71)**
- MacroTutorial still says that a macro can't exchange data with the outside. The HttpClient page, MacroIntroduction and the xAPI reference show that it can. The chapter follows them: a macro can *call out* when `HttpClient Mode` is On, and can't *receive* a webhook.
- Tutorial code sometimes uses `Audio.Volume({ Level })`. The reference gives `Audio.Volume.Set`, used in the chapter.
- Path parameter of the cloud command: `{commandName}` in the reference, `{commandKey}` in a guide. Don't ask its name.
- The list of App Hub types changes often (agentic apps, playbooks). No question on a complete list.
- Allow lists and exceptions for bots and integrations need a paid option (Pro Pack). The chapter doesn't say it. If a stem uses an allow list, it must state that the option is available.
- App Hub isn't supported for Webex for Government: left out.

**API basics and people (72)**
- `401` or `403` for a missing scope: the pages give only the general meaning of the codes. Never ask which code a missing *scope* gives. The advice "401, look at the token; 403, look at the rights" is reasoned from these definitions.
- That a `PUT` without `licenses` really removes them isn't written. The page says that all details are expected. Ask for the method (GET, change, PUT), not for the exact damage.
- Success code of a creation (`200` or `201`) differs between operations. Don't ask it.
- Second creation of the same address: the exact error isn't documented on the page.

**Messages and meetings (73)**
- Editing a card: the reference refuses to edit messages with files or attachments (`400`), the Buttons and Cards guide says that a card without image can be edited. The chapter speaks only of files.
- Default values of an ad-hoc meeting (`joinBeforeHostMinutes`) differ on the same page. Not used.
- `GET /recordings` is announced as replaced later by a query request. Don't ask which one is recommended.
- Default time zone UTC: stated by the Meetings guide, not by the field table. The one hour shift in the case is a calculation from it.

**Calling and events (74)**
- Period of `cdr_feed`: 30 days in 12 hour parts on the overview, 5 minutes to 48 hours on the operation page. No question on it.
- The permission for call history has a new name and an older role with the same name is obsolete after 2026-12-31. Chapter 22 says "Detailed Call History API access", chapter 74 the full name of the API page.
- The exact code received without this permission isn't documented. The chapter says "refused".
- Event types: the reference lists created, updated, deleted, ended. The guide also shows "read" for file downloads. Don't ask for the complete list.

Figures never to ask: size of a file or message, number of edits, maximum page sizes, rate limits, age of the events.

## Notes for question writers

- Safe decisions: which portal; who authorizes; macro, cloud xAPI or workspace integration; whose token; scope and role; empty page with `next`; `Retry-After`; GET before PUT; 409 on a membership; `attachmentActions`; `mentionedPeople=me`; series, scheduled meeting, instance; `hostEmail`; `PEOPLE` or `TRUNK` as the source of a routing test; `isRejected`; region `451`; `data.id` of an event; events, webhook or audit.
- CLCOR 57 owns webhooks and the OAuth exchange. Don't repeat its questions.

## Chapter to complete / correct

Nothing known in chapters 71 to 74.

## Access and rules

- No www.cisco.com page was necessary. No refusal (401, 403, 429) and no robot check. Six guessed addresses on developer.webex.com answered 404 and weren't tried again.
- No instruction addressed to an AI was noticed in the pages. No git command. No page saved in the repository.
