# QZ-ccna-auto-22-response-codes-authentication — report

File: `content/ccna-auto/quizzes/22-response-codes-authentication.yaml`, 10 questions (`ccnaauto-qz-22-01` to `-10`), English only, `status: draft`.
Check: `npx tsx factory/check-quiz.ts ccna-auto 22-response-codes-authentication` gives 0 problem(s) and 0 warning(s), run before and after the reread.

## Plan

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.4.1 | 1 | single | Choose the code for an asynchronous POST (202) |
| 2 | 2.7.1 | 1 | multi | Which mechanisms need no login or token call first (Basic, Meraki API key) |
| 3 | 2.5.1 | 2 | single | Webex 401 because `Bearer` is missing before a valid personal access token |
| 4 | 2.4.1 | 2 | single | Script treats only 200 as success: 201 reported as a failure, rerun gets 409 |
| 5 | 2.7.1 | 2 | single | Python: take `Token` from the JSON body and send it in `X-Auth-Token` |
| 6 | 2.5.1 | 3 | single | 504 on a non-idempotent POST: check whether it was applied before retrying |
| 7 | 2.5.1 | 3 | dragdrop | Predict 401/403/405/415/400 from API documentation (404 is the trap) |
| 8 | 2.7.1 | 3 | single | Webex personal access token expired; unattended posting as a non-person needs a bot |
| 9 | 2.4.1 | 3 | multi | Codes that can never contain content (204, 304) and so break `r.json()` |
| 10 | 2.7.1 | 3 | single | Token renewal bug: `headers` dict still holds the expired Catalyst Center token |

Coverage: 2.4.1 ×3, 2.5.1 ×3, 2.7.1 ×4. Positions 6–10 use dragdrop and multi. I read all 75 mock-exam questions of these objectives (`content/ccna-auto/questions/apis/ccnaauto-2b-*`, `-2c-*`, `-2d-*`) and avoided their decisions. Facts that overlap (for example 201 means created, the Catalyst Center token lasts 1 hour) are only used as steps toward a different decision.

## Sources fetched (2026-12-08)

- RFC 9110 (rfc-editor.org): 201, 202, 204 and 304 ("cannot contain content or trailers" for 204 and 304), 400, 401, 403, 404, 405, 415, 422, 504, idempotent methods (§9.2.2) and retrying non-idempotent requests.
- RFC 7617: the Basic scheme.
- Requests 2.34.2 Quickstart: `r.json()` raises `requests.exceptions.JSONDecodeError` on a 204, and "check r.status_code is what you expect". Requests Authentication page: `auth=(user, pass)` is the same as `HTTPBasicAuth`.
- Cisco tech note 222190 "Use Catalyst Center APIs with Python": `POST /dna/system/api/v1/auth/token` with Basic auth, body key `Token`, `X-Auth-Token` header, token valid for 1 hour.
- Meraki "How to Use the Cisco Meraki Dashboard API": `Authorization: Bearer <secret key>` on every request.
- developer.webex.com `/messaging/docs/basics` and `/messaging/docs/bots`: `Authorization: Bearer`; personal access tokens expire 12 hours after sign-in to the Developer Portal and are not for production; an integration's access token represents the user who authorized it; a bot gets its own access token when created and does not act on behalf of a user.

## Doubts and partly verified facts

- **Q3:** the documentation requires the Bearer scheme. I did not check which status code Webex actually returns when the scheme is missing. The exhibit shows `401`, the code RFC 9110 gives for missing or invalid credentials.
- **Q8:** the bot token lasting long enough comes only from a portal UI string in the page source ("Non-expiring (good for 100 years) access token for your bot"), not from the body text of the docs. The question does not depend on the exact lifetime. The bot must be a member of the space to post there. This is standard Webex behaviour and the bots page says users add bots to spaces, but I did not find an explicit sentence saying a bot cannot post to a space it is not in. The correct option includes "add it to the space", so the answer does not depend on that point.
- **Both Webex references have the same title:** the bots and basics pages both use the HTML title "Webex Messaging | Webex for Developers".
- **Q10:** `r.json()["response"]` as the wrapper of the network-device list matches the tech note's output example for another intent API (`{"response": ...}`). I did not check it on the network-device reference page.

## Chapter / mock exam notes (not edited)

- **Tech note 222190 is inconsistent with itself:** its prose gives `/dna/system/api/v1/auth/token`, but its code sample sets `url = https://<CatalystCenterIP>/api/system/v1/auth/token` (the older path). The chapter correctly uses the `/dna/system/...` path. Writers who copy from that tech note should be careful.
- **The chapter is missing two facts:** it does not say that 204 and 304 responses cannot contain content (RFC 9110). It also does not say that Webex personal access tokens expire after 12 hours and that bots have their own tokens. Q9 relies on the RFC rule together with the chapter's 204/304 rows. Q8 relies on the chapter's "personal access token for testing, a bot token for a bot". Adding one line on each to the chapter would help.
- I found no errors in the mock-exam questions I read.
