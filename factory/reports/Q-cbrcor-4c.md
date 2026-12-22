# Q-cbrcor-4c: questions, CBRCOR domain `automation` (2026-12-22)

50 questions, prefix `cbrcor-4c-`: 4.6.1 = 17 (`rl-`, `to-`, `pl-`, `ct-`), 4.7.1 = 16 (`cd-`), 4.8.1 = 17 (`rp-`). Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 25 medium, 12 hard. Exhibits in 33. Correct letters of the single questions: a 10, b 9, c 11, d 7. The correct answer is the only longest option in 2 of 37 single questions. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-4c-` gives 0 problem; `content:validate` gives 0 problem and 0 warning.

## Sources read

- RFC 9110, 6585, 9111, 9112, 9457 (relevant sections, text version from www.rfc-editor.org; the questions cite the HTML version). RFC 8288: only the link examples.
- Meraki Dashboard API: Rate Limit, Pagination, Action batches (the last one isn't cited).
- requests 2.34.2: Quickstart, Advanced Usage. urllib3: Utilities (`Retry`).
- Splunk SOAR: Query for Data. Splunk HTTP Event Collector: troubleshooting codes (not used in a question).
- OWASP cheat sheets: REST Security, Error Handling, Logging.
- nvd.nist.gov/developers (rate limits, pagination): WebFetch returns only the page title. Not used, not worked around. The APIs of the exhibits are invented.

## Executed

With requests 2.34.2 and a small local server: a `POST` that receives a 301 becomes a `GET` (`cd-301-post-becomes-get`), and `r.json()` on a 204 raises `JSONDecodeError` (`rp-204-decoding-error`). The other exhibits are written by hand.

## Doubts

- `X-RateLimit-...`, `X-Request-ID`, jobs, cursors, concurrency limits and error bodies depend on the vendor: the stem or the exhibit gives the behavior that decides.
- `cd-delete-then-404`, `cd-soc-four-sources`, `rp-unknown-file` and `rp-check-sequence` are recommendations consistent with the sources, not quotes.
- 401 and 403 appear in this batch only for their general meaning (no product). Authentication details are left to 4.9.1: compare with the batch that covers it.

## Chapter to complete / correct

Chapter `44-rest-apis`. No false statement was found. These points are tested here and missing, or too short, in the chapter:

- Section `response-codes`, row "301, 302, 307, 308 | Another URL | Follow `Location`; correct the configured URL": add that a client may change `POST` into `GET` after a 301 or 302, and that 307 and 308 forbid it. https://www.rfc-editor.org/rfc/rfc9110.html (15.4)
- Section `response-codes`: add that an unknown code is treated as the x00 code of its class (same page, section 15), and 412 with `ETag` and `If-Match` (13.1.1, 15.5.13).
- Section `http-exchange`, header table: add `ETag`, `Age` and `Cache-Control` (https://www.rfc-editor.org/rfc/rfc9111.html, 5.1 and 5.2), `Content-Length` larger than the bytes received = incomplete message (https://www.rfc-editor.org/rfc/rfc9112.html, section 8), and `application/problem+json` with its `type` member (https://www.rfc-editor.org/rfc/rfc9457.html, 3.1).
- Section `constraints`, "**Timeouts.** A client waits for the connection, then for the answer, and gives up.": add that the read timeout of `requests` measures the time without data, not the total duration. The sentence "30 seconds without data" in `retry-logic` says it only in passing. https://requests.readthedocs.io/en/latest/user/advanced/
- Section `constraints`: add the limit on simultaneous requests (also a 429; the body tells which limit) and the trap of offset pagination on a filtered list that the script changes while reading it. No page read describes the second point: it is a deduction.
