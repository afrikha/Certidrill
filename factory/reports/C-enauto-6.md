# C-enauto-6 — report (course, 300-435 ENAUTO v2.0)

Date: 2026-12-22. English only.

## Files written

- `content/enauto/course/chapters/45-webhooks.en.md` (4.6.1), 2,069 words (`wc -w`, code included)
- `content/enauto/course/chapters/51-ai-controllers-assisted-code.en.md` (5.1.1, 5.2.1), 2,100 words
- `content/enauto/course/chapters/52-ai-security-risks.en.md` (5.3.1), 2,219 words
- `content/enauto/course/chapters/53-fastmcp-server.en.md` (5.4.1), 2,025 words
- this report

## Checks

- `check-cert.ts enauto` on the four chapters: referential OK, 0 course problems.
- `content:validate --cert enauto --course --chapters ...`: 0 problems, 28/28 objectives covered.
- All Python blocks parsed, all JSON blocks loaded.
- Code run in the scratch folder, against local stubs, never against a real controller:
  - ch. 45: receiver with the Flask test client (401, 200, duplicate handled once); `subscribe()` and the enrichment call (same headers, slightly different return line) with `catalystcentersdk` 3.2.3.0.5 and a mock HTTP server; `createNetworkWebhooksHttpServer` with the Meraki SDK in simulate mode. The other two Meraki calls were checked against the API pages and SDK signatures only.
  - ch. 53: server and its three tests with FastMCP 4.2.11 (3 passed); `campus_issues`, `mount`, `ResponseLimitingMiddleware` and `from_openapi` with route maps in memory. `branch_devices_down` was only listed, not called.
  - ch. 51: the review exhibit is defective on purpose and was not run. ch. 52: the two code blocks were only parsed.

## Sources fetched

- developer.cisco.com: Catalyst Center event management, webhook destination, REST subscription, subscription details, API status, event series, issue enrichment, issues; SD-WAN alarms and update-notification-rule; Meraki webhooks, HTTP servers, alert settings, webhook tests, webhook logs, network clients, device availabilities, MCP server; ISE API.
- www.cisco.com (WebFetch only): Catalyst Center platform, assurance and administrator guides, AI Assistant, AI-Enhanced RRM; SD-WAN Manager 26.x alarms, AI Assistant and Analytics; tech note 225369. The Model Based AAA (NACM) guide was read through search results only.
- documentation.meraki.com: AI features, AI Assistant, AI-RRM. AI Optimizations through search results only.
- docs.thousandeyes.com: custom webhooks, variables, MCP server. gofastmcp.com, modelcontextprotocol.io, genai.owasp.org, docs.ansible.com (`cisco.dnac` events module).
- PyPI packages `catalystcentersdk`, `meraki`, `fastmcp` (signatures); `Cisco-IOS-XE-interfaces-oper` 17.7.1, 17.12.1 and 17.18.1 from the YangModels repository (state names).

## Doubts

1. **SD-WAN Manager webhook body**: no published schema found. The chapter describes the documented alarm object and tells the reader to capture a real message. Don't write a question on the webhook body. The API page to create a rule never loaded; the chapter gives only the base path `/dataservice/notifications/rule` and field names from the update page.
2. **Catalyst Center `trustCert`**: the Ansible documentation says `true` skips certificate verification; the GUI only shows "Trust Certificate Yes/No". The code uses `False`, with no explanation in the text. Avoid a question on it. No retry behaviour is documented for Catalyst Center, so the chapter gives none.
3. **Meraki AI Assistant approval**: one Cisco page speaks of approval or preauthorization, the assistant page describes no confirmation step. The chapter says that the administrator authorizes and checks the change. Avoid a question on the exact step.
4. **Meraki AI-RRM license**: the same page says that MR Advanced is required, and that channel planning and busy hour don't need it. No license is stated.
5. **AI features** change with each release; the chapter says so. Availability status (beta, GA) is left out.
6. **OWASP**: a 2026 LLM list exists beside the 2025 one, so chapter 52 uses risk names without numbers. AUTOCOR 41 cites `LLM02:2025`.
7. **IOS XE privilege**: non-15 users need NACM rules. One Cisco sentence says that NETCONF requires privilege 15; chapter 52 follows the NACM guide, like chapter 26.

## Deviations

- Chapter 45 builds Catalyst Center subscriptions with the SDK only; the Ansible module `events_and_notifications_workflow_manager` is not shown. `cisco.dnac` is named once, in chapter 51, as deprecated.
- Chapter 53 has no SD-WAN Manager tool, only a sentence on how to add one with the class of chapter 32.
