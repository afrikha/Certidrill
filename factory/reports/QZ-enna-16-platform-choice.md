# QZ-enna-16-platform-choice — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/16-platform-choice.yaml`: 10 questions on 1.8.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: d b a c b d; the right option is the longest in 2 of 6 (01 and 02, by 1 and 3 characters).

## Sources

- Read with curl: `docs.thousandeyes.com` (Internet Insights, Traffic Insights, Cloud Agents, Endpoint Agents, Network Tests, Transaction Tests, Path Visualization); documentation.meraki.com (Meraki Insight Introduction); help.splunk.com (Application Monitoring and End User Monitoring of AppDynamics SaaS 26.12.0).
- Read with WebFetch, each alone in its message: `www.cisco.com`, Cisco Catalyst SD-WAN Analytics (first 100,000 characters of about 124,600) and Understand Client Health score and KPI metrics. WebFetch returns an answer about the page, not its full text.
- No refusal. One guessed address for page load tests returned a 404: not cited. Pointers for AI tools: ignored.

## Doubts

- The phrase "application communication" of topic 1.8 isn't used: the stems describe the situation.
- 06: that a small fault may not appear in Internet Insights follows from the documented method (a concentration of events in the results of many tests); the page gives no size limit. The exhibit alone is enough to exclude the other options.
- 08: the order is that of the segments crossed by the request, given in the stem, not a method recommended by Cisco.
- 09: same form as the mock-exam question enna-1c-plat-dd-event-to-console (platforms to drag), but with cases of slowness and other decisions.
- 10: the page of the Endpoint Agents names wireless connections and VPNs; the details of the Wi-Fi signal are on "Data Collected by Endpoint Agent", not read again here.

## Chapter to complete / correct

- Chapter 16, table "The platforms and what each one sees", row "**Meraki Insight** | Real HTTP and HTTPS flows through an MX, uplink measurements". To complete: VoIP Health, which compares the uplinks toward VoIP servers, is missing from the chapter (a mock-exam question uses it). Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_VoIP_Health_Overview
- No sentence found wrong.
