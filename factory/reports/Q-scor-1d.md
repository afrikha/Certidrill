# Q-scor-1d — questions report (2026-12-15)

44 standalone questions in `content/scor/questions/concepts/`, prefix `scor-1d-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
| --- | --- | --- | --- | --- | --- | --- |
| 1.9.1 (defense in depth, SAFE) | 22 | 16 | 3 | 2 | 1 | 5 / 11 / 6 |
| 1.10.1 (security API scripts) | 22 | 16 | 4 | 1 | 1 | 6 / 11 / 5 |
| Total | 44 | 32 | 7 | 3 | 2 | 11 / 22 / 11 |

13 questions have exhibits (12 Python/JSON exhibits for 1.10.1, one assistant recommendation for 1.9.1). Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-1d-` → 44 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-1d-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

- Cisco SAFE Overview Guide (HTML, full text read: Key, phases, attack surface, business flows, functional controls, capability tables 4–9, PIN descriptions and top threats, secure domains, architecture layers).
- NIST CSRC glossary "defense-in-depth".
- FTD REST API Guide (PDF: GET paging defaults, POST/PUT/DELETE behaviour and codes, error body layout, `/operational/deploy`) and its OAuth page (password grant, refresh, 5-session limit).
- FMC REST API Quick Start Guide 7.6.0 and 7.2.0 (PDFs: token, refresh, methods, PATCH not supported, 25 results per page, response codes, rate and payload limits); TAC 215918 (token headers, empty body, 204 in the curl example, GUI/API credential conflict); TAC 215972 (bulk host import).
- TAC 222226 (Secure Endpoint isolation PUT/DELETE, regional hosts, Basic auth with client ID and API key); Secure Endpoint DevNet authentication page (v3 OAuth only).
- Secure Access DevNet: authentication (scopes Read Only / Read / Write, network restrictions), Create Authorization Token (client_credentials, form-encoded, Basic), rate limits.
- ISE DevNet "Setting Up" (ERS Admin full access, ERS Operator GET only).
- Requests Quickstart and Authentication pages (json= vs data=, params=, timeout, raise_for_status, JSONDecodeError on 204).

## Doubts and choices

- **FMC rate limit contradiction (FIX-course ch16).** The 7.6 Quick Start Guide "Rate Limiting" section says 300 GET requests per minute per IP address, a single non-GET request at a time on a device and 10 concurrent connections; its "What's New" says the GET maximum was raised from 120; but its response-code list still says 429 above 120 requests per minute. Chapter 16 teaches 120 per minute. No question depends on the per-minute number (the 429 question uses "parallel writes" and "more than 10 concurrent").
- **FMC bulk (FIX-course ch16).** The 7.2 and 7.6 guides say bulk POST ("Bulk Rule Posting") is only available for access rules, while TAC 215972 posts host objects with `?bulk=true` (1,000 entries, 2 MB). Chapter 16 states bulk for objects in general. No question uses bulk.
- **Secure Endpoint rate-limit headers** (`X-RateLimit-*`, hourly limit) taught in ch16 were not found on any fetched page; not used.
- **ISE ERS port**: the DevNet "latest" setting-up page mentions only port 9060 (closed by default); other Cisco sources say 443 through the API gateway. Not used.
- **Device manager status codes**: POST and PUT succeed with 200 (not 201), DELETE with 204, unchanged PUT with 204. Only the DELETE 204 is tested.
- **FDM PUT without version** (scor-1d-api-fdm-put-whole): the guide says PUT replaces the whole object and needs at least version and id; the exact error returned is not documented, so the stem only says the request is rejected.
- **Secure Endpoint wrong region** (scor-1d-api-se-region): the error returned by the wrong regional host is not documented; the stem says only that requests are rejected, and the answer rests on the regional host list.
- **ISE Super Admin**: the explanation of one distractor calls it the most privileged ISE administrator role (general ISE knowledge, not on a fetched page).
- **SAFE PIN count**: the overview guide lists six PINs; search results show the Edge and Internet guides mentioning seven (with Internet). No question depends on the count.
- **SAFE products**: the overview guide's component table still uses retired names (Cisco Defense Orchestrator, Firepower); no question uses the product mapping.
- **Course gap (FIX-course ch15)**: chapter 15 covers the SAFE Key, secure domains and the three phases, but not the attack surface (human, devices, network, applications), business flow categories, capability groups (foundational, access, business), per-PIN top threats, or architecture layers (access, distribution, core, services). About ten 1.9.1 questions test these from the SAFE Overview Guide; the chapter could add a short section so that course and bank agree.
- Overlap avoided with `scor-1a-verify-false-mitm` (verify=False is only a distractor here) and with zero trust (1.8.1, another batch).
