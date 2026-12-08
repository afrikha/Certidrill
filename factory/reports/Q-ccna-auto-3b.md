# Q-ccna-auto-3b — CCNA Automation questions, domain `platforms` (3.4.1, 3.5.1, 3.6.1)

## Result

- 54 standalone questions in `content/ccna-auto/questions/platforms/`, prefix `ccnaauto-3b-`, English only, all `status: draft`.
- Per objective: 3.4.1 = 18, 3.5.1 = 18, 3.6.1 = 18.
- Types: single 39, multi 9 (all "Choose two.", 5 options), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: 16 easy, 27 medium, 11 hard (30 / 50 / 20 %).
- Exhibits (`text` blocks) in 16 questions.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-3b-` → 54 files, 0 problem(s). `npm run -s content:validate -- --cert ccna-auto --prefix ccnaauto-3b-` → 0 problem(s), 0 warning(s).

## What each objective covers

- **3.4.1 (collaboration)**: Webex application types (Service App, integration, bot, personal access token), OAuth code flow and refresh grant, admin scopes, cloud xAPI (command, status, Read Only vs Full Access, Device Configurations API restricted to admins), local xAPI access (SSH, WebSocket/JSON-RPC), meetings webhooks, Unified CM AXL (SOAP, Standard AXL API Access role), UDS (REST, contact resolution), RIS / SOAP-Real-Time Service APIs vs AXL.
- **3.5.1 (security)**: FMC REST API (generatetoken headers, DOMAIN_UUID, 30 min × 3 refreshes, 300 GET/min and 429, 25 items per page / limit 1000, bulk=true, separate GUI and API users), ISE (ERS disabled by default, ERS Operator vs ERS Admin, pxGrid publish/subscribe and client certificates), Secure Endpoint (v1 credentials and scopes, v3 OAuth via XDR, regional hosts), XDR (correlation, automation, token lifetime), Secure Malware Analytics (analysis, REST API).
- **3.6.1 (device APIs)**: NX-OS (feature nxapi, HTTPS 443 default, ins_api types, 10 show commands, 1 MB → XML, nxapi_auth 600 s, NX-API REST DME, Bash and `sudo vsh -c`, POAP), IOS XE (RESTCONF enable commands, gNMI secure port 9339, Guest Shell `iox`, disable vs destroy, networking on Catalyst, ZTP option 67, `cli` Python module, model-driven telemetry dial-in vs dial-out, centiseconds).

## Sources fetched (2026-12-08)

developer.webex.com (bots, integrations, authentication, integration scopes, service apps, webhook event reference, devices), the xAPI over WebSocket transport guide (cisco.com PDF), Unified CM 14 admin guide "Services" chapter, AXL tech note 220406, Jabber 12.7 planning guide "Contact Source", FMC token tech note 215918, FMC REST API Quick Start Guide 10.0 (About, Objects), ISE 3.1 admin guide (Basic Setup, pxGrid), ISE ERS tech note 220997, Secure Endpoint API Authentication (developer.cisco.com), Secure Endpoints API overview tech note 201121, Secure Malware Analytics at-a-glance, XDR data sheet, Nexus 9000 programmability guides (10.6 NX-API CLI, 10.5 Shells and Scripting, 9.3 NX-API REST), Nexus 9000 fundamentals 10.5 (POAP), IOS XE programmability guides (17.18 RESTCONF, gNMI, Guest Shell, model-driven telemetry; 17.15 ZTP; 17.13 Python API), RFC 6242, RFC 6749.

## Doubts and deviations

1. **Cisco Secure Connect is not covered.** A Cisco Customer Success event page (Jan. 2027 webinar) speaks of migrating Secure Connect Meraki deployments to Cisco Secure Access and of plans for Secure Connect's end of life; no end-of-sale notice for the core service was found, and no Secure Connect API page could be fetched. No question uses it. The course writer of 3.5 should decide how to present it (probably as being replaced by Cisco Secure Access).
2. **developer.cisco.com is mostly unreachable** (HTTP 404 to WebFetch and curl) for XDR, AXL, UDS, ISE and Secure Malware Analytics pages; only `docs/secure-endpoint/authentication/` loaded. Consequences:
   - XDR API facts (Inspect, Enrich, Response APIs) were left out; the XDR token facts (iroh endpoint, client credentials, `expires_in: 600`) come from the Secure Endpoint authentication page.
   - Secure Malware Analytics API details (endpoint paths, `api_key` parameter) were not verified and are not used; questions stay at the capability level.
   - AXL "SOAP over HTTPS, basic authentication" is from Cisco search snippets of developer.cisco.com plus the tech note (port 8443, Standard AXL API Access role, a SOAP connection in its log); stated as fact in two explanations.
   - UDS "XML only" and `/cucm-uds/` paths were not verified: not used. UDS questions rely on the Jabber planning guide ("REST interface on Unified CM that provides contact resolution").
3. **Webex developer pages** load with JavaScript, but their HTML embeds the Markdown of the docs, which I extracted with curl. Reference titles are the documentation titles in that data ("Bots", "Integrations & Authorization", "Devices | Overview", "Webex Webhooks API | Event reference"…); the browser `<title>` is generic ("Webex Messaging | Webex for Developers").
4. **Older guide versions as references** where the current version could not be fetched: IOS XE 17.15 (ZTP) and 17.13 (Python API), NX-OS 9.3 (NX-API REST), ISE 3.1 admin guide. Facts used are unchanged in the newer pages seen (17.18 Guest Shell confirms ZTP/Guest Shell behaviour).
5. **NX-API "disabled by default" vs "enabled by default on HTTPS 443"**: the 10.6 guide says both; I read it as "NX-API is off until `feature nxapi`; once enabled it serves HTTPS 443 and HTTP 80 is off". Question `ccnaauto-3b-nx-nxapi-http-refused` and the multi `ccnaauto-3b-nx-nxapi-facts-multi` follow this reading.
6. **FMC rate limit**: 300 GET requests per minute per IP is the 10.0 figure (120 in 7.0/7.1). The 429 question states FMC version 10.0 in the stem.
7. **ISE ERS port**: the ISE 3.1 guide says ERS works on 443 (9060 can also be used, closed by default); the ERS-enable question relies on this.
8. **Overlap with other batches**: `ccnaauto-3b-xe-restconf-enable` and `ccnaauto-3b-xe-gnmi-port` sit close to 3.8 (YANG/NETCONF/RESTCONF, batch 3c); bot mention-only behaviour and NX-API JSON-RPC/POST are already tested in 2a/2d and were avoided as answers here.
9. **Exhibit values** (UUIDs, tokens, IP addresses, base64 credentials) are invented placeholders on documentation addresses; the base64 strings decode to `apiuser:ExamplePass` and `netops:ExamplePass`.
