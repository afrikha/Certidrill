# QZ-enna-25-web-tests-meraki-insight — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/25-web-tests-meraki-insight.yaml`: 10 questions on 2.3.4 (7 single, 1 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: d b a c d b c; the right option is the only longest in 0 of 7.

## Sources

- `docs.thousandeyes.com`: HTTP Server Tests, Web-Layer Tests, API Tests, metrics page (curl).
- `documentation.meraki.com`: Meraki Insight Introduction, Web App Health, WAN Health, VoIP Health, Internet Outages (curl).
- No refusal, no `www.cisco.com` page needed. The ThousandEyes pages carry a pointer for AI tools: ignored.

## Doubts

- 03: the API test page says that alert rules can be assigned to the test and that the target time never triggers an alert. The exact name of the duration metric in the alert rules wasn't found, so the question speaks of "an alert rule for slow results".
- 05: that a Wi-Fi fault has no effect on VoIP Health follows from the documented method (ICMP probes from the WAN interfaces of the MX to the server).
- 06, 09, 10: the figures are invented and agree with each other. The definition of the goodput and the response time threshold are in the stem.
- The definition of HTTP Response Time still differs between the metrics page (first byte) and the HTTP Server Tests page (whole request). No question depends on it.

## Chapter to complete / correct

- Nothing false found in chapter 25.
- Section "Meraki Insight": the chapter names the goodput per flow without defining it. Add that it is the "predicted maximum amount of data that could be transmitted per flow, based on network latency and loss" (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_Web_App_Health_Overview), tested in 06.
- Same section, "Shows uplinks that are offline, performing poorly or highly used": add that high usage starts at 80% of the configured bandwidth limit (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_WAN_Health_Overview).
- Section "Settings that change the verdict", "The target only marks the round as slow.": the Web-Layer Tests page adds, for the HTTP target response time, "This can be used to trigger alerts" (https://docs.thousandeyes.com/product-documentation/tests/web-layer-tests). Only the API target time is documented as never triggering alerts.
