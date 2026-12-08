# QZ-ccna-auto-23-python-requests-webhooks — report

File written: `content/ccna-auto/quizzes/23-python-requests-webhooks.yaml`. It has 10 questions, `ccnaauto-qz-23-01` to `-10`, in English only, all `status: draft`.

Check: `npx tsx factory/check-quiz.ts ccna-auto 23-python-requests-webhooks` gave 0 problem(s) and 0 warning(s) on the first run. I reread the quiz as a candidate, made four fixes and ran the check again: same result.

## Plan

| # | Obj. | Diff. | Type | What it tests |
|---|---|---|---|---|
| 1 | 2.9.1 | 1 | single | `ModuleNotFoundError` means `requests` is a third-party package, so install it with `python3 -m pip install requests`. Traps: `urllib.requests`, `venv`, `PYTHONPATH` |
| 2 | 2.2.1 | 1 | single | Completion-callback pattern for a two-hour asynchronous job (`202`). Traps: polling, a long timeout, a Session "push" |
| 3 | 2.9.1 | 2 | single | Webex Create a Message answers `200`, not `201`, so `if r.status_code == 201` logs every success as a failure |
| 4 | 2.3.1 | 2 | single | Payload limit and rate limit together: 2,400 ports / 200 = 12 requests, paced at five per second. Traps: gzip, 2,400 single-port calls, 12 parallel calls |
| 5 | 2.3.1 | 2 | single | The chapter's `get_with_retry` when every attempt gets `429`: `raise_for_status()` raises `HTTPError` after the fifth attempt |
| 6 | 2.2.1 | 3 | dragdrop | Matching projects to patterns: alerting/ticketing, event-driven automation, ChatOps, and periodic sampling = polling. Completion callback is a distractor |
| 7 | 2.2.1 | 3 | ordering | Webex bot runtime flow with a durable queue: POST, HMAC check on raw body, enqueue + 2xx, GET message by `data.id`, POST reply. Traps: `data.text`, header compared with the secret |
| 8 | 2.9.1 | 3 | single | A silent server after the connection opens raises `ReadTimeout`, which is a `Timeout` but not a `ConnectionError`. The `except` order decides the output |
| 9 | 2.9.1 | 3 | multi | Registering a Webex webhook: `json=body`, or `data=json.dumps(body)` with an explicit Content-Type. Traps: `data=dict` is form-encoded, `params=` puts the fields in the query string, `auth=("Bearer", token)` sends Basic |
| 10 | 2.3.1 | 3 | multi (3 of 6) | Pagination loop with a `429` handler. True: retries the same page, ends on the last page through `r.links`, no duplicate `perPage`. False: missing Retry-After (KeyError), the five-attempt limit, 404 skipped |

Objectives: 2.2.1 ×3, 2.3.1 ×3, 2.9.1 ×4. Positions 6–10 use dragdrop, ordering, single, multi and multi. No NOTE sentence, because scoring is all or nothing.

## Not repeating the mock exam

Before writing, I read the 75 mock questions on 2.2.1, 2.3.1 and 2.9.1 in `content/ccna-auto/questions/apis/`. I also read `5d-diff-requests-ok`, `2d-cc-token-expiry-design`, `2d-async-cc-task-poll` and `5c-cc-poll-multi`, because they touch the same facts. I avoided their decisions; for example, `r.ok`, token expiry and 202 task polling are already tested there.

Some quiz questions reuse facts that mock questions also use, but they test a different decision:
- **q7** uses facts from `2a-receiver-practices`, `2a-payload-no-text`, `2a-webex-fetch-message-id` and `2a-webhook-ack-durable`. Those mock questions each test one fact; q7 tests the order of the whole flow.
- **q9** uses the `json=` vs `data=` fact of `2d-py-json-vs-data` and the Bearer fact of `2d-py-webex-bearer-missing`. The new traps are `data=` with a dictionary, `params=`, and `auth=` with a Bearer tuple.
- **q10** touches the `r.links` fact of `2b-requests-links-next` and the Retry-After parsing of `2b-retry-after-http-date`. The new trap is a missing header causing a `KeyError`.

## Verification (2026-12-08)

**Pages fetched.** I fetched each page with curl. The developer.webex.com pages render with JavaScript, so I read their server-rendered content and page data.
- requests.readthedocs.io (latest = 2.34.2): Installation, Quickstart, Developer Interface, Advanced Usage. Facts used:
  - `python -m pip install requests`;
  - `Response.ok` is "status_code is less than 400";
  - `ConnectTimeout`, `ReadTimeout` and `Timeout` descriptions;
  - no timeout by default;
  - `raise_for_status()`;
  - `r.links`.
- developer.webex.com:
  - "Create a Message": its OpenAPI spec lists only `200` as the success response, and `roomId` and `markdown` are body fields.
  - "Webex Webhooks API | Receive and verify events": `X-Spark-Signature` is an HMAC-SHA1 of the raw body; the notification has no text, so the bot GETs `/messages/{id}`; verify before enqueueing; return 2xx only after processing or durable acceptance; duplicates.
  - "Webex Webhooks API | Register and manage webhooks".
  - "Webhooks | Overview": "Webhooks reduce the need to repeatedly check an API for changes"; examples of what you can build.
- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API": I read it for context. No question relies on a Meraki-specific fact.
- RFC 6585 (429 and Retry-After) and RFC 9110 (413). Only RFC 6585 is cited.

**Behaviour checked by running requests 2.34.2 locally**, against local test servers, with no network calls:
- q8: a server that accepts the connection and stays silent makes the exhibit print `controller too slow`. The class hierarchy (MRO) shows `ReadTimeout` inherits from `Timeout` and `RequestException`, not from `ConnectionError`; `ConnectTimeout` inherits from both `ConnectionError` and `Timeout`.
- q9: I built the request each of the five calls prepares:
  - `data=dict` is sent as `application/x-www-form-urlencoded`;
  - `params=` puts the fields in the query string and sends no body;
  - `auth=("Bearer", token)` sends `Basic QmVhcmVy...`;
  - `data=json.dumps(body)` sends the same bytes as `json=body`.
- q10: I ran the function against a test server. It retries the same page after a 429. A 429 without Retry-After raises `KeyError`. A 404 raises `HTTPError`. With no Link header, `r.links == {}`. Keeping `params` would add `perPage` a second time; `None` leaves the URL unchanged.
- q5: five attempts, then `HTTPError` (429).

## Doubts and points to watch

1. **q1, PEP 668.** On recent Debian or Ubuntu system Pythons, `python3 -m pip install requests` can stop with "externally-managed-environment" (the usual fix is to use a virtual environment). The question follows the Requests installation page and the chapter, and says that pip is installed. A reviewer may prefer a stem that says "in the project's virtual environment".
2. **q2 and q4 use a generic controller.** I checked no vendor job-callback or bulk-update API: the 202 response, the 200-port limit and the five-requests-per-second limit are stated in the stems as fictional documentation. The only reference for q4 is RFC 6585, for 429. No accepted page describes the "split into batches" practice in general; the chapter states it.
3. **q6 references.** The Webex overview gives examples (respond to messages with a bot, start a workflow when a meeting ends, alert the team). It does not name the four patterns the chapter uses (ChatOps, alerting and ticketing, event-driven automation, completion callbacks). The pattern names come from the chapter.
4. **Webex receiver guidance vs the chapter.** The chapter says "Answer quickly with a 2xx code, then do slow work in the background". The current Webex page is stricter: return 2xx "only after processing has completed or durable storage has accepted the event for a worker", and verify before enqueueing. q7 follows the Webex page, with a durable queue. The chapter could add "after durable storage" to its receiver duties → FIX course (chapter 23, section webhooks).
5. **Newer Webex signature header.** The chapter mentions `X-Webex-Signature` but not its format. The Webex page says it contains comma-separated pairs, such as `SHA-256=<hex>, SHA-512=<hex>`, and warns against comparing one digest with the whole header. No quiz question uses it, because the chapter does not teach the format. The chapter could add one line → FIX course (optional).
6. **Reference titles.** The requests titles include the version ("Requests 2.34.2 documentation"), which will change. The Webex titles are the document titles from the page data, as in the mock bank, because the HTML `<title>` is generic.
7. **No errors found** in the chapter or in the mock questions I read for these three objectives, apart from point 4.
