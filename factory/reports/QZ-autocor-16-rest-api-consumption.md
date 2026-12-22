# QZ-autocor-16-rest-api-consumption — report

Date: 2026-12-22. `content/autocor/quizzes/16-rest-api-consumption.yaml`: 10 questions, objective 1.6.1, English only, all `status: draft`.

- Types: single 6, multi 2, dragdrop 1, ordering 1 (positions 6–10: ordering, single, single, multi, multi). Difficulty 1, 1, 2, 2, 2, then 3.
- Check: `npx tsx factory/check-quiz.ts autocor 16-rest-api-consumption` → 0 problem(s), 0 warning(s).

## Decisions tested

1 which devices an `offset` returns; 2 OAuth 2.0 grant for a job without a user; 3 `params` sent again with the `next` URL; 4 the 24-hour lifespan of an active SD-WAN Manager session; 5 `Retry` argument for each requirement; 6 JWT login, use and refresh in order; 7 trace of a retry helper with a PATCH; 8 `expires_in` stored as if it were a date; 9 why 401 does not belong in `status_forcelist`; 10 offset pages read while objects are deleted.

Closest mock-exam questions, for the reviewer: `1f-cc-offset-loop` (position 1), `1f-meraki-links-next` (position 3), `1f-sdwan-jwt-post-xsrf` and `1f-sdwan-jwt-long-job` (position 6), `1f-order-cc-token-flow` and `3f-au-token-401` (position 9, one of its two answers).

## Checked by running (Requests 2.34.2, urllib3 2.8.0, local test server)

- Position 3: Requests appends `params` to a URL that already has a query string.
- Position 7: a close copy of the helper sends two PATCH requests, then raises `HTTPError`; with PUT it sends three. The delays were shortened for the test.
- Position 8: a simulation of the class logic gives 4,000 token requests for the original and the milliseconds option, 1 for the two options that never renew (expired token sent), 3 for the correct one.
- Position 9: with 401 in the list, all attempts carry the old token and end with the `RetryError` text shown; without it, the 401 response reaches the code. Host, port and path in the exhibit are adapted.
- Position 10: a simulation gives pages of 500, 500 and 197 objects, three stale and three missing.

## Doubts and unverified facts

- Position 6: the documented reply of `POST /jwt/refresh` holds `token` and `refresh` only, no `csrf`. The page does not say whether the first `csrf` value is still accepted with the new token. The scenario sends only GET requests after the refresh, so no answer depends on it.
- Position 10 uses a generic API whose behaviour is given in the stem. The Catalyst Center page does not say how the device list behaves when it changes between two pages.
- Position 3: the order of the parameters in the `next` URL and the `startingAfter` value are illustrative.
- The Meraki, Catalyst Center and RFC 6585 pages were read through WebFetch, as extracts.

## Chapter and mock exam

- Chapter 16, table of `auth-workflows`, "`POST /jwt/refresh` with the `refresh` token returns a new pair": misleading. The reply has a `token` and a `refresh` field, but the page says that the endpoint does not update the refresh token; when it expires, the client must log in again. Suggested text: "returns a new access token; the refresh token itself is not renewed". https://developer.cisco.com/docs/sdwan/authentication/
- Chapter 16, suggestions for FIX-autocor-course: never put 401 in `status_forcelist` (position 9), and offset pages can miss objects when the collection changes during the run (position 10).
- Already logged and not used here: the number of concurrent SD-WAN Manager sessions (100 or 250), and urllib3 retrying 413, 429 and 503 that carry `Retry-After` outside `status_forcelist`.
- No mock-exam question found wrong.
