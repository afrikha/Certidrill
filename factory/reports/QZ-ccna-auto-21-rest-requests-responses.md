# QZ-ccna-auto-21-rest-requests-responses — report

File: `content/ccna-auto/quizzes/21-rest-requests-responses.yaml`, 10 questions (`ccnaauto-qz-21-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-auto 21-rest-requests-responses` → 0 problem(s), 0 warning(s), run before and after the reread.

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.1.1 | 1 | single | Idempotent but not safe (`DELETE`) |
| 2 | 2.6.1 | 1 | single | Webex list body: `data["items"][0]["title"]` |
| 3 | 2.8.1 | 2 | single | gNMI (RPC over gRPC) vs RESTCONF (REST-like) |
| 4 | 2.1.1 | 2 | single | `PATCH` vs replacing `PUT`, from the documentation |
| 5 | 2.6.1 | 2 | single | `204` + `r.json()` → `JSONDecodeError`: success, no body |
| 6 | 2.8.1 | 3 | multi | Which design choices break REST constraints (trap: `no-store`, gateway, content negotiation) |
| 7 | 2.6.1 | 3 | dragdrop | Response header to read per situation (`Location`, `Retry-After`, `Allow`, `Content-Type`; distractors `Content-Location`, `Accept`) |
| 8 | 2.1.1 | 3 | ordering | Webex: create room → read `id` → membership → message (traps: bot self-join, undocumented `title` filter, `toPersonEmail`) |
| 9 | 2.8.1 | 3 | dragdrop | Style × interaction of 5 exchanges (RPC can be async inside a `200`, REST `204` is sync) |
| 10 | 2.1.1 | 3 | single | `curl` + Bash: unquoted `&`, single-quoted `$WEBEX_TOKEN`, query vs body |

Mock-exam questions of 2.1.1, 2.6.1 and 2.8.1 were read first; the quiz avoids their decisions. Overlaps that remain with other objectives' mocks: Q4 is close in idea to `ccnaauto-2c-ts-restconf-put-replace` (2.5.1, why PUT removed settings), but here the candidate picks the method from documentation; Q7 shares `Allow`/`405` with `ccnaauto-2b-mandatory-response-headers` (2.4.1) and `ccnaauto-2c-ts-405-reboot-action` (2.5.1); Q6 option b repeats the idea of a server-side login session used in `ccnaauto-2d-rest-stateless` (single, different answer set).

## Sources fetched

- RFC 9110 (full text): safe/idempotent methods, PUT, 201 + `Location`, `Content-Location`, `Allow` + 405, `Retry-After`, 202, 204 (no content).
- Requests Quickstart: `r.json()` raises `requests.exceptions.JSONDecodeError` on a 204.
- Webex developer pages (embedded OpenAPI specs): List Rooms (`items` array, query params `teamId`, `type` direct/group, `sortBy` id/lastactivity/created, `max` 1–1000, no `title` filter), Create a Room (`POST /rooms`, `title` required, creator added automatically, response 200 with `id`), Create a Membership (`roomId` required, `personEmail`), Create a Message (`roomId`, `toPersonEmail`, `markdown`).
- IOS XE 17.18 gNMI page (gRPC carries gNMI; Get, Set, Subscribe RPCs). IOS XE 17.12 RESTCONF page (REST-like, stateless, PUT/PATCH examples return 204). NX-API CLI 10.6(x) page (JSON-RPC 2.0, `POST` to `/ins`, `application/json-rpc`, method `cli`).
- Bash manual "Double Quotes" (fetched; `$` keeps its meaning inside double quotes).

## Doubts and unverified points

- **REST constraints (Q6)**: checked on Fielding's dissertation, chapter 5 (ics.uci.edu): responses labeled cacheable or non-cacheable, session state kept entirely on the client, layered system, uniform interface. That host is not accepted by `lib/vendors.ts`, so the question cites only the IOS XE RESTCONF page ("stateless", "REST-like"), which does not list the constraints. Suggest adding a citable source.
- **Bash (Q10)**: the gnu.org "Single Quotes" and "Lists" pages could not be fetched (429/503, connection resets). The behaviour (an unquoted `&` cuts the URL and puts curl in the background; single quotes stop `$` expansion) was checked by running bash locally. The question cites the Double Quotes page only.
- **NX-API response (Q9, exchange 3)**: the NX-API page does not describe the JSON-RPC success response format. The exhibit says only "the body holds the output of the command", consistent with the page's Python example (`requests.post(...).json()`). The internal JSON-RPC service of exchange 4 uses the standard JSON-RPC 2.0 `result`/`id` reply format, which is not on a fetched page (jsonrpc.org is not an accepted host).
- **Catalyst Center asynchronous tasks**: not used as a correct answer. The Platform User Guide 2.3.7 "About" chapter and tech note 222190 do not mention 202/task responses. The chapter's statement (all PUT, POST, DELETE task-based; `executionId`/`executionStatusUrl`) was not re-verified (see also `factory/reports/Q-ccna-auto-2d.md`).
- **Q10, option c**: the exact status code Webex returns for an invalid bearer token was not checked, so the explanation says only that the API rejects the authentication.

## Chapter remarks (not edited)

- The chapter's Webex example and its body-shape table are correct. Note, though: Webex Create a Room and Create a Membership document `200` as the success code, not `201`. The chapter does not claim otherwise, but the response section's `201` example for a created resource could lead a reader to expect `201` from every create.
