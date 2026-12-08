# Q-encor-5c — questions, encor, objective 5.3.1 (REST API security)

55 standalone questions in `content/encor/questions/security/`, prefix `encor-5c-`, English only (`{ en: … }`, no `fr` key), all `status: draft`, all on objective `5.3.1`.

- Types: single 40, multi 9 (6 "Choose two.", 3 "Choose three."; no scoring NOTE), dragdrop 4 (matching, `reuse: false`, one unused item each), ordering 2.
- Difficulty: 14 easy, 27 medium, 14 hard.
- Correct option of the singles: a 11, b 10, c 10, d 9. After a length check, the correct option is the longest in 8 of 49 single and multi questions (several of them by a few characters, two are fixed command or risk names).
- 18 questions have an exhibit.
- Check: `CERT=encor npx tsx factory/validate.ts --prefix encor-5c-` gives 55 files, 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-5c-` gives 0 problem(s), 0 warning(s).
- Before writing, I searched `content/encor/questions/` for stems on OAuth, tokens, 401, RESTCONF, API keys and Basic. Only `encor-1c-drag-service-classes` matched, and only on the word "401", so nothing overlapped.

## What the batch covers

TLS properties and certificate validation (curl `-k`, requests `verify`), mutual TLS, RESTCONF over TLS only (RFC 8040), NGINX on IOS XE, HTTP Basic (capture, challenge, Basic vs token), Catalyst Center tokens (request, `X-Auth-Token`, one-hour expiry, OBSERVER-ROLE, SUPER-ADMIN-ROLE for backup and restore), SD-WAN Manager session authentication (JSESSIONID + `X-XSRF-TOKEN`, 30-minute inactivity timeout), Meraki API keys (Bearer header, owner permissions, 429 + `Retry-After`, leak response, two-key rotation), OAuth 2.0 (roles, client credentials, authorization code + PKCE, password and implicit grants under RFC 9700, refresh tokens, scope, the client-credentials token request, bearer tokens, `invalid_token` vs `insufficient_scope`, sender-constrained tokens), JWT (readable claims, `aud`, signature, `iss` and `exp` checks), status codes, OWASP API Top 10 2023 (API1/2/3/4/5/7/9 and the authorization group), OWASP REST cheat sheet practices (generic errors, API keys, size limits), and IOS XE NACM and service-level ACLs.

## Sources fetched (2026-12-08)

- Cisco IOS XE 17.17 Programmability Configuration Guide: RESTCONF Protocol, NETCONF and RESTCONF Service-Level ACLs, Model Based AAA (NACM initial rules, PRIV00–PRIV15 groups, `request platform software yang-management nacm reset-config`, IOS command authorization does not apply).
- developer.cisco.com:
  - Catalyst Center Authentication API (3.1.6)
  - Catalyst SD-WAN Manager API Authentication (Release 26.2)
  - Meraki Dashboard API v1 Authentication and Rate Limit
- Catalyst Center Administrator Guide 3.1.x, Manage Users (default roles).
- documentation.meraki.com, Managing Dashboard Administrators and Permissions: the Read-only organization access level. It is not cited as a reference.
- RFCs 7617, 6749, 6750, 9700, 7519, 6585, 9110, 8040, 7636, 8446, 8341.
- OWASP:
  - API Security Top 10 2023: the list and the API1, API2, API3, API4, API5, API7, API8 and API9 pages
  - REST Security Cheat Sheet
- requests documentation (Advanced Usage, Authentication).
- curl man page (`-k`, `-s`, `-u`, `--cacert`, `-E`): used to check facts only, not as a reference. curl.se is not an accepted host.

## Doubts and choices

1. **AAA for RESTCONF.** The RESTCONF guide says NETCONF and RESTCONF connections "must be authenticated using AAA" and that privilege 15 RADIUS/TACACS+ users are allowed. The Model Based AAA page, however, also describes the `no aaa new-model` case, where the locally configured privilege level is used. `encor-5c-restconf-prerequisites` (option "AAA authentication for the automation user, with privilege level 15") follows the RESTCONF guide. A local privilege 15 user with `aaa new-model` and local method lists (`encor-5c-nacm-privilege`) is common practice, as chapter 53 also notes, but no page quotes it.
2. **JavaScript-rendered developer pages.** I read the Catalyst Center, SD-WAN Manager and Meraki pages on developer.cisco.com through WebFetch summaries and short quotes, not raw HTML. Their titles carry a release number (Catalyst Center API 3.1.6, SD-WAN Manager Release 26.2), which will change.
3. **OWASP API Top 10 URLs.** `owasp.org/API-Security/...` redirects (308) to `api-security.owasp.org`, which is not in `lib/vendors.ts`. The references use the owasp.org URLs, which are accepted. The page titles are those of the redirected pages.
4. **413 name.** RFC 9110 calls it "413 Content Too Large", while the OWASP cheat sheet says "Request Entity Too Large". The drag-and-drop uses the RFC 9110 name, and its explanation gives both.
5. **Exhibits.** No IOS `show` output is used. HTTP requests and responses follow the layouts of RFC 6749 (token request), RFC 6750 (`WWW-Authenticate: Bearer` with `error=`), RFC 6585 (429 with `Retry-After`) and RFC 7617 (Basic challenge). The curl commands follow the Cisco RESTCONF guide and the SD-WAN Manager page. The script logs, engineer's notes, decoded JWT claims, the NACM configuration excerpt and the AI-assistant quote are plain descriptions or configurations. The SD-WAN log does not name a monitoring endpoint, to avoid inventing one. The URL paths of the fictional NMS API (OWASP and bearer questions) are invented on purpose and are not presented as Cisco APIs.
6. **Base64 values** in the exhibits (`netops:Spr1ng-26`, `cmdb-reports:R7u9qfWm4Tza`) were computed. The JWT timestamps 1796630400 and 1796634000 are 2026-12-07 08:00 and 09:00 UTC, one hour apart.
7. **`encor-5c-cc-backup-role`** tests the default Catalyst Center roles (NETWORK-ADMIN-ROLE has no system functions such as backup and restore). It does not claim that a backup API exists.
8. **Webex integrations page** (OAuth details) did not render through WebFetch, so no Webex-specific OAuth fact is used.
9. **Possible future overlap (for FIX).** The automation domain (6.x) batches may also test the Catalyst Center token flow (`X-Auth-Token`). `encor-5c-cc-token-header`, `encor-5c-cc-token-request` and `encor-5c-cc-token-expired` should then be compared with those batches.
