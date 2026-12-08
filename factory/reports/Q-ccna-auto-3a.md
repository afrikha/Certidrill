# Q-ccna-auto-3a — CCNA Automation questions, domain `platforms` (3.1.1, 3.2.1, 3.3.1)

## Result

57 standalone questions, English only, `status: draft`, in `content/ccna-auto/questions/platforms/`, prefix `ccnaauto-3a-`:

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 3.1.1 Cisco SDKs (`sdk-*`) | 19 | 15 | 2 | 1 | 1 | 6 / 9 / 4 |
| 3.2.1 Meraki, Catalyst Center, ACI, SD-WAN, NSO (`plat-*`) | 19 | 12 | 5 | 2 | 0 | 6 / 9 / 4 |
| 3.3.1 UCS Manager and Intersight (`cmp-*`) | 19 | 14 | 3 | 1 | 1 | 5 / 10 / 4 |
| Total | 57 | 41 | 10 | 4 | 2 | 17 / 28 / 12 |

19 questions carry an exhibit (18 `exhibits` blocks, plus one stem with a `text` code block): Python, curl, HTTP and XML API exchanges. Every fence is `text`. No scoring NOTE (all or nothing).

Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-3a-` → `57 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-3a-` → `0 problem(s), 0 warning(s)`.

No question existed in `content/ccna-auto/questions/` for section 3 before this batch (only `software/`). Chapters 32 and 34 (3.2, 3.3) did not exist yet when the questions were written: check consistency once they are.

## Sources fetched (2026-12-08) and used as references

- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API" (the `General_Administration/...` URL redirects to the `Platform_Management/...` URL used): enabled by default, key shown once, two keys per user, key tied to the admin and inherits its permissions, keys do not expire, `Authorization: Bearer`, base URL and regional hosts, 10 calls/s per organization, claim endpoints 10 per 5 min per IP, `429` + `Retry-After`, **missing or incorrect key returns 404 rather than 403**.
- cisco.com tech note 222190 "Use Catalyst Center APIs with Python": token POST with Basic auth, `Token` key, `X-Auth-Token`, valid one hour, `/dna/intent/api/v1/network-device`.
- Catalyst Center Platform User Guide 2.3.7.x "About Catalyst Center Platform": Intent APIs northbound REST, GET/POST/PUT/DELETE over HTTPS, JSON, RBAC, authentication required; integration flows westbound (ITSM); Assurance and SWIM events forwarded to third parties.
- APIC REST API Configuration Guide 4.2(x) and later, "Using the REST API": `/api/mo/<dn>` and `/api/class/<class>`, GET/POST/DELETE only (PUT not supported), POST creates or updates, `aaaLogin` payload and `APIC-cookie`, DN/RN, `query-target`, `query-target-filter`, `rsp-subtree-include`, `page`/`page-size`, subscriptions.
- SD-WAN Getting Started Guide "API Cross-Site Request Forgery Prevention" (`/dataservice/client/token`, `X-XSRF-TOKEN`, 30 min inactivity / 24 h, logout to avoid memory leaks) and tech note 220229 "Configure Postman to Execute APIs on vManage" (`j_security_check`, `j_username`/`j_password`, `JSESSIONID`).
- nso-docs.cisco.com: "Northbound APIs", "RESTCONF API" (`rollback-id=true`, `apply-rollback-file`, dry-run through commit params), "Basic Operations" (CDB, `cisco-ios` NED, `sync-from`, `check-sync`, `compare-config`, `commit dry-run outformat native`, all-or-nothing transactions).
- UCS Manager XML API Programmer's Guide (3.1 HTML chapter: transactional operations, 256 sessions, query and configuration methods, success means valid request) and the PDF chapter "Using the Cisco UCS Manager XML API Methods" (`/nuova`, `aaaLogin`/`outCookie`/`outRefreshPeriod`, 600 s, `aaaRefresh`, `aaaLogout`, empty `outConfig`, `computeItem`, `faultInst`, `inHierarchical`, filters on `lsServer`, `macpoolAddr`/`assignedToDn`).
- Intersight: Data Sheet (SaaS, CVA, PVA; Python, PowerShell, Ansible, Terraform), Hardening Guide white paper (device connector outbound 443 + WebSocket, device ID and claim code refreshed every 10 min, IMM vs standalone, API clients need connectivity to Intersight only, OpenAPI, JSON over TLS, Python and PowerShell SDKs), tech note 220345 (PATCH `AdminAction`, `$filter`/`$select`, Moid, `/apidocs/apirefs` on SaaS and appliances), tech note 225593 (webhook shared secret, `Digest` SHA-256, HMAC-SHA256 in `Authorization`, 5-minute date check).

## Doubts and points to review

1. **SDK documentation is not on an accepted host.** developer.cisco.com answers 404 to the fetch tool for every page tried (Meraki Python library, Catalyst Center, SD-WAN, Intersight query syntax and authentication). The SDK facts were verified on hosts not in `lib/vendors.ts`: catalystcentersdk.readthedocs.io (env vars and defaults, `verify`, token regeneration, `devices.get_device_list(...).response`, dot access, `custom_caller.call_api()`, `add_api()`, `VersionError`), ucsmsdk.readthedocs.io (`UcsHandle`, `query_dn`, `query_classid`, `add_mo`, changes sent only on `commit()`), the Meraki library README on GitHub (`MERAKI_DASHBOARD_API_KEY`, `429` honoring `Retry-After`, all pages in one call, `meraki.aio.AsyncDashboardAPI`) and the Intersight Python SDK README on GitHub (`HttpSigningConfiguration`, `key_id`, `private_key_string`, v2 RSA keys with `ALGORITHM_RSASSA_PKCS1v15`, v3 EC keys with `ALGORITHM_ECDSA_MODE_DETERMINISTIC_RFC6979`, `filter=` keyword, `.results`). The 3.1.1 questions therefore cite the platform's API page on an accepted host, which does not show the SDK methods. Suggest adding these hosts/paths for the cisco vendor so the references can point to the SDK docs: `catalystcentersdk.readthedocs.io`, `ucsmsdk.readthedocs.io`, `github.com/meraki/dashboard-api-python`, `github.com/CiscoDevNet/intersight-python`.
2. **Facts not confirmed on a fetched page** (from the course chapter 31 agent's checks or from knowledge, kept because they are standard): `meraki.APIError` exposed at package level; `total_pages` default of one page; `productTypes` query parameter of `getOrganizationDevices`; existence of `getNetworkDevices`, `getNetwork` (with `organizationId`) and `getDevice(serial)`; the Meraki library silently ignoring a `params=` keyword (the question only says the filter is not sent); `from intersight.api import asset_api` / `AssetApi` / `intersight.ApiClient` (OpenAPI-generator pattern, README shows `boot_api.BootApi`); `lsServer` `assignState` value `unassigned`; `/api/v1/compute/RackUnits` and `$select` example from a developer.cisco.com search snippet; "OpenAPI schema version 3" key option from a cisco.com search snippet.
3. **Meraki `404` for a missing or wrong key** (`ccnaauto-3a-plat-meraki-404`): stated by the fetched Meraki page; worth a human check, since many candidates expect `401`.
4. **UCS Manager guide age**: the method details come from the OL-20038-03 PDF chapter (old release) and the 3.1 HTML chapter; the XML API has not changed on these points, but no newer method chapter was fetched.
5. **Webex SDK** is not used in 3.1.1: no Webex or Webex SDK page on an accepted host could be read (developer.webex.com renders with JavaScript); Webex is covered by 3.4.
6. **Catalyst Center** intent API default rate limit ("50 requests", unit unclear on the fetched page) and asynchronous task responses were left out.
7. `ccnaauto-3a-cmp-ucsm-filter` puts its XML skeleton in a `text` code block inside the stem (the options are the filter lines), not in `exhibits`.
