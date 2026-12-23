# FIX-enna-bank-collection — `enna-2a-*`, `enna-2b-*`, `enna-2c-*`, `enna-2d-*` (171 questions)

20 files changed. `factory/validate.ts`: 47, 42, 40 and 42 files, 0 problem(s). `content:validate`: 684 bank files, 0 problem(s), 0 warning(s); its only remaining line is a quiz still to be written for another domain (`47-capacity-planning-qos`). Ids, types, objectives, difficulty and `status: draft` are unchanged. The right option is strictly the longest in 8 of 34 singles (2a), 3 of 31 (2b), 5 of 29 (2c) and 6 of 31 (2d).

## Priorities of the notes

- `enna-2a-reinstallation-key-revoked`: **settled.** The duplicate record isn't documented: removed. The exhibit now shows new PCs that register with the same string, which rules out option a, and the stem says that the PCs were active until the day before, which rules out option c. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/reinstall-the-endpoint-agent
- `enna-2a-npcap-not-allowed`: **settled.** Only the distributed versions are allowed by default, others can be added, with a minimum version. The stem says that the version is above this minimum. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/npcap-upgrade and https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/managing/manage-endpoint-agent-settings
- `enna-2a-symmetric-nat`: **confirmed, not changed** (definition, message, static one-to-one NAT). https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/nat-traversal-for-agent-to-agent-tests
- `enna-2b-voice-sip-proxy-connect-time`: **confirmed, not changed.** https://docs.thousandeyes.com/product-documentation/tests/voice-tests/using-the-sip-server-view
- `enna-2b-dns-trace-aa-flag`: **settled.** The error text is on the page, which also names a spoofed answer as a cause. The stem now rules it out. https://docs.thousandeyes.com/product-documentation/tests/dns-tests
- `enna-2b-net-meraki-uplink-destination`: **confirmed**; the stem now says that no other destination is configured. https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_WAN_Health_Overview
- `enna-2c-timeout-and-target`: **settled.** The stem no longer speaks of the first byte, because two pages define the response time differently. https://docs.thousandeyes.com/product-documentation/tests/http-server-tests
- `enna-2c-insight-tracked-flows`: **confirmed, not changed** (all five flows). https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Meraki_Insight_Introduction
- `enna-2c-zscaler-end-to-end`: **settled.** Table confirmed, but the supported product is Zscaler Internet Access: the application is now on the internet, not private. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support
- Spelling of the toggle: **settled.** **Prioritise this test** in a dynamic test, **Prioritise this test for the selected agents** in a scheduled test. Corrected in `enna-2c-results-from-25-agents` and `enna-2c-one-run-with-longer-timeout`. https://docs.thousandeyes.com/product-documentation/end-user-monitoring/test-settings/configure-tests
- `enna-2d-one-session-at-a-time`: formula confirmed. The list of selectable subintervals wasn't found, so the stem now says that all the values can be selected. https://docs.thousandeyes.com/product-documentation/browser-synthetics/using-round-robin-test-scheduling
- `enna-2d-kerberos-two-places`: **confirmed and completed.** The list of allowed domains is required for browser tests: added to option a and to the explanation. https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing
- `enna-2d-form-instead-of-challenge`: **confirmed, not changed.** https://docs.thousandeyes.com/product-documentation/browser-synthetics/transaction-test-sso-support/caveats-ntlm-kerberos

## Other changes

- `enna-2a-c9410-enable`: explanation of option a limited to what the page says about port 4/0/48. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/application-hosting.html
- `enna-2a-secure-client-blocked`, `enna-2a-secure-client-silent-plan`: full title of the Cisco page. https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/thousand-eyes.html
- `enna-2b-net-auto-payload-jumbo`, `enna-2b-net-icmp-payload-tunnel`: the agents are now Linux packages, because hosted agents on Cisco devices and virtual appliances don't support jumbo-frame probing. https://docs.thousandeyes.com/product-documentation/tests/network-tests
- `enna-2b-voice-buffer-size-rule`: asks among "these buffer sizes"; the selectable sizes aren't listed. https://docs.thousandeyes.com/product-documentation/tests/voice-tests/using-the-rtp-stream-view
- `enna-2b-net-throughput-connections`: full title of the RFC page. https://www.rfc-editor.org/rfc/rfc6349
- `enna-2c-two-proxies-by-destination`: option d and its explanation now say "without an agent proxy configuration", because the System Proxy setting comes after it. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/configuring/endpoint-agent-proxy-configuration-for-scheduled-tests
- `enna-2d-token-only-for-api-domain`: reference replaced; the three scopes of a custom header in a page load test are on the web-layer page. https://docs.thousandeyes.com/product-documentation/tests/web-layer-tests
- `enna-2d-invalid-client-after-rotation`: unclear sentence of the stem rewritten. https://www.rfc-editor.org/rfc/rfc6749.html (5.2)

## Not confirmed / left as is

- `enna-2d-one-session-at-a-time`: intervals of 30 and 60 minutes with subintervals of 5 and 10 minutes are a fact of the stem. The page only gives 10/2 and 15/5 as examples.
- `enna-2a-secure-client-blocked`: the page says that the module can't be installed while an enterprise version is present. That the team must remove this version is deduced from it.
- `enna-2a-state-activated`: the Cisco page shows the states in example outputs and doesn't define them. The order of the commands is confirmed.
- `enna-2c-requests-per-minute`: the page gives 1 minute to 1 hour for scheduled Endpoint Agent tests, without the list of values. The answer is a calculation from the exhibit.
- SAML reference title "SAML 2.0 Technical Overview | OASIS Standard": this is the title that the page carries, although the document calls itself Committee Draft 02. Kept.
- Logs, waterfalls, `show` outputs and configurations are invented examples. The answers don't depend on their layout.
- The last part of the 17.18 application hosting page (about 7,000 characters) wasn't read.

## Close pairs

Compared on reading, no rewrite needed. Closest: `enna-2a-nat-traversal-udp` (ports), `enna-2a-symmetric-nat` (type of NAT) and `enna-2b-net-nat-traversal-target` (which agent gets the setting); `enna-2a-docker-clock` (host clock) and `enna-2a-switch-ntp-list` (offset check of the agent); `enna-2b-dns-trace-firewall-scope` (destinations) and `enna-2b-dns-truncated-needs-tcp` (protocol); `enna-2c-dynamic-tests-one-laptop` (one test per application) and `enna-2c-three-tests-that-run` (limit of tests); `enna-2c-redirect-must-exist` and `enna-2d-prove-that-login-is-asked` (same setting, other code and other trap).

## Priority for the human review

- `enna-2d-one-session-at-a-time`: check in the interface that a 60-minute interval accepts a 5-minute subinterval.
- `enna-2a-reinstallation-key-revoked`: the page describes the refusal of a revoked key, but not what the administrator then sees in the agent list.
- `enna-2c-timeout-and-target`: two ThousandEyes pages define the response time differently; the question avoids the point, but the course should too.
- `enna-2c-zscaler-end-to-end`: the table changes with the versions of the Zscaler client.

## Chapter to complete / correct

- Chapter 22, "An administrator can add versions to the list in the agent settings.": add that the version must be at least 1.0. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/npcap-upgrade
- Chapter 23, manual payload: add that agents hosted on Cisco devices and virtual appliances don't support jumbo-frame probing. https://docs.thousandeyes.com/product-documentation/tests/network-tests
- The other points are already in the Q-enna-2a to Q-enna-2d reports.

## Access

- The three www.cisco.com pages were fetched with WebFetch, each alone in its message. No curl on this site, no git command.
- docs.thousandeyes.com, documentation.meraki.com, rfc-editor.org and docs.oasis-open.org were read with curl, into the private scratch folder. The script that listed the URLs also took some from the exhibits: a few requests went to `example.com` / `example.org` names (refused by the proxy) and one to `sc1.thousandeyes.com` (404). No effect.
- One guessed address on developer.cisco.com, for the subintervals, answered 404.
- The ThousandEyes pages carry a pointer to `llms.txt` for AI tools: ignored.
