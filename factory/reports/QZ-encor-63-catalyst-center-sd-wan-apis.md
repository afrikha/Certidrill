# QZ-encor-63-catalyst-center-sd-wan-apis — report

Quiz: `content/encor/quizzes/63-catalyst-center-sd-wan-apis.yaml`, 10 questions (6.4.1: 6, 6.5.1: 4; 6 single, 2 multi, 1 dragdrop, 1 ordering; positions 6–10: dragdrop, ordering, single, multi, multi). `npx tsx factory/check-quiz.ts encor 63-catalyst-center-sd-wan-apis` → 0 problem(s), 0 warning(s).

## Pages fetched (all facts come from them)

- developer.cisco.com/docs/catalyst-center/2-3-7-9/ (Intent API domains and subdomains)
- developer.cisco.com/docs/catalyst-center/get-device-list/ (3.1.6: offset ≥ 1, 1-based; limit 1–500; count API; text of each response code, including 401 vs 403)
- developer.cisco.com/docs/catalyst-center/authentication/ (Basic, 60 minutes, 401 on expiry, X-Auth-Token)
- developer.cisco.com/docs/catalyst-center/api-quick-start/ and getting-started/ (looked up, not cited)
- developer.cisco.com/docs/sdwan/authentication/ (26.2: session login, HTML body on failure, XSRF token, POST /logout, 24 h / 30 min / 100 sessions; JWT: Bearer, csrf claim needed for POST, no separate token call, refresh, no logout)
- developer.cisco.com/docs/sdwan/basic-management-examples/ (deviceId=<system-ip>, device/counters, interface/synced, control/synced/connections, POST /dataservice/alarms; device list shows a Device ID column distinct from System IP)
- developer.cisco.com/docs/sdwan/getting-started/ (API categories; not cited)
- www.rfc-editor.org/rfc/rfc8040.html (406, 415, XML-or-JSON rule, PATCH 200/204, error-tag table, depth parameter and the B.3.2 example)
- Cisco IOS XE 17.17 programmability guide, RESTCONF chapter (methods, depth/fields URI examples, POST/PUT/DELETE responses)

## Doubts and choices

- Q5 (Catalyst Center 403): the meaning of 403 comes from the response-code text of the Get Device list page ("recognizes the authentication credentials, but the client is not authorized"). No fetched page gives the exact error body or says which role permission discovery needs; the question and explanation stay general ("write access for discovery").
- Q9: the Basic Management Examples page shows device IDs that differ from system IPs for the rows it lists (UUID for controllers, a chassis-type ID for a cEdge). It does not say this holds for every device, so the stem states that BR1-EDGE1's Device ID differs from its system IP. A search snippet mentions that the 26.2 synced-interface spec calls deviceId the "device IP"; I did not fetch that spec page.
- Q10 uses the RFC 8040 example server (`example-jukebox`), not IOS XE, because no Cisco page shows a `depth=1` response. IOS XE accepts `depth` (URI example in the 17.17 guide). The exhibit follows the RFC 8040 B.3.2 layout with the Date header left out.
- Q7: the docs do not give the status code of a failed session login; the "status code" distractor is wrong because the documented check is the HTML body, as the chapter says.
- Catalyst Center domains come from the 2.3.7.9 API overview. The 3.1.6 introduction page no longer lists them (the 3.1.6 event-management table reportedly uses the same taxonomy; not fetched).

## Chapter remarks (not edited)

- The chapter says a missing XSRF token on an SD-WAN Manager POST gets `403 Forbidden`. The 26.2 authentication page does not give that status code.
- The chapter's Catalyst Center paging values (offset from 1, limit at most 500) are confirmed on the 3.1.6 Get Device list page. This closes the ch63 point of the cisco3-pipeline Review notes. The multivendor SDK point was not checked.
- Platform User Guide 2.3.7.x reportedly gives the token lifetime as "60 seconds" (search snippet, not fetched); the API pages say 60 minutes, as the chapter does.

## Mock-exam overlap

All 47 bank questions on 6.4.1/6.5.1 and the related encor-5c, 4b and 6a items were read. Closest neighbours: Q3 vs encor-6b-sdwan-jwt-two (that one tests JSON login and Bearer; this one tests the XSRF value and access versus refresh token on POST), Q6 vs encor-5c-sdwan-post-headers / encor-6b-cc-sdwan-compare (different format, combines the four credential headers), Q7 vs encor-6b-sdwan-session-limit (that one asks for the logout fix; this one orders the full flow with a login check), Q2 vs encor-4b-rc-put-replaced-container (PUT replace; here PATCH merge).
