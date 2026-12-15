# QZ-scor-16-security-api-scripts — report

File: `content/scor/quizzes/16-security-api-scripts.yaml`, 10 questions on 1.10.1 (5 single, 2 multi, 1 dragdrop, 1 ordering; positions 6–10: dragdrop, ordering, multi, single, multi "Choose three"). `npx tsx factory/check-quiz.ts scor 16-security-api-scripts`: 0 problem(s), 0 warning(s), before and after the reread.

Not a repeat of the 22 mock-exam questions on 1.10.1 (scor-1d-api-*): new decisions are verify=False effect, timeout semantics (no wall-clock limit), KeyError on the FMC token header fixed with raise_for_status (header lookup case-insensitive), Secure Endpoint read-only vs read and write credential, Secure Access token expiry (no refresh token), status/exception matching (JSONDecodeError on the 204 generatetoken answer, SSLError, 404, 405, 422), Secure Endpoint v3 OAuth flow order, FMC expanded=true plus offset paging, the three-refresh limit, and a parallel IOC import (429 parallel writes, 401 after 30 min, deployment needed).

## Sources fetched (2026-12-15)
- FMC REST API Quick Start Guide 7.6.0 (PDF, read in full text): 30-minute tokens, three refreshes, request methods, PATCH not supported, expanded/offset/limit, 25 per page, 1,000 maximum, status codes 401/404/405/422/429, payload limit, POST hosts `bulk` parameter, deployment services.
- Cisco tech note 215918 (FMC token): tokens and DOMAIN_UUID in response headers, blank body, example answer `HTTP/1.1 204`.
- Requests Quickstart and Advanced Usage (2.34.2): verify, SSLError, timeout, r.json() on 204, raise_for_status, case-insensitive headers, json=/data=.
- Secure Endpoint User Guide (PDF): API credentials with read-only or read and write scope.
- Cisco tech note 222226: regional hosts, PUT/DELETE isolation, Basic credentials.
- DevNet Secure Endpoint Authentication page: v3 flow (XDR token at visibility.<region>.amp.cisco.com/iroh/oauth2/token, then api.<region>.amp.cisco.com/v3/access_tokens, then Bearer).
- DevNet Secure Access pages: token endpoint (client_credentials only, response token_type/access_token/expires_in, example 3600), key scopes and expiry.

## Doubts and unverified points
- FMC rate limit: the 7.6 guide says 120 requests per minute (429 section) and 300 GET per minute (Rate Limiting section), as already logged by Q-scor-1d. No question uses either number; Q10 relies only on "one PUT, POST or DELETE per user at a time" (429 Too Many Writes).
- Bulk: the guide's "Bulk Rule Posting" section says the 1,000-object bulk insert "is only available for access rules", while POST hosts and POST networkgroups list a `bulk` query parameter. Chapter 16 says `?bulk=true` creates up to 1,000 objects of any type: the 1,000 limit for objects other than access rules is not confirmed by the guide (FIX-course ch16). The quiz uses bulk only as a wrong answer for a GET.
- Q8: the guide says a GET list without expanded=true returns "only a reference" and that "some fields will only show if this flag is set to true"; it does not name `value`. The stem states the KeyError, so the answer does not depend on which fields a reference holds; no fetched Cisco page shows a GET hosts response layout.
- 405 for PATCH: the guide says PATCH is "Not supported" and gives 405 for a method not allowed (example: POST on a read-only resource) but never ties PATCH to 405; chapter 16 does. Q6 uses only the guide's own 405 example.
- ISE ERS port: chapter 16 says ERS on 443 (9060 still usable); the DevNet ISE "Setting Up" page says ERS uses port 9060, closed by default. No question uses the port (FIX-course ch16: check against the ISE 3.4 API guide).
- Secure Endpoint v1 rate limits (X-RateLimit-* headers, hourly limit) and the v1 envelope (version/metadata/data/errors, links.next) stated in chapter 16 could not be confirmed: the DevNet v1 reference pages render client-side, and the fetched JSON envelope guide describes the v3 format (data, meta with start/size/total, errors). No question uses them.
- Q4: the user guide says a read and write credential "can make changes"; that a read-only credential is refused on the isolation PUT is inferred from the two scopes, and the stem does not state a status code.
- Q5: the Secure Access token page lists 401 among the codes but does not say an expired token returns it; the 401 symptom follows chapter 16's status table.
- Q7: the step "register an API client in Cisco XDR" is on the DevNet page (XDR or Secure Client Cloud Management) but not in chapter 16, which only names the two token calls.
