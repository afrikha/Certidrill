# QZ-cbrcor-44-rest-apis — quiz, CBRCOR chapter 44 (2026-12-22)

10 questions: single 5 (01 to 05), multi 3 (06, 09, 10), dragdrop 1 (07), ordering 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 4.6.1 = 04, 05, 07; 4.7.1 = 01, 08; 4.8.1 = 03, 09, 10; 4.9.1 = 02, 06. The correct answer is the longest option in 1 of the 5 single questions (05).

## Sources read (WebFetch, extracts or summaries)

- RFC 9110: methods and idempotence, `Retry-After`, codes 201, 202, 4xx and 5xx. The page is long: only the parts returned for these sections were read.
- RFC 6585 (429), RFC 7617 (Basic), RFC 6750 (bearer tokens).
- requests: Quickstart, Advanced Usage. Meraki Dashboard API: Rate Limit. Splunk SOAR: Query for Data, Using the REST API reference (On-premises).
- OWASP Secrets Management Cheat Sheet (rotation, revocation): read for question 06, not cited in the quiz.
- www.cisco.com was not needed.

## Executed (requests 2.34.2, small local server, code taken from the quiz file)

- 04: the loop copies 130 of 180 records. Page 0 is missing.
- 10: the six first responses. 201 with an empty body raises `JSONDecodeError`; 202 leads to two entries; 503 with a date raises `ValueError`; 401 and 429 return the identifier with one entry; 403 raises `HTTPError`.
- 08: the policy applied to the exhibit gives 10:00:12, :21, :25, :30, :47.
- 06: expiry at 12:05 and 13:10. 02: `c3ZjLXNvYXI6` decodes to `svc-soar:`.

## Differences from the 67 mock-exam questions of these objectives

- 01: meaning of 502. The mock exam uses 502 only to say who corrects.
- 02: which mechanism depends on the account password. `au-match-headers` only describes the headers.
- 03: a 403 produced by the web proxy, not by the API. `rp-html-instead-of-json` is a sign-in page with 200.
- 04: numbering from 0 and `range()`. `pl-last-page-offset` is a calculation of an offset.
- 05: effect of a second copy, with a `POST` that only reads. `to-ticket-maybe-created` chooses the next step after a timeout.
- 06: what still works after a leak and partial actions. `au-stolen-key-log` reads a log of use.
- 07: four corrections chosen from measurements. `ct-match-constraint` names the constraint only.
- 08: order of the next requests. `rl-retry-after-date` calculates one wait; `rl-review-retry-policy` corrects a policy.
- 09: scope and state read in the bodies, field ignored by the API. No mock-exam question tests it.
- 10: behavior of a function on six responses. No mock-exam question tests it.

## Doubts

- 06: whether a new client password cancels issued tokens, or a new key cancels the old one, depends on the provider. The stem and the exhibit give the behavior.
- 08: the policy in the exhibit decides, and its waits (2^n) aren't those of the chapter's function (they start at 1 second). RFC 9110, 9.2.2, says that a client should not automatically retry a failed automatic retry. This sentence concerns communication failures. All the requests of the question received a response.
- 09: an API that ignores unknown fields is an invented but documented behavior in the exhibit. Other APIs answer 400 or 422.
- 03: the block page and its `Server` value are invented.
- All APIs with `/v1/` paths, limits and measurements are invented.

## Mock-exam questions

- No error noticed in the questions of 4.6.1, 4.7.1, 4.8.1 and 4.9.1.

## Chapter to complete / correct

Chapter `44-rest-apis`. No wrong sentence found. Useful additions:

- Section `http-exchange`, sentence "A 200 with `Content-Type: text/html` is probably a login page.", addition (helps question 03): an HTML error page can also come from a proxy or a gateway that answered in place of the API; the `Server` header and the text show who answered. Source: https://www.rfc-editor.org/rfc/rfc9110.html
- Section `http-exchange`, sentence "It **doesn't prove** that traffic is blocked: the body says `pending_deployment`.", addition (helps question 09): compare the fields of the object with the request too, because some APIs ignore an unknown field and apply a default value. This point is a deduction; no page read states it. General source on the 201 response: https://www.rfc-editor.org/rfc/rfc9110.html
- Section `retry-logic`, sentence "Two limits an exam item could ask about: `int()` fails if `Retry-After` is a date, and a connection error isn't caught.", addition (helps question 10): `raise_for_status()` raises nothing for a 2xx code, so a 202 must be handled separately, and `r.json()` fails on an empty body. Source: https://requests.readthedocs.io/en/latest/user/quickstart/
- Section `authentication`, table of mechanisms, row "**API key**", addition (helps question 06): creating a new key doesn't cancel the old one; it works until it is revoked. Source: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html (section 2.4.1; some services with a single credential cancel the old one at once)
