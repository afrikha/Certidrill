# Q-ccna-auto-2a — CCNA Automation questions, domain `apis`, objectives 2.1.1 and 2.2.1

Written: 50 standalone questions in `content/ccna-auto/questions/apis/`, prefix `ccnaauto-2a-`, all `status: draft`, English only.

- 2.1.1: 25 questions; 2.2.1: 25 questions.
- Types: single 37, multi 8 ("(Choose two.)", 5 options), dragdrop 3, ordering 2. No scoring NOTE.
- Difficulty: 15 easy, 25 medium, 10 hard.
- 16 questions have a ```` ```text ```` exhibit: API documentation extracts, curl commands, Python scripts, JSON payloads, an HTTP response, a log.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-2a-` and `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-2a-` both give `0 problem(s)` (0 warnings).

## Sources checked (2026-12-08)

- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API" (WebFetch and curl): `Authorization: Bearer`, version in the URL, regional base URLs (`api.meraki.cn`, `.ca`, `.in`, `api.gov-meraki.com`), verbs (PUT updates but does not create, omitted fields unchanged), ten calls per second per organization, admin endpoints and bodies (`orgAccess` full/read-only/none, `networks` array of `id`/`access`), `DELETE` admin returns `204`, status codes.
- documentation.meraki.com "How to Set Up Webhooks in the Meraki Dashboard": HTTPS receivers in Network-wide > Configure > Alerts, CA-signed certificate (no self-signed), no HTTP since 2019-08-20, Meraki source ranges and Firewall Info page, Send test in Organization > Configure > API & Webhooks > Webhooks, auto-disable after more than 100 failed attempts in 24 hours, email, recovery by delete and recreate.
- cisco.com tech note 222190 "Use Catalyst Center APIs with Python": token endpoint, Basic auth, `Token` key, `X-Auth-Token`, one-hour token, `network-device` query parameters `managementIpAddress`/`serialNumber`, client enrichment header parameters `entity_type`/`entity_value`.
- cisco.com tech note 222134 "Configure Catalyst Center Event Notifications for Webex": bot, space, room ID with List Rooms, Platform > Developer Toolkit > Event Notifications > Notifications, Event Catalog Try-it Now / Publish.
- developer.webex.com: the pages render with JavaScript, so WebFetch returned nothing useful; the page data was read with curl from the server-rendered initial state (same content as the rendered page). Read: "Register and manage webhooks", "Receive and verify events", "Event reference", API reference of Create a Message, List Messages, Update a Webhook, List Rooms (methods, paths, required fields, status codes, `mentionedPeople` rule for bots, filters joined with `&`, firehose `all`/`all`, `X-Spark-Signature` HMAC-SHA1 of the raw body, `X-Webex-Signature`, sensitive data not in payloads, disabled webhooks reactivated with `status: active`, Update a Webhook requires `name` and `targetUrl`, deliveries continue after the registering token expires, ID filters only for accessible resources, `spark:messages_read`, bots in group spaces notified only when mentioned).
- requests Quickstart (requests.readthedocs.io): `params` drops `None`, `json=` vs `data=json.dumps()`, `JSONDecodeError`, case-insensitive headers.
- RFC 9110 (rfc-editor.org): safe and idempotent methods, PUT and POST semantics.

## Doubts and choices

- **Reference titles of developer.webex.com pages**: the HTML `<title>` is generic ("Webex Admin | Webex for Developers"); I used the document titles from the page data ("Webex Webhooks API | Register and manage webhooks", "... | Receive and verify events", "... | Event reference") and the operation names (Create a Message, List Messages, Update a Webhook, List Rooms). The `/docs/...` URLs redirect to `/admin/docs/...`, `/messaging/docs/...` or `/meeting/docs/...` and answer 200.
- **requests title**: "Quickstart — Requests 2.34.2 documentation" is the title of the `latest` page today; the version number will change.
- **Meraki `productTypes`** (questions `meraki-create-network`, `meraki-producttypes-array`): the fetched Meraki page still shows an older example with `"type": "appliance"`; the array field `productTypes` comes from the current v1 API (and chapter 21), not from a page fetched in this task (developer.cisco.com Meraki pages answer 404 to the fetch tools). The operation name "Create Organization Network" is from memory of the API reference.
- **Meraki webhook `sharedSecret`**: left out. Search results quote developer.cisco.com samples with a `sharedSecret` field in the payload (no HMAC signature), but the page could not be fetched and the fetched Meraki page does not mention it.
- **Catalyst Center Get Device by ID** (`/network-device/{id}`): not verified, so the explanation of `cc-device-query` only says that the documented operation has no path parameter.
- **Webex**: the exact number of failures and the interval before a webhook is disabled are configurable per the current guide (a community post quotes 100 in five minutes); no question uses a number. The status code Webex returns to a bot that omits `mentionedPeople` is not documented on the page read, so `webex-bot-mentioned` says only that the call does not return the messages.
- **Overlap with batch 2b**: a retry/idempotence question was dropped because `ccnaauto-2b-idempotent-safe-retry` tests the same decision; replaced by `meraki-admin-network`.
- Answer positions: a 7, b 12, c 11, d 7 among the single questions; options are shuffled at display (`shuffle` default true).
