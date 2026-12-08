# FIX-ccna-auto-bank-apis — report

Scope: `content/ccna-auto/questions/apis/` (221 files, batches Q-ccna-auto-2a to 2d). I changed 51 files: 35 got only complete reference titles, and 16 had content changes (rewrites, exhibit and explanation fixes, added references). One of the 16, `2c-ts-restconf-port-830`, also had its title fixed. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert ccna-auto` gives 1102 files, 0 problem(s), 0 warning(s).
- With `--prefix ccnaauto-2` it gives 221 files, 0 problem(s), 0 warning(s).
- `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-2` gives 0 problem(s).

## Doubts from the Q-ccna-auto-2* reports

### Settled on fetched pages
- **Meraki `productTypes`** (2a): the official Python library is accepted on `github.com/meraki/dashboard-api-python`. Its `createOrganizationNetwork(organizationId, name, productTypes, ...)` takes "productTypes (array)" ("Create a network"). The Meraki how-to page still shows the old `"type"` example, but it lists the valid values (appliance, switch, wireless, systemsManager, camera) and the 201 response. Fixed:
  - the exhibit no longer uses an operation name recalled from memory;
  - I added the SDK file as a reference.
- **Meraki `GET /networks/{networkId}/devices`** (5c doubt, also used in 2a): confirmed by `getNetworkDevices` in the SDK (`networks.py`, "List the devices in a network"). Reference added.
- **Catalyst Center asynchronous tasks** (2d, same issue as ch56):
  - The `taskId`/`url` response fields, the 202 code and the `/api/v1/task/{id}` path were never confirmed. Neither was the discovery path `/dna/intent/api/v1/discovery`.
  - What *is* documented: the dnacentersdk User API Doc (accepted host) says, for Create Sites: "Once the request is accepted, a task ID is provided in the response, which you can use to check the status via the Get Task by ID API (GET: /dna/intent/api/v1/tasks/${id})". It also documents `get_task_by_id` (taskId path parameter).
  - Fix: `async-cc-task-poll` now rests only on that quoted text, with no invented response body. `async-202-failed-task` uses a fictional documented API. `async-indicators-multi` no longer says what Catalyst Center returns.
- **Catalyst Center paths, re-checked in tech note 222190:**
  - token `POST /dna/system/api/v1/auth/token` (the code sample uses the older `/api/system/v1/auth/token`), `{"Token": ...}`, `X-Auth-Token`, valid 1 hour;
  - `nodes-config`, `client-enrichment-details` (`entity_type` is `network_user_id` or `mac_address`), and `network-device` with `managementIpAddress`/`serialNumber`. The code sample misspells it `managementIpAddresss`; the SDK confirms `managementIpAddress`.
  - The SDK also confirms `family`, `hostname` and `platformId` as query parameters of `network-device`.
  - `/dna/intent/api/v1/site` was not on any fetched page. I replaced it with verified paths.
- **Webex** (2a/2b; pages read from their server-rendered data):
  - Edit a Message is `PUT /messages/{id}`.
  - Update a Webhook requires `name` and `targetUrl`; `status` is `active`/`inactive`, and `active` reactivates a webhook.
  - A disabled webhook "is not reenabled automatically".
  - `X-Spark-Signature` is an HMAC-SHA1 over the raw body. Webex says listing allowed IPs is not practical.
  - Log correlation IDs, not contents. Duplicates require idempotent processing.
  - About 300 requests per minute; limits are shared per user. Attachments are limited to 100 MB.
  - Status codes: 410 for infected files, 423 + Retry-After while a file is scanned, 428 + `allow=unscannable` for files that cannot be scanned. 415 is in the API reference. The `kms_failure` partial-error example is documented.
- **Meraki how-to page** (2b/2d):
  - 404 rather than 403 for a missing or incorrect key;
  - two keys per profile; SAML users cannot generate keys; the API is enabled by default;
  - claim endpoints: 10 requests per 5 minutes per IP, with 429 + Retry-After;
  - 302/307/308 redirects; opaque IDs;
  - read-only administrators get 403; a successful admin DELETE returns 204.
  - The same page also lists "401: Unauthorized — Invalid API key". No answer depends on 401 versus 404 for a bad key.
- **NX-API CLI 10.6(x):** POST to `/ins`, `application/json-rpc`, Basic credentials in the header, and an `nxapi_auth` cookie that expires in 600 seconds.
- **IOS XE 17.15 RESTCONF:**
  - YANG Patch: "The rest of the edits are not attempted because the first edit failed".
  - OPTIONS output with `Allow`/`Accept-Patch`; PUT answered with 204, `Last-Modified` and `Etag`; `%2F` in interface names.
  - Stateless; enabled with `restconf` plus `ip http secure-server`; port 443 in the examples.
- **NETCONF port 830:** confirmed in RFC 6242 ("IANA-assigned TCP port 830"). I added it as a reference to `ts-restconf-port-830`.
- **REST constraints** (2d doubt): confirmed in Fielding's dissertation, ch. 5 (ics.uci.edu): cache labelling, layered system, the four uniform-interface constraints, client-server separation of concerns, and code on demand as optional. That host is not accepted, so the references stay as they are (see below).

### Settled by running code (not on a documentation page)
- The Python SSLError text `certificate verify failed: IP address mismatch, certificate is not valid for '...'` (`2c-ts-tls-ip-mismatch`). I reproduced it locally with requests 2.34.2 and OpenSSL 3.5, using a local CA, a certificate issued for a name, and a connection by IP.

## Reference titles (step 5)

I followed the CCNA FIX convention: page title with its bracketed product, and the site suffix dropped.
- "Use Catalyst Center APIs with Python - Cisco" → "Use Catalyst Center APIs with Python".
- "… - RESTCONF Protocol [Cisco IOS XE 17] - Cisco" → "… [Cisco IOS XE 17]", for both 17.12 and 17.15.
- "… - NX-API CLI [Cisco Nexus 9000 Series Switches] - Cisco" → "… [Cisco Nexus 9000 Series Switches]".
- "How to Use the Cisco Meraki Dashboard API - Cisco Meraki Documentation" → "How to Use the Cisco Meraki Dashboard API", as in the other 32 files.

All other titles were checked and are already complete:
- the RFCs, the requests pages and the OWASP cheat sheet;
- the Webex API reference pages ("Create a Message | Webex for Developers", site suffix dropped);
- tech note 222134;
- the Webex guide pages. Their HTML title is generic ("Webex Admin | Webex for Developers"), so the document titles stay.

## Changed files

All paths are in `content/ccna-auto/questions/apis/` (`.yaml`).

### Content changes
- `ccnaauto-2a-cc-token-header`: duplicated `ccnaauto-2d-cc-token-header` (same question: token in `X-Auth-Token`). Rewritten for 2.1.1: build the Nodes Configuration Summary request from a documentation extract, where the path prefix (intent vs system), the method and the header decide. Source: https://www.cisco.com/c/en/us/support/docs/software/dna-switching/222190-use-catalyst-center-apis-with-python.html
- `ccnaauto-2a-cc-device-query`: added the SDK reference that confirms the `managementIpAddress` spelling. Source: https://dnacentersdk.readthedocs.io/en/latest/api/api.html
- `ccnaauto-2a-meraki-create-network`: the exhibit header "Create Organization Network" (from memory) became "Create a network (operation createOrganizationNetwork)", and I added the SDK reference. Source: https://github.com/meraki/dashboard-api-python/blob/main/meraki/api/organizations.py
- `ccnaauto-2a-meraki-producttypes-array`: added the SDK reference (`productTypes` array, required). Source: https://github.com/meraki/dashboard-api-python/blob/main/meraki/api/organizations.py
- `ccnaauto-2a-path-placeholder`: added the SDK reference for `GET /networks/{networkId}/devices`. Source: https://github.com/meraki/dashboard-api-python/blob/main/meraki/api/networks.py
- `ccnaauto-2a-match-webex-methods`: added the "Edit a Message" reference (PUT is the deciding item). Source: https://developer.webex.com/docs/api/v1/messages/edit-a-message
- `ccnaauto-2a-receiver-practices`: its correct option "verify the signature over the raw bytes" tested the same decision as `2a-webex-signature-reserialize`. It now tests the logging rule (correlation IDs and outcomes, not contents, secrets or signatures). The opposite distractor was replaced by the IP-allowlist practice, which Webex calls not practical. Source: https://developer.webex.com/docs/receive-and-verify-webhooks
- `ccnaauto-2a-webhook-replace-polling`: the stem claimed that the webhook also removes a 10-second detection delay, which the Meraki pages do not support (alerts arrive "when the alert fires"). The requirement is now "be told instead of asking", and the explanations were adjusted. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Webhooks
- `ccnaauto-2c-ts-restconf-port-830`: the 830 = NETCONF over SSH claim had no cited source. The RFC 8040 reference was replaced by RFC 6242, the explanation names it, and the title was fixed. Sources: https://www.rfc-editor.org/rfc/rfc6242.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1715/b_1715_programmability_cg/m_1715_prog_restconf.html
- `ccnaauto-2d-async-cc-task-poll`: the invented 202 body (`taskId`/`url`, `/api/v1/task/...`) was replaced by the documented Create Sites text (task ID, then `GET /dna/intent/api/v1/tasks/${id}`). References: SDK and RFC 9110. Source: https://dnacentersdk.readthedocs.io/en/latest/api/api.html
- `ccnaauto-2d-async-202-failed-task`: the unverified Catalyst Center discovery path and its behaviour were replaced by a fictional documented provisioning API (`netops.example.com`). Same decision: 202 is not the outcome. Source: https://www.rfc-editor.org/rfc/rfc9110
- `ccnaauto-2d-async-indicators-multi`: the explanation no longer says what Catalyst Center returns; it cites RFC 9110 ("point to a status monitor"). Source: https://www.rfc-editor.org/rfc/rfc9110
- `ccnaauto-2d-custom-auth-class`: the unverified `/dna/intent/api/v1/site` was replaced by `/dna/intent/api/v1/nodes-config`. Source: https://www.cisco.com/c/en/us/support/docs/software/dna-switching/222190-use-catalyst-center-apis-with-python.html
- `ccnaauto-2d-py-connectionerror`: `/site` → `/network-device`. Same source.
- `ccnaauto-2d-py-session-header-merge`: `/site` → `/network-device`. Same source.
- `ccnaauto-2d-py-params-url`: added the SDK reference that confirms `family`, `hostname` and `platformId` as query parameters of `network-device`. Source: https://dnacentersdk.readthedocs.io/en/latest/api/api.html

### Reference titles only
- **Catalyst Center tech note** (https://www.cisco.com/c/en/us/support/docs/software/dna-switching/222190-use-catalyst-center-apis-with-python.html): `ccnaauto-2c-rsp-cc-nodes-config`, `ccnaauto-2c-rsp-m-cc-device-list`, `ccnaauto-2c-ts-m-401-causes`, `ccnaauto-2c-ts-tls-ip-mismatch`, `ccnaauto-2d-cc-token-expiry-design`, `ccnaauto-2d-cc-token-flow-order`, `ccnaauto-2d-cc-token-header`, `ccnaauto-2d-cc-token-request`, `ccnaauto-2d-py-cc-response-index`, `ccnaauto-2d-py-cc-token-function`, `ccnaauto-2d-py-script-order`.
- **Tech note and Meraki how-to** (the URL above plus https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/How_to_Use_the_Cisco_Meraki_Dashboard_API): `ccnaauto-2d-auth-headers-match`, `ccnaauto-2d-no-password-choice`.
- **Meraki how-to** (same Meraki URL): `ccnaauto-2c-rsp-m-meraki-create-org`, `ccnaauto-2c-rsp-meraki-errors-body`, `ccnaauto-2c-ts-meraki-put-omitted`.
- **IOS XE 17.15 RESTCONF** (https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1715/b_1715_programmability_cg/m_1715_prog_restconf.html): `ccnaauto-2c-rsp-accept-patch`, `ccnaauto-2c-rsp-chunked-no-length`, `ccnaauto-2c-rsp-last-modified`, `ccnaauto-2c-rsp-restconf-module-key`, `ccnaauto-2c-rsp-yang-patch-status`, `ccnaauto-2c-ts-restconf-404-unconfigured`, `ccnaauto-2c-ts-restconf-put-replace`.
- **IOS XE 17.12 RESTCONF** (https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1712/b_1712_programmability_cg/m_1712_prog_restconf.html): `ccnaauto-2d-py-restconf-get-call`, `ccnaauto-2d-py-restconf-post-201`, `ccnaauto-2d-rest-constraints-match`, `ccnaauto-2d-rest-stateless`, `ccnaauto-2d-restconf-post-uses-multi`, `ccnaauto-2d-restconf-put-204-sync`, `ccnaauto-2d-stateless-scaling`.
- **NX-API CLI 10.6(x)** (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-n9k-nx-api-cli-101x.html): `ccnaauto-2d-nxapi-post-for-show`, `ccnaauto-2d-nxapi-session-cookie`, `ccnaauto-2d-rest-vs-rpc-multi`, `ccnaauto-2d-rpc-200-error-body`, `ccnaauto-2d-style-nxapi-jsonrpc`.

## Exhibits and arithmetic

All checks agree with the exhibits and answers; no change was needed.
- **Base64:** `ops:team:Pa55`, `automation:S3cure!` and `netops:Cisco123!` decode as the explanations say.
- **Byte ranges** (206, next range 1024-48212) and Content-Lengths (37, 2) are correct.
- **Claim-limit log:** the 11th request in 5 minutes is the one that gets 429.
- **Dates:** the weekdays match (Mon 07, Tue 08, Wed 09 Dec 2026), and max-age 300 at 10:00:00 is stale at 10:05:00.

## Near-duplicates (step 4)

Each objective of this domain sits in one batch only.
- **Rewritten:**
  - `2a-cc-token-header`: the same question as `2d-cc-token-header` (an objective of the 2d batch), so I rewrote it.
  - `2a-receiver-practices`: rewritten, see above.
- **Left as is, because the decisions differ:**
  - `2a-order-cc-calls` (2.1.1, build the call sequence) vs `2d-cc-token-flow-order` (2.7.1, includes renewal on 401).
  - `2a-webex-rooms-auth` (auth scheme in curl) vs `2a-webex-post-headers` (the two headers a JSON POST needs).
  - `2a-path-placeholder` (placeholder syntax) vs `2a-meraki-fix-curl` (two errors in one command).
  - `2a-webhook-no-inbound` (single) vs the NAT row of `2a-match-poll-webhook` (one of four rows).
  - The 2c pairs that the 2c report listed (`ts-str-payload-400` vs `py-json-vs-data`, and others) test a cause vs a fix, or a different code.
- **Same decision with opposite answers:** none found.
- **Retired product names:** none in the domain.

## Not confirmed / left as is

- **REST constraint definitions** (`2d-rest-constraints-match`, `2d-rest-stateless`, `2d-stateless-scaling`, `2d-rest-vs-rpc-caching`): confirmed in Fielding's dissertation, but `ics.uci.edu` is not an accepted host. The references stay on the IOS XE RESTCONF page (which states "stateless") and RFC 9110. Accepting `ics.uci.edu/~fielding/pubs/dissertation/` would allow a direct reference; that is the orchestrator's decision.
- **JSON-RPC `-32601 Method not found`** (`2d-rpc-200-error-body`): from the JSON-RPC 2.0 specification, whose host (`jsonrpc.org`) is not accepted. The answer does not depend on the code value (fictional service; the decision is "error member in a 200 body").
- **IOS XE 404 for an unconfigured leaf** (`2c-ts-restconf-404-unconfigured`): rests on RFC 8040, which requires 404 for a missing instance. No IOS XE output for this case was found; left as is.
- **Flask `request.headers` lookup is case-insensitive** (an explanation of a wrong option in `2a-webex-signature-reserialize`): not on an accepted page. The Webex page itself says to use a case-insensitive lookup, so the option stays wrong either way.
- **dnacentersdk reference title** includes a development version ("User API Doc — dnacentersdk 2.11.1.dev8+g4013a2df documentation"), because `/en/stable/` answers 404 today. The title will drift. The same goes for the requests titles (2.34.2).
- **GitHub page titles:** github.com answered 403 to non-browser requests, so I read the files through raw.githubusercontent.com. The titles follow the pattern of the existing GitHub references ("<path> at main · meraki/dashboard-api-python · GitHub").
