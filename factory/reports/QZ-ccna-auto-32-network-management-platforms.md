# QZ-ccna-auto-32-network-management-platforms — report

File written: `content/ccna-auto/quizzes/32-network-management-platforms.yaml`. It has 10 questions (`ccnaauto-qz-32-01` to `-10`), English only. `npx tsx factory/check-quiz.ts ccna-auto 32-network-management-platforms` reports 0 problems and 0 warnings, both before and after the candidate reread.

## Layout

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 3.2.1 | single | 1 | SD-WAN Manager (not Controller, Validator or edges) is the API endpoint |
| 2 | 3.2.1 | single | 1 | APIC format comes from the `.xml`/`.json` suffix, and `Accept`/`Content-Type` are ignored |
| 3 | 3.9.1 | single | 2 | Catalyst Center device by management IP: `?managementIpAddress=`, not `/network-device/{id}` |
| 4 | 3.9.3 | multi (2 of 5) | 2 | Meraki network clients filters `statuses=Online` and `recentDeviceConnections=Wireless` |
| 5 | 3.9.1 | single | 2 | Parsing APIC `imdata` → class key → `attributes` |
| 6 | 3.2.1 | dragdrop | 3 | Requirement → platform API (SD-WAN Manager, NSO, Catalyst Center, Meraki; APIC is the unused distractor) |
| 7 | 3.9.3 | ordering | 3 | Meraki: organization ID → network ID → clients (`timespan`, `perPage`) → follow the `Link` header `next` link |
| 8 | 3.9.1 | multi (2 of 5) | 3 | APIC leaf query: `eq(fabricNode.role,"leaf")`, `page=0` (pages start at 0), `/api/class` ≡ `/api/node/class`, `/api/mo` needs a DN |
| 9 | 3.9.3 | single + exhibit | 3 | Catalyst Center `/dna/data/api/v1/clients`: `ssid=Guest*` wildcard, repeated `band`, offset 1, limit max 500 |
| 10 | 3.9.1 | multi (3 of 6) + code | 3 | Four device-list functions (Meraki, Catalyst Center, ACI, NSO): pagination truncation, session cookie, the right auth header and format rules |

None of these questions repeats the decisions of the mock-exam questions for 3.2.1, 3.9.1 and 3.9.3 in `questions/platforms/`. Those mocks already cover the ACI tenant class query, the DN, the ACI POST, `query-target-filter`/`page-size` parameter names, the auth drag-drop, Catalyst Center token expiry, Catalyst Center offset paging, `startTime` in milliseconds, the Meraki 404/key/rate-limit/`perPage`/`timespan`/MAC filter, the NSO NED/northbound/compare/rollback/`fields`, and the SD-WAN login and XSRF.

## Sources fetched

- APIC REST API Configuration Guide 4.2(x), "Using the REST API". It confirms: suffix selects the format and the "Content-Type and Accept headers are ignored"; `imdata`, `attributes`; `eq`/`ne` filter syntax with `class.attribute`; pages start at 0; `/api/class` and `/api/node/class` "used interchangeably"; `/mo/` + DN; `aaaLogin`, `APIC-cookie`, 600 s timeout.
- Meraki "How to Use the Cisco Meraki Dashboard API": Bearer header, `/organizations` and `/organizations/{id}/networks`, 404 for a bad key, opaque identifiers.
- Ansible `cisco.meraki.networks_clients_info`: `statuses` Online/Offline, `recentDeviceConnections` Wired/Wireless, `perPage` 3–5000 default 10, `startingAfter` set by the server from the Link header, `t0`/`timespan`.
- Ansible `cisco.dnac.clients_info` (Ansible 13 docs) and the Catalyst Center OpenAPI spec it links (`cisco-en-programmability/catalyst-center-api-specs`, Assurance clients, read for verification only, not cited). The spec gives: `type` enum Wired/Wireless; `ssid` with `*` wildcard and repeated values; `band` enum 2.4GHZ/5GHZ/6GHZ; `limit` 1–500 default 100; `offset` minimum 1 default 1; last 24 hours when there is no start/end time.
- Ansible `cisco.dnac.network_device_info`: `managementIpAddress` filter, `/network-device/{id}`, `limit` 1–500, offset ≥ 1. Cisco tech note "Use Catalyst Center APIs with Python": token, `X-Auth-Token`, 1 hour, `response` key.
- SD-WAN Getting Started Guide, "The Cisco Catalyst SD-WAN Solution" (roles of Manager, Controller, Validator and edges) and "API Cross-Site Request Forgery Prevention".
- NSO docs "Basic Operations" (all-or-nothing transaction, multivendor device groups, NEDs) and "RESTCONF API" (media types, `fields`, `depth`). Catalyst Center Platform User Guide 2.3.7, "About Catalyst Center Platform" (Intent API northbound).

## Doubts and facts not verified directly

- **NSO JSON top-level key `tailf-ncs:device` (Q10).** It is not shown on the NSO RESTCONF page. It follows the RFC 8040/7951 rule of module-qualified top-level names and matches the chapter. No answer depends on it: the NSO statement (d) is false because of the format rule.
- **Meraki org devices pagination by `Link` header (Q10 a).** This comes from the chapter and the `startingAfter` description on the Ansible page. The Meraki how-to page itself does not cover pagination, and the Meraki developer-hub operation pages returned 404 to WebFetch.
- **Catalyst Center token body key `Token` (Q10).** Taken from the chapter; the tech note was not quoted on it.
- **APIC `fabricNode` attribute values** (`role` = `leaf`, `dn` `topology/pod-1/node-101`, Q5 and Q8). Taken from the chapter and general APIC knowledge; the guide page has no `fabricNode` example.

## Possible problems in the chapter or the mock exam (not edited)

- **SD-WAN XSRF token scope.** The chapter (section sdwan-nso-api) says the `X-XSRF-TOKEN` is "required for `POST`, `PUT` and `DELETE`". The Cisco Getting Started page says "each request must include the token, unless the API is included in an allowed list", and its examples include a GET. The mock question `ccnaauto-3c-dev-sdwan-xsrf` follows the Cisco page (a GET refused without the token). The chapter should be aligned with it.
- **Meraki 404 vs 401.** The Meraki how-to page is itself inconsistent: the text says 404 for a missing or incorrect key, while the status table lists "401: Unauthorized — Invalid API key". The chapter and `ccnaauto-3a-plat-meraki-404` follow the 404 text. This is worth a note in the chapter.
- **Catalyst Center wildcards.** The chapter says `network-device` accepts `.*` wildcards (`hostname=bldg1.*`). I could not verify this: neither the Ansible page nor the tech note mentions it, and developer.cisco.com returned 404. The clients data API, by contrast, documents the `*` wildcard. If the chapter's `.*` claim cannot be sourced, it should be checked.
- **Deprecated Ansible collection.** The `cisco.dnac` collection is marked deprecated, to be removed in Ansible 14. References to its Ansible 13 pages still work, but they may need replacing later.
