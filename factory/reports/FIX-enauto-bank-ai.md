# FIX-enauto-bank-ai — report (batches 5a and 5b; 102 questions, domain `ai`)

Date: 2026-12-22. All 102 questions were read, with chapters 51 to 53. Every cited page was opened and its title compared; the passages that decide an answer were read for the Cisco, Meraki, DevNet and FastMCP facts, and searched by keyword in the longer OWASP, MCP, Ansible and RFC pages. The Netmiko, Jinja and `unittest.mock` pages were opened for their title only. 22 files changed: 7 for content or sources, 15 for reference titles only. Ids, objectives, types, difficulty, answer keys and `status: draft` are unchanged; no file created or deleted.

Check: `npm run -s content:validate -- --cert enauto --prefix enauto-5a-` and `--prefix enauto-5b-`: 0 problem(s), 0 warning(s). Without a prefix, the command only reports quizzes that are not written yet.

`CCA` = https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x

## The three questions whose DevNet pages had not loaded

Both pages loaded this time, after several attempts (DevNet often redirects to its home page). Titles and content were read in the page itself.

- `5a-mk-invented-argument`: confirmed, not changed. The body attribute is `vlan` (integer), `portId` is a string, and `vlanId` doesn't exist. The source of the `meraki` 4.7.0 package keeps only the known attributes in the body — https://developer.cisco.com/meraki/api-v1/update-device-switch-port/
- `5a-cc-ai-driven-issues-call`: confirmed, not changed. `aiDriven` is `YES` or `NO`, to use only without `macAddress` and `deviceId`; priorities `P1` to `P4`; statuses `ACTIVE`, `IGNORED`, `RESOLVED` — https://developer.cisco.com/docs/catalyst-center/issues-issues/
- `5a-cc-ai-issues-short-window`: parameters and milliseconds confirmed. The page only says "query time window", not how an issue is selected, so the question was rewritten (below).

## Changed files: content

- `5a-cc-ai-issues-short-window`: the stem no longer states how the API selects issues. It gives an observation: the same request for the last 24 hours returns all the issues. Delay of up to 5 hours confirmed — CCA/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/c_about_issues.html
- `5a-cc-mre-loop-not-found`: the restriction on unmanaged devices is also in the 3.3.x guide, which replaces the 3.1.x reference. The explanation now matches the exhibit (two MAC addresses, port type not given) — CCA/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/c_about-layer_2_loop_issue.html
- `5a-cc-printer-impersonation`: the explanation read as a fall from 10 to 1; it now gives the scale. Title completed — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/endpoint-analytics-1-0.html
- `5a-sdwan-assistant-contradiction`: added the Cisco tech note that shows the lines of the exhibit (`no sla-class strict`, `sla-class preferred-color`) — https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/214149-configure-multiple-transports-and-traffi.html
- `5b-sr-webhook-starts-agent`: the shared secret is optional, so the answer now says to configure it and to reject messages without it — https://developer.cisco.com/meraki/webhooks/introduction/
- `5b-sr-approval-outside-model`: near-duplicate of `5b-sr-approved-by-parameter` (approval in a tool parameter). The wrong option on `confirmed: bool` became a change applied when nobody objects — https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
- `5b-fm-pipeline-tests`: `Client("file.py")` is deprecated since FastMCP 4.0; the wrong option now uses `Client(Path(...))` — https://gofastmcp.com/docs/clients/transports

## Changed files: reference titles only

- `5a-cc-no-cloud-connection`, `5a-cc-slow-onboarding-sites`, `5a-order-finding-to-change`: "About Cisco AI Network Analytics", chapter name and suffix added — CCA/b_cisco_catalyst_assurance_3_2_x_ug_chapter_010/c_about_cisco_ai_network_analytics.html
- `5a-cc-assistant-no-write` (and `5a-order-finding-to-change`): suffix added — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/cisco-catalyst-center-ai-assistant.html
- `5a-assistant-common-facts`, `5a-investigation-before-approval`, `5a-repeated-nightly-change`, `5a-which-function-is-generative`, `5a-meraki-assistant-wrong-network`: " - Cisco Meraki Documentation" added — https://documentation.meraki.com/Platform_Management/AgenticOps_for_Networking/Cisco_Networking_Platform_AI_Features
- `5a-meraki-deep-reasoning-choice`: same — https://documentation.meraki.com/Platform_Management/AgenticOps_for_Networking/Deep_Reasoning_Mode
- `5a-dd-report-recommend-act`, `5a-dd-requirement-function`, `5a-meraki-busy-hour-three-cities`: same — https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/AI_-_RRM
- `5a-meraki-smart-thresholds`: same — https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Monitoring_and_Reporting/Meraki_Health_Alerts_-_Smart_Thresholds
- `5a-meraki-wpa3-recommendation`: same — https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/AI_Recommendations

## Doubts of the Q reports settled without a change

- Figures confirmed on the current pages: 12 weeks of data and 3 weeks of forecast, 95% for WPA3, up to 6 weeks for smart thresholds, one week for the RRM insights, "DFS hits" among the crucial changes with low sensitivity.
- `5b-fm-meraki-all-pages`: `perPage` from 3 to 1,000, default 1,000 — Meraki OpenAPI document, https://api.meraki.com/api/v1/openapiSpec
- `5b-sr-instant-tests-units`: "executes a live test that consumes units" — https://docs.thousandeyes.com/product-documentation/integration-guides/thousandeyes-mcp-server
- `5b-sr-dd-read-accounts`: roles confirmed in the Catalyst Center and ISE guides; `operator` group in search extracts of the SD-WAN user management guide.
- `5a-dd-draft-corrections`: the HTML login page after a failed `/j_security_check` was read in search extracts of the DevNet authentication page.
- FastMCP 4.2.11, run again in memory: merge and order of lifespans, limits of `Field`, masked error, `ToolError`, `Context` absent from the schema, list under `result`, first mounted server used for equal names, namespace on tools and resources, `create_proxy()`, truncated result without structured content, default OpenAPI rule on the five operations, 5-second default of `httpx2`.
- Exhibits: all in the `exhibits:` field, 15 lines at most. No subnet or routing calculation in this domain. No retired product is a correct answer.

## Not confirmed / left as is

- Nothing was run on a controller or a device. www.cisco.com pages were read with WebFetch, which gives extracts.
- `5b-fm-unauthorized-empty-list`: the 401 with an error body follows RFC 8040; not observed on IOS XE.
- `5b-sr-client-hostname`, `5b-sr-order-injection-path`: the API page calls the field "Short description of the client". That it comes from the name announced by the device is stated in the stem, not on that page.
- `5a-eem-explanation-error`: the EEM page doesn't discuss saving the configuration; the answer follows from the applet, which has no save command.
- Similar questions, kept: `5a-repeated-nightly-change` and `5a-playbook-generated-each-night` (different objectives); `5b-sr-running-config-tool` (which change) and `5b-sr-show-prefix-filter` (which remaining risk). No pair has opposite answers.
- AI functions, FastMCP and MCP pages change quickly: check figures and titles again before publication.

## Chapter corrections for the course task

- **Chapter 53**, table of the IOS XE tool, `timeout=30.0`: "Stops the wait of the client" is wrong for a synchronous tool. FastMCP waits for the worker thread to finish, then returns the timeout error; the `requests` timeouts are the effective limit — https://gofastmcp.com/docs/servers/tools
- **Chapter 51**, Meraki table: Cisco now documents the requirements of AI-RRM (firmware 30.x or newer and the MR Advanced license; channel planning and busy hour don't need the license). AI Optimizations needs Advanced licensing.
- **Chapter 51**, Predictive Path Recommendations: with Closed Loop Automation, one click applies the recommendation and the policy in SD-WAN Manager is updated automatically. The current sentence ("a preview then an activation") can say this.
- **Chapter 51**, additions that questions use: AI-driven issues appear after up to 5 hours; the Machine Reasoning Engine doesn't analyze loops caused by devices outside the known topology; AI Endpoint Analytics gives a trust score from 1 to 10 that Cisco ISE can use; busy-hour sensitivity (low, medium, high) and insights after about one week; device controllability is required for AI-Enhanced RRM; smart thresholds (up to 6 weeks); AI channel planning by name; Deep Reasoning Mode of the Meraki assistant; 95% of clients for the WPA3 recommendation.
- **Chapter 51**, code part, additions: instruction files of assistants are security-critical configuration (OWASP); `create_autospec` finds invented methods, `MagicMock` doesn't.
- **Chapter 52**: read, nothing to correct noticed.
