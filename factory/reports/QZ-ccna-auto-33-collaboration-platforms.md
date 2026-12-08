# QZ-ccna-auto-33-collaboration-platforms: report

File: `content/ccna-auto/quizzes/33-collaboration-platforms.yaml`, 10 questions (`ccnaauto-qz-33-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-auto 33-collaboration-platforms` gives 0 problems and 0 warnings, both before and after the reread.

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.9.2 | 1 | single | A space in the app is `/rooms`, not `/workspaces`, `/teams` or `/memberships` |
| 2 | 3.4.1 | 1 | single | Edit API Access is granted per workspace, so every device in it gets the same rights |
| 3 | 3.9.2 | 2 | single | Create a team space with `teamId` in `POST /rooms` |
| 4 | 3.9.2 | 2 | single | `409` on a duplicate membership means "already a member", so the script continues (not `429` or `401`) |
| 5 | 3.4.1 | 2 | single | Device Configurations PATCH needs `Content-Type: application/json-patch+json` |
| 6 | 3.9.2 | 3 | multi | Edit a Message: re-sending the object from `GET` with `html` fails. Fix: delete `html`, or send only `roomId` and `markdown` |
| 7 | 3.4.1 | 3 | dragdrop | xStatus → GET `xapi/status`, xCommand → POST `xapi/command`, configuration → PATCH `replace`, back to factory default → PATCH `remove`. Distractors: `default` source not editable, GET configuration ≠ current status |
| 8 | 3.4.1 | 3 | ordering | Bot xAPI setup: create the bot, grant workspace access in Control Hub, list devices whose `permissions` contain `xapi`, then POST the command |
| 9 | 3.4.1 | 3 | multi | Least-privilege AXL: Standard AXL API Users + Standard AXL Read Only API Access (read-only covers `executeSQLQuery`) |
| 10 | 3.9.2 | 3 | multi | A locked space makes its creator a moderator, and a message containing a file cannot be edited. Distractors: team spaces cannot move, announcement mode can be set at creation, a mention is not a 1:1 message |

Formats in positions 6–10: multi, dragdrop, ordering. Before writing, I read every mock-exam question for 3.4.1 and 3.9.2, plus the Webex questions of objectives 2.x (direct message, `mentionedPeople`, paging, `429`, webhooks, `423`/`410`). The quiz avoids the decisions they test, and the bank has no question on `409`, JSON Patch, `teamId`, Edit a Message or the read-only AXL roles.

## Sources (fetched on 2026-12-08)

- developer.webex.com, read with curl because the pages render with JavaScript; the HTML embeds the docs Markdown and the OpenAPI spec:
  - List Messages
  - REST API Basics: pagination, rate limits, status codes (including the `409` example "a person may not be added to a room more than once"), mentions syntax, attachments
  - Create a Message: request schema, 7439-byte limit
  - Create a Membership: all Memberships operations
  - Create a Room: all Rooms operations, `teamId`, the `isLocked` creator rule, announcement mode only when locked, team rooms cannot be moved
  - Edit a Message: `roomId` required, at most 10 edits, no edits of messages with files or attachments (`400`), delete `html` when re-sending a Markdown message
  - Receive and verify webhooks
  - Devices overview: bot vs integration, workspace authorization, `permissions`/`xapi`, JSON Patch `replace`/`remove` and `application/json-patch+json`, configurations while offline, xStatus/xCommand REST recipes, the terminal-notation examples `xConfiguration Audio DefaultVolume: 10`, `xCommand Audio Volume Increase Steps: 5`, `xStatus Audio Volume`, and `default` sources never editable
- www.cisco.com: Unified CM 15 Administration Guide, "Manage User Access" (standard roles table: Standard AXL API Access, Standard AXL API Users, Standard AXL Read Only API Access with list/get/`executeSQLQuery`, Standard CCM Admin Users, Standard CCM End Users). I also read tech note 220406 (AXL with Unity Connection), but no question cites it.
- Reference titles follow the bank's convention: the documentation titles found in the page data (for example "Create a Room", "Devices | Overview"), not the generic browser title "Webex Messaging | Webex for Developers".

## Doubts and unverified points

1. **Facts the chapter does not teach (positions 6 and 10).** The chapter lists `PUT /messages/{messageId}` with no notes. Q6 (the `html` attribute) and Q10 (no edits of messages with files, the creator of a locked space becomes a moderator, team spaces cannot be moved) rely on the Webex API reference. These facts fall within objective 3.9.2 ("manage messages"), but the brief prefers facts the chapter teaches. Suggestion for the chapter writer: add a row or callout on Edit a Message (`roomId` required, at most 10 edits, messages with files or cards cannot be edited, delete `html` when re-sending the GET object), the `isLocked` creator rule, and "announcement mode requires a locked space". Q7 also uses "the `default` source is never editable", but only in a distractor's explanation.
2. **The rejection codes in Q5 and Q6 are not stated.** The docs say `application/json-patch+json` is required, and that a body with `markdown` must not contain `html`, but they do not give the status code for these mistakes. The stems therefore only say "rejected".
3. **Q10, announcement mode at creation.** Create a Room accepts `isAnnouncementOnly`, and its description says a space "can only be put into announcement mode when it is locked". The question assumes that `isLocked: true` in the same `POST` meets this condition, as the API example with both fields suggests. I did not test it against the live API.
4. **Q9, the two-role combination.** The Release 15 table defines Standard AXL API Users as "grants login rights to execute AXL APIs" and Standard AXL Read Only API Access as "execute AXL read only APIs (list APIs, get APIs, executeSQLQuery API)". The answer pairs them, as the chapter does. That the read-only role alone is not enough is inferred from the role descriptions, not stated outright.
5. **developer.cisco.com is not readable** (HTTP 404 for the AXL and UDS docs), so no question depends on UDS paths, the AXL `SOAPAction` header or the AXL toolkit. A search summary says UDS supports PUT to change user data such as speed dials, but no fetched page confirms the chapter's line "change that user's own settings", so no question uses it.
6. **Chapter remarks (not edited):**
   - The chapter gives `PUT /memberships/{membershipId}` with `isModerator` only. The OpenAPI spec of Update a Membership lists both `isModerator` and `isRoomHidden` as required. That may be a spec artefact, but the chapter could mention `isRoomHidden`.
   - The status-code list says creations return `200`. That is correct for rooms, memberships and messages, but REST API Basics also lists `201` and `202` for other Webex APIs.
   - The chapter does not mention that bots can reach only devices of their creator's organization; integrations are the way to reach several organizations.
7. **Exhibit values are illustrative**: room, team, device and message IDs are Base64-looking strings, `PLAN_URL`, `NETOPS_TEAM_ID`.
