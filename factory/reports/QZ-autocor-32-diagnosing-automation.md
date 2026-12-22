# QZ-autocor-32-diagnosing-automation — report

Date: 2026-12-22. `content/autocor/quizzes/32-diagnosing-automation.yaml`: 10 questions, all objective 3.3.1, all `status: draft`. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Check: `npx tsx factory/check-quiz.ts autocor 32-diagnosing-automation` → 0 problem(s), 0 warning(s).

| # | Type | Level | Decision tested |
| --- | --- | --- | --- |
| 1 | single | 1 | `RPCError` means that the session works and the device answered |
| 2 | single | 1 | One 404 between two 200 on the same list: the entry does not exist |
| 3 | single | 2 | Scope of a failure: all devices from the same second, so name resolution on the server |
| 4 | single | 2 | `TypeError` after a 200: a YANG list is a JSON array |
| 5 | single | 2 | `changed` every night, `ok` five minutes later: a second system reverts the setting |
| 6 | dragdrop | 3 | Labels given by ordered `except` clauses (`SSLError` and `ConnectTimeout` are `ConnectionError`) |
| 7 | ordering | 3 | Order in which five simultaneous faults appear, layer by layer |
| 8 | multi (2) | 3 | Green job with `rescued=1` and `ignored=1` |
| 9 | single | 3 | Stale `resp` variable after a caught exception |
| 10 | multi (2) | 3 | Lost update between two GET and PUT cycles, every response 204 |

## Verification

- Questions 6 and 9: run with Requests 2.34.2 and Python 3.13 against a local TLS server (self-signed certificate, dropped SYN, slow answer, HTML body, 401). The labels, the stale value and the effect of `continue` are as written. The class hierarchy was also read in the `requests.exceptions` source page.
- Question 8: the play structure was run with ansible-core 2.22.1, with a local test module in place of `ios_config`. The recap counters and the exit code 0 are the ones shown.
- Question 4: the `TypeError` text was reproduced. Question 3: the layout of the message was reproduced with `[Errno -2]`; the text of `[Errno -3]` comes from the C library (`gai_strerror`).
- Question 10: the three outcomes (PUT and PUT, two PATCH, lock from GET to PUT) were checked with a small model; the merge and replace rules are in RFC 8040, sections 4.5 and 4.6.1.
- Question 2: 404 for an instance that does not exist, RFC 8040, section 4.3.
- Question 5: message format read in the Catalyst 9300 17.15 guide through WebFetch.

## Doubts and unverified facts

- No device was available. Questions 2, 7 and 10 follow RFC 8040. In question 7, the stem states that R1 authenticates before it examines the body, so the order of 401 and 400 does not depend on IOS XE behaviour.
- Question 5: the log lines follow the documented form, but the scenario was not run on a switch.
- Question 6 is near two mock-exam questions of objective 1.6.1 (`1f-except-order-timeout`, `1f-dd-requests-exceptions`). The decision differs: here two parent classes hide the real cause. To compare in the review.
- Question 10 is near `1c-order-etag-update` (objective 1.3.1), which uses `If-Match`. Here the loss is diagnosed from a log and solved without an ETag.

## Chapter 32

- Points already logged in FIX-autocor-bank-operations-1 (409 error-tags, 202 Accepted, `isError` and `endTime`, "TLS handshake done", final block of a chained traceback): no answer depends on them.
- Exception table, `ConnectionError ... Connection refused`: "ACL" is listed as a cause. An ACL that drops packets silently gives `ConnectTimeout`; a refusal needs an answer from the target or a device in the path. The text could make this distinction.
- Possible additions, because questions 8 and 9 need them: the meaning of `rescued` and `ignored` in the recap (the run still ends with exit code 0), and a variable that keeps its value from the previous iteration after a caught exception.
- No mock-exam question of 3.3.1 was found wrong.
