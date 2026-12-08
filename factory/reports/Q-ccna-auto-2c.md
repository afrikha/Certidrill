# Q-ccna-auto-2c — CCNA Automation questions, domain `apis`, objectives 2.5.1 and 2.6.1 (English only)

49 questions in `content/ccna-auto/questions/apis/`, prefix `ccnaauto-2c-`, all `status: draft`:

- `2.5.1` (troubleshoot from response code, request and documentation): 25, ids `ccnaauto-2c-ts-*`
- `2.6.1` (interpret status code, headers, body): 24, ids `ccnaauto-2c-rsp-*`
- Types: single 36, multi 8 ("Choose two."), dragdrop 3, ordering 2. All scored all or nothing, so there is no NOTE sentence.
- Difficulty: 15 easy, 24 medium, 10 hard (31 / 49 / 20 %). Correct single options: a 9, b 10, c 8, d 9.
- Exhibits (fenced `text` blocks in the stem) in about 40 of 49 questions: HTTP exchanges, curl, Python, JSON and RESTCONF bodies.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-2c-` gives `49 files, 0 problem(s)`. `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-2c-` gives 0 problems and 0 warnings. `factory/check-cert.ts ccna-auto` reports no problem.

## Sources fetched (2026-12-08)

Pages were read with WebFetch, or with curl and a local text extraction to save the shared fetch budget:

- RFC 9110 (status codes 2xx–5xx, `Allow`, `WWW-Authenticate`, `Retry-After` syntax, HEAD, `Content-Length` on HEAD, `Vary`, byte ranges, field names case-insensitive), RFC 9111 (`max-age`), RFC 9112 (message syntax, chunked coding, no `Content-Length` with `Transfer-Encoding`), RFC 6585 (429), RFC 8288 (`Link`), RFC 8040 (RESTCONF media types, 201/204 for PUT, 404 for a missing instance, 406/415, error body, error-tag table), RFC 5789 (`Accept-Patch`), RFC 6265 (`Secure`, `HttpOnly`), RFC 9457 (problem details: `type` is the primary identifier, do not parse `detail`).
- Cisco: *Programmability Configuration Guide, Cisco IOS XE 17.15.x - RESTCONF Protocol*. Used for its real OPTIONS, POST, PUT, PATCH, GET and DELETE outputs, the `restconf` and `ip http secure-server` commands, `%2F` in interface names, and the YANG-Patch error example where the remaining edits are not attempted. Also *Use Catalyst Center APIs with Python* (token API, `X-Auth-Token`, one hour, nodes-config and network-device body shapes, SSLError) and *How to Use the Cisco Meraki Dashboard API* (Bearer key, 10 calls/s per organization, read-only means 403, missing or incorrect key means 404, PUT leaves omitted fields unchanged and does not create, 302/307/308 redirects, `errors` array, the creator of an organization has full access).
- requests Quickstart: `json=` versus `data=`, a 204 body raises `JSONDecodeError`, `raise_for_status`, case-insensitive headers, redirects and `history`, `Authorization` removed on an off-host redirect, gzip decoded automatically, `ConnectionError`, `SSLError`, `Timeout`.

## Overlap with the parallel batches

Siblings 2a, 2b and 2d were written at the same time and already covered several decisions I had planned. I dropped or replaced every question of mine that matched one of theirs:

- Catalyst Center token expiry, and `X-Auth-Token` versus Bearer (2a, 2d).
- Meraki read-only key giving 403, 429 per organization, a missing key giving 404, and redirect store-URL (2b, 2d).
- RESTCONF 201 with `Location`, RESTCONF 409 (2b).
- `Retry-After` as an HTTP date, and `Link` pagination (2b).
- 204 followed by `r.json()`, Meraki bare array, case-insensitive headers, and `raise_for_status` (2d `py-*`).

The remaining near-neighbours test different decisions. Please check them during review:

- `ts-str-payload-400` (cause: `str()` gives single quotes) versus 2d `py-json-vs-data` (fix for a 415).
- `rsp-cc-nodes-config` (`response` holds an object) and `rsp-m-cc-device-list` (interpreting 200 data) versus 2d `py-cc-response-index`.
- `ts-oauth-scope-403` (what to do) versus 2d `bearer-401-multi` (which cases are 401).
- `ts-ai-504-timeout` versus 2b `match-server-errors`.

## Doubts and choices

- **Fictional APIs.** Many 2.5.1 stems use a documentation extract of an invented API (`inventory.example.com`, `netapi.example.com`, `devices.example.com`, `ipam.example.com`). The objective asks for troubleshooting "given the API documentation", and this avoids unverified Cisco endpoint details. Error bodies of these APIs (`{"error": ...}`) are invented, and so are their statuses where the stem's documentation defines them.
- **IOS XE behaviour not on the fetched page.**
  - `ts-restconf-404-unconfigured` relies on RFC 8040: a GET on a nonexistent instance must return 404. I did not see an IOS XE output for this case.
  - `ts-restconf-put-replace` relies on RFC 8040 PUT replace semantics applied to a Cisco-IOS-XE-native interface list entry. The JSON list-entry body follows the RFC 8040 example format, not a Cisco example.
  - `ts-restconf-port-830`: port 830 as NETCONF over SSH comes from the profile and general knowledge. The fetched RESTCONF page only shows HTTPS on 443.
- **Modified real outputs.** `rsp-last-modified` adapts the IOS XE PUT output to 2026 dates. Its `Etag` value is a made-up value in the same format as Cisco's example. Other IOS XE outputs use documentation addresses (192.0.2.x) instead of Cisco's lab addresses.
- **Error messages.** In `ts-tls-ip-mismatch`, the SSLError text `certificate verify failed: IP address mismatch` is Python's message from memory. It is quoted in prose, without a full traceback. The `JSONDecodeError` text is no longer used (that question was replaced).
- **Meraki VLAN error.** In `rsp-meraki-errors-body`, the `errors` body text is the Meraki documentation's example. The stem ties it to a VLAN subnet change without showing the endpoint path, which I did not verify.
- **requests page title.** The reference title of the requests Quickstart, "Quickstart — Requests 2.34.2 documentation", includes a version number that will change.
- **RFC titles.** Titles are written as "RFC NNNN: Title", the repository's convention. Older RFC HTML pages on rfc-editor.org have no `<title>` element.
- **Webex and Catalyst Center tasks.** No Webex question was written (developer.webex.com renders with JavaScript only). No Catalyst Center task-status field names were used.
