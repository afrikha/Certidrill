# FIX-enna-course-2: ENNA course, chapters 25 to 29 and 31 to 33, and their quizzes (2026-12-23)

8 files changed. `check-cert` 0 problem, `check-quiz` 0 problem, `content:validate -- --cert enna` 0 problem, 0 warning. No answer key, id, objective, type or difficulty changed; everything stays `status: draft`. No bank question changed: no correction makes one wrong.

`P` = https://docs.thousandeyes.com/product-documentation ; `M` = https://documentation.meraki.com

## Changed files

- **Chapter 25**
  - Response Time: the metrics page (first byte) and the HTTP server page (whole request) contradict each other. Now said in two sentences; the course keeps the first. P/tests/thousandeyes-metrics-what-do-your-results-mean and P/tests/http-server-tests
  - The HTTP target response time can trigger alerts; FTP List mode with Verify content. P/tests/web-layer-tests
  - The API target time never triggers an alert, the metric API Transaction Time does. P/tests/api-tests and P/alerts/creating-and-editing-alert-rules/alert-metrics-reference
  - Verify content reads the body only, unlike the Endpoint Agent test. P/tests/http-server-tests and P/end-user-monitoring/test-settings/configure-tests
  - Goodput per flow defined. M/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_Web_App_Health_Overview
  - High usage from 80 % of the configured bandwidth. M/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_WAN_Health_Overview
- **Chapter 26**
  - Exact names of the priority toggle (dynamic and scheduled tests differ). P/end-user-monitoring/test-settings/configure-tests
  - Run Now without or with changes. P/end-user-monitoring/viewing-data/endpoint-agent-scheduled-tests-view
  - VPN: visibility by product and protocol (Zscaler), management tunnel of Cisco Secure Client. P/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support
- **Chapter 27**
  - Selector on a translated text, click that opens a new tab. P/getting-started/getting-started-with-transactions
  - Chromium tracks Default and Newer when available. P/browser-synthetics/dual-chromium-option/working-with-dual-chromium
- **Chapter 29**
  - An HTTP server test can stay green on the login page of the identity provider (text and key point). P/tests/http-server-tests
  - Page load tests: Kerberos first, NTLM only while it is supported. https://docs.thousandeyes.com/whats-new/changelog
- **Chapter 32**
  - Two ways to feed a private BGP monitor. P/tests/bgp-tests/private-bgp-monitoring
  - Loop of an aggregate without a discard route. https://www.cisco.com/c/en/us/support/docs/ip/ip-routed-protocols/14956-route-to-null-interface.html and RFC 4632, 5.1
  - Loop of a backup static route. https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8651-21.html
  - Dead link behind an active BGP session. https://www.rfc-editor.org/rfc/rfc4632.html (longest match)
- **Chapter 33**
  - DHCP helper on the interface of the client VLAN. https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/27470-100.html
  - Shorter lease for an exhausted pool. M/Wireless/Troubleshooting_and_Support/Troubleshooting/Wireless_Issue_Resolution_Guide
  - Channel changes (automatic selection, DFS), more power helps one direction only. M/Wireless/Troubleshooting_and_Support/Troubleshooting/Troubleshoot_Wireless_Client_Connection_and_Performance_Issues
  - Capture on both sides of the access point. The guide captures on the wired side; the comparison of both interfaces is the case of quiz question 33-06.
  - Partial gateway loss with 0 % application loss (reasoning of quiz question 33-10).
  - Change of one element at a time. https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html (the page gives the swaps of cable and port; "one at a time" is implied)
- **Quiz 25**, question 03: reference to the alert metrics page added.
- **Quiz 26**, questions 05 and 06: the scheduled test has another toggle name. The options now say "priority toggle"; the explanation of 05 gives the full name. P/end-user-monitoring/test-settings/configure-tests

## Read and not changed

- **Chapters 28 and 31**: the reports name no error and no gap. NTLM end of support "by January 2027" confirmed in the changelog. Chapter 31 doesn't tie CRC errors to one side of a duplex mismatch.
- **Quizzes 27, 28, 29, 31, 32, 33**: all 10 questions read in each. The reasoning listed under "Doubts" rests on facts of the stems and exhibits.

## Not confirmed / left as is

- Dead link behind an active BGP session: no page describes the case as a whole. The paragraph gives the facts, and quiz question 32-10 has them in its stem.
- Quiz question 32-10: 203.0.112.20 and 203.0.112.0/23 go beyond the documentation block 203.0.113.0/24. A /23 can't fit in the block; the covering prefixes of the bank and of chapter 32 do the same.
- Transaction completion, client certificate in a transaction, probe protocol of real user tests, calculation of the experience score, unit of the output drops: still absent from the chapters.
- Pages 27470-100 and 12027-53: only the first 100,000 characters were read, as extracts.
- Length (`wc -w`): 25 2,203; 26 2,236; 27 2,139; 29 2,209; 32 about 2,320; 33 2,199. Chapter 32 is the furthest above the 2,200 guideline: four additions were asked for.

## Priority for the human review

1. Chapter 25, Response Time: check which definition the product shows.
2. Chapter 26, Zscaler: the visibility table changes with the versions of the client.
3. Chapter 29, NTLM: remove the mention after the end of support (January 2027).

## Access

- www.cisco.com: four pages, WebFetch, each alone in its message. No curl on this site. Other sites read with curl into the private scratch folder. No refusal, no git command.
