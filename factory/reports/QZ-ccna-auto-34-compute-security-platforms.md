# QZ-ccna-auto-34-compute-security-platforms — report

File: `content/ccna-auto/quizzes/34-compute-security-platforms.yaml`, 10 questions, English only, `status: draft`.
`npx tsx factory/check-quiz.ts ccna-auto 34-compute-security-platforms` → 0 problem(s), 0 warning(s) (run before and after the candidate reread). The `content:validate` problems shown for ccna-auto are other chapters' missing quizzes only.

## Content

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.3.1 | 1 | single | Intersight API key inherits the roles of the user who generated it (Read-Only key cannot create) |
| 2 | 3.5.1 | 1 | single | Secure Endpoint endpoint isolation vs firewall rule (same VLAN), SMA, XDR |
| 3 | 3.3.1 | 2 | single | UCS Manager `eventSubscribe` instead of polling; sequential event IDs show missed events |
| 4 | 3.5.1 | 2 | single | Secure Endpoint API key shown once: create a new credential |
| 5 | 3.3.1 | 2 | single | `configScope` on `sys/chassis-3` for `computeBlade` vs `configResolveClass` / hierarchical `configResolveDn` / `configResolveParent` |
| 6 | 3.5.1 | 3 | dragdrop (4 targets, 6 items, no reuse) | ERS vs pxGrid, FMC, XDR, SMA feeds |
| 7 | 3.3.1 | 3 | ordering (5 of 7) | Intersight HTTP-signature steps: key, Digest, signing string, sign, Authorization header |
| 8 | 3.5.1 | 3 | single (exhibit) | FMC `refreshtoken` needs both `X-auth-access-token` and `X-auth-refresh-token` |
| 9 | 3.3.1 | 3 | multi (2 of 5, exhibit) | Intersight paging: `$top` max 1000 (default 100) with `$skip`; `$count=true` returns only Count, use `$inlinecount=allpages` |
| 10 | 3.5.1 | 3 | multi (3 of 6, exhibit) | Combined script: ERS port 9060 closed by default, FMC GUI user logged out by API use, Secure Endpoint client ID + API key |

Mock-exam questions of 3.3.1 and 3.5.1 (37 files in `questions/platforms/`) were read first. The quiz avoids their decisions: no Intersight claim/mode/connector/webhook/deployment, no UCSM login/refresh/class/filter/MAC, no FMC page size/rate limit/bulk/max token life/token reuse, no ISE ERS enable/Operator or pxGrid certificate/context, no XDR token lifetime, no SE v3 flow/region/scope. Facts shared with the mock (ERS port, FMC GUI/API user, SE v1 credentials) appear only in Q10 as a combination.

## Sources fetched on 2026-12-08

- intersight.com/apidocs/introduction/security/ (rendered with a local headless browser, the page is a JavaScript app): API keys (keyId + keySecret, private key shown once and not stored, any user can generate, roles inherited from the creator, audit log), HTTP signature (`Digest` Base64 of the body hash, lowercase `(request-target) date digest host`, RFC 1123 `Date`, `Authorization: Signature keyId=...`), OAuth2 grants, session cookies not recommended for unattended clients, EMEA cluster host.
- intersight.com/apidocs/introduction/query/ (same method): `$top` default 100, max 1000, `$skip`, `$orderby` for predictable pages, `$count=true` returns `{"Count": n}` only, `$inlinecount=allpages` returns Count and Results, `$select` combined with paging, `$expand` returns related resources.
- UCS Manager XML API Programmer's Guide 3.1, chapter 1: query methods (`configScope`, `configResolveParent`, `configResolveClass`, `configResolveDn`, `inHierarchical`), `eventSubscribe` (events as they occur over an open HTTP/HTTPS session, sequential IDs), `aaaRefresh`.
- Tech notes: 218064 (Secure Endpoint isolation: blocks IN and OUT, connector–cloud traffic unaffected, Stop Isolation in console), 201121 (Accounts > API Credentials, client ID + API key shown once, scopes, `/v1/computers` with Basic), 215918 (FMC tokens and DOMAIN_UUID in response headers, empty body, refresh with both tokens, 30 min × 3, separate GUI and script users), 220997 (ERS on 443 and 9060, 9060 closed by default, ERS Admin, `POST /ers/config/networkdevice`, Basic, 201), 223102 (XDR "Isolate Hosts" workflow; not cited).
- FMC REST API Quick Start Guide 10.0 "Connecting with a Client" (refresh headers, GUI/API logout); ISE 3.1 admin guide pxGrid chapter; XDR data sheet; Secure Malware Analytics at-a-glance (static and dynamic analysis, threat score, behavioral indicators, feeds into SIEM, REST API).

## Doubts and points for the reviewer

1. **Reference titles for intersight.com.** Every Intersight API docs page has the same HTML title, "Cisco Intersight API Docs"; Q1, Q7 (security page) and Q9 (query page) use it as the title, so two different URLs carry the same title.
2. **developer.cisco.com is unreachable from this session**: every DevNet docs deep link (Secure Endpoint authentication/overview/getting started, XDR rate limits and APIs) returns HTTP 404, also to a headless browser; the 3b mock references to `developer.cisco.com/docs/secure-endpoint/authentication/` may therefore be broken links (worth a check from another network). Consequences: Secure Endpoint `X-RateLimit-*` headers and XDR inspect/enrich/response APIs were not used; `api.amp.cisco.com` as the North American Secure Endpoint host (Q10) is taken from the chapter and the mock, not from a page I fetched (the tech note shows `api.example.com`).
3. **Cisco Secure Connect is not tested.** Cisco offers an upgrade from Secure Connect to Cisco Secure Access (documentation.meraki.com "Secure Connect to Secure Access Manual Migration Guide"), and Cisco Umbrella SIG and DNS, on which Secure Connect relies, have an end-of-sale on 2027-01-31 and last date of support on 2029-01-31 (EoL announcement of 2026-09-01). The chapter presents Secure Connect as current, "linked to a Cisco Umbrella organization", without this context: the chapter author should add that it is being replaced by Cisco Secure Access. No Secure Connect end-of-sale notice for the core service was found.
4. **Secure Malware Analytics appliance**: the M6 appliance reached end-of-sale on 2026-03-31 (M7 parts listed as replacements); the on-premises option was therefore left out.
5. **Chapter points not confirmed on a page I fetched** (not used in the quiz): Intersight v3 keys = ECDSA P-256 / v2 = RSA (the security page lists RSA, EdDSA and ECDSA curves without key versions); a clock out of sync giving `401` (no time tolerance stated); ERS Operator group and ERS returning to disabled after an upgrade; ISE OpenAPI from 3.1 at `/api/swagger-ui/index.html`; Secure Malware Analytics `api_key` parameter and `POST /api/v2/samples`.
6. **Q2 distractor a** relies on the general behaviour that a firewall does not see traffic between hosts of the same VLAN; stated in the stem ("other hosts on the same VLAN").
7. No error found in the chapter or in the mock-exam questions read, apart from point 3 (Secure Connect context) and the possible stale DevNet reference URL of point 2.
